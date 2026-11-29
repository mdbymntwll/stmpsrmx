/* Direct Base reads; no signing, writes, wallet, or third-party JS. */
(function(root){
'use strict';
const collection='0x2EFfb886f87619A56a422DE63Ca963AC91DEcfFA',renderer='0x181d206DdFb58563f137B48d103AC09cfc8237eD',generator='0xa175eA1391371fC866a7a4C197a006442fD625AD';
const endpoints=['https://mainnet.base.org','https://base-rpc.publicnode.com'];
const fills=['solid','hatch','dots','lines','outline','squiggle'];
const word=n=>BigInt(n).toString(16).padStart(64,'0');
const addr=a=>a.slice(2).toLowerCase().padStart(64,'0');
const seedCall=id=>'0xef37bd6b'+addr(collection)+word(id);
const layoutSelectors=['3f3109b7','1b6179ae','088df705','19a67d66']; // uint256 seed; dimension widths pending verified ABI
const layoutCall=(seed,width,selector=layoutSelectors[0])=>'0x'+selector+word(seed)+word(width)+word(1400);
function decodeLayout(hex,width){
 if(typeof hex!=='string'||!/^0x[0-9a-f]{1920}$/i.test(hex))throw Error('Expected ABI static Block[6] (30 words)');
 const words=hex.slice(2).match(/.{64}/g).map(s=>BigInt('0x'+s));
 const blocks=[];for(let i=0;i<30;i+=5){
  if(words.slice(i,i+5).some(n=>n>10000n))throw Error('Layout word outside expected range');
  const [x,y,w,h,f]=words.slice(i,i+5).map(Number);
  if(!fills[f]||!w||!h||x+w>width||y+h>1400)throw Error('Invalid block');
  blocks.push({x,y,w,h,fill:fills[f]});
 }
 if(blocks.filter(b=>b.fill==='squiggle').length!==1)throw Error('Invalid signal count');
 for(let i=0;i<6;i+=2){const a=blocks[i],b=blocks[i+1];if(a.x!==b.x||a.w!==b.w||a.y!==0||b.y!==a.h+40||b.y+b.h!==1400||a.x!==(i?blocks[i-2].x+blocks[i-2].w+40:0))throw Error('Invalid column geometry')}
 if(blocks[4].x+blocks[4].w!==width)throw Error('Invalid layout width');
 return blocks;
}
async function rpc(url,to,data,signal){
 const ac=new AbortController(),stop=()=>ac.abort();if(signal?.aborted)stop();else signal?.addEventListener('abort',stop,{once:true});
 const timeout=setTimeout(stop,7000);
 try{
  const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'eth_call',params:[{to,data},'latest']}),signal:ac.signal});
  if(!response.ok)throw Error('HTTP '+response.status);
  const json=await response.json();if(json.error||!json.result||json.result==='0x')throw Error(json.error?.message||'Empty contract result');
  return json.result;
 }finally{clearTimeout(timeout);signal?.removeEventListener('abort',stop)}
}
async function read(id,width,{signal,onStatus=()=>{}}={}){
 const errors=[];
 for(const url of endpoints){
  if(signal?.aborted)throw Error('Cancelled');
  try{
   onStatus('Reading Stamp seed from Base…');
   const seed=await rpc(url,renderer,seedCall(id),signal);
   if(!/^0x[0-9a-f]{64}$/i.test(seed))throw Error('Invalid bytes32 seed');
   onStatus('Reading six native blocks from Base…');
   // Prefer documented uint256 dimensions; probe other integer widths only after a rejected call.
   for(const selector of layoutSelectors){
    if(signal?.aborted)throw Error('Cancelled');
    try{return {seed,blocks:decodeLayout(await rpc(url,generator,layoutCall(seed,width,selector),signal),width),rpc:url,selector}}catch(e){errors.push(e.message)}
   }
  }catch(e){errors.push(e.message)}
 }
 throw Error('Base seed/layout read failed: '+errors.slice(-3).join('; '));
}
function matches(a,b){return a.length===b.length&&a.every((v,i)=>['x','y','w','h','fill'].every(k=>v[k]===b[i][k]))}
const api={seedCall,layoutCall,decodeLayout,matches,read};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SolitonChain=api;
})(globalThis);
