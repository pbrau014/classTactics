import numpy as np,json,re,math
from pathlib import Path
m=json.loads(Path('model.json').read_text())
def path(c):
 t=np.linspace(0,1,10001)[:,None];n=len(c)-1
 return sum(math.comb(n,i)*t**i*(1-t)**(n-i)*p for i,p in enumerate(c))
land=[np.array(list(map(int,re.findall(r'\d+',s)))).reshape(-1,2) for s in re.findall('class="map-land[^"]*" d="([^"]+)',Path('Opening.html').read_text(encoding='utf8'))]
for k,p in zip('AB',[path([[45,210],[162,195],[303,211]]),np.vstack([path([[45,210],[13,275],[24,427],[142,427]]),path([[142,427],[269,427],[294,376],[303,211]])[1:]])]):
 s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]
 f=np.array(m[k]['frames']);err=max(abs(np.interp(f[:,0]*60,s,p[:,j])-f[:,j+1]).max() for j in range(2))
 gap=1000
 for l in land:
  for a,b in zip(l,np.roll(l,1,axis=0)):
   v=b-a;u=p-a;gap=min(gap,np.linalg.norm(u-np.clip((u*v).sum(1)/(v@v),0,1)[:,None]*v,axis=1).min())
 print(k,len(f),s[-1],gap,err,np.diff(f[:,0]).min())
 assert len(land)==5 and gap>25 and p.min()>25 and p[:,1].max()<445 and (p[:-1,0]<303).all() and np.allclose(p[-1],[303,211]) and err<.01

