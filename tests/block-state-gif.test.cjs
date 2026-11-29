const test=require('node:test');
const assert=require('node:assert/strict');
const S=require('../block-state.js');
const GIF=require('../gif-export.js');
test('block edits survive switching and batch edits touch only one field',()=>{
 let b=S.create();
 b=S.edit(b,'0','rotation',65);b=S.edit(b,'1','noise',80);b=S.edit(b,'0','mode','spectrum');
 assert.equal(b[0].rotation,65);assert.equal(b[1].rotation,0);assert.equal(b[0].noise,0);
 b=S.edit(b,'all','speed',77);
 assert.ok(b.every(s=>s.speed===77));assert.equal(b[1].noise,80);assert.equal(b[0].mode,'spectrum');
 assert.equal(S.value(b,'all','rotation'),null);assert.equal(S.value(b,'all','speed'),77);
 assert.deepEqual(S.create(JSON.parse(JSON.stringify(b))),b);
 assert.equal(S.sanitize({rotation:999}).rotation,180);assert.equal(S.speed({speed:0}),0);
});
test('GIF89a emits two decodable RGB332 literal frames, including clear codes',async()=>{
 const encoder=GIF.create(32,16,8),rgba=new Uint8Array(512*4);
 for(let i=0;i<512;i++){rgba[i*4]=i%2?255:0;rgba[i*4+1]=i%2?0:255;rgba[i*4+3]=255}
 encoder.add(rgba);encoder.add(rgba);
 const blob=encoder.finish(),bytes=new Uint8Array(await blob.arrayBuffer());
 assert.equal(blob.type,'image/gif');assert.equal(Buffer.from(bytes.slice(0,6)).toString(),'GIF89a');assert.equal(bytes.at(-1),0x3b);
 let p=781,frames=0;
 while(p<bytes.length){
  const tag=bytes[p++];if(tag===0x3b)break;
  if(tag===0x21){p++;while(bytes[p])p+=bytes[p]+1;p++;continue}
  assert.equal(tag,0x2c);p+=9;assert.equal(bytes[p++],8);
  const compressed=[];while(bytes[p]){const n=bytes[p++];for(let i=0;i<n;i++)compressed.push(bytes[p++])}p++;
  let bits=0,nb=0,out=[],ended=false;
  for(const q of compressed){bits|=q<<nb;nb+=8;while(nb>=9){const v=bits&511;bits>>>=9;nb-=9;if(v===257){ended=true;break}if(v!==256)out.push(v)}if(ended)break}
  assert.equal(out.length,512);assert.ok(out.every((x,i)=>x===(i%2?224:28)));frames++;
 }
 assert.equal(frames,2);
});
