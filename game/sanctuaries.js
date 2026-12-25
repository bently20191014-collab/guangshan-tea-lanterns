// Build ancestral courtyards, the vat and Jingju’s three-crowned tree.
function hall(x,z,title){
 const y=height(x,z)
 blocks.push([x,z,6,4.1,y+9])
 box(0xbbafa0,x,y-.3,z,14,1.9,9)
 box(red,x,y+3,z,11,5,6)
 for(const s of [-1,1]){
  for(let i=-2;i<=2;i++){
   post(red,x+i*2.7,y+3,z+s*3.65,.26,5,.26)
   if(i!==2) lamp(x+i*2.7+1.3,y+4,z+s*4.22,1.3)
  }
  box(wood,x,y+2.62,z+s*3.1,4.6,4,.24)
 }
 roof(x,y+5.5,z,7.72,5.55,3.8)
 plaque(title,x,y+4.86,z+4.4,4.8,1.42)
}
function sanctuaries(){
 hall(-50,28,'司马光祠')
 for(let i=0;i<4;i++)box(0xc0baa8,-50,height(-50,34)+.10+i*.14,35-i*.55,8,.24,.66)
 for(const s of [-1,1]){const x=-50+s*6.2,z=35,y=height(x,z);stone(0x9c9989,x,y+.85,z,.53,.75,.52);post(0x9a9889,x,y+.23,z,.74,.47,.74)}
 post(0x76482c,-55,height(-55,38)+.65,38,1,1.6,1)
 post(0x262b37,-55,height(-55,38)+1.48,38,.84,.1,.84)
 stone(0x797175,-53,height(-53,39)+.36,39,.6,.66,.5)
 hall(78,-66,'静居寺')
 pagoda(91,-61,3)
 for(let i=0;i<5;i++)box(0xbeb9aa,78,height(78,-60+12+i*.47)+.12,-60+12+i*.47,8.5,.22,.57)
 for(const s of [-1,1]){let x=78+s*9,z=-57,y=height(x,z);box(0xa9a28d,x,y+.55,z,.9,1.1,4.8);roof(x,y+1.1,z,.78,2.6,.65)}
 for(let i=0;i<3;i++){
  const x=67,z=-61,y=height(x,z),s=i-1
  post(0x63341d,x+s*1.74,y+5,z,1,11,1,0,-s*.34)
  for(let j=0;j<8;j++) stone([0xff8f60,0x237e51,0xffca31][i],x+s*5+sin(j)*2.3,y+10+(i%2)*4+rand()*3,z+cos(j)*3,3.52,3.28,3.5,j)
 }
}
