const fs=require('fs'),edit=(f,fn)=>fs.writeFileSync(f,fn(fs.readFileSync(f,'utf8')));
edit('build.cjs',s=>s.replace('const css=`#index','const css=`.nav button,.nav select{color:#12364a}.nav button:hover{background:#bce5d9}.nav option{color:#12364a;background:white}.nav button:disabled{color:#17394a;background:#e6eff1}#index').replace('const css=',`p=p.replace("if(n===62&&mode)move", "if(n===62&&mode)move").replace("shown=true};","shown=true;if(n===75)update()};").replace("e.disabled=n===53&&step<60","e.disabled=(n===53&&step<60)||(n===75&&j>0&&!shown&&mode===0)").replace("if(n===30)","if(n===30)").replace("if(n===9&&id", "if(spec&&id==='CR'&&[8,11,13,36,47].includes(n))return spec.v[mode];if(n===9&&id").replace("if(spec)return spec.a[Math.floor(step/60)][3];","if(spec)return spec.a[Math.floor(step/60)][3];").replace("if(n===6){","if(n===6){").replace("$('#answer').hidden=true;$('#explain')","$('#answer').hidden=true;$('#explain')"); 
const css=`));
edit('objects.js',s=>s.replace(' if(n===62)node',` if(n===1||n===2)node('B','B approach','Red DD may approach B. Its intent is unknown.',label(0,5,'B',19),500,80);
 if(n===36){ship(['CR',198,305,'This helper can report the lower approach only.']);node('north','Northern entrance','Check the northern side of this island.',label(0,0,'North'),376,32);node('south','Southern entrance','Check the opening below the island.',label(0,0,'South'),377,325)}
 if(n===62)node`));
edit('context.js',s=>s.replace("if(n===75&&!shown)","if(n===75&&!shown&&!mode)").replace("if(n===36&&mode===2)",`if(n===36){let e=els.get('CR');e.g.style.display=mode===2?'none':'';if(mode===2)inspect.querySelector('option[value="CR"]')?.remove();else refresh()}
 if(n===36&&mode===2)`));
edit('fig.js',s=>s.replace('if(links[i])','if(links[i])').replace("a.rel='noopener noreferrer'","a.rel='noopener noreferrer'"));

