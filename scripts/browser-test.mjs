// Browser integration checks use only local HTML and synthetic data.
import {fixture} from './fixture.mjs'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
if(process.env.VERCEL_ENV==='preview'||process.argv.includes('--local')){
 const {chromium}=await import('playwright-core')
 const {default:binary}=await import('@sparticuz/chromium')
 const browserArgs=binary.args.filter(arg=>arg!=='--disable-web-security'&&arg!=='--disable-site-isolation-trials'&&!/^--disable-features=.*(?:IsolateOrigins|site-per-process)/i.test(arg))
 const browser=await chromium.launch({args:browserArgs,executablePath:await binary.executablePath(),headless:true})
 const local=await fixture({secure:true})
 try{
 const p=await browser.newPage({reducedMotion:'reduce',deviceScaleFactor:.6,ignoreHTTPSErrors:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>new URL(r.request().url()).origin===local.origin?r.continue():r.abort())
 p.on('response',r=>{if(r.status()>=400){const req=r.request(),url=new URL(r.url()),sent=req.headers().origin;console.log('HTTP',r.status(),url.pathname);if(req.method()==='POST')console.log('POST origin check:',sent===undefined?'missing':sent===url.origin?'match':'mismatch')}})
 const goto=async path=>{const res=await p.goto(local.origin+path,{waitUntil:'load'});assert.equal(res.status(),200,path);await p.evaluate(()=>document.fonts.ready)}
 p.setDefaultTimeout(6000)
 for(let [width,height] of [[1440,900],[390,844],[820,1180],[1180,820],[844,390],[360,800],[768,1024],[1920,1080],[430,932],[1366,768],[1024,1366]]){
 await p.setViewportSize({width,height})
 for(let path of ['/', '/?lang=ar','/services','/services/ac-maintenance','/quote','/projects','/about','/contact']){
 await goto(path)
 const delta=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
 if(delta>2)errors.push([path,width,delta])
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
 await p.locator('[name=media]').setInputFiles({name:'sample.webp',mimeType:'image/webp',buffer:await readFile('public/1.webp')})
 await next.click()
 for(const [name,v] of Object.entries({area:'Test',name:'QA',phone:'123456789'}))await p.fill('input[name='+name+']',v)
 await next.click()
 assert.match(await p.locator('#summary').innerText(),/AC Maintenance, Electrical/)
 await p.getByRole('button',{name:'Edit Job details'}).click()
 await p.fill('[name=message]','Please check the AC and lighting.')
 await next.click()
 await next.click()
 assert.match(await p.locator('#summary').innerText(),/Please check the AC and lighting/)
 await next.click()
 await p.waitForSelector('.wizard.success').catch(async e=>{
   console.error('Form state',await p.locator('#step').innerText(),await p.locator('.wizard output').innerText(),errors)
   throw e
 })
 assert.match(await p.locator('.wizard output').innerText(),/AF-1/)
 await goto('/admin')
 await p.locator('form[action="/admin/demo"] button').click()
 await p.waitForSelector('.welcome').catch(async e=>{console.error('Admin demo state',p.url(),'cookie names',JSON.stringify((await p.context().cookies()).map(c=>c.name)),'body',JSON.stringify((await p.locator('body').innerText()).slice(0,220)));throw e})
 await p.locator('[data-go="lead:1"]').first().click()
 await p.waitForSelector('dialog[open]')
 await p.waitForSelector('dialog a[download]')
 await p.fill('[name=amount]','490')
 await p.fill('[name=date]','2027-01-08T12:00')
 await p.selectOption('[name=status]','Quoted')
 await p.click('#publish')
 await p.waitForSelector('dialog',{state:'hidden'})
 await p.click('#tabs [data-go=more]')
 await p.click('#screen [data-go=calendar]')
 await p.waitForSelector('[data-date="2027-01-08T12:00"]')
 console.log('Wizard, private upload, demo inbox, quote and calendar passed')
 console.log('UI errors',JSON.stringify(errors).slice(0,700))
 assert.deepEqual(errors,[])
 } finally{local.close();await browser.close()}
}
