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
 f.onsubmit=e=>{e.preventDefault();if([...f.querySelectorAll('input:enabled')].some(x=>!x.value.trim())){f.querySelector('[role=status]').textContent='Please complete all fields.';return}f.reset();sessionStorage.setItem('demo','1');location.href='thank-you.html'}
}
if(one('.filters')){
 const [q,c]=all('.filters input,.filters select');q.value=new URLSearchParams(location.search).get('q')||''
 const update=()=>{let n=0;all('article').forEach(el=>{el.hidden=!!((c.value&&c.value!==el.dataset.city)||!(el.textContent+' '+el.dataset.subject).toLowerCase().includes(q.value.trim().toLowerCase()));if(!el.hidden)n++});one('#count').textContent=n?'':'No matches. Try a different city or subject.'}
 one('.filters button').onclick=()=>{q.value=c.value='';update()};one('.filters').oninput=update;update()
}
if(one('.finder')&&innerWidth<620)one('.finder input').placeholder='University or city'
