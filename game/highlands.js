const mist=[]
shapes.teaLeaf=new T.IcosahedronGeometry(1,1)
function terraces(){
 for(let row=0;row<13;row++){
  for(let j=0;j<38;j++){
   const x=-132+j*2.38,z=-92+row*6.0+sin((x+100)*.057)*3.6
   if(onRoad(x,z,3.0))continue
   const y=height(x,z)
   box(0x938769,x,y-.15,z,2.5,.42,3.0)
   box(0xaaa18c,x,y+.07,z+1.42,2.42,.21,.26)
   part('teaLeaf',[0x3e704a,0x547e45,0x658b50][row%3],x,y+.43,z,1.38,.48,1.02,j*.14)
   for(const k of [-1,1])part('teaLeaf',[0x82a964,0x799e54][j%2],x+k*.54,y+.74,z-.09,.76,.36,.78,j*.09)
  }
 }
 for(const [x,z] of [[-117,-65],[-65,-84],[-102,-27]]){
  let y=height(x,z)
  box(0xb29c77,x,y+.28,z,4.3,.45,3)
  for(const i of [-1,1])for(const j of [-1,1])post(wood,x+i*1.7,y+1.7,z+j*1.1,.13,2.9,.13)
  roof(x,y+3.1,z,2.45,1.8,.9)
 }
 for(let i=0;i<6;i++){
  const band=new T.Mesh(shapes.stone,new T.MeshBasicMaterial({color:0xe8eee0,transparent:true,opacity:.09,depthWrite:false}))
  band.position.set(-115+rand()*82,22+rand()*13,-78-rand()*38)
  band.scale.set(18,.65,5);scene.add(band);mist.push(band)
 }
 const x=-108,z=-70,y=height(x,z)
 // A small tea-view pavilion rather than another tall pagoda.
 for(const i of [-1,1])for(const j of [-1,1])post(wood,x+i*2.2,y+2,z+j*1.8,.25,4,.25)
 box(0xaaa18e,x,y+.15,z,5.7,.5,5)
 roof(x,y+4,z,3.4,3.1,1.8)
}
