const fs=require('fs'),{chromium}=require('playwright'),assert=require('assert/strict'),url=require('url').pathToFileURL(process.cwd()+'/Sample-playbook.html').href;
(async()=>{let channel=process.argv[2],b=await chromium.launch({channel});try{
let p=await b.newPage({offline:true,viewport:{width:3840,height:2160}});p.setDefaultTimeout(6000);let log=[];
for(let n of [9,21,30,53,64,73,78]){
await p.goto(url+'#'+n);await p.waitForFunction(n=>document.querySelector('a[aria-current]')?.hash==='#'+n&&document.querySelector('[data-ready=yes]'),n);
let test=await p.evaluate(async n=>{
let time=$('#time'),set=i=>{time.value=i;time.dispatchEvent(new Event('input'))},error=0,els=data.D[n][5].filter(r=>r.length>4);
if(n===21)$('[data-choice="1"]').click();
for(let i=0;i<=180;i++){if(i===60&&n===53){set(60);$('[data-choice="1"]').click()}set(i);if(+time.value!==i)throw Error('seek '+i);let rect=$('canvas').getBoundingClientRect();els.forEach((s,j)=>{let [x,y]=data.M[n][j][i],q=$('[data-id="'+s[0]+'"]').getScreenCTM(),w=data.D[n][2],px=Math.round(2304*x/w),py=Math.round(2304*y/w);let rgb=$('canvas').getContext('2d').getImageData(px+Math.round(2304*8/w),py,1,1).data;if(rgb[0]!==0&&rgb[0]!==167)throw Error('hull '+i+' '+rgb);error=Math.max(error,Math.abs(q.e-rect.x-px*rect.width/2304),Math.abs(q.f-rect.y-py*rect.height/$('canvas').height))})}
let rates=[];for(let speed of [1,2]){
 set(0);$('#speed').value=speed;$('#speed').dispatchEvent(new Event('change'));let runs=[];
 for(let j=1;j<=3;j++){
 if(j===2&&n===53)$('[data-choice="1"]').click();
 let seen=new Set([+time.value]),t=performance.now();$('#play').click();
 while($('#play').textContent==='Pause'&&performance.now()-t<4900){await new Promise(requestAnimationFrame);seen.add(+time.value)}
 runs.push([+time.value,seen.size,Math.round(performance.now()-t)])
 }
 rates.push(runs)}
return {n,error,rates}
},n);console.log(JSON.stringify(test));log.push(test);fs.writeFileSync(channel+'motioncheck.json',JSON.stringify(log))}}finally{await b.close()}})()
