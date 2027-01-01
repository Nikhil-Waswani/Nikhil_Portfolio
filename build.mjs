import {writeFileSync,mkdirSync} from 'node:fs'
import projects from './projects.mjs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
import {icons} from './icons.mjs'
const author='Nikhil Kumar',email='nikhilwaswani@gmail.com',phone='+92 325 1589278'
const github='https://github.com/Nikhil-Waswani', linkedin='https://www.linkedin.com/in/nikhil-waswani-5441263aa/'
const sections=['Home','Projects','Research','Skills','Contact']
const groups=['All','Web','AI & ML','Mobile','Desktop']
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const icon=key=>`<svg class="icon i-${key}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`
const ext='target="_blank" rel="noopener noreferrer"'
function layout(title,desc,content,detail=false){
 const path=detail?'../':'',home=detail?'../index.html':''
 const brand=`<a class="brand" href="${home}#home" aria-label="Nikhil Kumar, home">${icon('code')}<span>Nikhil<span class="accent">.</span></span></a>`
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(desc)}">
<meta name="author" content="${author}">
<meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(desc)}">
<link rel="icon" href="${path}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${path}assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
<script>try{if(localStorage.getItem('nk-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="stylesheet" href="${path}style.css">
<script src="${path}site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
 <div class="wrap bar">
  ${brand}
  <nav aria-label="Main" id="navigation">
   ${sections.map((s,i)=>`<a href="${home}#${s.toLowerCase()}" ${i===(detail?1:0)?'aria-current="location"':''}>${s}</a>`).join('')}
  </nav>
  <div class="actions"><button id="mode" class="icon-btn" aria-label="Toggle dark mode" title="Toggle dark mode">${icon('moon')}${icon('sun')}</button>
   <a class="btn github" aria-label="GitHub profile" href="${github}" ${ext}>${icon('github')}GitHub</a>
   <button class="icon-btn" id="menu" aria-controls="navigation" aria-expanded="false" aria-label="Open menu">${icon('menu')}${icon('close')}</button>
  </div>
 </div>
</header>
<main id="main">${content}</main>
<footer><div class="wrap end">${brand}<span>© ${new Date().getFullYear()} ${author}</span>
<div class="socials"><a href="${github}" ${ext} aria-label="GitHub">${icon('github')}</a><a href="${linkedin}" ${ext} aria-label="LinkedIn">${icon('linkedin')}</a><a href="mailto:${email}" aria-label="Email Nikhil">${icon('mail')}</a></div></div></footer>
</body>
</html>`
}
const tags=p=>`<ul class="tags">${p.tools.map(t=>`<li>${escape(t)}</li>`).join('')}</ul>`
const cover=(p,eager=false)=>`<div class="cover"><img alt="" src="${eager?'../':''}assets/projects/${p.id}.webp" width="508" height="336" ${eager?'fetchpriority="high"':'loading="lazy"'}></div>`
function demo(p,root='',style=''){
 if(p.interactive){
  const link=root?'#demo':'pages/'+p.page+'.html#demo'
  return `<a class="${style}" href="${link}" aria-label="${p.interactive} for ${p.title}">${icon(p.id==='leads'?'layers':'terminal')}${p.interactive}</a>`
 }
 const href=p.live||p.download
 if(!href)return ''
 const label=p.download?'Download APK':p.action||'Live demo'
 return `<a class="${style}" href="${href.startsWith('http')?'':root}${escape(href)}" ${p.download?'download':ext} aria-label="${label} for ${p.title}">${icon(p.download?'download':p.id==='bizstorm'?'game':'globe')}${label}</a>`
}
const repo=(p,style='')=>p.id==='leads'?'':`<a class="${style}" href="${github}/${p.repo}" ${ext} aria-label="View ${p.title} on GitHub">${icon('github')}Source code</a>`
const card=p=>`<article class="card" data-group="${escape(p.group)}">
 ${cover(p)}
 <div class="card-copy"><h3><a href="pages/${p.page}.html">${escape(p.title)}</a></h3>
 <p>${escape(p.summary)}</p>${tags(p)}
 <div class="links"><a href="pages/${p.page}.html" aria-label="Details for ${p.title}">${icon('file')}Details</a>${demo(p)||repo(p)}</div>
 </div></article>`
const expertise=[
 ['mobile','Mobile apps','Flutter, Dart, Firebase, Firestore and push notifications.','MediLink','Medilinkpro'],
 ['layers','Web & automation','JavaScript, Node.js, Flask, Playwright and REST APIs.','Attendance Checker','Attendance'],
 ['brain','AI & machine learning','Python, scikit-learn, pandas, NLP, Gemini and Streamlit.','AQI Forecaster','AQIPredictor'],
 ['terminal','Computer science','Java, C++, SQL, data structures, algorithms and networking.','Data Structures Lab','DataStructures']
]
function interactive(p){
 if(p.id==='scamshield')return `<section class="tryout" id="demo" aria-labelledby="demo-title">
  <div class="wrap try-layout">
   <div><h2 id="demo-title">Try a text scan<span class="accent">.</span></h2>
    <p>Choose a sample or enter a short message. The scan runs in your browser. Leave out personal details.</p>
    <p class="note">This prototype can miss scams or flag ordinary messages. It cannot confirm who sent a message.</p>
   </div>
   <form id="scanner" autocomplete="off">
    <div class="examples" role="group" aria-label="Sample messages">
     <button type="button" data-sample="en">Scholarship</button>
     <button type="button" data-sample="ur">Urdu</button>
     <button type="button" data-sample="roman">Roman Urdu</button>
     <button type="button" data-sample="ordinary">Reminder</button>
    </div>
    <label for="message">Message</label>
    <textarea id="message" rows="3" maxlength="2500" spellcheck="false" dir="auto" required>Congratulations! You won a scholarship. Pay the registration fee of Rs 500 immediately to claim your prize.</textarea>
    <button class="btn primary" type="submit" disabled>${icon('terminal')}Scan message</button>
    <div id="scan-result" role="status" aria-live="polite" aria-atomic="true"></div>
    <noscript>Enable JavaScript to scan a message.</noscript>
   </form>
  </div>
  <script defer src="../demos/scamshield/scan.js"></script>
 </section>`
 if(p.id==='leads')return `<section class="tryout" id="demo" aria-labelledby="demo-title">
  <div class="wrap try-layout">
   <div><h2 id="demo-title">Sample leads<span class="accent">.</span></h2>
    <p>Expand a company to see an opportunity and its follow-up status. These records are fictional.</p>
   </div>
   <div class="sample-list">
    ${[['Riverbend Books','New','An online catalogue for a bookstore that takes orders by phone.','Review the current ordering process.'],['Oakline Studio','Contacted','A booking form that shows open time slots for portrait sessions.','Wait for the studio to confirm which calendars it uses.'],['Orchard Parcel','Closed','A mobile view of daily delivery routes.','The company opted out of follow-ups.']].map(([name,status,idea,next],i)=>`<details ${i===0?'open':''}><summary>${name} <span>${status}</span></summary><p>${idea}</p><p>${next}</p></details>`).join('')}
   </div>
  </div>
 </section>`
 return ''
}
const content=`
<section id="home" class="hero">
 <div class="wrap intro">
  <div class="intro-copy">
   <p class="available"><i></i>Open to opportunities</p>
   <h1>Hi, I’m <span class="accent">Nikhil.</span></h1>
   <p class="role">AI &amp; Flutter Developer</p>
   <p class="lede">I build Flutter apps and Python tools. At Sukkur IBA University, I studied <a href="#research" class="research-link">sensor fusion for autonomous vehicles</a>.</p>
   <div class="buttons"><a class="btn primary" href="#projects">${icon('grid')}View projects</a><a class="btn outline" href="#contact">${icon('mail')}Get in touch</a></div>
  </div>
  <div class="portrait">
   <div class="aura"></div>
   <div class="ring"><i></i><i></i></div>
   <div class="shade"></div>
   <img class="avatar" src="assets/nikhil.webp" alt="Nikhil Kumar in a blue waistcoat, looking down at his laptop as he types" fetchpriority="high">
   ${['flutter','python','firebase'].map(key=>`<div class="tech ${key}"><img alt="${key[0].toUpperCase()+key.slice(1)}" src="assets/tech/${key}.svg"></div>`).join('')}
  </div>
 </div>
</section>
<section id="projects" class="tint">
 <div class="wrap">
  <div class="heading"><div class="project-heading"><h2>My projects<span class="accent">.</span></h2><span id="count" role="status" aria-atomic="true">${projects.length} projects</span></div>
   <div class="filters" role="group" aria-label="Filter projects">${groups.map((g,i)=>`<button data-filter="${escape(g)}" aria-pressed="${i===0}">${escape(g)}</button>`).join('')}</div>
  </div>
  <div class="grid" id="cards">${projects.map(card).join('\n')}</div>
 </div>
</section>
<section id="research" aria-labelledby="research-heading">
 <div class="wrap">
  <div class="heading"><h2 id="research-heading">Research<span class="accent">.</span></h2></div>
  <article class="study">
   <div class="study-visual">
    <img src="assets/road-sensors.webp" alt="Illustration of a vehicle sensing the rocky surface of an unmarked road" loading="lazy" width="750" height="500">
    <div class="byline"><strong>Sukkur IBA University</strong><span>Co-author · 2024–2025</span></div>
   </div>
   <div class="study-text">
    <h3>Sensor Fusion Techniques for Autonomous Vehicles in Unstructured Road Environments</h3>
    <p>How can a self-driving vehicle decide where to go when the ground changes shape and its sensors disagree?</p>
    <dl>
     <div><dt>Conflicting sensor readings</dt><dd>I proposed DSE-TCV, which combines Dempster–Shafer Evidence Theory with Temporal Consensus Validation to check whether readings agree over time.</dd></div>
     <div><dt>Mapping changing terrain</dt><dd>I developed Adaptive Forgetting Factor SLAM (AFF-SLAM) to update a vehicle’s map as the terrain changes.</dd></div>
     <div><dt>Emergency stops</dt><dd>I designed a module to identify safe places for the vehicle to stop in an emergency.</dd></div>
    </dl>
    <a class="textlink" href="mailto:${email}?subject=Sensor%20fusion%20research">${icon('mail')}Discuss this research</a>
   </div>
  </article>
 </div>
</section>
<section id="skills" class="tint">
 <div class="wrap">
 <div class="heading"><h2>Skills<span class="accent">.</span></h2></div>
 <div class="expertise">
  <div class="about"><h3>Computer science at Sukkur IBA University</h3>
  <p>I’m Nikhil Kumar, a computer science undergraduate in Pakistan. I started with projects like a socket-based chat app and a word game. Now I use Flutter and Python to build tools for students, patients and developers.</p>
  <p>I placed second in the university’s 2024 speed programming competition.</p>
  <a class="textlink" href="${linkedin}" ${ext}>${icon('linkedin')}LinkedIn profile</a></div>
  <div class="skill-list">${expertise.map(([symbol,name,tools,title,page])=>`<div class="skill"><span>${icon(symbol)}</span><div><h3>${escape(name)}</h3><p>${escape(tools)}</p><a href="pages/${page}.html">${title}</a></div></div>`).join('')}</div>
 </div>
 </div>
</section>
<section id="contact"><div class="wrap contact">
 <div><h2>Get in touch<span class="accent">.</span></h2><p>I’m open to software engineering internships, freelance projects and remote collaboration.</p></div>
 <div class="contact-info">
 <div><a href="mailto:${email}">${icon('mail')}${email}</a><button id="copy" class="icon-btn" data-email="${email}" aria-label="Copy email address" title="Copy email">${icon('copy')}</button></div>
 <div><a href="tel:${phone.replaceAll(' ','')}">${icon('phone')}${phone}</a></div>
 <div><a href="${linkedin}" ${ext}>${icon('linkedin')}LinkedIn</a></div>
 <span id="copy-status" role="status"></span></div>
</div></section>`
mkdirSync('pages',{recursive:true})
writeFileSync('index.html',layout('Nikhil Kumar | AI & Flutter Developer','Explore Nikhil Kumar’s Flutter apps, AI projects, Python tools and research on sensor fusion for autonomous vehicles.',content))
for(const [i,p] of projects.entries()){
 const next=projects[(i+1)%projects.length]
 const details=`<section class="detail"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="../index.html#projects">Projects</a><span>/</span>${escape(p.type)}</nav>
  <div class="summary"><div><h1>${escape(p.title)}<span class="accent">.</span></h1><p class="lede">${escape(p.intro)}</p>${tags(p)}
  <div class="buttons">${demo(p,'../','btn primary')}${repo(p,p.live||p.download||p.interactive?'btn outline':'btn primary')}</div>
  ${p.download?'<p class="note">Android · APK file · 19.5 MB</p>':''}</div>${cover(p,true)}</div></div></section>
${interactive(p)}
  <section class="tint process"><div class="wrap">
  <h2>How it works<span class="accent">.</span></h2>
  <div class="steps">${p.features.map(([title,description])=>`<div><h3>${escape(title)}</h3><p>${escape(description)}</p></div>`).join('')}</div>
  </div></section>
  <div class="wrap pager"><a class="textlink" href="../index.html#projects">${icon('grid')}All projects</a>
  <a href="${next.page}.html">Next project <strong>${escape(next.title)}</strong></a></div>`
 writeFileSync('pages/'+p.page+'.html',layout(p.title+' | '+author,p.summary,details,true))
}
