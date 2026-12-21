import {preview} from "../lib/preview.js"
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
      if(process.env.VERCEL_ENV==='preview')return await preview(request,url,handle)
      return await handle(request, url, store, process.env)
    } catch (error) {
      console.error('Request failed',error.name,error.code || error.status || '')
      return new Response('Could not complete this request. Please try again shortly.', {
        status:503, headers:{'Cache-Control':'no-store'}
      })
    }
  }
}
