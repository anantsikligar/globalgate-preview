(()=>{
const find=s=>document.querySelector(s)
if(find('.duo')){
 const rows=[...document.querySelectorAll('.directory tbody tr')].map(r=>Array.from(r.cells))
 const holder=find('#picks'),third=holder.lastElementChild.cloneNode(true)
 third.querySelector('span').innerHTML='Campus 3 <b>Change ⌄</b>'
 third.querySelector('select').setAttribute('aria-label','Campus 3')
 holder.append(third)
 const keys=['left','right','third'],toggle=find('#third'),tabs=find('#focus')
 const picks=[...document.querySelectorAll('#picks select')]
 const url=new URL(location.href)
 const id=r=>r[0].querySelector('a').getAttribute('href').split('.')[0]
 picks.forEach((pick,i)=>{
  rows.forEach(r=>pick.add(new Option(r[0].textContent+' · '+r[1].textContent,id(r))))
  pick.selectedIndex=i
  const chosen=url.searchParams.get(keys[i])
  if(rows.some(r=>id(r)===chosen))pick.value=chosen
  pick.onchange=update
 })
 if(picks[0].value===picks[1].value)picks[1].selectedIndex=picks[0].selectedIndex?0:1
 const used=new Set()
 for(const p of picks){
 if(used.has(p.value))p.value=[...p.options].find(o=>!used.has(o.value)).value
 used.add(p.value)
 }
 let count=url.searchParams.has('third')?3:2
 toggle.onclick=()=>{
 count=5-count
 if(count===3&&picks.slice(0,2).some(p=>p.value===picks[2].value)) picks[2].value=[...picks[2].options].find(o=>!picks.slice(0,2).some(p=>p.value===o.value)).value
 update()
 }
 tabs.onchange=filter
 function filter(){[...find('#results').children].forEach((e,i)=>e.hidden=!!i&&!!tabs.value&&!tabs.value.split(',').includes(String(i)))}
 const catalog=JSON.parse(find('#courses').textContent)
 function update(){
  third.hidden=count===2
 if(count===2)url.searchParams.delete('third')
 toggle.textContent=count===2?'+ Add third campus':'Remove third campus'
 find('.duo').style.setProperty('--cols',count)
 const active=picks.slice(0,count)
 const pair=active.map((pick,i)=>{
   const r=rows[pick.selectedIndex]
   for(const opt of pick.options)opt.disabled=active.some(p=>p!==pick&&p.value===opt.value)
   pick.previousElementSibling.textContent=r[0].textContent
   const campus=catalog[id(r)]
   const label=pick.parentElement
   label.style.setProperty('--campus','url('+(campus.photo|| (id(r)==='deakin'?'deakin.svg':'queens-mark.svg'))+')')
   label.classList.toggle('logoChoice',!campus.photo)
   label.dataset.city=r[1].textContent
   pick.parentElement.title=campus.caption
   url.searchParams.set(keys[i],pick.value)
   return r
  })
  history.replaceState(null,'',url.pathname+url.search+location.hash)
  const fields={
   'Location':r=>r[1].innerHTML,
   'Study areas':r=>r[3].innerHTML,
   'Tuition & dates':r=>r[4].innerHTML.replace(' · <a',' <br><a'),
   'Scholarships':r=>'<p>'+catalog[id(r)].fund+'</p><a href="'+catalog[id(r)].source+'">Funding details ↗</a>',
   'Programs, duration & tuition':r=>catalog[id(r)].courses.map(c=>'<div class="compare-course"><a href="'+c.page+'">'+c.title+' ↗</a><span>'+c.duration+'</span><b>'+c.fee+'</b></div>').join(''),
   'Regulator':r=>r[2].innerHTML,
   'Campus guide':r=>r[0].innerHTML
  }
  find('#results').innerHTML='<div class="pair">'+pair.map(r=>'<div>'+r[0].textContent+'</div>').join('')+'</div>'+Object.entries(fields).map(([title,cell])=>'<div><h3>'+title+'</h3>'+pair.map(r=>'<div role="group" aria-label="'+r[0].textContent+'">'+cell(r)+'</div>').join('')+'</div>').join('')
  filter()
 }
 update()
 find('.duo').hidden=false
 find('.directory').open=false
}
if(find('#checklist')){
 const inputs=[...document.querySelectorAll('.docs input')]
 const key='gg-docs-v1'
 try{const ready=JSON.parse(localStorage.getItem(key)||'[]');inputs.forEach(el=>el.checked=ready.includes(el.value))}catch{}
 function refresh(){
  const done=inputs.filter(el=>el.checked).map(el=>el.value)
  const percent=Math.round(done.length*100/inputs.length)+'%'
  find('.dial').style.setProperty('--done',percent)
  find('.dial strong').textContent=percent
  find('.meter output').textContent=done.length+' of '+inputs.length+' ready'
  find('.meter progress').value=done.length
  try{localStorage.setItem(key,JSON.stringify(done))}catch{find('#saved').textContent='Progress cannot be saved in this browser.'}
 }
 find('.docs').addEventListener('change',refresh)
 refresh()
 find('#questions input').oninput=e=>{
  const q=e.target.value.trim().toLowerCase()
  const items=[...document.querySelectorAll('.answers details')]
  items.forEach(d=>d.hidden=!d.textContent.toLowerCase().includes(q))
  find('.answers [role=status]').hidden=items.some(d=>!d.hidden)
 }
}
})()
