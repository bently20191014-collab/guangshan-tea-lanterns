// Project the active objective into the scene and mark it above roofs.
const beam=new T.Group()
scene.add(beam)
const marker=new T.Mesh(new T.OctahedronGeometry(.56),new T.MeshBasicMaterial({color:0xffd454,depthTest:false}))
marker.renderOrder=3;beam.add(marker)
const band=new T.Mesh(new T.TorusGeometry(.75,.045,6,20),new T.MeshBasicMaterial({color:0xffe497,depthTest:false}))
band.rotation.x=PI/2;band.renderOrder=3;beam.add(band)
const shaft=new T.Mesh(new T.CylinderGeometry(.02,.38,9,8,1,true),new T.MeshBasicMaterial({color:0xfde7a4,transparent:true,opacity:.13,depthWrite:false}))
shaft.position.y=-4;beam.add(shaft)
function beacon(now){
 const p=destination
 beam.visible=!!p
 if(!p)return
 beam.position.set(p[0],height(p[0],p[1])+5.6+sin(now*.0025)*.28,p[1])
 marker.rotation.y=now*.001
}
