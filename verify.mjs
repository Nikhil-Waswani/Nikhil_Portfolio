import {readFileSync,existsSync,statSync,readdirSync} from 'node:fs'
import {dirname,join,normalize} from 'node:path'
import assert from 'node:assert/strict'
import projects from './projects.mjs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
// Review the actual app or game before adding a source. Exclude coursework,
// contact lists, the portfolio itself, and empty or duplicate repositories.
const reviewedSources = new Set([
 'ScamShield-AI', 'Vision-Forge-Code', 'fwscript-compiler', 'Medilink',
 '3days_Weather_pridictor', 'hynik-secure-share', 'Attendance_check_backend',
 'Communicator', 'Fake-News-Detection-System', 'Note-Pad',
 'Projects/tree/main/Miracale%20mirage/Magic%20Miracales/src',
 'Projects/blob/main/Wording%20Project/Wording%20game.cpp'
])
for(const project of projects) assert(reviewedSources.has(project.repo), 'Unreviewed project source: '+project.repo)
const pages=['index.html', ...projects.map(p=>'pages/'+p.page+'.html')]
const read=file=>readFileSync(file,'utf8')
assert.equal(new Set(pages).size,pages.length)
assert.deepEqual(readdirSync('pages').filter(f=>f.endsWith('.html')).sort(),projects.map(p=>p.page+'.html').sort(),'Unexpected project pages')
assert.deepEqual(readdirSync('assets/projects').filter(f=>f.endsWith('.webp')).sort(),projects.map(p=>p.id+'.webp').sort(),'Unexpected cover images')
let count=0
for(const file of pages){
 const page=read(file)
 assert.equal(page.match(/<h1\b/g)?.length,1,file)
 assert(!page.includes('undefined'),file)
 assert(!page.includes('href="#"'),file)
 const ids=[...page.matchAll(/\bid="(.*?)"/g)].map(m=>m[1])
 assert.equal(ids.length,new Set(ids).size,file)
 for(const [,link] of page.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(/^(https:|mailto:|tel:)/.test(link))continue
  const [path,anchor]=link.split('#')
  const target=path?normalize(join(dirname(file),path)):file
  assert(existsSync(target)&&statSync(target).size>0,file+' > '+target)
  if(anchor)assert(read(target).includes('id="'+anchor+'"'),target+' #'+anchor)
  count++
 }
}
for(const p of projects){
 const html=read('pages/'+p.page+'.html')
 assert(html.includes('https://github.com/Nikhil-Waswani/'+p.repo))
 if(p.interactive)assert(html.includes('id="demo"'))
 assert(html.includes('href="../index.html#research"'))
 if(p.live)assert(html.includes(p.live))
}
for(const [,ref] of read('style.css').matchAll(/url\(['"]?([^)'" ]+)/g))assert(existsSync(ref),ref)
const home=read('index.html')
for(const part of ['id="research"','DSE-TCV','AFF-SLAM','Co-author · 2024–2025','Sukkur IBA University','Emergency stops'])assert(home.includes(part))
assert(!/show3d|<dialog|<canvas|model\.js|createViewer|showModal/.test(home+read('site.js')+read('style.css')))
assert(!existsSync('model.js'))
assert(!read('site.js').includes('i>=6'))
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length)
assert.equal(new Set(projects.map(p=>p.repo)).size,projects.length)
assert(!/\bfetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|\.innerHTML/.test(read('demos/scamshield/scan.js')))
assert.equal(statSync('app-release.apk').size,20498715)
assert.equal(read('index.html').match(/<article class="card"/g)?.length,projects.length)
console.log(pages.length+' pages, '+count+' local references, '+projects.length+' project cards, '+projects.filter(p=>p.live||p.interactive).length+' demos and examples verified.')
