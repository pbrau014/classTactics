from PIL import Image,ImageDraw
from pathlib import Path
paths=sorted([p for p in Path('views').glob('*.jpg') if '-' not in p.stem],key=lambda p:int(p.stem))
for j in range(3):
 o=Image.new('RGB',(1200,1020),'white')
 for i,p in enumerate(paths[j*24:(j+1)*24]):
  im=Image.open(p).resize((300,169));o.paste(im,(i%4*300,i//4*170))
 o.save(f'group{j}.jpg',quality=88)
