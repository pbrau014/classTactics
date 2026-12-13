const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert/strict'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href;
(async()=>{let b=await chromium.launch({channel:'chrome'});try{let p=await b.newPage({offline:true,viewport:{width:1920,height:1080}});p.setDefaultTimeout(5000);await p.goto(url);
let expected={1:4,2:4,3:2,5:0,7:1,8:2,9:5,10:1,11:2,12:3,13:2,14:2,15:4,17:2,18:3,19:3,20:3,21:3,22:1,23:1,26:1,27:3,28:0,30:6,36:2,37:1,41:1,42:2,47:2,52:7,53:2,55:2,56:2,59:3,60:3,61:2,62:2,64:4,68:3,69:4,70:4,73:10,74:10,75:10,78:10},out={};
for(let key in expected){let n=+key;await p.evaluate(n=>location.hash=n,n);await p.waitForFunction(n=>+document.querySelector('#index').value===n&&document.querySelector('[data-ready=yes]'),n);
let r=await p.evaluate(n=>{let t=$('#time'),states=[],issues=[],ids=new Set;
for(let btn of all('[data-choice]')){if(n===75){$('#confirm').click();$('#explain').click()}if(n===53){t.value=60;t.dispatchEvent(new Event('input'))}btn.click();
for(let i of [0,59,60,119,120,180,0]){
 if(i>+t.max)continue;t.value=i;t.dispatchEvent(new Event('input'));
 let ships=[],marks=[],pins=all('#inspect option').map(o=>o.value).filter(Boolean),objects=all('g[data-id]').filter(e=>e.getClientRects().length);
 for(let e of objects){let id=e.dataset.id;ids.add(id);e.dispatchEvent(new PointerEvent('pointerenter'));let msg=$('#tip').textContent;if(!msg||/undefined|NaN/.test(msg)||$('#name').textContent!==e.getAttribute('aria-label'))issues.push([id,i,msg]);if(!pins.includes(id))issues.push([id,'menu']);if(/^(R-)?(DD|CR|BB)\d*$/.test(id))ships.push(id);marks.push([id,msg]);e.dispatchEvent(new PointerEvent('pointerleave'))}
 if(pins.length!==objects.length)issues.push([i,pins.length,objects.length]);
 if([73,74,75,78].includes(n)&&new Set(marks.filter(([id])=>ships.includes(id)).map(x=>x[1])).size<10)issues.push([i,'duplicate job']);
 states.push({i,option:btn.textContent,ships,marks})}}
return {states,ids:[...ids],issues}},n);if(r.states[0].ships.length!==expected[n])r.issues.push(['count',r.states[0].ships]);if(r.issues.length)console.log(n,r.issues[0]);out[n]=r}
fs.writeFileSync('objects-results.json',JSON.stringify(out));console.log('maps',Object.keys(out).length,'states',Object.values(out).reduce((a,r)=>a+r.states.length,0))}finally{await b.close()}})()
