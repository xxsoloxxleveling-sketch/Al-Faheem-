(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const ar=document.documentElement.dir==='rtl', t=(a,b)=>ar?b:a
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,mouse=matchMedia('(hover:hover) and (pointer:fine)').matches
if(!location.search.includes('draft=')&&!navigator.doNotTrack?.startsWith('1'))navigator.sendBeacon('/view',location.pathname)
const menu=$('.megapanel'),trigger=$('.megabtn'),nav=$('#nav'),services=nav.querySelector('a[href^="/services"]')
let timer
function toggle(show){clearTimeout(timer);menu.hidden=!show;trigger.setAttribute('aria-expanded',String(show))}
function hide(){timer=setTimeout(()=>toggle(false),170)}
trigger.onclick=()=>toggle(menu.hidden)
if(mouse)for(const el of [services,trigger,menu]){
 el.onmouseenter=()=>toggle(true);el.onmouseleave=hide
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);nav.classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}})
document.addEventListener('click',e=>{if(!e.target.closest('.megawrap'))toggle(false)
 if(!e.target.closest('header')){nav.classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}})
document.addEventListener('focusin',e=>{if(!e.target.closest('.megawrap'))toggle(false)})
function compact(){$('header').classList.toggle('compact',scrollY>64)}
compact();addEventListener('scroll',compact,{passive:true})
if($('.chat'))for(const link of all('.quick a[href*="wa.me"],.dock a[href*="wa.me"]'))link.onclick=e=>{e.preventDefault();$('.chat').showModal()}
if(motion){
 const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){io.unobserve(target);target.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:550,easing:'ease-out'})}}))
 all('main section h2,.briefing img,.case>img,.workpic,.galleryrail>a').forEach(e=>io.observe(e))
 if(mouse){
 for(const el of all('.metal,.pitch .btn,header .btn')){
 el.onpointermove=e=>{let r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
 el.style.setProperty('--lit',(x+.5)*100+'%')
 el.style.transform=el.matches('.metal')?`perspective(650px) rotateX(${-y*9}deg) rotateY(${x*10}deg)`:`translate(${x*9}px,${y*8}px)`}
 el.onpointerleave=()=>el.style.transform=''
 }
 const cursor=document.createElement('span');cursor.className='hint';cursor.hidden=true;document.body.append(cursor)
 for(const el of all('.compare,.galleryrail a,.portfolio button')){
 el.onpointermove=e=>{cursor.textContent=el.matches('.compare')?t('Drag','اسحب'):t('View','شاهد');cursor.style.transform=`translate(${e.clientX+15}px,${e.clientY+15}px)`;cursor.hidden=false}
 el.onpointerleave=()=>cursor.hidden=true
 el.addEventListener('click',()=>cursor.hidden=true)
 }
 }
}
const wings=all('.wing')
for(const wing of wings){
 function expand(){wings.forEach(w=>{w.dataset.open=String(wing===w);w.querySelector('button').setAttribute('aria-expanded',w.dataset.open);w.querySelector('div').inert=wing!==w})}
 wing.querySelector('button').onclick=expand
 wing.addEventListener('focusin',expand)
 if(mouse)wing.onpointerenter=expand
}
const rail=$('.wings')
if(rail&&wings.length&&matchMedia('(max-width:900px)').matches){
 let delay
 rail.onscroll=()=>{clearTimeout(delay);delay=setTimeout(()=>{const r=rail.getBoundingClientRect()
 const distance=x=>Math.abs(x.getBoundingClientRect().left+x.clientWidth/2-r.left-r.width/2)
 wings.slice().sort((a,b)=>distance(a)-distance(b))[0].querySelector('button').click()
 },70)}
}
for(const b of all('[data-pair]'))b.onclick=()=>{all('[data-pair]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));all('#transform .compare').forEach((x,i)=>x.hidden=i!==Number(b.dataset.pair))}
if($('.journal')){
 const select=i=>{all('.storypic img').forEach((pic,j)=>pic.classList.toggle('current',i===j));all('[data-story]').forEach((x,j)=>x.classList.toggle('reading',i===j))}
 const io=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting)select(+x.target.dataset.story)}),{rootMargin:'-41% 0px -37% 0px'})
 all('[data-story]').forEach(el=>{io.observe(el);if(mouse)el.onmouseenter=()=>select(+el.dataset.story)})
 select(0)
}
for(const b of all('.metal'))b.onclick=()=>{if(motion)b.animate([{transform:'rotateY(0)'},{transform:'rotateY(85deg)'},{transform:'rotateY(0)'}],300);b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))}
if($('.coverage')){
 const input=$('.coverage input'),link=$('.coverage a'),frame=$('.coverage iframe')
 function area(){let name=input.value.trim();let u=new URL(link.href);u.searchParams.set('area',name);link.href=u
 if(!name||all('#areas option').some(o=>o.value===name))frame.src='https://maps.google.com/maps?q='+encodeURIComponent(name+' '+$('.coverage h2').textContent)+'&z='+(name?14:10)+'&output=embed'}
 input.onchange=area;input.oninput=()=>{let u=new URL(link.href);u.searchParams.set('area',input.value);link.href=u}
 all('.coverage button').forEach(b=>b.onclick=()=>{input.value=b.textContent;area()})
}
const wizard=$('.wizard')
if(!wizard)return
const steps=all('.wizard fieldset'),back=$('#backstep'),next=$('.wizard [type=submit]'),out=$('.wizard output')
let n=0
wizard.noValidate=true
const data=()=>{let fd=new FormData(wizard),d=Object.fromEntries(fd);d.service=fd.getAll('jobs').join(', ');delete d.jobs;delete d.media;d.type='Quotation';return d}
function go(i){
 n=i;steps.forEach((s,j)=>s.hidden=j!==n);back.hidden=!n
 $('#step').textContent=t('Step ','الخطوة ')+(n+1)+' / 5'
 $('.wizard progress').value=n+1
 next.textContent=n===4?t('Send request','إرسال الطلب'):t('Continue →','التالي ←')
 out.textContent=''
 if(n===4){
  const d=data(),summary=$('#summary')
  summary.replaceChildren()
  const names=key=>all('.wizard [name='+key+']:checked + span').map(x=>x.textContent.trim()).join(ar?'، ':', ')
  const rows=[
   [0,t('Property','العقار'),names('property')],
   [1,t('Services','الخدمات'),names('jobs')],
   [2,t('Job details','تفاصيل العمل'),[d.message,d.visits&&d.visits+t(' visits per year',' زيارة سنوية'),wizard.elements.media.files[0]?.name]],
   [3,t('Preferred visit','موعد الزيارة المفضل'),[d.area,[d.preferred,d.time].filter(Boolean).join(' ')]],
   [3,t('Contact','التواصل'),[d.name,d.phone,d.email]]
  ]
  for(const [step,label,values] of rows){
   const row=document.createElement('div'),edit=document.createElement('button'),title=document.createElement('b')
   edit.type='button'
   edit.textContent=t('Edit','تعديل')
   edit.setAttribute('aria-label',edit.textContent+' '+label)
   edit.onclick=()=>{if(!next.disabled)go(step)}
   title.textContent=label
   row.append(title,edit)
   for(const value of [values].flat().filter(Boolean)){
    const line=document.createElement('bdi')
    line.textContent=value
    row.append(line)
   }
   summary.append(row)
  }
 }
 if(wizard.getBoundingClientRect().top<80)wizard.scrollIntoView({block:'start'})
}
go(0);back.onclick=()=>go(n-1)
wizard.onsubmit=async ev=>{
 ev.preventDefault();if(next.disabled)return
 const d=data(),file=wizard.elements.media.files[0]
 for(let field of steps[n].querySelectorAll('input,textarea'))if(!field.reportValidity())return
 if(n===1&&!d.service){out.textContent=t('Choose at least one service.','اختر خدمة واحدة على الأقل.');return}
 if(n===2&&(!d.message.trim()||file?.size>4194304)){out.textContent=t('Add details and keep files under 4 MB.','أضف التفاصيل وتأكد من حجم الملف.');return}
 if(n===2&&file&&!['image/jpeg','image/png','image/webp','video/mp4','video/webm'].includes(file.type)){
   out.textContent=t('Choose a JPG, PNG, WebP, MP4 or WebM file.','اختر ملف JPG أو PNG أو WebP أو MP4 أو WebM.');return
 }
 if(n===3&&(!d.name.trim()||!d.area.trim()||d.phone.replace(/\D/g,'').length<7)){out.textContent=t('Check name, area and phone.','تحقق من الاسم والمنطقة والهاتف.');return}
 if(n<4)return go(n+1)
 next.disabled=back.disabled=true
 try{
 out.textContent=t('Sending request…','جارٍ إرسال الطلب…')
 const options={method:'POST'}
 if(file){
  options.body=new FormData()
  options.body.append('fields',JSON.stringify(d))
  options.body.append('media',file)
 }else{
  options.headers={'Content-Type':'application/json'}
  options.body=JSON.stringify(d)
 }
 const res=await fetch('/inquiry',options),msg=await res.text()
 if(!res.ok||!/AF-\d+$/.test(msg))throw Error(t('We could not send your request. Check the details and try again.','تعذر إرسال طلبك. تحقق من البيانات وحاول مجدداً.'))
 wizard.classList.add('success');steps[n].hidden=next.hidden=back.hidden=true
 $('#step').textContent=t('Request received','تم استلام الطلب');out.textContent=t('Your reference is ','رقم طلبك ')+msg.split(' ').pop()
 }catch(e){out.textContent=e.message.slice(0,160)}finally{next.disabled=back.disabled=false}
}
})()
