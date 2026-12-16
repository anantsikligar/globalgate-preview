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
 f.addEventListener('submit',e=>e.preventDefault())
 f.querySelector('button').onclick=()=>{
 const status=f.querySelector('[role=status]')
 const ready=f.reportValidity()&&[...f.querySelectorAll('input:enabled[required]')].every(x=>x.value.trim())
 status.textContent=ready?'Your details pass the checks. No enquiry was sent.':'Please complete the required fields.'
 }
}
if(one('.finder')&&innerWidth<620)one('.finder input').placeholder='University or city'
