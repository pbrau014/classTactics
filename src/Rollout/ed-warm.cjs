const {chromium}=require('playwright'),fs=require('fs'),{execFileSync}=require('child_process'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href;
(async()=>{for(let channel of [process.argv[2]]){let b=await chromium.launch({channel});try{
let p=await b.newPage({viewport:{width:3840,height:2160},offline:true}),dev=await b.newBrowserCDPSession(),s=await p.context().newCDPSession(p),rows=[],warm={6:[],32:[],78:[]};p.setDefaultTimeout(8000);await p.goto(url+'#6');await p.frameLocator('iframe').locator('.ready').waitFor();
for(let i=0;i<21;i++){
 for(let n of [78,32,6]){let time=await p.evaluate(async n=>{let now=performance.now();location.hash=String(n);let ready=()=>n===6?document.querySelector('iframe')?.contentDocument?.querySelector('.ready'):n===32?document.querySelector('#graph'):document.querySelector('[data-ready=yes]');while(!ready()&&performance.now()-now<5000)await new Promise(requestAnimationFrame);if(!ready())throw Error('timeout');await new Promise(requestAnimationFrame);return performance.now()-now},n);if(i)warm[n].push(time);
 if(n===78)await p.evaluate(()=>{for(let i of [170,60,0,130]){let r=document.querySelector('#time');r.value=i;r.dispatchEvent(new Event('input'))}});
 if(n===32)await p.evaluate(()=>document.querySelector('#absent').click());
 if(n===6)await p.waitForFunction(()=>{let w=document.querySelector('iframe').contentWindow;return w.eval('scratch.width===0')})
 }
 if([20].includes(i)){
 let ids=(await dev.send('SystemInfo.getProcessInfo')).processInfo.map(r=>r.id).filter(i=>i>0);let privateMB=()=>Number(execFileSync('powershell.exe',['-NoProfile','-Command','[math]::Round(((Get-Process -Id '+ids.join(',')+' -ErrorAction SilentlyContinue | Measure-Object PrivateMemorySize64 -Sum).Sum / 1MB))'],{windowsHide:true}).toString().trim());let raw=privateMB();await s.send('HeapProfiler.collectGarbage');await p.waitForTimeout(i===10?30000:900);rows.push([i,raw,privateMB()]);console.log(channel,rows.at(-1));fs.writeFileSync(channel+'editionWarm.json',JSON.stringify({rows,warm}))}
}
console.log(channel,Object.keys(warm).map(n=>[n,warm[n].sort((x,y)=>x-y)[18]]))
}finally{await b.close()}}})()


