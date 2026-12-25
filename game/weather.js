// Drift petals, mist and cloud shadows through warm day and moonlit indigo.
let night=0,time=0
const warmFill=new T.Color(0xe9f5f0),coolFill=new T.Color(0x7197ff),warmSun=new T.Color(0xffe7c7),coolSun=new T.Color(0x847fff),dayFog=new T.Color(0xffebce),nightFog=new T.Color(0x394e73)
const glowCanvas=document.createElement('canvas')
glowCanvas.width=glowCanvas.height=128
const brush=glowCanvas.getContext('2d'),gradient=brush.createRadialGradient(64,64,0,64,64,64)
gradient.addColorStop(0,'#ffac45');gradient.addColorStop(.32,'#ff82284d');gradient.addColorStop(1,'#ef401000')
brush.fillStyle=gradient;brush.fillRect(0,0,128,128)
const amber=new T.SpriteMaterial({map:new T.CanvasTexture(glowCanvas),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
function glow(x,y,z,s){
 const sprite=new T.Sprite(amber)
 sprite.scale.set(s,s,1);sprite.position.set(x,y,z);scene.add(sprite)
 return sprite
}
const petals=new T.BufferGeometry()
const pollen=new Float32Array(3*120)
for(let i=0;i<pollen.length;i++)pollen[i]=rand()*36-18
petals.setAttribute('position',new T.BufferAttribute(pollen,3))
const wind=new T.Points(petals,new T.PointsMaterial({size:.088,color:0xffddd1}))
scene.add(wind)
function weather(dt){
 time+=dt
 night+=clamp(Number(state.dark)-night,-dt*.55,dt*.55)
 sky.material.uniforms.night.value=night
 if(waterSurface){waterSurface.material.uniforms.clock.value=time;waterSurface.material.uniforms.darkness.value=night}
 fill.intensity=1.65-night*.38
 fill.color.copy(warmFill).lerp(coolFill,night)
 sun.intensity=2.15-night*1.67
 sun.color.copy(warmSun).lerp(coolSun,night)
 scene.fog.color.copy(dayFog).lerp(nightFog,night)
 scene.fog.density=.0039+night*.002+Math.max(0,sin(time*.056))*.0005
 clouds.position.x=sin(time*.018)*36
 mist.forEach((band,i)=>band.position.x+=cos(time*.2+i)*dt)
 amber.opacity=.035+.55*night
 wind.position.copy(rider.position)
 const pos=petals.attributes.position
 for(let i=0;i<pos.count;i++){
  pos.setY(i,pos.getY(i)< -9?16:pos.getY(i)-dt*1.34)
  pos.setX(i,pos.getX(i)>18?-18:pos.getX(i)+dt*(1+sin(i+time)))
 }
 pos.needsUpdate=true
}
