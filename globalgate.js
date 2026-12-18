const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
one('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',one('nav').classList.toggle('open'))
;(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const hero=one('.hero'),ease='cubic-bezier(.22,.75,.25,1)'
 function appear(el,delay=0){
  if(!el||reduced.matches)return
  if(el.getAnimations().some(a=>a.id==='ggReveal'))return
  el.animate([{opacity:.6,translate:'0 7px'},{opacity:1,translate:'0 0'}],{id:'ggReveal',duration:290,delay,easing:ease,fill:'backwards'})
 }
 if(hero&&one('.scene')){
  const controls=one('.controls'),counter=one('.controls span'),buttons=all('.controls button')
  const slides=[one('.scene'),...['11','12'].map((src,i)=>{
   const picture=new Image()
   picture.className='scene';picture.alt=['Students studying together outdoors','Graduates raising their caps'][i]
   picture.setAttribute('aria-hidden','true');picture.style.opacity=0;picture.decoding='async';picture.fetchPriority='low'
   hero.insertBefore(picture,one('.lead'));picture.src=src+'.webp'
   return picture
  })]
  let transition,index=0,requested=0,token=0,paused=reduced.matches,visible=false,timer,start
  const play=document.createElement('button')
  play.type='button';play.className='playHero';buttons[0].before(play)
  function schedule(){
   clearTimeout(timer)
   play.hidden=reduced.matches
   play.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
   play.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="currentColor"><path d="'+(paused?'M5 3L17 10 5 17Z':'M5 4h3v12H5zM12 4h3v12h-3z')+'"/></svg>'
   if(!paused&&!reduced.matches&&visible&&!document.hidden)timer=setTimeout(()=>move(1,false),7000)
  }
  async function move(direction,manual=true){
   if(manual)paused=true
   clearTimeout(timer)
   const n=requested=(requested+direction+slides.length)%slides.length,picture=slides[n],ticket=++token
   try{await picture.decode()}catch{}
   if(ticket!==token)return
   if(!picture.naturalWidth){requested=index;schedule();return}
   if(transition?.playState==='running'&&!reduced.matches){
    transition.playbackRate=3
    await transition.finished.catch(()=>{})
    if(ticket!==token)return
   }
   const old=slides[index]
   slides.forEach(s=>{s.getAnimations().forEach(a=>a.cancel());s.style.opacity=s===picture?'1':'0';s.setAttribute('aria-hidden',String(s!==picture))})
   hero.insertBefore(picture,one('.lead'))
   index=n;counter.textContent='0'+(index+1)+' / 03'
   if(!reduced.matches&&old!==picture){
    old.animate([{opacity:1},{opacity:1}],{duration:680})
    transition=picture.animate([{opacity:0,transform:'translateX('+direction*2+'%) scale(1.06)'},{opacity:1,transform:'translateX(0) scale(1)'}],{duration:680,easing:ease})
    appear(counter)
   }
   schedule()
  }
  buttons.forEach((btn,i)=>btn.onclick=()=>move(i?1:-1))
  play.onclick=()=>{paused=!paused;schedule()}
  hero.addEventListener('touchstart',e=>{start=e.touches.length===1&&!e.target.closest('input,a,button,form')?e.touches[0]:null},{passive:true})
  hero.addEventListener('touchcancel',()=>{start=null},{passive:true})
  hero.addEventListener('touchend',e=>{
   if(!start)return
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
   start=null
   if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.65)move(dx<0?1:-1)
  },{passive:true})
  new IntersectionObserver(([e])=>{visible=e.isIntersecting&&e.intersectionRatio>=.15;schedule()},{threshold:.15}).observe(hero)
  document.addEventListener('visibilitychange',schedule)

  reduced.addEventListener('change',()=>{paused=reduced.matches;if(paused)slides.forEach(s=>s.getAnimations().forEach(a=>a.cancel()));schedule()})
  schedule()
 }
 if(!reduced.matches){
  const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){reveal.unobserve(entry.target);appear(entry.target)}
  }),{rootMargin:'0px 0px 24px'})
  all('.school,.programCard,.editorial .card,.reasons a,.roles .grid>div,.gallery button,.guideStrip a').forEach(el=>reveal.observe(el))
  document.addEventListener('toggle',e=>{if(e.target.open&&e.target.matches('details.more,.units details,.directory,.sourceFold'))appear(e.target.querySelector('summary+*'))},true)
  const viewer=one('#gallery-view img')
  if(viewer)viewer.addEventListener('load',()=>appear(viewer))
  const rail=one('#campusRail')
  if(rail)rail.addEventListener('scrollend',()=>appear(one('.slideCount')))
  all('#asktab,#booktab').forEach(tab=>tab.addEventListener('click',()=>appear(one(tab.id==='asktab'?'#enquiry':'#booking'))))
 }
})()
const f=one('.inquiry form')
if(f){
 f.querySelector("button").disabled=false
 let age=f.elements.age,parent=f.querySelector('fieldset')
 age.onchange=()=>{parent.disabled=parent.hidden=age.value!=='Under 18'};age.onchange()
 f.addEventListener('submit',e=>e.preventDefault())
 f.querySelector('button').onclick=()=>{
 const status=f.querySelector('[role=status]')
 const ready=f.reportValidity()&&[...f.querySelectorAll('input:enabled[required]')].every(x=>x.value.trim())
 status.textContent=ready?'Your details pass the checks. No enquiry was sent.':'Please complete the required fields.'
 }
}
if(one('.finder')&&innerWidth<620)one('.finder input').placeholder='University or city'

;
const menuMore=one('.more')
document.addEventListener('click',e=>{if(innerWidth>1080&&!menuMore.contains(e.target))menuMore.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&innerWidth>1080&&menuMore.open){menuMore.open=false;menuMore.querySelector('summary').focus({preventScroll:true})}})
const publicPage=location.origin+location.pathname
all('[data-share]').forEach(a=>{a.href=a.dataset.share+encodeURIComponent(publicPage);a.target='_blank';a.rel='noopener'})
one('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(publicPage);one('#copied').textContent='Copied!';setTimeout(()=>one('#copied').textContent='',2200)}catch{prompt('Copy link',publicPage)}}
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
 query.value=new URLSearchParams(location.search).get('q')||''
 function apply(){let n=0
 all('article').forEach(el=>{let hit=selects.every((s,i)=>!s.value||(el.dataset[fields[i]]||'').split(' · ').includes(s.value))&&(el.textContent+' '+(el.dataset.subject||'')).toLowerCase().includes(query.value.toLowerCase().trim());el.hidden=!hit;if(hit)n++})
 one('#count').textContent=n?'Showing '+n+' of '+all('article').length+' results':'No matches. Try clearing your filters.'
 one('.noresults').hidden=n!==0; if(one('.pending'))one('.pending').hidden=!one('.pending article:not([hidden])')}
 one('.filters').oninput=apply;one('.filters').onchange=apply;one('.filters .clear').onclick=()=>{query.value='';selects.forEach(s=>s.value='');apply()};apply()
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
if(one('#booking')&&window.IntersectionObserver)new IntersectionObserver(entries=>{one('.wa').hidden=!smallMenu.matches&&entries[0].isIntersecting}).observe(one('#calendar'))

;
const bar=document.querySelector('.sharing'),shareBtn=document.querySelector('.share-float')
shareBtn.setAttribute('aria-expanded','false')
function pop(v){bar.classList.toggle('popped',v);shareBtn.setAttribute('aria-expanded',String(v))}
shareBtn.onclick=()=>pop(!bar.classList.contains('popped'))
document.addEventListener('click',e=>{if(!bar.contains(e.target)&&!shareBtn.contains(e.target))pop(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){pop(false);if(one('nav.open')){closeNavigation();one('#menu').focus({preventScroll:true})}}})
if(one('.progress')){
let boxes=all('.story input[type=checkbox]')
function render(){let n=boxes.filter(e=>e.checked).length;one('progress').max=boxes.length;one('progress').value=n;one('output').textContent=n+' of '+boxes.length+' ready'}
boxes.forEach(b=>b.onchange=render);render()}
if(innerWidth<=1080)menuMore.open=true
one('#menu').addEventListener('click',()=>{if(innerWidth<=1080)menuMore.open=true})
if(one('#campusRail')){
 const rail=one('#campusRail'),[prev,next]=all('.slideNav button'),counter=one('.slideCount')
 let frame=0,target=null,settle
 const stride=()=>rail.children[1].offsetLeft-rail.children[0].offsetLeft
 function sync(){
  const start=Math.round(rail.scrollLeft/stride()),total=rail.children.length
  const visible=Math.round(rail.clientWidth/stride())
  if(target!==null&&Math.abs(rail.scrollLeft-target*stride())<1)target=null
  const position=target??start
  if(prev.disabled!==(position===0))prev.disabled=position===0
  if(next.disabled!==(position+visible>=total))next.disabled=position+visible>=total
  const text=(start+1)+(visible>1?'–'+Math.min(total,start+visible):'')+' / '+total
  if(counter.textContent!==text)counter.textContent=text
 }
 function move(dir){
  const step=stride(),max=Math.round((rail.scrollWidth-rail.clientWidth)/step)
  target=Math.max(0,Math.min(max,(target??Math.round(rail.scrollLeft/step))+dir))
  clearTimeout(settle)
  settle=setTimeout(()=>{target=null;sync()},900)
  rail.scrollTo({left:target*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 const release=()=>{target=null;clearTimeout(settle);sync()}
 rail.addEventListener('pointerdown',release,{passive:true})
 rail.addEventListener('wheel',release,{passive:true})
 prev.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 rail.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
 })
 rail.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;sync()})},{passive:true})
 new ResizeObserver(release).observe(rail)
 sync()
}
const masthead=one('header')
const syncHeader=()=>masthead.classList.toggle('scrolled',scrollY>28)
addEventListener('scroll',syncHeader,{passive:true})
syncHeader()

;
const mobile=matchMedia('(max-width: 760px)')
function closeNavigation(){one('nav').classList.remove('open');one('#menu').setAttribute('aria-expanded','false');one('#menu').setAttribute('aria-label','Menu');document.body.classList.remove('navigating')}
one('#menu').addEventListener('click',()=>{
 const opened=one('nav').classList.contains('open')
 document.body.classList.toggle('navigating',opened);if(opened)pop(false)
 one('#menu').setAttribute('aria-label',opened?'Close menu':'Menu')
})
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('nav a,.share-float'))closeNavigation()})
smallMenu.addEventListener('change',()=>{closeNavigation();pop(false);if(smallMenu.matches)one('.wa').hidden=false})
all('.foot-toggle,.contents-toggle').forEach(b=>b.onclick=()=>{let opened=b.parentNode.classList.toggle('expanded');b.setAttribute('aria-expanded',String(opened))})
if(one('#place'))one('#place').onchange=e=>all('tbody tr').forEach(r=>r.hidden=!!e.target.value&&r.cells[1].textContent!==e.target.value)
if(one('.filters')){
 let filters=one('.filters'),toggle=one('.refine')
 toggle.onclick=()=>{toggle.setAttribute('aria-expanded',String(filters.classList.toggle('expanded')))}
 const totals=()=>{let count=all('.filters select').filter(s=>s.value!=='').length;toggle.lastChild.textContent=count?'Filters ('+count+')':'Filters'}
 filters.addEventListener('change',totals);one('.clear').addEventListener('click',totals)
}
if(f){
 let other=f.elements.preference,uni=f.elements.campus
 function syncOther(){other.disabled=other.closest('label').hidden=uni.value!=='Other university'}
 uni.addEventListener('change',syncOther);syncOther()
 const area=new URLSearchParams(location.search).get('area')
 if(area&&[...f.elements.domain.options].some(t=>t.value===area))f.elements.domain.value=area
 if(one('.mobile-form')){
 let trigger=one('.mobile-form')
 function syncForm(){
 let visible=!mobile.matches||location.hash==='#enquiry'||!!new URLSearchParams(location.search).get('course')
 f.closest('.inquiry').hidden=!visible;trigger.hidden=visible
 if(visible&&location.hash==='#enquiry')requestAnimationFrame(()=>one('#enquiry').scrollIntoView())
 }
 syncForm();addEventListener('hashchange',syncForm);mobile.addEventListener('change',syncForm)
 }
}
const updateShare=()=>{let caption=document.title,url=encodeURIComponent(location.origin+location.pathname)
all('.network').forEach((a,i)=>{a.href=a.dataset.share+(i===0?encodeURIComponent(caption+' ')+url:url)+(i===2?'&title='+encodeURIComponent(caption):i===3?'&text='+encodeURIComponent(caption):'')})}
updateShare()
if(one('.view-universities,.view-programs')){
 const items=all('article')
 items.forEach(item=>{const body=item.querySelector('dl,.campusInfo');if(!body||!item.classList.contains('degree'))return
 const b=document.createElement('button');b.type='button';b.className='show-course';b.textContent='Course details +';b.setAttribute('aria-expanded','false');body.before(b)
 b.onclick=()=>{const opened=item.classList.toggle('details-on');b.textContent=opened?'Hide details −':'Course details +';b.setAttribute('aria-expanded',String(opened))}
 })
}
if(one('.view-index .reasons')){
 let selected=one('.reasons a')
 all('.reasons a').forEach(el=>el.addEventListener('focus',()=>selected=el))
}

if(one('.load-more')){
 const moreResults=one('.load-more'),directory=one('.filters')
 let limit=6
 function paginate(){
  let items=all('article:not([hidden])')
  all('article').forEach(el=>el.classList.remove('only-later'))
  let rest=items.length-limit
  if(mobile.matches)items.slice(limit).forEach(el=>el.classList.add('only-later'))
  moreResults.hidden=!mobile.matches||rest<=0
  if(!moreResults.hidden){
   moreResults.textContent='Show '+Math.min(rest,6)+' more '+(one('.degree')?'programs':'universities')
   one('#count').textContent=limit+' of '+items.length+' matches'
   const last=items[limit-1].closest('.grid')
   last.after(moreResults)
  }else if(items.length)one('#count').textContent='Showing '+items.length+' of '+all('article').length+' results'
  if(one('.pending'))one('.pending').hidden=!one('.pending article:not([hidden]):not(.only-later)')
 }
 const restart=()=>{limit=6;paginate()}
 directory.addEventListener('input',restart);directory.addEventListener('change',restart);one('.clear').addEventListener('click',restart)
 mobile.addEventListener('change',restart)
 moreResults.onclick=()=>{const next=all('article:not([hidden])')[limit];limit+=6;paginate();if(next){next.scrollIntoView({block:'start'});next.setAttribute('tabindex','-1');next.focus({preventScroll:true})}}
 paginate()
}
