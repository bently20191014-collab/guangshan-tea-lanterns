// Integrate camera-relative walking and bicycle inertia with sliding collision.
let state={x:0,z:37,yaw:0,bike:false}
const keys=new Set()
let speed=0,stride=0,heading=0
const position=()=>[state.x,state.z]
function openAt(x,z){
 return Math.abs(x)<137&&Math.abs(z)<105&&lake(x,z)>1.07&&!blocks.some(([a,b,w,d])=>Math.abs(a-x)<w&&Math.abs(b-z)<d)
}
function move(dt){
 const horizontal=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))
 const forward=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'))
 if((horizontal||forward)&&guided){guided=false;renderLog()}
 guidance(dt)
 const active=horizontal||forward||guided
 const maximum=state.bike?(onRoad(...position())?(state.gold.length===3?22:16):9):6
 const delta=(active?maximum:0)-speed
 speed+=clamp(delta,-dt*(state.bike?21:70),dt*(state.bike?12:60))
 if(active&&!guided){
  const turn=state.yaw+atan2(horizontal,forward)-heading
  heading+=clamp(atan2(sin(turn),cos(turn)),-dt*(state.bike?4:18),dt*(state.bike?4:18))
 }
 const step=guided?Math.min(speed*dt,dist(position(),route[0])):speed*dt
 const x=state.x+sin(heading)*step,z=state.z-cos(heading)*step
 if(guided&&step>0&&!openAt(x,z)){speed=0;reroute();if(!route.length){guided=false;renderLog();notify("Path blocked: steer around the corner")}return}
 if(openAt(x,state.z))state.x=x
 if(openAt(state.x,z))state.z=z
 const y=height(...position())
 rider.position.set(state.x,y+.18,state.z)
 rider.rotation.y=-heading
 bicycle.visible=state.bike
 shadow.position.set(state.x,y+.22,state.z)
 stride+=speed*dt*(state.bike?.9:2)
 animateCourier(stride)
}
