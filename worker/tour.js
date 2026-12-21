// Static first frame remains usable when 3D is unavailable.
function tour(c,ar,service){
 const t=(a,b)=>ar?b:a
 const anchors={'ac-maintenance':[26,23],electrical:[20,59],plumbing:[68,67],chiller:[64,13],painting:[59,35],renovation:[43,57]}
 const tools=c.services.map((s,i)=>({s,i,xy:anchors[s.slug]})).filter(x=>x.xy)
 if(!tools.length)return ''
 return `<section class="wrap model-tour" id="villa">
 <div class="tour-header"><div class="eyebrow">${t('Interactive villa','الفيلا التفاعلية')}</div><h2>${t('Explore by room','استكشف الغرف')}</h2><p>${t('Select a point on the villa to see the work we cover.','اختر نقطة في الفيلا لاستكشاف الخدمة المناسبة.')}</p></div>
 <div class="tour-media">
 <div class="tour-view" dir="ltr">
 <img src="/villa.webp" alt="${t('Two-storey villa showing the rooms and roof','فيلا بطابقين وغرف وسطح')}" width="1536" height="1024" loading="lazy">
 ${tools.map(({s,i,xy},n)=>`<button class="point" data-key="${s.slug}" data-scene="${n}" style="left:${xy[0]}%;top:${xy[1]}%" aria-label="${service(s)}" aria-pressed="${!n}">${String(i+1).padStart(2,'0')}</button>`).join('')}
 </div>
 <div class="model-toolbar" hidden><button data-home>${t('Reset view','إعادة العرض')}</button><button data-day aria-pressed="false">${t('Night view','عرض ليلي')}</button><button data-rotate aria-pressed="false">${t('Auto rotate','تدوير تلقائي')}</button></div>
 <div class="drag-hint" hidden>↔ &nbsp; ${t('Drag to rotate','اسحب للتدوير')}</div>
 </div>
 <div class="tour-choices"><div class="trade-select">${tools.map(({s},n)=>`<button data-scene="${n}" aria-pressed="${!n}">${service(s)}</button>`).join('')}</div>
 <div aria-live="polite">${tools.map(({s},n)=>`<article data-service="${s.slug}" ${n?'hidden':''}><h3>${icon(s.icon)} ${service(s)}</h3><p>${esc(ar?s.descAr||tradeData[s.icon]?.[1]||s.desc:s.desc)}</p><a href="${url(s)}" class="link">${t('Service details','تفاصيل الخدمة')} ${icon(6)}</a></article>`).join('')}</div>
 </div></section>`
}
