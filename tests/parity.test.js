const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
test('release and immutable sources match',()=>{
 for(const [file,digest] of Object.entries(require('../checksums.json')))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),digest,file);
 const html=fs.readFileSync('dist/Three-Class-Playbook.html','utf8');
 const data=JSON.parse(html.split('application/json">')[1].split('</script>')[0]);
 assert.equal(Object.keys(data.G).length+1,46);
 assert.equal(Object.keys(data.jumps).length,17);
 assert.equal(require('../src/Rollout/coverage.json').length,70);
 assert.match(html,/requestFullscreen/);
});
test('Wolfram numerical parity',()=>{
 const actual=require('../data/exports/baseline.json'),expected=require('../src/Rollout/Model/expected.json');
 let count=0;function compare(a,b){if(typeof a==='number'){assert(Number.isFinite(b)&&Math.abs(a-b)<1e-7);count++;return}
 assert.deepEqual(Object.keys(a).sort(),Object.keys(b).sort());for(let k in a)compare(a[k],b[k])}
 compare(expected,actual);assert.equal(count,18304);
});
