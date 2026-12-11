(() => {
'use strict';
const nav=document.querySelector('.flowRail');
const smoke=document.querySelector('.methodSmoke');
if(!nav||!smoke)return;
const m=window.matchMedia('(prefers-reduced-motion: reduce)');
const navItems=[...nav.querySelectorAll('a')];
const sections=navItems.map(a=>document.getElementById(a.hash.slice(1)));
const bounding=(el)=>el.getBoundingClientRect();
const clamp=n=>Math.max(0,Math.min(1,n));
let raf=0,last=-1,wasVisible=false;
function draw(){
 raf=0;
 const h=window.innerHeight;
 const points=sections.map(s=>bounding(s));
 const shown=points[0].top<h*.78&&points.at(-1).bottom>h*.25;
 if(shown!==wasVisible){nav.dataset.visible=String(shown);wasVisible=shown;}
 let n=0;
 points.forEach((b,i)=>{if(b.top<=h*.52)n=i;});
 if(n!==last){
   navItems.forEach((a,i)=>{if(i===n)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
   last=n;
 }
 if(m.matches)return;
 const b=points[0];
 if(b.top<h&&b.bottom>=0)smoke.style.setProperty('--stage',clamp((h-b.top)/(h+b.height)).toFixed(3));
}
function queue(){if(!raf)raf=requestAnimationFrame(draw);}
window.addEventListener('resize',queue,{passive:true});
window.addEventListener('scroll',queue,{passive:true});
window.addEventListener('pageshow',queue);
m.addEventListener('change',queue);
nav.hidden=false;draw();
})();
