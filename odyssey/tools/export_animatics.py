from pathlib import Path
from PIL import Image, ImageOps
import json, subprocess, concurrent.futures, tempfile
R=Path(__file__).resolve().parents[1];G=R/'game';O=R/'media';O.mkdir(exist_ok=True);(O/'captions').mkdir(exist_ok=True);(O/'animatics').mkdir(exist_ok=True)
scenes=json.loads((G/'src/scenes.json').read_text());score=json.loads((G/'src/score.json').read_text());tracks={x['id']:x for x in score}
def stamp(s):
 n=round(s*1000);return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02}.{n%1000:03}'
def export(s):
 n=int(s['id'][1:]);vtt='WEBVTT\n\n'
 for q in s['shots']:
  if q['caption']:vtt+=f'{stamp(q["start"])} --> {stamp(q["start"]+q["duration"])}\n'+(q['speaker']+': ' if q['speaker'] else '')+q['caption'].replace('-->','→')+'\n\n'
 (O/'captions'/f'{s["id"]}.vtt').write_text(vtt)
 with tempfile.TemporaryDirectory() as td:
  p=Path(td);lines=[]
  for i,q in enumerate(s['shots']):
   im=Image.open(G/q['art']).convert('RGB');im=ImageOps.contain(im,(960,540),Image.Resampling.LANCZOS);frame=Image.new('RGB',(960,540),(6,10,16));frame.paste(im,((960-im.width)//2,(540-im.height)//2));f=p/f'{i:03}.jpg';frame.save(f,quality=87);lines+=[f"file '{f}'",f'duration {q["duration"]}']
  lines+=[f"file '{f}'"];lst=p/'list.txt';lst.write_text('\n'.join(lines)+'\n')
  track=tracks['P01' if n==0 else 'P02' if n==1 else 'P03' if n==2 else f'L{n-2:02}'];a=G/track['stems']['foundation'];out=O/'animatics'/f'{s["id"]}.mp4'
  subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',str(lst),'-stream_loop','-1','-i',str(a),'-t',str(s['duration']),'-vf','fps=12,format=yuv420p','-c:v','libx264','-preset','ultrafast','-crf','24','-threads','2','-c:a','aac','-b:a','80k','-movflags','+faststart',str(out)],check=True)
  info=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration,size','-of','json',str(out)]))['format'];return {'id':s['id'],'duration':float(info['duration']),'file':str(out.relative_to(R)),'bytes':int(info['size']),'status':'PROVISIONAL editorial animatic, not character animation','captions':f'media/captions/{s["id"]}.vtt'}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:result=list(ex.map(export,scenes))
(O/'ANIMATIC_MANIFEST.json').write_text(json.dumps(result,indent=2));print(len(result),'video files',round(sum(x['bytes'] for x in result)/1e6,1),'MB')
