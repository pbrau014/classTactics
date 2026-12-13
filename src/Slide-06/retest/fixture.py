import json,sys,math
from pathlib import Path
f=json.loads(Path('fixture.json').read_text(encoding='utf-8-sig'))
assert f['units']=='diagram' and f['start']==[0,0] and f['end']==[3,4]
assert f['midpoint']==[(x+y)/2 for x,y in zip(f['start'],f['end'])]
assert math.dist(f['start'],f['end'])==f['length']==f['arrival']==(6 if '--negative' in sys.argv else 5)
print('Python parity passed')
