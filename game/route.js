// Find a collision-free ride over a two-metre grid with a paved-road discount.
function itinerary(from,to){
 const grid=p=>p.slice(0,2).map(v=>2*Math.round(v/2))
 const first=grid(from),frontier=new PathHeap()
 frontier.push({at:first,cost:0,score:0})
 const best=new Map([[String(first),0]])
 while(frontier.length){
  const current=frontier.pop()
  const {at,cost}=current
  if(cost>best.get(String(at)))continue
  if(dist(at,to)<3&&openAt(...to)&&openAt((at[0]+to[0])/2,(at[1]+to[1])/2)){
   const path=[to]
   for(let item=current;item.previous;item=item.previous)path.unshift(item.at)
   return path
  }
  for(const dx of [-2,0,2])for(const dz of [-2,0,2]){
   const next=[at[0]+dx,at[1]+dz],key=String(next)
   if(!dx&&!dz)continue;
   if(!openAt(...next)||!openAt(at[0]+dx/2,at[1]+dz/2)||!openAt(at[0]+dx*.25,at[1]+dz*.25)||!openAt(at[0]+dx*.75,at[1]+dz*.75))continue
   const weight=cost+hypot(dx,dz)*(onRoad(...next)?1:1.7)
   if(weight>=(best.get(key)??Infinity))continue
   best.set(key,weight)
   frontier.push({at:next,cost:weight,score:weight+dist(next,to),previous:current})
  }
 }
 return [to]
}
let route=[],guided=false,pin=null,destination=null
function reroute(){
 destination=pin||objective()
 route=destination?itinerary(position(),destination):[]
}
function toggleGuide(){
 guided=!guided
 reroute()
 if(!destination)guided=false
 speed=0
}
function guidance(dt){
 if(!destination)return
 if(dist(position(),destination)<2.2){
  if(guided){speed=0;guided=false;renderLog()}
  guided=false
  if(pin){pin=null;reroute()}
  return
 }
 while(route.length>1&&dist(position(),route[0])<.8)route.shift()
 if(!guided){
  if(route.length&&dist(position(),route[0])>7)reroute()
  return
 }
 const [a,b]=route[0],target=atan2(a-state.x,state.z-b)
 heading=target
 const delta=target-state.yaw
 state.yaw+=atan2(sin(delta),cos(delta))*(1-Math.exp(-5*dt))
}
