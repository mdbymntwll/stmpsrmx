/* Source SVG adapter based on the documented Stamp print format.
   No upstream generator code or squiggle path is copied into this module. */
(function(root){
'use strict';
const num=(node,k)=>{const s=node.getAttribute(k);if(s===null||!/^-?\d+(?:\.\d+)?$/.test(s))throw Error('Missing or invalid '+k);return Number(s)};
const tag=n=>n.localName;
const isKey=n=>n&&tag(n)==='rect'&&n.getAttribute('fill')==='none'&&n.getAttribute('stroke-width')==='14';
function bounds(n,inset=0){
 return {x:num(n,'x')-inset,y:num(n,'y')-inset,w:num(n,'width')+2*inset,h:num(n,'height')+2*inset};
}
function classify(nodes,width){
 const blocks=[];
 for(let i=0;i<nodes.length;i++){
  const n=nodes[i],next=nodes[i+1];let b,fill;
  if(tag(n)==='rect'&&n.getAttribute('fill')==='none'&&n.getAttribute('stroke-width')==='24'){b=bounds(n,12);fill='outline'}
  else if(tag(n)==='rect'&&/^#[0-9a-f]{6}$/i.test(n.getAttribute('fill')||'')){
   b=bounds(n);fill='solid';
   if(next&&tag(next)==='path'&&next.getAttribute('stroke-linecap')==='round'&&next.getAttribute('stroke-linejoin')==='round'){fill='squiggle';i++}
  }else if(tag(n)==='path'&&isKey(next)){
   const d=n.getAttribute('d')||'';if(!/^M/.test(d))throw Error('Unexpected pattern path');
   fill=d.includes('H')?'lines':'hatch';b=bounds(next,7);i++;
  }else if(tag(n)==='g'&&isKey(next)&&Array.from(n.children).every(c=>tag(c)==='circle')&&n.children.length){
   fill='dots';b=bounds(next,7);i++;
  }else throw Error('Unsupported artwork element');
  if(![b.x,b.y,b.w,b.h].every(Number.isInteger)||b.x<0||b.y<0||b.w<=0||b.h<=0||b.x+b.w>width||b.y+b.h>1400)throw Error('Invalid block bounds');
  blocks.push({...b,fill});
 }
 if(blocks.length!==6||blocks.filter(b=>b.fill==='squiggle').length!==1)throw Error('Expected six blocks and one signal');
 for(let i=0;i<6;i+=2){
  const a=blocks[i],b=blocks[i+1];if(a.x!==b.x||a.w!==b.w||a.y!==0||b.y!==a.h+40||b.y+b.h!==1400||a.x!==(i?blocks[i-2].x+blocks[i-2].w+40:0))throw Error('Unexpected column layout');
 }
 if(blocks[4].x+blocks[4].w!==width)throw Error('Unexpected art width');
 return blocks;
}
function inspect(svg){
 const doc=new DOMParser().parseFromString(svg,'image/svg+xml'),el=doc.documentElement;
 if(tag(el)!=='svg'||doc.querySelector('parsererror'))throw Error('Invalid SVG');
 const view=(el.getAttribute('viewBox')||'').trim().split(/\s+/).map(Number);
 if(view.length!==4||view[0]!==0||view[1]!==0||![240,300].includes(view[2])||view[3]!==300)throw Error('Not a supported Stamp viewBox');
 const outer=Array.from(el.children).find(n=>tag(n)==='g'&&/^rotate\(/.test(n.getAttribute('transform')||''));
 const m=outer?.getAttribute('transform').match(/^rotate\((-?\d+(?:\.\d+)?) (\d+) 150\)$/);
 if(!m||Number(m[2])!==view[2]/2||Math.abs(Number(m[1]))>2)throw Error('Unsupported print rotation');
 const art=Array.from(outer.querySelectorAll('g')).find(n=>n.getAttribute('transform')==='translate(44 68)');
 const native=art?.firstElementChild;
 if(!native||native.getAttribute('transform')!=='scale(0.1)')throw Error('Native art group not found');
 const children=Array.from(native.children),blocks=classify(children,(view[2]-88)*10);
 const shapes=[];let cursor=0;
 for(const b of blocks){
  const n=children[cursor++];let shape={fill:b.fill};
  if(b.fill==='squiggle'){const p=children[cursor++];shape={...shape,ink:n.getAttribute('fill'),d:p.getAttribute('d'),stroke:p.getAttribute('stroke'),sw:num(p,'stroke-width')}}
  else if(b.fill==='lines'||b.fill==='hatch'){shape={...shape,d:n.getAttribute('d'),stroke:n.getAttribute('stroke'),sw:num(n,'stroke-width')};cursor++}
  else if(b.fill==='dots'){shape={...shape,ink:n.getAttribute('fill'),dots:Array.from(n.children).map(p=>({x:num(p,'cx'),y:num(p,'cy'),r:num(p,'r')}))};cursor++}
  else if(b.fill==='solid')shape.ink=n.getAttribute('fill');
  else shape.stroke=n.getAttribute('stroke');
  shapes.push(shape);
 }
 outer.removeAttribute('transform');el.setAttribute('width',String(view[2]));el.setAttribute('height','300');
 return {width:view[2],height:300,angle:Number(m[1]),blocks,shapes,unrotated:new XMLSerializer().serializeToString(el)};
}
const api={classify,inspect};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SolitonStamp=api;
})(globalThis);
