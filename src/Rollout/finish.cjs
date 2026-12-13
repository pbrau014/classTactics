const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''),raw=read('Playbook.html'),src=read('../Eight-Samples/source-copy.html'),notes=JSON.parse(src.split('const notes = ').at(-1).split(';\n')[0]),tables=require('./tables.json'),rows=tables.slice(4,11).flatMap(t=>t.slice(1)),cov=require('./coverage.json');
if(new Set(rows.map(r=>+r[0].split(' ')[0])).size!==122||Object.keys(notes).length!==17)throw Error('inventory');
let [top,js]=raw.split('</script><script>'),[head,json]=top.split('application/json">'),d=JSON.parse(json);
d.jumps=notes;d.D[73][7]=['Push · Group','Hold · Area','Change · Forecast'];
d.D[1][7]=['Check C','Check the exit','Watch B'];d.X[1].v=['Start with the green DD. Trace the blue course to the west edge of C.','Ask the BB at the lower right to confirm the exit. A reply is still needed.','The red DD might turn toward B. Follow the red dotted arrow, then check for a new report.'];
d.D[2][1]='What can the DD report before the BB replies?';d.D[2][8]='Report the gap at C. Keep the exit unconfirmed until the BB replies.';
d.D[17][8]='Keep the task at the west edge. Compare the reserve position with the connection in source 52.';
d.D[52][8]='CR2 relays the first report. The red arrow belongs to the possible eastern approach. No specific red ship has been identified.';
d.D[75][7]=['Initial reading','Different outcome','Missed report'];d.D[75][8]='The group reached A in this illustration. Compare a different result, then a missing report. Which changes the evidence you had at the time?';d.X[75].v=['DD1 can see the edge of A. State what you would need from the relay.','The group did not reach A. Your original information has not changed.','CR2 had already reported a broken link. This new fact changes what DD1 could reasonably expect.'];
for(let n of [28,59]){d.D[n][7]=['Two areas','One base'];d.X[n].v=['Count A and B as separate objectives.','Only A counts. West and east are entrances to the same base.'];if(n===59){d.D[n][7].push('West request','Help missing');d.X[n].v.push('The CR accepts the western request. The BB at the eastern entrance has no confirmed helper.','Neither entrance can count on the CR. Keep the DD and BB on their own reports.')}}
let sub=(a,b)=>{if(!js.includes(a))throw Error(a.slice(0,60));js=js.replace(a,()=>b)};
sub('ctx.canvas.remove();ctx.canvas.height=1;window.chartSurface=null','ctx.canvas.remove()');
sub("window.addEventListener('hashchange',mount);mount();",read('links.js'));
sub("if(!order.includes(n))n=1;",`if(!order.includes(n))n=1;prepareLinks(n,requested);`);
sub('if(spec){names[n]=events[1]+\' · compare\';variants[n]=spec.v}',"if(spec){names[n]=n===1?'Choose a starting point':n===75?'Compare the evidence':'Compare conditions';variants[n]=spec.v}");
sub("if(spec)instruction[n]=(spec.course?'Trace '+spec.course+' along the dashed course. ':'The ring marks the current check. ')+events.join(' → ')+'.';",`if(spec)instruction[n]=n===1?'Press Play to follow the green DD. Enter the map to pause. Point to a ship or arrow to inspect it.':(spec.course?'Follow '+spec.course+' along the dashed path. ':'Follow the highlighted labels. ')+events.join(' → ')+'.';`);
sub("if(n===28||n===59){let e=els.get('cue3');",`if(n===28||n===59){let single=mode>0;events[3]=single?'Review':'B';$('[data-event="3"]').textContent='4 · '+events[3];instruction[n]=single?'Trace both entrances to A. Only one base counts.':'Compare A and B before counting entrances.';let e=els.get('cue3');`);
sub("e.g.style.visibility=mode===1?'hidden':'';if(mode===1)",'if(single)');
sub("e.g.querySelector('text').textContent='—'","e.g.querySelector('text').textContent='↺'");
sub("e.name='B';e.g.setAttribute('aria-label','B')}refresh()", "e.name='B';e.g.setAttribute('aria-label','B')}refresh();if(!pin)show('')");
sub("if(n===75&&!shown&&!mode)",'if(n===75&&!shown&&!mode)');
sub("if(n===75)update()", "if(n===75){assessed=true;update()}");
sub("let encoded;let [title", "let assessed=false,encoded;let [title");
sub("n===75&&j>0&&!shown&&mode===0","n===75&&j>0&&!assessed");
sub("if(n===75&&!shown&&!mode){note=", "if(n===75&&!assessed){note=");
sub("if(n===17)move('CR',mode?280:562,mode?273:185);",`if(n===17){move('CR',mode?280:562,mode?273:185);els.get('line1').g.querySelector('path').setAttribute('d',mode?'M105 200L280 273':'M105 200L280 320')}`);
sub("if(n===62)node('areaA'",`if(n===62)node('areaA'`);
sub("if(n===36){let e=els.get('CR');",`if(n===36){let e=els.get('CR');`);
sub("if(n===9&&id==='CR'", "if(n===62&&id==='R-CR')return mode&&step>=120?'The exit is confirmed. A later return would need a new report.':'Keep the original contest until departure is verified.';if(n===9&&id==='CR'");
sub("if(n===73||n===78){let s=ships[6]","if([73,74,75,78].includes(n)){let s=ships[6]");


sub("path+(type&&type!=='stop'?",`path+(type==='stop'?'<path d="M'+(u-6)+' '+(v-6)+'l12 12m-12 0l12 -12" stroke="#782b12" stroke-width="4"/>':'')+(type&&type!=='stop'?`);
sub("if(n===1||n===2)node('B'",`if(n===1||n===2)node('B'`);
sub("if(spec){\n let idx=Math.floor(step/60);",`if(spec){
 let idx=Math.floor(step/60);`);
sub("e.desc=()=>a[3]+(j===idx?' '+spec.v[mode]:'')","e.desc=()=>a[3]+(j===idx&&n!==75&&n!==26&&n!==62?' '+spec.v[mode]:'')");




sub("◆ Green|Friendly symbol in this key. Color and the written side agree.~◇ Red|Opposing example. A mirrored symbol alone does not establish movement.~DD ▸|Destroyer. The letters identify the class.~CR ▰|Cruiser. The tag stays with its own hull.~BB ▬|Battleship. The longer token is a class cue.~→ Course|Only the arrow indicates a proposed direction.", "Green DD|One bar identifies the destroyer. Green marks your side.~Red DD|The opposing symbol faces left. Its orientation alone does not establish movement.~Green CR|Two bars identify this cruiser. Check its individual tag.~Green BB|Three bars identify the battleship. Read its tag before assigning a role.~Course|A dashed path and pointed arrow show a possible course. Follow the arrow from its origin.~Connection|The solid line joins two roles. It gives no travel order.~Stop|The cross marks an interrupted line. Look for it on the west side of the island in source 3.");
sub("let buttons=all('.matrix button')",`if(n===4)all('.matrix button').forEach((b,j)=>{let mark=j<4?'<g transform="translate(36 15) scale('+(j===1?-1:1)+' 1)"><path fill="'+(j===1?'#ad2934':'#006445')+'" d="M-19 0 -12 -6 8 -5 20 0 8 5 -12 6Z"/>'+Array.from({length:[1,1,2,3][j]},(_,k)=>'<rect x="'+(7*k-[2,2,5,9][j])+'" y="-4" width="4" height="8" fill="white"/>').join('')+'</g>':'<path d="M5 15H60" stroke="'+(j===6?'#8b4611':'#19669a')+'" stroke-width="3" stroke-dasharray="'+(j===5?'none':'7 4')+'"/>'+(j===4?'<path fill="#19669a" d="M54 8L70 15 54 22Z"/>':j===6?'<path stroke="#782b12" stroke-width="3" d="M54 8L68 22M54 22L68 8"/>':'');b.insertAdjacentHTML('afterbegin','<svg class="sample" aria-hidden="true" viewBox="0 0 74 30">'+mark+'</svg>')});
let buttons=all('.matrix button')`);
sub("$('#reset').onclick=()=>choose(0);choose(0);",`$('#reset').onclick=()=>choose(0);choose(0);`);



sub('s[1],s[2]+27)','s[1],s[2]+([74,75].includes(n)?65:27))');head=head.replace('</style>',read('edition.css')+'</style>').replace('<main></main>','<progress aria-label="Lesson progress" max="70"></progress><main></main><footer hidden></footer>');
fs.writeFileSync('Three-Class-Playbook.html',head+'application/json">'+JSON.stringify(d).replaceAll('<','\\u003c')+'</script><script>'+js);


