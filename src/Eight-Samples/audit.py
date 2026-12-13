from pathlib import Path
import pypdfium2 as pdf,json,hashlib
load=lambda f:json.loads(Path(f+'.json').read_text())
sha=lambda f:hashlib.sha256(Path(f).read_bytes()).hexdigest().upper()
assert sha('source-copy.html')=='AF53D51DE918EFA96EA4B0352E132E0303FA5DA8278804921A0CCF43A1C630A5'
assert sha('Slide-06.html')=='BC4CA694BEE44D57B29553B46E2B7456655FE8CE5E810D931C15C870D5B4763E'
assert sha('motion.json')=='CB86ED31F1729A2391695333E9D0E1279A6D402F165AD0805567E042E94CA362'
assert sum(map(len,load('patches').values()))==1396
for b in ['chrome','msedge']:
 for n in [9,21,30,32,53,64,73,78]:
  doc=pdf.PdfDocument(b+str(n)+'.pdf')
  t=[p.get_textpage().get_text_bounded() for p in doc]
  assert all(x.strip() for x in t) and 'Alternative' in ''.join(t)
  if n==78:
   assert 'Verify current mode and season rules' in t[-1] and all(f'0{j} ·' in ''.join(t) for j in range(1,8))
 a=load(b+'passedtime');assert len(a)==7
 durations=[]
 for chart in a:
  assert chart['error']<1
  for r,stages in enumerate(chart['rates']):
   for j,(stop,count,ms) in enumerate(stages):
    assert stop==60*(j+1) and count==61
    durations.append(abs(ms-2000/(r+1)))
 assert max(durations)<17
 m=load(b+'final');rows=m['rows'];assert rows[2][2]-rows[0][2]<=32
 warm=[sorted(r)[18] for r in m['warm'].values()];assert max(warm)<=250
 perf=load(b+'timing');assert len(perf)==6 and all(len(t['rows'])==20 for t in perf)
 worst=[max(sorted(row[i] for row in t['rows'])[18] for t in perf) for i in range(3)]
 assert all(w<=lim for w,lim in zip(worst,[3000,150,100]))
 print(b,'drift',max(durations),'ms, worst p95',worst,'warm',warm,'memory',rows)
print('verified',sha('Sample-playbook.html'))
