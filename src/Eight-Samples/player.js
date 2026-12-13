'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],data=JSON.parse($('#data').textContent),{D,M,P,F,G,B}=data;
const order=[6,9,21,64,30,32,53,73,78],alias={31:30,33:32,65:64,72:73};
const $main=$('main'),num=n=>String(n).padStart(2,'0'),toBytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let dispose=()=>{},trialFrame;
$('nav').innerHTML=order.map(n=>'<a href="#'+n+'" aria-label="Source '+n+'">'+num(n)+'</a>').join('');
function mount(){
 dispose();dispose=()=>{};
 let requested=Number(location.hash.slice(1).replace('slide-','')),n=alias[requested]||requested;if(!order.includes(n))n=9;
 all('nav a').forEach(a=>a.hash==='#'+n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $main.classList.toggle('graph',n===32);$main.classList.toggle('tall',n===30);$main.replaceChildren();$main.style.padding=n===6?'0':'';scrollTo(0,0);
 if(n===6){
 if(!trialFrame){trialFrame=document.createElement('iframe');trialFrame.title='Slide 6 · Compare two journeys';trialFrame.srcdoc=new TextDecoder().decode(toBytes(data.six));document.body.append(trialFrame);
 trialFrame.onload=()=>{if(trialFrame.hidden)trialFrame.contentWindow.suspendTrial?.()}}
 else{trialFrame.hidden=false;trialFrame.contentWindow.wakeTrial?.()}
 dispose=()=>{trialFrame.hidden=true;trialFrame.contentWindow.suspendTrial?.()};return}
 const transferred=Object.keys(alias).find(i=>alias[i]===n),header=title=>'<div class="over">Map reading &nbsp; / &nbsp; Source '+num(n)+(transferred?' &nbsp; + &nbsp; '+transferred:'')+'</div><h1 tabindex="-1">'+title+'</h1>';
 if(n===32){graph(header);return}
 let [title,question,w,h,caps,ships,events,options,answer]=D[n],step=0,mode=0,help=true,stopped=false,tied=false,playing=false,hold=false,pin='',raf=0,dead=false,ready=false,shown=false,then=0,elapsed=0,rate=1,current=-1,stopAt=180,bypass=false;
 const moving=ships.filter(a=>a.length>4),tracks=M[n],steps=F[n],pos=(s,i)=>s.length>4?tracks[moving.indexOf(s)][i]:s.slice(1,3);
 const names={9:'When help arrives',21:'Observation boundary',30:'Reading at A',53:'Reply at A',64:'Covering role',73:'Change cue',78:'Team choice'};
 const variants={
 9:['Watch the helper badge when DD reaches the west rim.','Keep the DD track fixed. Recheck the helper two seconds later.','The same approach has no acknowledged help.'],
 21:['Stop at the ring and wait for evidence.','Report a sighting after the pause at the ring.','Keep the ring empty. An unseen position stays unknown.'],
 30:['Hold at the A rim. Verify that the present group can stay connected.','The upper approach suggests a push. Check A again before leaving the passage.','The lower passage suggests a rotation. The original A group could lose help.'],
 53:['No verified reply. Stop at the observation.','Check the observed reply before deciding whether to continue.','Only verified clearance removes the reply-dependent decision. Preserve the outcome check.'],
 64:['Compare the reply event with the later handoff.','A request was sent. No player has confirmed the transfer.','The BB cannot accept. Reassess the withdrawal.'],
 73:['Group at A · Test a local advantage only while the relay is ready.','Secured A · Retain the area if holding still wins on points.','Forecast · Reassess if the time or score changes. A tie gives no automatic win.'],
 78:['DD1 checks A with CR1. Reconsider if either role is lost.','Keep the A report current while DD2 watches B. A changed score reopens the choice.']};
 $main.innerHTML=header(title)+'<div class="layout"><div><div class="view"><div id="chart" style="aspect-ratio:'+w+'/'+h+'"><canvas width="2304" height="'+Math.round(2304*h/w)+'"></canvas><svg viewBox="0 0 '+w+' '+h+'" aria-label="Interactive diagram, '+title+'"></svg></div></div><div class="key"><span class="green">Green · your team</span><span class="red">Red · opposition</span><span>DD destroyer · CR cruiser · BB battleship</span></div><div class="transport"><button id="play" class="primary" disabled>Play</button><button id="back" aria-label="Previous frame">−</button><input id="time" type="range" aria-label="Lesson timeline" min="0" max="180" value="0"><button id="next" aria-label="Next frame">+</button><span id="readout"></span><select id="speed" aria-label="Speed"><option value="1">1×</option><option value="2">2×</option></select></div><div class="row" id="events">'+events.map((e,j)=>'<button data-event="'+j+'">'+(j+1)+' · '+e+'</button>').join('')+'</div><button id="zoom">Enlarge map</button> <select id="inspect" aria-label="Inspect a marker"></select> <button id="retry">Retry</button><p class="small" id="status" role="status">Preparing the offline chart…</p></div><aside><div class="over">Your decision</div><h2>'+question+'</h2><p id="state"></p><div id="panel" aria-live="polite"><div id="name"></div><p id="tip"></p><button id="unpin" hidden>Unpin</button></div><div id="story"><h3>'+names[n]+'</h3><div class="row">'+options.map((s,i)=>'<button data-choice="'+i+'">'+s+'</button>').join('')+'</div><p class="small" id="local"></p><div id="extra"></div><details><summary>Alternative · '+names[n]+'</summary><p id="alt"></p></details><button id="confirm">Confirm decision</button> <button id="explain" hidden>Show explanation</button><p id="answer" hidden>'+answer+'</p></div></aside></div><div id="print"></div><div id="notes"></div>';
 const empty=$('canvas');
 if(window.chartSurface){if(chartSurface.height!==empty.height)chartSurface.height=empty.height;empty.replaceWith(chartSurface)}
 else window.chartSurface=empty;
 const map=$('#chart'),svg=$('svg'),ctx=$('canvas').getContext('2d',{willReadFrequently:true}),range=$('#time'),play=$('#play'),panel=$('#panel'),status=$('#status'),inspect=$('#inspect'),els=new Map,cache=[],parts=[];
 if(n===78)$('#notes').innerHTML=data.notes;
 if(n===9)$('#local').setAttribute('aria-label','When help arrives');
 const instruction={9:'Compare when the green DD reaches the rim and when the green CR can help.',21:'Follow the green DD to the ring. Treat a possible meeting as a prediction.',64:'Trace the CR’s exit away from the gap. Watch the BB’s reply separately.',30:'Trace both paths to C. Select markers 1, 2 or 3 to compare readings at A.',53:'Stop at each event. Keep A in view and check the reply before continuing.',73:'Select a number to compare the group, area and forecast. The objective is to win on points.',78:'Select DD1, then inspect its helper CR1. Check the score before changing plans.'};
 $('#status').setAttribute('aria-live','polite');
 const stamp=i=>Math.round(i*100/30)*10;
 function label(x,y,s,size=16){return '<text x="'+x+'" y="'+y+'" font-size="'+size+'">'+s+'</text>'}
 function node(id,name,desc,html,x,y,action){
 let g=document.createElementNS(svg.namespaceURI,'g');g.setAttribute('tabindex',0);g.setAttribute('role','button');g.setAttribute('aria-label',name);g.setAttribute('aria-pressed','false');g.innerHTML=html;svg.append(g);
 let item={id,name,desc,g,action};els.set(id,item);g.dataset.id=id;move(id,x,y);
 g.onpointerenter=()=>{if(!pin)show(id)};g.onpointerleave=()=>{if(!pin)show('')};g.onfocus=()=>{freeze();if(!pin)show(id)};g.onblur=()=>setTimeout(release,0);
 g.onclick=()=>{if(action){action();return}select(pin===id?'':id)};g.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();g.onclick()}};
 }
 function move(id,x,y){els.get(id).g.setAttribute('transform','translate('+x+' '+y+')')}
 function refresh(){inspect.replaceChildren(new Option('Inspect a marker',''));for(let e of els.values())inspect.add(new Option(e.name,e.id));inspect.value=pin}
 function show(id){
 let e=els.get(id);$('#name').textContent=e?e.name:'Read the chart';$('#tip').textContent=e?(typeof e.desc==='function'?e.desc():e.desc):instruction[n];panel.classList.toggle('active',!!e);$('#unpin').hidden=!pin;
 }
 function select(id){pin=id;for(let e of els.values())e.g.setAttribute('aria-pressed',String(e.id===id));inspect.value=id;show(id);if(pin)freeze();else release()}
 function freeze(){if(!hold){hold=true;cancelAnimationFrame(raf)}}
 function release(){if(dead||!hold||pin||map.contains(document.activeElement)||map.matches(':hover')||panel.matches(':hover'))return;hold=false;show('');if(playing){then=performance.now();raf=requestAnimationFrame(tick)}}
 function outside(e){if(!hold||pin||map.contains(e.target)||panel.contains(e.target))return;let a=map.getBoundingClientRect(),z=panel.getBoundingClientRect();if(e.clientX>=a.right&&e.clientX<=z.left&&e.clientY>=a.top&&e.clientY<=a.bottom)return;release()}
 function escape(e){if(e.key==='Escape'){document.activeElement.blur();select('');show('')}}
 function hidden(){if(document.hidden)stop()}
 document.addEventListener('pointermove',outside);document.addEventListener('keydown',escape);document.addEventListener('visibilitychange',hidden);
 map.onpointerenter=e=>{if(e.pointerType!=='touch')freeze()};map.onpointerdown=e=>{if(e.pointerType==='touch')stop()};panel.onpointerleave=release;
 inspect.onchange=()=>{stop();select(inspect.value)};$('#unpin').onclick=()=>select('');
 function alt(j){return ()=>{if(n===53&&step<60){status.textContent='Reach the reply before comparing alternatives.';return}change(j)}}
 for(let [id,x,y,r,d] of caps)node(id,id==='?'?'Observation boundary':'Area '+id,()=>d+(n===30&&id==='A'?' '+variants[n][0]:''),'<circle r="'+r+'" fill="transparent"/>'+label(0,6,id,20),x,y);
 const arrow=(x,y,angle,color)=>'<path transform="translate('+x+' '+y+') rotate('+angle+')" d="M-10 -7 L10 0 -10 7 -6 0Z" fill="'+color+'"/>';
 for(let [idx,s] of moving.entries()){
 let [id,x,y]=s,route=P[n][idx],mid=route[1],ang=Math.atan2(mid[2]-y,mid[1]-x)*180/Math.PI,clr=id.startsWith('R')?'#9f2434':'#125886';
 node('path'+id,id+' · path',n===64?'The cruiser’s exit leads away from the red group.':n===30?'This path belongs to '+id+' and ends on C. It is only one possible journey.':n===9&&id==='CR'?'The lower path shows the helper’s position. Its availability changes independently.':'Follow '+id+' from its own origin. The dashed line shows possible movement.','<polyline points="'+route.map(p=>p.slice(1).join(',')).join(' ')+'" fill="none" stroke="transparent" stroke-width="13"/>',0,0);
 node('arrow'+id,id+' · direction','This arrow belongs to '+id+'. Follow its point along the marked path.',arrow(0,0,ang,clr)+'<circle r="11" fill="transparent"/>',(x+mid[1])/2,(y+mid[2])/2);
 }
 function tag(id,x,y,name,text,j,red=false){node(id,name,()=>n===73&&!help?'Without the relay, neither dependent option is available.':text,'<rect x="-12" y="-12" width="24" height="24" rx="5" fill="'+(red?'#992733':'#16526a')+'"/><text fill="white" style="stroke:none;fill:white" font-size="15" y="5">'+id+'</text>',x,y,j===undefined?null:alt(j))}
 if(n===30){tag('1',219,194,'Hold · A rim',variants[n][0],0);tag('2',158,204,'Push · approach',variants[n][1],1);tag('3',309,278,'Rotate · lower passage',variants[n][2],2)}
 if(n===73){tag('1',305,161,'Group at A',variants[n][0],0);tag('2',298,255,'Secure area',variants[n][1],1);tag('3',463,157,'Forecast',variants[n][2],2)}
 if(n===73||n===78){let a=n===73?'M545 116 L622 120':'M597 176 L652 170';node('link','Conditional link to B',()=>help?'DD2 can report along this link. It does not order a transfer.':'Help is unavailable. Neither dependent option can use the relay.','<path d="'+a+'" stroke="#826017" stroke-width="4" stroke-dasharray="6 4"/>',0,0)}
 if(n===64){node('gap','Gap · handoff',()=>state(),'<path d="M685 269L495 198" stroke="#94611d" stroke-width="3" stroke-dasharray="4 5"/><circle cx="495" cy="198" r="15" fill="#f7ead1" stroke="#805710"/>'+label(495,170,'GAP'),0,0)}
 if(n===53)node('reply','Reply cue',()=>step<60?'Approach A before assessing the response.':variants[n][mode],'<circle r="13" fill="#f8edcd" stroke="#74521e"/>'+label(0,5,'?',15),305,156);
 function ship(s){
 let [id,x,y,job]=s,red=id.startsWith('R-'),short=id.replace('R-',''),stat=s.length===4,col=red?'#a72733':'#006445',bars=short.startsWith('DD')?1:short.startsWith('CR')?2:3;
 let hull='<g transform="scale('+(red?-1:1)+' 1)"><path d="M-19 0 -12 -6 8 -5 20 0 8 5 -12 6Z" fill="'+col+'"/>'+Array.from({length:bars},(_,j)=>'<rect width="4" height="8" x="'+(j*7-bars*3.5)+'" y="-4" fill="white"/>').join('')+'</g>';
 let role=(red?'Red ':'Green ')+short;
 node(id,role,()=>job+' '+dynamic(id),'<rect x="-24" y="-28" width="48" height="40" fill="transparent"/>'+(stat?hull:'')+label(0,-10,short,16),x,y)}
 ships.forEach(ship);
 if(n===73||n===78){let s=ships[6];node('wide','Wide lane','The wide lane belongs to the green BB. Check its distance from the main group.',label(0,0,'Wide lane'),s[1],s[2]+27)}
 function state(){
 switch(n){
 case 9:return (step<60?'DD approaching. ':'DD at the rim. ')+(mode===2?'No reply.':step>=(mode?120:60)?'Help confirmed.':'Help pending.')+(step>=180?' Red response reported.':'');
 case 21:return step<60?'Approaching the ring.':step<120||!mode?'Possible contact. No sighting yet.':mode===1?'Sighting confirmed to the east.':'No contact reported. The route beyond the ring is unknown.';
 case 64:return (step<60?'Request sent.':mode===1?'No reply. Coverage unconfirmed.':mode===2?'Helper unavailable. Reassess the exit.':step<120?'BB accepted. Transfer pending.':'BB owns the gap.')+(stopped?' Red group stopped.':' Red movement remains uncertain.');
 case 30:return ['A rim · Hold','Upper approach · Push','Lower passage · Rotate'][mode]+' is a possible reading. The two C routes are independent.';
 case 53:return step<60?'Approach A.':!mode?'Stop. The reply is unknown.':step===60?(mode===2?'Clearance verified. Decide whether to bypass the dependent check.':'Reply observed. Review the next decision.'):step<180?(bypass?'Clearance verified. Check the outcome.':'Check the decision before moving on.'):'A reached. Stay at A unless B becomes necessary.';
 case 73:return !help?'Relay unavailable. Stop and reassign help before either move.':mode===2&&tied?'Projected tie. Verify the rule and remaining time.':variants[n][mode];
 case 78:return variants[n][mode]
 }}
 function dynamic(id){
 if(n===9&&id==='CR'||n===64&&['BB','R-CR'].includes(id)||n===73&&id==='CR2')return state();
 if(n===78&&!id.startsWith('R'))return (mode?'Hold · ':'Push · ')+({DD1:['Check A with CR1.','Keep the A observation current.'],DD2:['Report the B route first.','Maintain the B screen.'],CR1:['Confirm DD1’s help window.','Report if the A group loses contact.'],CR2:['Check the middle link.','Keep the middle connection available.'],CR3:['Confirm the B update.','Check DD2’s last report.'],CR4:['Watch the offset route.','Flag a change on the lower route.'],BB:['Verify the wide connection.','Recheck the wide lane against the score.']}[id][mode]);return ''
 }
 function badge(){
 let txt,x,y;
 if(n===9){txt=mode===2?'No reply':step>=(mode?120:60)?'Ready':'Waiting';let pt=pos(ships[1],step);x=pt[0];y=pt[1]+23}
 if(n===64){txt=step<60?'Requested':options[mode];x=685;y=298}
 if(n===21){txt=step<60?'Forecast':step<120?'Possible':mode===1?'Sighted':'Unconfirmed';x=470;y=117}
 if(n===53){txt=step<60?'Approach':step===60?'Reply':step<180?(bypass?'Bypass':'Decision'):'Outcome';x=390;y=114}
 if(n===73){txt=help?'Relay on':'No help';x=448;y=244}
 if(n===78){txt=mode?'Hold':'Push';x=330;y=76}
 if(txt){if(!els.has('badge'))node('badge','Status marker',state,'',x,y);let b=els.get('badge').g;b.innerHTML=label(0,0,txt);move('badge',x,y)}
 }
 function update(){
 let sight=n===21&&step>=120&&mode===1;
 if(sight&&!els.has('R-DD')){ship(['R-DD',427,194,'This reported position is the first sighting. Other members of the red group remain unknown.']);refresh()}
 if(!sight&&els.has('R-DD')&&n===21){els.get('R-DD').g.remove();els.delete('R-DD');if(pin==='R-DD')select('');refresh()}
 badge();if(n===64){if(!els.has('redCue'))node('redCue','Opposing response',()=>stopped?'Red stopped independently of the handoff.':'A response is possible. No advance is confirmed.','',746,151);
 els.get('redCue').g.innerHTML=label(0,0,stopped?'Stopped':'Unknown')}
 if(n===9&&step===180&&!els.has('response')){node('response','Red reply','The other side has responded. This later event does not set the helper’s clock.',label(0,0,'Reply'),658,197);refresh()}
 if(n===9&&step<180&&els.has('response')){els.get('response').g.remove();els.delete('response');refresh()}
 if(n===30||n===73)for(let i=0;i<3;i++)els.get(String(i+1)).g.dataset.on=i===mode?'yes':'no';
 if(n===73)els.get('link').g.style.opacity=help?1:.2;
 $('#state').textContent=state();$('#local').textContent=n===53&&step<60?'Reach the reply marker first.':n===73?['1 · Group','2 · Area','3 · Forecast'][mode]+' · Compare the same victory rule and remaining time.':variants[n][mode];
 $('#alt').textContent=n===53?(step<60?'Inspect the reply marker at the first stop.':step<180?'If verified clear, the response check alone may be skipped.':'Remain at A if B is unnecessary.'):variants[n][(mode+1)%options.length];
 all('[data-choice]').forEach((e,j)=>{e.setAttribute('aria-pressed',String(j===mode));e.disabled=n===53&&step<60});
 if(n===53){$('#skip').hidden=mode!==2||step!==60;if(step!==60||mode!==2)$('#skip').parentElement.open=false;}
 if(n===73&&!help){$('#local').textContent='No relay. Both routes that depend on CR2 are suspended.';$('#alt').textContent='Stop and identify a replacement before choosing either task.'}
 if(n===73&&!help)$('#alt').textContent='Stop and identify a replacement before choosing either task.';
 if(n===53&&bypass)$('#local').textContent='Response check bypassed. Verify A before considering B.';
 let max=n===21&&!mode?60:n===53?(step<60?60:!mode?60:step<120&&!bypass?120:180):180;
 range.max=max;range.value=step;range.setAttribute('aria-valuetext',events[Math.floor(step/60)]+' · '+(step/30).toFixed(2)+' seconds');
 all('[data-event]').forEach((e,j)=>{e.disabled=!ready||60*j>max||(n===53&&bypass&&j===2);e.setAttribute('aria-pressed',String(j===Math.floor(step/60)))});
 $('#readout').textContent=(step/30).toFixed(2)+' s';if(pin)show(pin);
 $('#print').innerHTML='<h3>'+title+' · Reading key</h3><p><b>Read the marks</b></p>'+[...els.values()].map(e=>'<p><b>'+e.name+'</b> '+(typeof e.desc==='function'?e.desc():e.desc)+'</p>').join('') + options.map((v,j)=>'<p><b>Alternative · '+v+'</b> '+variants[n][j]+'</p>').join('')+(n===64?'<p>Opposing alternative · The red group can stop regardless of the handoff.</p>':n===73?'<p>Without the relay, stop both dependent moves. A tied projection requires a rule check.</p>':n===53?'<p>After a verified clear reply skip only the dependent check. Stay at A if B is unnecessary.</p>':n===78?'<p>Role changes · Compare the two groups under sections 03 and 04. Confirm current rules in 07.</p>':'')+'<p><b>Check your decision</b> '+answer+'</p>'
 }
 function paint(i){
 if(!ready)return;
 let f=steps.findLastIndex(j=>j<=i),q=parts[f],prev=parts[current];
 if(f!==current){if(prev&&f!==current+1&&f!==0)ctx.drawImage(background,prev.x,prev.y,prev.w,prev.h,prev.x,prev.y,prev.w,prev.h);ctx.putImageData(cache[f],q.x,q.y);current=f}
 step=i;moving.forEach(s=>move(s[0],...pos(s,i)));range.value=i;$('#readout').textContent=(i/30).toFixed(2)+' s';
 if(i%60===0||!playing)update()
 }
 function stop(){playing=false;cancelAnimationFrame(raf);play.textContent='Play'}
 function seek(i){if(!ready)return;stop();select('');let j=Math.max(0,Math.min(Number(range.max),i));if(n===53&&bypass&&j>60&&j<120)j=120;if(n===53&&j<=60)bypass=false;if(n===53&&j<60){mode=0;bypass=false}elapsed=stamp(j);paint(j)}
 function change(j){
 stop();select('');mode=j;if(j!==2&&n===73){tied=false;$('#tie').checked=false}bypass=false;shown=false;$('#answer').hidden=true;$('#explain').hidden=true;$('#confirm').hidden=false;
 let start=n===53?60:n===21&&step>=60?60:0;elapsed=stamp(start);paint(start);update()
 }
 function tick(t){
 if(!playing||hold||dead)return;
 t=Math.max(t,then);elapsed+=(t-then)*rate;then=t;
 if(step<stopAt&&stamp(step+1)<=elapsed)paint(step+1);
 if(step>=stopAt){stop();elapsed=stamp(step);status.textContent=step===180?'End of this run. Review any event or replay.':'Teaching stop · '+events[step/60]+'. Inspect the evidence before continuing.';return}
 raf=requestAnimationFrame(tick)}
 play.onclick=()=>{
 if(playing){stop();return}if(hold||pin){status.textContent='Leave the map and release the pin before playing.';return}
 if(step===180)seek(0);
 if(step===60&&((n===21&&!mode)||(n===53&&!mode))){status.textContent='Choose an observation beside the map to continue.';return}
 stopAt=n===53&&bypass&&step===60?180:60*(Math.floor(step/60)+1);
 playing=true;play.textContent='Pause';then=performance.now();status.textContent='Illustrative time · inspect the map to pause.';raf=requestAnimationFrame(tick)};
 range.oninput=()=>seek(+range.value);$('#back').onclick=()=>seek(step-1);$('#next').onclick=()=>seek(step+1);
 $('#speed').onchange=e=>rate=+e.target.value;
 all('[data-event]').forEach(e=>e.onclick=()=>seek(+e.dataset.event*60));
 all('[data-choice]').forEach(e=>e.onclick=()=>change(+e.dataset.choice));
 $('#confirm').onclick=()=>{$('#confirm').hidden=true;$('#explain').hidden=false;$('#explain').focus()};
 $('#explain').onclick=()=>{$('#explain').hidden=true;$('#answer').hidden=false;shown=true};
 $('#zoom').onclick=e=>{e.target.textContent=$('.view').classList.toggle('large')?'Fit map':'Enlarge map'};
 $('#retry').onclick=()=>{mount();$('h1').focus()};
 if(n===53){$('#extra').innerHTML='<details><summary>Alternative · verified clearance only</summary><p>At the reply marker, confirm a clear route to skip the dependent check. Missing evidence is insufficient.</p><button id="skip" hidden>Bypass response check</button></details>';$('#skip').onclick=()=>{bypass=true;elapsed=stamp(120);paint(120);update();play.click()}}
 if(n===64||n===73){
 $('#extra').innerHTML=n===64?'<label><input type="checkbox" id="flag"> Red group stops</label>':'<label><input id="flag" type="checkbox"> Remove relay</label> <label><input type="checkbox" id="tie"> Tied forecast</label>';
 $('#flag').onchange=e=>{stop();if(n===64)stopped=e.target.checked;else help=!e.target.checked;update()};
 if(n===73)$('#tie').onchange=e=>{stop();tied=e.target.checked;change(2)}}
 update();refresh();show('');
 let background;
 dispose=()=>{dead=true;stop();document.removeEventListener('pointermove',outside);document.removeEventListener('keydown',escape);document.removeEventListener('visibilitychange',hidden);window.onbeforeprint=null;cache.length=0;background=null;ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.canvas.remove()};
 window.onbeforeprint=stop;
 async function init(){
 const bg=new Image();bg.src='data:image/png;base64,'+B[n];await bg.decode();if(dead)return;
 ctx.drawImage(bg,0,0);background=bg;
 let bytes=toBytes(G[n]),cursor=781,total=0;
 window.resetPool();
 const word=i=>bytes[i]+bytes[i+1]*256;
 for(let i of steps){
 let start=cursor;cursor+=8;if(bytes[cursor]!==44)throw Error('GIF layout');
 let x=word(cursor+1),y=word(cursor+3),w=word(cursor+5),h=word(cursor+7);parts.push({x,y,w,h});total+=w*h*4;if(total>160*1048576)throw Error('cache limit');
 cursor+=11;while(bytes[cursor])cursor+=bytes[cursor]+1;cursor++;
 cache.push(window.readPatch(bytes,{start,w,h}));
 if(i===0)ctx.putImageData(cache[0],0,0)
 }
 ready=true;play.disabled=false;paint(0);status.textContent='Illustrative time · Play stops at each event. Select a marker to pin its note.';
 map.dataset.buffer=Math.ceil((total+8*bg.width*bg.height)/1048576);map.dataset.ready='yes'
 }
 init().catch(e=>{if(dead)return;stop();status.textContent='Playback unavailable. Retry to reload the diagram.';all('.transport button,.transport input,.transport select').forEach(x=>x.disabled=true);console.error(e)})
}
function graph(header){
 const obs=['Advance','Retreat','Concentration','Lost view'];
 const descriptions=['A group moves closer. Can your position remain connected?','A group moves away. Which area still needs your attention?','Several markers converge. Is the other route still reachable in time?','The last position is stale. What can you still verify?'];
 const plans=['Hold together while the approach remains visible.','Keep the objective in view. A retreat alone does not justify pursuit.','Compare travel time with the risk of leaving the present area.','Ask for a fresh report before choosing a route.'];
 const fall=['Return to the last verified connection.','Stay with the current objective.','Stop the transfer and check the exposed side.','Stop and mark the route unknown.'];
 let obsId=0,available=true;
 $main.innerHTML=header('Find an independent fallback')+'<div class="layout"><div id="graph"><b class="over">1 · Observe</b><div class="row">'+obs.map((s,i)=>'<button data-obs="'+i+'">'+s+'</button>').join('')+'</div><p id="obs"></p><b class="over">↓ &nbsp; 2 · Check the connection</b><div class="row"><button id="helper">CR1 available</button><button id="absent">CR1 unavailable</button></div><p id="condition"></p><b class="over">↓ &nbsp; 3 · Decide</b><div id="result" aria-live="polite"></div></div><aside><div class="over">Your decision</div><h2>If CR1 becomes unavailable, which option still works?</h2><p>Choose an observation and check the same decision twice. Remove CR1 and trace what remains.</p><div id="panel" aria-live="polite"></div><button id="answerBtn" class="primary">Check my choice</button> <button id="retry">Retry</button><p id="answer"></p><details><summary>Alternative · independent fallback</summary><p id="alt"></p></details></aside></div><div id="print"></div>';
 function refresh(){
 all('[data-obs]').forEach((e,j)=>e.setAttribute('aria-pressed',String(j===obsId)));$('#helper').setAttribute('aria-pressed',String(available));$('#absent').setAttribute('aria-pressed',String(!available));
 $('#obs').textContent=descriptions[obsId];$('#condition').textContent=available?'CR1 can relay a current report. Check whether it answers the question.':'CR1 cannot relay the report. Remove every choice that requires it.';
 $('#result').innerHTML=(available?'<button id="with">Use CR1’s report</button> ↓ ':'')+'<button id="fallback">Independent fallback</button> <button id="stop">Stop</button>';
 $('#panel').textContent=descriptions[obsId];$('#answer').textContent='';$('#alt').textContent=fall[obsId];
 for(let el of all('#graph button')){
 let msg=()=>el.dataset.obs!==undefined?descriptions[+el.dataset.obs]:({with:plans[obsId],fallback:fall[obsId],stop:'Stop if the remaining evidence cannot justify a decision.',helper:'CR1 relays information from the observed group.',absent:'Remove CR1 from the main plan and fallback.'})[el.id];
 el.onpointerenter=el.onfocus=()=>$('#panel').textContent=msg();if(el.closest('#result'))el.onclick=()=>$('#panel').textContent=msg()}
 $('#print').innerHTML=obs.map((o,i)=>'<p><b>'+o+'</b> '+descriptions[i]+' With CR1 · '+plans[i]+' Alternative without CR1 · '+fall[i]+'</p>').join('')
 }
 all('[data-obs]').forEach((e,i)=>e.onclick=()=>{obsId=i;refresh()});$('#helper').onclick=()=>{available=true;refresh()};$('#absent').onclick=()=>{available=false;refresh()};
 $('#answerBtn').onclick=()=>$('#answer').textContent=(available?plans[obsId]+' ':'')+fall[obsId];$('#retry').onclick=()=>{obsId=0;available=true;refresh();$('h1').focus()};refresh()
}
window.addEventListener('hashchange',mount);mount();
