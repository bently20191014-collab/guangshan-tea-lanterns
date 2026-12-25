// Sample a stepped tea massif, low alluvial plain and sloping town approach.
const lake=(x,z)=>hypot((x-115)/35,(z+5)/48)
function height(x,z){
 const rise=clamp((z-19)/29,0,1)
 const hill=Math.exp(-(((x+89)/45)**2+((z+54)/49)**2))
 const wild=clamp((hypot(x,z)-36)/50,0,1)
 return 10*rise*rise*(3-2*rise)+hill*26+wild*(1.5*sin(x*.08)*cos(z*.09)+.7*sin(z*.19))
   -clamp((1.09-lake(x,z))*10,0,1)*7
}
function field(){
 const g=new T.PlaneGeometry(360,300,88,76).rotateX(-PI/2)
 const p=g.attributes.position, colors=[]
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),y=height(x,z)
  p.setY(i,y)
  const c=new T.Color(lake(x,z)<1.14?0xd5bc99:y>15?0x72974c:0xa2b77e)
  c.multiplyScalar(.92+.05*rand()+.05*sin(x*.25+z*.2)).toArray(colors,i*3)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 scene.add(new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,flatShading:true})))
}
