const fs=require('fs'),m=require('./model.json');(async()=>{const b=await require('playwright').chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:3840,height:2160}});await p.goto(require('url').pathToFileURL(process.cwd()+'/Opening.html').href)
console.log(await p.evaluate(m=>[...document.querySelectorAll('.route')].map((r,i)=>{let f=m['AB'[i]],e=Math.max(...f.frames.map(([t,x,y])=>{let q=r.getPointAtLength(60*t);return Math.hypot(x-q.x,y-q.y)}));return [r.getTotalLength(),f.length,e,typeof ImageDecoder]}),m))
await p.addStyleTag({content:'body{margin:0;padding:0}svg{position:fixed;left:0;top:0;width:2304px;height:1504px;border:none}[data-tip=dd]{visibility:hidden}'})
await p.locator('svg').screenshot({path:'base.png'});await b.close()})()
