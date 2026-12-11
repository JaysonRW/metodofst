(() => {
"use strict";
const g=window.gsap, st=window.ScrollTrigger, L=window.Lenis;
const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
const graph=document.getElementById('candles');
const messages=['No cenário A, o preço toca a faixa e recua.','No cenário B, o preço atravessa a mesma faixa.'];
const chartHTML=["<rect x=\"0\" y=\"112\" width=\"620\" height=\"31\" fill=\"#efbf73\" opacity=\".12\"/><path d=\"M0 112h620M0 143h620\" stroke=\"#efbf73\" opacity=\".6\" stroke-dasharray=\"5 6\"/><g><line x1=\"16\" y1=\"214\" x2=\"16\" y2=\"246\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"10\" y=\"222\" width=\"12\" height=\"14\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"47\" y1=\"195\" x2=\"47\" y2=\"235\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"41\" y=\"205\" width=\"12\" height=\"17\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"78\" y1=\"193\" x2=\"78\" y2=\"228\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"72\" y=\"205\" width=\"12\" height=\"7\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"109\" y1=\"178\" x2=\"109\" y2=\"222\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"103\" y=\"192\" width=\"12\" height=\"20\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"140\" y1=\"172\" x2=\"140\" y2=\"205\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"134\" y=\"180\" width=\"12\" height=\"12\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"171\" y1=\"170\" x2=\"171\" y2=\"201\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"165\" y=\"180\" width=\"12\" height=\"5\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"202\" y1=\"148\" x2=\"202\" y2=\"195\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"196\" y=\"160\" width=\"12\" height=\"25\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"233\" y1=\"146\" x2=\"233\" y2=\"187\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"227\" y=\"160\" width=\"12\" height=\"14\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"264\" y1=\"137\" x2=\"264\" y2=\"190\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"258\" y=\"145\" width=\"12\" height=\"29\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"295\" y1=\"118\" x2=\"295\" y2=\"155\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"289\" y=\"128\" width=\"12\" height=\"17\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"326\" y1=\"116\" x2=\"326\" y2=\"153\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"320\" y=\"128\" width=\"12\" height=\"12\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"357\" y1=\"108\" x2=\"357\" y2=\"156\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"351\" y=\"122\" width=\"12\" height=\"18\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"388\" y1=\"96\" x2=\"388\" y2=\"132\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"382\" y=\"104\" width=\"12\" height=\"18\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"419\" y1=\"94\" x2=\"419\" y2=\"125\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"413\" y=\"104\" width=\"12\" height=\"8\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"450\" y1=\"100\" x2=\"450\" y2=\"149\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"444\" y=\"112\" width=\"12\" height=\"21\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"481\" y1=\"119\" x2=\"481\" y2=\"155\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"475\" y=\"133\" width=\"12\" height=\"12\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"512\" y1=\"137\" x2=\"512\" y2=\"167\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"506\" y=\"145\" width=\"12\" height=\"9\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"543\" y1=\"144\" x2=\"543\" y2=\"188\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"537\" y=\"154\" width=\"12\" height=\"18\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"574\" y1=\"151\" x2=\"574\" y2=\"182\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"568\" y=\"163\" width=\"12\" height=\"9\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"605\" y1=\"149\" x2=\"605\" y2=\"198\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"599\" y=\"163\" width=\"12\" height=\"22\" rx=\"1\" fill=\"#ed7968\"/></g>","<rect x=\"0\" y=\"112\" width=\"620\" height=\"31\" fill=\"#efbf73\" opacity=\".12\"/><path d=\"M0 112h620M0 143h620\" stroke=\"#efbf73\" opacity=\".6\" stroke-dasharray=\"5 6\"/><g><line x1=\"16\" y1=\"214\" x2=\"16\" y2=\"246\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"10\" y=\"222\" width=\"12\" height=\"14\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"47\" y1=\"195\" x2=\"47\" y2=\"235\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"41\" y=\"205\" width=\"12\" height=\"17\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"78\" y1=\"193\" x2=\"78\" y2=\"228\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"72\" y=\"205\" width=\"12\" height=\"7\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"109\" y1=\"178\" x2=\"109\" y2=\"222\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"103\" y=\"192\" width=\"12\" height=\"20\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"140\" y1=\"172\" x2=\"140\" y2=\"205\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"134\" y=\"180\" width=\"12\" height=\"12\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"171\" y1=\"170\" x2=\"171\" y2=\"201\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"165\" y=\"180\" width=\"12\" height=\"5\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"202\" y1=\"148\" x2=\"202\" y2=\"195\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"196\" y=\"160\" width=\"12\" height=\"25\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"233\" y1=\"146\" x2=\"233\" y2=\"187\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"227\" y=\"160\" width=\"12\" height=\"14\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"264\" y1=\"137\" x2=\"264\" y2=\"190\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"258\" y=\"145\" width=\"12\" height=\"29\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"295\" y1=\"118\" x2=\"295\" y2=\"155\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"289\" y=\"128\" width=\"12\" height=\"17\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"326\" y1=\"116\" x2=\"326\" y2=\"153\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"320\" y=\"128\" width=\"12\" height=\"12\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"357\" y1=\"108\" x2=\"357\" y2=\"156\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"351\" y=\"122\" width=\"12\" height=\"18\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"388\" y1=\"96\" x2=\"388\" y2=\"132\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"382\" y=\"104\" width=\"12\" height=\"18\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"419\" y1=\"94\" x2=\"419\" y2=\"125\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"413\" y=\"104\" width=\"12\" height=\"8\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"450\" y1=\"82\" x2=\"450\" y2=\"128\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"444\" y=\"94\" width=\"12\" height=\"18\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"481\" y1=\"68\" x2=\"481\" y2=\"104\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"475\" y=\"82\" width=\"12\" height=\"12\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"512\" y1=\"74\" x2=\"512\" y2=\"103\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"506\" y=\"82\" width=\"12\" height=\"8\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"543\" y1=\"58\" x2=\"543\" y2=\"106\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"537\" y=\"68\" width=\"12\" height=\"22\" rx=\"1\" fill=\"#53bfa1\"/></g><g><line x1=\"574\" y1=\"56\" x2=\"574\" y2=\"84\" stroke=\"#ed7968\" stroke-width=\"2\"/><rect x=\"568\" y=\"68\" width=\"12\" height=\"6\" rx=\"1\" fill=\"#ed7968\"/></g><g><line x1=\"605\" y1=\"45\" x2=\"605\" y2=\"87\" stroke=\"#53bfa1\" stroke-width=\"2\"/><rect x=\"599\" y=\"59\" width=\"12\" height=\"15\" rx=\"1\" fill=\"#53bfa1\"/></g>"];
const controls=[...document.querySelectorAll('[data-scenario]')], readout=document.getElementById('readout');
let current=0;
controls.forEach(btn=>btn.addEventListener('click',()=>{
 const i=Number(btn.dataset.scenario); if(i===current)return; current=i;
 controls.forEach((control,n)=>control.setAttribute('aria-pressed',String(n===i)));
 graph.innerHTML=chartHTML[i]; readout.textContent=messages[i];
 document.getElementById('chart').setAttribute('aria-label',messages[i]+' Candles ilustrativos.');
 if(g&&!mq.matches)g.fromTo(graph,{opacity:.44},{opacity:1,duration:.33,overwrite:true});
}));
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
