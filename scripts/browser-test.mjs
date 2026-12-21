// Browser integration checks use only local HTML and synthetic data.
import {handle} from '../dist/app.js'
import {preview} from '../lib/preview.js'
import {readFile,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
if(process.env.VERCEL_ENV==='preview'){
 const {chromium}=await import('playwright-core')
 const {default:binary}=await import('@sparticuz/chromium')
 const browser=await chromium.launch({args:binary.args,executablePath:await binary.executablePath(),headless:true})
 try{
 const p=await browser.newPage({reducedMotion:'reduce',deviceScaleFactor:.6})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',async r=>{
 const q=r.request(),u=new URL(q.url())
 if(u.hostname!=='studio.test'||u.pathname.includes('..'))return r.abort()
 if(/\.(js|css|woff|svg|webp|webmanifest)$/.test(u.pathname))return r.fulfill({path:'public'+u.pathname})
 const req=new Request(u,{method:q.method(),headers:await q.allHeaders(),body:q.postDataBuffer()||undefined})
 const res=await preview(req,u,handle)
 const headers=Object.fromEntries(res.headers)
 return r.fulfill({status:res.status,headers,body:Buffer.from(await res.arrayBuffer())})
 })
 const goto=async path=>{await p.goto('https://studio.test'+path,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready)}
 p.setDefaultTimeout(3500)
 for(let [width,height] of [[1440,900],[390,844],[820,1180],[1180,820],[844,390],[360,800],[768,1024],[1920,1080],[430,932],[1366,768],[1024,1366]]){
 await p.setViewportSize({width,height})
 for(let path of ['/', '/?lang=ar','/services','/services/ac-maintenance','/quote','/projects','/about','/contact']){
 await goto(path)
 const delta=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
 if(delta>2)errors.push([path,width,delta])
 if([1440,390,820].includes(width)&&path==='/'){
 let image=await p.screenshot({type:'jpeg',quality:50})
 await writeFile('public/check'+width+'.txt',image.toString('base64'))
 }
 }
 console.log('Checked viewport',width,height)
 }
 await p.setViewportSize({width:390,height:844})
 await goto('/')
 await p.locator('[data-slide="1"]').click()
 await p.locator('.finder a').first().click()
 await p.locator('.choices span').first().click()
 let next=p.locator('.wizard button[type=submit]')
 await next.click()
 await p.locator('input[name=jobs] + span').nth(1).click()
 await next.click()
 await next.click()
 for(const [name,v] of Object.entries({area:'Test',name:'QA',phone:'123456789'}))await p.fill('input[name='+name+']',v)
 await next.click()
 await next.click()
 await p.waitForSelector('.wizard.success')
 await goto('/admin')
 await p.locator('form[action="/admin/demo"] button').click()
 await p.waitForSelector('.welcome')
 await p.locator('[data-go="lead:1"]').first().click()
 await p.waitForSelector('dialog[open]')
 console.log('Wizard and demo inbox passed')
 console.log('UI errors',JSON.stringify(errors).slice(0,700))
 if(errors.length)console.log('CHECK ISSUES ABOVE')
 } finally{await browser.close()}
}
