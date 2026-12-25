// Render collectible props and replace unlit paper lanterns with glowing silk.
const objects=new Map(),flares=[]
function objectsAtSites(){
 for(const p of [...tea,...props,...treasure,...lamps]){
  const [x,z]=p
  parent=group(x,height(x,z)+.2,z)
  objects.set(p,parent)
  if(lamps.includes(p)){
   post(wood,0,1.6,0,.085,3.2,.085)
   box(gold,0,3.2,0,1.5,.09,.11)
   stone(0x694553,0,2.32,0,.66,.86,.66)
   post(gold,0,1.83,0,.12,.51,.12)
  }else if(treasure.includes(p)){
   stone(0xffcc21,0,1.38,0,.56,.72,.56)
   post(gold,0,.8,0,.11,.45,.11)
  }
  else if(tea.includes(p)){
   post(0xb76728,0,.46,0,.55,.82,.55)
   for(let j=-2;j<=2;j++)stone(0x91e121,j*.21,1,0,.21,.46,.21,0,-j*.33)
  }else{
   post(gold,0,.36,0,.6,.31,.6)
   if(p===props[0])for(let j=-3;j<=3;j++)box(j%2?red:gold,j*.17,1.2,0,.22,1.2,.1,0,-j*.28)
   if(p===props[1]){post(red,0,1,0,.51,.77,.51);post(gold,0,1.4,0,.51,.08,.51)}
   if(p===props[2])for(let j=0;j<4;j++)box(0xff4781,sin(j)*.2,.71+j*.14,0,.61,.16,.18)
  }
 }
 parent=null
}
function refreshObjects(){
 for(const [p,g] of objects){
  if(lamps.includes(p)){
   const lit=state.lamps.includes(lamps.indexOf(p))
   g.visible=state.chapter>=3
   if(!g.children[2].userData.ownedMaterial){g.children[2].material=g.children[2].material.clone();g.children[2].userData.ownedMaterial=true}
   g.children[2].material.color.set(lit?0xff521c:0x694553)
   g.children[2].material.emissive.set(lit?0xff4811:0)
   if(lit&&!g.userData.flare){
    g.userData.flare=glow(g.position.x,g.position.y+2.32,g.position.z,6)
    flares.push(g.userData.flare)
   }
  }else g.visible=treasure.includes(p)?!state.gold.includes(treasure.indexOf(p)):available().includes(p)
 }
}
