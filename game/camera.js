// Orbit on drag and shorten the chase arm near buildings.
let pitch=.14,zoom=7.8,drag=false
const surface=renderer.domElement
surface.onpointerdown=e=>{drag=true;surface.setPointerCapture(e.pointerId)}
surface.onlostpointercapture=()=>drag=false
surface.onpointermove=e=>{
 if(!drag)return
 state.yaw+=e.movementX*.006
 pitch=clamp(pitch+e.movementY*.004,.04,.78)
}
surface.onwheel=e=>zoom=clamp(zoom+e.deltaY*.006,4,13)
let arm=zoom
function follow(dt){
 state.yaw+=((keys.has('KeyX')?1:0)-(keys.has('KeyZ')?1:0))*dt*1.95
 const angle=state.yaw,dx=-sin(angle),dz=cos(angle)
 const {x,y,z}=rider.position
 let limit=zoom
 for(let i=1;i<zoom;i+=.45){
  if(blocks.some(([a,b,w,d,h])=>Math.abs(a-x-i*dx)<w+.7&&Math.abs(b-z-i*dz)<d+.7&&y+2+i*pitch<h)){
   limit=i-.45;break
  }
 }
 arm=Math.min(limit,arm+dt*9)
 const X=x+arm*dx,Z=z+arm*dz
 camera.position.set(X,Math.max(y+2.25+pitch*arm,height(X,Z)+1.1),Z)
 camera.lookAt(x-dx*3,y+1.55,z-dz*3)
 sky.position.copy(camera.position)
 camera.updateMatrixWorld()
}
