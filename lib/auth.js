import {scrypt,randomBytes,timingSafeEqual,createHash} from 'node:crypto'
import {promisify} from 'node:util'
const derive=promisify(scrypt)
const digest=s=>createHash('sha256').update(s).digest('hex')
const key='private/auth.json', ttl=12*3600
const cookie='__Host-af_admin'
const clean=password=>typeof password==='string'&&password.length>0&&password.length<=256
export async function encode(password){
 const salt=randomBytes(16).toString('hex')
 return salt+':'+(await derive(password,salt,64,{N:32768,maxmem:64*1024*1024})).toString('hex')
}
async function matches(password,record){
 if(!clean(password)||! /^[a-f0-9]{32}:[a-f0-9]{128}$/.test(record))return false
 const [salt,expected]=record.split(':')
 return timingSafeEqual(await derive(password,salt,64,{N:32768,maxmem:64*1024*1024}),Buffer.from(expected,'hex'))
}
function redirect(token=''){
 return new Response(null,{status:303,headers:{Location:'/admin','Cache-Control':'no-store',
  'Set-Cookie':cookie+'='+token+'; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age='+(token?ttl:0)}})
}
export function account(req,store,env){
 const token=(req.headers.get('cookie')||'').split(/;\s*/).find(c=>c.startsWith(cookie+'='))?.slice(cookie.length+1)
 const configured=env.ADMIN_HASH&&env.ADMIN_USER
 const version=configured?digest(env.ADMIN_HASH+':'+env.ADMIN_USER):''
 const session=token?digest(token):null
 function valid(state){return !!(configured&&session&&state?.version===version&&state.sessions.some(s=>s.id===session&&s.until>Date.now()))}
 return {
  async allowed(){return !!session&&valid(await store.load(key))},
  async logout(){
   if(session)await store.update(key,state=>valid(state)?{data:{...state,sessions:state.sessions.filter(s=>s.id!==session)}}:{})
   return redirect()
  },
  async login(form,render,changing=false){
   if(!configured)return render('Sign-in is unavailable.',503)
   const now=Date.now()
   const password=form.get('password')
   const replacement=form.get('replacement')
   if(changing&&(!clean(replacement)||replacement.length<12||replacement!==form.get('confirm')||replacement===password))
     return render('Enter a different password of at least 12 characters and confirm it.',400)
   return store.update(key,async state=>{
    if(state?.version!==version)state={version,sessions:[],tries:[]}
    if(changing&&!valid(state))return {result:redirect()}
    const tries=state.tries.filter(t=>t>now-10*60*1000)
    if(tries.length>=5)return {result:render('Too many attempts. Try again in 10 minutes.',429)}
    if(!await matches(password,state.hash||env.ADMIN_HASH)||(!changing&&form.get('username')!==env.ADMIN_USER)){
     return {data:{...state,tries:[...tries,now]},result:render('Check your sign-in details.',401)}
    }
    const next=randomBytes(32).toString('hex')
    const sessions=changing?[]:state.sessions.filter(s=>s.until>now).slice(-4)
    if(changing)state.hash=await encode(replacement)
    sessions.push({id:digest(next),until:now+ttl*1000})
    return {data:{...state,tries:[],sessions},result:redirect(next)}
   })
  }
 }
}
