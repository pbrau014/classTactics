const assert=require('assert/strict'),ref=require('./expected.json');let count=0,error=0;
function verify(a,b){if(typeof a==='number'){assert(Number.isFinite(b));error=Math.max(error,Math.abs(a-b));count++;return}assert.deepEqual(Object.keys(a).sort(),Object.keys(b).sort());for(let k in a)verify(a[k],b[k])}
for(let k of Object.keys(ref))verify(ref[k],require('./'+k+'.json'));assert(error<1e-7);console.log('Numbers checked',count,'max error',error)
