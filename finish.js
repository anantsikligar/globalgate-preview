const mobile=matchMedia('(max-width: 760px)')
function closeNavigation(){one('nav').classList.remove('open');one('#menu').setAttribute('aria-expanded','false');document.body.classList.remove('navigating')}
one('#menu').addEventListener('click',()=>{
 const opened=one('nav').classList.contains('open')
 document.body.classList.toggle('navigating',opened);if(opened)pop(false)
 one('#menu').setAttribute('aria-label',opened?'Close menu':'Menu')
})
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('nav a,.share-float'))closeNavigation()})
smallMenu.addEventListener('change',closeNavigation)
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
