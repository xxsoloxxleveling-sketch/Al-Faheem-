
function landing(c,ar,wa,phone){
const t=(en,arabic)=>ar?arabic:en
const service=x=>esc(ar?(x.nameAr||['صيانة التكييف','الكهرباء','السباكة','المبرّدات','الدهان','التجديد'][x.icon]||x.name):x.name)
const quote=(text,extra='')=>`<a class="btn" href="/quote${extra}">${text}${icon(6)}</a>`
const head=(tag,h)=>`<div class="eyebrow">${tag}</div><h2>${h}</h2>`
const ac=c.services.find(s=>s.slug==='ac-maintenance')||c.services[0],reno=c.services.find(s=>s.slug==='renovation')||c.services.at(-1)

const audiences=[['Villas','الفلل','Whole-home maintenance and renovations','صيانة شاملة وتجديد المنازل'],['Apartments','الشقق','Repairs, painting and move-out work','إصلاحات ودهان وتجهيز الشقق'],['Offices','المكاتب','Cooling, lighting and fit-outs','تكييف وإضاءة وتجهيز المكاتب'],['Retail spaces','المتاجر','Shop upgrades and routine care','تجديد وصيانة المتاجر']]
const examples=[['Villa owner','مالك فيلا','The team explained the AC issue clearly and showed me the filters before and after cleaning.','شرح الفريق مشكلة التكييف بوضوح وأراني الفلاتر قبل التنظيف وبعده.'],['Office manager','مدير مكتب','Having one contact for the lights and plumbing made the office refresh much easier.','سهّل التعامل مع فريق واحد للكهرباء والسباكة تجديد مكتبنا.'],['Apartment tenant','مستأجر شقة','We had a tight move-out date. The painters protected the floors and left the rooms tidy.','كان موعد الانتقال قريباً. حافظ الدهانون على الأرضيات وتركوا الغرف مرتبة.'],['Shop owner','صاحب متجر','The quotation separated labour and materials so we could plan the work in stages.','فصل عرض السعر بين العمالة والمواد وتمكنا من تقسيم العمل على مراحل.']]
const reviews=c.reviews.length?Array.from({length:Math.max(1,Math.ceil(4/c.reviews.length))},()=>c.reviews).flat():examples.map(x=>({name:t(x[0],x[1]),desc:t(x[2],x[3])}))
const projects=c.projects.length?c.projects:c.services.map(x=>({name:ar?x.nameAr||tradeData[x.icon]?.[0]||x.name:x.name,photo:x.photo,category:ar?x.nameAr||tradeData[x.icon]?.[0]||x.name:x.name,desc:t(x.desc,x.descAr||tradeData[x.icon]?.[1]||x.desc)}))
const cat=[...new Set(projects.map(x=>x.category).filter(Boolean))]
const pairs=c.comparisons.length?c.comparisons:[{name:t('Living room renovation','تجديد غرفة المعيشة'),before:'/before0.webp',after:'/after0.webp'},{name:t('AC filter cleaning','تنظيف فلتر المكيف'),before:'/before1.webp',after:'/after1.webp'}]
const plans=c.plans.map(v=>[esc(v.name),esc(v.nameAr||v.name),esc(v.visits),esc(v.desc),esc(v.descAr||v.desc)])
const sample=t('Illustrative examples','أمثلة توضيحية')
const group=(v)=>`<div class="roll"><div>${v}</div><div aria-hidden="true">${v}</div></div>`
const slides=[
  {photo:src(c.hero),title:service(ac),link:url(ac),icon:ac.icon,tag:t('Featured service','خدمة مميزة')},
  {photo:src(c.interior),title:service(reno),link:url(reno),icon:reno.icon,tag:t('Featured service','خدمة مميزة')},
  {photo:src(c.crew),title:t('Meet Al Faheem','تعرّف على الفهيم'),link:'/about',icon:5,tag:t('Our team','فريقنا')}
]
const serviceCard=x=>{
  const photo=x.photo==='/'+x.icon+'.webp'?'/scene'+x.icon+'.webp':src(x.photo)
  const description=ar?x.descAr||tradeData[x.icon]?.[1]||x.desc:x.desc
  return `<a class="specialty" href="${url(x)}"><div><img src="${photo}" loading="lazy" alt="">${icon(x.icon)}</div>
  <h3>${service(x)} ${icon(6)}</h3><p>${esc(description)}</p>${x.price?'<b>'+esc(x.price)+'</b>':''}</a>`
}
return `<div id="top"></div><div class="showreel" aria-label="${t('Highlights','أبرز الخدمات')}">
<div class="backdrops" aria-hidden="true">${slides.map((slide,i)=>`<img class="${i?'':'showing'}" src="${slide.photo}" alt="" fetchpriority="${i?'low':'high'}">`).join('')}</div>
<div class="wrap frame">
<div class="pitch">
<div class="eyebrow">${t('Technical services','خدمات فنية')} <span>/</span> ${esc(ar&&c.area==='Dubai, UAE'?'دبي، الإمارات':c.area)}</div>
<h1>${t(esc(c.title),esc(c.titleAr)||'عناية متخصصة')} <strong>${t(esc(c.accent),esc(c.accentAr)||'لعقارك.')}</strong></h1>
<p>${t(esc(c.intro),esc(c.introAr)||'خدمات التكييف والكهرباء والسباكة والتجديد للمنازل والشركات في دبي.')}</p>
<div class="line">${quote(t('Get a Free Quote','عرض سعر مجاني'))}<a href="#expertise" class="btn outline">${t('Our Services','خدماتنا')} ${icon(6)}</a></div>
</div>
<div class="reel-card">
${slides.map((slide,i)=>`<a class="reel-link" href="${slide.link}" ${i?'hidden':''}><i>${icon(slide.icon)}</i><span><small>${slide.tag}</small>${slide.title}</span>${icon(6)}</a>`).join('')}
<div class="reel-nav">
${slides.map((slide,i)=>`<button data-slide="${i}" aria-label="${slide.title}" aria-pressed="${!i}"></button>`).join('')}
<button id="reel-stop" aria-label="${t('Pause slideshow','إيقاف العرض')}"><svg viewBox="0 0 20 20" fill="currentColor" width="17" height="17" aria-hidden="true"><path d="M5 3h3v14H5zM12 3h3v14h-3z"/></svg></button>
<button data-shift="-1" aria-label="${t('Previous slide','السابق')}">${icon(6)}</button><button data-shift="1" aria-label="${t('Next slide','التالي')}">${icon(6)}</button>
</div></div></div></div>
<div class="wrap numbers">${[[c.services.length,'Core services','خدمات أساسية'],[audiences.length,'Property types','أنواع العقارات'],[plans.length,'Care plans','خطط للصيانة'],[1,'Dedicated team','فريق واحد']].map(([num,en,arab])=>`<div><b data-num="${num}">${String(num).padStart(2,'0')}</b><span>${t(en,arab)}</span></div>`).join('')}</div>
<section class="wrap" id="expertise">
<div class="row"><div>${head(t('Our services','خدماتنا'),t('How can we help?','كيف يمكننا مساعدتك؟'))}</div><a class="link" href="/services">${t('Explore the villa','استكشف الفيلا')} ${icon(6)}</a></div>
${c.offer?'<p class="promo">'+esc(c.offer)+'</p>':''}
<div class="grid">${c.services.map(serviceCard).join('')}</div></section>
<div class="pale"><section class="wrap" id="transform">${head(t('Before & after','قبل وبعد'),t('See the difference','شاهد الفرق'))}<p>${!c.comparisons.length?sample+' · ':''}${t('Drag the handle to compare.','اسحب المقبض للمقارنة.')}</p><div class="pair">${pairs.map(pair=>`<article><div class="compare" dir="ltr"><img loading="lazy" src="${src(pair.after)}" alt="${t('After','بعد')}"><img loading="lazy" class="original" src="${src(pair.before)}" alt="${t('Before','قبل')}"><span>${t('Before','قبل')}</span><span>${t('After','بعد')}</span><i></i><input type="range" min="0" max="100" value="50" aria-label="${esc(pair.name)}" oninput="this.parentNode.style.setProperty('--pos',this.value+'%')"></div><h3>${esc(pair.name)}</h3></article>`).join('')}</div></section></div>
<section class="wrap clients">${head(t('Who we serve','من نخدم'),t('Care for every kind of space','عناية بكل مساحة'))}<div class="four">${audiences.map(([e,a,d,b],i)=>`<a href="/quote?property=${encodeURIComponent(e)}"><small>0${i+1} &nbsp; /</small><h3>${t(e,a)} ↗</h3><p>${t(d,b)}</p></a>`).join('')}</div></section>
<div class="pale"><section class="wrap">${head(t('How it works','خطوات العمل'),t('From request to handover','من الطلب إلى التسليم'))}<div class="four steps">${[['Tell us what you need','أرسل طلبك'],['Review the quote','راجع عرض السعر'],['Schedule the work','حدّد الموعد'],['Check the result','استلم العمل']].map((x,i)=>`<div><b>0${i+1}</b><h3>${t(...x)}</h3></div>`).join('')}</div></section></div>
<section class="wrap" id="plans">${head(t('Planned care','العناية الدورية'),t('Annual maintenance plans','خطط صيانة سنوية'))}<p>${t('Suggested schedules. Your quotation confirms the scope, visits and price.','مواعيد مقترحة. يؤكد عرض السعر نطاق العمل والزيارات والتكلفة.')}</p><div class="grid">${plans.map(([e,a,n,d,b],i)=>`<article class="plan ${i===1?'dark':''}"><h3>${t(e,a)}</h3><p>${t(d,b)}</p><b>${n}</b> ${t('visits per year','زيارات سنوياً')}<hr>${quote(t('Request plan','اطلب الخطة'),'?plan='+encodeURIComponent(c.plans[i].name))}</article>`).join('')}</div></section>
<section class="wrap" id="work">${head(t('Our portfolio','أعمالنا'),c.projects.length?t('Recent projects','أحدث المشاريع'):t('Service gallery','معرض الخدمات'))}${c.projects.length?'':'<p>'+sample+'</p>'}<div class="line filters"><button aria-pressed="true" data-filter="">${t('All','الكل')}</button>${cat.map(x=>`<button aria-pressed="false" data-filter="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="grid portfolio">${projects.map(x=>`<button data-cat="${esc(x.category)}" data-info="${esc(x.desc)}"><img loading="lazy" src="${src(x.photo)}" alt="${esc(x.name)}"><span>${esc(x.name)} &nbsp; ↗</span></button>`).join('')}</div><dialog><button aria-label="Close" onclick="this.parentNode.close()">×</button><img alt=""><h3></h3><p></p></dialog></section>
${estimateUI(c,t,service)}
<section class="wrap" id="reviews"><div class="row"><div>${head(t('Customer reviews','آراء العملاء'),t('What our clients say','ماذا يقول عملاؤنا'))}</div><button class="dark" id="pause">${t('Pause','إيقاف')}</button></div>${c.reviews.length?'':'<p>'+t('Sample reviews for layout preview','آراء تجريبية لمعاينة التصميم')+'</p>'}</section>
<div class="moving" dir="ltr">${group(reviews.map(r=>`<article dir="${ar?'rtl':'ltr'}"><b>${'★'.repeat([1,2,3,4,5].includes(+r.stars)?+r.stars:5)}</b><p>“${esc(r.desc)}”</p><strong>${esc(r.name)}</strong></article>`).join(''))}</div>
<div class="tape end">${group((c.brands?c.brands.split('|'):c.services.map(service)).map(x=>'<span>✦ &nbsp; '+esc(x)+'</span>').join(''))}</div>
<div class="banner bottom"><div class="wrap row"><div><h2>${t('Ready to start your project?','جاهز لبدء مشروعك؟')}</h2><p>${t('Send us your requirements for a free quotation.','أرسل احتياجاتك للحصول على عرض سعر مجاني.')}</p></div><div class="line">${quote(t('Free Quote','عرض مجاني'))}<a class="btn outline" href="/contact">${t('Contact us','تواصل معنا')}</a></div></div></div>
<div class="dock"><button id="up" class="dark" aria-label="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>${phone?`<a href="tel:+${phone}" aria-label="Call">☎</a>`:''}${wa?`<a href="https://wa.me/${wa}" aria-label="WhatsApp">${icon(9)}</a>`:''}</div>
<script>(${interact.toString()})(${ar})</script>`
}


function estimateUI(c,t,service){
return `<div class="dark" id="estimate"><section class="wrap split"><div>${(''+'<div class="eyebrow">'+t('Cost estimator','حاسبة التكلفة')+'</div>')}<h2>${t('Plan your budget','خطط لميزانيتك')}</h2><p>${t('Choose a service, property and quantity for a rough budget. We confirm the final price after reviewing your request.','اختر الخدمة ونوع العقار والكمية لتقدير التكلفة. نؤكد السعر النهائي بعد مراجعة طلبك.')}</p><a class="btn outline" id="request" href="/quote">${t('Request exact quote','طلب عرض دقيق')} ${icon(6)}</a></div>
<div class="panel"><label>${t('Service','الخدمة')}<select id="job">${c.services.map(x=>`<option value="${esc(x.slug)}" data-name="${esc(x.name)}" data-rate="${Number(x.rate)>0?Number(x.rate):[95,85,80,350,12,150][x.icon]||100}" data-demo="${!(Number(x.rate)>0)}" data-unit="${esc(x.unit)||['unit','point','fixture','unit','sqm','sqm'][x.icon]||'unit'}">${service(x)}</option>`).join('')}</select></label>
<label>${t('Property','العقار')}<select id="property">${[['Villa','فيلا'],['Apartment','شقة'],['Office','مكتب'],['Shop','متجر'],['Warehouse','مستودع']].map(([v,a])=>`<option value="${v}">${t(v,a)}</option>`).join('')}</select></label>
<label id="units"></label><input aria-label="Quantity" id="qty" type="range" min="1" max="30" value="2">
<label><input type="checkbox" id="material"> ${t('Include materials','شامل المواد')}</label><hr><output dir="ltr" id="result"></output><small id="disclaimer"></small><button id="pdf">${t('Download PDF','تنزيل PDF')} ↓</button></div></section></div>`}
function interact(ar){
const $=id=>document.getElementById(id),all=s=>document.querySelectorAll(s),t=(e,a)=>ar?a:e
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const photos=all('.backdrops img'),features=all('.reel-link'),dots=all('[data-slide]'),reel=document.querySelector('.reel-card')
let active=0,playing=!reduced,timer
function tickReel(){
 clearTimeout(timer)
 if(playing&&!document.hidden&&reel.getBoundingClientRect().bottom>0)timer=setTimeout(()=>{showSlide(active+1)},8000)
}
function showSlide(n){
 active=(n+photos.length)%photos.length
 photos.forEach((img,i)=>{
   img.classList.toggle('showing',i===active)
   features[i].hidden=i!==active
   dots[i].setAttribute('aria-pressed',String(i===active))
 })
 tickReel()
}
function setPlayback(value){
 playing=value
 $('reel-stop').dataset.playing=String(playing)
 $('reel-stop').setAttribute('aria-label',playing?t('Pause slideshow','إيقاف العرض'):t('Play slideshow','تشغيل العرض'))
 $('reel-stop').querySelector('path').setAttribute('d',playing?'M5 3h3v14H5zM12 3h3v14h-3z':'M5 3L17 10 5 17Z')
 tickReel()
}
dots.forEach(b=>b.onclick=()=>{setPlayback(false);showSlide(+b.dataset.slide)})
all('[data-shift]').forEach(b=>b.onclick=()=>{setPlayback(false);showSlide(active+Number(b.dataset.shift))})
$('reel-stop').onclick=()=>setPlayback(!playing)
reel.addEventListener('focusin',e=>{if(e.target.matches('.reel-link'))setPlayback(false)})
document.addEventListener('visibilitychange',tickReel)
new IntersectionObserver(([entry])=>{if(entry.isIntersecting)tickReel();else clearTimeout(timer)}).observe(reel)
setPlayback(playing)
const progress=()=>{document.documentElement.style.setProperty('--read',(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%');$('up').hidden=scrollY<500;document.querySelector('header').classList.toggle('solid',scrollY>24)}
addEventListener('scroll',progress,{passive:true});progress()
const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(!isIntersecting)return;io.unobserve(target);let start=performance.now();function tick(now){let pct=Math.min(1,(now-start)/1300);target.textContent=String(Math.round(Number(target.dataset.num)*(1-(1-pct)**2))).padStart(2,'0');if(pct<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}))
if(!reduced)all('[data-num]').forEach(el=>io.observe(el))
let paused=reduced
function play(){document.querySelector('.moving .roll').style.animationPlayState=paused?'paused':'running';$('pause').textContent=paused?t('Play','تشغيل'):t('Pause','إيقاف')}
$('pause').onclick=()=>{paused=!paused;play()};play()
all('[data-filter]').forEach(btn=>btn.onclick=()=>{all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));all('[data-cat]').forEach(el=>el.hidden=!!btn.dataset.filter&&el.dataset.cat!==btn.dataset.filter)})
let modal=document.querySelector('dialog')
all('[data-cat]').forEach(b=>b.onclick=()=>{modal.querySelector('img').src=b.querySelector('img').src;modal.querySelector('h3').textContent=b.querySelector('img').alt;modal.querySelector('p').textContent=b.dataset.info;modal.showModal()})
let report
function calc(reset){
const job=$('job').selectedOptions[0],{unit,rate,demo,name}=job.dataset,property=$('property').value,material=$('material').checked
if(reset){$('qty').max=unit==='sqm'?1000:50;$('qty').value=unit==='sqm'?100:2}
const qty=+$('qty').value,lo=Math.round(qty*rate*(['Office','Shop','Warehouse'].includes(property)?1.2:1)*(material?1.5:1)),hi=Math.round(lo*1.3)
$('units').textContent=t('Quantity','الكمية')+' · '+qty+' '+t(unit+(qty>1&&unit!=='sqm'?'s':''),{sqm:'م²',point:'نقطة',unit:'وحدة',fixture:'قطعة'}[unit])
$('result').textContent='AED '+lo.toLocaleString('en')+' – '+hi.toLocaleString('en')
$('disclaimer').textContent=demo==='true'?t('Sample rates only. This is not a quotation.','أسعار توضيحية فقط وليست عرض سعر.'):t('Indicative range only.','تقدير أولي فقط.')
report=[demo==='true'?'SAMPLE RATES  /  FOR ILLUSTRATION ONLY':'BUDGET ESTIMATE',name,property,qty+' '+unit+(qty>1&&unit!=='sqm'?'s':''),'Materials: '+(material?'included':'excluded'),'AED '+lo+' - '+hi,'Subject to inspection. Not a binding quotation.']
$('request').href='/quote?service='+encodeURIComponent(job.value)+'&details='+encodeURIComponent(report.slice(0,6).join(' / '))}
for(let id of ['job','qty','property','material'])$(id).oninput=()=>calc(id==='job')
calc(true)
$('pdf').onclick=()=>{
const lines=['AL FAHEEM    /    TECHNICAL SERVICES',...report].map(v=>v.replace(/[^a-zA-Z0-9.,: /-]/g,' '))
const stream='0.008 0.024 0.09 rg 0 717 595 125 re f\n0.784 0.063 0.18 rg 0 711 595 6 re f\n'+lines.map((v,i)=>`BT ${i===0?'1 1 1':i===6?'0.784 0.063 0.18':'0.04 0.12 0.22'} rg /F ${i===6?26:i===0?21:14} Tf 42 ${i===0?767:690-i*51} Td (${v}) Tj ET`).join('\n')+'\n'
const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count 1 /Kids [3 0 R] >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream']
let pdf='%PDF-1.4\n',index='xref\n0 6\n0000000000 65535 f \n'
objects.forEach((o,i)=>{index+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+o+'\nendobj\n'})
pdf+=index+'trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n'+pdf.length+'\n%%EOF\n'
let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));link.download='Al-Faheem-Estimate.pdf';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)}
}


function footerExtras(c,ar){
const t=(a,b)=>ar?b:a
return `<div class="footgrid"><div><h3>${t('Our services','خدماتنا')}</h3>${c.services.map(x=>`<a href="${url(x)}">${esc(ar?x.nameAr||['صيانة التكييف','الكهرباء','السباكة','المبرّدات','الدهان','التجديد'][x.icon]||x.name:x.name)}</a>`).join('')}</div>
<div><h3>${t('Quick links','روابط سريعة')}</h3>${[['plans','Care plans','الخطط'],['transform','Before & after','قبل وبعد'],['work','Gallery','المعرض'],['estimate','Cost estimator','تقدير التكلفة'],['reviews','Reviews','الآراء']].map(([id,a,b])=>`<a href="#${id}">${t(a,b)}</a>`).join('')}${c.email?`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:''}</div>
<form id="news"><h3>${t('Project updates','أخبار المشاريع')}</h3><p>${t('Sign up for occasional project news and offers by email.','اشترك لتلقي أخبار المشاريع والعروض عبر البريد الإلكتروني.')}</p><input aria-label="Email" type="email" autocomplete="email" required placeholder="${t('Email address','البريد الإلكتروني')}"><button>${t('Subscribe','اشترك')} →</button><output aria-live="polite"></output></form></div>
<script>document.querySelector('#news').onsubmit=async function(e){e.preventDefault();let b=this.querySelector('button'),out=this.querySelector('output');b.disabled=true;try{const r=await fetch('/newsletter',{method:'POST',body:JSON.stringify({email:this.querySelector('input').value})});if(!r.ok)throw Error();this.reset();out.textContent='${t('Thank you for signing up.','شكراً لاشتراكك.') }'}catch{out.textContent='${t('Please check your email and try again.','تحقق من بريدك وحاول مجدداً.') }'}finally{b.disabled=false}}</script>`}

