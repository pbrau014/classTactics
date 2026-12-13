const fs=require('fs'),assert=require('assert/strict'),sha=b=>require('crypto').createHash('sha256').update(b).digest('hex'),get=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
let html=get('Three-Class-Playbook.html'),data=JSON.parse(html.split('application/json">')[1].split('</script>')[0]),old=JSON.parse(get('../Eight-Samples/Sample-playbook.html').split('application/json">')[1].split('</script>')[0]);
const t=require('./tables.json'),rows=t.slice(34,39).flatMap(a=>a.slice(1)),order=rows.map(a=>+a[0].trim().split(/\s+/)[1]);
assert.equal(rows.length,70);
const alias=Object.fromEntries(t[12].slice(1).map(([x,y])=>[x,+y])),ref=require('./chrome.json');assert.equal(ref.length,78);
assert.equal(Object.keys(data.G).length,45);assert.equal(data.fixed.length,12);
let coverage=[],seen=new Set;
for(let r of rows){
 let ids=r[0].trim().split(/\s+/).slice(1).filter(v=>v!=='+').map(Number),n=ids.find(v=>!alias[v]);assert(n);
 for(let j of ids){assert(!seen.has(j));seen.add(j);if(j!==n)assert.equal(alias[j],n)}
 let format=n===6||data.G[n]?'GIF':data.fixed.includes(n)?'fixed':'stepped';
 coverage.push({number:coverage.length+1,host:n,ids,format,changes:r[1],review:r[2]});
 if(data.G[n]){let buf=Buffer.from(data.G[n],'base64');assert.equal(buf.toString('ascii',0,6),'GIF89a');if(old.G[n])assert.equal(old.G[n],data.G[n]);else assert.equal(sha(buf),sha(fs.readFileSync(n+'.gif')))}
}
assert.equal(seen.size,78);for(let [fmt,num] of [['GIF',46],['fixed',12],['stepped',12]])assert.equal(coverage.filter(x=>x.format===fmt).length,num);
for(let b of ['chrome','msedge']){let r=require('./'+b+'.json');assert.deepEqual(r.slice(0,70).map(x=>x.n),coverage.map(x=>x.host));assert(r.every(v=>!v.conflicts.length&&!v.widths.length))}
fs.writeFileSync('coverage.json',JSON.stringify(coverage,null,2));console.log(sha(html),seen.size,coverage.length)

