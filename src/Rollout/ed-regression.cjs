const {chromium}=require('playwright'),assert=require('assert/strict'),fs=require('fs'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href;
(async()=>{for(let channel of ['chrome','msedge']){
const b=await chromium.launch({channel});try{
let p=await b.newPage({viewport:{width:1920,height:1080},offline:true});let errors=[],ext=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))ext.push(r.url())});p.setDefaultTimeout(4500);
let ev=f=>p.evaluate(f),click=s=>p.locator(s).first().click(),btn=j=>click('[data-choice="'+j+'"]'),event=j=>click('[data-event="'+j+'"]'),select=async id=>p.selectOption('#inspect',id),state=()=>p.locator('#state').textContent(),seek=i=>p.locator('#time').evaluate((e,t)=>{e.value=t;e.dispatchEvent(new Event('input'))},i);
async function visit(n){await p.goto(url+'#'+n);await p.waitForSelector(n===32||n===33?'#graph':'[data-ready=yes]');await p.waitForFunction(n=>+document.querySelector('#index').value===n,({31:30,33:32,65:64,72:73})[n]||n)}
for(let n of [9,21,64,30,73,32,53,78]){
await visit(n);for(let [width,height] of [[3840,2160],[1440,900],[1024,768],[390,844],[1920,1080]]){
await p.setViewportSize({width,height});assert(await ev(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+n+' '+width);
if(width===390&&channel==='chrome')await p.screenshot({path:'mobile'+n+'.png',fullPage:true})}
if(n!==32){
let v=await ev(()=>{let ids=all('[data-id]').map(e=>e.dataset.id);return [ids,new Set(ids).size,$('#chart').dataset.buffer]});assert.equal(v[0].length,v[1]);assert(+v[2]<256);
for(let id of v[0]){await select(id);assert.equal(await p.locator('[aria-pressed=true][data-id]').getAttribute('data-id'),id);await click('#unpin')}
await click('#confirm');await click('#explain');assert(await p.isVisible('#answer'));await click('#retry');await p.waitForSelector('[data-ready=yes]');
await click('#play');await p.waitForTimeout(190);let box=await p.locator('#chart').boundingBox();await p.mouse.move(box.x+12,box.y+12);let t=await p.inputValue('#time');await p.waitForTimeout(110);assert.equal(await p.inputValue('#time'),t);await p.mouse.move(10,8);await p.waitForTimeout(120);assert(+await p.inputValue('#time')>+t,'resume '+n);await click('#play');await event(0);
}
if(n===9){let x=[];for(let j of [0,1,2]){await btn(j);await seek(60);x.push(await p.getAttribute('[data-id=DD]','transform'));assert.match(await state(),[/confirmed/,/pending/,/No reply/][j]);await seek(120);if(j===1)assert.match(await state(),/confirmed/);await seek(180);assert(await p.isVisible('[data-id=response]'))}assert.equal(new Set(x).size,1)}
if(n===21){await seek(180);assert.equal(await p.inputValue('#time'),'60');await btn(1);await seek(119);assert(!await p.isVisible('[data-id=R-DD]'));await seek(120);assert(await p.isVisible('[data-id=R-DD]'));await seek(119);assert.equal(await p.locator('[data-id=R-DD]').count(),0);await btn(2);await seek(180);assert.equal(await p.locator('[data-id=R-DD]').count(),0)}
if(n===64){let orig=await p.getAttribute('[data-id=BB]','transform');for(let j of [0,1,2]){await btn(j);await seek(120);assert.match(await state(),[/owns/,/unconfirmed/,/unavailable/][j]);await click('#flag');assert.equal(await p.getAttribute('[data-id=BB]','transform'),orig)}}
if([30,73].includes(n)){for(let seq of ['012','021','102','120','201','210'])for(let j of seq){await seek(75);await btn(j);assert.equal(await p.inputValue('#time'),'0');assert.equal(await p.getAttribute('[data-on=yes]','data-id'),String(+j+1))}
if(n===73){await click('#tie');assert.match(await state(),/tie/);await click('#flag');assert.match(await state(),/unavailable/);await click('#flag')}}
if(n===32){for(let i=0;i<4;i++){await click('[data-obs="'+i+'"]');for(let k of ['helper','absent']){await click('#'+k);assert.equal(await p.isVisible('#with'),k==='helper');await click('#fallback');await click('#stop');await click('#answerBtn')}}assert.equal(await p.locator('canvas,#play,#time').count(),0)}
if(n===53){await event(1);assert(await p.isDisabled('[data-event="2"]'));await btn(1);await event(2);await event(3);assert.match(await state(),/A reached/);await event(1);await btn(2);await click('#extra summary');await click('#skip');await p.waitForTimeout(100);assert(+await p.inputValue('#time')>=120);await click('#play');await event(0)}
if(n===73||n===78){for(let key of ['DD1','DD2','CR1','CR2','CR3','CR4','BB']){await p.locator('[data-id="'+key+'"]').hover();assert.equal(await p.textContent('#name'),'Green '+key)}}
if(n===78){assert.equal(await p.locator('#notes section').count(),8);assert.match(await p.textContent('#notes'),/Verify current mode and season rules/);await btn(1)}
await p.pdf({path:channel+n+'.pdf',format:'Letter',landscape:true,printBackground:true});console.log(channel,n,'pass')
}
for(let n of [31,33,65,72])await visit(n);await p.goto(url+'#6');await p.frameLocator('iframe').locator('.ready').waitFor();await p.frameLocator('iframe').locator('.ready').waitFor();await p.frames().find(f=>f!==p.mainFrame()).evaluate(()=>window.print=()=>{});await p.pdf({path:channel+'6.pdf',format:'Letter',landscape:true,printBackground:true});assert.deepEqual(ext,[]);assert.deepEqual(errors,[]);console.log('aliases + trial + offline PASS')
}finally{await b.close()}}})()
