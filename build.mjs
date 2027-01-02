import {writeFileSync,mkdirSync} from 'node:fs'
import projects from './projects.mjs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
import {icons} from './icons.mjs'
const author='Nikhil Kumar',email='nikhilwaswani@gmail.com',phone='+92 325 1589278'
const github='https://github.com/Nikhil-Waswani', linkedin='https://www.linkedin.com/in/nikhil-waswani-5441263aa/'
const sections=[
 ['hero','Home','home'], ['about','About','person'], ['research','Research','book'],
 ['resume','Experience','file'], ['skills','Skills','cpu'], ['projects','Projects','grid'],
 ['awards','Awards','award'], ['contact','Contact','mail']
]
const groups=['All','AI & ML','Web','Mobile','Desktop']
const groupNames=['All Projects','AI & Machine Learning','Web Apps','Mobile Apps','Desktop']
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const icon=key=>`<svg class="icon i-${key}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`
const ext='target="_blank" rel="noopener noreferrer"'
const social=`<div class="socials">
 <a href="${linkedin}" ${ext} aria-label="LinkedIn" title="LinkedIn">${icon('linkedin')}</a>
 <a href="${github}" ${ext} aria-label="GitHub profile" title="GitHub">${icon('github')}</a>
 <a href="mailto:${email}" aria-label="Email Nikhil" title="Email">${icon('mail')}</a>
 <a href="tel:${phone.replaceAll(' ','')}" aria-label="Call Nikhil" title="Phone">${icon('phone')}</a>
</div>`
function layout(title,desc,content,detail=false){
 const path=detail?'../':'',home=detail?'../index.html':''
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(desc)}">
<meta name="author" content="${author}">
<meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(desc)}">
<link rel="icon" href="${path}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${path}assets/fonts/raleway.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${path}assets/fonts/roboto.woff2" as="font" type="font/woff2" crossorigin>
<script>try{const theme=localStorage.getItem('nk-theme');if(theme==='dark'||(!theme&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="stylesheet" href="${path}style.css">
<script src="${path}site.js" defer></script>
</head>
<body id="home" class="${detail?'project-page':'landing'}">
<a class="skip" href="#main">Skip to content</a>
<button id="mode" class="round" aria-label="Switch to dark theme" title="Switch to dark theme">${icon('moon')}${icon('sun')}</button>
<button class="round" id="menu" aria-controls="navigation" aria-expanded="false" aria-label="Open menu">${icon('menu')}${icon('close')}</button>
<div id="scrim" aria-hidden="true"></div>
<header class="rail">
 <nav aria-label="Main" id="navigation">
  ${sections.map(([id,label,symbol])=>`<a href="${home}#${id}" aria-label="${label}" ${id===(detail?'projects':'hero')?'aria-current="location"':''}>${icon(symbol)}<span>${label}</span></a>`).join('\n  ')}
 </nav>
</header>
<main id="main">${content}</main>
<footer><div class="wrap">
 <a class="signature" href="${home}#hero">${author}</a>
 <p>AI &amp; Flutter Developer</p>${social}
 <small>© ${new Date().getFullYear()} ${author}</small>
</div></footer>
<a class="round" id="top" aria-label="Back to top" href="#home">${icon('up')}</a>
</body>
</html>`
}
const tags=p=>`<ul class="tags">${p.tools.map(t=>`<li>${escape(t)}</li>`).join('')}</ul>`
const cover=(p,eager=false)=>`<div class="cover"><img alt="" src="${eager?'../':''}assets/projects/${p.id}.webp" width="508" height="336" ${eager?'fetchpriority="high"':'loading="lazy"'}></div>`
function demo(p,root='',style=''){
 if(p.interactive){
  const link=root?'#demo':'pages/'+p.page+'.html#demo'
  return `<a class="${style}" href="${link}" aria-label="${p.interactive} for ${p.title}">${icon('terminal')}${p.interactive}</a>`
 }
 const href=p.live||p.download
 if(!href)return ''
 const label=p.download?'Download APK':p.action||'Live demo'
 return `<a class="${style}" href="${href.startsWith('http')?'':root}${escape(href)}" ${p.download?'download':ext} aria-label="${label} for ${p.title}">${icon(p.download?'download':p.id==='bizstorm'?'game':'globe')}${label}</a>`
}
const repo=(p,style='')=>`<a class="${style}" href="${github}/${p.repo}" ${ext} aria-label="View ${p.title} on GitHub">${icon('github')}Source code</a>`
const card=p=>`<article class="card" data-group="${escape(p.group)}">
 ${cover(p)}
 <div class="card-copy"><h3><a href="pages/${p.page}.html">${escape(p.title)}</a></h3>
 <p>${escape(p.summary)}</p>${tags(p)}
 <div class="links"><a href="pages/${p.page}.html" aria-label="Details for ${p.title}">${icon('file')}Details</a>${demo(p)||repo(p)}</div>
 </div></article>`
const expertise=[
 ['brain','AI & Machine Learning',['Python','scikit-learn','Gemini','NLP','pandas','NumPy','TF-IDF'],'air'],
 ['mobile','Mobile Development',['Flutter','Dart','Firebase','Push notifications','Local storage'],'medilink'],
 ['layers','Backend & Automation',['Flask','Playwright','REST APIs','Node.js','Java sockets'],'attendance'],
 ['database','Databases',['Cloud Firestore','Firebase Realtime Database','MySQL','SQL'],'chat'],
 ['globe','Web Development',['JavaScript','HTML','CSS','Three.js','Git','GitHub'],'fwscript'],
 ['terminal','Computer Science',['Java','C++','OOP','Algorithms','Data structures','Networking'],'mirage']
]
const sectionTitle=(title,caption)=>`<div class="section-title" data-reveal><h2>${title}</h2>${caption?`<p>${caption}</p>`:''}</div>`
const projectLink=id=>{
 const project=projects.find(p=>p.id===id)
 return `<a class="textlink" href="pages/${project.page}.html">${escape(project.title)} ${icon('right')}</a>`
}
function interactive(p){
 if(p.id==='scamshield')return `<section class="tryout section" id="demo" aria-labelledby="demo-title">
  <div class="wrap try-layout">
   <div><h2 id="demo-title">Try a text scan</h2>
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
 return ''
}
const content=`
<section id="hero" class="hero" aria-labelledby="name">
 <img src="assets/lake.webp" class="landscape" alt="" width="1902" height="827" fetchpriority="high">
 <img src="assets/nikhil.webp" class="watermark" alt="" width="1254" height="1254" fetchpriority="high">
 <div class="hero-inner">
  <div class="badge">${icon('cap')} Computer Science Student <span>•</span> Sukkur IBA University</div>
  <h1 id="name">Nikhil Kumar</h1>
  <p class="role"><span class="sr-only">I’m an AI and Flutter developer.</span><span aria-hidden="true">I’m <span class="type-line"><span id="typed">a Flutter Developer</span><span class="cursor">|</span></span></span></p>
  <p class="intro">I build <strong>Flutter apps</strong> and <strong>Python tools</strong> for tasks like tracking attendance and spotting scams in English and Urdu. At Sukkur IBA University, I studied how <strong>autonomous vehicles</strong> navigate unmarked roads.</p>
  <div class="buttons">
   <a class="btn primary" href="#projects">${icon('grid')}Explore Projects</a>
   <a class="btn outline" href="#research">${icon('book')}View Research</a>
   <a class="btn outline" href="#contact">${icon('mail')}Contact Me</a>
  </div>
  ${social}
 </div>
</section>
<section id="about" class="section">
 <div class="wrap">
  ${sectionTitle('About Me','Computer science undergraduate, mobile developer and researcher based in Pakistan.')}
  <div class="bio" data-reveal style="--delay:100ms">
   <div class="bio-visual">
    <div class="profile"><img src="assets/nikhil.webp" width="1254" height="1254" alt="Nikhil Kumar looking at his laptop in a blue waistcoat"></div>
    <div class="stats">
     <a href="#projects"><strong>${projects.length}</strong>Projects</a>
     <a href="#projects"><strong>${projects.filter(p=>p.live||p.interactive).length}</strong>Live demos</a>
    </div>
   </div>
   <div class="bio-text">
    <h3>AI &amp; Flutter Developer</h3>
    <p class="highlight">I’m looking for a software engineering or mobile development internship.</p>
    <p>I started with a word game in C++ and a desktop chat app in Java. Today I use <strong>Flutter and Firebase</strong> to build apps where people can book appointments, message each other and listen to replies in Urdu.</p>
    <p>I also build Python backends. For my <a href="pages/Attendance.html">Attendance Checker</a>, I used Playwright to retrieve a student’s attendance table and Gemini to count the classes they attended and missed.</p>
    <dl class="facts">
     <div>${icon('right')}<dt>Degree</dt><dd>BS Computer Science</dd></div>
     <div>${icon('right')}<dt>Location</dt><dd>Sukkur, Pakistan</dd></div>
     <div>${icon('right')}<dt>University</dt><dd>Sukkur IBA University</dd></div>
     <div>${icon('right')}<dt>Email</dt><dd><a href="mailto:${email}">${email}</a></dd></div>
    </dl>
    <h4>Research interests</h4>
    ${tags({tools:['Sensor fusion','Machine learning','Natural language processing','Autonomous vehicles']})}
   </div>
  </div>
 </div>
</section>
<section id="research" class="section tint">
 <div class="wrap">
  ${sectionTitle('Academic Research','How can a self-driving vehicle find a safe path when its sensors disagree?')}
  <article class="study panel" data-reveal style="--delay:100ms">
   <div class="study-visual"><img src="assets/road-sensors.webp" alt="A vehicle sensing the rocky surface of an unmarked road" loading="lazy" width="750" height="500"></div>
   <div class="study-text">
    <p class="byline">${icon('book')}Co-author · 2024–2025</p>
    <h3>Sensor Fusion Techniques for Autonomous Vehicles in Unstructured Road Environments</h3>
    <p class="school">Sukkur IBA University</p>
    <dl>
     <div><dt>Conflicting sensor readings</dt><dd>I proposed DSE-TCV, which combines Dempster–Shafer Evidence Theory with Temporal Consensus Validation to check whether readings agree over time.</dd></div>
     <div><dt>Mapping changing terrain</dt><dd>I developed Adaptive Forgetting Factor SLAM (AFF-SLAM) to update a vehicle’s map as the ground changes shape.</dd></div>
     <div><dt>Emergency stops</dt><dd>I designed a module to identify safe places for a vehicle to stop in an emergency.</dd></div>
    </dl>
    <a class="textlink" href="mailto:${email}?subject=Sensor%20fusion%20research">${icon('mail')}Discuss this research</a>
   </div>
  </article>
 </div>
</section>
<section id="resume" class="section">
 <div class="wrap">
  ${sectionTitle('Experience &amp; Education','')}
  <div class="cv panel" data-reveal>
   <div><h3>Résumé</h3><p>Get a copy of my résumé with my education, projects and research.</p></div>
   <a class="btn primary" href="mailto:${email}?subject=Resume%20request">${icon('file')}Request Résumé</a>
  </div>
  <div class="timeline">
   <div data-reveal style="--delay:100ms">
    <h3>${icon('cap')} Education</h3>
    <article><h4>BS Computer Science</h4><span>Aug 2023 – Present</span><p><em>Sukkur IBA University, Pakistan</em></p><p>My studies cover object-oriented programming, databases, mobile development, computer networks and artificial intelligence.</p></article>
   </div>
   <div data-reveal style="--delay:200ms">
    <h3>${icon('brief')} Experience</h3>
    <article><h4>Freelance Flutter Developer</h4><p>I built <a href="pages/Medilinkpro.html">MediLink</a>, a healthcare app for sharing concerns with doctors, comparing responses and booking consultations.</p></article>
    <article><h4>Research Co-author</h4><span>2024 – 2025</span><p>At Sukkur IBA University, I worked on <a href="#research">sensor fusion</a> and mapping for autonomous vehicles.</p></article>
   </div>
  </div>
 </div>
</section>
<section id="skills" class="section tint">
 <div class="wrap">
  ${sectionTitle('Technical Skills','Explore the tools I use and the projects where I put them to work.')}
  <div class="skill-list">${expertise.map(([symbol,name,tools,id],i)=>`<article class="skill panel" data-reveal style="--delay:${(i+1)*100}ms"><h3>${icon(symbol)}${escape(name)}</h3>${tags({tools})}${projectLink(id)}</article>`).join('\n')}</div>
 </div>
</section>
<section id="projects" class="section">
 <span id="portfolio" class="alias"></span>
 <div class="wrap">
  ${sectionTitle('Portfolio Projects',`<span id="count" role="status" aria-atomic="true">${projects.length} projects across AI, web, mobile and desktop development.</span>`)}
  <div class="filters" role="group" aria-label="Filter projects" data-reveal style="--delay:100ms">${groups.map((g,i)=>`<button data-filter="${escape(g)}" aria-pressed="${i===0}" aria-controls="cards">${escape(groupNames[i])}</button>`).join('')}</div>
  <div class="grid" id="cards" data-reveal style="--delay:200ms">${projects.map(card).join('\n')}</div>
 </div>
</section>
<section id="awards" class="section tint">
 <div class="wrap">
  ${sectionTitle('Awards &amp; Training','')}
  <div class="achievements">
   <div data-reveal style="--delay:100ms">
    <h3>${icon('award')} Awards</h3>
    <article class="recognition panel">${icon('award')}<div><time>2024</time><h4>2nd Place, Speed Programming Competition</h4><p>Sukkur IBA University</p></div></article>
    <article class="recognition panel">${icon('laptop')}<div><time>2025</time><h4>Merit Award</h4><p>Prime Minister’s Laptop Scheme</p></div></article>
   </div>
   <div data-reveal style="--delay:200ms">
    <h3>${icon('book')} Training</h3>
    <article class="recognition panel">${icon('database')}<div><h4>Data Science</h4><p>DataCamp</p></div></article>
    <article class="recognition panel">${icon('terminal')}<div><h4>Cybersecurity and Capture the Flag Challenges</h4><p>TryHackMe</p></div></article>
   </div>
  </div>
 </div>
</section>
<section id="contact" class="section">
 <div class="wrap">
  ${sectionTitle('Get in Touch','I’m open to internships, freelance projects and research collaborations.')}
  <div class="contact">
   <div class="contacts">
    <div data-reveal style="--delay:100ms">${icon('pin')}<div><h3>Location</h3><p>Sukkur, Pakistan</p></div></div>
    <div data-reveal style="--delay:200ms">${icon('phone')}<div><h3>Phone</h3><a href="tel:${phone.replaceAll(' ','')}">${phone}</a></div></div>
    <div data-reveal style="--delay:300ms">${icon('mail')}<div><h3>Email</h3><a href="mailto:${email}">${email}</a> <button id="copy" data-email="${email}" aria-label="Copy email address" title="Copy email address">${icon('copy')}</button><span id="copy-status" role="status"></span></div></div>
    <div data-reveal style="--delay:400ms">${icon('globe')}<div><h3>Profiles</h3><a href="${linkedin}" ${ext}>LinkedIn</a> · <a href="${github}" ${ext}>GitHub</a></div></div>
   </div>
   <form id="contact-form" action="mailto:${email}" method="post" enctype="text/plain" data-reveal style="--delay:200ms">
    <div class="fields">
     <label>Your name<input name="name" required maxlength="80" autocomplete="name" placeholder="Full name"></label>
     <label>Your email<input name="email" type="email" required maxlength="150" autocomplete="email" placeholder="you@example.com"></label>
    </div>
    <label>Subject<input name="subject" required maxlength="120" placeholder="What would you like to discuss?"></label>
    <label>Message<textarea name="message" rows="5" maxlength="1200" required placeholder="Tell me about your project or opportunity"></textarea></label>
    <div class="form-end"><button class="btn primary" type="submit">${icon('send')}Open Email App</button><p id="draft-status" role="status">Review and send the draft in your email app.</p></div>
   </form>
  </div>
 </div>
</section>`
mkdirSync('pages',{recursive:true})
writeFileSync('index.html',layout('Nikhil Kumar | AI & Flutter Developer','Explore Nikhil Kumar’s Flutter apps, AI projects, Python tools and research on sensor fusion for autonomous vehicles.',content))
for(const [i,p] of projects.entries()){
 const next=projects[(i+1)%projects.length]
 const details=`<section class="detail" data-reveal="zoom"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="../index.html#projects">Projects</a><span>/</span>${escape(p.type)}</nav>
  <div class="summary"><div><h1>${escape(p.title)}</h1><p class="lede">${escape(p.intro)}</p>${tags(p)}
  <div class="buttons">${demo(p,'../','btn primary')}${repo(p,p.live||p.download||p.interactive?'btn outline':'btn primary')}</div>
  ${p.download?'<p class="note">Android · APK file · 19.5 MB</p>':''}</div>${cover(p,true)}</div></div></section>
${interactive(p)}
  <section class="tint process section"><div class="wrap">
  <h2>How it works</h2>
  <div class="steps" data-reveal>${p.features.map(([title,description])=>`<div><h3>${escape(title)}</h3><p>${escape(description)}</p></div>`).join('')}</div>
  </div></section>
  <div class="wrap pager"><a class="textlink" href="../index.html#projects">${icon('grid')}All projects</a>
  <a href="${next.page}.html">Next project <strong>${escape(next.title)}</strong></a></div>`
 writeFileSync('pages/'+p.page+'.html',layout(p.title+' | '+author,p.summary,details,true))
}
