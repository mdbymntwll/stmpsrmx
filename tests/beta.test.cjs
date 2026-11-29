const test=require('node:test'),assert=require('node:assert/strict'),M=require('../motion.js'),G=require('../gif-quality.js');
test('periodic phase, grain and star endpoints; zero-speed blocks stationary',()=>{
 const config=[0,12,35,50,75,100].map(speed=>({speed})),start=[.1,.2,.3,.4,.5,.6],cycles=M.loopPlan(config,6);
 assert.equal(cycles[0],0);assert.ok(cycles.slice(1).every(x=>x>=1));
 assert.ok(M.loopPhases(start,cycles,1).every((v,i)=>Math.abs(v-start[i])<1e-10));
 assert.deepEqual(M.grain(0),M.grain(M.TAU));assert.equal(M.star(0),0);assert.equal(M.star(1),0);
});
test('easing and export memory budget',()=>{
 const base={speed:35,flow:35,darkness:50,noise:0,rotation:0,mode:'custom',a:'#000000',b:'#ffffff'};
 const s=M.ease([base],[{...base,flow:100,a:'#ffffff'}],.016)[0];assert.ok(s.flow>35&&s.flow<100);assert.notEqual(s.a,base.a);assert.notEqual(s.a,'#ffffff');
 assert.equal(M.ease([base],[{...base,speed:0}],.016)[0].speed,0);
 assert.equal(M.exportPlan(720,6,15).frames,90);assert.throws(()=>M.exportPlan(1080,10,24));
});
test('compressed GIF frames decode to intended palette indices and delays',async()=>{
 const w=64,h=32,rgba=new Uint8Array(w*h*4);
 for(let i=0;i<w*h;i++){rgba[i*4]=i*71%256;rgba[i*4+1]=i*29%256;rgba[i*4+2]=i*11%256;rgba[i*4+3]=255}
 const enc=G.create(w,h);enc.add(rgba,7);enc.add(rgba,6);const bytes=new Uint8Array(await enc.finish().arrayBuffer());
 assert.equal(Buffer.from(bytes.slice(0,6)).toString(),'GIF89a');let p=781,frames=0,delays=[];
 while(p<bytes.length){
  const tag=bytes[p++];if(tag===59)break;
  if(tag===33){const label=bytes[p++];if(label===249)delays.push(bytes[p+2]+256*bytes[p+3]);while(bytes[p])p+=bytes[p]+1;p++;continue}
  assert.equal(tag,44);p+=9;assert.equal(bytes[p++],8);const raw=[];
  while(bytes[p]){let n=bytes[p++];while(n--)raw.push(bytes[p++])}p++;
  let bits=0,nb=0,out=[],dict=[],prev=null,ended=false;
  for(const q of raw){bits|=q<<nb;nb+=8;while(nb>=9){const v=bits&511;bits>>>=9;nb-=9;
   if(v===256){dict=Array.from({length:258},(_,i)=>i<256?[i]:null);prev=null;continue}
   if(v===257){ended=true;break}let seq=dict[v];if(!seq&&v===dict.length&&prev)seq=[...prev,prev[0]];assert.ok(seq);out.push(...seq);if(prev)dict.push([...prev,seq[0]]);prev=seq;
  }if(ended)break}
  assert.equal(out.length,w*h);assert.ok(out.every((v,i)=>v===G.index(rgba[4*i],rgba[4*i+1],rgba[4*i+2])));frames++;
 }
 assert.equal(frames,2);assert.deepEqual(delays,[7,6]);
});
