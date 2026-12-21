import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {fixture} from './fixture.mjs'

const {origin,close}=await fixture()
function client(){
 const jar=new Map()
 return async (path,body,expected=200)=>{
  const headers={origin,cookie:[...jar.values()].join('; '),connection:'close'}
  if(body&&!(body instanceof FormData)&&typeof body!=='string'){
   headers['content-type']='application/json'
   body=JSON.stringify(body)
  }
  const res=await fetch(origin+path,{headers,body,method:body?'POST':'GET',redirect:'manual'})
  for(const c of res.headers.getSetCookie())jar.set(c.split('=')[0],c.split(';')[0])
  assert.equal(res.status,expected,path)
  assert.match(res.headers.get('x-robots-tag'),/noindex/)
  return res
 }
}
try{
 const a=client(),b=client()
 const quote={name:'Demo',type:'Quotation',service:'AC Maintenance, Electrical',phone:'123456789',email:'',property:'Villa',area:'Test',message:'Test maintenance',preferred:'',time:''}
 const image=await readFile('public/1.webp')
 const multipart=(mime,bytes)=>{
  const form=new FormData()
  form.set('fields',JSON.stringify(quote))
  form.set('media',new Blob([bytes],{type:mime}),'sample.webp')
  return form
 }
 assert.match(await (await a('/quote')).text(),/Use test data only/)
 await a('/view','/quote',204)
 await a('/inquiry',multipart('text/plain',image),400)
 await a('/inquiry',multipart('image/webp',new Uint8Array(4194305)),400)
 assert.match(await (await a('/inquiry',multipart('image/webp',image))).text(),/AF-1$/)
 assert.match(await (await a('/inquiry',quote)).text(),/AF-2$/)
 for(const path of ['/updates','/history','/metrics','/draft','/backup'])await a(path,null,403)
 await a('/admin/demo','login',303)
 assert.match(await (await a('/admin')).text(),/Website manager/)
 const [entry]=await (await a('/updates?after=0')).json().then(records=>records.filter(r=>r.id===1))
 assert.equal(entry.data.service,quote.service)
 const file='/attachment/'+entry.data.attachment
 await b(file,null,403)
 const download=await a(file)
 assert.match(download.headers.get('content-disposition'),/attachment.*webp/)
 assert.match(download.headers.get('cache-control'),/no-store/)
 assert.deepEqual(Buffer.from(await download.arrayBuffer()),image)
 await b('/admin/demo','login',303)
 await b(file,null,404)
 assert.deepEqual(await (await b('/updates')).json(),[])
 assert.deepEqual(await (await a('/metrics')).json(),{'/quote':1})
 const update={id:1,status:'Quoted',amount:'490',date:'2027-01-08T12:00',scope:'Maintenance'}
 await a('/status',update)
 const {content,inquiries}=await (await a('/backup')).json()
 for(const [key,value] of Object.entries(update))assert.equal(inquiries.find(row=>row.id===1)[key],value)
 await a('/save',{...content,reviews:[{name:'Test',stars:-1,desc:'Invalid'}]},400)
 const draft={...content,brands:'Example A | Example B',title:'Test draft',hidden:'services',layout:'plans|intro'}
 await a('/draft',draft)
 const review=await (await a('/?draft=1')).text()
 assert.match(review,/Test draft/)
 assert.match(review,/href="\/services\?draft=1"/)
 assert.match(review,/Example A/)
 assert.doesNotMatch(await (await b('/?draft=1')).text(),/Test draft/)
 assert.doesNotMatch(await (await a('/')).text(),/Test draft/)
 await a('/save',draft)
 assert.equal((await (await a('/history')).json()).length,1)
 const html=await (await a('/')).text()
 assert.match(html,/Test draft/)
 assert.doesNotMatch(html,/(?:id="|href="#)expertise"/)
 assert.doesNotMatch(await (await b('/')).text(),/Test draft/)
 await a('/admin/logout',{},303)
 await a(file,null,403)
 console.log('HTTP preview passed · two isolated sessions, form uploads, private downloads, quotes, scheduling, analytics, drafts, history and logout.')
}finally{close()}
