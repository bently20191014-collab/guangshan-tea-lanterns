function tree(x,z,h,pink=false){
 const y=height(x,z),width=h*.245
 post(0x736049,x,y+h*.32,z,h*.045,h*.75,h*.045)
 post(0x5c7048,x,y+.045,z,h*.26,.04,h*.24)
 if(pink){
  for(let i=0;i<9;i++){
   const t=i*2.399,rr=i===0?0:width*(.48+rand()*.5),H=y+h*(.67+rand()*.23)
   if(i>2)post(0x81664f,x+sin(t)*rr*.53,y+h*.56,z+cos(t)*rr*.53,h*.033,h*.44,h*.033,t,-.38)
   stone([0xd5948e,0xf4c5ad,0xe4a8ae,0xf9d8c3][i%4],x+sin(t)*rr,H,z+cos(t)*rr,h*.18,h*.16,h*.19,t)
  }
 }else{
  for(let i=0;i<3;i++)part('cone',[0x315f46,0x497b50,0x71945b][i],x,y+h*(.45+i*.18),z,h*(.28-i*.047),h*.49,h*(.28-i*.047))
 }
}
function garden(){
 for(let i=0;i<235;i++){
  const x=rand()*300-150,z=rand()*220-110
  if(lake(x,z)<1.16||onRoad(x,z,6)||sites.some(s=>dist(s,[x,z])<17)||x< -48&&z< -8||Math.abs(x)<24&&z<50&&z> -40)continue
  tree(x,z,3.5+rand()*7.4,i%8===0)
 }
 for(let i=0;i<260;i++){
  const x=rand()*220-110,z=rand()*150-80
  if(lake(x,z)<1.1||onRoad(x,z,3))continue
  for(let j=0;j<3;j++)part('gem',[0xf2ce78,0xf7e5b8,0xde9678,0x72925b][i%4],x+j*.27,height(x+j*.27,z)+.17,z,.12,.22,.1)
 }
}
