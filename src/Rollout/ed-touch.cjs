const {chromium}=require('playwright'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href,assert=require('node:assert/strict');
(async()=>{for(let channel of ['chrome','msedge']){let b=await chromium.launch({channel});try{let p=await b.newPage({offline:true,hasTouch:true,isMobile:true,viewport:{width:390,height:844},reducedMotion:'reduce'});p.setDefaultTimeout(4000);for(let i of [9,21,64,30,32,53,73,78]){
await p.goto(url+'#'+i);await p.waitForSelector(i===32?'#graph':'[data-ready=yes]');
if(i===32){await p.tap('#absent');assert(!await p.isVisible('#with'));continue}
await p.tap('#zoom');assert(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth));await p.tap('#zoom');
await p.tap('#next');assert.equal(await p.inputValue('#time'),'1');await p.tap('#back');assert.equal(await p.inputValue('#time'),'0');let t=p.locator('[data-id]').last();await t.focus();await p.keyboard.press('Enter');assert.equal(await t.getAttribute('aria-pressed'),'true');await p.keyboard.press('Escape');assert.equal(await t.getAttribute('aria-pressed'),'false');
await p.tap('#confirm');await p.tap('#explain');assert(await p.isVisible('#answer'));await p.tap('#retry');await p.waitForSelector('[data-ready=yes]');assert(await p.isHidden('#answer'));console.log(channel,i,'pass')}
}finally{await b.close()}}})()

