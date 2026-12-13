const {chromium}=require('playwright'),fs=require('fs'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href;
(async()=>{const b=await chromium.launch({channel:process.argv[2]});try{let all=[];
for(let [width,d] of [[1920,1],[3840,1],[1920,2]])for(let n of [78,32]){
let rows=[];for(let i=0;i<20;i++){
 let p=await b.newPage({viewport:{width,height:width*9/16},deviceScaleFactor:d,offline:true});
 await p.goto(url+'#'+n);let row=await p.evaluate(async({n,i})=>{
 const paint=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 while(!document.querySelector(n===78?'[data-ready=yes]':'#graph')){await paint();if(performance.now()>15000)throw Error('unavailable')}
 await paint();let cold=performance.now(),t=cold;
 if(n===78){let r=document.querySelector('#time');r.value=9*i;r.dispatchEvent(new Event('input'))}else document.querySelector('[data-obs="'+i%4+'"]').click();
 await paint();let seek=performance.now()-t;t=performance.now();
 if(n===78){let id=['DD1','DD2','CR1','CR2','CR3','CR4','BB'][i%7];document.querySelector('[data-id="'+id+'"]').dispatchEvent(new PointerEvent('pointerenter'));if(!document.querySelector('#name').textContent.includes(id))throw Error('wrong tip')}
 else document.querySelector('#absent').click();
 await paint();return [cold,seek,performance.now()-t]},{n,i});rows.push(row);await p.close()
}console.log(width,d,n,[0,1,2].map(i=>Math.round(rows.map(a=>a[i]).sort((x,y)=>x-y)[18])));all.push({width,d,n,rows});fs.writeFileSync(process.argv[2]+'editionTiming.json',JSON.stringify(all))}}finally{await b.close()}})()

