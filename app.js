const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
one('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',one('nav').classList.toggle('open'))
let index=0
all('.controls button').forEach((btn,i)=>btn.onclick=()=>{
 index=(index+(i?1:2))%3
 const img=one('.scene');img.src=['campus','11','12'][index]+'.webp';img.alt=['Campus courtyard with international flags','Students studying together outdoors','Graduates raising their caps'][index]
 one('.controls span').textContent='0'+(index+1)+' / 03'
})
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
