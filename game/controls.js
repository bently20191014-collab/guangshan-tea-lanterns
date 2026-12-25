// Bind movement, interaction, cycling, route guidance and accessible buttons.
function onInput(e){
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 if(e.code==='KeyE'||e.code==='Space')interact()
 if(e.code==='KeyB'){state.bike=!state.bike;guided=false;notify(state.bike?'Bicycle ready · paved roads are fastest':'Walking the village');renderLog();save()}
 if(e.code==='KeyG'){toggleGuide();renderLog()}
 if(e.code==='KeyM')toggleJournal()
 if(e.code==='KeyQ')cycleQuality()
 if(e.code==='KeyF')toggleFPS()
 if(e.code==='KeyN'){
  if(state.chapter<3){notify('The sky will turn at the opera stage');return}
  state.dark=!state.dark;renderLog();save()
 }
 if(e.code==='Escape'&&logVisible)toggleJournal()
}
addEventListener('keydown',e=>{keys.add(e.code);onInput(e)})
addEventListener('keyup',e=>keys.delete(e.code))
$('prompt').onclick=interact
$('guide').onclick=()=>{toggleGuide();renderLog()}
$('bike').onclick=()=>{state.bike=!state.bike;guided=false;renderLog();save()}
$('journalButton').onclick=toggleJournal
$('close').onclick=toggleJournal
$('restart').onclick=()=>{
 if(!confirm('Begin a new festival? This replaces your local save.'))return
 resetSave()
 location.reload()
}

function cycleQuality(){const qs=['auto','high','medium','low'];setQuality(qs[(qs.indexOf(quality)+1)%qs.length])}
function toggleFPS(){const e=$('perf');e.style.display=e.style.display==='none'?'block':'none'}
$('quality').onclick=cycleQuality
$('stats').onclick=toggleFPS
setQuality(quality)
addEventListener('blur',()=>keys.clear())

function openFinale(){
 $('finaleStats').textContent='3 spring teas  /  3 opera props  /  8 lanterns\n'+state.visited.length+' / 6 places discovered  |  '+state.gold.length+' / 3 golden lights'
 $('finale').style.display='block'
}
$('continueWorld').onclick=()=>{$('finale').style.display='none';notify('Free roam — find the three golden lanterns!')}
