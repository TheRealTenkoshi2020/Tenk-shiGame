from PIL import Image,ImageDraw,ImageFilter,ImageFont
import numpy as np, random, math, json
from pathlib import Path
R=Path(__file__).resolve().parents[1];A=R/'game/assets';(A/'rooms').mkdir(exist_ok=True);(A/'shots').mkdir(exist_ok=True)
W,H=960,540
pal=[((38,49,64),(182,143,102)),((17,29,42),(70,149,164)),((30,47,61),(174,193,198)),((16,30,38),(72,151,154)),((18,33,36),(125,174,143)),((30,24,43),(183,76,108)),((16,23,47),(137,158,205))]
def mix(a,b,t):return tuple(round(x*(1-t)+y*t) for x,y in zip(a,b))
def base(seed,ch,warm=False):
 rng=np.random.default_rng(seed); p,light=pal[ch];p=(43,35,31) if warm else p;light=(215,164,101) if warm else light
 yy,xx=np.mgrid[:H,:W];v=np.exp(-((xx-(W*.67))**2/(W*.47)**2+(yy-H*.28)**2/(H*.60)**2)); arr=np.array(p)[None,None,:]+v[:,:,None]*np.array(light)[None,None,:]*.27;arr=arr*(.8+yy[:,:,None]/H*.1)+rng.normal(0,1.6,(H,W,1));return Image.fromarray(np.uint8(np.clip(arr,0,255)),'RGB'),p,light
def plate(seed,ch,kind,name):
 rr=random.Random(seed);warm=any(x in name.lower() for x in ['study','apartment','bedside','artwork','family','memory','refuge','desk','rest room','table','board','notebook','practice table','parking','curb','bowl','fence']);im,p,light=base(seed,ch,warm);d=ImageDraw.Draw(im,'RGBA');
 skate=ch==0 and any(x in name.lower() for x in ['curb','bowl','fence','parking lot']);indoor=not skate and (warm or any(x in name.lower() for x in ['hall','chamber','lab','intensive','registry','archive','gallery','room','concourse','alcove','workbench','rails','court','vault','terrace']))
 organic=ch in (4,6) and not warm; horizon=405
 if skate:
  # Original early-2000s skate park layout: dusk skyline, chain-link, concrete and worn ramps.
  d.rectangle((0,280,W,420),fill=(42,48,49));
  for x in range(-20,W,58):
   h=rr.randint(35,105);d.rectangle((x,280-h,x+50,280),fill=(56,60,62));d.rectangle((x+7,280-h+13,x+13,280-h+22),fill=(144,123,91))
  d.rectangle((0,294,W,406),fill=(61,66,65));d.rectangle((0,295,W,298),fill=(129,135,130));
  for x in range(-130,W,22):
   d.line((x,302,x+110,410),fill=(132,143,142,78),width=1);d.line((x+110,302,x,410),fill=(132,143,142,78),width=1)
  for x in range(0,W,150):d.line((x,287,x,421),fill=(98,110,109),width=5)
  d.polygon([(0,408),(W,408),(W,H),(0,H)],fill=(79,83,83));
  for x in range(-70,W,130):d.line((x,408,x+80,540),fill=(53,59,60),width=2)
  if 'bowl' in name.lower():
   d.polygon([(50,407),(140,354),(260,370),(370,405),(600,405),(735,350),(875,369),(960,408)],fill=(110,112,108),outline=(172,172,157));d.line((140,354,260,370,370,405,600,405,735,350,875,369),fill=(184,183,167),width=3)
  else:
   for x in (160,575):d.polygon([(x-65,413),(x,366),(x+135,366),(x+155,413)],fill=(113,113,107),outline=(175,174,160));d.line((x,366,x+135,366),fill=(194,192,177),width=3)
  if 'parking' in name.lower():
   d.rounded_rectangle((575,335,785,394),10,fill=(43,52,53),outline=(108,119,112),width=3);d.polygon([(598,335),(624,302),(747,302),(774,335)],fill=(40,49,53),outline=(111,120,116));d.rectangle((636,310,730,332),fill=(99,110,112));d.ellipse((600,381,642,423),fill=(16,20,24));d.ellipse((730,381,772,423),fill=(16,20,24))
 elif indoor:
  # Architectural perspective, ceiling trusses and recessed bays.
  d.polygon([(0,0),(W,0),(770,115),(180,115)],fill=(6,12,17,205));d.polygon([(0,H),(W,H),(780,405),(160,405)],fill=(6,11,14,210))
  for i in range(8):
   x=i*145-30; col=mix(p,(6,9,13),.30);d.rectangle((x,90,x+125,410),fill=col,outline=mix(p,light,.26),width=2);d.rectangle((x+8,105,x+116,350),fill=mix(p,(9,13,17),.40));
   if warm and i%3==1:
    for k in range(5):
     y=130+k*48;d.rectangle((x+10,y,x+115,y+5),fill=(104,76,53));
     xx=x+16
     while xx<x+104:
      bw=rr.randint(6,14);bh=rr.randint(19,40);d.rectangle((xx,y-bh,xx+bw,y-1),fill=mix((97,79,62),light,rr.random()*.35));xx+=bw+3
   else:
    for k in range(5):d.line((x+15,125+k*43,x+106,125+k*43),fill=(*light,30),width=1)
   d.rectangle((x+123,75,x+138,420),fill=mix(p,(5,8,11),.65));d.line((x+123,75,x+123,420),fill=(*light,95),width=2)
  for y in (63,77,393,406):d.line((0,y,W,y),fill=(*light,65),width=2)
  for x in range(-200,1300,120):d.line((480,405,x,540),fill=(*light,20),width=2)
  for x in (180,480,780):d.rounded_rectangle((x-68,83,x+68,89),3,fill=(*light,210))
  if 'study' in name.lower():
   d.rectangle((550,320,830,339),fill=(116,78,50),outline=(183,132,84),width=2);d.rectangle((570,339,587,430),fill=(74,52,37));d.rectangle((800,339,817,430),fill=(74,52,37));d.rounded_rectangle((648,240,758,315),5,fill=(41,44,44),outline=(169,160,137),width=4);d.rectangle((659,249,747,301),fill=(35,60,64));d.rectangle((690,315,718,325),fill=(105,100,86));d.polygon([(650,326),(752,326),(772,333),(630,333)],fill=(140,124,97));d.ellipse((546,263,600,292),fill=(174,138,86));d.line((574,288,574,322),fill=(94,80,60),width=5)
  if 'rails' in name.lower() or 'rehab' in name.lower():
   for x in (195,690):d.line((x,315,x,420),fill=(166,177,174),width=9);d.line((x,315,x+200,315),fill=(200,211,207),width=8)
 else:
  for layer in range(3):
   xx=-40; baseline=425-layer*5; col=mix(p,(4,8,12),.12+layer*.23)
   while xx<W+40:
    bw=rr.randint(45,135);h=rr.randint(110,360) if ch else rr.randint(60,170);top=baseline-h;d.rectangle((xx,top,xx+bw,baseline),fill=col);d.polygon([(xx+bw,top),(xx+bw+rr.randint(8,25),top+15),(xx+bw+15,baseline),(xx+bw,baseline)],fill=mix(col,(5,7,9),.40));
    for y in range(top+12,baseline-10,23):
     for x in range(xx+7,xx+bw-5,15):
      if rr.random()<.24:d.rectangle((x,y,x+4,y+8),fill=(*light,rr.randint(20,140)))
    if rr.random()<.4:d.line((xx+bw//2,top,xx+bw//2,top-rr.randint(15,50)),fill=col,width=3)
    xx+=bw+rr.randint(5,20)
  if ch==0:
   d.polygon([(0,395),(130,315),(270,395),(480,395),(580,340),(740,395),(960,390),(960,460),(0,460)],fill=(65,69,70),outline=(110,111,105));d.line((130,315,270,395),fill=(188,183,160),width=3)
  else:
   for x in range(-20,1000,185):
    h=rr.randint(90,245);d.line((x,430,x,430-h,x+105,430-h),fill=(9,15,21),width=12);d.line((x+3,430,x+3,430-h+3,x+105,430-h+3),fill=(*light,65),width=2)
   for k in range(5):d.arc((-80+k*35,-60+k*10,W+90,H-200+k*10),0,180,fill=(4,8,12,150),width=2)
 if organic:
  for i in range(11):
   x=i*99+rr.randint(-25,25);hh=rr.randint(120,335);d.line((x,420,x,420-hh,x+30,420-hh-45),fill=(*light,60),width=3);d.ellipse((x-7,420-hh-7,x+7,420-hh+7),fill=(*light,110))
  if ch==6:
   for k in range(12):
    ang=k*math.tau/12;x=480+math.cos(ang)*280;y=230+math.sin(ang)*150;d.ellipse((x-4,y-4,x+4,y+4),fill=(*light,220))
 # ground reflections and minute surface wear
 for k in range(650):
  x=rr.randrange(W);y=rr.randrange(70,H);d.line((x,y,x+rr.randint(1,14),y+rr.choice([0,1])),fill=(*light,rr.randint(4,25)),width=1)
 for k in range(55):
  x=rr.randrange(W);y=rr.randrange(430,540);d.line((x,y,x+rr.randint(8,52),y),fill=(*light,rr.randint(12,60)),width=1)
 # Filmic grain, vignette.
 ar=np.asarray(im).astype(float);yy,xx=np.mgrid[:H,:W];vign=1-.30*((xx-W/2)/(W/2))**2-.18*((yy-H/2)/(H/2))**2;ar*=vign[:,:,None];return Image.fromarray(np.uint8(np.clip(ar,0,255)))
levels=json.loads((R/'game/src/campaign.json').read_text());scenes=json.loads((R/'game/src/scenes.json').read_text());
for i,l in enumerate(levels):
 for j,r in enumerate(l['rooms']):plate(1000+i*31+j,l['chapter'],r['kind'],r['name']).save(R/'game'/r['art'],'WEBP',quality=85)
# Continuity inserts: no invented human faces. Use objects, architectural plates, and technical visuals.
for s in scenes:
 n=int(s['id'][1:]);ch=max(0,min(6,(n-3)//4+1))
 for j,q in enumerate(s['shots']):
  if '/shots/' not in q['art']:continue
  a=q['action'].lower();name='study' if n in (5,6,8,12) else 'intensive room' if n in (1,2) else 'family artwork room' if n in (13,17) else 'street' if n in (0,3,4) else 'archive chamber' if n>=23 else 'gallery' if n in (9,10,11,14,15,16,18,19,20,21,22) else 'room';im=plate(5000+n*19+j,ch,'insert',name);d=ImageDraw.Draw(im,'RGBA');
  if n==0 and j>=7:
   # Symbolic road/aftermath, non-graphic. No claim of exact documentary composition.
   im,p,light=base(500+n*10+j,0);d=ImageDraw.Draw(im,'RGBA');d.polygon([(420,210),(530,210),(W,H),(0,H)],fill=(24,28,31));d.line((475,220,485,540),fill=(199,176,110),width=3);d.line((0,340,420,210),fill=(84,83,70),width=2);d.line((530,210,960,340),fill=(84,83,70),width=2)
   if j==8:d.rectangle((190,320,390,385),fill=(33,35,37),outline=(115,109,98),width=2);d.ellipse((211,298,250,337),fill=(9,12,14));d.ellipse((330,298,369,337),fill=(9,12,14));d.ellipse((740,297,761,318),fill=(180,55,44));d.ellipse((766,297,787,318),fill=(61,111,188))
  elif any(t in a for t in ('monitor','terminal','diagnostic','screen','signal','code','interface','record','mesh','pattern','transfer','signature','spark')):
   c=(203,82,79) if any(t in a for t in ('red','hostile','corrupt','error')) else (171,223,105) if n>=6 and n not in (8,12,13,17) else (109,171,197)
   d.rounded_rectangle((135,85,825,465),15,fill=(9,16,23,245),outline=(84,106,120),width=3);d.rectangle((160,115,800,430),fill=(5,11,16));
   for x in range(180,800,27):d.line((x,130,x,414),fill=(*c,18))
   for y in range(130,420,27):d.line((180,y,800,y),fill=(*c,18))
   if n==23:
    for k in range(12):ang=k*math.tau/12;xx=480+math.cos(ang)*240;yy=270+math.sin(ang)*125;d.ellipse((xx-7,yy-7,xx+7,yy+7),fill=(171,223,105) if k==6 and j>=1 else (150,186,208))
   elif n==6 and j==1:d.rounded_rectangle((255,250,705,278),5,outline=c,width=2);d.rectangle((261,256,699,272),fill=c)
   elif n==6 and j==2:pass
   else:
    points=[(190+k*25,270+int(math.sin(k*1.6+j)*35+math.sin(k*.45)*40)) for k in range(24)];d.line(points,fill=(*c,230),width=3)
  elif 'skateboard' in a or n==0 and j==0:
   d.rounded_rectangle((300,210,660,315),50,fill=(115,62,48),outline=(174,144,102),width=5);d.ellipse((340,300,390,350),fill=(177,158,112));d.ellipse((570,300,620,350),fill=(177,158,112));d.line((345,255,615,255),fill=(190,161,129),width=3)
  elif n in (13,17):
   d.polygon([(225,150),(735,130),(755,410),(245,430)],fill=(201,189,159),outline=(120,99,74));
   for k in range(12):xx=290+k*35;yy=275+int(math.sin(k*.7)*48);d.ellipse((xx-25,yy-35,xx+25,yy+35),fill=[(96,141,164),(197,142,87),(147,113,159)][k%3])
  im.save(R/'game'/q['art'],'WEBP',quality=84)
print('art',len(list((A/'rooms').glob('*'))),len(list((A/'shots').glob('*'))))
