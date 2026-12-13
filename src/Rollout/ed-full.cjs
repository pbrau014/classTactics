const fs=require('fs'),assert=require('assert'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href;
(async()=>{const channel=process.argv[2]||'chrome',b=await require('playwright').chromium.launch({channel}),errors=[],results=[];try{
const p=await b.newPage({offline:true,viewport:{width:1920,height:1080}});p.setDefaultTimeout(3200);p.on('pageerror',e=>{console.log('ERR',e.message);errors.push(e.message)});p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('network')});
await p.goto(url);await p.waitForSelector('#index');let order=await p.locator('#index option').evaluateAll(a=>a.map(e=>+e.value));assert.equal(order.length,70);
for(let n of [...order,31,33,51,58,63,65,67,72]){
let host=({31:30,33:32,51:52,58:59,63:62,65:64,67:66,72:73})[n]||n;
await p.evaluate(n=>location.hash='slide-'+n,n);await p.waitForFunction(n=>+document.querySelector('#index').value===n,host);
if(host===6){await p.waitForSelector('iframe');await p.frameLocator('iframe').locator('.ready').waitFor();results.push({n,widths:[],conflicts:[],count:1});continue}
await p.waitForSelector('[data-ready=yes],.matrix,#graph');
if(n===host&&channel==='chrome'){await p.screenshot({path:'views/'+n+'.jpg',quality:74})}if(n===host&&channel==='chrome')await p.pdf({path:'print-'+n+'.pdf',format:'Letter',landscape:true,printBackground:true});
let r=await p.evaluate(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],test=s=>{if(!s)throw Error('check failed')};
let conflicts=[],count=0;
if($('#chart')){
let elems=all('svg g[data-id]');for(let el of elems){$('#inspect').value=el.dataset.id;$('#inspect').onchange();test($('#tip').textContent.length>0);count++}$('#unpin').click();
if(+$('#index').value===75){$('#confirm').click();$('#explain').click()}
for(let e of all('[data-choice]')){if(!e.disabled)e.click();for(let ev of all('[data-event]')){if(!ev.disabled)ev.click();test($('#state').textContent.length>0);let tags=all('svg g[data-id] text').filter(el=>el.getBoundingClientRect().width);tags.forEach((a,j)=>{let x=a.getBoundingClientRect();for(let b of tags.slice(j+1)){let y=b.getBoundingClientRect();if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>2&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>2)conflicts.push(a.textContent+'/'+b.textContent)}})}}
$('#confirm').click();$('#explain').click();test(!$('#answer').hidden)
}else if($('.matrix')){for(let e of all('.matrix button')){e.click();test($('#panel').textContent.length);count++}$('#reset').click()}else test($('#graph'));
return {count,conflicts:[...new Set(conflicts)],buffer:$('#chart')?.dataset.buffer,head:$('h1').textContent}});
let widths=[];for(let w of [3840,1920,1024,390]){await p.setViewportSize({width:w,height:Math.round(w*.5625)});if(w===3840&&n===host&&channel==="chrome")await p.screenshot({path:"views/"+n+"-4k.jpg",quality:64});if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))widths.push(w)}
await p.setViewportSize({width:1920,height:1080});results.push({n,...r,widths});console.log(n,r.count,r.conflicts.join(','),widths.join(','));if(errors.length)throw Error(errors[0])
}fs.writeFileSync(channel+'.json',JSON.stringify(results));console.log('done',results.length)
}finally{await b.close()}})()
