const {chromium}=require('playwright'),assert=require('assert/strict'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href;
(async()=>{for(const channel of ['chrome','msedge']){const b=await chromium.launch({channel});try{
let p=await b.newPage({offline:true,viewport:{width:1920,height:1080}});p.setDefaultTimeout(3000);let errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(url);await p.waitForSelector('[data-ready=yes]');
await p.click('#fullscreen');await p.waitForFunction(()=>document.fullscreenElement!==null);
for(let width of [1920,3840]){await p.setViewportSize({width,height:width*9/16});let misses=[];
for(let n of [6,78]){
 await p.selectOption('#index',String(n));await p.waitForFunction(n=>+document.querySelector('#index').value===n,n);
 await p.waitForSelector(n===6?'iframe':'[data-ready=yes],.matrix,#graph');await p.waitForTimeout(110);
 let out=await p.evaluate(()=>{let r=document.querySelector('.layout,iframe:not([hidden])').getBoundingClientRect();return [Math.ceil(r.bottom-innerHeight),document.documentElement.scrollWidth-innerWidth,document.querySelector('main').style.zoom]});if(out[0]>1||out[1]>1)misses.push([n,...out])}
console.log(channel,width,misses)}
await p.selectOption('#index','6');await p.frameLocator('iframe').locator('.choices button').first().focus();await p.keyboard.press('Escape');await p.waitForFunction(()=>!document.fullscreenElement);await p.click('#fullscreen');await p.waitForFunction(()=>!!document.fullscreenElement);await p.click('#fullscreen');await p.waitForFunction(()=>!document.fullscreenElement);assert.deepEqual(errs,[]);console.log('Escape and toggle passed')}finally{await b.close()}}})()

