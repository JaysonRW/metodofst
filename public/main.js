(() => {
"use strict";
const g=window.gsap, st=window.ScrollTrigger, L=window.Lenis;
const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
const gateway=document.querySelector('.gateway');
const portal=document.querySelector('.portal');
const arrival=document.getElementById('apresentacao');
const headline=document.getElementById('headline');
const covered=[...document.querySelectorAll('.heroCopy .actions,.heroFoot')];
const clamp=(n)=>Math.max(0,Math.min(1,n));
const ease=(a,b,p)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
function setupPortal(lenis){
  if(!gateway||!portal||!arrival||!headline)return ()=>{};
  let frame=0;
  let skip=false;
  const set=(name,n)=>portal.style.setProperty('--'+name,n.toFixed(4));
  function draw(){
    frame=0;
    const rect=gateway.getBoundingClientRect();
    const runway=arrival.offsetTop||1;
    const p=clamp((window.innerHeight<rect.top?0:-rect.top)/runway);
    const completed=skip||p>=.98;
    set('travel',ease(0,.85,p));
    set('turn',ease(.12,.82,p));
    set('lift',ease(0,.18,p));
    set('label',1-ease(.08,.47,p));
    set('settle',skip?1:ease(.56,.98,p));
    gateway.style.setProperty('--hero-photo',completed?'1':ease(.78,.99,p).toFixed(4));
    set('dim',ease(.25,.65,p)*(1-ease(.66,.97,p))*.48);
    set('glow',1-ease(.56,.84,p));
    portal.dataset.open=String(completed);
    covered.forEach(el=>{el.inert=!completed;});
  }
  function queue(){if(!frame)frame=requestAnimationFrame(draw);}
  function jump(e){
    e.preventDefault();
    skip=true;
    const y=gateway.getBoundingClientRect().top+window.scrollY+arrival.offsetTop;
    if(lenis)lenis.scrollTo(y,{immediate:true,force:true});
    else window.scrollTo({top:y,behavior:'instant'});
    draw();headline.focus({preventScroll:true});
    skip=false;queue();
  }
  const introLinks=[document.querySelector('.portalSkip'),document.querySelector('.skip')].filter(Boolean);
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue,{passive:true});
  introLinks.forEach(a=>a.addEventListener('click',jump));
  gateway.classList.add('has-portal');portal.hidden=false;draw();
  return ()=>{
    cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);
    window.removeEventListener('resize',queue);
    introLinks.forEach(a=>a.removeEventListener('click',jump));
    portal.hidden=true;gateway.classList.remove('has-portal');
    gateway.style.removeProperty('--hero-photo');
    covered.forEach(el=>{el.inert=false;});
  };
}
let motionCleanup=()=>{};
function setupMotion(){
 motionCleanup(); if(mq.matches)return;
 if(!g){document.documentElement.style.scrollBehavior='smooth';motionCleanup=()=>{document.documentElement.style.scrollBehavior='';};return;}
 if(st)g.registerPlugin(st);
 const lenis=L&&st?new L({smoothWheel:true,syncTouch:false,duration:0.96,anchors:{offset:-24}}):null;
 const tick=t=>lenis.raf(t*1000);
 if(lenis){lenis.on('scroll',st.update);g.ticker.add(tick);}
 else document.documentElement.style.scrollBehavior='smooth';
 const removePortal=setupPortal(lenis);
 const ctx=g.context(()=>{
   g.timeline({defaults:{ease:'power3.out'}})
    .from('.heroPhoto',{scale:1.055,opacity:.68,duration:1.3,clearProps:'opacity'},0)
    .from('.heroCopy .eyebrow, .heroCopy h1, .heroCopy .lead, .heroCopy .actions',{y:12,opacity:.84,duration:.7,stagger:.08,clearProps:'transform,opacity'},.13);
   if(!st)return;
   const sections=[...document.querySelectorAll('.reveal')];
   sections.forEach(el=>st.create({trigger:el,start:'top 92%',once:true,onEnter:()=>{
    g.fromTo(el,{y:14,opacity:.76},{y:0,opacity:1,duration:.55,ease:'power2.out',clearProps:'transform,opacity'});
   }}));
   g.to('.readline',{scaleX:1,ease:'none',scrollTrigger:{trigger:'body',start:'top top',end:'bottom bottom',scrub:true}});
   if(window.matchMedia('(min-width: 850px) and (pointer: fine)').matches){
     g.to('.heroPhoto',{yPercent:7,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
   }
 });
 let active=true;document.fonts?.ready.then(()=>{if(active)st?.refresh();});
 const refresh=()=>st?.refresh();window.addEventListener('load',refresh,{once:true});
 motionCleanup=()=>{active=false;removePortal();window.removeEventListener('load',refresh);if(lenis){g.ticker.remove(tick);lenis.destroy();} ctx.revert();document.documentElement.style.scrollBehavior='';};
}
setupMotion();mq.addEventListener('change',setupMotion);
window.addEventListener('pagehide',()=>motionCleanup());window.addEventListener('pageshow',e=>{if(e.persisted)setupMotion();});
})();
