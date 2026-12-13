import hashlib,json,zipfile
from pathlib import Path
from pypdf import PdfReader
root=Path.cwd()
assert len(PdfReader('Three-Class-Print.pdf').outline)==70
base=root.parent/'Eight-Samples'
trial=root.parent/'Slide-06'
files={i:Path(i) for i in ['Three-Class-Playbook.html','Three-Class-Print.pdf','Release-review.html','TRACKER.md','release.json','coverage.json','requirements.json']}
for p in Path('Model').iterdir():files[p.as_posix()]=p
for p in ['notes-results.json','objects-results.json','chrome.json','msedge.json','chromeeditionTiming.json','msedgeeditionTiming.json','chromeeditionWarm.json','msedgeeditionWarm.json','chromepassedtime.json','msedgepassedtime.json','samples.log','geometry.log','hash.log','settledChrome.log','settledEdge.log','edchrome.log','ededge.log','patches.json','notes-test.cjs','objects-test.cjs','screen-test.cjs','focus-test.cjs','paper.cjs','ed-trial.cjs','ed-recovery.cjs','ed-regression.cjs','ed-finalmotion.cjs','measure.cjs','ed-touch.cjs','ed-check.cjs','ed-warm.cjs','ed-full.cjs','join.py','tables.json','log.txt','release-ledger.cjs']:
 files['Evidence/'+p]=Path(p)
for p in ['Sample-playbook.html','Verification.md','motion.wl','motion.json','paths.json','scenes.json','patches.json','Slide-06.html']:files['Recovery/Eight-Samples/'+p]=base/p
for p in ['model.wl','model.json','frames.json','Review.md']:files['Recovery/Slide-06/'+p]=trial/p
for p in ['tables.json','coverage.json','Playbook.html','publish.cjs','lessons.js','links.js','contexts.js','directions.js','cues.js','printing.js','edition.css','fullscreen.js','screen.css']:files['Recovery/Rollout/'+p]=Path(p)
files['Recovery/Eight-Samples/source-copy.html']=base/'source-copy.html'
assert hashlib.sha256(files['Recovery/Eight-Samples/source-copy.html'].read_bytes()).hexdigest().startswith('af53d51de918')
data={k:hashlib.sha256(v.read_bytes()).hexdigest() for k,v in files.items()}
Path('SHA256-release.txt').write_text(''.join(f'{v}  {k}\n' for k,v in data.items()))
with zipfile.ZipFile('Three-Class-Package.zip','w',compression=zipfile.ZIP_DEFLATED,compresslevel=3) as z:
 for k,v in files.items():z.write(v,k)
 z.write('SHA256-release.txt')
with zipfile.ZipFile('Three-Class-Package.zip') as z:
 for k,h in data.items():assert hashlib.sha256(z.read(k)).hexdigest()==h
print('Verified',len(data),'entries')




