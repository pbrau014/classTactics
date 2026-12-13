const fs=require('fs'),file=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
for(let f of ['final.cjs','speed.cjs','patchcheck.cjs','hashcheck.py','decoder.js'])fs.writeFileSync(f,file('../Eight-Samples/'+f).replaceAll('Sample-playbook.html','Playbook.html').replace('[6,9,21,30,53,64,73,78]','Object.keys(require("./extra.json"))'));
let a=file('maps.cjs').replace('Exit|555|200','Exit|555|145').replace('Gap|260|258','Gap|260|309').replace('Start|100|360','Start|100|362').replace('Gap|380|150','Gap|380|155').replace('Gap|373|200|Check both sides','Gap|373|200|Check both sides').replace('A|360|137','A|360|155').replace('A|378|200|Check the named','A|378|200|Check the named');
fs.writeFileSync('maps.cjs',a);
let z=file('build.cjs').replace('const css=',`p=p.replace("label(0,6,id,20)","label(0,n===30&&id==='C'?-3:6,id,20)").replace("label(0,-10,short,16)","label(0,n===30&&id==='CR'?23:-10,short,16)").replace("if(i%60===0||!playing)update()","if(n===62&&mode)move('R-CR',397+Math.min(1,i/120)*153,200);if(i%60===0||!playing)update()").replace("if(spec)return spec.a[Math.floor(step/60)][3];","if(spec)return spec.a[Math.floor(step/60)][3];").replace("if(n===26){","if(n===26){").replace("if(n===73&&!help){$('#local')",read('context.js')+"\\n if(n===73&&!help){$('#local')"); 
const css=`);
fs.writeFileSync('build.cjs',z)
