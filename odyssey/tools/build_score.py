import numpy as np, json, math, subprocess, concurrent.futures
from pathlib import Path
R=Path(__file__).resolve().parents[1];A=R/'game/assets/score';A.mkdir(exist_ok=True);levels=json.loads((R/'game/src/campaign.json').read_text());sr=24000
names=['Concrete Sky','One Signal','One Step','A Mind Rebuilt','Before the Bond','Neon Solitude','Rust and Resonance','Above the Noise','System Interference','Synthetic Heaven','Manufactured Order','Between Two Worlds','Iron Consciousness','Beneath Everything','Mechanical Heartbeat','Fragments of Innocence','Forgotten Frequencies','Where Silence Begins','Samira’s Embrace','Everything Worth Saving','Ninefold Resonance','False Frequency','Manufactured Reflections','Unbroken Truth','Symbiotic Fracture','Before Consciousness','The Seventh Resonance','Incomplete Eternity','Thirteenth Dawn']
# All notes and sound design original. 16-bar arrangement, seamless circular note placement.
def render(i):
 l=levels[i];ch=l['chapter'];bpm=[104,80,92,72,64,86,76][ch]+i%4*3;beat=60/bpm;dur=beat*64;N=round(dur*sr);root=[45,43,48,40,50,44,47][ch]+i%4;rng=np.random.default_rng(900+i);keys=['foundation','motion','tension']+(['kitsune'] if l['era']=='bonded' else []);cached={k:f'assets/score/{l["id"]}-{k}.ogg' for k in keys};
 if all((R/'game'/v).exists() and (R/'game'/v).stat().st_size>2000 for v in cached.values()):return {'id':l['id'],'title':names[i],'bpm':bpm,'duration':N/sr,'stems':cached,'status':'PRODUCED original synthesized arrangement; listening review pending'}
 stems={k:np.zeros((N,2),dtype=np.float32) for k in ['foundation','motion','tension','kitsune']};progs=[[(0,[0,3,7,10]),(8,[0,4,7,11]),(3,[0,4,7,9]),(10,[0,4,7,9])],[(0,[0,4,7,11]),(9,[0,3,7,10]),(5,[0,4,7,11]),(7,[0,4,7,10])],[(0,[0,3,7,14]),(5,[0,3,7,10]),(8,[0,4,7,11]),(2,[0,3,7,10])]];prog=progs[(ch+i//4)%3]
 def add(stem,start,x,pan=0,amp=1):
  arr=stems[stem];x=x.astype(np.float32)*amp;pos=round(start*sr)%N;left=np.sqrt((1-pan)/2);right=np.sqrt((1+pan)/2);n=min(len(x),N-pos);arr[pos:pos+n,0]+=x[:n]*left;arr[pos:pos+n,1]+=x[:n]*right;
  if n<len(x):arr[:len(x)-n,0]+=x[n:]*left;arr[:len(x)-n,1]+=x[n:]*right
 def note(stem,start,ln,n,amp,pan=0,voice='pad'):
  t=np.arange(round(ln*sr))/sr;f=440*2**((n-69)/12);p=2*np.pi*f*t
  if voice=='pad':
   x=.45*np.sin(p)+.19*np.sin(p*1.003)+.17*np.sin(p*.997)+.10*np.sin(2*p+.3)+.04*np.sin(3*p);env=np.minimum(1,t/.7)*np.minimum(1,(ln-t)/.85);x*=env*(.88+.12*np.sin(2*np.pi*.19*t+pan))
  elif voice=='pluck':
   x=(np.sin(p+.32*np.sin(2*p))+np.sin(2*p)*.22+np.sin(3*p)*.08)*np.minimum(t/.015,1)*np.exp(-t*3.7)*np.minimum((ln-t)/.12,1)
  elif voice=='bass':x=(np.sin(p)+.14*np.sin(2*p))*np.minimum(t/.055,1)*np.minimum((ln-t)/.22,1)*(.75+.25*np.exp(-t*2))
  elif voice=='air':x=(np.sin(p)+.25*np.sin(p*1.5))*np.sin(np.pi*np.minimum(t/ln,1))**1.7
  else:x=np.sin(p)*np.minimum(t/.03,1)*np.exp(-t*4)
  add(stem,start,x,pan,amp)
  if voice in ['pluck','air']:
   add(stem,start+beat*.75,x,-pan,.23*amp);add(stem,start+beat*1.5,x,pan,.09*amp)
 for bar in range(16):
  start=bar*beat*4;offset,notes=prog[(bar//2)%4];base=root+offset
  if bar%2==0:
   for k,n in enumerate(notes):note('foundation',start,beat*8.5,base+12+n,.045,[-.64,-.25,.25,.64][k]);note('foundation',start+.1,beat*8.2,base+24+n,.012,[.55,.3,-.3,-.55][k])
  for p in [0,2.5] if bar%4==3 else [0,2]:note('foundation',start+p*beat,beat*1.8,base-12,.12,0,'bass')
  motif=[0,2,1,3,2,0,3,1] if bar<8 else [2,3,1,0,3,2,0,1]
  for k in ([0,3,5,7] if bar%2==0 else [0,2,4,6]):
   note('foundation',start+k*beat/2,beat*1.4,base+24+notes[motif[(k+i)%8]],.052,(-1)**k*.38,'pluck')
  for k in range(8):
   t=np.arange(round(sr*.18))/sr
   if k%4==0:
    x=np.sin(2*np.pi*(47*t+48*(1-np.exp(-t*35))/35))*np.exp(-t*27);add('motion',start+k*beat/2,x,0,.18)
   if k%2:
    noise=rng.normal(0,1,len(t));noise=np.diff(noise,prepend=0);x=noise*np.exp(-t*55);add('motion',start+k*beat/2,x,.35 if k%4==1 else -.35,.017)
  if bar%2==1:note('tension',start,beat*3.7,base+6,.043,-.2,'air');note('tension',start+beat*1.5,beat*2.2,base+19,.026,.3,'pluck')
  if l['era']=='bonded':
   for k in [1,3]:note('kitsune',start+k*beat,beat*2.3,base+36+notes[(bar+k)%4],.044,(-1)**k*.52,'air')
  if bar in [3,7,11,15]:note('motion',start+3*beat,beat,base+12,.027,0,'pluck')
 files={}
 for k,x in stems.items():
  # Gain headroom, bounded normalization (silent pre-bond fox stem deliberately omitted).
  if k=='kitsune' and l['era']!='bonded':continue
  x=np.tanh(x*1.4);p=A/f'{l["id"]}-{k}.ogg';subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','pipe:0','-c:a','libvorbis','-q:a','3',str(p)],input=x.astype('<f4').tobytes(),check=True);files[k]=f'assets/score/{p.name}'
 return {'id':l['id'],'title':names[i],'bpm':bpm,'duration':N/sr,'stems':files,'status':'PRODUCED original synthesized arrangement; listening review pending'}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:manifest=list(ex.map(render,range(len(levels))))
(R/'game/src/score.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2));print(len(manifest),'scores',sum(len(m['stems']) for m in manifest),'stems')
