// Drape broad ochre paths with stone curbs across the sampled elevation grid.
function pave(){
 for(const [a,b] of roads){
  const [x,z]=nodes[a],[u,v]=nodes[b],n=Math.ceil(dist(nodes[a],nodes[b])/1.8)
  const angle=atan2(u-x,v-z),width=x===0&&u===0?9:5
  for(let i=0;i<n;i++){
   const px=x+(u-x)*(i+.5)/n,pz=z+(v-z)*(i+.5)/n
   for(const side of [-1,0,1]){
    const offset=side*width*.5
    const X=px+cos(angle)*offset,Z=pz-sin(angle)*offset
    const mesh=new T.PlaneGeometry(side?.34:width,1.85,side?1:2,1).rotateX(-PI/2).rotateY(angle).translate(X,0,Z)
    const p=mesh.attributes.position
    for(let j=0;j<p.count;j++) p.setY(j,height(p.getX(j),p.getZ(j))+.14+(side?.04:0)+a*.001)
    const color=new T.Color(side?0xb8b39a:width===9?0xc9c0a9:0xd0bc9b).multiplyScalar(.95+rand()*.05)
    for(const j of mesh.index.array){
     roadPoints.push(p.getX(j),p.getY(j),p.getZ(j))
     roadColors.push(color.r,color.g,color.b)
    }
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(roadPoints,3))
 g.setAttribute('color',new T.Float32BufferAttribute(roadColors,3))
 g.computeVertexNormals()
 scene.add(new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true})))
}
const roadPoints=[],roadColors=[]
function pavementDetail(){
 for(const [a,b] of roads){
  const [x,z]=nodes[a],[u,v]=nodes[b],n=Math.ceil(dist(nodes[a],nodes[b])/3.4)
  const angle=atan2(u-x,v-z),width=x===0&&u===0?9:5
  for(let i=0;i<n;i++){
   const px=x+(u-x)*(i+.5)/n,pz=z+(v-z)*(i+.5)/n
   for(const side of [-1,1]){
    const X=px+cos(angle)*side*(width*.48), Z=pz-sin(angle)*side*(width*.48)
    box(0xb5ae97,X,height(X,Z)+.17,Z,.32,.19,1.2,angle)
   }
   if(width===9){for(let j=-3;j<=3;j++){const X=px+j*1.16,Z=pz+(j%2)*.6; box(0xa9a18e,X,height(X,Z)+.17,Z,.033,.018,.65)}}
  }
 }
}
