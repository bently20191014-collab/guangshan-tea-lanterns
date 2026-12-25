// Discover named places and award a persistent six-site travelogue.
function discover(){
 for(const [i,site] of sites.entries()){
  if(state.visited.includes(i)||dist(site,position())>12)continue
  state.visited.push(i)
  notify('✦  NEW PLACE  /  '+site[2]+' · '+site[3])
  save();renderLog()
 }
}
const placeNotes=[
 ['\u5149\u5c71\u53bf\u57ce','Lantern lane, tea shops and stone-paved streets.'],
 ['\u5927\u82cf\u5c71','Follow the contour rows of spring tea and look for hidden lights.'],
 ['\u6cfc\u9642\u6e56','Walk the shore and find the scattered flower drum.'],
 ['\u51c0\u5c45\u5bfa','Find the three-crowned tree and the opera sash.'],
 ['\u53f8\u9a6c\u5149\u7960','Explore the courtyard and look beside the stone vat.'],
 ['\u82b1\u9f13\u620f\u53f0','Bring the fan, drum and sash to Mei before the festival.']
]
function gallery(){
 return sites.map((site,i)=>{let found=state.visited.includes(i);return '<div class="stamp '+(found?'found':'')+'"><span>'+['01','02','03','04','05','06'][i]+'</span><small><b>'+placeNotes[i][0]+'</b><br>'+site[2]+'<br><em style="font-size:11px;opacity:.8">'+(found?placeNotes[i][1]:'Not yet discovered')+'</em></small></div>'}).join('')
}
