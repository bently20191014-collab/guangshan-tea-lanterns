// Layer faceted jade peaks behind a painted sky gradient and drifting cloud banks.
const fill=new T.HemisphereLight(0xe9f5f0,0x7d8b69,1.52)
const sun=new T.DirectionalLight(0xffe7c7,2.15)
sun.position.set(-60,95,45)
scene.add(fill,sun)
scene.fog=new T.FogExp2(0xffebce,.0076)
const sky=new T.Mesh(new T.SphereGeometry(440,32,16),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{night:{value:0}},
 vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p; uniform float night;
 void main(){
 vec3 d=normalize(p);float h=smoothstep(-.06,.48,d.y);
 vec3 day=mix(vec3(.99,.91,.78),vec3(.32,.64,.80),h);
 vec3 dark=mix(vec3(.27,.36,.48),vec3(.025,.075,.18),h);
 float r=length(d-normalize(vec3(.38,.29,-1.)));
 gl_FragColor=vec4(mix(mix(day,dark,night),vec3(1.,.95,.72),(1.-smoothstep(.036,.042,r))+.24*exp(-12.*r)),1.);
 }`
}))
scene.add(sky)
const clouds=group(0,0,0)
function horizon(){
 // Three continuous, irregular far ridges, painted by vertex color.
 for(let j=0;j<3;j++){
  const r=242-j*32,vertices=[],colors=[],N=104
  function ridge(i){const a=i/N*PI*2;const h=21+j*5+11*sin(a*7+j*1.7)+7*sin(a*13-j)+4*cos(a*21+j*.9);return [sin(a)*(r+6*sin(a*5+j)),Math.max(12,h),cos(a)*(r+6*sin(a*5+j))]}
  const pale=new T.Color([0x859da0,0x72908d,0x607d73][j]),dark=new T.Color([0x80969a,0x63827d,0x536e67][j])
  for(let i=0;i<N;i++){
   const a=ridge(i),b=ridge(i+1),c=[a[0],-15,a[2]],d=[b[0],-15,b[2]]
   vertices.push(...a,...c,...b,...b,...c,...d)
   for(const q of [pale,dark,pale,pale,dark,dark])colors.push(q.r,q.g,q.b)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  scene.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))
 }
 const cloud=new T.InstancedMesh(shapes.stone,new T.MeshLambertMaterial({color:0xfff7e6}),96)
 const dummy=new T.Object3D()
 for(let i=0;i<24;i++){
  const x=rand()*340-170,z=rand()*300-150,y=28+rand()*43
  for(let j=0;j<4;j++){
   dummy.position.set(x+j*7,y+rand()*2,z)
   dummy.scale.set(11,1.5+rand()*2.5,6)
   dummy.updateMatrix()
   cloud.setMatrixAt(i*4+j,dummy.matrix)
  }
 }
 clouds.add(cloud)
}
