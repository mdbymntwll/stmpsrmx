const test=require('node:test');
const assert=require('node:assert/strict');
const {classify}=require('../stamp-layout.js');
// Minimal element fixtures mirror the supplied official SVG format.
// Coordinates come from the supplied anniversary vectors, not live tokens.
function node(localName,attrs={},children=[]){return {localName,children,getAttribute:k=>Object.hasOwn(attrs,k)?String(attrs[k]):null}}
function fixture(blocks){
 return blocks.flatMap(([fill,x,y,w,h])=>{
  const r=(inset,attrs)=>node('rect',{x:x+inset,y:y+inset,width:w-2*inset,height:h-2*inset,...attrs});
  const key=r(7,{fill:'none','stroke-width':14});
  if(fill==='solid')return [r(0,{fill:'#2c2c2a'})];
  if(fill==='outline')return [r(12,{fill:'none','stroke-width':24})];
  if(fill==='squiggle')return [r(0,{fill:'#0000FF'}),node('path',{'stroke-linecap':'round','stroke-linejoin':'round'})];
  if(fill==='dots')return [node('g',{},[node('circle')]),key];
  return [node('path',{d:fill==='lines'?'M0 0H100':'M0 0L100 100'}),key];
 });
}
const square=[['solid',0,0,677,584],['lines',0,624,677,776],['squiggle',717,0,784,884],['hatch',717,924,784,476],['outline',1541,0,579,421],['dots',1541,461,579,939]];
const tall=[['hatch',0,0,435,856],['lines',0,896,435,504],['squiggle',475,0,480,666],['outline',475,706,480,694],['solid',995,0,525,748],['dots',995,788,525,612]];
for(const [name,width,blocks] of [['square seed 3',2120,square],['tall seed 2',1520,tall]]){
 test(name+' native block classification',()=>assert.deepEqual(classify(fixture(blocks),width),blocks.map(([fill,x,y,w,h])=>({x,y,w,h,fill}))));
}
test('reject missing or corrupt geometry',()=>{
 assert.throws(()=>classify(fixture(square).slice(1),2120));
 assert.throws(()=>classify(fixture(square),1520));
 const wrong=structuredClone(square);wrong[1][2]++;assert.throws(()=>classify(fixture(wrong),2120));
});
