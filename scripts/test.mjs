import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {handle} from '../dist/app.js'
import {encode} from '../lib/auth.js'
import {storage} from '../lib/storage.js'
const files=new Map()
const store=storage({
 async get(path,{access}){
  assert.equal(access,'private')
  const f=files.get(path)
  return f?{stream:new Response(f.data).body,blob:f,statusCode:200}:null
 },
 async put(path,data,opts){
  assert.equal(opts.access,'private')
  if(files.has(path))assert.equal(opts.ifMatch,files.get(path).etag)
  files.set(path,{data,etag:crypto.randomUUID(),contentType:opts.contentType})
 }
})
const password=crypto.randomUUID(),env={ADMIN_HASH:await encode(password),ADMIN_USER:'admin-fixture'}
const origin='https://test.example'
let cookie=''
function call(path,body,headers={}){
 const url=new URL(path,origin)
 const form=body instanceof URLSearchParams,photo=body instanceof Uint8Array
 return handle(new Request(url,{method:body?'POST':'GET',headers:{origin,cookie,...(photo?{'Content-Type':'image/webp'}:{}),...headers},body:!body?undefined:form||photo?body:JSON.stringify(body)}),url,store,env)
}
const login=p=>call('/admin/login',new URLSearchParams({username:env.ADMIN_USER,password:p}))
for(const path of ['/save','/backup','/status','/upload'])assert.equal((await call(path)).status,403)
assert.match(await (await call('/admin')).text(),/Admin sign-in/)
assert.equal((await login('wrong')).status,401)
let r=await login(password)
assert.equal(r.status,303)
const session=r.headers.get('set-cookie')
assert.match(session,/HttpOnly; SameSite=Lax; Secure/)
cookie=session.split(';')[0]
assert.equal((await call('/save',{}, {origin:'https://other.example'})).status,403)
for(const type of ['Contact','Quotation'])assert.equal((await call('/inquiry',{name:'Test',phone:'12345678',email:'',message:'Test',service:'Painting',type})).status,200)
for(let n=0;n<2;n++)assert.equal((await call('/newsletter',{email:'test@example.org'})).status,200)
assert.equal((await call('/status',{id:2,status:'Closed'})).status,200)
let {content,inquiries}=await (await call('/backup')).json()
assert.equal(inquiries.length,3)
assert.equal(inquiries[1].status,'Closed')
const media=await (await call('/upload',readFileSync('public/1.webp'))).text()
assert.equal((await call(media)).headers.get('content-type'),'image/webp')
content.projects.push({name:'Test',photo:media})
content.offer='Test offer'
assert.equal((await call('/save',content)).status,200)
assert.equal((await call('/save',content)).status,409)
assert.ok((await (await call('/')).text()).includes('Test offer'))
const urls=[...(await (await call('/sitemap.xml')).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
assert.equal(urls.length,12)
for(const path of [...urls,...urls.map(x=>x+'?lang=ar'),'/admin','/admin/password']){
 const res=await call(path)
 assert.equal(res.status,200,path)
 const html=await res.text()
 assert.match(html,/<h1/)
 assert.ok(!html.includes(env.ADMIN_HASH))
 if(path.includes('?lang'))assert.match(html,/dir="rtl"/)
 for(const m of html.matchAll(/<script>(.*?)<\/script>/gs))new Function(m[1])
 for(const [,asset] of html.matchAll(/src="(\/[^"]+)"/g))assert.ok(asset.startsWith('/media/')||existsSync('public'+asset),asset)
}
assert.match(await (await call('/quote?service=painting&details=Walls')).text(),/value="Painting" selected/)
const replacement=crypto.randomUUID(),old=cookie
r=await call('/admin/password',new URLSearchParams({password,replacement,confirm:replacement}))
assert.equal(r.status,303)
assert.equal((await call('/backup')).status,403)
cookie=r.headers.get('set-cookie').split(';')[0]
assert.notEqual(cookie,old)
assert.equal((await call('/backup')).status,200)
assert.equal((await call('/admin/logout',{})).status,303)
assert.equal((await call('/backup')).status,403)
assert.equal((await login(password)).status,401)
assert.equal((await login(replacement)).status,303)
for(let i=0;i<5;i++)assert.equal((await login('wrong')).status,401)
assert.equal((await login('wrong')).status,429)
console.log('Passed 24 public routes, admin, password change, sign-out, lockout, saved content, media, leads and quotation tests.')


const {model}=await import('../public/villa.mjs')
const {group,fans}=model()
let instances=0
group.traverse(node=>{
 if(node.isInstancedMesh){
  instances+=node.count
  node.computeBoundingSphere()
  assert.ok(Number.isFinite(node.boundingSphere.radius))
 }
})
assert.ok(instances>240)
assert.equal(fans.length,2)
for(const lang of ['en','ar']){
 const html=await (await call('/?lang='+lang)).text()
 assert.equal((html.match(/class="point"/g)||[]).length,6)
 assert.equal((html.match(/data-pair="/g)||[]).length,2)
 assert.ok(!html.includes('Sample reviews'))
 assert.ok(html.includes('/residence.webp'))
 assert.ok(!html.includes('data-rate="95"'))
}
console.log('3D villa:',instances,'instances, two fans. Both languages passed.')
for(const lang of ['en','ar']){
 const html=await (await call('/quote?service=painting&lang='+lang)).text()
 assert.match(html,/value="Painting" selected/)
 assert.ok(html.includes('name="preferred"')&&html.includes('name="area"'))
 assert.equal((html.match(/type="checkbox"/g)||[]).length,6)
}
console.log('Quotation controls and primary trade selection passed.')

// Render through the same software path used by browsers without WebGL2.
const {rasterizer}=await import('../public/software.mjs')
const T=await import('../public/three.module.min.js')
const scene=new T.Scene(),sky=new T.HemisphereLight(0xffffff,0x505050,2)
scene.add(group,sky)
const camera=new T.OrthographicCamera(-9,9,6.6,-6.6,.1,100)
camera.position.set(8,10,25)
camera.lookAt(0,3,0)
camera.updateMatrixWorld()
let frame
const renderer=rasterizer({getContext:()=>({
 createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
 putImageData:img=>{frame=new Uint32Array(img.data.buffer).slice()}
})})
renderer.setSize(300,220)
renderer.render(scene,camera)
const daylight=frame
assert.ok(daylight.filter(Boolean).length>daylight.length*.12)
sky.intensity=.5
renderer.render(scene,camera)
assert.ok(frame.some((pixel,i)=>pixel!==daylight[i]))
assert.equal(frame.filter(Boolean).length,daylight.filter(Boolean).length)
console.log('Villa software rendering passed for day and night.')
