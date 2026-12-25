// Dress the flower-drum stage with vermilion curtains and a sun medallion.
function stage(){
 const x=-24,z=-26,y=height(x,z)
 blocks.push([x,z,7,4,y+9])
 box(wood,x,y+.35,z,14,1.2,8)
 box(0x941d37,x,y+3.5,z-3,13,6,.7)
 stone(gold,x,y+3.4,z-2.4,1.93,1.93,.32)
 for(const s of [-1,1]){
  box(red,x+s*5.6,y+3.36,z,2.7,5.4,5)
  for(let i=0;i<4;i++)post(0xf84024,x+s*(4.2+i*.73),y+3.2,z+3,.41,5.6,.41)
  stone(red,x+s*3,y+1.79,z+2,1,.92,1)
  post(gold,x+s*3,y+2.37,z+2,.84,.14,.84)
 }
 roof(x,y+6,z,8,5,4)
 plaque('花鼓戏台',x,y+5.5,z+4.5,5,1.5)
}
