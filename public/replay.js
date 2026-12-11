(() => {
'use strict';
const section=document.querySelector('.replayStage');
if(!section)return;
const second=section.querySelector('[data-scenario="1"]');
const m=window.matchMedia('(prefers-reduced-motion: reduce)');
let raf=0;
const chapters=[...document.querySelectorAll(".replayStage,.candleChapter")];
const sync=()=>{section.dataset.scenario=second.getAttribute('aria-pressed')==='true'?'B':'A'};
function draw(){
 raf=0;
 if(m.matches){chapters.forEach(ch=>ch.style.removeProperty('--replay-y'));return;}
 const h=window.innerHeight;
 const values=chapters.map(ch=>ch.getBoundingClientRect());
 chapters.forEach((ch,i)=>{
   const r=values[i];
   if(r.top>h+80||r.bottom< -80)return;
   const p=Math.max(0,Math.min(1,(h-r.top)/(h+r.height)));
   ch.style.setProperty('--replay-y',(2*p-1).toFixed(4));
 });
}
function queue(){if(!raf)raf=requestAnimationFrame(draw);}
new MutationObserver(sync).observe(second,{attributes:true,attributeFilter:['aria-pressed']});
window.addEventListener('scroll',queue,{passive:true});
window.addEventListener('resize',queue,{passive:true});
window.addEventListener('pageshow',queue);
m.addEventListener('change',queue);
sync();draw();
})();
