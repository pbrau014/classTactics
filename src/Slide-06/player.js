const $=s=>document.querySelector(s),map=$('#map'),ctx=$('canvas').getContext('2d',{willReadFrequently:true,alpha:false}),dd=$('[data-tip=dd]'),range=$('#time'),play=$('#play'),note=$('#note'),choices=[...document.querySelectorAll('.choices button')];
const frames=FRAMES,bytes=Uint8Array.from(atob('GIFDATA'),c=>c.charCodeAt(0)),parts=[],cache=new Map;
const BEND=frames.findIndex(f=>Math.abs(f[2]-142)<.001&&Math.abs(f[3]-427)<.001);
let pos=781;
function word(a,n){return a[n]+256*a[n+1]}
for(let f of frames){
 let start=pos;pos+=8;if(bytes[pos]!=44)throw Error('GIF format');
 let x=word(bytes,pos+1),y=word(bytes,pos+3),w=word(bytes,pos+5),h=word(bytes,pos+7);
 pos+=11;while(bytes[pos])pos+=1+bytes[pos];pos++;
 parts.push({start,end:pos,x,y,w,h})
}
// This fixed one-GIF trial has 110.46 MiB of composited patches.
// Hard limit covers the complete immutable set. No new surfaces on a seek.
const scratch=document.createElement('canvas'),sc=scratch.getContext('2d',{willReadFrequently:true});
scratch.width=2304;scratch.height=1504;
const budget=parts.reduce((n,r)=>n+r.w*r.h*4,0);
let failed=false,background;
function fail(){
 failed=true;stop();map.classList.remove('ready');pointer.style.display='none';
 dd.removeAttribute('transform');dd.querySelector('text').setAttribute('y',181);
 document.querySelectorAll('#controls button,#controls input,#controls select').forEach(e=>e.disabled=true);
 $('#controls').hidden=true;note.textContent='Playback unavailable. Use the starting map and explanation, or press Retry.';
 cache.clear();scratch.width=0
}
function patch(i){
 if(cache.has(i))return cache.get(i);
 let {start,end,w,h}=parts[i],buf=new Uint8Array(782+end-start);buf.set(bytes.subarray(0,781));buf.set(bytes.subarray(start,end),781);buf[buf.length-1]=59;buf.set([w,w>>8,h,h>>8],6);buf.fill(0,790,794);
 const promise=createImageBitmap(new Blob([buf],{type:'image/gif'})).then(im=>{
 try{if(failed)return;sc.drawImage(im,0,0);return sc.getImageData(0,0,w,h)}
 finally{im.close()}
 });
 cache.set(i,promise);return promise
}
let branch='A',first=0,last=129,current=-1,playing=false,held=false,pin='',rate=1,ms=0,then=0,id=0,epoch=0,selection=-1,revealed=false,busy=false;
const pointer=document.createElementNS('http://www.w3.org/2000/svg','circle');pointer.dataset.tip='motion';pointer.setAttribute('r',8);pointer.setAttribute('tabindex','0');pointer.setAttribute('aria-label','Travel direction');pointer.style.display='none';$('svg').append(pointer);tips.motion=['Travel direction','The small arrow shows where the destroyer is moving on this route.'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function stop(){cancelAnimationFrame(id);epoch++;busy=false;playing=false;play.textContent='Play'}
function hold(){if(held)return;held=true;cancelAnimationFrame(id);epoch++;busy=false}
function leave(){if(!held||pin||map.contains(document.activeElement))return;held=false;show('home');if(playing){then=performance.now();id=requestAnimationFrame(tick)}}
async function draw(i){
 let rev=epoch;busy=true;
 try{
 if(failed)return;
 const image=await patch(i);if(rev!==epoch||failed)return;
 const q=parts[i],prev=parts[current];
 if(prev&&i!==current+1&&i!==first)ctx.putImageData(background,0,0,prev.x,prev.y,prev.w,prev.h);
 ctx.putImageData(image,q.x,q.y);
 pointer.style.display=i>first&&i<last?'':'none';
if(i>first&&i<last){let u=frames[i+1][2]-frames[i][2],v=frames[i+1][3]-frames[i][3],l=Math.hypot(u,v);pointer.setAttribute('cx',frames[i][2]+26*u/l);pointer.setAttribute('cy',frames[i][3]+26*v/l);tips.motion=['Route '+branch+' direction','The small arrow points along the selected path. The green symbol identifies the ship.']}
current=i;range.value=i-first;let [k,t,x,y]=frames[i];dd.setAttribute('transform','translate('+(x-45)+' '+(y-210)+')');dd.querySelector('text').setAttribute('y',i===first?181:192);
 $('#clock').textContent=(t/1000).toFixed(2)+' s'; map.classList.add('ready');
 if(i===last)stop();else if(i<last)patch(i+1).catch(fail)
 }catch(e){fail()}finally{if(rev===epoch)busy=false}
}
function tick(now){if(!playing||held)return;ms+=(now-then)*rate;then=now;
 let i=current;while(i<last&&frames[i+1][1]<=ms)i++;
 if(i>current+1)i=current+1;if(i>current&&!busy)draw(i);if(playing)id=requestAnimationFrame(tick)}
function seek(i){if(failed)return;stop();pin='';syncPins();$('#unpin').hidden=true;held=map.matches(':hover')&&matchMedia('(hover:hover)').matches;i=Math.max(first,Math.min(i,last));ms=frames[i][1];show('home');draw(i)}
function choose(k){if(failed)return;branch=k;first=k==='A'?0:130;last=k==='A'?129:428;range.max=last-first;$('#route').value=k;seek(first)}
map.onpointerenter=e=>{if(e.pointerType!=='touch')hold()};map.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')stop()});
map.onpointerleave=e=>{if(e.pointerType!=='touch'&&!(e.clientX>=map.getBoundingClientRect().right&&e.clientY>=map.getBoundingClientRect().top&&e.clientY<=map.getBoundingClientRect().bottom))leave()};
document.addEventListener('pointermove',e=>{if(!held||pin||map.contains(e.target)||$('article').contains(e.target))return;let r=map.getBoundingClientRect(),a=$('article').getBoundingClientRect();if(e.clientX>=r.right&&e.clientX<=a.left&&e.clientY>=r.top&&e.clientY<=r.bottom)return;leave()});
for(let e of document.querySelectorAll('[data-tip]')){
 let k=e.dataset.tip;e.setAttribute('role','button');e.setAttribute('aria-pressed','false');e.setAttribute('aria-controls','explain');if(k!=='motion')$('#inspect').add(new Option(tips[k][0],k));e.onpointerenter=()=>{if(!pin)show(k)};e.onpointerleave=()=>{if(!pin)show('home')};e.onfocus=()=>{hold();show(k)};e.onblur=()=>setTimeout(()=>{if(!map.matches(':hover'))leave()},0);
 e.onclick=()=>{pin=pin===k?'':k;syncPins();hold();show(k);$('#unpin').hidden=!pin};e.onkeydown=ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();e.onclick()}}
}
$('#unpin').onclick=()=>{if(map.contains(document.activeElement))document.activeElement.blur();pin='';syncPins();$('#unpin').hidden=true;if(!map.matches(':hover'))leave()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#unpin').click()});
choices.forEach((b,i)=>b.onclick=()=>{selection=i;choices.forEach(c=>c.setAttribute('aria-pressed',c===b));$('#confirm').disabled=false});
$('#confirm').onclick=()=>{choices.forEach(b=>b.disabled=true);$('#confirm').hidden=true;$('#reveal').hidden=false;$('#reveal').focus()};
$('#reveal').onclick=()=>{revealed=true;$('#reveal').hidden=true;$('.choices').hidden=true;$('#controls').hidden=failed;$('#why').hidden=false;$('#question').hidden=true;choose(selection===1?'B':'A');$('#why').tabIndex=-1;$('#why').focus()};
$('#retry').onclick=()=>{location.reload()};
if(performance.getEntriesByType('navigation')[0]?.type==='reload')$('#prompt').focus();
function syncPins(){document.body.classList.toggle("inspecting",!!pin);for(const el of map.querySelectorAll('[data-tip]'))el.setAttribute('aria-pressed',String(pin===el.dataset.tip));$('#inspect').value=pin}
$('#inspect').onchange=e=>{if(!e.target.value){$('#unpin').click();return}stop();pin=e.target.value;syncPins();hold();show(pin);$('#unpin').hidden=false};
$('#zoom').onclick=e=>{const large=$('.viewport').classList.toggle('large');e.currentTarget.setAttribute('aria-pressed',String(large));e.currentTarget.textContent=large?'Fit map':'Enlarge map'};
$('#route').onchange=e=>choose(e.target.value);range.oninput=()=>seek(first+Number(range.value));
$('#back').onclick=()=>seek(current-1);$('#forward').onclick=()=>seek(current+1);
$('#speed').onchange=e=>rate=Number(e.target.value);
play.onclick=async()=>{if(failed)return;if(playing){stop();return}if(held||pin){note.textContent='Leave the map and release the pin before playing.';return}if(busy)return;if(current===last){ms=0;await draw(first);if(failed||held)return}note.textContent='';playing=true;play.textContent='Pause';then=performance.now();id=requestAnimationFrame(tick)};
map.addEventListener('focusin',e=>{if(e.target.dataset.tip){let r=e.target.getBoundingClientRect(),a=map.getBoundingClientRect();let ring=$('#focusmark');Object.assign(ring.style,{display:'block',left:r.x-a.x-3+'px',top:r.y-a.y-3+'px',width:r.width+6+'px',height:r.height+6+'px'})}});map.addEventListener('focusout',()=>$('#focusmark').style.display='none');
document.onvisibilitychange=()=>{if(document.hidden)stop()};window.onbeforeprint=stop;
const clean=new Image();clean.src='data:image/png;base64,CLEAN';clean.onerror=fail;clean.onload=async()=>{
 try{
 if(budget>128*1048576)throw Error('Trial buffer limit');
 sc.drawImage(clean,0,0);background=sc.getImageData(0,0,2304,1504);
 await draw(0);
 for(let n=1;n<frames.length&&!failed;n+=4)await Promise.all(frames.slice(n,n+4).map((_,j)=>patch(n+j)));
 scratch.width=0
 }catch{fail()}
};
