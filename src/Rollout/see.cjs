const fs=require('fs'),url=require('url').pathToFileURL(process.cwd()+'/Playbook.html').href;
(async()=>{let b=await require('playwright').chromium.launch({channel:'chrome'});try{let p=await b.newPage({viewport:{width:1440,height:810},offline:true});await p.goto(url);
for(let n of [1,4,7,16,26,30,38,45,52,62,74,78]){
await p.evaluate(n=>location.hash=n,n);await p.waitForFunction(n=>+document.querySelector('#index').value===n&&document.querySelector('[data-ready=yes],.matrix'),n);await p.screenshot({path:n+'.jpg'})}
}finally{await b.close()}})()
