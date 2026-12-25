// Paint plaques with local brush lettering.
function plaque(words,x,y,z,w,h,angle=0){
 const canvas=document.createElement('canvas')
 canvas.width=512;canvas.height=160
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#133839';ctx.fillRect(0,0,512,160)
 ctx.strokeStyle=ctx.fillStyle='#ffdb81';ctx.lineWidth=7
 ctx.strokeRect(9,9,494,142)
 ctx.textAlign='center';ctx.font='112px Brush, Microsoft YaHei, sans-serif'
 ctx.fillText(words,256,117,460)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 mesh.position.set(x,y,z);mesh.rotation.y=angle;scene.add(mesh)
}
