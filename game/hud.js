// Present a legible festival journal, navigation prompts and save state.
const $=id=>document.getElementById(id)
let toastTimer=0,logVisible=false
function notify(line){
 $('toast').textContent=line
 $('toast').classList.add('show')
 clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>$('toast').classList.remove('show'),5200)
}
function renderLog(){
 $('chapter').textContent=String(state.chapter+1).padStart(2,'0')+'  /  05   ·   '+chapters[state.chapter]
 $('task').textContent=task()
 const cn=$('cnTask');if(cn)cn.textContent=[
 '\u5927\u82cf\u5c71\u6625\u8336 '+(state.tea?.length||0)+' / 3','\u628a\u6625\u8336\u9001\u7ed9\u8336\u94fa\u6797\u59e8',
 state.props?.length===3?'\u56de\u5230\u82b1\u9f13\u620f\u53f0':'\u5bfb\u627e\u620f\u73ed\u9057\u843d\u7684\u9053\u5177 '+(state.props?.length||0)+' / 3',
 '\u70b9\u4eae\u53bf\u57ce\u516b\u76cf\u82b1\u706f '+(state.lamps?.length||0)+' / 8','\u65b0\u5e74\u5feb\u4e50 \u00b7 \u81ea\u7531\u6e38\u5386'][state.chapter]
 $('journey').textContent=state.visited.length+' / 6 PLACES  ·  '+state.gold.length+' / 3 GOLDEN LIGHTS'
 $('journal').innerHTML=gallery()
 $('storage').textContent=stored?'AUTOSAVED LOCALLY':'STORAGE UNAVAILABLE · CURRENT VISIT ONLY'
 $('bike').textContent=state.bike?'✦ BICYCLE':'✦ ON FOOT'
 $('guide').textContent=guided?'GUIDED RIDE  ·  G TO STOP':'G  FOLLOW ROUTE'
 $('phase').textContent=state.dark?'NIGHTFALL':'GOLDEN HOUR'
}
function updateHud(now){
 const near=nearby()
 $('prompt').classList.toggle('visible',!!near)
 if(near)$('promptText').textContent=actionFor(near)
 const target=destination
 $('range').textContent=target?Math.round(dist(position(),target))+' m TO '+target[2]:'FREE ROAM'
 $('compassNeedle').style.transform='rotate('+((atan2((target?.[0]??state.x)-state.x,state.z-(target?.[1]??state.z))-state.yaw)*180/PI)+'deg)'
}
function toggleJournal(){
 logVisible=!logVisible
 $('log').classList.toggle('open',logVisible)
 renderLog()
}
