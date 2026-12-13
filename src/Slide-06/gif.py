from PIL import Image,ImageDraw,GifImagePlugin,ImageFont
import json,math
from pathlib import Path
m=json.load(open('model.json'));base=Image.open('base.png').convert('RGB')
pal=base.quantize(224);cols=pal.getpalette()[:672]+[0,100,69,255,255,255,16,46,67,23,95,152,143,72,20];pal.putpalette(cols+[0]*(768-len(cols)));base=base.quantize(palette=pal,dither=0)
out=open('routes.gif','wb')
for buf in GifImagePlugin.getheader(base,info={'version':b'GIF89a'})[0]:out.write(buf.replace(b'GIF87a',b'GIF89a'))
font=ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf',42)
allf=[];sc=3.2
for k in 'AB':
 f=m[k]['frames'];prev=None
 for i,(t,x,y) in enumerate(f):
  cx,cy=round(x*sc),round(y*sc)
  box=(max(0,cx-102),max(0,cy-139),min(base.width,cx+102),min(base.height,cy+106))
  a,b,c,d=(0,0,*base.size) if not prev else (min(box[0],prev[0]),min(box[1],prev[1]),max(box[2],prev[2]),max(box[3],prev[3]))
  im=base.crop((a,b,c,d));g=ImageDraw.Draw(im);X,Y=cx-a,cy-b
  g.polygon([(X+4*u,Y+4*v) for u,v in [(-17,0),(-12,-4),(-5,-5),(9,-3),(18,0),(9,3),(-5,5),(-12,4)]],224,224,width=4)
  g.polygon([(X-26,Y-10),(X+20,Y-10),(X+36,Y),(X+20,Y+10),(X-26,Y+10)],225);g.rectangle((X-8,Y-16,X+8,Y+16),224)
  ty=Y-112 if i==0 else Y-59
  g.text((X,ty),'DD',font=font,anchor='mm',fill=226,stroke_width=3,stroke_fill=225)
  if 0<i<len(f)-1:
   u,v=f[i+1][1]-x,f[i+1][2]-y;l=math.hypot(u,v);u/=l;v/=l
   g.polygon([(X+u*r-v*s,Y+v*r+u*s) for r,s in [(97,0),(74,-16),(76,0),(74,16)]],227 if k=='A' else 228)
  delay=(round(f[i+1][0]*100)-round(t*100))*10 if i+1<len(f) else 500
  for buf in GifImagePlugin.getdata(im,offset=(a,b),duration=delay,disposal=1):out.write(buf)
  allf.append([k,round(t*100)*10,x,y]);prev=box
out.write(b';');out.close()
gif=Image.open('routes.gif');now=0
for i,(k,t,x,y) in enumerate(allf):
 gif.seek(i)
 if t==0:now=0
 assert now==t and gif.convert('RGB').getpixel((round(x*sc),round(y*sc)))==(0,100,69)
 now+=gif.info['duration']
print(gif.n_frames,Path('routes.gif').stat().st_size)
json.dump(allf,open('frames.json','w'))
