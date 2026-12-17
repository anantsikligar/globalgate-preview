(()=>{
const find=s=>document.querySelector(s)
if(find('.duo')){
 const rows=[...document.querySelectorAll('.directory tbody tr')].map(r=>Array.from(r.cells))
 const picks=[...document.querySelectorAll('#picks select')]
 const url=new URL(location.href)
 const id=r=>r[0].querySelector('a').getAttribute('href').split('.')[0]
 picks.forEach((pick,i)=>{
  rows.forEach(r=>pick.add(new Option(r[0].textContent+' · '+r[1].textContent,id(r))))
  pick.selectedIndex=i
  const chosen=url.searchParams.get(i?'right':'left')
  if(rows.some(r=>id(r)===chosen))pick.value=chosen
  pick.onchange=update
 })
 if(picks[0].value===picks[1].value)picks[1].selectedIndex=picks[0].selectedIndex?0:1
 const catalog=JSON.parse(find('#courses').textContent)
 function update(){
  const pair=picks.map((pick,i)=>{
   const r=rows[pick.selectedIndex]
   for(const opt of pick.options)opt.disabled=opt.value===picks[1-i].value
   pick.previousElementSibling.textContent=r[0].textContent
   const campus=catalog[id(r)]
   pick.parentElement.style.backgroundImage=campus.photo?'linear-gradient(0deg,#100829f7, #10082933 85%),url('+campus.photo+')':'linear-gradient(135deg,#613ac7,#160e31)'
   pick.parentElement.title=campus.caption
   url.searchParams.set(i?'right':'left',pick.value)
   return r
  })
  history.replaceState(null,'',url.pathname+url.search+location.hash)
  const fields={
   'Location':r=>r[1].innerHTML,
   'Study areas':r=>r[3].innerHTML,
   'Tuition & dates':r=>r[4].innerHTML.replace(' · <a',' <br><a'),
   'Scholarships':r=>'<p>'+catalog[id(r)].fund+'</p><a href="'+catalog[id(r)].source+'">Funding details ↗</a>',
   'Programs, duration & tuition':r=>catalog[id(r)].courses.map(c=>'<div class="compare-course"><a href="'+c.link+'">'+c.title+' ↗</a><span>'+c.duration+'</span><b>'+c.fee+'</b></div>').join(''),
   'Regulator':r=>r[2].innerHTML,
   'Campus guide':r=>r[0].innerHTML
  }
  find('#results').innerHTML='<div class="pair">'+pair.map(r=>'<div>'+r[0].textContent+'</div>').join('')+'</div>'+Object.entries(fields).map(([title,cell])=>'<div><h3>'+title+'</h3>'+pair.map(r=>'<div role="group" aria-label="'+r[0].textContent+'">'+cell(r)+'</div>').join('')+'</div>').join('')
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
