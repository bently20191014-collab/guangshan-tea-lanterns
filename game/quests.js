// Resolve the harvest, delivery, opera recovery and eight lights in player-selected order.
const tea=[[-84,-45,'Spring shoots'],[-75,-38,'Spring shoots'],[-91,-48,'Spring shoots']]
const shop=[-5,17,'Auntie Lin']
const props=[[-50,38,'Silk fan'],[76,8,'Flower drum'],[78,-54,'Sash']]
const troupe=[-21,-17,'Mei • troupe leader']
const lamps=[-26,-18,-10,-2,6,14,22,30].map((z,i)=>[i%2?3:-3,z,'Festival lantern'])
const treasure=[[-105,-60,'Golden light'],[64,-61,'Golden light'],[-56,33,'Golden light']]
const chapters=['First leaves','A pot for the players','The scattered troupe','Eight lights for spring','Happy New Year']
function available(){
 switch(state.chapter){
  case 0:return tea.filter((p,i)=>!state.tea.includes(i))
  case 1:return [shop]
  case 2:return state.props.length===3?[troupe]:props.filter((p,i)=>!state.props.includes(i))
  case 3:return lamps.filter((p,i)=>!state.lamps.includes(i))
  default:return []
 }
}
function nearest(list){
 return list.slice().sort((a,b)=>dist(position(),a)-dist(position(),b))[0]
}
function objective(){return nearest(available())}
function task(){
 return ['Pick spring tea on Dasushan  ·  '+state.tea.length+' / 3','Deliver tea to Auntie Lin',
 state.props.length===3?'Return to the opera stage':'Recover opera props  ·  '+state.props.length+' / 3',
 'Light the market lanterns  ·  '+state.lamps.length+' / 8','Free roam  ·  '+state.visited.length+' / 6 places'][state.chapter]
}
function actionFor(p){
 if(tea.includes(p))return 'Pick spring tea'
 if(lamps.includes(p))return 'Light lantern'
 if(props.includes(p)||treasure.includes(p))return 'Collect '+p[2]
 return 'Talk to '+p[2]
}
function nearby(){
 const first=nearest(available())
 if(first&&dist(first,position())<3.6)return first
 const other=nearest([...treasure.filter((p,i)=>!state.gold.includes(i)),shop,troupe,...villagers])
 if(dist(other,position())<3.6)return other
}
function interact(){
 const p=nearby()
 if(!p){notify('Follow the gold diamond · G to follow the route');return}
 let line=''
 if(treasure.includes(p)){
  state.gold.push(treasure.indexOf(p))
  line=state.gold.length===3?'Golden wheels unlocked · faster on roads':'Hidden light found · '+state.gold.length+' / 3'
 }else if(!available().includes(p)){
  line=dialogue(p)
 }else if(state.chapter===0){
  state.tea.push(tea.indexOf(p))
  if(state.tea.length===3)state.chapter++
  line=state.chapter?'Basket full · bring it to the tea shop':'Tender shoots tucked in your basket'
 }else if(state.chapter===1){
  state.chapter++
  line='Lin  /  “I’ll brew. The wind took our props! Try the shrine, lake and temple.”'
 }else if(state.chapter===2&&p!==troupe){
  state.props.push(props.indexOf(p))
  line=p[2]+' recovered'+(state.props.length===3?' · Mei is waiting on stage':'')
 }else if(p===troupe){
  state.chapter++
  state.dark=true
  line='Mei  /  “Curtain up! Light the eight lamps so everyone can find their way.”'
 }else{
  state.lamps.push(lamps.indexOf(p))
  line='A wish for spring · '+state.lamps.length+' / 8'
  if(state.lamps.length===8){
   state.chapter++
   line='新年  /  Happy New Year!  ·  N to switch daylight'
  }
 }
 pin=null;guided=false;speed=0
 reroute();refreshObjects();renderLog();notify(line);save();if(state.chapter===4&&lamps.includes(p)&&typeof openFinale==='function')openFinale()
}
