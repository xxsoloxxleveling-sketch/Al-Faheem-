import * as T from './three.module.min.js'

// Metres. Keep fixed architectural components instanced and animate only equipment.
export function model(){
 const group=new T.Group(), batches=new Map()
 const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,20),orb=new T.SphereGeometry(1,16,10)
 const oak=0xb27848, teak=0x684430, cream=0xfbe8ce, stone=0xdcc6ac, bronze=0x473631,black=0x202433,glass=0x8ec5d4,plant=0x3e7156
 const trim=new T.MeshBasicMaterial({color:0xffcf86}), pool=new T.MeshStandardMaterial({color:0x25bbc7,roughness:.19})
 const pane=new T.MeshStandardMaterial({color:glass,transparent:true,opacity:.22,depthWrite:false,metalness:.25})
 const mats=new Map()
 const add=(geo,c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>{
   if(!batches.has(geo))batches.set(geo,new Map())
   const map=batches.get(geo)
   if(!map.has(c))map.set(c,[])
   const mat=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(w,h,d))
   map.get(c).push(mat)
 }
 const b=(...args)=>add(cube,...args),r=(...args)=>add(round,...args),o=(...args)=>add(orb,...args)
 // Limestone plinth, terrace and sunken pool
 b(0x282838,0,-.42,.45,12.65,.38,8.8)
 b(teak,0,-.215,.45,12.48,.07,8.64)
 b(stone,0,-.11,.45,12.6,.17,8.7)
 b(pool,.3,.002,3.59,7.4,.06,1.88)
 for(let i=0;i<65;i++){
  const x=Math.sin(12*i)*3.42+.3,z=3.59+Math.cos(7.2*i)*.86
  b(i%2?0x73dade:0x30aabc,x,.037,z,.17+(i%6)*.046,.006,.018)
 }
 for(const z of [2.55,4.63])b(cream,.3,.043,z,7.82,.11,.18)
 for(const x of [-3.5,4.1])b(cream,x,.043,3.59,.22,.11,2)
 for(let i=0;i<13;i++)b(oak,-4.95+i*.105,.038,3.6,.098,.075,2.26)
 for(let i=0;i<4;i++)b(cream,-1+i*1.07,.07,2.89,1,.12,.55)
 // Front cutaway with two offset volumes and thin illuminated soffits
 for(let level=0;level<2;level++){
   const y=level*3.05
   b(cream,0,y+.08,-.55,10.55,.2,5.7)
   b(teak,0,y+.205,-.68,9.8,.05,5.14)
   for(let i=0;i<24;i++)b(i%3?0xe6c7a0:0xd5b78e,-4.79+i*.416,y+.237,-.64,.412,.018,5.04)
   b(cream,0,y+1.61,-3.17,10.06,2.9,.21)
   b(cream,-4.98,y+1.6,-.69,.19,2.95,5.13)
   b(stone,.02,y+1.6,-1.05,.14,2.94,4.25)
   b(cream,4.92,y+1.62,-2.22,.21,2.9,2.23)
   b(pane,4.95,y+1.63,.5,.04,2.69,3.31)
   for(let i=0;i<5;i++)b(black,4.96,y+1.62,-1.13+i*.84,.065,2.78,.066)
   b(oak,0,y+2.995,-.48,10.45,.1,5.8)
   b(trim,0,y+2.93,1.97,10.13,.03,.055)
   b(cream,0,y+3.13,-.55,10.7,.25,5.89)
   for(const x of [-4.9,4.9,.04])b(cream,x,y+1.62,2.04,.24,2.81,.22)
   for(const x of [-4.65,-.24])for(let i=0;i<6;i++)b(oak,x+i*.081,y+1.56,2.19,.04,2.85,.06)
 }
 // Upper lounge with upholstered seating, rug, split unit, reading lamp
 b(0xb89271,-2.26,3.31,-.36,3.65,.045,2.26)
 b(0xf1d8b3,-2.26,3.34,-.36,3.35,.02,2.03)
 b(0x987866,-2.57,3.49,-1.56,3.56,.33,1.1)
 for(let i=0;i<3;i++){
   const x=-3.7+i*1.14
   b(cream,x,3.72,-1.53,1.095,.22,1.02)
   b(stone,x,3.99,-2.01,1.095,.74,.24,-.1)
   b(i===1?teak:0xc28c56,x,4,-1.73,.53,.52,.17,-.16,0,(i-1)*.25)
 }
 r(bronze,-2.34,3.51,-.21,.38,.32,.38);r(cream,-2.34,3.73,-.21,.68,.12,.68)
 r(black,-.51,4.12,-2,.035,1.64,.035);r(trim,-.51,4.91,-2,.26,.33,.26)
 b(oak,-2.7,5.25,.75,2.35,1.4,.09)
 b(0xfffaf4,-2.7,5.13,.97,1.92,.58,.38)
 b(black,-2.7,4.96,1.175,1.73,.083,.05)
 // Fitted bedroom, paint sample wall and detailed bed
 b(0xe7b37f,3.6,4.9,-2.91,.78,1.61,.06)
 const paint=new T.Mesh(cube,new T.MeshStandardMaterial({color:0xb96a49}))
 paint.scale.set(4.62,2.63,.08);paint.position.set(2.44,4.67,-3.01);group.add(paint)
 for(let i=0;i<13;i++)b(teak,.29+i*.075,4.65,-2.93,.054,2.63,.1)
 b(bronze,2.45,3.55,-1,2.6,.4,3.1)
 b(cream,2.45,3.84,-1,2.67,.31,3.08)
 b(0x8e7564,2.45,4.13,-2.64,2.84,1.4,.23)
 b(0x587780,2.45,4.05,-.02,2.72,.15,1.08)
 for(const x of [1.83,3.07])b(0xfff6ee,x,4.08,-1.98,1.15,.23,.7,-.16)
 for(const x of [.63,4.28]){
   b(teak,x,3.65,-2.33,.64,.62,.7)
   r(black,x,5.57,-2.28,.015,.92,.015);o(trim,x,5.02,-2.28,.16,.16,.16)
 }
 b(pane,2.47,3.76,2.22,4.61,1,.04)
 b(black,2.47,4.26,2.22,4.65,.045,.07)
 // Electrical workshop and timber staircase
 b(teak,-3.42,1.55,-.85,1.72,2.74,.15)
 b(black,-3.42,1.57,-.7,1.24,1.64,.19)
 for(let row=0;row<3;row++)for(let j=0;j<6;j++){
   b(cream,-3.87+j*.18,1.1+row*.43,-.59,.155,.36,.07)
   b(j%3?black:0xc8102e,-3.87+j*.18,1.1+row*.43,-.54,.09,.14,.05)
 }
 for(let i=0;i<14;i++){
   b(teak,-1.22,.34+i*.202,1.04-i*.253,1.42,.11,.3)
   b(trim,-1.22,.31+i*.202,1.193-i*.253,1.38,.023,.02)
   if(!(i%2))b(black,-1.91,.82+i*.202,1.04-i*.253,.035,1,.035)
 }
 b(black,-1.91,2.65,-.57,.05,.065,4.26,.675)
 // Island, cupboards, marble sink and mixer
 for(let i=0;i<9;i++){
   b(i%2?teak:0x755039,.48+i*.49,.78,-2.53,.476,1.04,.93)
   b(oak,.48+i*.49,2.37,-2.8,.48,.94,.51)
 }
 b(trim,2.45,1.88,-2.53,4.3,.035,.1)
 b(cream,2.48,1.32,-2.51,4.51,.09,1)
 b(teak,2.63,.8,.22,3.14,1.06,1.27)
 for(let i=0;i<31;i++)b(oak,1.13+i*.1,.78,.874,.055,1.05,.064)
 b(cream,2.63,1.36,.22,3.3,.16,1.46)
 b(black,3,1.45,.15,.94,.04,.64)
 r(0xb49260,3,1.7,-.27,.045,.53,.045);b(0xb49260,3,1.96,-.09,.08,.08,.43)
 for(const x of [1.68,2.56,3.44]){
   r(black,x,2.63,-.12,.013,.71,.013);r(trim,x,2.26,-.12,.16,.12,.16)
   r(teak,x,.64,1.45,.046,.75,.046);r(bronze,x,.97,1.45,.27,.11,.27)
 }
 // Roof plant with animated fan blades
 for(const z of [-3.33,2.33])b(0x645347,0,6.31,z,10.61,.15,.105)
 for(const x of [-5.21,5.21])b(0x645347,x,6.31,-.51,.105,.15,5.65)
 for (const y of [2.88,5.93])b(trim,0,y,2.39,10.62,.044,.053)
 const fans=[]
 b(0xa9a69b,2.8,6.68,-1.24,3.1,.9,1.99)
 for(let i=0;i<24;i++)b(black,1.41+i*.12,6.71,-.239,.071,.68,.026)
 for(const x of [2.08,3.54]){
   r(black,x,7.14,-1.26,.58,.08,.58)
   const fan=new T.Group();fan.position.set(x,7.2,-1.26);group.add(fan);fans.push(fan)
   for(let i=0;i<3;i++){
    const blade=new T.Mesh(cube,new T.MeshStandardMaterial({color:0x64717c}))
    blade.scale.set(.97,.04,.093);blade.rotation.y=i*Math.PI/3;fan.add(blade)
   }
 }
 for(let j=0;j<12;j++)b(teak,-4.79+j*.33,6.34,-1.64,.16,.17,2.8)
 // Roof garden and planters
 for(const [x,y,z,h] of [[-5.52,.06,1.58,4.4],[5.48,.06,2.88,2.82],[-4,3.32,1.16,1.16],[.64,.25,1.45,1.33]]){
   r(bronze,x,y+.28,z,.32,.55,.32)
   r(teak,x,y+h*.5,z,.073,h,.073)
   for(let i=0;i<16;i++){
    const a=i*2.4,l=h*(.14+i%4*.015)
    o(i%2?plant:0x659151,x+Math.sin(a)*l*.78,y+h-(i%4)*.098,z+Math.cos(a)*l*.78,.14,.065,l*1.23,0,a,0)
   }
 }
 for(const [geo,map] of batches)for(const [color,matrices] of map){
  if(!mats.has(color))mats.set(color,color.isMaterial?color:new T.MeshStandardMaterial({color,roughness:.8}))
  const batch=new T.InstancedMesh(geo,mats.get(color),matrices.length)
  matrices.forEach((m,i)=>batch.setMatrixAt(i,m))
  batch.receiveShadow=true;batch.castShadow=color!==pane;group.add(batch)
 }
 return {group,fans,paint,trim}
}

const points={
 'ac-maintenance':[-2.72,5.12,1.27],electrical:[-3.4,1.5,-.45],
 plumbing:[3,1.6,.66],chiller:[2.8,7.28,-1.1],painting:[2.04,4.4,.2],renovation:[-.7,1.62,1.22]
}
export function mount({canvas,context,software,view,pins,controls,reduce,initial}){
 const renderer=software||new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-9,9,7,-7,.1,80)
 const {group,fans,paint,trim}=model()
 const sun=new T.DirectionalLight(0xffe5bf,2.35),sky=new T.HemisphereLight(0xfff6f2,0xa7b7d5,1.95)
 sun.position.set(4,11,8)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:35})
 sun.shadow.mapSize.set(1024,1024)
 sun.shadow.normalBias=.036
 renderer.shadowMap.enabled=view.clientWidth>480
 renderer.shadowMap.type=T.PCFSoftShadowMap
 scene.add(group,sky,sun)
 const lights=[[-2,4.97,.1],[2.3,5.2,.2],[-2,2,0],[2.4,2.38,0]].map(v=>{
   const l=new T.PointLight(0xffb961,1.8,6,1.7);l.position.set(...v);scene.add(l);return l
 })
 const cable=new T.LineBasicMaterial({color:0xffb537}),water=new T.LineBasicMaterial({color:0x26dbff})
 const overlays={}
 function trace(key,mat,pts){
   const line=new T.Line(new T.BufferGeometry().setFromPoints(pts.map(p=>new T.Vector3(...p))),mat)
   line.visible=false;scene.add(line);(overlays[key]??=[]).push(line)
 }
 for(let k=0;k<5;k++){
   const x=-3.44+k*.38
   trace('ac-maintenance',water,[[x,4.96,1.25],[x,4.64,1.68],[x+(k-2)*.084,4.51,2.35]])
 }
 for(const y of [.62,.72,.82])trace('plumbing',water,[[3,1.46,.95],[3,y,.95],[4.52,y,.95],[4.52,.3,2.2]])
 for(const y of [2.65,2.75])trace('electrical',cable,[[-3.45,2.2,-.49],[-3.45,y,-.49],[-3.45,y,2.36],[2.55,y,2.36]])
 const cold=new T.PointLight(0x79dfff,4,4)
 scene.add(cold)
 const base=new T.Vector3(0,2.97,0),target=base.clone(),look=base.clone()
 const coords=pins.map(b=>({b,v:new T.Vector3(...points[b.dataset.key])}))
 const day=controls.querySelector('[data-day]'),spin=controls.querySelector('[data-rotate]')
 let angle=.33,dest=.33,tilt=.27,tiltGoal=.27,zoom=1,zoomGoal=1
 let live=false,frame=0,prev=0,drag=null,night=false,auto=!reduce&&!software,epoch=0,chosen=initial
 const screen=new T.Vector3()
 function render(now){
  const delta=Math.min((now-prev)*.001,.08)
  prev=now
  if(auto)dest=.20+Math.sin((now-epoch)*.00032)*.31
  const t=reduce?1:1-Math.exp(-delta*5.2)
  angle+=(dest-angle)*t;tilt+=(tiltGoal-tilt)*t;zoom+=(zoomGoal-zoom)*t;look.lerp(target,t)
  camera.position.set(Math.sin(angle)*26,26*Math.tan(tilt),Math.cos(angle)*26).add(look)
  camera.zoom=zoom
  camera.lookAt(look);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  const moving=(!reduce&&!software)||auto
  if(moving)fans.forEach(f=>f.rotation.y+=delta*(chosen==='chiller'?7:1.3))
  cold.intensity=chosen==='ac-maintenance'||chosen==='plumbing'?5+(moving?Math.sin(now*.003):0):0
  if(chosen==='painting')paint.material.color.setHSL(.51+(moving?.06*Math.sin(now*.001):0),.41,.37)
  renderer.render(scene,camera)
  const w=view.clientWidth,h=view.clientHeight
  for(const {b,v} of coords){
   screen.copy(v).project(camera)
   const x=Math.min(w-22,Math.max(22,(screen.x+1)*w/2))
   const y=Math.min(h-22,Math.max(22,(1-screen.y)*h/2))
   b.style.transform='translate('+(x-w*parseFloat(b.style.left)/100-22)+'px,'+(y-h*parseFloat(b.style.top)/100-22)+'px)'
  }
 }
 function draw(now){
  frame=0
  if(!live)return
  if(now-prev>(software?55:31)||reduce)render(now)
  if(auto||(!reduce&&((!software&&['chiller','painting','ac-maintenance','plumbing'].includes(chosen))||Math.abs(dest-angle)+Math.abs(tiltGoal-tilt)+Math.abs(zoom-zoomGoal)+look.distanceTo(target)>.001)))frame=requestAnimationFrame(draw)
 }
 function wake(){if(live&&!frame)frame=requestAnimationFrame(draw)}
 function resize(){
   const w=view.clientWidth,h=view.clientHeight
   if(!w||!h)return
   renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
   renderer.setSize(w,h,false)
   const half=Math.max(6.62,8.75*h/w)
   camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right
   if(live)render(performance.now())
 }
 function rotate(value){auto=value;spin.setAttribute('aria-pressed',String(value));wake()}
 function focus(name){
   chosen=name;rotate(false)
   for(const [key,lines] of Object.entries(overlays))for(const line of lines)line.visible=key===name
   target.copy(base).lerp(new T.Vector3(...points[name]),.28)
   dest=name==='electrical'?.14:name==='plumbing'?-.18:.25
   tiltGoal=name==='chiller'?.55:.17
   zoomGoal=view.clientWidth<450?1.12:1.25
   cold.position.copy(new T.Vector3(...points[name]))
   trim.color.setHex(name==='electrical'?0xffaa44:0xffcf86)
   paint.material.color.setHex(0xb96a49)
   if(reduce&&live)render(performance.now())
 }
 function reset(){
  for(const line of Object.values(overlays).flat())line.visible=false
  paint.material.color.setHex(0xb96a49);trim.color.setHex(0xffcf86)
  target.copy(base);dest=.33;tiltGoal=.27;zoomGoal=1;chosen='';rotate(false)
  if(reduce&&live)render(performance.now())
 }
 day.onclick=()=>{
  night=!night;day.setAttribute('aria-pressed',String(night))
  sky.intensity=night?.52:1.95;sun.intensity=night?.38:2.35
  sky.color.setHex(night?0x86a9fc:0xfff6f2)
  lights.forEach(l=>l.intensity=night?9:1.8)
  view.classList.toggle('night',night);render(performance.now())
 }
 spin.onclick=()=>{if(auto)rotate(false);else{reset();epoch=performance.now();rotate(true)}}
 controls.querySelector('[data-home]').onclick=reset
 canvas.onpointerdown=e=>{drag=[e.clientX,dest];canvas.setPointerCapture(e.pointerId);rotate(false)}
 canvas.onpointermove=e=>{
  if(!drag)return
  dest=drag[1]-(e.clientX-drag[0])*.008
  if(reduce)render(performance.now());else wake()
 }
 canvas.onlostpointercapture=()=>drag=null
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null
 canvas.tabIndex=0
 canvas.setAttribute('aria-label',document.dir==='rtl'?'تدوير الفيلا بالسهمين':'Rotate villa with left and right arrow keys')
 canvas.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(false);dest+=e.key==='ArrowLeft'?.27:-.27;if(reduce)render(performance.now())}
 }
 spin.setAttribute('aria-pressed',String(auto))
 cold.position.set(...points[initial])
 const observer=new ResizeObserver(resize);observer.observe(view)
 resize();render(0)
 return {focus,run(value){live=value;if(value){render(performance.now());wake()}else{cancelAnimationFrame(frame);frame=0}}}
}
