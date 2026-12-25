// Coordinates shared by the survey map, roads and village builders.
const sites = [
 [0,16,'County Town','光山县城'],[-84,-45,'Dasushan','大苏山'],
 [76,8,'Pobei Lake','泼陂湖'],[78,-54,'Jingju Temple','净居寺'],
 [-50,38,'Sima Guang Shrine','司马光祠'],[-21,-17,'Flower Drum Stage','花鼓戏台']
]
const nodes = [...sites,[0,40],[0,0],[0,-32],[-48,-17],[45,-32],[45,8],[-50,0],[0,-78],[80,42],[0,68]]
const roads = [[6,0],[0,7],[7,8],[8,13],[7,5],[5,9],[9,1],[1,13],[9,12],[12,4],[4,6],[8,10],[10,3],[3,13],[10,11],[11,2],[11,7],[11,14],[14,6],[6,15],[2,3]]
const {sin,cos,hypot,PI,atan2}=Math
const clamp=(a,min,max)=>Math.max(min,Math.min(max,a))
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
let seed=435
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function segment(x,z,[a,b],[c,d]){
 const dx=c-a,dz=d-b
 const t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1)
 return hypot(x-a-t*dx,z-b-t*dz)
}
function onRoad(x,z,width=3){
 return roads.some(([a,b])=>segment(x,z,nodes[a],nodes[b])<width)
}
