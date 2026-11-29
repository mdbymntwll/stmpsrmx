/* Beta animation timing and export limits. A phase of TAU is one complete cycle. */
(function(root){
'use strict';
const TAU=2*Math.PI, wrap=(x,n)=>((x%n)+n)%n;
const speed=s=>s.speed===0?0:.2+2.3*s.speed/100;
function ease(current,target,dt){
 const alpha=1-Math.exp(-Math.max(0,dt)*18);
 return target.map((b,i)=>{
  const a=current[i]||b, next={...b};
  for(const k of ['darkness','flow','rotation','noise','speed']){
   const v=a[k]+(b[k]-a[k])*alpha;
   next[k]=Math.abs(v-b[k])<.025?b[k]:v;
  }
  if(b.speed===0)next.speed=0;
  if(a.mode==='custom'&&b.mode==='custom')for(const k of ['a','b']){const old=parseInt(a[k].slice(1),16),goal=parseInt(b[k].slice(1),16);const channels=[16,8,0].map(n=>{const v=old>>n&255,t=goal>>n&255,d=t-v;return Math.abs(d)<=2?t:v+Math.sign(d)*Math.max(1,Math.round(Math.abs(d)*alpha))});next[k]='#'+channels.map(v=>v.toString(16).padStart(2,'0')).join('');}
  return next;
 });
}
function loopPlan(config,duration){
 if(!Number.isFinite(duration)||duration<=0)throw Error('Invalid duration');
 return config.map(s=>s.speed===0?0:Math.max(1,Math.round(speed(s)*duration/TAU)));
}
function loopPhases(start,cycles,fraction){
 return start.map((p,i)=>wrap(p+TAU*cycles[i]*fraction,TAU));
}
function grain(phase,count=24){
 const p=wrap(phase/TAU,1)*count, i=Math.floor(p), t=p-i;
 return [i,(i+1)%count,t*t*(3-2*t)];
}
function star(depth){
 const edge=Math.min(1,depth/.10,(1-depth)/.16);
 return Math.max(0,edge)*Math.max(0,edge);
}
function exportPlan(edge,duration,fps){
 if(![480,720,1080].includes(edge)||![3,6,10].includes(duration)||![12,15,24].includes(fps))throw Error('Unsupported GIF settings');
 const frames=duration*fps;
 if(edge*edge*frames>65000000)throw Error('This GIF is too large for the beta. Reduce resolution, duration or frame rate.');
 return {edge,duration,fps,frames};
}
const api={TAU,wrap,speed,ease,loopPlan,loopPhases,grain,star,exportPlan};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SolitonMotion=api;
})(globalThis);
