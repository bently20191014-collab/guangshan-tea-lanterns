// Model a jade bicycle with wheels, hubs and cross braces.
const bicycle=group(0,0,0)
rider.add(bicycle)
parent=bicycle
for(const s of [-1,1]){
 part('ring',0x192633,0,.43,s*.68,1,1,1,PI/2)
 for(let i=0;i<5;i++)box(0xe9dfbd,0,.43,s*.68,.8,.024,.024,PI/2,i*PI/5)
 box(0x039881,0,.68,s*.48,.62,.08,.08,PI/2,.89*s)
 box(gold,0,.43,s*.36,.76,.065,.065,PI/2)
}
box(wood,0,1.04,.09,.32,.11,.42)
box(tile,0,1.36,-.54,.92,.07,.07)
post(tile,0,.93,-.54,.05,.86,.05)
parent=null
