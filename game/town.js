// Line the avenue with lattice windows, tea shops and a ceremonial gate.
function house(x,z,floors,sign){
 const y=height(x,z),side=-Math.sign(x)
 blocks.push([x,z,4.6,4.25,y+floors*3.9+2])
 box(0x8b8577,x,y-1,z,8.5,2.6,8)
 box(0xb0a38e,x,y+.18,z,8.25,.32,7.85)
 for(let i=0;i<floors;i++){
  const b=y+i*3.86
  box([0xe6d8bd,0xcbbfac,0xf0e0ca][(Math.abs(Math.round(z))+i)%3],x,b+1.9,z,7.85,3.9,7.4)
  for(let j=-1;j<=1;j++){
   const Z=z+j*2.4
   box(wood,x+side*4,b+1.64,Z,.19,2.84,2.2)
   box(0xffbb57,x+side*4.11,b+1.9,Z,.1,1.72,1.8,0,0,true)
   for(let k=-1;k<=1;k++)box(wood,x+side*4.18,b+1.9,Z+k*.48,.13,1.89,.085)
   box(wood,x+side*4.21,b+2.18,Z,.14,.12,1.99)
   box(wood,x+j*2.4,b+1.93,z+3.72,1.89,1.94,.15)
   for(let k=-1;k<=1;k++)box(0xffc872,x+j*2.4+k*.54,b+2,z+3.82,.4,1.51,.09,0,0,true)
  }
  for(const s of [-1,1]){
   post(red,x+side*4.5,b+1.74,z+s*3.6,.19,3.85,.19)
   lamp(x+side*5,b+2.64,z+s*2.83,1.13)
  }
  roof(x,b+3.86,z,5.38,4.93,2.38)
 }
 plaque(sign,x+side*4.66,y+3.12,z,3.25,1,side*PI/2)
}
function town(){
 for(const s of [-1,1]){
  for(const [i,z] of [-29,-18,-6,6,17,29,42].entries()){
   if(s<0&&[1,2,6].includes(i)||s>0&&i===3)continue
   house(s*11,z,i%3===1?1:2,['茶香','春','客栈','酒','茶坊','新年','福'][i])
  }
  for(const z of [-36,-11,11,23,35])tree(s*6.9,z,3.6+(Math.abs(z)%4)*.21,true)
  for(const x of [4.85,7.5]){
   const X=x*s
   post(red,X,4,-32,.38,8,.38)
   post(gold,X,1,-32,.5,1,.5)
   lamp(X,5.3,-30.8,1.7)
  }
  roof(s*6.5,6.8,-32,2.8,2,1.7)
 }
 box(red,0,7,-32,16,1.7,1)
 roof(0,8,-32,5.9,2.66,2.8)
 plaque('光山',0,7,-31.38,5,1.7)
 pagoda(4,-64,4)
 for(const z of [-23,-10,3,15,27,40])strand(z,height(0,z)+5.5)
 for(const side of [-1,1])for(const z of [-27,-14,1,12,25,35]){
  const x=side*6.25,y=height(x,z)
  box(0x927b59,x,y+.15,z,1.55,.2,1.4)
  box(0x8c6850,x,y+1.0,z,1.55,1.3,1.15)
  box(0xc2a479,x,y+1.72,z,1.8,.14,1.35)
  for(let k=0;k<4;k++)stone([0xa56c48,0x9ca260,0xeab579,0xb98764][k],x+(k%2-.5)*.55,y+1.93,z+(Math.floor(k/2)-.5)*.52,.23,.24,.23)
  if((z+side)%3===0){post(wood,x,y+2.65,z,.08,1.85,.08);box(0xb76c50,x,y+3.12,z,.95,.73,.06,side*PI/2)}
 }
 // Low stone planters along the approach, leave the route unobstructed.
 for(const s of [-1,1])for(const z of [31,36,41]){
  const x=s*5.15,y=height(x,z)
  box(0xa6a28f,x,y+.25,z,1.2,.5,2)
  for(let j=0;j<6;j++)stone(0x729959,x+sin(j)*.35,y+.55,z+cos(j)*.7,.3,.23,.3)
 }
}
