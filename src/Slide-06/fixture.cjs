const assert=require('node:assert/strict'),f=require('./fixture.json')
assert.deepEqual(f.start,[0,0]);assert.deepEqual(f.end,[3,4]);assert.equal(f.units,'diagram')
assert.deepEqual(f.midpoint,f.end.map(x=>x/2));assert.equal(f.length,Math.hypot(...f.end));assert.equal(f.length,f.arrival);assert.equal(f.arrival,process.argv.includes('--negative')?6:5);console.log('Node parity passed')
