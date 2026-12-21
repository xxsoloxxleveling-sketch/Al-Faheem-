// Only bind to loopback. Use a real HTTP round trip for form boundaries, cookies and redirects.
import {createServer as createHttpsServer} from 'node:https'
import {createServer as createHttpServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {mkdtempSync, rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {handle} from '../dist/app.js'
import {preview} from '../lib/preview.js'

export async function fixture({secure=false}={}){
 const types={css:'text/css',js:'text/javascript',woff:'font/woff',svg:'image/svg+xml',webp:'image/webp',webmanifest:'application/manifest+json'}
 const certDir=secure?mkdtempSync(join(tmpdir(),'af-preview-')):null
 let server
 if(secure){
  const keyPath=join(certDir,'key.pem'),certPath=join(certDir,'cert.pem')
  execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-keyout',keyPath,'-out',certPath,'-days','1','-subj','/CN=localhost','-addext','subjectAltName=DNS:localhost'],{stdio:'ignore'})
  server=createHttpsServer({key:await readFile(keyPath),cert:await readFile(certPath)},respond)
 }else server=createHttpServer(respond)
 async function respond(req,res){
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
 }
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 const origin=(secure?'https':'http')+'://localhost:'+server.address().port
 return {origin,close:()=>{server.close();server.closeAllConnections();if(certDir)rmSync(certDir,{recursive:true,force:true})}}
}
