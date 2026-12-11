(() => {
'use strict';
const motion = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
const select='.btn.primary,.btn.secondary,.nav-cta,.continuum .flowNext';
const cap=(v,min,max)=>Math.max(min,Math.min(max,v));
let active=null, rect=null, frame=0, point=null;
function reset(){
 if(frame)cancelAnimationFrame(frame);
 frame=0;
 if(active)for(const name of ['--move-x','--move-y','--glint-x','--glint-y'])active.style.removeProperty(name);
 active=null; rect=null; point=null;
}
function paint(){
 frame=0;
 if(!active||!motion.matches||!point)return;
 if(!rect)rect=active.getBoundingClientRect();
 if(!rect.width||!rect.height)return;
 const x=cap((point[0]-rect.left)/rect.width,0,1), y=cap((point[1]-rect.top)/rect.height,0,1);
 const vx=x*2-1, vy=y*2-1, factor=3.8/Math.max(1,Math.hypot(vx,vy));
 active.style.setProperty('--move-x',(vx*factor).toFixed(2)+'px');
 active.style.setProperty('--move-y',(vy*factor).toFixed(2)+'px');
 active.style.setProperty('--glint-x',(x*100).toFixed(2)+'%');
 active.style.setProperty('--glint-y',(y*100).toFixed(2)+'%');
}
for(const el of document.querySelectorAll(select)){
 el.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||!motion.matches)return;
   if(active!==el){reset();active=el;}
   point=[e.clientX,e.clientY];
   if(!frame)frame=requestAnimationFrame(paint);
 },{passive:true});
 for(const type of ['pointerleave','pointercancel','blur'])el.addEventListener(type,()=>{if(active===el)reset();});
}
motion.addEventListener('change',reset);
addEventListener('scroll',reset,{passive:true});
addEventListener('resize',reset,{passive:true});
})();
