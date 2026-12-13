import pypdfium2 as pdf
from pathlib import Path
for f in Path('.').glob('*.pdf'):
 d=pdf.PdfDocument(f);a=[]
 for j,p in enumerate(d):
  t=p.get_textpage().get_text_bounded();a.append(t)
  if f.stem=='chrome78':p.render(scale=.8).to_pil().save('p%d.png'%j)
 print(f,[len(t) for t in a],a[-1][-45:])
 if '78' in f.stem:assert 'Verify current mode' in ''.join(a)

