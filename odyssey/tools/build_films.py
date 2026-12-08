"""Voiced cinematic animatics: animated camera, original procedural sound, eSpeak temp cast.
Not final CGI character animation or human voice acting."""
from pathlib import Path
from PIL import Image, ImageOps
import json, subprocess, concurrent.futures, tempfile, wave, math
import numpy as np
from scipy.signal import butter,sosfilt,resample_poly
R=Path(__file__).resolve().parents[1];G=R/'game';O=R/'media';F=G/'assets'/'films';F.mkdir(exist_ok=True);(O/'captions').mkdir(exist_ok=True)
SR=24000;FPS=15
scenes=json.loads((G/'src/scenes.json').read_text());tracks={x['id']:x for x in json.loads((G/'src/score.json').read_text())}
voices={'Tenkōshi':('en-us+m3',43,158),'Ayame':('en-us+f3',55,148),'Himebiari':('en-us+f2',44,151),'Samira':('en-us+f4',73,157),'Tsuyumi':('en-us+f4',82,164),'Mitensai':('en-us+f5',87,157),'Kaito':('en-us+m2',54,166),'Rin':('en-us+f2',72,162),'Narration':('en-us+m1',39,150),'Unknown process':('en-us+m7',24,130),'Unknown signal':('en-us+m7',28,141),'Unknown system':('en-us+m7',27,135),'Computer':('en-us+m6',42,150),'Mesh diagnostic':('en-us+m6',39,150),'Officer (phone)':('en-us+m4',41,153),'Responder':('en-us+m2',49,158),'Therapist':('en-us+f1',52,145)}
def cmd(args):return subprocess.run(args,check=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE).stdout
def speech(q,p):
 text=q.get('line','').strip();speaker=q.get('speaker','')
 if not text:return np.zeros(0,dtype=np.float32)
 voice,pitch,rate=voices.get(speaker,voices['Narration'])
 if speaker=='Tenkōshi' and q['id'].startswith(('C00','C01','C02')):voice,pitch,rate='en-us+m2',61,157
 for a,b in [('Tenkōshi','Ten koh she'),('Ayame','Ah yah meh'),('Himebiari','Hee meh bee ah ree'),('Tsuyumi','Tsoo yoo mee'),('Mitensai','Mee ten sigh'),('Samira','Sah mee rah')]:text=text.replace(a,b)
 cmd(['espeak','-v',voice,'-p',str(pitch),'-s',str(rate),'-a','105','-w',str(p),text])
 with wave.open(str(p),'rb') as w:source=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768;rate=w.getframerate()
 y=resample_poly(source,SR,rate).astype(np.float32);y=y/max(.09,float(np.max(np.abs(y))))*.72
 if speaker in ('Unknown process','Unknown signal','Unknown system','Computer','Mesh diagnostic'):
  t=np.arange(len(y))/SR;y=(y*.84+y*np.sin(2*np.pi*61*t)*.16).astype(np.float32)
 if speaker=='Samira':
  d=int(SR*.085);y[d:]+=y[:-d]*.10
 return y
def band(noise,lo,hi):return sosfilt(butter(2,[lo,hi],fs=SR,btype='bandpass',output='sos'),noise).astype(np.float32)
def ambience(q,n,rng):
 t=np.arange(n,dtype=np.float32)/SR;no=rng.standard_normal(n).astype(np.float32);cue=(q.get('sound','')+' '+q.get('action','')).lower();a=band(no,100,1000)*.008
 if any(k in cue for k in ['rain','road','car','explorer','tires','wind','vehicle','window','street']):a+=band(no,150,3800)*.024*(.75+.25*np.sin(t*2.5))+.012*np.sin(2*np.pi*(55*t+1.8*np.sin(t*.5)))
 if any(k in cue for k in ['monitor','clinical','medical','hospital','ventilation','room tone','lab','breathing']):
  a+=band(no,65,390)*.024+.006*np.sin(2*np.pi*60*t)
  if 'monitor' in cue:a+=.031*np.sin(2*np.pi*780*t)*np.exp(-((t%1.18)/.045)**2)
 if any(k in cue for k in ['keyboard','terminal','computer','diagnostic','static','electrical','signal','interference']):
  a+=band(no,270,2400)*.017+.008*np.sin(2*np.pi*110*t)
  if 'keyboard' in cue:a+=band(no,1400,4200)*.11*np.exp(-((t%.24)/.012)**2)
 if any(k in cue for k in ['board','wheel','rail','steps','foot','skate']):a+=band(no,170,3200)*.026*(.6+.4*np.sin(t*19))
 if 'impact' in cue or 'glass' in cue:a+=band(no,45,3100)*.16*np.exp(-((t-min(.9,n/SR/2))/.16)**2)
 if 'water' in cue or 'sanctum' in cue:a+=band(no,350,2500)*.020*(.6+.4*np.sin(t*.9))
 if 'silence' in cue:a*=.35
 fade=min(n//2,int(SR*.15));a[:fade]*=np.linspace(0,1,fade);a[-fade:]*=np.linspace(1,0,fade)
 return a
def stamp(s):
 n=round(s*1000);return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02}.{n%1000:03}'
def export(s):
 num=int(s['id'][1:]);rng=np.random.default_rng(num+229);vtt='WEBVTT\n\n';offset=0;frames=[];audio=[];dialogue=0
 with tempfile.TemporaryDirectory() as td:
  p=Path(td)
  for i,q in enumerate(s['shots']):
   y=speech(q,p/'voice.wav');dialogue+=bool(len(y));d=max(q['duration'],len(y)/SR+.5);count=max(1,math.ceil(d*FPS));d=count/FPS;n=round(d*SR);q['start']=round(offset,6);q['duration']=round(d,6);q['caption']=q.get('line','') or ''
   if q['caption']:vtt+=f'{stamp(offset)} --> {stamp(offset+d)}\n'+(q['speaker']+': ' if q['speaker'] else '')+q['caption'].replace('-->','→')+'\n\n'
   offset+=d;a=ambience(q,n,rng);voice=np.zeros(n,dtype=np.float32);at=int(.24*SR);voice[at:at+min(len(y),n-at)]=y[:n-at];audio.append((a,voice));im=Image.open(G/q['art']).convert('RGB');im=ImageOps.contain(im,(960,540),Image.Resampling.LANCZOS);frame=Image.new('RGB',(960,540),(6,10,16));frame.paste(im,((960-im.width)//2,(540-im.height)//2));f=p/f'{i:03}.jpg';frame.save(f,quality=89);frames.append((f,count))
  s['duration']=round(offset,6);s['video']=f'assets/films/{s["id"]}.mp4';s['mediaStatus']='VOICED MOTION ANIMATIC — temporary synthesized dialogue and procedural environmental effects; not final character animation';(O/'captions'/f'{s["id"]}.vtt').write_text(vtt)
  amb=np.concatenate([a for a,v in audio]);voice=np.concatenate([v for a,v in audio]);n=len(voice)
  track=tracks['P01' if num==0 else 'P02' if num==1 else 'P03' if num==2 else f'L{num-2:02}'];a=G/track['stems']['foundation'];raw=cmd(['ffmpeg','-v','error','-stream_loop','-1','-i',str(a),'-t',str(n/SR),'-ac','1','-ar',str(SR),'-f','f32le','-']);music=np.frombuffer(raw,dtype='<f4');music=np.pad(music,(0,max(0,n-len(music))))[:n];music=music/max(.05,float(np.max(np.abs(music)))
  )
  duck=sosfilt(butter(1,7,fs=SR,output='sos'),(np.abs(voice)>.025).astype(np.float32));mix=np.tanh((voice*.85+amb+music*(.105-.060*np.minimum(1,duck*5)))*1.08)*.92
  wf=p/'mix.wav'
  with wave.open(str(wf),'wb') as wav:wav.setnchannels(1);wav.setsampwidth(2);wav.setframerate(SR);wav.writeframes((mix*32767).astype('<i2').tobytes())
  args=['ffmpeg','-hide_banner','-loglevel','error','-y','-filter_complex_threads','1']
  for f,count in frames:args+=['-i',str(f)]
  args+=['-i',str(wf)];filters=[]
  for i,(f,count) in enumerate(frames):
   z='1.0+0.025*sin(PI*on/'+str(max(1,count-1))+')';filters.append(f"[{i}:v]scale=960:540,zoompan=z='{z}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={count}:s=768x432:fps={FPS},setsar=1,format=yuv420p[v{i}]")
  filters.append(''.join(f'[v{i}]' for i in range(len(frames)))+f'concat=n={len(frames)}:v=1:a=0[v]');out=F/f'{s["id"]}.mp4'
  cmd(args+['-filter_complex',';'.join(filters),'-map','[v]','-map',f'{len(frames)}:a','-c:v','libx264','-preset','ultrafast','-crf','24','-threads','1','-c:a','aac','-b:a','96k','-movflags','+faststart','-shortest',str(out)])
  info=json.loads(cmd(['ffprobe','-v','error','-show_entries','format=duration,size:stream=codec_name,codec_type','-of','json',str(out)]));return {'id':s['id'],'duration':float(info['format']['duration']),'file':str(out.relative_to(R)),'bytes':int(info['format']['size']),'spokenLines':dialogue,'streams':info['streams'],'status':s['mediaStatus']}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:results=list(ex.map(export,scenes))
(G/'src/scenes.json').write_text(json.dumps(scenes,ensure_ascii=False,indent=2));(O/'FILM_MANIFEST.json').write_text(json.dumps(results,indent=2));print('FILMS',len(results),'seconds',round(sum(x['duration'] for x in results),1),'spoken',sum(x['spokenLines'] for x in results),'MB',round(sum(x['bytes'] for x in results)/1e6,1),flush=True)
