const chapters= ['intro','services','compare','story','work','plans','estimate','reviews','coverage']
function tradeImage(x){return x.photo==='/'+x.icon+'.webp'?'/trade'+x.icon+'.webp':src(x.photo)}
function landing(c,ar,wa,phone){
const t=(a,b)=>ar?b:a
const service=x=>esc(ar?x.nameAr||tradeData[x.icon]?.[0]||x.name:x.name)
const head=(a,b)=>`<div class="eyebrow">${a}</div><h2>${b}</h2>`
const quote=(label,params='')=>`<a class="btn" href="/quote${params}">${label} ${icon(6)}</a>`
const slides=[[src(c.hero),t('Home renovation','تجديد المنزل'),'/services/renovation',5],['/hero.webp',t('AC maintenance','صيانة التكييف'),'/services/ac-maintenance',0],[src(c.crew),t('Meet our team','فريقنا'),'/about',5]]
const hero=`<div id="top"></div><div class="showreel"><div class="backdrops">${slides.map(([photo],i)=>`<img class="${i?'':'showing'}" src="${photo}" alt="" fetchpriority="${i?'low':'high'}">`).join('')}</div>
<div class="wrap frame"><div class="pitch"><div class="eyebrow">${t('Property services','خدمات العقارات')} <span>/</span> ${esc(ar&&c.area==='Dubai, UAE'?'دبي، الإمارات':c.area)}</div>
<h1>${esc(t(c.title,c.titleAr||'عقارك.'))} <strong>${esc(t(c.accent,c.accentAr||'خبرتنا.'))}</strong></h1>
<p>${esc(t(c.intro,c.introAr||'صيانة التكييف والكهرباء والسباكة وتجديد المنازل والشركات في دبي.'))}</p>
<div class="line">${quote(t('Get a free quote','عرض سعر مجاني'))}<a class="btn outline" href="${sectionOrder(c).includes('services')?'#expertise':'/services'}">${t('Explore services','استكشف الخدمات')} ${icon(6)}</a></div></div>
<div class="slidefoot"><div class="minis">${slides.map(([photo,label],i)=>`<button data-slide="${i}" aria-label="${label}" aria-pressed="${!i}"><img src="${photo}" alt=""></button>`).join('')}<button id="reel-stop" aria-label="Pause"><svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16"><path/></svg></button></div>
<div class="reel-card">${slides.map(([,title,href,k],i)=>`<a class="reel-link" href="${!href.startsWith('/services/')||c.services.some(s=>url(s)===href)?href:'/services'}" ${i?'hidden':''}><i>${icon(k)}</i><span><small>0${i+1} &nbsp; / &nbsp; 03</small>${title}</span>${icon(6)}</a>`).join('')}</div></div></div></div>
<div class="wrap numbers">${[[c.services.length,'Core services','خدمات أساسية'],[propertyTypes.length,'Property types','أنواع العقارات'],[c.plans.length,'Care plans','خطط صيانة'],[1,'Dedicated team','فريق واحد']].map(([n,a,b])=>`<div><b data-num="${n}">${String(n).padStart(2,'0')}</b><span>${t(a,b)}</span></div>`).join('')}</div>`
const sections={}
const brands=c.brands.split('|').map(x=>x.trim()).filter(Boolean)
const brandStrip=brands.length?`<div class="wrap brand-list"><small>${t('Brands we service','العلامات التي نخدمها')}</small><div>${brands.map(brand=>`<bdi>${esc(brand)}</bdi>`).join('')}</div></div>`:''
sections.intro=`<div class="ivory"><section class="wrap briefing"><div>${head(t('About Al Faheem','عن الفهيم'),t('One team for every room.','فريق واحد لكل غرفة.'))}<p>${esc(t(c.about,c.aboutAr||'ننسق أعمال الصيانة والتجديد للمنازل والمكاتب والمتاجر في دبي.'))}</p><a class="link" href="/about">${t('Meet the team','تعرّف على الفريق')} ↗</a></div><img src="${src(c.interior)}" loading="lazy" alt=""></section>${brandStrip}</div>`
const issues=[['My AC isn’t cooling','المكيف لا يبرد'],['A breaker keeps tripping','القاطع يفصل باستمرار'],['I have a water leak','لديّ تسرب مياه'],['My chiller needs servicing','صيانة المبرد'],['I need fresh paint','أحتاج إلى طلاء'],['I want to renovate','أرغب بالتجديد']]
sections.services=`<section class="wrap" id="expertise"><div class="row"><div>${head(t('Our expertise','خبراتنا'),t('How can we help?','كيف يمكننا مساعدتك؟'))}</div><a class="link" href="/services">${t('Explore the villa','استكشف الفيلا')} ↗</a></div>
${activeOffer(c)?'<p class="promo">'+esc(c.offer)+'</p>':''}
<div class="wings">${c.services.map((x,i)=>`<article class="wing" data-open="${i===0}"><img loading="lazy" src="${tradeImage(x)}" alt=""><button aria-expanded="${i===0}"><small>${String(i+1).padStart(2,'0')}</small><span>${service(x)}</span></button><div ${i?'inert':''}><h3>${service(x)}</h3><p>${esc(t(x.desc,x.descAr||tradeData[x.icon]?.[1]||x.desc))}</p><a href="${url(x)}">${t('View service','تفاصيل الخدمة')} ↗</a> ${quote(t('Quote','عرض'),'?service='+encodeURIComponent(x.slug))}</div></article>`).join('')}</div>
<div class="finder"><div><h3>${t('What’s happening?','ما هي المشكلة؟')}</h3><p>${t('Pick a problem to start a request.','اختر المشكلة لبدء الطلب.')}</p></div><div class="line">${c.services.map(x=>{let issue=t(...issues[x.icon]);return `<a href="/quote?service=${encodeURIComponent(x.slug)}&amp;details=${encodeURIComponent(issue)}">${issue} ↗</a>`}).join('')}<a href="/quote?plan=Custom">${t('Routine care','صيانة دورية')} ↗</a></div></div></section>`
const pairs=c.comparisons.length?c.comparisons:[{name:t('Living room renovation','تجديد غرفة المعيشة'),before:'/before0.webp',after:'/after0.webp'},{name:t('AC filter cleaning','تنظيف فلتر التكييف'),before:'/before1.webp',after:'/after1.webp'}]
sections.compare=`<div class="ivory"><section class="wrap" id="transform"><div class="row"><div>${head(t('Before & after','قبل وبعد'),t('See the difference','شاهد الفرق'))}</div><div class="line">${pairs.map((p,i)=>`<button data-pair="${i}" aria-pressed="${!i}">${esc(p.name)}</button>`).join('')}</div></div>
<p>${c.comparisons.length?'':t('Illustrative examples · ','أمثلة توضيحية · ')}${t('Drag to compare','اسحب للمقارنة')}</p>${pairs.map((p,i)=>`<div class="compare" dir="ltr" ${i?'hidden':''}><img loading="lazy" src="${src(p.after)}" alt=""><img loading="lazy" class="original" src="${src(p.before)}" alt=""><span>${t('Before','قبل')}</span><span>${t('After','بعد')}</span><i></i><input aria-label="${esc(p.name)}" type="range" value="50" oninput="this.parentNode.style.setProperty('--pos',this.value+'%')"></div>`).join('')}</section></div>`
const story=[['/hero.webp','Find the cause','تحديد السبب','Tell us what changed, from a warm room to a new noise. We can arrange a closer look.','أخبرنا بالمشكلة لنرتب الفحص.'],['/trade1.webp','Plan the work','تخطيط العمل','Review the tasks, labour and materials before you approve the quote.','راجع الأعمال والمواد قبل الموافقة.'],[src(c.interior),'Protect the finishes','حماية التشطيبات','Discuss access, surfaces and furniture before work starts.','حدد كيفية حماية الأسطح والأثاث.'],[src(c.crew),'Coordinate the visit','تنسيق الزيارة','Choose a preferred time and tell us about building access or permits.','حدد وقتك المفضل وتصاريح الدخول.'],[src(c.hero),'Walk through together','مراجعة العمل','Check the result with the team and ask about ongoing care.','راجع النتيجة مع الفريق واستفسر عن الصيانة.']]
sections.story=`<section class="wrap journal"><div class="storypic">${story.map(([p],i)=>`<img class="${i?'':'current'}" src="${p}" alt="" loading="lazy">`).join('')}</div><div>${head(t('Why Al Faheem','لماذا الفهيم'),t('From first call to handover','من الاتصال حتى التسليم'))}${story.map(([,a,b,d,r],i)=>`<article data-story="${i}"><small>0${i+1} / 05</small><h3>${t(a,b)}</h3><p>${t(d,r)}</p></article>`).join('')}</div></section>`
if(c.projects.length)sections.work=`<section class="wrap" id="work">${head(t('Our work','أعمالنا'),t('Selected projects','مشاريع مختارة'))}<div class="galleryrail">${c.projects.map((x,i)=>`<a href="/projects/${projectID(x,i)}"><img loading="lazy" src="${src(x.photo)}" alt=""><h3>${esc(x.name)} ↗</h3>${esc(x.location)}</a>`).join('')}</div></section>`
sections.plans=`<div class="ivory"><section class="wrap" id="plans">${head(t('Planned care','الصيانة الدورية'),t('Annual maintenance plans','خطط الصيانة السنوية'))}<p>${t('Suggested schedules. We confirm visits, scope and pricing in your quotation.','نؤكد عدد الزيارات والأعمال والأسعار في عرض السعر.')}</p>
<div class="grid">${c.plans.map((x,i)=>`<article><button class="metal m${i}" aria-pressed="false"><span>AL FAHEEM &nbsp; / &nbsp; 0${i+1}</span><b>${esc(t(x.name,x.nameAr||x.name))}</b><strong>${esc(t(x.desc,x.descAr||x.desc))}</strong><span>${esc(x.visits)} ${t('visits per year','زيارة سنوية')} &nbsp; ↻</span></button>${quote(t('Request plan','اطلب الخطة'),'?plan='+encodeURIComponent(x.name))}</article>`).join('')}</div>
<details><summary>${t('Compare plans','مقارنة الخطط')}</summary>${c.plans.map(x=>`<p>${esc(t(x.name,x.nameAr||x.name))} · ${esc(x.visits)} × ${esc(t(x.desc,x.descAr||x.desc))}</p>`).join('')}${quote(t('Build a custom plan','خطة مخصصة'),'?plan=Custom')}</details></section></div>`
let rated=c.services.filter(x=>Number(x.rate)>0)
if(rated.length)sections.estimate=estimateUI({...c,services:rated},t,service)
if(c.reviews.length){
let group=rows=>{let v=rows.map(r=>`<article dir="${ar?'rtl':'ltr'}"><b>${'★'.repeat(Math.min(5,+r.stars||5))}</b><p>“${esc(r.desc)}”</p><strong>${esc(r.name)}</strong></article>`).join('');return `<div class="roll"><div>${v}</div><div aria-hidden="true">${v}</div></div>`}
sections.reviews=`<section class="wrap" id="reviews"><div class="row"><h2>${t('What our clients say','آراء عملائنا')}</h2><button id="pause">${t('Pause','إيقاف')}</button></div></section><div class="moving" dir="ltr">${group(c.reviews)}${c.reviews.length>2?group([...c.reviews].reverse()):''}</div>`}
sections.coverage=coverage(c,t)
return hero+sectionOrder(c).map(k=>sections[k]||'').join('')+`<div class="banner bottom"><div class="wrap row"><div><h2>${t('Tell us about your property.','أخبرنا عن عقارك.')}</h2><p>${t('Choose the work you need and a preferred visit time.','اختر الخدمة ووقت الزيارة.')}</p></div>${quote(t('Start a request','ابدأ الطلب'))}</div></div>
<div class="dock"><button id="up" hidden aria-label="Back to top" onclick="window.scrollTo(0,0)">↑</button>${phone?`<a href="tel:+${phone}" aria-label="Call">☎</a>`:''}${wa?`<a href="https://wa.me/${wa}" aria-label="WhatsApp">${icon(9)}</a>`:''}</div><script>(${interact.toString()})(${ar})</script>`
}
function activeOffer(c){let d=new Date(Date.now()+14400000).toISOString().slice(0,10);return c.offer&&(!c.offerFrom||d>=c.offerFrom)&&(!c.offerTo||d<=c.offerTo)}
function sectionOrder(c){return [...new Set([...c.layout.split('|'),...chapters])].filter(x=>chapters.includes(x)&&!c.hidden.split('|').includes(x))}
function projectID(x,i){return x.id||'project-'+(i+1)}
function coverage(c,t){
const areas=c.areas.split('|').map(a=>a.trim()).filter(Boolean)
return `<section class="wrap coverage" id="coverage"><div><div class="eyebrow">${t('Service area','منطقة الخدمة')}</div><h2>${esc(c.area)}</h2><p>${t('Choose your community or send your location so we can confirm coverage.','اختر منطقتك أو أرسل موقعك لتأكيد الخدمة.')}</p><input type="search" aria-label="Community" placeholder="${t('Find your community','ابحث عن منطقتك')}" list="areas" maxlength="90"><datalist id="areas">${areas.map(a=>`<option value="${esc(a)}">`).join('')}</datalist><div class="line">${areas.map(a=>`<button>${esc(a)}</button>`).join('')}</div><a class="btn" href="/quote">${t('Request a visit','طلب زيارة')} ↗</a></div><iframe title="${t('Coverage map','خريطة التغطية')}" height="370" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(c.area)}&amp;z=10&amp;output=embed"></iframe></section>`}

function estimateUI(c,t,service){
return `<div class="dark" id="estimate"><section class="wrap split"><div>${(''+'<div class="eyebrow">'+t('Cost estimator','حاسبة التكلفة')+'</div>')}<h2>${t('Plan your budget','خطط لميزانيتك')}</h2><p>${t('Choose a service, property and quantity for a rough budget. We confirm the final price after reviewing your request.','اختر الخدمة ونوع العقار والكمية لتقدير التكلفة. نؤكد السعر النهائي بعد مراجعة طلبك.')}</p><a class="btn outline" id="request" href="/quote">${t('Request exact quote','طلب عرض دقيق')} ${icon(6)}</a></div>
<div class="panel"><label>${t('Service','الخدمة')}<select id="job">${c.services.map(x=>`<option value="${esc(x.slug)}" data-name="${esc(x.name)}" data-rate="${Number(x.rate)>0?Number(x.rate):[95,85,80,350,12,150][x.icon]||100}" data-demo="${!(Number(x.rate)>0)}" data-unit="${esc(x.unit)||['unit','point','fixture','unit','sqm','sqm'][x.icon]||'unit'}">${service(x)}</option>`).join('')}</select></label>
<label>${t('Property','العقار')}<select id="property">${propertyTypes.map(([v,a])=>`<option value="${v}">${t(v,a)}</option>`).join('')}</select></label>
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
function play(){all('.moving .roll').forEach(el=>el.style.animationPlayState=paused?'paused':'running');$('pause').textContent=paused?t('Play','تشغيل'):t('Pause','إيقاف')}
if($('pause')){$('pause').onclick=()=>{paused=!paused;play()};play()}
if(!$('job'))return
all('[data-filter]').forEach(btn=>btn.onclick=()=>{all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));all('[data-cat]').forEach(el=>el.hidden=!!btn.dataset.filter&&el.dataset.cat!==btn.dataset.filter)})
let modal=document.querySelector('dialog')
all('[data-cat]').forEach(b=>b.onclick=()=>{modal.querySelector('img').src=b.querySelector('img').src;modal.querySelector('h3').textContent=b.querySelector('img').alt;modal.querySelector('p').textContent=b.dataset.info;modal.showModal()})
let report
function calc(reset){
const job=$('job').selectedOptions[0],{unit,rate,demo,name}=job.dataset,property=$('property').value,material=$('material').checked
if(reset){$('qty').max=unit==='sqm'?1000:50;$('qty').value=unit==='sqm'?100:2}
const qty=+$('qty').value,lo=Math.round(qty*rate*(['Office','Shop','Commercial building','Restaurant'].includes(property)?1.2:1)*(material?1.5:1)),hi=Math.round(lo*1.3)
$('units').textContent=t('Quantity','الكمية')+' · '+qty+' '+t(unit+(qty>1&&unit!=='sqm'?'s':''),{sqm:'م²',point:'نقطة',unit:'وحدة',fixture:'قطعة'}[unit])
$('result').textContent='AED '+lo.toLocaleString('en')+' – '+hi.toLocaleString('en')
$('disclaimer').textContent=demo==='true'?t('Sample rates only. This is not a quotation.','أسعار توضيحية فقط وليست عرض سعر.'):t('Indicative range only.','تقدير أولي فقط.')
report=[demo==='true'?'SAMPLE RATES  /  FOR ILLUSTRATION ONLY':'BUDGET ESTIMATE',name,property,qty+' '+unit+(qty>1&&unit!=='sqm'?'s':''),'Materials: '+(material?'included':'excluded'),'AED '+lo+' - '+hi,'Subject to inspection. Not a binding quotation.']
$('request').href='/quote?service='+encodeURIComponent(job.value)+'&property='+encodeURIComponent(property)+'&details='+encodeURIComponent([report[0],report[1],...report.slice(3,6)].join(' / '))+(ar?'&lang=ar':'')}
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
<div><h3>${t('Quick links','روابط سريعة')}</h3>${[['plans','Care plans','الخطط'],['transform','Before & after','قبل وبعد'],['work','Gallery','المعرض'],['estimate','Cost estimator','تقدير التكلفة'],['reviews','Reviews','الآراء'],['coverage','Service area','منطقة الخدمة']].filter(([id])=>sectionOrder(c).includes(id==='transform'?'compare':id)&&(id!=='work'||c.projects.length)&&(id!=='reviews'||c.reviews.length)&&(id!=='estimate'||c.services.some(x=>+x.rate>0))).map(([id,a,b])=>`<a href="#${id}">${t(a,b)}</a>`).join('')}${c.email?`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:''}</div>
<form id="news"><h3>${t('Project updates','أخبار المشاريع')}</h3><p>${t('Sign up for occasional project news and offers by email.','اشترك لتلقي أخبار المشاريع والعروض عبر البريد الإلكتروني.')}</p><input aria-label="Email" type="email" autocomplete="email" required placeholder="${t('Email address','البريد الإلكتروني')}"><button>${t('Subscribe','اشترك')} →</button><output aria-live="polite"></output></form></div>
<script>document.querySelector('#news').onsubmit=async function(e){e.preventDefault();let b=this.querySelector('button'),out=this.querySelector('output');b.disabled=true;try{const r=await fetch('/newsletter',{method:'POST',body:JSON.stringify({email:this.querySelector('input').value})});if(!r.ok)throw Error();this.reset();out.textContent='${t('Thank you for signing up.','شكراً لاشتراكك.') }'}catch{out.textContent='${t('Please check your email and try again.','تحقق من بريدك وحاول مجدداً.') }'}finally{b.disabled=false}}</script>`}

