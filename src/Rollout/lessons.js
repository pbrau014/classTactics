for(let n of [1,2]){
 d.D[n][5]=d.D[n][5].filter(s=>s[0]!=='R-DD');
 d.D[n][5].push(['R-BB',690,80,'Your possible route approaches B from the east. The illustration establishes neither your intent nor arrival time.'],['CR',142,126,'Watch the upper approach at A. Confirm your availability before the DD counts on you.']);
 d.X[n].lines=[[690,80,532,80,'Red BB · possible B approach','red']];
 d.X[n].v=d.X[n].v.map(s=>s.replace('red DD','red BB'));
 d.D[n][8]+=' The gap is a place to turn back. The diagram alone cannot establish timing or range.';
}
d.D[20][5].push(['BB',86,96,'You are the reserve. Confirm one destination and a reply time before the group relies on you.']);
d.X[20].lines=[[86,96,266,164,'Reserve approach to the west side','route'],[266,164,345,200,'Gap request · timing unknown','route'],[150,310,260,270,'CR approach to the lower opening','route']];
d.X[20].a[1][3]='Ask whether the BB can reach the west opening before the cutoff. Check the lower CR separately.';
d.D[20][8]='The BB and CR have separate approaches. A reply without an arrival estimate cannot establish either deadline.';
d.X[52].lines[1]=[680,60,615,60,'Possible incoming Red approach','red'];d.X[52].a[3]=['Red?',565,60,'The arrow shows a possible arrival from the eastern edge. No individual contact is confirmed.'];d.D[52][6][3]='Red?';
for(let n of [28,59])d.D[n][7][1]='Alternative · One base';
d.X[10].lines=[[195,193,325,185,'Central return blocked by the wall','stop']];
d.X[10].a[0][3]='Last return check at A. A watching opponent could make the route unavailable.';
d.X[10].a[2][3]='Check C separately. A move south cannot promise a return to A.';
d.X[18].v=['Green concentrates at A while Red stays near B. Compare the score changes on both sides.','If Green shifts, ask who keeps A and whether Red can still contribute at B.','A and B may have different values. Without the scoring trend the exchange is unresolved.'];
d.X[55].v=['The DD keeps the A report while the CR watches outside B.','Reconsider B only if A stays covered and the projected result requires B. Otherwise keep watching.'];
d.X[60].v=['Check the northern opening. If Red can ignore the passage, reconsider the assignment.','Compare the southern bypass with the first approach. Keep each friendly duty fixed.','No incoming route is confirmed. Check whether Red even needs this base.'];
d.X[61].v=['Presence at A is reported. The owner is still unknown.','A contest interrupts progress. Keep the last confirmed ownership until a separate update.','A new score report changes the score only. Verify control separately.'];
d.D[64][8]='The CR owns the exit until the BB accepts and the handoff occurs. Silence leaves the CR responsible or the exit uncovered. Red can stop independently.';
d.D[30][8]='Separate what you see at A from the lower approach. The two paths to C are alternatives. Before yielding either lane, check whether you can return and which objective each side gains.';
d.D[73][8]='DD1 approaches A. DD2 watches the B connection. If the forecast changes, compare a hold with a change of area. A tie needs a rule check. Three red examples cannot establish the full roster.';

