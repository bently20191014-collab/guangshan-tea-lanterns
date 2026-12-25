// Batch repeated handcrafted shapes by geometry and surface for one draw per family.
const T=THREE,scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.12,530)
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false})
renderer.outputColorSpace=T.SRGBColorSpace
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=1.07
const gl=renderer.getContext(),debugRenderer=gl.getExtension('WEBGL_debug_renderer_info')
const gpuName=debugRenderer?gl.getParameter(debugRenderer.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)
let quality='auto',renderScale=.85
try{quality=localStorage.getItem('gs.quality')||'auto'}catch{}
if(!['auto','high','medium','low'].includes(quality))quality='auto'
renderScale={auto:.85,high:1,medium:.78,low:.58}[quality]
let fpsFrames=[],fpsStamp=0,fpsHold=0
function setQuality(q){
 quality=q;renderScale={auto:.85,high:1,medium:.78,low:.58}[q];resize()
 try{localStorage.setItem('gs.quality',q)}catch{}
 const b=document.getElementById('quality');if(b)b.textContent='Q / '+q.toUpperCase()
}
function perf(now,ms){
 if(ms>0&&ms<500)fpsFrames.push(ms)
 if(now-fpsStamp<1500)return
 let d=fpsFrames.slice().sort((a,b)=>a-b);fpsFrames=[];fpsStamp=now
 if(d.length<3)return
 let mid=d[Math.floor(d.length*.5)],p95=d[Math.floor(d.length*.95)]
 let fps=1000/(d.reduce((a,b)=>a+b,0)/d.length)
 const panel=document.getElementById('perf')
 if(panel)panel.textContent=Math.round(fps)+' FPS | p95 '+p95.toFixed(1)+' ms | '+renderer.domElement.width+'x'+renderer.domElement.height+' | '+renderer.info.render.calls+' draws'
 window.__gsPerf={fps,p95,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,scale:renderScale,gpu:gpuName}
 if(quality==='auto'&&now-fpsHold>3600){
  let next=renderScale
  if(p95>25)next=Math.max(.5,renderScale-.10)
  else if(p95<17.6&&fps>=54)next=Math.min(1,renderScale+.05)
  if(next!==renderScale){renderScale=next;resize();fpsHold=now}
 }
}

document.body.prepend(renderer.domElement)
function resize(){
 camera.aspect=innerWidth/innerHeight
 camera.updateProjectionMatrix()
 renderer.setSize(Math.ceil(innerWidth*renderScale),Math.ceil(innerHeight*renderScale),false)
 renderer.domElement.style.width=innerWidth+"px"
 renderer.domElement.style.height=innerHeight+"px"
}
resize()
addEventListener('resize',resize)
const shapes={box:new T.BoxGeometry(),stone:new T.IcosahedronGeometry(1),cone:new T.ConeGeometry(1,1,8),post:new T.CylinderGeometry(1,1,1,6),gem:new T.IcosahedronGeometry(1),ring:new T.TorusGeometry(.4,.035,6,18)}
const paint=new T.MeshLambertMaterial({flatShading:true}),ink=new T.MeshBasicMaterial();const localMaterials=new Map()
const batches=new Map(),blocks=[]
let parent=null
function part(type,color,x,y,z,w,h,d,ry=0,rz=0,lit=false){
 const obj=new T.Object3D()
 obj.position.set(x,y,z)
 obj.rotation.set(0,ry,rz,'YXZ')
 obj.scale.set(w,h,d)
 obj.updateMatrix()
 if(parent){
  const mk=String(color)+'/'+lit; if(!localMaterials.has(mk))localMaterials.set(mk,lit?new T.MeshBasicMaterial({color}):new T.MeshLambertMaterial({color,flatShading:true})); const mesh=new T.Mesh(shapes[type],localMaterials.get(mk))
  mesh.applyMatrix4(obj.matrix)
  parent.add(mesh)
  return mesh
 }
 const tileX=Math.floor(x/58),tileZ=Math.floor(z/58)
 const key=type+(lit?'Glow':'')+'_'+tileX+'_'+tileZ
 if(!batches.has(key)) batches.set(key,{type,lit,items:[]})
 batches.get(key).items.push([obj.matrix,new T.Color(color)])
}
const box=(...args)=>part('box',...args)
const stone=(...args)=>part('stone',...args)
const post=(...args)=>part('post',...args)
function bake(){
 for(const {type,lit,items} of batches.values()){
  const mesh=new T.InstancedMesh(shapes[type],lit?ink:paint,items.length)
  items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  mesh.computeBoundingSphere();scene.add(mesh)
 }
 batches.clear()
}
function group(x,y,z){
 const g=new T.Group()
 g.position.set(x,y,z)
 scene.add(g)
 return g
}
