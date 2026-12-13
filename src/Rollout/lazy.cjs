const fs=require('fs');
let s=fs.readFileSync('build.cjs','utf8').replace('const base=', 'const base=').replace('let nav=',`let trial=Buffer.from(data.six,'base64').toString(),eager=trial.split('\\n').find(s=>s.includes('n<frames.length&&!failed;n+=4'));if(!eager)throw Error('preload');data.six=Buffer.from(trial.replace(eager,'')).toString('base64');
let nav=`);fs.writeFileSync('build.cjs',s);
let r=fs.readFileSync('../Eight-Samples/recovery.cjs','utf8').replaceAll('Sample-playbook.html','Playbook.html').replace(/p.click\('a\[href="#(\d+)"\]'\)/g,"p.selectOption('#index','$1')");fs.writeFileSync('recovery.cjs',r);

