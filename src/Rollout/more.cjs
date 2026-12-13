const fs=require('fs'),s=fs.readFileSync('test.cjs','utf8').replace("if(host===6){await p.waitForSelector('iframe');continue}","if(host===6){await p.waitForSelector('iframe');await p.frameLocator('iframe').locator('.ready').waitFor();results.push({n,widths:[],conflicts:[],count:1});continue}").replace('let r=await p.evaluate',`if(n===host&&channel==='chrome')await p.pdf({path:'print-'+n+'.pdf',format:'Letter',landscape:true,printBackground:true});
let r=await p.evaluate`).replace("for(let e of all('[data-choice]'))",`if(+$('#index').value===75){$('#confirm').click();$('#explain').click()}
for(let e of all('[data-choice]'))`).replace('console.log(n,r.count','console.log(n,r.count');
fs.writeFileSync('full.cjs',s);

