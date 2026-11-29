const test=require('node:test');
const assert=require('node:assert/strict');
const source=require('../source.js');
test('canonical stamp ID and ERC721 tokenURI calldata',()=>{
 assert.equal(source.normalizeId('0505'),'505');
 assert.equal(source.calldata('505'),'0xc87b56dd'+'1f9'.padStart(64,'0'));
 for(const bad of ['-1','1.2','1e3','',String(1n<<256n)])assert.throws(()=>source.normalizeId(bad));
});
test('ABI dynamic string decodes UTF-8',()=>{
 const bytes=Buffer.from('hello – stamp'), hex=bytes.toString('hex');
 const data='0x'+'20'.padStart(64,'0')+bytes.length.toString(16).padStart(64,'0')+hex.padEnd(Math.ceil(hex.length/64)*64,'0');
 assert.equal(source.abiString(data),'hello – stamp');
 for(const bad of ['0x12','not hex','0x'+'ff'.repeat(64)])assert.throws(()=>source.abiString(bad));
});
test('token metadata unwraps SVG data URI',()=>{
 const svg='<svg xmlns="http://www.w3.org/2000/svg"/>';
 for(const image of ['data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64'),'data:image/svg+xml,'+encodeURIComponent(svg)]){
  const metadata='data:application/json;base64,'+Buffer.from(JSON.stringify({image})).toString('base64');
  assert.equal(source.fromTokenURI(metadata),svg);
 }
 assert.throws(()=>source.fromTokenURI('https://example.com'));
});
