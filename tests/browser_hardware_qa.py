import sys
sys.stdout.reconfigure(encoding="utf-8")
import os,pathlib,json,time,statistics
from playwright.sync_api import sync_playwright
p=pathlib.Path(__file__).resolve().parents[1]
chrome=pathlib.Path(os.environ["PROGRAMFILES"])/"Google"/"Chrome"/"Application"/"chrome.exe"
if not chrome.exists():chrome=pathlib.Path(os.environ["PROGRAMFILES(X86)"])/"Microsoft"/"Edge"/"Application"/"msedge.exe"
report={"errors":[],"external":[],"steps":[],"screenshots":[],"metrics":[]}
with sync_playwright() as a:
 b=a.chromium.launch(executable_path=str(chrome),headless=True,args=["--enable-gpu","--use-angle=d3d11","--disable-software-rasterizer"])
 ctx=b.new_context(viewport={"width":1920,"height":1080},device_scale_factor=1)
 pg=ctx.new_page()
 pg.on("pageerror",lambda e:report["errors"].append(str(e)))
 pg.on("request",lambda r:report["external"].append(r.url) if r.url.startswith(("http:","https:")) else None)
 pg.goto((p/"game/index.html").as_uri(),wait_until="load")
 pg.wait_for_function("Boolean(window.__gsPerf)",timeout=25000)
 def info():
  return pg.evaluate("({chapter:state.chapter,tea:state.tea.length,props:state.props.length,lamps:state.lamps.length,visited:state.visited,x:state.x,z:state.z,bike:state.bike,guided,dest:destination?.[2],near:nearby()?.[2],perf:window.__gsPerf})")
 def shot(n):
  pg.wait_for_timeout(1700)
  q=info();report["metrics"].append({"name":n,"perf":q["perf"]})
  pg.set_viewport_size({"width":1200,"height":720})
  pg.wait_for_timeout(900)
  fp=p/"screenshots"/n
  pg.screenshot(path=str(fp),type="jpeg",quality=88)
  report["screenshots"].append({"name":n,"bytes":fp.stat().st_size,"chapter":q["chapter"],"pos":[q["x"],q["z"]]})
  pg.set_viewport_size({"width":1920,"height":1080})
  pg.wait_for_timeout(300)
  print("shot",n,q["perf"],flush=True)
 try:
  # Both presets at actual 1080p viewport, then normal player inputs.
  pg.evaluate("setQuality('low')");pg.wait_for_timeout(2200)
  report["metrics"].append({"name":"low-preset-opening","perf":info()["perf"]})
  pg.evaluate("setQuality('high')");pg.wait_for_timeout(2200)
  shot("01-town.jpg")
  pg.evaluate("setQuality('auto')")
  pg.locator("#bike").click()
  for i in range(16):
   pre=info()
   if pre["chapter"]==4:break
   if not pg.evaluate("Boolean(nearby()&&available().includes(nearby()))"):
    if not pre["guided"]:pg.locator("#guide").click()
    start=time.time()
    while not pg.evaluate("Boolean(nearby()&&available().includes(nearby()))"):
     pg.wait_for_timeout(280)
     if time.time()-start>45:raise RuntimeError("Navigation timed out at step "+str(i)+" "+str(info()))
     cur=info()
     if not cur["guided"] and time.time()-start>2:
      if pg.evaluate("Boolean(destination&&dist(position(),destination)>3.5)"):pg.locator("#guide").click()
   cur=info()
   report["metrics"].append({"name":"arrive-"+str(i),"perf":cur["perf"]})
   print("arrived",i,cur,flush=True)
   if i==0:
    pg.wait_for_timeout(450)
    pg.keyboard.down("x");pg.wait_for_timeout(820);pg.keyboard.up("x")
    pg.mouse.move(950,540);pg.mouse.down();pg.mouse.move(950,630,steps=8);pg.mouse.up();pg.mouse.wheel(0,400)
    shot("02-terraces.jpg")
    pg.mouse.wheel(0,-400)
   if cur["chapter"]==2 and cur["near"]=="Flower drum" and not any(x["name"]=="03-lake-temple.jpg" for x in report["screenshots"]):
    pg.mouse.wheel(0,260);shot("03-lake-temple.jpg");pg.mouse.wheel(0,-260)
   if cur["chapter"]==3 and cur["lamps"]==4 and not any(x["name"]=="04-night-market.jpg" for x in report["screenshots"]):
    pg.wait_for_timeout(1200)
    yaw=pg.evaluate("state.yaw");target=0
    delta=(target-yaw+3.141592653589793)%(2*3.141592653589793)-3.141592653589793
    key="x" if delta>0 else "z"
    pg.keyboard.down(key);pg.wait_for_timeout(abs(delta)/1.95*1000);pg.keyboard.up(key)
    shot("04-night-market.jpg")
   pg.keyboard.press("e")
   pg.wait_for_timeout(180)
   post=info();report["steps"].append({"before":cur,"after":post})
  report["final"]=info()
  assert report["final"]["chapter"]==4,report["final"]
  assert pg.locator("#finale").is_visible()
  pg.locator("#continueWorld").click()
  assert not pg.locator("#finale").is_visible()
  report["finale_and_continue"]=True
  assert len(report["screenshots"])==4,report["screenshots"]
  pg.reload(wait_until="load");pg.wait_for_timeout(2300)
  report["reload"]=info();assert report["reload"]["chapter"]==4
  pg.locator("#journalButton").click()
  pg.on("dialog",lambda d:d.accept())
  pg.locator("#restart").click()
  pg.wait_for_timeout(2300);report["reset"]=info();assert report["reset"]["chapter"]==0
  assert not report["errors"] and not report["external"],report
  report["passed"]=True
 except Exception as e:
  report["passed"]=False;report["failure"]=str(e)
  print("FAIL",str(e),flush=True)
 finally:
  (p/"hardware-qa.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
  b.close()
 print("Final",report.get("final"),"errors",report["errors"],"external",report["external"],"passed",report["passed"],flush=True)

