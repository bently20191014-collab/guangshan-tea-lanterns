// Plot north-up roads, landmarks, a route and the courier’s facing on parchment.
const mapCanvas=document.querySelector('#map'),ctx=mapCanvas.getContext('2d')
function drawMap(route=[]){
 ctx.setTransform(1,0,0,1,160,160)
 ctx.fillStyle='#91a783';ctx.fillRect(-160,-160,320,320)
 ctx.fillStyle='#739da9';ctx.beginPath();ctx.ellipse(115,-5,36,49,0,0,7);ctx.fill()
 function line(points,color,width){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath()
  points.forEach(([x,z])=>ctx.lineTo(x,z));ctx.stroke()
 }
 for(const [a,b] of roads)line([nodes[a],nodes[b]],'#fff1c4',5)
 drawGuide()
 for(const [x,z,label] of sites){
  ctx.fillStyle='#253e36';ctx.beginPath();ctx.arc(x,z,4.8,0,Math.PI*2);ctx.fill()
  ctx.textAlign='center';ctx.font='bold 15px Arial'
  ctx.fillText(label==='County Town'?'Town':label==='Sima Guang Shrine'?'Shrine':label==='Flower Drum Stage'?'Opera':label.split(' ')[0],x,z-9)
 }
 ctx.fillText('N',0,-126)
 ctx.translate(...position());ctx.rotate(state.yaw)
 ctx.fillStyle='#ed421c';ctx.strokeStyle='white';ctx.lineWidth=3
 ctx.beginPath();ctx.moveTo(0,-17);ctx.lineTo(-11,12);ctx.lineTo(0,7);ctx.lineTo(11,12);ctx.closePath();ctx.fill();ctx.stroke()
}
