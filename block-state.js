/* Per-block settings: immutable defaults, validated presets, field-level batch edits. */
(function(root){
'use strict';
const defaults=Object.freeze({darkness:50,speed:35,flow:35,rotation:0,noise:0,mode:'original',a:'#4058ff',b:'#ff7043'});
const ranges={darkness:[0,100],speed:[0,100],flow:[0,100],rotation:[-180,180],noise:[0,100]};
const validHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
function sanitize(v={}){
 const s={...defaults};
 for(const [k,[lo,hi]] of Object.entries(ranges))if(typeof v[k]==='number'&&Number.isFinite(v[k]))s[k]=Math.round(Math.max(lo,Math.min(hi,v[k])));
 if(['original','custom','spectrum'].includes(v.mode))s.mode=v.mode;
 for(const k of ['a','b'])if(validHex(v[k]))s[k]=v[k];
 return s;
}
function create(saved){return Array.from({length:6},(_,i)=>sanitize(Array.isArray(saved)?saved[i]||{}:{}))}
function edit(blocks,target,key,value){
 if(!Object.hasOwn(defaults,key))return blocks;
 return blocks.map((b,i)=>target==='all'||String(i)===String(target)?sanitize({...b,[key]:value}):b);
}
function value(blocks,target,key){
 if(target!=='all')return blocks[Number(target)]?.[key]??defaults[key];
 const first=blocks[0][key];return blocks.every(b=>b[key]===first)?first:null;
}
function speed(s){return s.speed===0?0:0.2+2.3*s.speed/100}
function localKey(id){return 'soliton:006:stamp:'+id}
const api={defaults,ranges,sanitize,create,edit,value,speed,localKey};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SolitonState=api;
})(globalThis);
