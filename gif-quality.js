/* GIF89a encoder: 216-color cube + 40 grays, bounded 9-bit LZW dictionary.
   Frames are opaque over paper. Delay is supplied per frame in centiseconds. */
(function(root){
'use strict';
const palette=[];
for(let r=0;r<6;r++)for(let g=0;g<6;g++)for(let b=0;b<6;b++)palette.push([r*51,g*51,b*51]);
for(let i=0;i<40;i++){const v=Math.round(i*255/39);palette.push([v,v,v])}
function index(r,g,b){
 const ri=Math.round(r/51),gi=Math.round(g/51),bi=Math.round(b/51);
 const ci=ri*36+gi*6+bi,gray=Math.round((r+g+b)/3*39/255),v=palette[216+gray][0];
 const cd=(r-ri*51)**2+(g-gi*51)**2+(b-bi*51)**2,gd=(r-v)**2+(g-v)**2+(b-v)**2;
 return gd<cd?216+gray:ci;
}
function create(w,h){
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>65535||h>65535)throw Error('Invalid GIF dimensions');
 const chunks=[],buf=[],byte=n=>buf.push(n&255),word=n=>{byte(n);byte(n>>8)},str=s=>{for(const c of s)byte(c.charCodeAt(0))};
 function flush(){if(buf.length){chunks.push(Uint8Array.from(buf));buf.length=0}}
 str('GIF89a');word(w);word(h);byte(0xf7);byte(0);byte(0);for(const p of palette)for(const v of p)byte(v);
 byte(0x21);byte(0xff);byte(11);str('NETSCAPE2.0');byte(3);byte(1);word(0);byte(0);flush();
 let frames=0,closed=false;
 function add(rgba,delay=8){
  if(closed||rgba.length!==w*h*4)throw Error('Invalid GIF frame');
  byte(0x21);byte(0xf9);byte(4);byte(4);word(Math.max(1,Math.min(65535,Math.round(delay))));byte(0);byte(0);
  byte(0x2c);word(0);word(0);word(w);word(h);byte(0);byte(8);
  let bits=0,nBits=0,block=[],dict=new Map(),next=258;
  function out(n){block.push(n&255);if(block.length===255){byte(255);for(const b of block)byte(b);block=[];if(buf.length>=65536)flush()}}
  function code(n){bits|=n<<nBits;nBits+=9;while(nBits>=8){out(bits);bits>>>=8;nBits-=8}}
  code(256);let prefix=-1;
  for(let i=0;i<rgba.length;i+=4){
   const a=rgba[i+3]/255,r=Math.round(rgba[i]*a+255*(1-a)),g=Math.round(rgba[i+1]*a+253*(1-a)),b=Math.round(rgba[i+2]*a+249*(1-a)),k=index(r,g,b);
   if(prefix<0){prefix=k;continue}
   const key=prefix*256+k,found=dict.get(key);
   if(found!==undefined){prefix=found;continue}
   code(prefix);
   if(next<500)dict.set(key,next++);else{code(256);dict.clear();next=258}
   prefix=k;
  }
  if(prefix>=0)code(prefix);code(257);if(nBits)out(bits);
  if(block.length){byte(block.length);for(const b of block)byte(b)}byte(0);flush();frames++;
 }
 function finish(){if(closed||!frames)throw Error('No GIF frames');closed=true;byte(0x3b);flush();return new Blob(chunks,{type:'image/gif'})}
 return {add,finish};
}
const api={create,index,palette};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SolitonGifQuality=api;
})(globalThis);
