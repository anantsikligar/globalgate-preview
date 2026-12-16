const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
one('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',one('nav').classList.toggle('open'))
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches&&window.gsap
if(motion){
 if(window.Lenis&&matchMedia('(pointer:fine)').matches){const lenis=new Lenis({lerp:.16,anchors:true});gsap.ticker.add(t=>lenis.raf(t*1000))}
 if(one('.lead'))gsap.from('.lead>*',{y:19,opacity:.87,duration:.65,stagger:.09,ease:'power3.out'})
 const watcher=new IntersectionObserver(entries=>{let i=0;for(const e of entries)if(e.isIntersecting){watcher.unobserve(e.target);gsap.from(e.target,{y:24,opacity:.83,delay:i++*.065,duration:.6,clearProps:'transform,opacity',ease:'power3.out'})}})
 all('.card,section h2,.feature img').forEach(e=>watcher.observe(e))
}
let index=0
all('.controls button').forEach((btn,i)=>btn.onclick=()=>{
 index=(index+(i?1:2))%3
 const img=one('.scene');img.src=['campus','11','12'][index]+'.webp';img.alt=['Campus courtyard with international flags','Students studying together outdoors','Graduates raising their caps'][index]
 one('.controls span').textContent='0'+(index+1)+' / 03'
 if(motion)gsap.fromTo(img,{opacity:.35,scale:1.05},{opacity:1,scale:1,duration:.8,overwrite:true})
})
const f=one('.inquiry form')
if(f){
 f.querySelector("button").disabled=false
 let age=f.elements.age,parent=f.querySelector('fieldset')
 age.onchange=()=>{parent.disabled=parent.hidden=age.value!=='Under 18'};age.onchange()
 f.onsubmit=e=>{e.preventDefault();if([...f.querySelectorAll('input:enabled')].some(x=>!x.value.trim())){f.querySelector('[role=status]').textContent='Please complete all fields.';return}f.reset();sessionStorage.setItem('demo','1');location.href='thank-you.html'}
}
if(one('.filters')){
 const [q,c]=all('.filters input,.filters select');q.value=new URLSearchParams(location.search).get('q')||''
 const update=()=>{let n=0;all('article').forEach(el=>{el.hidden=!!((c.value&&c.value!==el.dataset.city)||!(el.textContent+' '+el.dataset.subject).toLowerCase().includes(q.value.trim().toLowerCase()));if(!el.hidden)n++});one('#count').textContent=n?'':'No matches. Try a different city or subject.'}
 one('.filters button').onclick=()=>{q.value=c.value='';update()};one('.filters').oninput=update;update()
}
if(one('.finder')&&innerWidth<620)one('.finder input').placeholder='University or city'

;
const menuMore=one('.more')
document.addEventListener('click',e=>{if(innerWidth>1080&&!menuMore.contains(e.target))menuMore.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuMore.open=false})
const publicPage=location.origin+location.pathname
all('[data-share]').forEach(a=>{a.href=a.dataset.share+encodeURIComponent(publicPage);a.target='_blank';a.rel='noopener'})
one('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(publicPage);b.textContent='Copied!'}catch{prompt('Copy link',publicPage)}}
let preference
try{preference=localStorage.getItem('gg-calendar')}catch{}
function calendar(){
 if(!one('#calendar'))return
 one('#calendar').innerHTML=preference==='yes'?'<iframe data-lenis-prevent title="Book a 30-minute meeting with Kautuk" src="https://calendly.com/global-gate-info/30min?embed_domain='+location.hostname+'&amp;embed_type=Inline&amp;primary_color=6C3FFF"></iframe>':'<div class="permission"><h3>30 minutes with Kautuk</h3><p>Load the Calendly calendar to see available dates and times. Calendly may use cookies.</p><button class="btn dark" data-choice="yes">Show available times ↗</button></div>'
}
one('#privacyChoice').onclick=()=>one('#choices').showModal()
document.addEventListener('click',e=>{let v=e.target.dataset.choice;if(!v)return;preference=v;try{localStorage.setItem('gg-calendar',v)}catch{};one('#choices').close();calendar()})
if(one('#appointment')){
 const switchTab=()=>{let ask=location.hash==='#enquiry';one('#booking').hidden=ask;one('#enquiry').hidden=!ask;one('#booktab').classList.toggle('selected',!ask);one('#asktab').classList.toggle('selected',ask);if(!ask&&!one('#calendar').children.length)calendar()}
 addEventListener('hashchange',switchTab);switchTab()
 one('#asktab').onclick=e=>{e.preventDefault();history.pushState(null,'','#enquiry');switchTab()}
 one('#booktab').onclick=e=>{e.preventDefault();history.pushState(null,'','#appointment');switchTab()}
}
if(one('.filters')){
 const query=one('.filters input'),selects=all('.filters select'),fields=one('.degree')?['field','level','uni']:['city','region','subject']
 function apply(){let n=0
 all('article').forEach(el=>{let hit=selects.every((s,i)=>!s.value||(el.dataset[fields[i]]||'').split(' · ').includes(s.value))&&(el.innerText+' '+el.textContent+' '+(el.dataset.subject||'')).toLowerCase().includes(query.value.toLowerCase().trim());el.hidden=!hit;if(hit)n++})
 one('#count').textContent=n?'Showing '+n+' of '+all('article').length+' results':'No matches. Try clearing your filters.'
 if(one('.pending'))one('.pending').hidden=!one('.pending article:not([hidden])')}
 one('.filters').oninput=apply;one('.filters').onchange=apply;one('.filters button').onclick=()=>{query.value='';selects.forEach(s=>s.value='');apply()};apply()
}
if(f){let selectedCourse=new URLSearchParams(location.search).get('course');if(selectedCourse)f.elements.course.value=selectedCourse.slice(0,120)}

if(innerWidth<=1080)menuMore.open=true
const smallMenu=matchMedia('(max-width:1080px)')
smallMenu.addEventListener('change',e=>{menuMore.open=e.matches})
one('#menu').addEventListener('click',()=>{if(smallMenu.matches)menuMore.open=true})
if(one('.inquiry')){
 const external=document.createElement('a')
 external.href='https://global-gate.in/contact'
 external.target='_blank'
 external.rel='noopener'
 external.textContent='Send a live enquiry on global-gate.in ↗'
 one('.inquiry>div').append(external)
}
if(one('#booking')&&window.IntersectionObserver)new IntersectionObserver(entries=>{one('.wa').hidden=entries[0].isIntersecting}).observe(one('#calendar'))

;
const bar=document.querySelector('.sharing'),shareBtn=document.querySelector('.share-float')
shareBtn.setAttribute('aria-expanded','false')
function pop(v){bar.classList.toggle('popped',v);shareBtn.setAttribute('aria-expanded',String(v))}
shareBtn.onclick=()=>pop(!bar.classList.contains('popped'))
document.addEventListener('click',e=>{if(!bar.contains(e.target)&&!shareBtn.contains(e.target))pop(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){pop(false);if(one('nav.open'))one('#menu').click()}})
if(one('.progress')){
let boxes=all('.story input[type=checkbox]')
function render(){let n=boxes.filter(e=>e.checked).length;one('progress').max=boxes.length;one('progress').value=n;one('output').textContent=n+' of '+boxes.length+' ready'}
boxes.forEach(b=>b.onchange=render);render()}
if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
all('.numbers strong').forEach(el=>{let end=el.textContent,n=parseInt(end);if(n>0){let state={n:0};gsap.to(state,{n,duration:1.15,ease:'power2.out',onUpdate:()=>el.textContent=end.replace(/[0-9]+/,Math.round(state.n)),onComplete:()=>el.textContent=end})}})
gsap.from('.banner h1',{y:12,duration:.55,opacity:.8})
}
if(innerWidth<=1080)menuMore.open=true
one('#menu').addEventListener('click',()=>{if(innerWidth<=1080)menuMore.open=true})
all('.slideNav button').forEach((b,i)=>b.onclick=()=>{const rail=one('.featured .grid'),distance=rail.children[1].offsetLeft-rail.children[0].offsetLeft;rail.scrollBy({left:(i?1:-1)*distance,behavior:motion?'smooth':'instant'})})
const masthead=one('header')
const syncHeader=()=>masthead.classList.toggle('scrolled',scrollY>28)
addEventListener('scroll',syncHeader,{passive:true})
syncHeader()
