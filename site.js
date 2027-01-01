'use strict';
const byId=id=>document.getElementById(id);
const mode=byId('mode'),nav=byId('navigation'),menu=byId('menu');
function setMode(dark){
 document.documentElement.dataset.theme=dark?'dark':'light';
 mode.setAttribute('aria-pressed',String(dark));
 mode.title=dark?'Switch to light mode':'Switch to dark mode';
}
setMode(document.documentElement.dataset.theme==='dark');
mode.addEventListener('click',()=>{
 setMode(document.documentElement.dataset.theme!=='dark');
 try{localStorage.setItem('nk-theme',document.documentElement.dataset.theme)}catch{}
});
function setMenu(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',event=>{if(!menu.contains(event.target))setMenu(false)});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setMenu(false)});
if(byId('home')){
 const sections=[...document.querySelectorAll('main section[id]')];
 const anchors=[...nav.querySelectorAll('a')];
 function setCurrent(){
  const bottom=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
  const targetSkills=location.hash==='#skills'&&byId('skills').getBoundingClientRect().top>=document.querySelector('header').offsetHeight-4;
  const current=bottom?(targetSkills?'skills':'contact'):sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*.37).at(-1)?.id||'home';
  anchors.forEach(a=>{if(a.hash==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 }
 addEventListener('scroll',setCurrent,{passive:true});
 addEventListener('resize',setCurrent);
 addEventListener('hashchange',setCurrent);
 setCurrent();
 const cards=[...document.querySelectorAll('.card')];
 const filters=[...document.querySelectorAll('[data-filter]')];
 let group='All';
 try{
  const saved=sessionStorage.getItem('nk-category');
  if((location.hash==='#projects'||performance.getEntriesByType('navigation')[0]?.type==='back_forward')&&filters.some(f=>f.dataset.filter===saved)) group=saved;
 }catch{}
 function render(){
  filters.forEach(btn=>btn.setAttribute('aria-pressed',String(group===btn.dataset.filter)));
  let visible=0;
  cards.forEach(card=>{
   card.hidden=group!=='All' && card.dataset.group!==group;
   if(!card.hidden)visible++;
  });
  byId('count').textContent=group==='All'?cards.length+' projects':visible+' of '+cards.length+' projects';
  try{sessionStorage.setItem('nk-category',group)}catch{}
  setCurrent();
 }
 filters.forEach(btn=>btn.onclick=()=>{group=btn.dataset.filter; render()});
 render();
 const copy=byId('copy'),statusText=byId('copy-status');
 let messageTimeout;
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(copy.dataset.email);statusText.textContent='Email copied'}
  catch{
   const range=document.createRange();range.selectNodeContents(copy.previousElementSibling);
   const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
   statusText.textContent='Email selected. Use Copy to save it.';
  }
  clearTimeout(messageTimeout);messageTimeout=setTimeout(()=>statusText.textContent='',3600);
 };
 const portrait=document.querySelector('.portrait');
 const canMove=matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
 function move(x,y){
  portrait.style.setProperty('--mx',x+'px');
  portrait.style.setProperty('--my',y+'px');
 }
 portrait.onpointermove=event=>{
  if(!canMove.matches)return;
  const r=portrait.getBoundingClientRect();
  move(21*((event.clientX-r.left)/r.width-.5),21*((event.clientY-r.top)/r.height-.5));
 };
 portrait.onpointerleave=()=>move(0,0);
}
