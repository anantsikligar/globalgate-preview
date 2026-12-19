(()=>{
const catalog={"University of Southampton": ["BEng Software Engineering", "BSc Accounting and Finance", "BSc Business Analytics", "BSc Business Management", "BSc Computer Science", "BSc Creative Computing", "BSc Economics", "MSc Data Science", "MSc Economics", "MSc Finance"], "Deakin University": ["Master of Business Analytics", "Master of Applied Artificial Intelligence (Professional)", "Master of Cyber Security (Professional)"], "University of Wollongong": ["Bachelor of Business (Business Analytics & Finance)", "Bachelor of Computer Science (AI & Big Data)", "Bachelor of Computer Science (Cyber Security)", "Master of Applied AI", "Master of Applied Cyber Security", "Master of Financial Technology (FinTech)", "Master of Financial Technology (FinTech) Extension", "Graduate Certificate in Financial Technology (FinTech) (Full Time)", "Graduate Certificate in Financial Technology (FinTech) (Part Time)"], "Queen's University Belfast": ["MSc Business Analytics", "MSc Financial Analytics", "MSc Finance", "MSc Artificial Intelligence", "MSc Artificial Intelligence in Business", "MSc Construction and Project Management"], "University of Liverpool": ["MSc Computer Science", "BSc Accounting and Finance", "MSc Accounting and Finance", "BSc Biomedical Sciences", "BSc Computer Science", "BA Business Management", "BSc Computer Science with Software Development", "BSc Game Design"], "University of Bristol": ["BSc Data Science", "MSc Finance and Investment", "MA Immersive Arts", "MSc Financial Technology with Data Science"], "UNSW Sydney": ["Bachelor of Business", "BSc Computer Science", "Bachelor of Data Science and Decisions", "Master of Cyber Security"], "University of York": ["BA Business and Management", "BA Business of the Creative Industries", "BSc Computer Science", "BSc Computer Science with Artificial Intelligence", "BSc Computer Science with Cyber Security", "MSc Artificial Intelligence", "MSc Finance", "MSc Management"], "Illinois Institute of Technology": ["BS Artificial Intelligence", "BS Business Administration", "BS Business and Information Technology", "BS Computer Science", "BS Computer Science with Artificial Intelligence", "MAS Artificial Intelligence", "MS Computer Science with Artificial Intelligence", "MAS Data Science", "MBA"]}
const form=document.querySelector('.inquiry form')
const finder=document.querySelector('.finder input[list="places"]')
const places=finder?[...finder.list.options,...['Gurugram','GIFT City','Bengaluru','Mumbai'].map(city=>new Option(city))]:[]
if(!finder&&!form&&!document.querySelector(".filters select"))return
const campus=form?.elements.campus,course=form?.elements.course
const titles=()=>campus.value && campus.value!=='Help me choose' ? catalog[campus.value.split(' — ')[0]]||[] : [...new Set(Object.values(catalog).flat())]
const panel=document.createElement('div')
panel.id='gg-options';panel.hidden=true;panel.setAttribute('role','listbox')
document.body.append(panel)
let current,items=[],active=-1
function close(){
 if(!current)return
 const {input,source}=current
 if(source!==course)input.value=input.readOnly?source.selectedOptions[0]?.text||"":source.value
 input.setAttribute('aria-expanded','false')
 input.removeAttribute('aria-activedescendant')
 current=null;panel.hidden=true
}
function place(){
 if(!current)return
 const anchor=current.input===finder?finder.closest('.finder'):current.input
 const r=anchor.getBoundingClientRect(),v=window.visualViewport,h=v?v.offsetTop+v.height:innerHeight
 const top=Math.max(v?.offsetTop||0,document.querySelector('header').getBoundingClientRect().bottom)
 if(r.bottom<top||r.top>h){close();return}
 const below=h-r.bottom-12,above=r.top-top-12,up=below<230&&above>below
 Object.assign(panel.style,{width:r.width+'px',left:r.left+'px',maxHeight:Math.max(50,Math.min(268,up?above:below))+'px',top:up?'auto':r.bottom+5+'px',bottom:up?innerHeight-r.top+5+'px':'auto'})
}
function highlight(n){
 if(!items.length)return
 active=(n+items.length)%items.length
 const rows=panel.querySelectorAll('[role=option]')
 rows.forEach((row,i)=>row.classList.toggle('pointed',i===active))
 current.input.setAttribute('aria-activedescendant',rows[active].id)
 rows[active].scrollIntoView({block:'nearest'})
}
function choose(i){
 const {source,input}=current,old=source.value
 source.value=items[i].value
 input.value=source.value
 if(source===campus&&old!==source.value&&!titles().includes(course.value))course.value=''
 close()
 if(source!==course&&source!==finder)source.dispatchEvent(new Event('input',{bubbles:true}))
 source.dispatchEvent(new Event('change',{bubbles:true}))
 input.focus({preventScroll:true})
}
function show(ctx,term=''){
 if(current!==ctx)close()
 current=ctx;active=-1
 const {source,input}=ctx
 const options=source===finder?places:source===course?titles().map(value=>({value,text:value})):[...source.options]
 items=options.filter(o=>!o.disabled&&o.text.toLowerCase().includes(term.toLowerCase().trim()))
 panel.replaceChildren()
 input.removeAttribute('aria-activedescendant')
 input.setAttribute('aria-expanded','true')
 panel.setAttribute('aria-label',input.getAttribute('aria-label'))
 panel.hidden=false
 items.forEach((o,i)=>{
  const row=document.createElement('div')
  row.id='gg-option-'+i;row.setAttribute('role','option');row.setAttribute('aria-selected',String(o.value===source.value))
  row.textContent=o.text
  row.onclick=()=>choose(i);panel.append(row)
 })
 if(source===finder&&!items.length){close();return}
 if(!items.length)panel.textContent=source===course?'Type your preferred course name.':'No matches. Try a different search.'
 panel.scrollTop=0;place()
 if(source===finder)Promise.allSettled(finder.closest('.finder').getAnimations().map(a=>a.finished)).then(()=>{if(current===ctx)place()})
}
panel.addEventListener('pointerdown',e=>e.preventDefault())
panel.addEventListener('mousedown',e=>e.preventDefault())
if(finder){
 const ctx={input:finder,source:finder}
 finder.removeAttribute('list')
 finder.autocomplete='off'
 for(const [key,value] of Object.entries({role:'combobox','aria-controls':panel.id,'aria-expanded':'false','aria-autocomplete':'list'}))finder.setAttribute(key,value)
 finder.addEventListener('click',()=>show(ctx))
 finder.addEventListener('input',()=>show(ctx,finder.value))
 finder.addEventListener('blur',()=>{if(current===ctx)close()})
 finder.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape'&&current===ctx){e.preventDefault();close()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault()
   if(current!==ctx)show(ctx,finder.value)
   if(current===ctx)highlight(active<0?(e.key==='ArrowUp'?items.length-1:0):active+(e.key==='ArrowDown'?1:-1))
  }
  if(e.key==='Enter'&&current===ctx&&active>=0){e.preventDefault();choose(active)}
 })
}
for(const source of document.querySelectorAll('.inquiry form select,.inquiry form input[name=course],.filters select')){
 const filter=source.closest('.filters')
 const label=source.closest('label'),wrap=document.createElement('span')
 wrap.className='gg-picker'
 const input=source===course?course:document.createElement('input')
 const name=source.getAttribute('aria-label')||label.firstChild.textContent.trim()
 source.before(wrap)
 if(source!==course){
  input.type='text';input.placeholder=source.options[0].text;input.value=source.value
  input.required=source.required;source.required=false;source.hidden=true
  if(filter){
   input.readOnly=true
   input.inputMode='none'
   const sync=()=>{input.value=source.selectedOptions[0]?.text||''}
   filter.querySelector('.clear').addEventListener('click',()=>queueMicrotask(sync))
   source.addEventListener('change',sync)
   sync()
  }else if(source!==campus){
   input.inputMode='none'
   input.addEventListener('beforeinput',e=>e.preventDefault())
  }
  if(!filter)source.addEventListener('change',()=>input.value=source.value)
  source.style.display='none';if(!filter)label.after(source)
 }
 wrap.append(input)
 input.autocomplete='off'
 for(const [key,value] of Object.entries({'role':'combobox','aria-label':name,'aria-controls':panel.id,'aria-expanded':'false','aria-autocomplete':input.inputMode==='none'?'none':'list'}))input.setAttribute(key,value)
 const ctx={input,source}
 input.addEventListener('click',()=>{if(current===ctx){close();return}show(ctx);if(input.inputMode!=='none')input.select()})
 input.addEventListener('input',()=>{if(input.inputMode!=='none')show(ctx,input.value)})
 input.addEventListener('blur',()=>{if(current===ctx)close()})
 input.addEventListener('keydown',e=>{
  if(filter&&e.key.length===1&&e.key!==' '&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   if(current!==ctx)show(ctx)
   clearTimeout(ctx.timeout)
   ctx.prefix=(ctx.prefix||'')+e.key.toLowerCase()
   ctx.timeout=setTimeout(()=>ctx.prefix='',600)
   const i=items.findIndex(o=>o.text.toLowerCase().startsWith(ctx.prefix))
   if(i>=0)highlight(i)
   return
  }
  if(e.key==='Escape'){close();return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();if(current!==ctx)show(ctx)
   highlight(active<0?(e.key==='ArrowUp'?items.length-1:0):active+(e.key==='ArrowDown'?1:-1))
  }else if(e.key==='Enter'||(input.inputMode==='none'&&e.key===' ')){
   e.preventDefault()
   if(current!==ctx)show(ctx)
   else if(active>=0)choose(active)
   else if(source===campus&&items.length===1)choose(0)
   else close()
  }
 })
}
document.addEventListener('pointerdown',e=>{if(current&&!panel.contains(e.target)&&e.target!==current.input)close()})
window.visualViewport?.addEventListener('scroll',place)
window.visualViewport?.addEventListener('resize',place)
window.addEventListener('resize',place)
window.addEventListener('scroll',place,{passive:true})
})()
;(()=>{
 const filters=document.querySelector('.filters')
 if(!filters)return
 const search=filters.querySelector('input'),placeholder=search.placeholder
 const narrow=matchMedia('(max-width:420px)')
 function fit(){search.placeholder=narrow.matches?'Search':placeholder}
 fit();narrow.addEventListener('change',fit)
 if(document.body.classList.contains('view-universities')){
  const count=document.querySelector('#count'),small=matchMedia('(max-width:760px)')
  function align(){if(small.matches)filters.querySelector('.clear').before(count);else filters.after(count)}
  align();small.addEventListener('change',align)
 }
})()
