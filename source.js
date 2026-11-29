/* Read-only source adapter. No signing or wallet APIs. */
(function(root){
'use strict';
const COLLECTION='0x2EFfb886f87619A56a422DE63Ca963AC91DEcfFA';
const RPC=['https://mainnet.base.org','https://base-rpc.publicnode.com'];
function normalizeId(id){
 const s=String(id).trim();if(!/^\d{1,78}$/.test(s))throw Error('Enter a valid nonnegative Stamp number.');
 const n=BigInt(s);if(n>=(1n<<256n))throw Error('Stamp number exceeds uint256.');return n.toString();
}
function calldata(id){return '0xc87b56dd'+BigInt(normalizeId(id)).toString(16).padStart(64,'0')}
function abiString(hex){
 if(typeof hex!=='string'||!/^0x[0-9a-f]+$/i.test(hex)||hex.length%2)throw Error('Invalid ABI result');
 const body=hex.slice(2);if(body.length<128||body.length>24000000)throw Error('Invalid ABI size');
 const offset=Number(BigInt('0x'+body.slice(0,64)))*2;
 if(!Number.isSafeInteger(offset)||offset<64||offset+64>body.length)throw Error('Invalid ABI offset');
 const length=Number(BigInt('0x'+body.slice(offset,offset+64)));
 if(!Number.isSafeInteger(length)||length<0||offset+64+length*2>body.length)throw Error('Invalid ABI length');
 const data=body.slice(offset+64,offset+64+length*2);
 const bytes=new Uint8Array(length);for(let i=0;i<length;i++)bytes[i]=parseInt(data.slice(i*2,i*2+2),16);
 return new TextDecoder('utf-8',{fatal:true}).decode(bytes);
}
function dataText(uri,mime){
 if(typeof uri!=='string'||uri.length>16000000)throw Error('Invalid data URI');
 const comma=uri.indexOf(',');if(comma<0)throw Error('Missing data URI payload');
 const header=uri.slice(0,comma).toLowerCase();
 if(header!=='data:'+mime&&header!=='data:'+mime+';base64'&&header!=='data:'+mime+';charset=utf-8'&&header!=='data:'+mime+';charset=utf-8;base64')throw Error('Unexpected data URI type');
 const data=uri.slice(comma+1);if(!header.endsWith(';base64'))return decodeURIComponent(data);
 return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(data),c=>c.charCodeAt(0)));
}
function fromTokenURI(uri){const metadata=JSON.parse(dataText(uri,'application/json'));return dataText(metadata.image,'image/svg+xml')}
async function request(url,options,signal){
 const ac=new AbortController(), stop=()=>ac.abort();if(signal?.aborted)stop();else signal?.addEventListener('abort',stop,{once:true});
 const timer=setTimeout(stop,12000);
 try{const response=await fetch(url,{...options,signal:ac.signal});if(!response.ok)throw Error('HTTP '+response.status);return await response.text()}
 finally{clearTimeout(timer);signal?.removeEventListener('abort',stop)}
}
function verifySvg(text){
 if(text.length>10000000)throw Error('SVG too large');
 const doc=new DOMParser().parseFromString(text,'image/svg+xml');
 if(doc.documentElement.localName!=='svg'||doc.querySelector('parsererror'))throw Error('Response was not valid SVG');
 return text;
}
async function load(id,{signal,onStatus=()=>{}}={}){
 id=normalizeId(id);const errors=[];
 for(const url of RPC){
  if(signal?.aborted)throw Error('Cancelled');onStatus('Reading original on-chain tokenURI from Base…');
  try{
   const json=JSON.parse(await request(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'eth_call',params:[{to:COLLECTION,data:calldata(id)},'latest']})},signal));
   if(json.error)throw Error(json.error.message||'RPC error');
   const svg=verifySvg(fromTokenURI(abiString(json.result)));
   return {svg,via:'Base tokenURI',id};
  }catch(e){if(signal?.aborted)throw e;errors.push(new URL(url).hostname+': '+e.message)}
 }
 onStatus('Base metadata unavailable; trying official ABX SVG API…');
 try{const svg=verifySvg(await request('https://stamps.abx.io/api/stamps/'+id+'?format=svg',{},signal));return {svg,via:'ABX SVG API',id}}
 catch(e){if(signal?.aborted)throw e;errors.push('API: '+e.message)}
 throw Error(errors.join(' | '));
}
const api={normalizeId,calldata,abiString,dataText,fromTokenURI,load};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SolitonSource=api;
})(globalThis);
