from pypdf import PdfReader,PdfWriter
import json
w=PdfWriter()
for row in json.load(open('coverage.json')):
 n=row['host'];doc=PdfReader(f'print-{n}.pdf')
 for page in doc.pages:assert len(page.extract_text().strip())>5,n
 w.append(doc,outline_item=f"{row['number']:02}    Source "+' + '.join(map(str,row['ids'])))
w.write('Three-Class-Print.pdf')
r=PdfReader('Three-Class-Print.pdf')
assert len(r.outline)==70
print(len(r.pages),len(r.outline))
