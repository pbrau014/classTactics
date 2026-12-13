from pathlib import Path
import pypdfium2 as pdf
allfiles=list(Path().glob('print-*.pdf'))
blank=[]
for p in allfiles:
 doc=pdf.PdfDocument(str(p))
 for i,page in enumerate(doc):
  text=page.get_textpage().get_text_bounded().strip()
  if len(text)<8:blank.append((p.name,i))
print('print checks',len(allfiles),blank)
assert len(allfiles)==69 and not blank
