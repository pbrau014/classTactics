const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert/strict');
(async()=>{for(const channel of ['chrome','msedge']){let browser=await chromium.launch({channel});try{
 const p=await browser.newPage({offline:true,viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await p.goto(require('url').pathToFileURL(process.cwd()+'/../Slide-06.html').href);await p.waitForSelector('.ready');
 await p.selectOption('#inspect','b');assert.equal(await p.locator('#name').textContent(),'Route B');
 assert.equal(await p.locator('[data-tip=b]').getAttribute('aria-pressed'),'true');await p.tap('#unpin');assert.equal(await p.locator('[data-tip=b]').getAttribute('aria-pressed'),'false');
 await p.tap('#zoom');await p.locator('.viewport').evaluate(e=>e.scrollLeft=250);
 assert.equal(await p.evaluate(()=>window.scrollX),0);await p.tap('#zoom');
 await p.tap('.choices button:last-child');await p.tap('#confirm');await p.tap('#reveal');await p.tap('#forward');await p.waitForTimeout(150);await p.tap('#back');await p.waitForTimeout(70);
 assert.equal(await p.evaluate(()=>current),0);
 await p.selectOption('#route','B');await p.selectOption('#speed','2');await p.tap('#play');await p.waitForTimeout(320);
 await p.locator('#map').scrollIntoViewIfNeeded();let a=await p.locator('#map').boundingBox();await p.touchscreen.tap(a.x+a.width*.7,a.y+a.height*.5);
 assert(!await p.evaluate(()=>playing));await p.tap('#retry');await p.waitForSelector('.ready');assert.equal(await p.evaluate(()=>document.activeElement.id),'prompt');
 console.log(channel,'inspect, pressed state, enlarged pan, unsure choice, steps, speed, tap to pause, retry passed');
 }finally{await browser.close()}}})()
