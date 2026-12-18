(()=>{
const q=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>[...e.querySelectorAll(s)]
const numbers=q('.numbers')
if(numbers&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(([x])=>{
 if(!x.isIntersecting)return
 io.disconnect()
 all('strong',numbers).forEach((el,i)=>{
 const label=el.textContent,n=parseInt(label),start=performance.now()+80*i
 el.setAttribute('aria-label',label)
 el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:460,delay:i*80,fill:'backwards'})
 if(n)requestAnimationFrame(function tick(t){
  const f=Math.min(1,Math.max(0,(t-start)/1150))
  const text=label.replace(/\d+/,Math.round(n*(1-(1-f)**3)))
  if(el.textContent!==text)el.firstChild.nodeValue=text
  if(f<1)requestAnimationFrame(tick)
 })
 })
 },{threshold:.18});io.observe(numbers)
}
const steps=all('.timeline .card')
if(steps.length){
 const board=q('.timeline .grid'),rail=q('.rail')
 function show(i){
 steps.forEach((step,j)=>{step.hidden=i!==j;rail.children[j].setAttribute('aria-pressed',i===j)})
 board.style.setProperty('--scene','url('+[19,12,11,13,7][i]+'.webp)')
 }
 steps.forEach((step,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<span>0'+(i+1)+'</span>'+q('h3',step).textContent
 rail.append(b);b.onclick=()=>show(i)
 if(i<4){const next=document.createElement('button');next.className='nextStep';next.textContent='Next step →';step.append(next);next.onclick=()=>{show(i+1);rail.children[i+1].focus({preventScroll:true})}}
 })
 show(0)
}
const search=q('#questions input')
if(search){
 const list=all('.answers details'),cats=['Apply','Costs','Degree','Degree','Degree','Apply','Apply','Costs']
 let topic='All'
 function refresh(){
 list.forEach((d,i)=>{d.hidden=(topic!=='All'&&cats[i]!==topic)||!d.textContent.toLowerCase().includes(search.value.trim().toLowerCase())})
 q('.answers [role=status]').hidden=list.some(d=>!d.hidden)
 }
 search.oninput=refresh
 all('.topics button').forEach(b=>b.onclick=()=>{topic=b.textContent;all('.topics button').forEach(t=>t.setAttribute('aria-pressed',t===b));refresh()})
}
all('.newsFilter').forEach(input=>input.oninput=()=>{
 const links=all('a',input.nextElementSibling)
 links.forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(input.value.toLowerCase().trim()))
 input.nextElementSibling.nextElementSibling.hidden=links.some(a=>!a.hidden)
})
const top=q('.toTop')
top.onclick=()=>{window.scrollTo(0,0);q('header a').focus({preventScroll:true})}
all('.saveDegree').forEach(b=>{
 const key='saved-'+b.dataset.course
 function set(v){b.setAttribute('aria-pressed',v);b.textContent=v?'★ Saved':'☆ Save'}
 try{set(localStorage.getItem(key)==='yes')}catch{}
 b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';set(v);try{localStorage.setItem(key,v?'yes':'no')}catch{}}
})
const saved=q('#savedOnly')
if(saved){
 const grid=q('.degree').parentElement
 saved.onclick=()=>{
 const on=saved.getAttribute('aria-pressed')!=='true'
 saved.setAttribute('aria-pressed',on)
 const box=q('#shortlist');box.hidden=!on
 box.replaceChildren()
 all('.saveDegree[aria-pressed=true]',grid).forEach(b=>{const a=q('h3 a',b.closest('article')).cloneNode(true);a.textContent+=' · '+b.closest('article').dataset.uni+' ↗';box.append(a)})
 if(!box.children.length)box.textContent='Select ☆ Save on a course to add it here.'
 }
 grid.addEventListener('click',e=>{if(e.target.closest('.saveDegree')&&!q('#shortlist').hidden){saved.setAttribute('aria-pressed','false');saved.click()}})
}
})()
;(()=>{
const plan=document.querySelector('.datePlan')
if(plan){
 const panel=document.querySelector('#calendar')
 const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate())
 let cursor=new Date(today.getFullYear(),today.getMonth(),1),picked=''
 function draw(){
 const y=cursor.getFullYear(),m=cursor.getMonth()
 plan.innerHTML='<div class="calMonth"><button aria-label="Previous month" '+(cursor<=today?'disabled':'')+'>‹</button><strong>'+cursor.toLocaleDateString('en-IN',{month:'long',year:'numeric'})+'</strong><button aria-label="Next month">›</button></div><div class="calDays"></div><p role="status">Choose a preferred date. Check available times on Calendly.</p>'
 const grid=plan.querySelector('.calDays')
 for(const day of ['Mo','Tu','We','Th','Fr','Sa','Su'])grid.insertAdjacentHTML('beforeend','<b>'+day+'</b>')
 for(let n=1;n<=new Date(y,m+1,0).getDate();n++){
 const date=new Date(y,m,n),btn=document.createElement('button')
 btn.textContent=n;btn.disabled=date<today
 if(n===1)btn.style.gridColumn=(date.getDay()+6)%7+1
 const iso=[y,String(m+1).padStart(2,'0'),String(n).padStart(2,'0')].join('-')
 btn.setAttribute('aria-label',date.toDateString())
 btn.setAttribute('aria-pressed',picked===iso)
 if(date.getTime()===today.getTime())btn.setAttribute('aria-current','date')
 btn.onclick=()=>{
 picked=iso
 grid.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===btn))
 plan.querySelector('p').textContent=date.toLocaleDateString('en-IN',{dateStyle:'long'})+' selected. Confirm availability on Calendly.'
 document.querySelector('.embed>a').href='https://calendly.com/global-gate-info/30min?date='+picked
 }
 grid.append(btn)
 }
 const buttons=plan.querySelectorAll('.calMonth button')
 buttons.forEach((b,i)=>b.onclick=()=>{cursor=new Date(y,m+(i?1:-1),1);draw()})
 }
 function sync(){
 const frame=panel.querySelector('iframe')
 plan.hidden=!!frame
 if(frame&&picked){const u=new URL(frame.src);u.searchParams.set('date',picked);frame.src=u.href}
 const notice=panel.querySelector('.permission')
 if(notice){notice.querySelector('h3').remove();notice.querySelector('p').textContent='Calendly uses cookies. Loading times will connect to Calendly.';notice.querySelector('button').textContent='Allow Calendly & check times ↗'}
 }
 draw();sync();new MutationObserver(sync).observe(panel,{childList:true})
}
const focus=document.querySelector('#focus')
if(focus){
 const modes=document.querySelector('.compareModes')
 Array.from(focus.options).forEach((opt,i)=>{
 const b=document.createElement('button');b.textContent=['All details','Overview','Fees & funding','Courses'][i]
 b.setAttribute('aria-pressed',i===focus.selectedIndex)
 b.onclick=()=>{focus.selectedIndex=i;focus.dispatchEvent(new Event('change'));modes.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 modes.append(b)
 })
}
})()
