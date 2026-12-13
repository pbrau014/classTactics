const fs=require('fs'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href;
(async()=>{let b=await require('playwright').chromium.launch({channel:'chrome'});try{let p=await b.newPage({viewport:{width:1920,height:1080},offline:true});await p.goto(url);
for(let n of [1,2,7,9,13,30,53,55,62,64,73,78]){
await p.evaluate(n=>location.hash='slide-'+n,n);await p.waitForFunction(n=>+document.querySelector('#index').value===n&&document.querySelector('[data-ready=yes]'),n);
let r=await p.evaluate(n=>{let fails=new Set,r=document.querySelector('#time');if(n===62)document.querySelector('[data-choice="1"]').click();
for(let j=0;j<=180;j++){r.value=j;r.dispatchEvent(new Event('input'));let tags=[...document.querySelectorAll('svg g[data-id] text')].map(el=>[el.textContent,el.getBoundingClientRect()]);tags.forEach(([s,x],k)=>{for(let [t,y] of tags.slice(k+1))if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>2&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>2)fails.add(s+'/'+t)})}return [...fails]},n);console.log(n,r)}
}finally{await b.close()}})()
