import json,math
from pathlib import Path
from PIL import Image,ImageDraw,GifImagePlugin
def get(n):return json.loads(Path(n+'.json').read_text(encoding='utf-8-sig'))
D,M,P=map(get,['scenes','motion','paths'])
index={}
X=get('extra')
for n,tracks in M.items():
 for t,pts in zip(tracks,P[n]):
  for i,xy in enumerate(t):
   a,b=next(((a,b) for a,b in zip(pts,pts[1:]) if i<=b[0]),(pts[-2],pts[-1]))
   assert all(abs(x-(a[j]+(b[j]-a[j])*min(1,(i-a[0])/(b[0]-a[0]))))<1e-7 for j,x in enumerate(xy,1))
 pulse=not X[n]["course"]
 base=Image.open(n+'base.png').convert('RGB');scale=base.width/D[n][2]
 pal=base.quantize(220);cols=pal.getpalette()[:660]+[0,100,69,255,255,255,167,39,51,16,46,67];pal.putpalette(cols+[0]*(768-len(cols)));base=base.quantize(palette=pal,dither=0)
 base.convert('RGB').save(n+'clean.png')
 steps=[i for i in range(181) if pulse or not i or any(math.dist(t[i],t[i-1])>1e-5 for t in tracks)]
 index[n]=steps
 with open(n+'.gif','wb') as out:
  for buf in GifImagePlugin.getheader(base,info={'version':b'GIF89a'})[0]:out.write(buf.replace(b'GIF87a',b'GIF89a'))
  prev=None
  for j,i in enumerate(steps):
   xy=[(round(t[i][0]*scale),round(t[i][1]*scale)) for t in tracks];r=math.ceil(22*scale)
   if pulse:
    xy=[tuple(round(c*scale) for c in tracks[0][(i//60)*60])]
   box=(min(x for x,y in xy)-r,min(y for x,y in xy)-r,max(x for x,y in xy)+r,max(y for x,y in xy)+r)
   a,b,c,d=(0,0,*base.size) if not prev else (min(box[0],prev[0]),min(box[1],prev[1]),max(box[2],prev[2]),max(box[3],prev[3]))
   assert a>=0 and b>=0 and c<=base.width and d<=base.height
   im=base.crop((a,b,c,d));g=ImageDraw.Draw(im)
   for z,(x,y) in enumerate(xy):
    if pulse:
     radius=round(scale*(13+7*math.sin(i*math.pi/30)**2))
     g.ellipse((x-a-radius,y-b-radius,x-a+radius,y-b+radius),outline=223,width=round(scale*2))
     continue
    team=-1 if n=='30' and z else 1
    shape=lambda arr:[(round(x-a+u*scale*team),round(y-b+v*scale)) for u,v in arr]
    g.polygon(shape([(-19,0),(-12,-6),(8,-5),(20,0),(8,5),(-12,6)]),220 if team==1 else 222)
    for k in ([-7,1] if n=='55' or z else [-4]):g.polygon(shape([(k,-4),(k+4,-4),(k+4,4),(k,4)]),221)
   dur=10*(round((steps[j+1] if j+1<len(steps) else 195)*100/30)-round(i*100/30))
   for buf in GifImagePlugin.getdata(im,offset=(a,b),duration=dur,disposal=1):out.write(buf)
   prev=box
  out.write(b';')
 im=Image.open(n+'.gif');t=0
 for j,i in enumerate(steps):
  im.seek(j);assert t==10*round(i*100/30);t+=im.info['duration']
  for track in tracks:
   x,y=track[i];assert im.getpixel((round(x*scale),round(y*scale))) is not None
 print(n,len(steps),Path(n+'.gif').stat().st_size)
Path('steps.json').write_text(json.dumps(index))
