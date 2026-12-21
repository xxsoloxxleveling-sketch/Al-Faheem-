
const tradeData=[
['صيانة التكييف','تنظيف وفحص وحدات التكييف لتحسين تدفق الهواء والتبريد.','تنظيف الفلاتر والملفات|فحص خطوط التصريف|اختبار التبريد وتدفق الهواء','How many AC units should I include?','Count each indoor unit you want serviced. Mention the type of system, which rooms feel warm and whether you have noticed dripping or unusual noise.','كم وحدة تكييف أذكر في الطلب؟','اذكر عدد الوحدات الداخلية ونوع النظام والغرف التي تعاني من ضعف التبريد أو تسرب المياه.','Split AC servicing','صيانة وحدات التكييف'],
['الكهرباء','فحص الأعطال وتحديث الإنارة والمقابس للمنازل والمكاتب.','تشخيص الأعطال|استبدال المفاتيح والمقابس|تركيب وحدات الإنارة','What information helps with a lighting quote?','List the rooms and number of fittings. Tell us whether existing fixtures are being replaced or new points are needed, and who will supply the lights.','ما المعلومات اللازمة لتسعير الإنارة؟','اذكر عدد المصابيح والغرف وهل تحتاج لنقاط جديدة أم لاستبدال المصابيح الحالية ومن سيوفرها.','Lighting and power','الإنارة والطاقة'],
['السباكة','إصلاح التسربات ومشاكل التصريف في المطابخ والحمامات.','كشف التسربات|استبدال الصنابير والتجهيزات|تنظيف المصارف','Can I request several repairs in one visit?','Yes. List each affected fixture and room. Note whether the issue is continuous or intermittent so the team can plan the visit.','هل يمكن طلب عدة إصلاحات في زيارة واحدة؟','نعم. اذكر كل غرفة والتجهيزات المتأثرة وما إذا كانت المشكلة مستمرة أو متقطعة.','Kitchen plumbing','سباكة المطابخ'],
['المبرّدات','صيانة وقائية لأنظمة المياه المبرّدة في المباني.','فحص أداء النظام|تنظيف الملفات والمصافي|فحص المضخات والصمامات','How do we plan around building operations?','Share the unit model, plant location, access rules and permitted downtime. We can then discuss a maintenance window with the facilities team.','كيف ننسّق الصيانة مع تشغيل المبنى؟','أرسل طراز الوحدة وموقعها وشروط الدخول وفترة التوقف المتاحة لتنسيق الموعد مع إدارة المبنى.','Rooftop chiller plant','محطة تبريد على السطح'],
['الدهان','تجهيز الأسطح وتجديد الجدران والأسقف بلمسة مناسبة لكل غرفة.','إصلاح الأسطح|الدهان الداخلي والخارجي|اللمسات الأخيرة قبل التسليم','What affects the painting price?','Wall area, existing damage, ceiling height and the chosen finish all affect the estimate. Include room sizes and tell us if furniture needs protecting.','ما الذي يؤثر على تكلفة الدهان؟','تعتمد التكلفة على مساحة الجدران وحالتها وارتفاع السقف والتشطيب المطلوب. اذكر أبعاد الغرف والأثاث الذي يحتاج إلى حماية.','Interior repaint','تجديد الدهان الداخلي'],
['التجديد','تجديد المطابخ والحمامات وتنسيق أعمال التشطيب الداخلي.','تحديث المطابخ والحمامات|الأرضيات والقواطع|التشطيب والتسليم','Can the work be completed in stages?','Describe the rooms in order of priority, your target handover date and whether the property will be occupied. We can discuss a phased scope in your quotation.','هل يمكن تنفيذ المشروع على مراحل؟','حدّد الغرف حسب الأولوية وموعد التسليم وما إذا كان العقار مأهولاً لتحديد مراحل العمل في العرض.','Villa interior renovation','تجديد فيلا']
]

// Coordinates are percentages of each 3:2 illustration.
const serviceScenes=[
{question:['AC type','نوع المكيّف'],options:['Split|Ducted|Central','سبليت|مخفي|مركزي'],parts:[
[31,45,'Filters','الفلاتر','Weak airflow or a dusty smell? Ask for a filter check and tell us which rooms are affected.','إذا كان تدفق الهواء ضعيفاً أو لاحظت رائحة غبار، اطلب فحص الفلاتر وحدّد الغرف المتأثرة.'],
[62,41,'Cooling coil','ملف التبريد','If the fan runs but the room stays warm, a coil inspection can help identify the cause.','إذا كانت المروحة تعمل والغرفة لا تبرد، فقد يساعد فحص ملف التبريد في تحديد السبب.'],
[52,68,'Air outlet','مخرج الهواء','Uneven cooling between rooms? We can check the airflow and temperature at the outlet.','إذا اختلف التبريد بين الغرف، يمكننا فحص تدفق الهواء ودرجة حرارته عند المخرج.']]},
{question:['Property type','نوع العقار'],options:['Apartment|Villa|Office|Shop','شقة|فيلا|مكتب|متجر'],parts:[
[37,45,'Breaker panel','لوحة القواطع','For recurring trips, tell us which rooms lose power and which appliances were running.','إذا تكرر فصل القاطع، اذكر الغرف التي انقطع عنها التيار والأجهزة التي كانت تعمل.'],
[66,67,'Switches & sockets','المفاتيح والمقابس','Replacing sockets or switches? Include the number of points and the finish you prefer.','لاستبدال المفاتيح أو المقابس، اذكر عدد النقاط والتشطيب الذي تفضله.'],
[69,27,'Lighting','الإنارة','For a lighting upgrade, tell us how many fittings you need and whether the locations will change.','لتحديث الإضاءة، اذكر عدد وحدات الإنارة المطلوبة وما إذا كنت تريد تغيير مواقعها.']]},
{question:['Area','المكان'],options:['Kitchen|Bathroom|Utility room|Outdoors','المطبخ|الحمام|غرفة الغسيل|الخارج'],parts:[
[30,25,'Tap & fittings','الصنبور والتجهيزات','A dripping tap or a new fitting? Tell us the fixture type and whether you have a replacement.','إذا كان الصنبور يقطر أو يحتاج إلى استبدال، اذكر نوعه وهل لديك بديل جاهز.'],
[31,64,'Water supply','تغذية المياه','For damp cabinets or low pressure, mention when the problem started and which taps it affects.','إذا لاحظت رطوبة داخل الخزانة أو ضعف الضغط، اذكر متى بدأت المشكلة وأي صنابير تأثرت.'],
[56,63,'Drain trap','مصيدة الصرف','If water drains slowly, let us know whether it affects one basin or several drains.','إذا كان التصريف بطيئاً، أخبرنا هل المشكلة في حوض واحد أم في عدة مصارف.']]},
{question:['Chiller type','نوع المبرّد'],options:['Air-cooled|Water-cooled|Unsure','تبريد بالهواء|تبريد بالماء|غير متأكد'],parts:[
[51,22,'Condenser fans','مراوح المكثف','For unusual noise or vibration, note when it occurs and share the unit model if available.','إذا لاحظت صوتاً أو اهتزازاً غير معتاد، اذكر وقت حدوثه وطراز الوحدة إن توفر.'],
[32,65,'Compressor','الضاغط','For a performance check, include any fault codes and the hours when cooling drops.','لفحص الأداء، أرفق رموز الأعطال وساعات انخفاض التبريد.'],
[74,64,'Pipes & valves','الأنابيب والصمامات','For water circuit maintenance, include the plant location and any restrictions on downtime.','لصيانة دائرة المياه، اذكر موقع المحطة وأي قيود على مدة التوقف.']]},
{question:['Paint finish','تشطيب الدهان'],options:['Matt|Satin|Gloss|Unsure','مطفي|ساتان|لامع|غير متأكد'],parts:[
[26,33,'Wall coverage','مساحة الطلاء','Changing colour? Include the current shade, your new colour and approximate wall dimensions.','لتغيير اللون، اذكر اللون الحالي والجديد والأبعاد التقريبية للجدار.'],
[73,43,'Trim & moulding','الزخارف والحواف','Tell us if door frames, skirting or decorative mouldings need a separate colour or finish.','أخبرنا إن كانت إطارات الأبواب أو الوزرات أو الزخارف تحتاج لوناً أو تشطيباً مختلفاً.'],
[28,76,'Preparation','تجهيز الموقع','Mention cracks, peeling paint and any furniture or flooring that will need protection.','اذكر أي تشققات أو تقشّر في الدهان والأثاث والأرضيات التي تحتاج إلى حماية.']]},
{question:['Project scope','نطاق المشروع'],options:['One room|Several rooms|Full property','غرفة واحدة|عدة غرف|العقار بالكامل'],parts:[
[29,48,'Kitchen','المطبخ','Refreshing cabinets or changing the layout? Mention any appliances or plumbing points that will move.','هل تريد تجديد الخزائن أو تغيير التصميم؟ اذكر الأجهزة أو نقاط السباكة التي ستتغير مواقعها.'],
[77,44,'Feature walls','الجدران المميزة','For fitted shelving, wall panels or lighting, share the wall width and your preferred materials.','للرفوف المدمجة أو ألواح الجدران أو الإنارة، أرسل عرض الجدار والمواد التي تفضلها.'],
[54,68,'Flooring','الأرضيات','For a flooring quote, tell us the approximate area and whether the existing finish needs removal.','لعرض سعر الأرضيات، اذكر المساحة التقريبية وهل تحتاج إلى إزالة الأرضية الحالية.']]}
]

function secondary(c,path,u,s,ar,phone,wa){
const t=(a,b)=>ar?b:a,area=esc(ar&&c.area==='Dubai, UAE'?'دبي، الإمارات':c.area)
const data=x=>tradeData.find((d,i)=>['ac-maintenance','electrical','plumbing','chiller','painting','renovation'][i]===x.slug)
const name=x=>esc(t(x.name,x.nameAr||data(x)?.[0]||x.name)),desc=x=>esc(t(x.desc,x.descAr||data(x)?.[1]||x.desc)),items=x=>t(x.items,x.itemsAr||data(x)?.[2]||x.items).split('|').filter(Boolean)
const photo=x=>data(x)&&x.photo==='/'+x.icon+'.webp'?'/trade'+x.icon+'.webp':src(x.photo)
const num=i=>String(i+1).padStart(2,'0')
const go=(href,label,cls='')=>`<a class="btn ${cls}" href="${esc(href)}">${label} ${icon(6)}</a>`
const quote=x=>go('/quote'+(x?'?service='+encodeURIComponent(x.slug):''),t('Get a Free Quote','اطلب عرضاً مجانياً'))
const title=(a,b)=>`<div class="eyebrow">${a}</div><h2>${b}</h2>`
const hero=(pic,kicker,headline,copy,actions)=>`<div class="panorama"><img src="${pic}" fetchpriority="high" alt=""><div class="wrap"><div class="eyebrow">${kicker}</div><h1>${headline}</h1><p>${copy}</p><div class="line">${actions}</div></div></div>`
const steps=`<div class="pale"><section class="wrap"><div class="eyebrow">${t('How we work','طريقة العمل')}</div><h2>${t('From first call to handover','من أول اتصال حتى التسليم')}</h2><div class="four steps">${[['Describe the work','صف العمل'],['Confirm the quote','اعتمد العرض'],['Choose a date','اختر الموعد'],['Review the result','راجع النتيجة']].map((x,i)=>`<div><b>${num(i)}</b><h3>${t(...x)}</h3></div>`).join('')}</div></section></div>`
const faq=rows=>`<section class="wrap questions"><div>${title(t('Before you book','قبل الحجز'),t('Common questions','أسئلة شائعة'))}</div><div>${rows.map(([a,b],i)=>`<details ${i?'':'open'}><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></section>`
const visit=[t('How do I arrange a visit?','كيف أرتب زيارة؟'),t('Send your area, building type and preferred time through the quotation form. The team will contact you to agree on access and timing.','أرسل المنطقة ونوع العقار والوقت المفضل في نموذج عرض السعر وسيتواصل الفريق لتنسيق الزيارة.')]
const cost=[t('What does the quotation include?','ماذا يتضمن عرض السعر؟'),t('Ask for labour, materials and any access requirements to be listed separately. Agree on the scope and price before scheduling the work.','اطلب تفصيل العمالة والمواد ومتطلبات الدخول. اتفق على نطاق العمل والسعر قبل تحديد الموعد.')]
const all=t('All services','كل الخدمات'),our=t('Our services','خدماتنا')
const heading=x=>{
const text=name(x)
if(ar)return `<em>خدمات</em> ${text}`
if(text==='AC Maintenance')return 'AC <em>Maintenance</em>'
if(!text.includes(' '))return text+' <em>Services</em>'
const at=text.lastIndexOf(' ')
return text.slice(0,at)+' <em>'+text.slice(at+1)+'</em>'}
let out=''
if(path==='/about'){
out=hero(src(c.crew),t('About Al Faheem','عن الفهيم')+' &nbsp; / &nbsp; '+area,t('One team for<br><em>your property.</em>','فريق واحد<br><em>لعقارك.</em>'),t('From a leaking tap to a full renovation, coordinate your maintenance and improvements with one team in Dubai.','من تسريب بسيط إلى تجديد كامل، نسّق أعمال الصيانة مع فريق واحد في دبي.'),go('/services',our)+go('/contact',t('Talk to us','تواصل معنا'),'outline'))
out+=`<div class="wrap numbers">${[[c.services.length,'Core services','خدمات أساسية'],[4,'Property types','أنواع العقارات'],[3,'Care plans','خطط للصيانة'],[1,'Dedicated team','فريق واحد']].map(([n,a,b])=>`<div><b data-count="${n}">${num(n-1)}</b><span>${t(a,b)}</span></div>`).join('')}</div>
<section class="wrap split story"><img loading="lazy" src="${src(c.interior)}" alt=""><div>${title(t('Who we are','من نحن'),t('Built around your space','نهتم بكل تفاصيل مساحتك'))}<p>${t(esc(c.about),esc(c.aboutAr)||'تجمع الفهيم للخدمات الفنية تخصصات متعددة لخدمة الملاك والمستأجرين وفرق إدارة المرافق في دبي. ناقش الأعمال مع فريق واحد واحصل على عرض سعر مفصل.')}</p>${go('/projects',t('Explore the gallery','تصفّح المعرض'))}</div></section>
<div class="dark"><section class="wrap pair values">${[['Our mission','مهمتنا','Make repairs easier to arrange. We bring the right trades together, explain the work and agree on costs before the visit is booked.','نسعى لتسهيل الإصلاحات بتنسيق التخصصات وشرح العمل والاتفاق على التكلفة قبل الحجز.'],['Our vision','رؤيتنا','Help Dubai property owners plan maintenance ahead of time, from routine cooling checks to the next major refurbishment.','نساعد الملاك في دبي على التخطيط المسبق للصيانة من فحص التكييف حتى التجديد الشامل.']].map(([a,b,d,e],i)=>`<article><div class="eyebrow">${num(i)}</div><h2>${t(a,b)}</h2><p>${t(d,e)}</p></article>`).join('')}</section></div>${steps}`
}else if(path==='/services'){
const rooms={'ac-maintenance':[26,22],electrical:[19,59],plumbing:[66,67],chiller:[63,12],painting:[57,33],renovation:[44,55]}
const pick=i=>`data-pick="${i}" aria-controls="trade${i} work${i}" aria-pressed="${!i}"`
out=`<div class="atlas"><div class="wrap showcase">
<div class="tradecopy"><div class="eyebrow">${our} <span>/</span> ${area}</div>
<div aria-live="polite" aria-atomic="true">${c.services.map((x,i)=>`<article id="trade${i}" ${i?'hidden':''}>
<h1>${heading(x)}</h1><p>${desc(x)}</p><div class="line">${quote(x)}${go(url(x),t('View details','التفاصيل'),'outline')}</div></article>`).join('')}</div>
${c.services.length>1?`<div class="flip">
<button data-step="-1" aria-label="${t('Previous service','الخدمة السابقة')}">${icon(6)}</button><button data-step="1" aria-label="${t('Next service','الخدمة التالية')}">${icon(6)}</button>
<div dir="ltr"><b id="currentTrade">01</b><i style="--share:${100/c.services.length}%"></i>${num(c.services.length-1)}</div></div>`:''}</div>
<div class="cutaway"><img src="/villa.webp" alt="${t('Cutaway illustration of a Dubai villa','رسم توضيحي لفيلا في دبي')}" width="1536" height="1024" fetchpriority="high">
${c.services.map((x,i)=>{let pos=Object.hasOwn(rooms,x.slug)&&rooms[x.slug];return pos?`<button class="pin" ${pick(i)} style="left:${pos[0]}%;top:${pos[1]}%" aria-label="${t('Show ','عرض ')}${name(x)}"><span>${name(x)}</span></button>`:''}).join('')}</div>
</div></div>
<div class="wrap trades" role="group" aria-label="${all}">${c.services.map((x,i)=>`<button ${pick(i)}>${icon(x.icon)}${name(x)}</button>`).join('')}</div>
<section class="wrap worklist">${c.services.map((x,i)=>`<article id="work${i}" ${i?'hidden':''}>
<div class="workpic"><img loading="lazy" src="${photo(x)}" alt=""><a href="${url(x)}">${icon(x.icon)} ${name(x)} ${icon(6)}</a></div>
<div>${title(t('Request a quote','اطلب عرض سعر'),t('What do you need?','ما العمل المطلوب؟'))}
${x.price?`<strong>${esc(x.price)}</strong>`:''}
<p>${t('Select a task to add it to your quote request.','اختر المهمة لإضافتها إلى طلب عرض السعر.')}</p>
${items(x).map((a,j)=>`<a class="scopeitem" href="/quote?service=${encodeURIComponent(x.slug)}&amp;details=${encodeURIComponent(a)}"><small>${num(j)}</small><b>${esc(a)}</b>${icon(6)}</a>`).join('')}
</div></article>`).join('')}</section>${steps}${faq([visit,cost])}`
if(!c.services.length)out=hero(src(c.crew),area,our,t('Tell us about the work you need.','أخبرنا عن العمل المطلوب.'),go('/contact',t('Contact us','تواصل معنا')))+faq([visit,cost])
}else if(s){
const info=data(s),sceneNo=tradeData.indexOf(info),scene=serviceScenes[sceneNo]
const parts=scene?.parts||[],tasks=items(s),others=c.services.filter(x=>x!==s)
const pinButton=(p,i)=>`<button class="pin" data-part="${i}" aria-controls="part${i}" aria-pressed="${!i}" style="left:${p[0]}%;top:${p[1]}%"><span>${t(p[2],p[3])}</span></button>`
out=`<div class="atlas detail"><div class="wrap showcase">
<div class="tradecopy"><div class="eyebrow"><a href="/services">${all}</a> <span>/</span> ${area}</div>
<h1>${heading(s)}</h1><p>${desc(s)}</p>
<div class="line">${quote(s)}${go('#scope',t('Choose tasks','اختر المهام'),'outline')}</div>
</div>
${scene?`<div class="cutaway"><img src="/scene${sceneNo}.webp" width="1200" height="800" fetchpriority="high" alt="${name(s)}">${parts.map(pinButton).join('')}</div>`:`<div class="workpic"><img src="${photo(s)}" alt="${name(s)}"></div>`}
</div></div>
${scene?`<div class="wrap explorer" role="group" aria-label="${t('Explore the illustration','استكشف الرسم التوضيحي')}">
<div class="symbol">${icon(s.icon)}</div>
<div class="readout" aria-live="polite" aria-atomic="true">${parts.map((p,i)=>`<div id="part${i}" ${i?'hidden':''}><div><small>${t('Explore','استكشف')} <bdi dir="ltr">${num(i)} / ${num(parts.length-1)}</bdi></small><h2>${t(p[2],p[3])}</h2></div><p>${t(p[4],p[5])}</p></div>`).join('')}</div>
<div class="explore-actions"><button data-turn="-1" aria-label="${t('Previous feature','العنصر السابق')}">${icon(6)}</button><button data-turn="1" aria-label="${t('Next feature','العنصر التالي')}">${icon(6)}</button></div></div>`:''}
<section class="wrap planner" id="scope">
<div>${title(t('Your quotation','عرض السعر'),t('What do you need?','ما العمل المطلوب؟'))}
<p>${t('Choose the work you want included. You can add more details on the next screen.','اختر الأعمال المطلوبة. يمكنك إضافة مزيد من التفاصيل في الصفحة التالية.')}</p>
<div class="workpic"><img src="${photo(s)}" alt="${name(s)}" loading="lazy"><a href="/projects">${t('Explore the gallery','تصفّح المعرض')} ${icon(6)}</a></div></div>
<div class="jobbox">
<div class="jobhead">${icon(s.icon)}<h3>${name(s)}</h3></div>
${s.price?`<strong>${esc(s.price)}</strong>`:''}
<div class="tasklist">${tasks.map((a,i)=>`<label><input type="checkbox" value="${esc(a)}"><span>${icon(8)}</span>${esc(a)}</label>`).join('')}</div>
${scene?`<fieldset><legend>${t(...scene.question)} <span>${t('(optional)','(اختياري)')}</span></legend>
${t(...scene.options).split('|').map(option=>`<button aria-pressed="false" data-option="${t(...scene.question)}: ${option}">${option}</button>`).join('')}</fieldset>`:''}
<div class="jobfoot"><output aria-live="polite"></output>${go('/quote?service='+encodeURIComponent(s.slug),t('Continue to quote','متابعة طلب السعر'))}</div>
</div></section>
<div class="pale processfaq"><section class="wrap"><div class="timeline">
${title(t('How we work','طريقة العمل'),t('What happens next?','ما الخطوة التالية؟'))}
${[[t('Tell us about the job','أخبرنا عن العمل'),t('Include your area and a convenient time to reach you.','اذكر منطقتك والوقت المناسب للتواصل.')],[t('Review the quote','راجع عرض السعر'),t('Agree on the scope, materials and cost before booking.','اتفق على الأعمال والمواد والتكلفة قبل الحجز.')],[t('Arrange a visit','نسّق الزيارة'),t('Confirm access and timing, then review the work with our team.','أكد الموعد وإمكانية الدخول ثم راجع العمل مع فريقنا.')]].map(([a,b],i)=>`<div class="phase"><b>${num(i)}</b><div><h3>${a}</h3><p>${b}</p></div></div>`).join('')}</div>
<div class="answers">${title(t('Before you book','قبل الحجز'),t('Common questions','أسئلة شائعة'))}
${[...(info?[[t(info[3],info[5]),t(info[4],info[6])]]:[]),visit,cost].map(([a,b],i)=>`<details ${i?'':'open'}><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></section></div>
${others.length?`<section class="wrap related"><div class="row"><h2>${t('Other services','خدمات أخرى')}</h2><a class="link" href="/services">${all} ↗</a></div>
<div>${others.map(x=>{const n=tradeData.indexOf(data(x));return `<a href="${url(x)}"><img loading="lazy" src="${n<0?photo(x):'/scene'+n+'.webp'}" alt=""><span>${name(x)} ${icon(6)}</span></a>`}).join('')}</div></section>`:''}`
}else if(path==='/projects'){
const real=!!c.projects.length
const list=real?c.projects.map(x=>({...x,photo:src(x.photo)})):c.services.map(x=>({name:data(x)?t(data(x)[7],data(x)[8]):x.name,desc:t(x.desc,x.descAr||data(x)?.[1]||x.desc),category:t(x.name,x.nameAr||data(x)?.[0]||x.name),photo:x.slug==='renovation'?'/interior.webp':photo(x)}))
const filters=[...new Set(list.map(x=>x.category).filter(Boolean))]
const pairs=c.comparisons.length?c.comparisons:[{name:t('Living room renovation','تجديد غرفة المعيشة'),before:'/before0.webp',after:'/after0.webp'},{name:t('AC filter cleaning','تنظيف فلتر المكيف'),before:'/before1.webp',after:'/after1.webp'}]
out=hero(real?list[0].photo:'/interior.webp',t('Al Faheem','الفهيم')+' &nbsp; / &nbsp; '+area,t('Project gallery','معرض المشاريع'),real?t('Explore our work by service or open a photo for project details.','تصفح أعمالنا حسب الخدمة أو افتح الصورة لعرض التفاصيل.'):t('Illustrative examples of our services. These images do not represent completed client projects.','صور توضيحية لخدماتنا وليست صور مشاريع منفذة للعملاء.'),go('#gallery',t('View gallery','تصفّح المعرض'))+go('#compare',t('Before & after','قبل وبعد'),'outline'))
out+=`<section class="wrap" id="gallery">${title(t('Portfolio','معرض الأعمال'),real?t('Recent work','أحدث الأعمال'):t('Service examples','أمثلة الخدمات'))}<div class="filters line"><button aria-pressed="true" data-filter="">${t('All','الكل')}</button>${filters.map(x=>`<button data-filter="${esc(x)}" aria-pressed="false">${esc(x)}</button>`).join('')}</div>
<div class="grid portfolio">${list.map(x=>`<button data-cat="${esc(x.category)}" data-info="${esc([x.location,x.desc].filter(Boolean).join(' · '))}"><img src="${x.photo}" alt="${esc(x.name)}" loading="lazy"><span>${esc(x.name)} ↗</span></button>`).join('')}</div>
<dialog aria-label="${t('Photo details','تفاصيل الصورة')}"><button aria-label="Close" id="close">×</button><img alt=""><h3></h3><p></p><div class="line" dir="ltr"><button id="prev" aria-label="Previous">←</button><b id="position"></b><button id="next" aria-label="Next">→</button></div></dialog></section>
<div class="pale"><section class="wrap" id="compare">${title(t('Before & after','قبل وبعد'),t('See the difference','شاهد الفرق'))}<p>${c.comparisons.length?'':t('Illustrative examples. ','أمثلة توضيحية. ')}${t('Drag each handle to compare.','اسحب المقبض للمقارنة.')}</p><div class="pair">${pairs.map(x=>`<article><div class="compare" dir="ltr"><img loading="lazy" src="${src(x.after)}" alt=""><img loading="lazy" class="original" src="${src(x.before)}" alt=""><span>${t('Before','قبل')}</span><span>${t('After','بعد')}</span><i></i><input type="range" aria-label="${esc(x.name)}" oninput="this.parentNode.style.setProperty('--pos',this.value+'%')"></div><h3>${esc(x.name)}</h3></article>`).join('')}</div></section></div>`
}else out=contactView(c,u,path==='/quote',phone,wa,t,name,area,go)
return out+`<div class="dock"><button id="up" hidden class="dark" aria-label="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>${phone?`<a href="tel:+${phone}" aria-label="Call">☎</a>`:''}${wa?`<a href="https://wa.me/${wa}" aria-label="WhatsApp">${icon(9)}</a>`:''}</div><script>(${inside.toString()})(${ar})</script>`
}


function contactView(c,u,q,phone,wa,t,name,area,go){
const map=encodeURIComponent(c.map||c.area),params=u.searchParams,pre=[params.get('details'),params.get('plan')&&t('Annual plan: ','الخطة السنوية: ')+params.get('plan'),params.get('property')&&t('Property: ','العقار: ')+params.get('property')].filter(Boolean).join(' · ')
return `<div class="connect"><section class="wrap"><div><div class="eyebrow">${t('Al Faheem Technical Services','الفهيم للخدمات الفنية')}</div>
<h1>${q?t('Get a <em>free quote.</em>','احصل على <em>عرض مجاني.</em>'):t('Let’s <em>talk.</em>','<em>تواصل</em> معنا.')}</h1>
<p>${q?t('Tell us about your property and the work you need. We’ll contact you to confirm the scope and arrange the next step.','أخبرنا عن العقار والأعمال المطلوبة وسنتواصل معك لتأكيد التفاصيل.'):t('Have a question about maintenance or a renovation? Send a message to our Dubai team.','هل لديك سؤال عن الصيانة أو التجديد؟ أرسل رسالة إلى فريقنا في دبي.')}</p>
<a class="method" href="#location">${icon(5)}<span><small>${t('Service area','منطقة الخدمة')}</small>${area}</span> ↘</a>
${[[phone,'tel:+'+phone,t('Call us','اتصل بنا'),'+'+phone],[wa,'https://wa.me/'+wa,'WhatsApp','+'+wa],[c.email,'mailto:'+c.email,t('Email','البريد الإلكتروني'),c.email]].filter(x=>x[0]).map(([,link,label,value])=>`<a class="method" href="${esc(link)}">${icon(6)}<span><small>${label}</small><bdi>${esc(value)}</bdi></span> ↗</a>`).join('')}
<a class="method" href="${q?'/contact':'/quote'}">${icon(6)}<span><small>${q?t('General questions','استفسارات عامة'):t('Planning a project?','تخطط لمشروع؟')}</small>${q?t('Contact us','تواصل معنا'):t('Get a free quotation','طلب عرض سعر مجاني')}</span> ↗</a></div>
<form id="inquiry"><h2>${q?t('Request details','تفاصيل الطلب'):t('Send us a message','أرسل رسالة')}</h2>
<div class="inputs"><label>${t('Full name','الاسم الكامل')} *<input name="name" required maxlength="100" autocomplete="name"></label><label>${t('Phone number','رقم الهاتف')} *<input type="tel" name="phone" required minlength="7" maxlength="25" dir="ltr" placeholder="+971" autocomplete="tel"></label>
<label>${t('Email (optional)','البريد الإلكتروني (اختياري)')}<input name="email" type="email" maxlength="180" autocomplete="email"></label>
<label>${t('Service','الخدمة')}${q?' *':''}<select name="service" ${q?'required':''}><option value="">${q?t('Choose a service','اختر الخدمة'):t('General inquiry','استفسار عام')}</option>${c.services.map(x=>`<option value="${esc(x.name)}" ${x.slug===params.get('service')?'selected':''}>${name(x)}</option>`).join('')}</select></label></div>
${q?`<fieldset class="extras"><legend>${t('Add other services','أضف خدمات أخرى')}</legend>${c.services.map(x=>`<label><input type="checkbox" value="${esc(x.name)}"><span>${name(x)}</span></label>`).join('')}</fieldset>
<div class="inputs"><label>${t('Area or building','المنطقة أو المبنى')}<input name="area" maxlength="95" placeholder="${t('e.g. Dubai Marina','مثال: دبي مارينا')}"></label>
<label>${t('Preferred visit date','تاريخ الزيارة المفضل')}<input name="preferred" type="date"></label></div>`:''}
<label>${q?t('Work details','تفاصيل العمل'):t('Message','الرسالة')} *<textarea name="message" placeholder="${t('Include your area and a convenient time to reach you.','اذكر منطقتك والوقت الأنسب للتواصل.')}" required maxlength="2300">${esc(pre)}</textarea></label>
${q?`<div id="recap" aria-live="polite"></div><small>${t('We’ll confirm availability before booking a visit.','سنؤكد الموعد المتاح قبل حجز الزيارة.')}</small>`:''}
<button>${q?t('Request free quotation','طلب عرض سعر مجاني'):t('Send message','أرسل الرسالة')} ${icon(6)}</button><output aria-live="polite"></output></form></section></div>
<section class="wrap location" id="location"><div class="row"><div><div class="eyebrow">${c.map?t('Location','الموقع'):t('Service area','منطقة الخدمة')}</div><h2>${c.map?esc(c.map):area}</h2></div>${go('https://www.google.com/maps/search/?api=1&query='+map,t('Open Google Maps','افتح الخرائط'),'dark')}</div><iframe title="Service area map" loading="lazy" height="330" src="https://maps.google.com/maps?q=${map}&amp;z=${c.map?15:10}&amp;output=embed"></iframe></section>`}
function inside(ar){
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const update=()=>{document.documentElement.style.setProperty('--read',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%');$('#up').hidden=scrollY<480}
addEventListener('scroll',update,{passive:true});update()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
let io=new IntersectionObserver(entries=>entries.forEach(({target, isIntersecting})=>{if(!isIntersecting)return;io.unobserve(target);let start=performance.now();function tick(now){let p=Math.min(1,(now-start)/1050);target.textContent=String(Math.round(Number(target.dataset.count)*(1-(1-p)**2))).padStart(2,'0');if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}))
all('[data-count]').forEach(x=>io.observe(x))}
const picks=all('[data-pick]'),trades=all('.trades button')
let current=0
function selectTrade(n){
current=(n+trades.length)%trades.length
picks.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.pick===current)))
trades.forEach((b,i)=>{for(const id of b.getAttribute('aria-controls').split(' '))document.getElementById(id).hidden=i!==current})
if($('#currentTrade')){
$('#currentTrade').textContent=String(current+1).padStart(2,'0')
$('.flip i').style.setProperty('--share',(current+1)*100/trades.length+'%')
}}
picks.forEach(b=>b.onclick=()=>selectTrade(+b.dataset.pick))
all('[data-step]').forEach(b=>b.onclick=()=>selectTrade(current+Number(b.dataset.step)))
trades.forEach(b=>b.onkeydown=e=>{
if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
e.preventDefault()
selectTrade(Number(b.dataset.pick)+(e.key==='ArrowRight'?1:-1)*(ar?-1:1))
trades[current].focus()
}})
const markers=all('[data-part]')
if(markers.length){
let active=0
function showPart(n){
active=(n+markers.length)%markers.length
markers.forEach((button,i)=>{
button.setAttribute('aria-pressed',String(i===active))
document.getElementById(button.getAttribute('aria-controls')).hidden=i!==active
})
}
markers.forEach(button=>button.onclick=()=>showPart(+button.dataset.part))
all('[data-turn]').forEach(button=>button.onclick=()=>showPart(active+Number(button.dataset.turn)))
const shift=delta=>showPart(active+delta*(ar?-1:1))
const panel=$('.explorer')
panel.onkeydown=e=>{
if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
e.preventDefault()
shift(e.key==='ArrowRight'?1:-1)
}}
let origin
panel.addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null},{passive:true})
panel.addEventListener('touchend',e=>{
if(!origin)return
const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY
origin=null
if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)shift(dx<0?1:-1)
},{passive:true})
}
const box=$('.jobbox')
if(box){
const fields=all('.tasklist input'),options=all('[data-option]')
const links=()=>all('.detail a.btn[href^="/quote"],.jobfoot a,.banner a[href^="/quote"],.quickbar a[href^="/quote"],header a.btn[href^="/quote"]')
const base=new URL($('.jobfoot a').href)
function updateJob(){
const tasks=fields.filter(el=>el.checked).map(el=>el.value),selected=options.find(el=>el.getAttribute('aria-pressed')==='true')
const details=[...tasks,selected?.dataset.option].filter(Boolean).join(' · ')
const dest=new URL(base)
if(details)dest.searchParams.set('details',details)
links().forEach(a=>a.href=dest.href)
$('.jobfoot output').textContent=tasks.length?(ar?'المهام المحددة '+tasks.length:tasks.length+(tasks.length===1?' task selected':' tasks selected')):''
}
fields.forEach(el=>el.onchange=updateJob)
options.forEach(el=>el.onclick=()=>{
const toggle=el.getAttribute('aria-pressed')!=='true'
options.forEach(x=>x.setAttribute('aria-pressed',String(x===el&&toggle)))
updateJob()
})
updateJob()
addEventListener('DOMContentLoaded',updateJob)
addEventListener('pageshow',updateJob)
}
let filters=all('[data-filter]'),photos=all('[data-cat]'),dlg=$('dialog')
if(dlg){
let index=0,visible=photos
filters.forEach(b=>b.onclick=()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));photos.forEach(x=>x.hidden=!!b.dataset.filter&&b.dataset.filter!==x.dataset.cat);visible=photos.filter(x=>!x.hidden)})
function view(i){index=(i+visible.length)%visible.length;const item=visible[index],pic=item.querySelector('img');$('dialog img').src=pic.src;$('dialog img').alt=pic.alt;$('dialog h3').textContent=pic.alt;$('dialog p').textContent=item.dataset.info;$('#position').textContent=(index+1)+' / '+visible.length;$('#prev').hidden=$('#next').hidden=visible.length===1;if(!dlg.open)dlg.showModal()}
photos.forEach(b=>b.onclick=()=>view(visible.indexOf(b)))
$('#close').onclick=()=>dlg.close();$('#prev').onclick=()=>view(index-1);$('#next').onclick=()=>view(index+1)
dlg.onkeydown=e=>{if(e.key==='ArrowLeft')view(index-1);if(e.key==='ArrowRight')view(index+1)}
let start;dlg.ontouchstart=e=>start=e.touches[0].clientX;dlg.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)view(index+(dx<0?1:-1))}}
let f=$('#inquiry')
const multi=$('.extras')
function draft(){
 const values=Object.fromEntries(new FormData(f))
 if(!multi)return values
 const options=all('.extras input').filter(x=>x.checked&&!x.disabled)
 const service=[values.service,...options.map(x=>x.value)].filter(Boolean).join(' + ')
 const message=[values.area&&'Area: '+values.area,values.preferred&&'Preferred date: '+values.preferred,values.message].filter(Boolean).join('\n')
 return {service,name:values.name,email:values.email,phone:values.phone,message}
}
if(multi){
 const day=f.elements.preferred
 day.min=new Date(Date.now()+4*3600*1000).toISOString().slice(0,10)
 function sync(){
   const main=f.elements.service
   const names=main.value?[main.selectedOptions[0].textContent]:[]
   all('.extras input').forEach(x=>{
    x.disabled=x.value===main.value
    if(x.disabled)x.checked=false
    x.parentElement.hidden=x.disabled
    if(x.checked)names.push(x.nextElementSibling.textContent)
   })
   $('#recap').textContent=names.join(' + ')
 }
 f.addEventListener('input',sync);f.addEventListener('reset',()=>queueMicrotask(sync));sync()
}
if(f)f.onsubmit=async e=>{e.preventDefault();const out=$('#inquiry output'),b=$('#inquiry button'),q=location.pathname==='/quote';b.disabled=true;out.textContent=ar?'جارٍ الإرسال…':'Sending…'
try{let r=await fetch('/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...draft(),type:q?'Quotation':'Contact'})}),msg=await r.text()
if(r.status===403){out.textContent=ar?'معاينة فقط. لم يتم إرسال الطلب.':msg;return}
if(r.ok){out.textContent=ar?'تم استلام طلبك. المرجع '+msg.split(' ').pop():msg;f.reset()}else out.textContent=ar?'تحقق من البيانات وحاول مجدداً.':msg}
catch{out.textContent=ar?'تعذر الاتصال. حاول مجدداً.':'Connection failed. Please try again.'}finally{b.disabled=false}}
}

