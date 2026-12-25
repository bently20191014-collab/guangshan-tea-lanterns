// Assemble the world and advance the festival at a bounded simulation step.
async function start(){
 await document.fonts.load('112px Brush')
 field();pave();pavementDetail();horizon();town();terraces();lakefront();sanctuaries();stage();garden();neighbors();objectsAtSites();bake()
 restore();refreshObjects();reroute();renderLog()
 notify(state.chapter?'Welcome back to Guangshan · your journey continues':'Welcome to Guangshan · spring starts in the tea fields')
 let last=performance.now(),lastSave=last,lastUI=0,lastDiscovery=0
 function frame(now){
  const elapsed=now-last,dt=clamp(elapsed/1000,0,.1)
  last=now
  move(dt);follow(dt);weather(dt);beacon(now)
  if(now-lastDiscovery>220){discover();lastDiscovery=now}
  if(now-lastUI>100){drawMap();updateHud(now);lastUI=now}
  renderer.render(scene,camera);perf(now,elapsed)
  if(now-lastSave>9000){save();lastSave=now}
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
start().catch(err=>{console.error(err);notify('Unable to load world · reload to retry')})
