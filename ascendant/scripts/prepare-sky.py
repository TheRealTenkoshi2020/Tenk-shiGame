"""Offline HDR display conversion. Blender -b --python scripts/prepare-sky.py."""
import bpy, pathlib, numpy as np, zlib, struct, json
root=pathlib.Path(__file__).resolve().parents[1]
image=bpy.data.images.load(str(root/'assets/art63/industrial_sunset_02_puresky_1k.hdr'));w,h=image.size
p=np.array(image.pixels[:],dtype=np.float32).reshape(h,w,4)[::-1,:,:3];l=p@np.array([.2126,.7152,.0722]);exposure=.25/max(.0001,float(np.median(l)));x=p*exposure
x=np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1);x=np.where(x<=.0031308,x*12.92,1.055*np.power(x,1/2.4)-.055);rgb=(x*255).astype('uint8')
def chunk(t,data):return struct.pack('!I',len(data))+t+data+struct.pack('!I',zlib.crc32(t+data)&0xffffffff)
data=b''.join(b'\0'+row.tobytes() for row in rgb);png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('!2I5B',w,h,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(data,8))+chunk(b'IEND',b'')
(root/'assets/art63/industrial-sunset-sky.png').write_bytes(png)
(root/'assets/art63/sky-config.json').write_text(json.dumps({'source':'industrial_sunset_02_puresky','displayExposure':exposure,'environmentStops':round(float(np.log2(exposure))),'method':'Median-radiance normalization; original HDR preserved'},indent=2)+'\n')
print('SKY_EXPOSURE',exposure,'dimensions',w,h)
