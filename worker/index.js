
const defaults={layout:'',hidden:'',offerFrom:'',offerTo:'',areas:'',maintenance:false,revision:'',crew:'/crew.webp',interior:'/interior.webp',skyline:'/dubai.webp',titleAr:'',accentAr:'',introAr:'',aboutAr:'',
plans:[{name:'Bronze',nameAr:'برونزية',visits:'2',desc:'Seasonal AC service',descAr:'صيانة موسمية للتكييف'},{name:'Silver',nameAr:'فضية',visits:'4',desc:'AC and plumbing checks',descAr:'فحص التكييف والسباكة'},{name:'Gold',nameAr:'ذهبية',visits:'6',desc:'Multi-trade maintenance',descAr:'صيانة متعددة التخصصات'}],
brands:'',comparisons:[],reviews:[],
title:"Your property.",accent:"Our expertise.",intro:"AC, electrical, plumbing and renovation services for homes and businesses across Dubai.",area:"Dubai, UAE",hero:"/residence.webp",phone:"",whatsapp:"",email:"",map:"",analytics:"",verification:"",offer:"",
about:"Al Faheem Technical Services brings six trades together for property owners, tenants and facilities teams in Dubai. From a leaking tap to a full apartment renovation, you can discuss the work with one team and request an itemised quotation.",
services:[
["AC Maintenance","ac-maintenance","Keep rooms cool and airflow consistent with routine servicing and fault checks.","Filter and coil cleaning|Drain line inspection|Cooling and airflow tests"],
["Electrical","electrical","Request help with tripping breakers, lighting upgrades and power issues.","Wiring and fault diagnosis|Switches and socket replacement|Light fitting installation"],
["Plumbing","plumbing","Resolve leaks and drainage problems in kitchens, bathrooms and utility areas.","Leak investigation|Tap and fixture replacement|Drain cleaning"],
["Chiller","chiller","Plan preventive care for chilled water systems serving larger buildings.","System performance checks|Coil and strainer cleaning|Pump and valve inspection"],
["Painting","painting","Refresh walls and ceilings with careful preparation and a finish suited to each room.","Surface repairs|Interior and exterior painting|Touch-ups before handover"],
["Renovation","renovation","Plan a room update or coordinate multiple trades for a complete interior refit.","Kitchen and bathroom upgrades|Flooring and partitions|Finishes and handover"]
].map(([name,slug,desc,items],i)=>({name,slug,desc,items,photo:'/'+i+'.webp',price:'',icon:i})),projects:[]}
const paths=[
'M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4M6 19l1-4-4-1M18 5l-1 4 4 1',
'M14 2 4 14h7l-1 8 10-12h-7z',
'M12 2C10 6 4.5 11 4.5 15a7.5 7.5 0 0 0 15 0C19.5 11 14 6 12 2ZM8 15q0 3 3 3',
'M2 5h20v14H2zM5 19v2M19 19v2M14 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M10 12l-3-3m3 3 3-2m-3 2-1 4M17 9h2M17 12h2M17 15h2',
'M3 3h15v6H3zM18 6h3v6l-10 2v2M9 16h4v6H9z',
'M2 11 12 2l10 9M5 9v12h14V9M9 21v-8h6v8',
'M4 12h16m-6-6 6 6-6 6','M3 6h18M3 12h18M3 18h18','M5 12l4 4L19 6','M5 18a9 9 0 1 1 3 2l-5 1zM9 8q0 6 7 8l1-2-3-1-1 1-3-3 1-1-1-3z']
const icon=i=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" aria-hidden="true"><path d="${paths[i]||paths[5]}"/></svg>`
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const src=v=>/^\/((?:residence|hero|crew|interior|dubai)\.webp|(?:after|before)[01]\.webp|\d\.webp|media\/[a-f\d-]+)$/.test(v)?v:'/hero.webp'
const url=s=>'/services/'+encodeURIComponent(s.slug)
const logo=`<a class="logo" href="/"><svg width="49" height="48" viewBox="0 0 52 48"><path fill="#ff652c" d="M1 43 21 4h10L11 43Z"/><path fill="currentColor" d="M34 4h18l-4 8H30zm-7 14h19l-4 8H23zm1 12h9l-6.5 13H21z"/></svg><span>AL FAHEEM<small>TECHNICAL SERVICES</small></span></a>`
const css=`
*{box-sizing:border-box}body{margin:0;color:#10243b;background:#fff;font:16px/1.6 Arial,Helvetica,sans-serif;--orange:#ff642a;--ink:#081b32}a{text-decoration:none;color:inherit}img{width:100%;display:block;object-fit:cover}h1,h2,h3,p{margin:0}h1,h2,h3{line-height:1.07;letter-spacing:-.045em}h1{font-size:clamp(44px,5.85vw,96px)}h2{font-size:clamp(34px,3.6vw,60px)}h3{font-size:24px}p{color:#54657a;margin:16px 0}.wrap{width:min(88%,1310px);margin:auto}header{background:white;position:sticky;top:0;z-index:5;box-shadow:0 1px 0 #1231}.row,nav,.logo,.btn,button,.eyebrow,.line{display:flex;align-items:center;gap:16px}.row{justify-content:space-between}header .row{height:86px}.logo{gap:7px;font-size:23px;font-weight:1000;line-height:1.2;letter-spacing:-1px;white-space:nowrap}.logo small{display:block;font-size:9px;letter-spacing:1.9px}nav{gap:clamp(18px,2.5vw,42px);font-size:15px;font-weight:600}nav a{position:relative;padding:9px 0}nav .active:after{content:'';height:3px;background:var(--orange);position:absolute;bottom:0;left:0;right:0}nav a:hover,.link:hover{color:#ec5216}.btn,button{display:inline-flex;justify-content:center;background:#fa581c;color:white;border:0;border-radius:7px;font:bold 15px Arial;padding:0 23px;min-height:52px;cursor:pointer;transition:.2s}.btn svg{width:20px}.btn:hover,button:hover{background:#d8430c;transform:translateY(-2px)}.outline{border:1px solid #ffffffa6;background:#12284050}.dark{background:var(--ink);color:white}.menu{display:none}
.hero{position:relative;background:#07192b;color:white;isolation:isolate}.hero>img,.hero:after{position:absolute;inset:0;height:100%;z-index:-2}.hero:after{content:'';z-index:-1;background:linear-gradient(90deg,#04152bf7,#06192ee6 24%,#06192e88 50%,transparent 77%),linear-gradient(transparent 64%,#071a3099)}.hero .wrap{min-height:clamp(570px,46vw,750px);display:flex;flex-direction:column;justify-content:center;align-items:start;padding:80px 0 128px}.eyebrow{text-transform:uppercase;letter-spacing:2.1px;font-size:12px;font-weight:750;gap:12px;margin-bottom:20px}.eyebrow:before{content:'';width:38px;height:3px;background:var(--orange)}.hero strong{color:#ff7139;display:block}.hero p{max-width:510px;color:#e5edf7;font-size:clamp(17px,1.4vw,22px);margin:22px 0 30px}.line{flex-wrap:wrap}.strip{display:grid;grid-template-columns:repeat(6,1fr);margin-top:-63px;position:relative;background:white;border-radius:14px;box-shadow:0 12px 42px #0d254518;padding:26px 0}.strip a{display:grid;justify-items:center;text-align:center;gap:11px;border-right:1px solid #e0e6ec;font-weight:bold;font-size:15px;padding:4px}.strip a:last-child{border:0}.strip svg{color:#f65b1e;width:36px;height:36px}.strip a:hover{color:#ed5018;transform:translateY(-3px)}
section.wrap{padding:84px 0}.pale{background:#f1f5f9}.grid,.split{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:25px;margin-top:36px}.split{grid-template-columns:1fr 1fr;align-items:center;gap:6%;margin-top:0}.split>*{min-width:0}.split img{border-radius:15px;aspect-ratio:1.2}.card{border-radius:13px;overflow:hidden;border:1px solid #dfe6ed;background:white;transition:.25s}.card img{aspect-ratio:1.65}.card>div{padding:24px}.card:hover{box-shadow:0 10px 30px #19365318}.link{color:#b93908;font-weight:bold}.banner{padding:65px 0;background:#091f39;color:white}.banner h1{font-size:clamp(38px,5vw,72px)}.banner p,footer p{color:#c2cfdc;max-width:630px}footer{padding:52px 0;background:#061629;color:white}footer .row{flex-wrap:wrap}footer a:hover{color:#ff8656}label{display:block;font-size:14px;font-weight:bold;margin-bottom:15px}input,textarea,select{width:100%;font:16px Arial;color:var(--ink);border:1px solid #cdd7e0;border-radius:6px;background:white;padding:13px;margin-top:5px}textarea{min-height:100px}form,.panel,details{background:white;border-radius:12px;padding:clamp(18px,3vw,36px);border:1px solid #dde4ec}details{margin:12px 0;padding:18px}summary{cursor:pointer;font-weight:bold}details[open]>summary{margin-bottom:20px}.panel{margin:15px 0;overflow-wrap:anywhere}.panel img{max-width:180px;border-radius:6px}.admin{max-width:820px}.float{position:fixed;right:20px;bottom:22px;background:#097f51;border-radius:50%;padding:15px}.float svg{width:30px;height:30px}iframe{width:100%;border:0;margin-top:20px}li{margin:10px 0}output{display:block;font-weight:bold;margin-top:12px}button:disabled{opacity:.6}.row h2{max-width:80%}
@media(max-width:1000px){nav{display:none}nav.open{display:grid;position:absolute;top:100%;left:0;width:100%;background:white;padding:20px 6%;gap:8px;box-shadow:0 10px 20px #101b3120}.menu{display:inline-flex;padding:8px;background:white;color:#10243b}header .btn{margin-left:auto}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.strip a{font-size:13px}.hero p{max-width:440px}.split{gap:26px}}
@media(max-width:720px){.wrap{width:90%}header .row{height:70px;gap:5px}.logo{font-size:17px;gap:3px}.logo small{font-size:7px;letter-spacing:1.25px}.logo svg{width:35px}header .btn{font-size:12px;padding:0 12px;min-height:39px}header .btn svg{display:none}.menu{min-height:38px}.hero .wrap{min-height:610px;padding:230px 0 96px}.hero>img{object-position:74% center;height:75%}.hero:after{background:linear-gradient(transparent 7%,#06192e44 26%,#07192bef 54%,#07192b 75%)}.hero h1{font-size:clamp(39px,10.7vw,62px)}.hero p{margin:15px 0 23px;font-size:16px}.eyebrow{font-size:10px;letter-spacing:1.6px;margin-bottom:14px}.line{gap:10px}.line .btn{font-size:13px;padding:0 14px;gap:8px;min-height:47px}.strip{grid-template-columns:repeat(3,1fr);row-gap:22px;padding:20px 0;margin-top:-52px}.strip svg{width:28px;height:28px}.strip a{font-size:12px;gap:5px}.strip a:nth-child(3n){border:0}.grid,.split{grid-template-columns:1fr}.row{flex-wrap:wrap}header .row{flex-wrap:nowrap}.row h2{max-width:100%}section.wrap{padding:50px 0}.banner{padding:44px 0}.panel{padding:13px}}
`


function page(c,path,u,admin,leads){
const nav=[['/','Home'],['/about','About Us'],['/services','Services'],['/projects','Projects'],['/contact','Contact']]
const s=c.services.find(x=>url(x)===path),q=path==='/quote',current=nav.find(([p])=>p===path)
const project=c.projects.find((x,i)=>path==='/projects/'+projectID(x,i)),missing=!project&&!current&&!s&&!q&&path!='/admin'
const title=project?project.name:missing?'404':s?s.name+' Services':q?'Free Quotation':current?.[1]||'Dashboard',home=path==='/'
const btn=(href,text,cls='')=>`<a class="btn ${cls}" href="${esc(href)}">${esc(text)}${icon(6)}</a>`
const quote=btn('/quote','Get a Free Quote'),phone=c.phone.replace(/\D/g,''),wa=c.whatsapp.replace(/\D/g,'')
let content=''
const member=path==='/admin'
const ar=!member&&u.searchParams.get('lang')==='ar'
if(ar)nav.forEach((a,i)=>a[1]=['الرئيسية','من نحن','الخدمات','المشاريع','اتصل بنا'][i])
if(missing)content=`<section class="wrap lost"><div class="eyebrow">404 / Al Faheem</div><h1>${ar?'الصفحة غير موجودة':'Page not found'}</h1>${btn('/',ar?'الرئيسية':'Back home')}</section>`
else if(project)content=caseView(project,ar)
else if(home)content=landing(c,ar,wa,phone)
else content=secondary(c,path,u,s,ar,phone,wa)
const alt=new URL(u);if(ar)alt.searchParams.delete('lang');else alt.searchParams.set('lang','ar')
const ga=/^G-[A-Z0-9]+$/.test(c.analytics)&&!admin?c.analytics:''
let markup=`<!DOCTYPE html><html lang="${ar?'ar':'en'}" dir="${ar?'rtl':'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(home?'Property Maintenance & Technical Services':title)} in ${esc(c.area)} | Al Faheem Technical Services</title><meta name="description" content="${esc(s?.desc||(home?c.intro:title+' — '+(path==='/about'?c.about:c.intro)).slice(0,160))}"><link rel="canonical" href="${esc(u.origin+path+(ar?'?lang=ar':''))}"><meta property="og:image" content="${esc(u.origin+src(project?.photo||s?.photo||c.hero))}"><meta property="og:title" content="${esc(home?'Al Faheem Technical Services':title+' | Al Faheem')}"><meta name="theme-color" content="#060d1e"><link rel="icon" href="/af.svg"><link rel="manifest" href="/app.webmanifest"><script defer src="/studio.js"></script><meta name="google-site-verification" content="${esc(c.verification)}">${ga?`<script async src="https://www.googletagmanager.com/gtag/js?id=${ga}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}')</script>`:''}<style>${css}${member?'':(homeCss+(home?'':pageCss)+brandCss).replaceAll('/dubai.webp',src(c.skyline))}</style><link rel="stylesheet" href="/studio.css"></head><body class="${home?'front':member?'':'inner'}"><header><div class="wrap row">${logo}<nav id="nav">${nav.map(([p,n])=>`<a href="${p}" class="${(s?'/services':path)===p?'active':''}">${n}</a>${p==='/services'?megaMenu(c,ar):''}`).join('')}</nav>${!member?`<a class="lang" href="${esc(alt.pathname+alt.search)}">${ar?'EN':'العربية'}</a>`:''}${btn('/quote',ar?'عرض مجاني':'Free Quote')}<button class="menu" aria-label="Toggle navigation" onclick="this.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))">${icon(7)}</button></div></header><main>${content}</main>
${!home&&!q&&!member&&path!='/contact'?`<div class="banner"><div class="wrap row"><h2>${ar?'جاهز لبدء مشروعك؟':'Ready to discuss your project?'}</h2>${btn('/quote'+(s?'?service='+s.slug:''),ar?'عرض سعر مجاني':'Get a Free Quote')}</div></div>`:''}
<footer><div class="wrap"><div class="row">${logo}<div class="line">${nav.slice(1).map(([p,n])=>'<a href="'+p+'">'+n+'</a>').join('')}${admin?'<a href="/admin">Dashboard</a>':''}</div></div>${member?'':footerExtras(c,ar).replaceAll('href="#','href="/#')}<p>© ${new Date().getFullYear()} Al Faheem Technical Services · ${esc(c.area)} ${phone?` · <a href="tel:+${phone}">Call +${phone}</a>`:''}</p></div></footer>${wa&&member?`<a class="btn float" aria-label="Chat on WhatsApp" href="https://wa.me/${wa}">${icon(9)}</a>`:''}${shortcuts(c,ar,phone,wa)}</body></html>`
if(admin&&u.searchParams.has('draft')){
 markup=markup.replace(/href="(\/[^"]*)"/g,(m,v)=>{
  const [path,hash]=v.split('#')
  if(path.includes('draft=')||!/^\/(?:about|services(?:\/[a-z0-9-]+)?|projects(?:\/[a-z0-9-]+)?|contact|quote)?(?:\?|$)/.test(path))return m
  return 'href="'+path+(path.includes('?')?'&amp;':'?')+'draft=1'+(hash?'#'+hash:'')+'"'
 }).replace('<main>','<main><aside class="draft-note">'+(ar?'معاينة خاصة · ':'Private draft · ')+'<a href="/admin">'+(ar?'العودة إلى لوحة التحكم':'Return to dashboard')+'</a></aside>')
}
if(ar)markup=markup.replace(/href="(\/[^"]*)"/g,(m,v)=>{if(v.includes('.')&&!v.includes('?')||v==='/admin'||v.includes('lang=')||v===esc(alt.pathname+alt.search))return m;let [base,hash]=v.split('#');return 'href="'+base+(base.includes('?')?'&amp;':'?')+'lang=ar'+(hash?'#'+hash:'')+'"'})
return new Response(markup,{status:missing?404:200,headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'private,no-store'}})
}


import {account} from '../lib/auth.js'
const contentKey='private/content.json',inboxKey='private/inbox.json'
export async function handle(req,u,store,env){
const p=u.pathname,post=req.method==='POST'
const fail=(msg,status=400)=>new Response(msg,{status,headers:{'Cache-Control':'no-store'}})
if(!post&&!['GET','HEAD'].includes(req.method))return fail('Unsupported request',405)
if(post&&req.headers.get('origin')!==u.origin)return fail('Invalid origin',403)
if(/^\/media\/[a-f0-9-]{36}$/.test(p)&&!post)return store.image(p.slice(7))
const auth=account(req,store,env)
if(post&&p==='/admin/logout')return auth.logout()
if(post&&(p==='/admin/login'||p==='/admin/password')){
 const change=p==='/admin/password'
 if(!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')||Number(req.headers.get('content-length'))>4096)return fail('Invalid form')
 return auth.login(await req.formData(),(msg,status)=>signIn(msg,status,change),change)
}
const admin=await auth.allowed()
if(p.startsWith('/attachment/')){
 if(!admin)return fail('Administrator access required',403)
 if(!/^\/attachment\/[a-f0-9-]{36}$/.test(p))return fail('File not found',404)
 return store.attachment(p.slice(12))
}
if(p==='/admin'&&!admin)return signIn()
if(p==='/admin/password')return admin?signIn('',200,true):signIn()
if(['/backup','/status','/save','/upload','/updates','/history','/draft','/metrics','/restore'].includes(p)&&!admin)return fail('Administrator access required',403)
if(p==='/updates'&&!post){
 const after=Number(u.searchParams.get('after'))
 return Response.json((await store.load(inboxKey)||[]).filter(l=>l.id>after).map(l=>({...l,data:JSON.parse(l.data)})),{headers:{'Cache-Control':'no-store'}})
}
if(p==='/history'&&!post)return Response.json((await store.load(contentKey))?._history||[],{headers:{'Cache-Control':'no-store'}})
if(p==='/metrics'&&!post)return Response.json(await store.load('private/metrics.json')||{},{headers:{'Cache-Control':'no-store'}})
if(post){
if(p==='/view'){
 const path=await req.text()
 if(!/^\/(?:services(?:\/[a-z0-9-]{1,70})?|projects|about|quote|contact)?$/.test(path)||admin)return new Response(null,{status:204})
 return store.update('private/metrics.json',(m={})=>{if(Object.keys(m).length<150||m[path])m[path]=(m[path]||0)+1;return {data:m,result:new Response(null,{status:204})}})
}
if(p==='/upload'){
 const type=req.headers.get('content-type')
 if(!['image/jpeg','image/png','image/webp'].includes(type))return fail('Choose a JPG, PNG or WebP.')
 const bytes=new Uint8Array(await req.arrayBuffer())
 if(!bytes.length||bytes.length>4194304)return fail('Choose an image under 4 MB.')
 const id=crypto.randomUUID()
 await store.photo(id,bytes,type)
 return new Response('/media/'+id)
}
const multi=p==='/inquiry'&&req.headers.get('content-type')?.startsWith('multipart/form-data')
if(Number(req.headers.get('content-length'))>(multi?4350000:200000))return fail('Request too large',413)
let d,file
try{
 if(multi){const fd=await req.formData();d=JSON.parse(fd.get('fields'));file=fd.get('media')}
 else d=await req.json()
}catch{return fail('Invalid entry')}
if(!d||typeof d!=='object')return fail('Invalid entry')
if(p==='/inquiry'||p==='/newsletter'){
 const newsletter=p==='/newsletter'
 if(newsletter){
  if(typeof d.email!=='string'||d.email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))return fail('Invalid email')
  d={name:'Email updates',type:'Newsletter',email:d.email.trim().toLowerCase(),phone:'',service:'Updates',message:'Requested project news and offers by email.'}
 }else if(!['Quotation','Contact'].includes(d.type)||!['name','phone','message','email','service'].every(k=>typeof d[k]==='string')||!d.name.trim()||d.phone.replace(/\D/g,'').length<7||!d.message.trim()||d.message.length>2500||JSON.stringify(d).length>5000||(d.type==='Quotation'&&!d.service))return fail('Check your name, phone, service and message.')
 delete d.attachment
 for(let prop of ['area','preferred','property','time','visits'])if(prop in d&&typeof d[prop]!=='string')return fail('Invalid field')
 if(file){
  const kinds={'image/jpeg':'jpg','image/webp':'webp','image/png':'png','video/mp4':'mp4','video/webm':'webm'}
  if(!(file instanceof File)||!Object.hasOwn(kinds,file.type)||!file.size||file.size>4194304)return fail('Choose a JPG, PNG, WebP, MP4 or WebM up to 4 MB.')
  d.attachment=crypto.randomUUID()
  await store.putAttachment(d.attachment,new Uint8Array(await file.arrayBuffer()),file.type)
 }
 const data=JSON.stringify(d)
 return store.update(inboxKey,(leads=[])=>{
  if(newsletter&&leads.some(l=>l.data===data))return {result:new Response('Subscribed')}
  const id=(leads[0]?.id||0)+1
  leads.unshift({id,created:new Date().toISOString().slice(0,19).replace('T',' '),data,status:'New'})
  return {data:leads,result:new Response(newsletter?'Subscribed':'Thank you. Your request has been received. Reference AF-'+id)}
 })
}
if(p==='/status'&&['New','Contacted','In progress','Quoted','Approved','Completed','Closed'].includes(d.status)){
 return store.update(inboxKey,(leads=[])=>{
  const lead=leads.find(l=>l.id===d.id)
  if(!lead)return {result:fail('Unknown request',404)}
  if(d.date!==undefined){
    if(typeof d.date!=='string'||d.date&&!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(d.date))return {result:fail('Invalid date')}
    if(d.amount!==''&&!(Number(d.amount)>0&&Number.isFinite(+d.amount)))return {result:fail('Check amount')}
    Object.assign(lead,{date:d.date,amount:String(d.amount).slice(0,18),scope:String(d.scope||'').slice(0,1500)})
  }
  lead.status=d.status
  return {data:leads,result:new Response('Updated')}
 })
}
if(p==='/save'||p==='/draft'){
d=Object.fromEntries(Object.keys(defaults).map(k=>[k,d[k]]))
if(d.offerFrom&&d.offerTo&&d.offerFrom>d.offerTo)return fail('End date must be after start date.')
for(const k of ['plans','services','projects','reviews','comparisons']){
 if(!Array.isArray(d[k])||d[k].some(row=>!row||typeof row.name!=='string'||Object.values(row).some(v=>!['string','number','boolean'].includes(typeof v))))return fail('Check the entries in '+k+'.')
}
if(d.reviews.some(r=>typeof r.desc!=='string'||(r.stars!=null&&(!Number.isInteger(+r.stars)||+r.stars<1||+r.stars>5))))return fail('Set a rating from 1 to 5 and include the review.')
if(d.services.some(x=>typeof x.items!=='string'||(x.slug!=null&&typeof x.slug!=='string')))return fail('Check service details.')
if(!Array.isArray(d.plans)||d.plans.length!==3||d.plans.some(x=>!x.name.trim()||!Number.isInteger(+x.visits)||+x.visits<1||+x.visits>365))return fail('Check the care plan names and number of visits.')
if([d.phone,d.whatsapp].some(n=>n&&!/^\+?[\d ()-]+$/.test(n)||n&&![7,8,9,10,11,12,13,14,15].includes(n.replace(/\D/g,'').length)))return fail('Include the country code and 7 to 15 digits.')
if(d.services?.some?.(x=>!Number.isInteger(x.icon)||x.icon<0||x.icon>5||(x.unit&&!['unit','sqm','fixture','point'].includes(x.unit))||(x.rate&&!(Number(x.rate)>0))))return fail('Check the service rate and unit.')

if(!Array.isArray(d.services)||!d.services.length||!Array.isArray(d.projects)||Object.keys(defaults).some(k=>typeof d[k]!==typeof defaults[k]))return fail('Keep at least one service and check the fields.')
if(!Array.isArray(d.reviews)||!Array.isArray(d.comparisons)||d.reviews.some(r=>!r.name.trim()||!r.desc.trim())||d.comparisons.some(r=>!r.name.trim()||!r.before||!r.after))return fail('Complete the reviews and both comparison images before saving.')
let seen=new Set()
for(let x of d.services){x.slug=(x.slug||x.name).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-');if(!x.name.trim()||!x.slug||seen.has(x.slug))return fail('Provide a unique name and page address for every service.');seen.add(x.slug)}
if(d.projects.some(x=>!x.name.trim()||!x.photo))return fail('Add a title and photo for each project.')
for(const x of d.projects)if(!/^[a-z0-9-]{1,64}$/.test(x.id||''))x.id=crypto.randomUUID()
if(new Set(d.projects.map(x=>x.id)).size!==d.projects.length)return fail('Project IDs must be unique.')
if(p==='/draft')return store.update('private/draft.json',()=>({data:d,result:new Response('Preview ready')}))
const previous=d.revision
d.revision=crypto.randomUUID()
return store.update(contentKey,saved=>{
 if((saved?.revision||'')!==previous)return {result:fail('Another device saved changes. Refresh the dashboard before editing again.',409)}
 const {_history=[],...previousContent}=saved||defaults
 const history=[{at:new Date().toISOString(),content:previousContent},..._history].slice(0,8)
 return {data:{...d,_history:history},result:Response.json({content:d},{headers:{'Cache-Control':'no-store'}})}
})}
return fail('Unknown request',404)}
const draft=admin&&u.searchParams.has('draft')
const c=structuredClone({...defaults,...await store.load(draft?'private/draft.json':contentKey)})
delete c._history
if(c.maintenance&&!admin&&!p.startsWith('/admin'))return new Response('<meta name="viewport" content="width=device-width"><body style="padding:12%;background:#070f20;color:white;font:20px system-ui"><img src="/af.svg" width="64"><h1>Al Faheem</h1>We’re updating our website. Please visit again soon.<p lang="ar">نعمل على تحديث الموقع. يرجى زيارتنا قريباً.</p>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8','Retry-After':'3600'}})
c.services=c.services.map(x=>({rate:'',...x}))
c.projects=c.projects.map(x=>({category:'',...x}))
if(p==='/robots.txt')return new Response('User-agent: *\nDisallow: /admin\nDisallow: /backup\nSitemap: '+u.origin+'/sitemap.xml')
if(p==='/sitemap.xml')return new Response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/about','/services','/projects','/quote','/contact',...c.services.map(url),...c.projects.map((x,i)=>'/projects/'+projectID(x,i))].map(x=>'<url><loc>'+esc(u.origin+x)+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml'}})
if(p==='/admin'||p==='/backup'){
 const leads=await store.load(inboxKey)||[]
 if(p==='/backup')return Response.json({content:c,inquiries:leads},{headers:{'Content-Disposition':'attachment; filename=al-faheem-data.json','Cache-Control':'no-store'}})
 return consolePage(c,leads)
}
return page(c,p,u,admin,[])
}
