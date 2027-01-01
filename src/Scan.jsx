import {useLayoutEffect,useRef} from 'react'
import {vertices,indices} from './mesh.json'

// MediaPipe canonical mesh, Apache 2.0. See public/mediapipe-license.txt.
// Small software depth buffer keeps the scan available without WebGL or camera access.
const size=400
const points=Array.from({length:vertices.length/3},(_,i)=>vertices.slice(3*i,3*i+3))
const normals=points.map(()=>[0,0,0])
const triangles=[]
for(let i=0;i<indices.length;i+=3){
 const tri=indices.slice(i,i+3)
 triangles.push(tri)
 const [a,b,c]=tri.map(n=>points[n])
 const [x,y,z]=b.map((n,j)=>n-a[j]),[u,v,w]=c.map((n,j)=>n-a[j])
 const normal=[y*w-z*v,z*u-x*w,x*v-y*u]
 for(const j of tri)normal.forEach((val,k)=>{normals[j][k]+=val})
}
normals.forEach(n=>{
 const d=Math.hypot(...n)||1
 for(let k=0;k<3;k++)n[k]/=d
})
function draw(canvas,f){
 const ctx=canvas.getContext('2d')
 const image=ctx.createImageData(size,size),data=image.data
 const depth=new Float32Array(size*size).fill(-1e3)
 const angle=.61*Math.cos(f*.021),s=Math.sin(angle),c=Math.cos(angle)
 const scan=(f%78)/78*420-10
 const blink=Math.max(0,1-Math.abs((f%91)-65)/5)
 const rotated=points.map(([x,y,z],i)=>{
  const [a,b,d]=normals[i]
  const lid=(Math.abs(x)>1.8&&Math.abs(x)<4.6&&Math.abs(y-2.63)<.5)
  if(lid)y+=(2.63-y)*blink
  return [200+20*(c*x+s*(z-3)),188-20*y,c*z-s*x,a*c+s*d,b,d*c-a*s]
 })
 for(const tri of triangles){
  const [a,b,d]=tri.map(i=>rotated[i])
  const x0=Math.max(0,Math.floor(Math.min(a[0],b[0],d[0]))),x1=Math.min(399,Math.ceil(Math.max(a[0],b[0],d[0])))
  const y0=Math.max(0,Math.floor(Math.min(a[1],b[1],d[1]))),y1=Math.min(399,Math.ceil(Math.max(a[1],b[1],d[1])))
  const ax=a[0]-d[0],ay=a[1]-d[1],bx=b[0]-d[0],by=b[1]-d[1]
  const det=ax*by-ay*bx
  if(Math.abs(det)<.01)continue
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const u=((x-d[0])*by-(y-d[1])*bx)/det,v=(ax*(y-d[1])-ay*(x-d[0]))/det,w=1-u-v
   if(Math.min(u,v,w)<-.0001)continue
   const offset=y*size+x,z=u*a[2]+v*b[2]+w*d[2]
   if(z<depth[offset])continue
   depth[offset]=z
   const nx=u*a[3]+v*b[3]+w*d[3],ny=u*a[4]+v*b[4]+w*d[4],nz=u*a[5]+v*b[5]+w*d[5]
   const light=Math.max(0,.65*ny-.6*nx+.46*nz)
   const shine=Math.pow(Math.max(0,.82*nz-.38*nx+.42*ny),20)
   const edge=(1-Math.abs(nz))**3
   const band=Math.abs(y-scan+z*3)
   const lines=Math.abs((y-z*6+90)%6-3)<.7
   const beam=band<2?1:Math.max(0,1-band/25)**3*.45
   const lum=light*.52+shine*.46+edge*.87+beam+(lines?.21:.01)
   const p=offset*4
   data[p]=12+lum*125+beam*170+shine*65
   data[p+1]=54+lum*201
   data[p+2]=72+lum*190+edge*40
   data[p+3]=247
  }
 }
 ctx.putImageData(image,0,0)
}
// The hero and collection use the same pose. Rasterize it once after layout.
let poster
export function Scan({frame=22,still=false}){
 const ref=useRef(null)
 useLayoutEffect(()=>{
  const canvas=ref.current
  if(!still){draw(canvas,frame);return}
  function paint(){
   if(!poster){
    poster=document.createElement('canvas')
    poster.width=poster.height=size
    draw(poster,27)
   }
   canvas.getContext('2d').drawImage(poster,0,0)
  }
  const timer=setTimeout(paint,0)
  return ()=>clearTimeout(timer)
 },[frame,still])
 return <canvas className="faceMesh" width={size} height={size} ref={ref}/>
}
Scan.propTypes={frame:()=>null,still:()=>null}
