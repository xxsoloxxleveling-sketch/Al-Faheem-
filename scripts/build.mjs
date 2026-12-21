import { copyFileSync,readFileSync, mkdirSync, writeFileSync } from 'node:fs'
const read = name => readFileSync('worker/'+name,'utf8')
const style = {homeCss:'home',pageCss:'pages',adminCss:'admin',brandCss:'brand',upgradeCss:'upgrade'}
const declarations = Object.entries(style).map(([id,file])=>'const '+id+'='+JSON.stringify(read(file+'.css')))
mkdirSync('dist',{recursive:true})
writeFileSync('dist/app.js',[...declarations,...['index','home','pages','admin','tour'].map(id=>read(id+'.js'))].join('\n'))

for(const file of ['three.core.min.js','three.module.min.js'])copyFileSync('node_modules/three/build/'+file,'public/'+file)
copyFileSync('node_modules/three/LICENSE','public/three-license.txt')
