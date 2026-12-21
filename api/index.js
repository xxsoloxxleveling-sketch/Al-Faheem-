import { handle } from '../dist/app.js'
import { storage } from '../lib/storage.js'
import * as blob from '@vercel/blob'

const store = storage(blob)
export default {
  async fetch(request) {
    try {
      const url = new URL(request.url)
      if (url.pathname === '/api/index' || url.pathname === '/api/index.js') {
        url.pathname = '/' + (url.searchParams.get('route') || '').replace(/^\/+/, '')
      }
      url.searchParams.delete('route')
      // Branch reviews use the shipped content and never touch customer records.
      if(process.env.VERCEL_ENV==='preview'){
        if(!['GET','HEAD'].includes(request.method))return new Response(
          url.searchParams.get('lang')==='ar'?'المعاينة فقط. لم يتم إرسال الطلب.':'Preview only. Your request was not submitted.',{status:403})
        if(url.pathname.startsWith('/admin'))return new Response('Administration is disabled on preview deployments.',{status:403})
        const res=await handle(request,url,{load:async()=>undefined},{})
        res.headers.set('X-Robots-Tag','noindex, nofollow')
        return res
      }
      return await handle(request, url, store, process.env)
    } catch (error) {
      console.error('Request failed',error.name,error.code || error.status || '')
      return new Response('Could not complete this request. Please try again shortly.', {
        status:503, headers:{'Cache-Control':'no-store'}
      })
    }
  }
}
