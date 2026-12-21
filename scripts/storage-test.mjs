// Test the deployed SDK with an isolated, disposable record. Never open production records.
import assert from 'node:assert/strict'
import {handle} from '../dist/app.js'
import {encode} from '../lib/auth.js'
import {storage} from '../lib/storage.js'
if (process.env.VERCEL_ENV === 'production') {
  assert.ok(process.env.ADMIN_USER && /^[a-f0-9]{32}:[a-f0-9]{128}$/.test(process.env.ADMIN_HASH || ''), 'Missing admin configuration')
  const blob = await import('@vercel/blob')
  const key = 'build-tests/'+crypto.randomUUID()+'.json'
  const db = storage(blob)
  const store = {
    load: path => path === 'private/auth.json' ? db.load(key) : undefined,
    update: (path,fn) => {
      assert.equal(path,'private/auth.json')
      return db.update(key,fn)
    }
  }
  const password=crypto.randomUUID()
  const env={ADMIN_HASH:await encode(password),ADMIN_USER:'fixture'}
  const origin='https://test.example'
  let cookie=''
  const call=(path,body)=>{
    const url=new URL(path,origin)
    return handle(new Request(url,{method:body?'POST':'GET',headers:{origin,cookie},body}),url,store,env)
  }
  try {
    const result=await call('/admin/login',new URLSearchParams({username:env.ADMIN_USER,password}))
    assert.equal(result.status,303)
    cookie=result.headers.get('set-cookie').split(';')[0]
    assert.equal((await call('/backup')).status,200)
    assert.equal((await call('/admin/logout',new URLSearchParams())).status,303)
    assert.equal((await call('/backup')).status,403)
  } finally {
    await blob.del(key)
  }
  console.log('Private storage sign-in, session and sign-out passed')
}
