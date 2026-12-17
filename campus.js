(()=>{
 const exterior=document.querySelector('.deakin-campus img')
 if(exterior){
  const unavailable=()=>exterior.remove()
  exterior.addEventListener('error',unavailable)
  if(exterior.complete&&!exterior.naturalWidth)unavailable()
 }
 const modal=document.querySelector('#gallery-view')
 if(!modal)return
 const photos=[...document.querySelectorAll('.gallery button')]
 let current=0
 function show(i){
  current=(i+photos.length)%photos.length
  const button=photos[current], original=button.querySelector('img'),img=modal.querySelector('img')
  img.src=original.src
  img.alt=original.alt
  modal.querySelector('strong').textContent=original.alt+' · '+(current+1)+' / '+photos.length
  modal.querySelector('a').href=button.dataset.source
 }
 photos.forEach((btn,i)=>btn.onclick=()=>{show(i);modal.showModal()})
 const [close,back,next]=modal.querySelectorAll('button')
 close.onclick=()=>modal.close()
 back.onclick=()=>show(current-1)
 next.onclick=()=>show(current+1)
 modal.onkeydown=e=>{
  if(e.key==='ArrowRight')next.click()
  if(e.key==='ArrowLeft')back.click()
 }
 let start
 modal.ontouchstart=e=>start=e.touches[0].clientX
 modal.ontouchend=e=>{
  const delta=e.changedTouches[0].clientX-start
  if(Math.abs(delta)>55)show(current+(delta<0?1:-1))
 }
})()
document.querySelectorAll('.level-tabs button').forEach(button=>{
 button.onclick=()=>{
  document.querySelectorAll('.level-tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  document.querySelectorAll('.course-line').forEach(row=>row.hidden=button.textContent!=='All'&&row.dataset.level!==button.textContent)
 }
})
