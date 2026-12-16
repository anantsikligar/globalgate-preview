const menuMore=one('.more')
document.addEventListener('click',e=>{if(innerWidth>1080&&!menuMore.contains(e.target))menuMore.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuMore.open=false})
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
 function apply(){let n=0
 all('article').forEach(el=>{let hit=selects.every((s,i)=>!s.value||(el.dataset[fields[i]]||'').split(' · ').includes(s.value))&&(el.innerText+' '+el.textContent+' '+(el.dataset.subject||'')).toLowerCase().includes(query.value.toLowerCase().trim());el.hidden=!hit;if(hit)n++})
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
if(one('#booking')&&window.IntersectionObserver)new IntersectionObserver(entries=>{one('.wa').hidden=entries[0].isIntersecting}).observe(one('#calendar'))
