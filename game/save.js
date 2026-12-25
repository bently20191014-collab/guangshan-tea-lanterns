// Persist a validated festival snapshot locally with a playable storage-free fallback.
const saveKey='guangshan.spring.v1'
const initial={...state,chapter:0,tea:[],props:[],lamps:[],gold:[],visited:[0],dark:false}
let stored=true
function restore(){
 state=structuredClone(initial)
 try{
  const s=JSON.parse(localStorage.getItem(saveKey))
  if(!s||![s.x,s.z,s.yaw].every(Number.isFinite)||!openAt(s.x,s.z)||![0,1,2,3,4].includes(s.chapter))return
  for(const [key,max] of Object.entries({tea:3,props:3,lamps:8,gold:3,visited:6})){
   if(!Array.isArray(s[key])||s[key].some(i=>!Number.isInteger(i)||i<0||i>=max)||new Set(s[key]).size!==s[key].length)return
  }
  if((s.tea.length===3)!==(s.chapter>=1)||(s.lamps.length===8)!==(s.chapter===4)||s.chapter>=3&&s.props.length!==3)return
  state=s
  if(s.chapter===3)s.dark=true
  heading=s.yaw
 }catch{stored=false}
}
function save(){
 try{localStorage.setItem(saveKey,JSON.stringify(state))}
 catch{stored=false}
}
function resetSave(){
 state=structuredClone(initial)
 save()
}
addEventListener('pagehide',save)
