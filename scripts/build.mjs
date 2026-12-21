import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
const read = name => readFileSync('worker/'+name,'utf8')
const style = {homeCss:'home',pageCss:'pages',adminCss:'admin',brandCss:'brand'}
const declarations = Object.entries(style).map(([id,file])=>'const '+id+'='+JSON.stringify(read(file+'.css')))
mkdirSync('dist',{recursive:true})
writeFileSync('dist/app.js',[...declarations,...['index','home','pages','admin','studio'].map(id=>read(id+'.js'))].join('\n'))
