const test=require('node:test');
const assert=require('node:assert/strict');
const a=require('../chain-layout.js');
const rows=[[0,0,677,584,0],[0,624,677,776,3],[717,0,784,884,5],[717,924,784,476,1],[1541,0,579,421,4],[1541,461,579,939,2]];
const encoded='0x'+rows.flat().map(x=>x.toString(16).padStart(64,'0')).join('');
test('decode square seed-3 layout vector in ABI tuple format',()=>{
 const blocks=a.decodeLayout(encoded,2120);
 assert.equal(blocks.length,6);
 assert.deepEqual(blocks[2],{x:717,y:0,w:784,h:884,fill:'squiggle'});
 assert.ok(a.matches(blocks,blocks));
 assert.ok(!a.matches(blocks,blocks.slice(1)));
 assert.throws(()=>a.decodeLayout(encoded,1520));
 assert.throws(()=>a.decodeLayout('0x',2120));
});
test('read-only ABI call data shape',()=>{
 assert.equal(a.seedCall(505).length,138);
 assert.equal(a.layoutCall('0x01',2120).length,202);
});
