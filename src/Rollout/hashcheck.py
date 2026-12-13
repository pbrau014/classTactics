from PIL import Image
import json,hashlib
from pathlib import Path
for n,rows in json.load(open('patches.json')).items():
 im=Image.open('../Slide-06/routes.gif' if n=='6' else n+'.gif')
 assert im.n_frames==len(rows)
 for i,(*box,sha) in enumerate(rows):
  im.seek(i)
  assert hashlib.sha256(im.crop(box).convert('RGBA').tobytes()).hexdigest()==sha,(n,i)
 print(n,im.n_frames,'matched')
