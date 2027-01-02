'use strict';
(() => {
 const byId = id => document.getElementById(id);
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const root = document.documentElement;
 const mode = byId('mode'), nav = byId('navigation'), menu = byId('menu');
 const home = byId('hero');
 const narrow = matchMedia('(max-width: 1199px), (max-height: 559px)');
 function setTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  mode.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
  mode.setAttribute('aria-label', mode.title);
 }
 setTheme(root.dataset.theme === 'dark');
 mode.addEventListener('click', () => {
  setTheme(root.dataset.theme !== 'dark');
  try { localStorage.setItem('nk-theme', root.dataset.theme); } catch {}
 });
 addEventListener('pageshow', () => {
  try {
   const pref = localStorage.getItem('nk-theme');
   if(pref) setTheme(pref === 'dark');
  } catch {}
 });

 function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', open);
 }
 const isOpen = () => menu.getAttribute('aria-expanded') === 'true';
 menu.onclick = () => setMenu(!isOpen());
 narrow.addEventListener('change', () => setMenu(false));
 nav.addEventListener('click', e => {
  if(e.target.closest('a') && isOpen()) setMenu(false);
 });
 byId('scrim').onclick = () => setMenu(false);
 document.addEventListener('keydown', e => {
  if(!isOpen()) return;
  if(e.key === 'Escape') { setMenu(false); menu.focus(); }
  if(e.key === 'Tab') {
   const first = menu, last = nav.lastElementChild;
   if(e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
   if(!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
 });
 const top = byId('top');
 const links = [...nav.querySelectorAll('a')];
 const targets = home ? links.map(link=>byId(link.hash.slice(1))) : [];
 function markSection() {
  top.classList.toggle('shown', scrollY > 100);
  if(!home) return;
  const nearBottom = root.scrollHeight - scrollY - innerHeight <= 3;
  const edge = Math.min(innerHeight * .35, 200);
  const active = nearBottom ? targets.at(-1) : targets.filter(s=>s.getBoundingClientRect().top <= edge).at(-1) || home;
  links.forEach(link => {
   if(link.hash === '#' + active.id) link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current');
  });
 }
 let frame = 0;
 function refresh() {
  if(!frame) frame = requestAnimationFrame(() => { frame = 0; markSection(); });
 }
 addEventListener('scroll', refresh, {passive:true});
 addEventListener('resize', refresh);
 addEventListener('pageshow', refresh);
 addEventListener('hashchange', refresh);
 markSection();

 if('IntersectionObserver' in window && !reduced.matches) {
  const reveal = node => {
   node.classList.remove('pending');
   node.classList.add('revealed');
   observer.unobserve(node);
  };
  const observer = new IntersectionObserver(entries => {
   for(const entry of entries) if(entry.isIntersecting) reveal(entry.target);
  }, {rootMargin:'0px 0px -7% 0px'});
  document.querySelectorAll('[data-reveal]').forEach(node => {
   node.classList.add('pending');
   observer.observe(node);
  });
  document.addEventListener('focusin', e => {
   const node = e.target.closest('.pending');
   if(node) reveal(node);
  });
  reduced.addEventListener('change', e => {
   if(e.matches) document.querySelectorAll('.pending').forEach(reveal);
  });
 }
 if(!home) return;

 const typed = byId('typed'), cursor = document.querySelector('.cursor');
 const roles = ['a Flutter Developer','an AI Developer','a Python Developer','a CS Student'];
 let role = 0, length = 0, removing = false, timer;
 function tick() {
  const word = roles[role];
  length += removing ? -1 : 1;
  typed.textContent = word.slice(0, length);
  cursor.classList.toggle('writing', length !== word.length);
  let delay = removing ? 50 : 100;
  if(length === word.length) { removing = true; delay = 2000; }
  if(!length) { role = (role + 1) % roles.length; removing = false; delay = 100; }
  timer = setTimeout(tick, delay);
 }
 function animateRole() {
  clearTimeout(timer);
  if(reduced.matches) {
   typed.textContent = 'an AI & Flutter Developer';
   role = length = 0;
   removing = false;
  } else if(!document.hidden && home.getBoundingClientRect().bottom > 0) tick();
 }
 reduced.addEventListener('change', animateRole);
 document.addEventListener('visibilitychange', animateRole);
 if('IntersectionObserver' in window) {
  new IntersectionObserver(animateRole, {threshold:0}).observe(home);
 } else animateRole();

 const grid = byId('cards');
 const cards = [...grid.children];
 const filters = [...document.querySelectorAll('[data-filter]')];
 let group;
 function filter(selected, animate) {
  if(selected === group) return;
  group = selected;
  const motion = animate && !reduced.matches && typeof grid.animate === 'function';
  const before = new Map();
  if(motion) {
   for(const card of cards) if(!card.hidden) before.set(card,card.getBoundingClientRect());
   grid.getAnimations({subtree:true}).filter(a=>a.id === 'arrange').forEach(a=>a.cancel());
  }
  filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter === group)));
  cards.forEach(card=>card.hidden = group !== 'All' && card.dataset.group !== group);
  const visible = cards.filter(card=>!card.hidden);
  byId('count').textContent = group === 'All' ? cards.length+' projects across AI, web, mobile and desktop development.' : visible.length+' of '+cards.length+' projects';
  if(motion) {
   const after = visible.map(c=>c.getBoundingClientRect());
   visible.forEach((card,i)=>{
    const prev = before.get(card), next = after[i];
    const start = prev ?
     {transform:'translate('+(prev.left-next.left)+'px,'+(prev.top-next.top)+'px)'} :
     {opacity:0,transform:'scale(.86)'};
    card.animate([start,{transform:'none',opacity:1}],{
     id:'arrange',duration:420,easing:'cubic-bezier(.25,.65,.3,1)',fill:'backwards',delay:prev?0:Math.min(i*24,170)
    });
   });
  }
  try { sessionStorage.setItem('nk-category',group); } catch {}
  refresh();
 }
 let initial = 'All';
 try {
  const saved = sessionStorage.getItem('nk-category');
  if((['#projects','#portfolio'].includes(location.hash) || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') &&
    filters.some(btn=>btn.dataset.filter === saved)) initial = saved;
 } catch {}
 filter(initial,false);
 filters.forEach(btn=>btn.addEventListener('click',()=>filter(btn.dataset.filter,true)));

 const copy = byId('copy'), status = byId('copy-status');
 let messageTimeout;
 copy.onclick = async () => {
  try { await navigator.clipboard.writeText(copy.dataset.email); status.textContent = 'Email copied'; }
  catch {
   const range = document.createRange(), selection = getSelection();
   range.selectNodeContents(copy.previousElementSibling);
   selection.removeAllRanges();
   selection.addRange(range);
   status.textContent = 'Email selected. Use Copy to save it.';
  }
  clearTimeout(messageTimeout);
  messageTimeout = setTimeout(()=>status.textContent='',3600);
 };
 const form = byId('contact-form');
 form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const body = data.get('message').trim() + '\n\n' + data.get('name').trim() + '\n' + data.get('email');
  byId('draft-status').textContent = 'If your email app doesn’t open, copy my email address and send your message directly.';
  location.href = form.action + '?subject=' + encodeURIComponent(data.get('subject').trim()) + '&body=' + encodeURIComponent(body);
 });
})();
