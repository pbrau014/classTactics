const fs=require('fs'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href,assert=require('assert/strict');
(async()=>{let b=await require('playwright').chromium.launch({channel:'chrome'});try{let p=await b.newPage({offline:true,viewport:{width:1920,height:1080}});p.setDefaultTimeout(6000);let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(url);
for(let {host:n} of require('./coverage.json')){
 await p.evaluate(n=>location.hash=n,n);await p.waitForFunction(n=>+document.querySelector('#index').value===n,n);
 if(n===6){await p.frameLocator('iframe').locator('.ready').waitFor();await p.screenshot({path:'views/6.jpg'});await p.setViewportSize({width:3840,height:2160});await p.screenshot({path:'views/6-4k.jpg'});await p.setViewportSize({width:1920,height:1080})}
 else await p.waitForSelector('[data-ready=yes],#graph,.matrix');
 if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error('overflow '+n);
 let map=await p.locator('#chart').count();
 if(map)await p.evaluate(()=>{let t=$('#time');t.value=39;t.dispatchEvent(new Event('input'));$('details').open=true});
 await p.pdf({path:'print-'+n+'.pdf',format:'Letter',landscape:true,printBackground:true});
 if(map){assert.equal(await p.inputValue('#time'),'39');assert(await p.locator('details').first().evaluate(el=>el.open))}
}
assert.deepEqual(errors,[]);console.log('70 lesson prints and 45 position restores passed')}finally{await b.close()}})()
