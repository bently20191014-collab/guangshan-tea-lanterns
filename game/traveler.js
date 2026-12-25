// Outfit the courier with a woven hat, swinging sleeves and leaf basket.
const rider=group(0,0,0),body=group(0,0,0),legs=[],arms=[]
rider.add(body)
function figure(coat){
 stone(coat,0,1.02,0,.45,.56,.34)
 stone(0xffbb80,0,1.67,0,.37,.39,.36)
 stone(0x302330,0,1.8,.08,.408,.36,.37)
 for(const s of [-1,1]){
  stone(0x291c22,.14*s,1.65,-.33,.042,.062,.032)
  const arm=stone(coat,.41*s,1.02,0,.15,.37,.16)
  const leg=post(tile,.17*s,.48,0,.14,.78,.14)
  if(parent===body){arms.push(arm);legs.push(leg)}
 }
 post(red,0,1.38,0,.37,.14,.37)
 part('cone',0xffca62,0,2.15,0,.76,.52,.76)
 post(0xa84c22,0,1.91,0,.772,.055,.772)
 stone(red,0,2.4,0,.084,.08,.084)
}
parent=body
figure(0xf03d22)
post(0xb76b2d,0,1.03,.38,.306,.54,.306)
for(let j=0;j<4;j++){
 post(0xffbe54,0,.82+j*.15,.38,.32,.052,.32)
 stone(0x82b936,j*.114-.17,1.32,.4,.096,.18,.08,0,.5)
}
box(0xfc4722,.29,1.24,.52,.17,.12,.95,-.32)
parent=null
const shadow=new T.Mesh(shapes.post,new T.MeshBasicMaterial({color:0x33182a,transparent:true,opacity:.28}))
shadow.scale.set(.63,.02,.51);scene.add(shadow)
function animateCourier(progress){
 body.position.y=(state.bike?.28:0)+Math.abs(sin(progress))*.075
 legs.forEach((leg,i)=>{
  const swing=sin(progress+i*PI)
  leg.rotation.x=swing*.59
  leg.position.z=-swing*.18
  arms[i].rotation.x=state.bike?1:-swing*.62
 })
}
