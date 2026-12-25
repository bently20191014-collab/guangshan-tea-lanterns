// Border Pobei water with glints, fishing sails and a pier.
let waterSurface=null;
function lakefront(){
 const water=new T.Mesh(new T.CircleGeometry(1,80),new T.ShaderMaterial({
 uniforms:{clock:{value:0},darkness:{value:0}},
 vertexShader:'varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 varying vec3 world;uniform float clock;uniform float darkness;
 void main(){
  float r=length(vec2((world.x-115.)/36.,(world.z+5.)/50.));
  float a=sin(world.x*.72+world.z*.97+clock*1.4);
  float b=sin(world.x*.19-world.z*2.29-clock*.9);
  float rip=pow(max(0.,a*b),5.);
  vec3 day=mix(vec3(.19,.47,.50),vec3(.43,.68,.63),smoothstep(.25,1.,r));
  vec3 dusk=mix(vec3(.05,.14,.25),vec3(.18,.33,.43),r);
  float shine=rip*.12+pow(max(0.,sin(world.z*.25+world.x*.08+clock*.12)),12.)*.025;
  float foam=smoothstep(.976,.99,r)*(1.-smoothstep(.995,1.002,r))*.15;
  gl_FragColor=vec4(mix(day,dusk,darkness)+shine+foam,1.);
 }`}))
 water.rotation.x=-PI/2;water.position.set(115,-2.5,-5);water.scale.set(36,50,1)
 scene.add(water);waterSurface=water
 for(let i=0;i<180;i++){
  const x=81+rand()*68,z=rand()*96-53
  if(lake(x,z)<.95)box(i%4?0x83b4af:0xd9dfc8,x,-2.43,z,rand()*3,.02,.12)
 }
 for(const [i,[x,z]] of [[99,-18],[121,-36],[116,6]].entries()){
  const yaw=.4+i*.9
  stone(wood,x,-2.19,z,3.7,.66,1.02,yaw)
  stone(0xc1a37b,x,-1.86,z,3.35,.13,.8,yaw)
  post(wood,x,.32,z,.07,5.4,.07)
  const sail=new T.BufferGeometry()
  sail.setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,4.65,0,3.1,.3,0,0,0,0,3.1,.3,0,2.5,-.2,0],3));sail.computeVertexNormals()
  const mesh=new T.Mesh(sail,new T.MeshLambertMaterial({color:[0xe9ddba,0xeac8a3,0xf3e0bc][i],side:T.DoubleSide}))
  mesh.position.set(x,-1.9,z);mesh.rotation.y=yaw;scene.add(mesh)
 }
 for(let j=0;j<16;j++)box(0x936e50,79+j*.71,height(79,8),8,.68,.3,3.4)
 for(let i=0;i<110;i++){
  const a=i*2.399, x=115+Math.cos(a)*(36+rand()*1.3),z=-5+Math.sin(a)*(49+rand()*1.3)
  if(onRoad(x,z,4))continue
  const y=height(x,z)
  if(i%7===0)tree(115+Math.cos(a)*42,-5+Math.sin(a)*55,3+rand()*3,i%14===0)
  stone(0x9c9b86,x,y+.16,z,.65,.37,.42,i)
  for(let j=0;j<3;j++)part('cone',[0x819050,0x9d9d62,0x5f7b48][j],x+j*.21,y+.55,z,.13,.94,.13,0,(j-1)*.20)
 }
 const x=70,z=22,y=height(x,z)
 blocks.push([x,z,2.6,2.3,y+5])
 for(const s of [-1,1])for(const t of [-1,1])post(wood,x+s*2.1,y+1.7,z+t*1.7,.16,3.4,.16)
 box(0xa9a18d,x,y+.14,z,5.1,.44,4.3)
 roof(x,y+3.45,z,3.2,2.6,1.5)
 plaque('泼陂湖',x,y+3,z+2,2.7,.66)
}
