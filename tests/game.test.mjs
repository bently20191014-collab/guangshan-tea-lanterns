// Exercise the competition packaging, route planner and festival state machine without network access.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {join} from 'node:path'
const root=new URL('../game/',import.meta.url)
const source=name=>readFileSync(new URL(name,root),'utf8')
function sandbox(file,context){
 runInNewContext(source(file),context,{filename:file})
 return context
}
test('all linked local scripts exist in load order',()=>{
 const page=source('index.html')
 const scripts=[...page.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])
 assert.equal(scripts.length,33)
 for(const file of scripts){
  assert.ok(!/^(https?:|\/)/.test(file))
  assert.ok(statSync(new URL(file,root)).isFile(),file)
 }
 assert.ok(scripts.indexOf('motion.js')<scripts.indexOf('save.js'))
 assert.ok(scripts.indexOf('save.js')<scripts.indexOf('bootstrap.js'))
 assert.ok(scripts.indexOf('weather.js')<scripts.indexOf('lanterns.js'))
})
test('every HUD and control ID exists in the page',()=>{
 const page=source('index.html')
 for(const file of ['hud.js','controls.js']){
  for(const [,id] of source(file).matchAll(/\$\('([^']+)'\)/g)){
   assert.ok(page.includes('id="'+id+'"'),file+' refers to missing #'+id)
  }
 }
})
test('map click pins the discovered site at click, not courier location',()=>{
 let click
 const c={
  mapCanvas:{addEventListener(_,fn){click=fn},getBoundingClientRect(){return {left:0,top:0,width:320,height:320}}},
  sites:[[0,0,'Town'],[76,8,'Pobei']],state:{visited:[0,1]},
  position:()=>[0,0],dist:(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),
  reroute(){},notify(){},Math
 }
 sandbox('navigation.js',c)
 click({clientX:236,clientY:168})
 assert.equal(runInNewContext('pin[2]',c),'Pobei')
})
test('travelogue renders exactly 05 / 05 at the finale',()=>{
 const elements={}
 const c={
  state:{chapter:4,visited:[],gold:[],bike:false,dark:true},
  document:{getElementById(id){return elements[id]??={textContent:'',innerHTML:''}}},
  chapters:['','','','','Happy New Year'],task:()=>'',gallery:()=>'',
  guided:false,stored:true,Math
 }
 sandbox('hud.js',c)
 runInNewContext('renderLog()',c)
 assert.equal(elements.chapter.textContent,'05  /  05   ·   Happy New Year')
})
test('route heap returns lowest scored element',()=>{
 const c=sandbox('pathheap.js',{})
 const result=runInNewContext('(()=>{let h=new PathHeap();[8,2,5,1,4].forEach(score=>h.push({score}));return Array.from({length:5},()=>h.pop().score)})()',c)
 assert.deepEqual(Array.from(result),[1,2,4,5,8])
})
test('reachable route avoids blocked grid cells',()=>{
 const c={Math,Set,Map,Infinity,dist:(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),hypot:Math.hypot,atan2:Math.atan2,sin:Math.sin,cos:Math.cos,state:{x:0,z:0,yaw:0},position:()=>[0,0],renderLog(){c.hud=(c.hud||0)+1},speed:4,openAt:(x,z)=>!(x===4&&z===0)&&Math.abs(x)<20&&Math.abs(z)<20,onRoad:()=>true}
 sandbox('pathheap.js',c);sandbox('route.js',c)
 const path=runInNewContext('itinerary([0,0],[8,0])',c)
 assert.ok(path.length>3)
 assert.ok(path.every(([x,z])=>c.openAt(x,z)))
 assert.deepEqual(Array.from(path.at(-1)),[8,0])
 runInNewContext('guided=true;destination=[0,0];guidance(.01)',c)
 assert.equal(c.hud,1)
})
test('four chapters require real nearby actions and allow arbitrary prop order',()=>{
 const c={state:{x:-84,z:-45,chapter:0,tea:[],props:[],lamps:[],gold:[],visited:[]},sites:[],villagers:[],dialogue:()=>'',guided:false,pin:null,speed:0,dist:(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),position:()=>[c.state.x,c.state.z],reroute(){},refreshObjects(){},renderLog(){c.hudUpdates++},hudUpdates:0,notify(s){c.lines.push(s)},lines:[],save(){},Math,Set}
 c.treasure=null
 sandbox('quests.js',c)
 // Access lexical declarations via the same VM context.
 const act=(x,z)=>{c.state.x=x;c.state.z=z;runInNewContext('interact()',c)}
 for(const p of [[-84,-45],[-75,-38],[-91,-48]])act(...p)
 assert.equal(c.state.chapter,1)
 act(-5,17);assert.equal(c.state.chapter,2)
 for(const p of [[78,-54],[-50,38],[76,8]])act(...p)
 assert.deepEqual(c.state.props,[2,0,1])
 act(-21,-17);assert.equal(c.state.chapter,3);assert.equal(c.state.dark,true)
 for(const p of [-26,-18,-10,-2,6,14,22,30])act(([-26,-18,-10,-2,6,14,22,30].indexOf(p)%2)?3:-3,p)
 assert.equal(c.state.chapter,4)
 assert.equal(c.state.lamps.length,8)
 assert.equal(c.hudUpdates,16)
})
test('new festival survives pagehide autosave',()=>{
 let snapshot,hide
 const context={
  state:{x:0,z:37,yaw:0,bike:false},structuredClone,JSON,
  localStorage:{getItem(){return snapshot},setItem(_,value){snapshot=value}},
  addEventListener(event,fn){if(event==='pagehide')hide=fn},
  openAt:()=>true,Number,Set,Math
 }
 sandbox('save.js',context)
 context.state.x=45;context.state.z=-14
 runInNewContext('resetSave()',context)
 hide()
 const result=JSON.parse(snapshot)
 assert.equal(result.chapter,0)
 assert.equal(result.x,0)
 assert.equal(result.z,37)
})
test('entry fits byte and file caps',()=>{
 const files=readdirSync(root)
 assert.ok(files.length<993)
 assert.ok(files.reduce((n,f)=>n+statSync(new URL(f,root)).size,0)<50331648)
 assert.ok(source('index.html').length<1048576)
})

test('six place names preserve exact Guangshan Chinese terms',()=>{
 const s=source('atlas.js')
 for(const name of ['\u5149\u5c71\u53bf\u57ce','\u5927\u82cf\u5c71','\u6cfc\u9642\u6e56','\u51c0\u5c45\u5bfa','\u53f8\u9a6c\u5149\u7960','\u82b1\u9f13\u620f'])assert.ok(s.includes(name),name)
})
test('all three optional golden lights persist in free roam',()=>{
 const c={state:{x:-105,z:-60,chapter:4,tea:[0,1,2],props:[0,1,2],lamps:[0,1,2,3,4,5,6,7],gold:[],visited:[]},sites:[],villagers:[],dialogue:()=>'',guided:false,pin:null,speed:0,dist:(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),position:()=>[c.state.x,c.state.z],reroute(){},refreshObjects(){},renderLog(){},notify(line){c.line=line},save(){c.saved=JSON.stringify(c.state)},Math,Set}
 sandbox('quests.js',c)
 for(const [x,z] of [[-105,-60],[64,-61],[-56,33]]){c.state.x=x;c.state.z=z;runInNewContext('interact()',c)}
 assert.deepEqual(c.state.gold,[0,1,2])
 assert.deepEqual(JSON.parse(c.saved).gold,[0,1,2])
 assert.match(c.line,/Golden wheels unlocked/)
})
