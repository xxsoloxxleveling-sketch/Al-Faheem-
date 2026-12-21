// Optional CPU projection for browsers without WebGL2. Same mesh transforms,
// camera and hotspots as the GPU path. Cache the static model in world space.
import * as T from './three.module.min.js'
export function rasterizer(canvas){
 const ctx=canvas.getContext('2d',{alpha:true})
 let pixels,depth,w,h,staticFaces,staticPoints,projected
 const v=new T.Vector3(),normal=new T.Vector3(),m=new T.Matrix4(),mat=new T.Matrix4()
 const light=new T.Vector3(.36,.83,.55).normalize()
 function cache(group,fixed){
  let faces=[],points=[]
  group.updateMatrixWorld()
  group.traverse(obj=>{
   if(!obj.isMesh||!!obj.isInstancedMesh!==fixed||obj.material.transparent)return
   const geo=obj.geometry,attr=geo.attributes,index=geo.index
   for(let i=0;i<(obj.count||1);i++){
    if(fixed){obj.getMatrixAt(i,m);mat.multiplyMatrices(obj.matrixWorld,m)}
    else mat.copy(obj.matrixWorld)
    const base=points.length
    for(let j=0;j<attr.position.count;j++){
     v.fromBufferAttribute(attr.position,j).applyMatrix4(mat)
     points.push(v.x,v.y,v.z)
    }
    const N=new T.Matrix3().getNormalMatrix(mat)
    for(let j=0;j<index.count;j+=3){
     const a=index.getX(j),b=index.getX(j+1),c=index.getX(j+2)
     normal.fromBufferAttribute(attr.normal,a).applyNormalMatrix(N)
     const intensity=obj.material.isMeshBasicMaterial?1.4:.55+.57*Math.max(0,normal.dot(light))+.11*normal.y
     const color=obj.material.color.clone().multiplyScalar(intensity).getHex()
     const red=color>>16,green=(color>>8)&255,blue=color&255
     const day=(255<<24)|(blue<<16)|(green<<8)|red
     const warm=points[base+3*a+1]<6.03&&points[base+3*a+1]>.2&&Math.abs(points[base+3*a])<4.93
     const night=obj.material.isMeshBasicMaterial?day:((255<<24)|((blue*(warm?.53:.7))<<16)|((green*(warm?.71:.47))<<8)|(red*(warm?.98:.32)|0))
     faces.push(base+3*a,base+3*b,base+3*c,day,night)
    }
   }
  })
  return [new Float32Array(points),new Int32Array(faces),new Float32Array(points.length)]
 }
 function draw(V,positions,faces,P,night,buffer){
  for(let i=0;i<positions.length;i+=3){
   const x=positions[i],y=positions[i+1],z=positions[i+2]
   P[i]=(V[0]*x+V[4]*y+V[8]*z+V[12]+1)*w*.5
   P[i+1]=(1-V[1]*x-V[5]*y-V[9]*z-V[13])*h*.5
   P[i+2]=V[2]*x+V[6]*y+V[10]*z+V[14]
  }
  for(let i=0;i<faces.length;i+=5){
   const a=faces[i],b=faces[i+1],c=faces[i+2],x0=P[a],y0=P[a+1],z0=P[a+2]
   const x1=P[b],y1=P[b+1],x2=P[c],y2=P[c+1]
   const ux=x1-x0,uy=y1-y0,vx=x2-x0,vy=y2-y0,area=ux*vy-uy*vx
   if(area>=-.02)continue
   const left=Math.max(0,Math.floor(Math.min(x0,x1,x2))),right=Math.min(w-1,Math.ceil(Math.max(x0,x1,x2)))
   const top=Math.max(0,Math.floor(Math.min(y0,y1,y2))),bottom=Math.min(h-1,Math.ceil(Math.max(y0,y1,y2)))
   const du=vy/area,dv=-uy/area,zu=P[b+2]-z0,zv=P[c+2]-z0,color=faces[i+(night?4:3)]
   for(let y=top;y<=bottom;y++){
    let u=((left+.5-x0)*vy-(y+.5-y0)*vx)/area,v=((y+.5-y0)*ux-(left+.5-x0)*uy)/area
    for(let x=left,off=y*w+x;x<=right;x++,off++,u+=du,v+=dv){
     if(u<0||v<0||u+v>1)continue
     const z=z0+u*zu+v*zv
     if(z<depth[off]){depth[off]=z;buffer[off]=color}
    }
   }
  }
 }
 return {
  shadowMap:{},setPixelRatio(){},
  setSize(width,height){
   const scale=Math.min(1.4,720/width)
   w=canvas.width=Math.round(width*scale);h=canvas.height=Math.round(height*scale)
   depth=new Float32Array(w*h);pixels=ctx.createImageData(w,h)
  },
  render(scene,camera){
   const group=scene.children.find(c=>c.isGroup)
   if(!staticFaces)[staticPoints,staticFaces,projected]=cache(group,true)
   const matrix=m.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).elements.slice()
   const night=scene.children.find(c=>c.isHemisphereLight).intensity<1
   const colors=new Uint32Array(pixels.data.buffer)
   depth.fill(Infinity);colors.fill(0)
   draw(matrix,staticPoints,staticFaces,projected,night,colors)
   draw(matrix,...cache(group,false),night,colors)
   ctx.putImageData(pixels,0,0)
   scene.traverseVisible(obj=>{
    if(!obj.isLine)return
    const a=obj.geometry.attributes.position
    ctx.strokeStyle='#'+obj.material.color.getHexString()
    ctx.lineWidth=1.9
    ctx.beginPath()
    for(let i=0;i<a.count;i++){
     v.fromBufferAttribute(a,i).project(camera)
     ctx.lineTo((v.x+1)*w*.5,(1-v.y)*h*.5)
    }
    ctx.stroke()
   })
  }
 }
}
