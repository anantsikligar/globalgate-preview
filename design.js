const bar=document.querySelector('.sharing'),shareBtn=document.querySelector('.share-float')
shareBtn.setAttribute('aria-expanded','false')
function pop(v){bar.classList.toggle('popped',v);shareBtn.setAttribute('aria-expanded',String(v))}
shareBtn.onclick=()=>pop(!bar.classList.contains('popped'))
document.addEventListener('click',e=>{if(!bar.contains(e.target)&&!shareBtn.contains(e.target))pop(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){pop(false);if(one('nav.open'))one('#menu').click()}})
if(one('.progress')){
let boxes=all('.story input[type=checkbox]')
function render(){let n=boxes.filter(e=>e.checked).length;one('progress').max=boxes.length;one('progress').value=n;one('output').textContent=n+' of '+boxes.length+' ready'}
boxes.forEach(b=>b.onchange=render);render()}
if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
all('.numbers strong').forEach(el=>{let end=el.textContent,n=parseInt(end);if(n>0){let state={n:0};gsap.to(state,{n,duration:1.15,ease:'power2.out',onUpdate:()=>el.textContent=end.replace(/[0-9]+/,Math.round(state.n)),onComplete:()=>el.textContent=end})}})
gsap.from('.banner h1',{y:12,duration:.55,opacity:.8})
}
if(innerWidth<=1080)menuMore.open=true
one('#menu').addEventListener('click',()=>{if(innerWidth<=1080)menuMore.open=true})
all('.slideNav button').forEach((b,i)=>b.onclick=()=>{const rail=one('.featured .grid'),distance=rail.children[1].offsetLeft-rail.children[0].offsetLeft;rail.scrollBy({left:(i?1:-1)*distance,behavior:motion?'smooth':'instant'})})
const masthead=one('header')
const syncHeader=()=>masthead.classList.toggle('scrolled',scrollY>28)
addEventListener('scroll',syncHeader,{passive:true})
syncHeader()
