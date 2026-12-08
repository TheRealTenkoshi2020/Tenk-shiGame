import sys,math
from PIL import Image,ImageDraw
out=sys.argv[1];cols=int(sys.argv[2]);w=int(sys.argv[3]);files=sys.argv[4:]
ims=[Image.open(f).convert('RGB') for f in files]
h=int(w*ims[0].height/ims[0].width) if ims else w
rows=math.ceil(len(ims)/cols);M=Image.new('RGB',(cols*(w+4),rows*(h+18)),'#223')
d=ImageDraw.Draw(M)
for i,(f,im) in enumerate(zip(files,ims)):
  im=im.copy();im.thumbnail((w,h));x=(i%cols)*(w+4);y=(i//cols)*(h+18);M.paste(im,(x,y+16));d.text((x+2,y+2),f.split('/')[-2]+'/'+f.split('/')[-1],fill='#fff')
M.save(out)
