/* Study 007 composition tools. Pure transformations, independent of rendering. */
(function(root){
'use strict';
const names=['Stillness','Calm','Persistence','Chaos','Spectrum'];
const palettes=[['#243b55','#80cbc4'],['#4a1768','#f0b36a'],['#183b68','#86b7ff'],['#842b45','#f4ce6a'],['#1b655e','#e5a5cc']];
function preset(name,fill,i){
 const base={darkness:50,speed:35,flow:35,rotation:0,noise:0,mode:'original',a:'#4058ff',b:'#ff7043'};
 const lines=fill==='lines'||fill==='hatch';
 switch(name){
 case 'Stillness':return {...base,speed:0,flow:0};
 case 'Calm':return {...base,darkness:42,speed:18,flow:18,rotation:lines?(i%2?12:-12):0,noise:fill==='solid'?12:0,mode:'custom',a:'#243b55',b:'#80cbc4'};
 case 'Persistence':return {...base,speed:fill==='squiggle'?45:22,flow:fill==='squiggle'?65:25,noise:fill==='solid'?22:0,mode:fill==='squiggle'?'spectrum':'original'};
 case 'Chaos':return {...base,darkness:65,speed:fill==='outline'?0:78,flow:fill==='outline'?0:85,rotation:lines?(i%2?65:-65):0,noise:fill==='solid'?75:0,mode:fill==='squiggle'?'spectrum':'original'};
 case 'Spectrum':return {...base,mode:'spectrum',speed:42,flow:45,noise:fill==='solid'?15:0};
 default:return null;
 }
}
function random(fill,i,rng=Math.random){
 const pick=(a,b)=>Math.floor(a+rng()*(b-a+1)),p=palettes[pick(0,palettes.length-1)],lines=fill==='lines'||fill==='hatch';
 return {darkness:pick(30,70),speed:fill==='outline'?0:pick(12,75),flow:fill==='outline'?0:pick(12,80),rotation:lines?pick(-85,85):0,noise:fill==='solid'?pick(10,80):0,mode:['original','custom','custom','spectrum'][pick(0,3)],a:p[0],b:p[1]};
}
function apply(blocks,layout,locks,name,target='all',rng=Math.random){
 return blocks.map((b,i)=>{
  if(locks[i]||(target!=='all'&&String(i)!==target))return b;
  const next=name==='Randomize'?random(layout[i].fill,i,rng):preset(name,layout[i].fill,i);
  return next?{...b,...next}:b;
 });
}
function toggle(locks,target){
 const next=locks.slice();if(target==='all'){const value=!next.every(Boolean);return next.map(()=>value)}
 if(/^[0-5]$/.test(target))next[+target]=!next[+target];return next;
}
const api={names,preset,random,apply,toggle};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SolitonPresets=api;
})(globalThis);
