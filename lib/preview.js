// Vercel preview only. Each test browser has its own disposable in-memory store.
import {randomUUID} from 'node:crypto'
import {storage} from './storage.js'
import {encode} from './auth.js'
const sessions=new Map()
export async function preview(request,url,handle){
 const cookie=request.headers.get('Cookie')?.match(/(?:^|; )__Host-af_test=([a-f0-9-]{36})/)?.[1]
 const id=sessions.has(cookie)?cookie:randomUUID()
 if(!sessions.has(id)){
  if(sessions.size>=12)sessions.delete(sessions.keys().next().value)
  const files=new Map()
  const store=storage({
   async get(key){let file=files.get(key);return file?{blob:file,statusCode:200,stream:new Response(file.data).body}:null},
   async put(key,data,options){
    if(options.ifMatch!==files.get(key)?.etag)throw Error('Precondition')
    if(files.size>=50&&!files.has(key))throw Error('Demo full')
    files.set(key,{data,etag:randomUUID(),contentType:options.contentType})
   }
  })
  const password=randomUUID()
  sessions.set(id,{store,password,env:{ADMIN_USER:'demo',ADMIN_HASH:await encode(password)}})
 }
 const {store,env,password}=sessions.get(id)
 let response
 if(url.pathname==='/admin/demo'&&request.method==='POST'&&request.headers.get('origin')===url.origin){
  const login=new URL('/admin/login',url)
  response=await handle(new Request(login,{method:'POST',headers:{origin:url.origin},body:new URLSearchParams({username:'demo',password})}),login,store,env)
 }else response=await handle(request,url,store,env)
 if(response.headers.get('content-type')?.includes('text/html')){
  let html=await response.text()
  const badge='<div style="font:12px system-ui;background:#102445;color:#fff;text-align:center;padding:8px;position:relative;z-index:3">Preview · Use test data only. Changes reset when this server restarts.</div>'
  html=html.replace('<form action="/admin/login" method="post">','<form method="post" action="/admin/demo"><button>Open demo dashboard</button></form><form hidden action="/admin/login" method="post">')
  html=html.replace(/<body[^>]*>/,m=>m+badge)
  response=new Response(html,{status:response.status,headers:response.headers})
 }
 response.headers.set('X-Robots-Tag','noindex, nofollow')
 if(cookie!==id)response.headers.append('Set-Cookie','__Host-af_test='+id+'; Path=/; HttpOnly; Secure; SameSite=Lax')
 return response
}
