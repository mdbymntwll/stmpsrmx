/* Small, dependency-free GIF89a exporter. RGB332 global palette, fixed-width
   LZW literal codes with periodic clear codes. No network or external encoder. */
(function(root){
'use strict';
function create(width,height,delay=10){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width>65535||height>65535)throw Error('Invalid GIF dimensions');
 const chunks=[],buf=[],byte=n=>buf.push(n&255),word=n=>{byte(n);byte(n>>8)},str=s=>{for(const c of s)byte(c.charCodeAt(0))};
 function flush(){if(buf.length){chunks.push(Uint8Array.from(buf));buf.length=0}}
 str('GIF89a');word(width);word(height);byte(0xf7);byte(0);byte(0);
 for(let i=0;i<256;i++){byte(Math.round((i>>5)*255/7));byte(Math.round(((i>>2)&7)*255/7));byte(Math.round((i&3)*255/3))}
 byte(0x21);byte(0xff);byte(11);str('NETSCAPE2.0');byte(3);byte(1);word(0);byte(0);flush();
 let count=0,closed=false;
 function add(rgba){
  if(closed||rgba.length!==width*height*4)throw Error('Invalid GIF frame');
  byte(0x21);byte(0xf9);byte(4);byte(4);word(Math.max(1,Math.min(65535,Math.round(delay))));byte(0);byte(0);
  byte(0x2c);word(0);word(0);word(width);word(height);byte(0);byte(8);
  let bits=0,bitCount=0,block=[],sinceClear=0;
  function out(n){block.push(n&255);if(block.length===255){byte(255);for(const b of block)byte(b);block=[];if(buf.length>=65536)flush()}}
  function code(n){bits|=n<<bitCount;bitCount+=9;while(bitCount>=8){out(bits);bits>>>=8;bitCount-=8}}
  code(256);
  for(let i=0;i<rgba.length;i+=4){
   if(sinceClear===200){code(256);sinceClear=0}
   const a=rgba[i+3]/255,r=Math.round(rgba[i]*a+255*(1-a)),g=Math.round(rgba[i+1]*a+253*(1-a)),b=Math.round(rgba[i+2]*a+249*(1-a));
   code((r&224)|((g&224)>>3)|(b>>6));sinceClear++;
  }
  code(257);if(bitCount)out(bits);if(block.length){byte(block.length);for(const b of block)byte(b)}byte(0);flush();count++;
 }
 function finish(){if(closed||!count)throw Error('No GIF frames');closed=true;byte(0x3b);flush();return new Blob(chunks,{type:'image/gif'})}
 return {add,finish};
}
const api={create};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SolitonGif=api;
})(globalThis);
