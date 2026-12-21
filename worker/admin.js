
const uiHeaders={'Content-Type':'text/html;charset=UTF-8','Cache-Control':'private,no-store','X-Robots-Tag':'noindex','Referrer-Policy':'same-origin','X-Frame-Options':'SAMEORIGIN'}
function signIn(message='',status=200,change=false){
return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Al Faheem | Admin</title><style>${adminCss}
.gate{background:linear-gradient(135deg,#020617df,#111827ba),url('/dubai.webp') center/cover}.gate section{box-shadow:0 24px 80px #0005}.gate .logo path:first-child{fill:#c8102e}.gate h1{margin:28px 0 12px}.gate button{background:#c8102e;color:white;width:100%;min-height:48px;margin:14px 0;font-size:16px}.gate input{width:100%;margin:6px 0 14px;font-size:16px}.gate a:last-child{display:block;text-align:center;padding:10px}.gate p[role]{color:#a20b28}
</style><body class="gate"><section>${logo}<h1>${change?'Change password':'Admin sign-in'}</h1>
${message?'<p role="alert">'+esc(message)+'</p>':''}
<form action="${change?'/admin/password':'/admin/login'}" method="post">
${change?'':'<label>Username<input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required maxlength="100"></label>'}
<label>${change?'Current password':'Password'}<input type="password" name="password" autocomplete="current-password" maxlength="256" required></label>
${change?'<label>New password (12 characters minimum)<input type="password" name="replacement" autocomplete="new-password" minlength="12" maxlength="256" required></label><label>Confirm new password<input type="password" name="confirm" autocomplete="new-password" required maxlength="256"></label>':''}
<button>${change?'Update password':'Sign in'}</button></form>
<a href="${change?'/admin':'/'}">${change?'Back to dashboard':'Back to website'}</a></section></body></html>`,{status,headers:uiHeaders})}

function consolePage(content,leads){
return new Response(`<!DOCTYPE html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta charset="utf-8"><title>Al Faheem | Website manager</title><style>${adminCss}</style></head>
<body><aside>${logo}<nav id="side"></nav><form class="signout" action="/admin/logout" method="post"><button class="logout">Sign out ↗</button></form></aside>
<main><header><h1 id="title">Overview</h1><a class="view" target="_blank" href="/" rel="noopener">View site ↗</a><span class="avatar">AF</span></header><div id="screen"></div></main><nav id="tabs"></nav>
<dialog><form id="edit"><div class="bar"><h2 id="heading"></h2><button type="button" aria-label="Close" id="exit">×</button></div><div id="fields"></div><div id="err" role="alert"></div><div class="bar"><button type="button" id="cancel">Cancel</button><button class="primary" id="publish">Publish changes</button></div></form></dialog>
<div id="toast" role="status"></div><script>(${manager.toString()})(${JSON.stringify([content,leads.map(l=>({...l,data:JSON.parse(l.data)}))]).replaceAll('<','\\u003c')})</script></body></html>`,{headers:uiHeaders})}
function manager([c,leads]){
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const paths={
home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
inbox:'M2 14l4-10h12l4 10v6H2zM2 14h6l2 3h4l2-3h6',
services:'M4 7h16v14H4zM8 7V3h8v4M4 12h16M10 12v2h4v-2',
projects:'M3 3h18v18H3zM3 17l6-6 4 4 3-3 5 5M16 7h.1v.1H16z',
more:'M4 12h1m7 0h1m6 0h1',pages:'M5 3h14v18H5zM9 8h6M9 12h6M9 16h4',
reviews:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
comparisons:'M3 5h18v14H3zM12 2v20M6 12h3m6 0h3',
settings:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z',
plans:'M3 5h18v16H3zM7 3v5m10-5v5M3 11h18',
plus:'M12 4v16M4 12h16',chev:'M9 6l6 6-6 6',save:'M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6',team:'M4 21v-3a6 6 0 0 1 12 0v3M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M20 7v6m-3-3h6'}
const ico=k=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
Object.assign(paths,{calendar:paths.plans,clients:paths.team,insights:paths.home,design:paths.pages})
const names={calendar:'Calendar',clients:'Customers',insights:'Insights',design:'Homepage',home:'Overview',inbox:'Inquiries',services:'Services',projects:'Projects',comparisons:'Before & after',reviews:'Reviews',plans:'Care plans',pages:'Site content',settings:'Settings',more:'More'}
const singular={projects:'project',reviews:'review',comparisons:'comparison',services:'service',plans:'plan'}
const groups={pages:[['copy','Home & About','Headlines, introduction and company story'],['images','Website photos','Homepage, team, interior and skyline'],['offer','Offers & brands','Special offer and brand strip']],settings:[['contact','Contact & map','Phone, WhatsApp, email and location'],['google','Google setup','Analytics and Search Console']]}
const props={copy:['title','accent','intro','about','titleAr','accentAr','introAr','aboutAr'],images:['hero','crew','interior','skyline'],offer:['offer','offerFrom','offerTo','brands'],contact:['phone','whatsapp','email','area','map','areas'],google:['analytics','verification'],services:['photo','name','slug','icon','desc','items','price','rate','unit','nameAr','descAr','itemsAr'],projects:['photo','name','category','location','duration','problem','desc','materials','feedback','before','after'],reviews:['name','stars','desc'],comparisons:['name','before','after'],plans:['name','visits','desc','nameAr','descAr']}
const labels={duration:'Duration',problem:'Challenge',materials:'Materials',feedback:'Customer feedback',offerFrom:'Start date · Dubai',offerTo:'End date · Dubai',areas:'Confirmed communities (separate with |)',hero:'Featured photo',crew:'Team photo',interior:'Interior photo',skyline:'Skyline background',title:'Headline',accent:'Highlighted line',intro:'Introduction',about:'About the company',offer:'Special offer',brands:'Brands (separate with |)',phone:'Phone with country code',whatsapp:'WhatsApp with country code',email:'Public email',area:'Service area',map:'Map address or coordinates',analytics:'GA4 measurement ID',verification:'Search Console verification token',name:'Name',photo:'Photo',before:'Before photo',after:'After photo',slug:'Page address',icon:'Service icon',desc:'Description',items:'Included work (one per line)',price:'Displayed price or offer',rate:'Base rate in AED',unit:'Billing unit',category:'Gallery category',location:'Location',stars:'Star rating',visits:'Visits per year',client:'Client sign-in email'}
for(const k of Object.keys(labels))labels[k+'Ar']=labels[k]+' · Arabic'
const defaults={hero:'/residence.webp',crew:'/crew.webp',interior:'/interior.webp',skyline:'/dubai.webp'}
const dlg=$('dialog'),form=$('#edit'),screen=$('#screen')
let page='home',search='',filter='All',type='All',dirty=false,busy=false,toastTimer
const fresh=()=>leads.filter(l=>l.status==='New')
function toast(msg){clearTimeout(toastTimer);$('#toast').textContent=msg;toastTimer=setTimeout(()=>$('#toast').textContent='',3500)}
const btn=(action,body,cls='')=>`<button data-go="${action}" class="${cls}">${body}</button>`
const option=(x,y,label=x)=>`<option value="${e(x)}" ${String(y)===String(x)?'selected':''}>${e(label)}</option>`
const tag=l=>`<span class="tag ${l.status==='New'?'new':l.status==='Closed'?'closed':''}">${e(l.status)}</span>`
function lead(l){let d=l.data;return btn('lead:'+l.id,`<span class="initial">${e(d.name.trim().slice(0,1).toUpperCase())}</span><span class="grow"><b>${e(d.name)}</b><small>${e(d.service||d.type)} · AF-${l.id}</small></span>${tag(l)}`,'listrow')}
const blank=(a,b)=>`<div class="empty">${ico(page==='home'?'inbox':page)}<b>${a}</b><small>${b}</small></div>`
const action=(go,key,label,sub='')=>btn(go,`<span class="glyph">${ico(key)}</span><span class="grow"><b>${e(label)}</b>${sub?'<small>'+e(sub)+'</small>':''}</span>${ico('chev')}`,'listrow')
const fast=()=>action('new:projects','projects','Add a project')+action('services','services','Update prices')+action('edit:offer','pages','Edit special offer')+action('edit:contact','settings','Contact details')
function dashboard(){
let n=fresh().length
return `<div class="welcome"><span>AL FAHEEM &nbsp; / &nbsp; TECHNICAL SERVICES</span><h2>${n?n+' new '+(n===1?'inquiry':'inquiries'):'Your inbox is clear'}</h2><p>${n?'Review the latest requests from your website.':'New customer requests will appear here.'}</p>${btn(n?'newleads':'new:projects',n?'Open inbox →':ico('plus')+' Add a project','primary')}</div>
<div class="metrics">${[['inbox','Inquiries',leads.filter(x=>x.data.type!=='Newsletter').length],['services','Services',c.services.length],['projects','Projects',c.projects.length],['reviews','Reviews',c.reviews.length]].map(([k,n,v])=>btn(k,`<span class="glyph">${ico(k)}</span><span><strong>${v}</strong><small>${n}</small></span>`,'metric')).join('')}</div>
<div class="columns"><section><div class="heading"><h2>Recent inquiries</h2>${btn('inbox','View all →','text')}</div>${leads.slice(0,5).map(lead).join('')||blank('No inquiries yet','Contact and quote requests will appear here.')}</section><section><div class="heading"><h2>Quick actions</h2></div>${fast()}</section></div>`}
function inbox(){
const matches=leads.filter(l=>(filter==='All'||filter===l.status)&&(type==='All'||type===l.data.type)&&('AF-'+l.id+' '+Object.values(l.data).join(' ')).toLowerCase().includes(search.toLowerCase()))
$('#results').innerHTML=matches.map(lead).join('')||blank('No matching requests','Try a different search or filter.')}
function listing(k){
const arr=c[k],sing=singular[k]
return `<div class="heading"><p>${arr.length} ${arr.length===1?sing:names[k].toLowerCase()}</p>${k==='plans'?'':btn('new:'+k,ico('plus')+' Add '+sing,'primary')}</div>
<div class="tiles">${arr.map((x,i)=>btn('edit:'+k+':'+i,`${x.photo||x.before?`<img src="${e(x.photo||x.before)}" alt="">`:`<span class="glyph">${ico(k)}</span>`}<span class="grow"><b>${e(x.name)}</b><small>${e(k==='services'?x.price||(x.rate?'AED '+x.rate:'Set price'):k==='reviews'?'★'.repeat(Number(x.stars)||5):k==='plans'?x.visits+' visits / year':x.location||x.category||'Edit photos')}</small></span>${ico('chev')}`,'tile')).join('')}</div>${arr.length?'':blank('No '+names[k].toLowerCase()+' yet','Add your first '+sing+' to replace the illustrative examples.')}`}
function render(k=page){
page=k;$('#title').textContent=names[k];document.title=names[k]+' | Al Faheem'
const main=['home','inbox','services','projects'],other=['design','insights','clients','calendar','comparisons','reviews','plans','pages','settings']
for(let [sel,keys] of [['#side',[...main,...other]],['#tabs',[...main,'more']]])$(sel).innerHTML=keys.map(id=>btn(id,ico(id)+`<span>${id==='inbox'?'Inbox':names[id]}</span>`+(id==='inbox'&&fresh().length?'<sup>'+fresh().length+'</sup>':''),id===k||(id==='more'&&other.includes(k))?'active':'')).join('')
if(k==='home')screen.innerHTML=dashboard()
else if(k==='inbox'){
screen.innerHTML=`<div class="tools"><input type="search" id="search" placeholder="Search name, phone or reference" aria-label="Search inbox" value="${e(search)}"><select id="filter" aria-label="Status filter">${['All',...stages].map(v=>option(v,filter,v==='All'?'All statuses':v)).join('')}</select><select aria-label="Request type" id="type">${['All','Quotation','Contact','Newsletter'].map(v=>option(v,type,v==='All'?'All types':v)).join('')}</select>${btn('refresh','Refresh')}</div><section id="results"></section>`
$('#search').oninput=a=>{search=a.target.value;inbox()};$('#filter').onchange=a=>{filter=a.target.value;inbox()};$('#type').onchange=a=>{type=a.target.value;inbox()};inbox()
}else if(['design','insights','clients','calendar'].includes(k)){
screen.innerHTML=operations(k)
if(k==='design')arrange()
if(k==='calendar')$('#month').onchange=ev=>all('[data-date]').forEach(row=>row.hidden=!row.dataset.date.startsWith(ev.target.value))
}
else if(singular[k])screen.innerHTML=listing(k)
else if(k==='more')screen.innerHTML='<section>'+other.map(v=>action(v,v,names[v])).join('')+'<form class="signout" action="/admin/logout" method="post"><button class="listrow">Sign out ↗</button></form></section>'
else screen.innerHTML='<section>'+groups[k].map(([id,n,sub])=>action('edit:'+id,k,n,sub)).join('')+'</section>'+(k==='settings'?`<section><a class="listrow" href="/admin/password">Change password ↗</a><a class="listrow" href="/backup"><span class="glyph">${ico('save')}</span><span class="grow"><b>Download website data</b><small>JSON with content and inquiries. Images are linked, not embedded.</small></span>↓</a><button class="listrow" data-go="history">Restore earlier website version</button><label class="listrow">Restore content from backup<input id="restore" type="file" accept="application/json"></label><button class="listrow" data-go="maintenance">${c.maintenance?'Resume public website':'Enable maintenance mode'}</button></section>`:'')
}


async function send(url,v){
let photo=v instanceof Blob
let r=await fetch(url,{method:'POST',headers:{'Content-Type':photo?v.type:'application/json'},body:photo?v:JSON.stringify(v)})
if(!r.ok)throw Error(r.status===403?'Sign in again to manage this site.':(await r.text()).slice(0,200))
return r.text()}
function message(msg){$('#err').textContent=msg;$('#err').scrollIntoView({block:'nearest'})}
function block(on){busy=on;form.inert=on;$('#publish').textContent=on?'Working…':form.dataset.label}
function close(){if(!busy&&(!dirty||confirm('Discard your unsaved changes?'))){dirty=false;dlg.close();form.onsubmit=null}}
$('#cancel').onclick=$('#exit').onclick=close
dlg.oncancel=a=>{a.preventDefault();close()}
form.oninput=()=>dirty=true
window.onbeforeunload=a=>{if(dirty||busy){a.preventDefault();a.returnValue=''}}
function openDialog(title,content,label,apply){
$('#heading').textContent=title;$('#fields').innerHTML=content;$('#err').textContent=''
$('#publish').textContent=form.dataset.label=label;dirty=false
form.onsubmit=async ev=>{ev.preventDefault();if(busy)return;block(true);try{let msg=await apply();if(msg){dirty=false;dlg.close();render();toast(msg)}}catch(ex){message(ex.message)}finally{block(false)}}
dlg.showModal();$('#fields').scrollTop=0;dlg.scrollTop=0}
const stages=['New','Contacted','In progress','Quoted','Approved','Completed','Closed']
const order=['intro','services','compare','story','work','plans','estimate','reviews','coverage']
const labelsBySection=['About','Services & finder','Before & after','How we work','Projects','Maintenance plans','Estimator','Reviews','Coverage map']
function operations(k){
 if(k==='clients'){
 const groups=new Map()
 for(const l of leads.filter(l=>l.data.phone)){let key=l.data.phone.replace(/\D/g,'');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(l)}
 return Array.from(groups.values(),rows=>`<section><h2>${e(rows[0].data.name)}</h2><p>${e(rows[0].data.phone)} · ${rows.length} requests</p>${rows.map(lead).join('')}</section>`).join('')||blank('No customer history','Requests are grouped by phone number.')
 }
 if(k==='calendar'){
 const dated=leads.filter(l=>l.date).sort((a,b)=>a.date.localeCompare(b.date))
 return `<section><div class="heading"><h2>Scheduled visits</h2><input type="month" aria-label="Select month" id="month"></div><p>Dubai local time · Set appointments from the inbox</p>${dated.map(l=>`<div data-date="${e(l.date)}"><b>${e(l.date.replace('T',' · '))}</b>${lead(l)}</div>`).join('')||blank('No visits scheduled','Open a request to schedule a visit.')}</section>`
 }
 if(k==='insights'){
 const jobs=leads.filter(l=>l.data.type!=='Newsletter')
 const counts=stages.map(s=>[s,jobs.filter(x=>x.status===s).length])
 const bars=items=>items.map(([key,n])=>`<div class="chart"><span>${e(key)}</span><b>${n}</b><progress value="${n}" max="${Math.max(1,...items.map(x=>x[1]))}"></progress></div>`).join('')
 fetch('/metrics').then(r=>r.json()).then(d=>{if($('#visits'))$('#visits').innerHTML=bars(Object.entries(d).sort((a,b)=>b[1]-a[1]))||'No page views recorded.'}).catch(()=>toast('Could not load page views'))
 return `<div class="columns"><section><h2>Inquiry pipeline</h2>${bars(counts)}</section><section><h2>Requests by service</h2>${bars(c.services.map(s=>[s.name,jobs.filter(l=>l.data.service.split(', ').includes(s.name)).length]))}</section></div><section><h2>Page views</h2><div id="visits">Loading…</div></section>`
 }
 if(k==='design'){
 const sorted=[...new Set([...c.layout.split('|'),...order])].filter(x=>order.includes(x))
 return `<section><h2>Homepage sections</h2><p>Move sections with the arrows or drag them. Untick a section to hide it. Empty reviews, projects and rates stay hidden.</p><div id="sequence">${sorted.map(id=>`<div class="seq" data-key="${id}" draggable="true"><label><input type="checkbox" ${c.hidden.split('|').includes(id)?'':'checked'}>${labelsBySection[order.indexOf(id)]}</label><button aria-label="Move up" data-move="-1">↑</button><button aria-label="Move down" data-move="1">↓</button></div>`).join('')}</div><div class="controls"><button data-stage="preview">Preview layout</button><button class="primary" data-stage="save">Publish layout</button></div></section>`
 }
}
function arrange(){
 let drag
 for(const row of all('.seq')){
 row.ondragstart=()=>drag=row
 row.ondragover=a=>a.preventDefault()
 row.ondrop=a=>{a.preventDefault();if(drag&&drag!==row)row.before(drag)}
 }
 all('[data-move]').forEach(b=>b.onclick=()=>{const row=b.closest('.seq');if(+b.dataset.move<0)row.previousElementSibling?.before(row);else row.nextElementSibling?.after(row)})
 all('[data-stage]').forEach(b=>b.onclick=async()=>{
 const data={...c,layout:all('.seq').map(r=>r.dataset.key).join('|'),hidden:all('.seq').filter(r=>!r.querySelector('input').checked).map(r=>r.dataset.key).join('|')}
 try{if(b.dataset.stage==='preview'){await send('/draft',data);b.parentNode.querySelector('a')?.remove();b.insertAdjacentHTML('afterend','<a target="_blank" href="/?draft=1">View draft ↗</a>')}
 else toast(await persist(data))}catch(ex){toast(ex.message)}})
}
async function historyView(){
 const versions=await fetch('/history').then(r=>r.json())
 if(!versions.length)return toast('No earlier versions yet')
 openDialog('Restore content',`<p>This replaces public content. Your inbox stays unchanged.</p><select name="version">${versions.map((v,i)=>option(i,0,new Date(v.at).toLocaleString()+' · '+v.content.title)).join('')}</select>`,'Restore version',async()=>{if(!confirm('Publish this version?'))return;let saved=versions[+form.elements.version.value].content;return persist({...c,...saved,revision:c.revision})})
}
function detail(id){
 const l=leads.find(x=>x.id===+id),d=l.data,tel=d.phone.replace(/[^\d+]/g,'')
 const date=l.date||''
 openDialog('AF-'+id,`<h2>${e(d.name)}</h2><p>${e(d.type)} · ${e(l.created)} UTC</p><div class="note"><b>${e(d.service||'General inquiry')}</b><p>${e(d.message)}</p><p>${e([d.property,d.area,d.preferred,d.time,d.visits&&d.visits+' visits'].filter(Boolean).join(' · '))}</p>${d.attachment?`<a download href="/attachment/${e(d.attachment)}">Download private attachment ↓</a>`:''}</div><div class="contacts">${tel?`<a href="tel:${tel}">Call ${e(d.phone)} ↗</a>`:''}${d.email?`<a href="mailto:${encodeURIComponent(d.email).replace('%40','@')}">${e(d.email)} ↗</a>`:''}</div>
 <label>Status<select name="status">${stages.map(v=>option(v,l.status)).join('')}</select></label>
 <label>Scheduled visit · Dubai<input type="datetime-local" name="date" value="${e(date)}"></label>
 <label>Quotation scope<textarea name="scope" maxlength="1500">${e(l.scope||d.message)}</textarea></label>
 <label>Total AED<input type="number" min="0.01" step=".01" name="amount" value="${e(l.amount)}"></label>
 <button type="button" id="print">Print quotation / Save PDF ↗</button>`,'Save request',async()=>{const update=Object.fromEntries(new FormData(form));await send('/status',{...update,id:l.id});Object.assign(l,update);return 'Request updated'})
 $('#print').onclick=()=>{
 const fields=Object.fromEntries(new FormData(form))
 if(!(Number(fields.amount)>0&&fields.scope.trim()&&form.reportValidity()))return message('Include a scope and total price.')
 const pdf=document.createElement('article')
 pdf.id='paper'
 pdf.innerHTML=`<h2>AL FAHEEM &nbsp; / &nbsp; TECHNICAL SERVICES</h2><h1>Quotation AF-${l.id}</h1><p>${new Date().toLocaleDateString('en-GB')} · ${e(c.area)}</p><h3>${e(d.name)}</h3><p>${e([d.phone,d.email,d.area].filter(Boolean).join(' · '))}</p><hr><h3>${e(d.service)}</h3><p>${e(fields.scope)}</p><hr><h2>Total AED ${Number(fields.amount).toFixed(2)}</h2><p>${e([c.phone,c.email].filter(Boolean).join(' · '))}</p>`
 document.body.append(pdf);window.print();pdf.remove()
 }
}
let latest=leads[0]?.id||0
setInterval(async()=>{
 if(document.hidden||busy||dirty||dlg.open)return
 try{const r=await fetch('/updates?after='+latest);if(!r.ok)return
 const added=await r.json()
 if(added.length){latest=added[0].id;leads.unshift(...added);toast('New request AF-'+latest);if(page==='home'||page==='inbox')render()}}catch{}
},45000)
function field(k,item,group){
let v=item[k]??'',label=labels[k]+(k==='desc'&&group==='reviews'?' · Review text':'')
if(['hero','crew','interior','skyline','photo','before','after'].includes(k))return `<div class="photo"><b>${label}</b><img alt="" ${v?'src="'+e(v)+'"':'hidden'}><label class="file">${ico('projects')} Choose photo<input aria-label="${label}" data-img="${k}" type="file" accept="image/jpeg,image/png,image/webp"></label><button type="button" data-clear="${k}">${defaults[k]?'Reset':'Remove'}</button><small>JPEG, PNG or WebP · up to 20 MB</small></div>`
let required=['name','title','area','visits'].includes(k)||k==='desc'&&group==='reviews'
let sel={icon:['AC','Electrical','Plumbing','Chiller','Painting','Renovation'],stars:[5,4,3,2,1],unit:['unit','point','fixture','sqm']}[k]
const attr=`name="${k}" ${required?'required':''} ${k.endsWith('Ar')?'dir="rtl"':''}`
let input
if(sel)input=`<select ${attr}>${sel.map((x,i)=>option(k==='icon'?i:x,v,x)).join('')}</select>`
else if(['intro','about','items','desc'].includes(k.replace(/Ar$/,'')))input=`<textarea ${attr} rows="4">${e(k.startsWith('items')?v.split('|').join('\n'):v)}</textarea>`
else input=`<input ${attr} value="${e(v)}" maxlength="${k==='name'?100:500}" type="${['offerFrom','offerTo'].includes(k)?'date':['email','client'].includes(k)?'email':['phone','whatsapp'].includes(k)?'tel':['visits','rate'].includes(k)?'number':'text'}" ${k==='visits'?'min="1" max="365"':k==='rate'?'min="0.01" step="0.01"':k==='analytics'?'pattern="G-[A-Z0-9]+" placeholder="G-XXXXXXXXXX"':''}>`
return `<label>${label}${required?' *':''}${input}${k==='rate'?'<small>Leave blank to exclude from estimates.</small>':k==='slug'?'<small>Auto-filled from the name if blank. Changing a published address breaks old links.</small>':''}</label>`}
async function compress(file){
if(!file||file.size>20971520||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Select a JPG, PNG or WebP photo under 20 MB.')
let im=await createImageBitmap(file),scale=Math.min(1,1920/Math.max(im.width,im.height)),cv=document.createElement('canvas')
cv.width=Math.max(1,Math.round(im.width*scale));cv.height=Math.max(1,Math.round(im.height*scale));cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);im.close()
let blob=await new Promise(done=>cv.toBlob(done,'image/webp',.87))
if(!blob||blob.size>4194304)throw Error('Choose a smaller photo.')
return blob}
async function persist(next){
let data=JSON.parse(await send('/save',next));c=data.content;return 'Changes published'}
function edit(k,index){
let list=!!singular[k],add=list&&index==null,idx=Number(index)
let x=!list?{...c}:add?{name:'',icon:5,stars:5,unit:'unit'}:{...c[k][idx]}
if(k==='services'&&!x.unit)x.unit=['unit','point','fixture','unit','sqm','sqm'][x.icon]
let title=list?(add?'Add ':'Edit ')+singular[k]:[...groups.pages,...groups.settings].find(row=>row[0]===k)[1]
let uploads={},urls={}
const body=props[k].map(z=>field(z,x,k)).join('')+(list&&!add&&k!=='plans'?'<button id="remove" class="danger" type="button">Remove '+singular[k]+'</button>':'')
async function collect(){
let next=structuredClone(c)
for(let z of props[k]){let input=form.elements.namedItem(z);if(!input)continue
let v=input.value.trim();x[z]=z.startsWith('items')?v.split('\n').map(i=>i.trim()).filter(Boolean).join('|'):['icon','stars'].includes(z)?Number(v):v}
for(let z of ['photo','before','after'])if(((k==='projects'&&z==='photo')||k==='comparisons')&&props[k].includes(z)&&!x[z]&&!uploads[z])throw Error('Choose a photo for '+labels[z].toLowerCase()+'.')
for(let z in uploads){x[z]=await send('/upload',uploads[z]);delete uploads[z]}
if(k==='projects'&&!!x.before!==!!x.after)throw Error('Choose both comparison images or neither.')
if(list){if(add)next[k].push(x);else next[k][idx]=x}
else for(let z of props[k])next[z]=x[z]
return next}
openDialog(title,body+'<div class="controls"><button type="button" id="draft">Preview changes</button></div>','Publish changes',async()=>persist(await collect()))
$('#draft').onclick=async()=>{block(true);try{
 const data=await collect()
 await send('/draft',data)
 const path=k==='projects'?'/projects':k==='services'?'/services':k==='contact'?'/contact':'/'
 $('#draft').parentNode.querySelector('a')?.remove()
 $('#draft').insertAdjacentHTML('afterend','<a href="'+path+'?draft=1" target="_blank" rel="noopener">Open draft ↗</a>')
}catch(ex){message(ex.message)}finally{block(false)}}
dlg.onclose=()=>Object.values(urls).forEach(u=>URL.revokeObjectURL(u))
all('[data-img]').forEach(input=>input.onchange=async()=>{
if(!input.files.length)return
let z=input.dataset.img,img=input.closest('.photo').querySelector('img')
block(true);try{const blob=await compress(input.files[0]);uploads[z]=blob;if(urls[z])URL.revokeObjectURL(urls[z]);img.src=urls[z]=URL.createObjectURL(blob);img.hidden=false;dirty=true;$('#err').textContent=''}catch(ex){message(ex.message)}finally{block(false);input.value=''}})
all('[data-clear]').forEach(b=>b.onclick=()=>{let z=b.dataset.clear;delete uploads[z];x[z]=defaults[z]||(k==='services'?'/'+(x.icon||0)+'.webp':'');let img=b.parentNode.querySelector('img');img.hidden=!x[z];if(x[z])img.src=x[z];dirty=true})
if($('#remove'))$('#remove').onclick=async()=>{
if(k==='services'&&c.services.length===1)return message('Keep at least one service.')
if(!confirm('Remove “'+x.name+'” from the public website?'))return
block(true);try{let next=structuredClone(c);next[k].splice(idx,1);await persist(next);dirty=false;dlg.close();render();toast('Removed from website')}catch(ex){message(ex.message)}finally{block(false)}}}
document.addEventListener('change',async ev=>{
 if(ev.target.id!=='restore')return
 try{const f=ev.target.files[0];if(!f)return
 const {content}=JSON.parse(await f.text())
 if(!content?.services||!content.projects)throw Error('Select a website backup.')
 if(confirm('Restore website content? Customer inquiries and access stay unchanged.')){await persist({...c,...content,revision:c.revision});render();toast('Content restored')}
 }catch(ex){toast(ex.message)}
})
document.addEventListener('click',a=>{
const b=a.target.closest('[data-go]');if(!b)return
let [key,id,i]=b.dataset.go.split(':')
if(key==='history')return historyView().catch(ex=>toast(ex.message))
if(key==='maintenance'){if(confirm(c.maintenance?'Resume public access?':'Show a maintenance page to all visitors?'))persist({...c,maintenance:!c.maintenance}).then(()=>{render();toast('Availability updated')}).catch(ex=>toast(ex.message));return}
if(key==='lead')return detail(id)
if(key==='edit'||key==='new')return edit(id,i)
if(key==='refresh')return location.reload()
if(key==='newleads'){key='inbox';filter='New';type='All';search=''}
if(key==='inbox'&&page!=='inbox'&&b.dataset.go!=='newleads'){filter=type='All';search=''}
render(key);window.scrollTo(0,0)})
render()
}

