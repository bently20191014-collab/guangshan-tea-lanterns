// Let map clicks select discovered destinations and keep the active route visible.
mapCanvas.addEventListener('click',event=>{
 const r=mapCanvas.getBoundingClientRect()
 const x=(event.clientX-r.left)/r.width*320-160,z=(event.clientY-r.top)/r.height*320-160
 const site=sites.filter((s,i)=>state.visited.includes(i))
  .sort((a,b)=>dist([x,z],a)-dist([x,z],b))[0]
 if(site&&dist([x,z],site)<16){
  pin=site
  guided=false
  reroute()
  notify('Pinned '+site[2]+' · G to ride there')
 }else notify('Discover a place to pin it on the map')
})
function drawGuide(){
 if(!route.length)return
 const simplified=route.filter((_,i)=>i%4===0||i===route.length-1)
 ctx.setTransform(1,0,0,1,160,160)
 ctx.lineWidth=3;ctx.strokeStyle='#ed5132'
 ctx.beginPath();ctx.moveTo(...position())
 for(const [x,z] of simplified)ctx.lineTo(x,z)
 ctx.stroke()
 const d=destination
 ctx.fillStyle='#f4d548';ctx.beginPath();ctx.arc(d[0],d[1],5,0,2*PI);ctx.fill()
}
