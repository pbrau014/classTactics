import json,hashlib,re,base64
from pathlib import Path
from PIL import Image,ImageChops
import numpy as np
from pypdf import PdfReader
def load(s):return json.loads(Path(s+'.json').read_text())
for k in ['chrome','msedge']:
 d=load(k+'-tests'); r=load(k+'-stress')
 assert not d.get('error') and not d['external'] and not d['errors']
 assert d['retry']==[0,-1,False,'H2'] and d['opening'][0:2]==[0,False] and d['revealed'][0:2]==[1,True]
 assert d['steps']==[428,130,131,130] and d['water'][0]==d['water'][1] and d['manual']==d['paused']
 assert d['zoom'][1]>=18 and not d['touchWater'][1] and d['touch'][0]==390
 assert all(a[0]==a[1] and a[3]>=16 and a[6]>=44 for a in d['sizes'])
 assert r['failure'][1:] == [True,'hidden'] and r['seekMismatch']==[] and r['rapid']==[0,'A',False] and r['hidden'][1]==r['hidden'][2]
 for phase in ['cold','warm']:
  doc=PdfReader(k+'-'+phase+'.pdf');assert len(doc.pages)==1
  txt=doc.pages[0].extract_text()
  assert txt.index('Choose Route')<txt.index('Alternative')<txt.index('arrives first')
 print(k,'interaction + print checks passed')
assert not ImageChops.difference(Image.open('chrome-cold0.png'),Image.open('chrome-warm0.png')).getbbox()
print('Cold and warm print pixels identical')
html=Path('../Slide-06.html').read_text(encoding='utf-8-sig');gif=Path('../routes.gif').read_bytes()
assert base64.b64encode(gif).decode() in html
f=load('../frames');im=Image.open('../routes.gif')
assert len(f)==im.n_frames==429
for i,(k,t,x,y) in enumerate(f):
 im.seek(i)
 if not t:elapsed=0
 assert t==elapsed and im.convert('RGB').getpixel((round(3.2*x),round(3.2*y)))==(0,100,69)
 elapsed+=im.info['duration']
print('429 GIF frames, timestamps, centers and embedded asset verified')

