const test=require('node:test'),assert=require('node:assert/strict'),P=require('../presets.js'),S=require('../block-state.js');
const layout=['solid','lines','squiggle','dots','hatch','outline'].map(fill=>({fill}));
test('presets and randomization respect locked blocks and target scope',()=>{
 const b=S.create(),locks=[true,false,false,false,false,false];
 const chaos=P.apply(b,layout,locks,'Chaos');assert.strictEqual(chaos[0],b[0]);assert.equal(chaos[1].flow,85);
 const random=P.apply(b,layout,locks,'Randomize','all',()=>.7);assert.strictEqual(random[0],b[0]);assert.notEqual(random[1].rotation,0);assert.equal(random[5].speed,0);
 const calm=P.apply(b,layout,locks,'Calm','3');assert.equal(calm[3].flow,18);assert.ok(calm.every((v,i)=>i===3||v===b[i]));
 assert.ok(P.apply(b,layout,locks,'Stillness').slice(1).every(v=>v.speed===0&&v.flow===0));
});
test('locks and preset parameter bounds',()=>{
 const locks=[true,false,false,false,false,false];assert.ok(P.toggle(locks,'0').every(v=>!v));assert.ok(P.toggle(locks,'all').every(Boolean));assert.ok(P.toggle(Array(6).fill(true),'all').every(v=>!v));
 for(const name of [...P.names,'Randomize'])for(const {fill} of layout){
  const p=name==='Randomize'?P.random(fill,0,()=>.99):P.preset(name,fill,0);assert.deepEqual(S.sanitize(p),p);
 }
});
