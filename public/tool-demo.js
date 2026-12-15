import {products} from './tool-demo-content.js';

const dialog = document.querySelector('#fst-tool-demo');
const display = dialog.querySelector('[data-demo-display]');
const title = dialog.querySelector('h2');
const lead = dialog.querySelector('[data-demo-lead]');
const note = dialog.querySelector('[data-demo-note]');
const picks = [...dialog.querySelectorAll('[data-demo-pick]')];
const ns = 'http://www.w3.org/2000/svg';
let opener;

function elem(tag, attrs = {}) {
  const node = document.createElementNS(ns,tag);
  for (const [name,value] of Object.entries(attrs)) node.setAttribute(name,value);
  return node;
}
function wick(x, y, height, up, width = 12) {
  const color = up ? '#72bda0' : '#cb756a';
  const group = elem('g', {stroke:color,fill:color});
  group.append(elem('path',{d:'M'+x+' '+(y-10)+'v'+(height+21),'stroke-width':1.5}),
               elem('rect',{x:x-width/2,y,width,height,rx:1.4,'fill-opacity':.72}));
  return group;
}
const backdrop = dialog.querySelector('[data-demo-wicks]');
for (let i=0;i<27;i++) {
  const h=18+(i*29)%72;
  backdrop.append(wick(i*38+10,575-i*12+Math.sin(i*.5)*70,h,(i+1)%5<3,22));
}

function illustrative(key) {
  const index = Object.keys(products).indexOf(key);
  const svg = elem('svg',{viewBox:'0 0 720 330',preserveAspectRatio:'xMidYMid slice','aria-hidden':true});
  const lines = elem('g',{stroke:'#3b3730',opacity:'.7'});
  for(let x=36;x<720;x+=48) lines.append(elem('path',{d:'M'+x+' 0v330'}));
  for(let y=20;y<330;y+=40) lines.append(elem('path',{d:'M0 '+y+'h720'}));
  svg.append(lines);
  svg.append(elem('path',{d:'M20 235 Q130 184 225 198 T405 145 T690 90',fill:'none',stroke:'#c6a162','stroke-width':'1.5',opacity:'.34','stroke-dasharray':'5 7'}));
  for (let i=0;i<33;i++) {
    const h=8+(i*11+index*7)%29;
    svg.append(wick(30+20*i,230-4.4*i+Math.sin(i*.38+index*.48)*42,h,(i*3+index)%7<4,9));
  }
  const demo = document.createElement('div');
  demo.className='demoPlaceholder';
  const label = document.createElement('span');
  label.className='demoScreenLabel';
  label.textContent='GRÁFICO ILUSTRATIVO';
  demo.append(svg,label);
  return demo;
}
function select(key) {
  const item=products[key];
  if (!item) return;
  title.textContent=item.name;
  dialog.querySelector('.demoPicker').hidden=Boolean(item.mockup);
  lead.textContent=item.lead;
  for (const button of picks) button.setAttribute('aria-pressed',String(button.dataset.demoPick===key));
  display.querySelector('video')?.pause();
  if (item.mockup) {
    const img=document.createElement('img');
    img.src=item.mockup;
    img.alt='Ilustração conceitual: '+item.name;
    const art=document.createElement('div');
    art.className='eco-art eco-art--dialog';
    art.setAttribute('style',item.frame);
    art.append(img);
    display.replaceChildren(art);
    note.textContent='Ilustração conceitual · Telas, funções e valores são ilustrativos.';
  } else if (item.video || item.image) {
    const media=document.createElement(item.video?'video':'img');
    media.src=item.video || item.image;
    if (item.video) {
      media.controls=true;
      media.playsInline=true;
      media.preload='none';
      if (item.image) media.poster=item.image;
      if (item.captions) {
        const track=document.createElement('track');
        Object.assign(track,{kind:'captions',src:item.captions,srclang:'pt-BR',label:'Português'});
        media.append(track);
      }
    } else media.alt=item.imageAlt || 'Captura de tela de '+item.name;
    note.textContent=item.video?'Demonstração em vídeo.':'Captura da ferramenta.';
    media.addEventListener('error',()=>{
      if (!display.contains(media)) return;
      display.replaceChildren(illustrative(key));
      note.textContent='Mídia indisponível · Exibindo prévia ilustrativa.';
    },{once:true});
    display.replaceChildren(media);
  } else {
    display.replaceChildren(illustrative(key));
    note.textContent='Prévia ilustrativa · Não é uma captura da ferramenta.';
  }
}

document.querySelectorAll('[data-tool-demo]').forEach(button=>{
  button.addEventListener('click',()=>{
    opener=button;
    select(button.dataset.toolDemo);
    dialog.scrollTop=0;
    dialog.showModal();
    document.documentElement.classList.add('fst-demo-open');
  });
});
picks.forEach(button=>button.addEventListener('click',()=>select(button.dataset.demoPick)));
dialog.querySelector('.demoClose').addEventListener('click',()=>dialog.close());
let backdropDown=false;
dialog.addEventListener('pointerdown',event=>{backdropDown=event.target===dialog;});
dialog.addEventListener('click',event=>{if(backdropDown&&event.target===dialog) dialog.close();backdropDown=false;});
dialog.addEventListener('close',()=>{
  document.documentElement.classList.remove('fst-demo-open');
  display.querySelector('video')?.pause();
  display.replaceChildren();
  opener?.focus({preventScroll:true});
});
