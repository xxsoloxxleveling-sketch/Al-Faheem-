(()=>{
 const menu=document.querySelector('.menu'),nav=document.querySelector('#nav')
 const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}})
 document.addEventListener('click',e=>{if(!e.target.closest('header'))close()})
 const scroll=()=>document.body.classList.toggle('scrolled',scrollY>window.innerHeight*.5)
 addEventListener('scroll',scroll,{passive:true});scroll()
 const last=document.querySelector('.pitch strong')
 if(last?.textContent.endsWith('.')){
   last.textContent=last.textContent.slice(0,-1)
   const period=document.createElement('span');period.className='period';period.textContent='.';last.append(period)
 }
 const choices=document.querySelectorAll('[data-pair]')
 choices.forEach((button,i)=>button.onclick=()=>{
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  document.querySelectorAll('#transform article').forEach((card,n)=>card.hidden=n!==i)
 })
})()
