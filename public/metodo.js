(() => {
'use strict';
document.querySelectorAll('[data-carousel]').forEach(init);
function init(section){
const rail=section.querySelector('.methodRail');
const items=[...rail.querySelectorAll('.methodCard')];
const nav=section.querySelector('.methodNav');
const prev=section.querySelector('[data-step="-1"]');
const next=section.querySelector('[data-step="1"]');
const position=section.querySelector('.methodPosition');
const label=section.querySelector('.methodIndex');
const dots=[...section.querySelectorAll('.methodProgress i')];
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let active=0,target=null,drag=null,frame=0,settle=0;
const clamp=(x)=>Math.max(0,Math.min(items.length-1,x));
const center=(i)=>{
 const a=items[i].getBoundingClientRect(), b=rail.getBoundingClientRect();
 return rail.scrollLeft+a.left+a.width/2-b.left-rail.clientWidth/2;
};
const nearest=()=>items.reduce((best,_,i)=>Math.abs(center(i)-rail.scrollLeft)<Math.abs(center(best)-rail.scrollLeft)?i:best,0);
function show(i){
 active=i;
 items.forEach((el,n)=>el.dataset.current=String(n===i));
 dots.forEach((dot,n)=>dot.dataset.on=String(i===n));
 const value=items[i].dataset.label+' · '+(i+1)+' de '+items.length;
 if(label.textContent!==value)label.textContent=value;
 prev.setAttribute('aria-disabled',String(i===0));
 next.setAttribute('aria-disabled',String(i===items.length-1));
}
function go(i){
 target=clamp(i);
 const x=center(target);
 show(target);
 if(Math.abs(x-rail.scrollLeft)<2){target=null;return;}
 rail.scrollTo({left:x,behavior:reduced.matches?'instant':'smooth'});
}
function queue(){
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(target===null&&!drag)show(nearest());});
 clearTimeout(settle);
 settle=setTimeout(()=>{target=null;if(!drag)show(nearest());},155);
}
prev.addEventListener('click',()=>{if(prev.getAttribute('aria-disabled')!=='true')go((target??active)-1);});
next.addEventListener('click',()=>{if(next.getAttribute('aria-disabled')!=='true')go((target??active)+1);});
rail.addEventListener('keydown',(e)=>{
 const v={ArrowLeft:(target??active)-1,ArrowRight:(target??active)+1,Home:0,End:items.length-1}[e.key];
 if(v===undefined)return;
 e.preventDefault();go(v);
});
rail.addEventListener('scroll',queue,{passive:true});
rail.addEventListener('pointerdown',(e)=>{
 target=null;
 if(e.pointerType!=='mouse'||e.button!==0)return;
 drag={id:e.pointerId,x:e.clientX,left:rail.scrollLeft,started:false,origin:nearest()};
});
rail.addEventListener('pointermove',(e)=>{
 if(!drag||e.pointerId!==drag.id)return;
 const delta=e.clientX-drag.x;
 if(!drag.started&&Math.abs(delta)<5)return;
 if(!drag.started){
   drag.started=true;rail.classList.add('is-dragging');
   rail.setPointerCapture(e.pointerId);
 }
 e.preventDefault();rail.scrollLeft=drag.left-delta;
});
function end(e){
 if(!drag||e.pointerId!==drag.id)return;
 const prior=drag;
 const delta=e.clientX-prior.x;
 const nearestIndex=nearest();
 drag=null;
 rail.classList.remove('is-dragging');
 if(rail.hasPointerCapture(e.pointerId))rail.releasePointerCapture(e.pointerId);
 if(!prior.started)return;
 go(Math.abs(delta)>=44&&nearestIndex===prior.origin?prior.origin+(delta<0?1:-1):nearestIndex);
}
rail.addEventListener('pointerup',end);
rail.addEventListener('pointercancel',end);
rail.addEventListener('lostpointercapture',end);
rail.addEventListener('pointerleave',(e)=>{if(drag&&!drag.started)end(e);});
window.addEventListener('resize',queue,{passive:true});
nav.hidden=false;position.hidden=false;rail.classList.add('enhanced');show(nearest());
}
})();
