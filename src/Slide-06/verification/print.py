from pathlib import Path
import pypdfium2 as pdf
for f in Path('.').glob('*.pdf'):
 doc=pdf.PdfDocument(f);print(f,len(doc))
 for i,p in enumerate(doc):
  t=p.get_textpage().get_text_bounded()
  print(i,len(t),t.find("At equal speed"),t.find("arrives first"), t.find("Alternative"))
  if f.stem.startswith('chrome'):p.render(scale=1).to_pil().save(f.stem+str(i)+'.png')
