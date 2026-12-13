const fs=require('fs'),assert=require('assert/strict'),url=require('url').pathToFileURL(process.cwd()+'/Three-Class-Playbook.html').href;
(async()=>{let b=await require('playwright').chromium.launch({channel:'chrome'});try{let p=await b.newPage({viewport:{width:1920,height:1080},offline:true});await p.goto(url);let rows=[];
for(let n of Object.keys(require('./extra.json')).map(Number)){
await p.evaluate(n=>location.hash='slide-'+n,n);await p.waitForFunction(n=>+document.querySelector('#index').value===n&&document.querySelector('[data-ready=yes]'),n);
let out=await p.evaluate(async n=>{let $=s=>document.querySelector(s),r=$('#time'),at=k=>{r.value=k;r.dispatchEvent(new Event('input'))},choice=k=>$('[data-choice="'+k+'"]').click(),ok=(t,m)=>{if(!t)throw Error(n+' '+m)};
if(n===26){at(60);ok($('[data-id="R-CR"]'),'missing CR');at(120);ok(!$('[data-id="R-CR"]'),'stale CR');at(0);choice(1);at(60);ok(!$('[data-id="R-CR"]'),'phantom CR')}
if(n===62){choice(1);at(120);ok($('[data-id="R-CR"]').getAttribute('transform').includes('550'),'exit');at(0);ok(!$('#local').textContent.includes('Departure confirmed'),'stale exit')}
if(n===36){choice(2);ok(!$('#inspect option[value="CR"]'),'stale helper');choice(0);ok($('#inspect option[value="CR"]'),'absent helper')}
if(n===75){ok($('[data-choice="1"]').disabled,'premature');$('#confirm').click();$('#explain').click();ok(!$('[data-choice="1"]').disabled,'outcome')}
at(0);$('#play').click();await new Promise(res=>setTimeout(res,160));let c=$('#chart');c.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'}));let current=r.value;await new Promise(res=>setTimeout(res,75));ok(r.value===current,'pause');ok(current>0,'start');
let cue=$('[data-id="cue0"]');cue.dispatchEvent(new PointerEvent('pointerenter'));ok($('#name').textContent===cue.getAttribute('aria-label'),'tip');cue.dispatchEvent(new PointerEvent('pointerleave'));document.dispatchEvent(new PointerEvent('pointermove',{clientX:1,clientY:1}));await new Promise(res=>setTimeout(res,100));ok(+r.value>+current,'resume');$('#play').click();at(180);$('#retry').click();return current},n);
await p.waitForSelector('[data-ready=yes]');assert.equal(await p.inputValue('#time'),'0');rows.push([n,out])}
console.log('verified pause, marker, resume, retry',rows.length);fs.writeFileSync('pause.json',JSON.stringify(rows))
}finally{await b.close()}})()
