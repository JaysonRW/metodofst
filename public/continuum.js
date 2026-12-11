(() => {
'use strict';
const scene=document.querySelector('.continuum');
if(!scene)return;
const wicks=[...scene.querySelectorAll('[data-join]')].map((el,i)=>({
 el, target:document.getElementById(el.dataset.join), offset:i===0?110:(i%2?-18:12), direction:i%2?-1:1, y:0
})).filter(x=>x.target);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const replay=scene.querySelector('.replayStage');
const scenarioB=replay?.querySelector('[data-scenario="1"]');
if(scenarioB)new MutationObserver(()=>{
 replay.dataset.scenario=scenarioB.getAttribute('aria-pressed')==='true'?'B':'A';
}).observe(scenarioB,{attributes:true,attributeFilter:['aria-pressed']});
let frame=0,layoutPending=true;
function draw(){
 frame=0;
 const top=scene.getBoundingClientRect().top;
 const h=window.innerHeight;
 if(layoutPending){
   for(const w of wicks)w.y=w.target.getBoundingClientRect().top-top+w.offset;
   for(const w of wicks)w.el.style.setProperty('--wick-top',w.y+'px');
   layoutPending=false;
 }
 if(!reduced.matches)for(const w of wicks){
   const phase=Math.max(-1,Math.min(1,1-(top+w.y)/(h*.5)));
   const drift=parseFloat(w.el.style.getPropertyValue('--drift'));
   w.el.style.setProperty('--glide',(phase*drift*w.direction).toFixed(2)+'px');
 }
}
function queue(){if(!frame)frame=requestAnimationFrame(draw);}
function refresh(){layoutPending=true;queue();}
const ro=new ResizeObserver(refresh);
for(const el of scene.children)if(el.tagName==='SECTION')ro.observe(el);
addEventListener('scroll',queue,{passive:true});
addEventListener('resize',refresh,{passive:true});
addEventListener('pageshow',refresh);
reduced.addEventListener('change',refresh);
draw();
})();
