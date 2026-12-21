// Only bind to loopback. Use a real HTTP round trip for form boundaries, cookies and redirects.
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {handle} from '../dist/app.js'
import {preview} from '../lib/preview.js'

export async function fixture(){
 const types={css:'text/css',js:'text/javascript',woff:'font/woff',svg:'image/svg+xml',webp:'image/webp',webmanifest:'application/manifest+json'}
 const server=createServer(async(req,res)=>{
  try{
   const u=new URL(req.url,origin)
   const ext=u.pathname.match(/^\/[\w.-]+\.(\w+)$/)?.[1]
   if(Object.hasOwn(types,ext)){
    res.setHeader('Content-Type',types[ext])
    res.end(await readFile('public'+u.pathname))
    return
   }
   const request=new Request(u,{headers:req.headers,method:req.method,...(req.method==='POST'?{body:req,duplex:'half'}:{})})
   const reply=await preview(request,u,handle)
   for(const [key,value] of reply.headers)if(key!=='set-cookie')res.setHeader(key,value)
   res.setHeader('Set-Cookie',reply.headers.getSetCookie())
   res.writeHead(reply.status)
   res.end(Buffer.from(await reply.arrayBuffer()))
  }catch(e){console.error(e.message);res.writeHead(500);res.end('Test server failed')}
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 const origin='http://127.0.0.1:'+server.address().port
 return {origin,close:()=>{server.close();server.closeAllConnections()}}
}
