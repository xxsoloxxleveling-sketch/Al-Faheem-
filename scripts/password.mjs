import {encode} from '../lib/auth.js'
let password=''
for await(const chunk of process.stdin)password+=chunk
password=password.replace(/\r?\n$/,'')
if(!password||password.length>256)throw Error('Invalid password length')
console.log(await encode(password))
