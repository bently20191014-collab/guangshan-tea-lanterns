// Assemble silk lamps with brass caps, tassels and sagging garlands.
function lamp(x,y,z,s=1,color=0xff3922,lit=true){
 stone(color,x,y,z,.42*s,.54*s,.42*s,0,0,lit)
 for(const sign of [-1,1]){
  post(wood,x,y+sign*.47*s,z,.23*s,.1*s,.23*s)
  post(gold,x,y+sign*.39*s,z,.31*s,.052*s,.31*s,0,0,true)
 }
 post(gold,x,y-.71*s,z,.055*s,.42*s,.055*s,0,0,true)
}
function strand(z,h){
 for(let i=-6;i<=6;i++){
  const x=i*1.16,y=h+(i/6)**2*1.22
  box(wood,x,y,z,1.3,.052,.056,0,atan2(i*.41,7))
  if(i%2===0)lamp(x,y-.51,z,.87,i%4===0?0xff4220:0xffab28)
  if(i%2===0)glow(x,y-.51,z,3.6)
 }
}
