// Sweep flared hip roofs with curled corners above red timber brackets.
const red=0xa34e3c,tile=0x344e57,gold=0xc79854,wood=0x614a3c
function eaves(){
 const vertices=[]
 for(let side=0;side<4;side++){
  function point(u,t){
   const a=side*PI/2,x=u*(1-.9*t),z=1-.9*t
   return [x*cos(a)+z*sin(a),t*t*.55+t*.31+.26*u**6*(1-t),z*cos(a)-x*sin(a)]
  }
  for(let i=-3;i<3;i++)for(let j=0;j<2;j++){
   const u=i/3,v=(i+1)/3,t=j/2,s=(j+1)/2
   vertices.push(...point(u,t),...point(v,t),...point(u,s),...point(v,t),...point(v,s),...point(u,s))
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.computeVertexNormals()
 return g
}
shapes.roof=eaves()
paint.side=T.DoubleSide
function roof(x,y,z,w,d,h){
 part('roof',tile,x,y,z,w,h,d)
 part('roof',0xa88055,x,y-.16,z,w,h,d)
 box(wood,x,y-.19,z,w*1.74,.27,d*1.74)
 for(const sign of [-1,1]){box(0x687477,x,y+h*.49,z+sign*d*.62,w*1.2,.065,.065);box(0x687477,x+sign*w*.62,y+h*.49,z,.065,.065,d*1.2)}
 box(gold,x,y+h*.85,z,w*.48,.17,.21)
 for(const s of [-1,1])for(const f of [-1,1]){
  box(red,x+s*w*.68,y-.46,z+f*d*.68,.86,.27,.84)
  stone(gold,x+s*w,y+h*.26,z+f*d,.14,.22,.14)
 }
}
function pagoda(x,z,n){
 const base=height(x,z)
 blocks.push([x,z,3,3,base+n*4])
 for(let i=0;i<n;i++){
  const y=base+3.7*i,r=4.9-i*.39
  box(red,x,y+1.6,z,r*1.18,3.8,r*1.18)
  for(const s of [-1,1]){
   box(wood,x,y+2,z+s*r*.6,r,.98,.12)
   for(let j=-2;j<=2;j++)box(0xffc65a,x+j*r*.18,y+2,z+s*r*.62,r*.1,.78,.1,0,0,true)
  }
  roof(x,y+3.6,z,r,r,2.4)
 }
 const y=base+3.7*n
 part('cone',gold,x,y+3,z,.53,5,.53)
 for(let i=0;i<4;i++)stone(gold,x,y+2+i*.65,z,.7-i*.1,.29,.7-i*.1)
}
