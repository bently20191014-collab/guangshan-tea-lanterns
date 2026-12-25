// Give villagers clues to the three hidden lights.
const villagers=[[-80,-42,'Farmer Yu'],[74,-51,'Keeper Chen'],[-47,37,'Little Qiu']]
function dialogue(p){
 if(p===shop)return 'Lin  /  “Pick only the newest leaves. Look for three baskets up on Dasushan.”'
 if(p===troupe)return 'Mei  /  “In our flower-drum opera, even the fan has a part to play.”'
 return ['Yu  /  “A golden light hides southeast of the mountain tower.”','Chen  /  “Three crowns share one trunk. Look beneath the western branch.”','Qiu  /  “Behind the vat! I saw a golden glimmer.”'][villagers.indexOf(p)]
}
function neighbors(){
 for(const [i,[x,z]] of [shop,troupe,...villagers].entries()){
  const y=height(x,z)+.16,coat=[0x0b928c,0xff5091,0x268634,0xe38429,0x2064ab][i]
  stone(coat,x,y+1,z,.45,.56,.34)
  stone(0xffbb80,x,y+1.67,z,.37,.39,.36)
  stone(0x302330,x,y+1.8,z+.07,.4,.34,.35)
  part('cone',0xffca62,x,y+2.15,z,.76,.52,.76)
  post(0xa84c22,x,y+1.91,z,.77,.055,.77)
  for(const sign of [-1,1]){
   stone(coat,x+sign*.46,y+1.03,z,.16,.38,.17)
   post(tile,x+sign*.16,y+.48,z,.14,.78,.14)
  }
 }
}
