(()=>{
 const panels=[...document.querySelectorAll('.units details')]
 const expand=document.querySelector('.expand')
 if(!expand)return
 function sync(){expand.textContent=panels.every(item=>item.open)?'Collapse all':'Expand all'}
 expand.addEventListener('click',()=>{
  const open=panels.some(item=>!item.open)
  panels.forEach(item=>item.open=open)
  sync()
 })
 panels.forEach(item=>item.addEventListener('toggle',sync))
 sync()
})()
