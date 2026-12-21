const root=document.querySelector('.model-tour')
if(root){
 const view=root.querySelector('.tour-view'),controls=root.querySelector('.model-toolbar')
 const all=s=>Array.from(root.querySelectorAll(s))
 const buttons=all('[data-scene]'),items=all('article'),pins=all('.point')
 let selected=0,controller
 const choose=n=>{
  selected=n
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.scene===n)))
  items.forEach((item,i)=>item.hidden=i!==n)
  controller?.focus(items[n].dataset.service)
 }
 buttons.forEach(b=>b.onclick=()=>choose(+b.dataset.scene))
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
 let loading=false,visible=false
 async function start(){
   if(loading||navigator.connection?.saveData)return
   loading=true
   try{
    const canvas=document.createElement('canvas')
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
    const software=context?null:(await import('./software.mjs')).rasterizer(canvas)
    const {mount}=await import('./villa.mjs')
    controller=mount({canvas,context,software,view,pins,controls,reduce,initial:items[selected].dataset.service})
    view.prepend(canvas)
    view.classList.add('live')
    controls.hidden=false
    root.querySelector('.drag-hint').hidden=false
    controller.run(visible)
    canvas.addEventListener('webglcontextlost',()=>{
     controller.run(false);controller=null
     view.classList.remove('live');canvas.remove();controls.hidden=true
     root.querySelector('.drag-hint').hidden=true
     pins.forEach(pin=>pin.style.removeProperty('transform'))
    },{once:true})
   }catch(error){console.warn('Using villa illustration',error.message)}
 }
 new IntersectionObserver(([e])=>{
  visible=e.isIntersecting
  if(visible)start()
  controller?.run(visible)
 },{rootMargin:'180px'}).observe(view)
 document.addEventListener('visibilitychange',()=>controller?.run(visible&&!document.hidden))
}
