import * as T from './three.js'

// Deterministic surface maps, generated once. No image or HDR downloads.
function surface(w,h,paint){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 paint(c.getContext('2d'),w,h)
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 return map
}
function grain(ctx,w,h,seed,strength){
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 ctx.save()
 for(const step of [100,32,8,2]){
  const c=document.createElement('canvas')
  c.width=Math.ceil(w/step);c.height=Math.ceil(h/step)
  const g=c.getContext('2d'),img=g.createImageData(c.width,c.height)
  for(let i=0;i<img.data.length;i+=4){
   img.data[i]=img.data[i+1]=img.data[i+2]=rand()*255
   img.data[i+3]=255
  }
  g.putImageData(img,0,0)
  ctx.globalAlpha=strength*(step===2?1.2:.65)
  ctx.drawImage(c,0,0,w,h)
 }
 ctx.restore()
}
function ramp(ctx,h,colors){
 const g=ctx.createLinearGradient(0,0,0,h)
 for(const [at,color] of colors)g.addColorStop(at,color)
 return g
}
export function studio(scene,sun,mobile){
 // Soft strip reflections supplement the directional daylight.
 const sky=surface(512,256,(ctx,w,h)=>{
  ctx.fillStyle=ramp(ctx,h,[[0,'#c4d3dc'],[.47,'#818f9b'],[.56,'#37454f'],[1,'#697572']])
  ctx.fillRect(0,0,w,h)
  for(let i=0;i<8;i++){
   ctx.fillStyle='#faffff';ctx.fillRect(i*64+5,54,52,12)
   ctx.fillStyle='#e5f4ff';ctx.fillRect(i*64+12,95,32,25)
  }
 })
 sky.mapping=T.EquirectangularReflectionMapping
 scene.environment=sky
 scene.environmentIntensity=.58
 scene.add(new T.HemisphereLight(0xe7f4ff,0x9c9082,1.05))
 const fill=new T.DirectionalLight(0xe2efff,.54)
 fill.position.set(-3,7,6)
 scene.add(fill)
 sun.position.set(6,13,-9)
 sun.shadow.mapSize.set(mobile?1024:2048,mobile?1024:2048)
 sun.shadow.bias=-.00025
 sun.shadow.normalBias=.014
 sun.shadow.autoUpdate=false
}
export function slab(mobile){
 const map=surface(mobile?1024:2048,mobile?384:768,(ctx,w,h)=>{
  ctx.fillStyle='#919d99';ctx.fillRect(0,0,w,h)
  grain(ctx,w,h,1981,.069)
  ctx.save()
  ctx.scale(w/1690,h/640)
  for(let j=0;j<3;j++)for(let i=0;i<8;i++){
   const x=i*220-40,y=j*220-10
   ctx.strokeStyle='#34484264';ctx.lineWidth=1;ctx.strokeRect(x,y,220,220)
   ctx.strokeStyle='#ffffff55';ctx.lineWidth=.8;ctx.strokeRect(x+1,y+1,218,218)
  }
  // Diffuse window spill along the existing clerestory.
  ctx.globalCompositeOperation='screen'
  ctx.filter='blur(14px)'
  ctx.fillStyle='#eaf7ff4d'
  ctx.transform(1,0,-.43,1,0,0)
  for(let i=0;i<10;i++)ctx.fillRect(80+i*164,38,100,174)
  ctx.restore()
  ctx.strokeStyle='#172733';ctx.lineWidth=2
  ctx.shadowBlur=w*.028;ctx.shadowColor='#18232b';ctx.strokeRect(0,0,w,h)
 })
 return new T.MeshStandardMaterial({map,roughness:.61,metalness:.035,bumpMap:map,bumpScale:.006})
}
export const plaster=new T.MeshStandardMaterial({roughness:.92,map:surface(512,256,(ctx,w,h)=>{
 ctx.fillStyle=ramp(ctx,h,[[0,'#ffffff'],[.05,'#ebecee'],[.72,'#e9eaeb'],[.725,'#bcc8cb'],[.75,'#84959e'],[.76,'#bdcace'],[.95,'#adbabe'],[1,'#707e83']])
 ctx.fillRect(0,0,w,h)
 grain(ctx,w,h,359,.044)
})})
const shadow=surface(128,128,(ctx,w,h)=>{
 ctx.filter='blur(7px)';ctx.fillStyle='#101d22';ctx.fillRect(17,17,94,94)
})
const contactMat=new T.MeshBasicMaterial({map:shadow,transparent:true,opacity:.63,depthWrite:false})
const quad=new T.PlaneGeometry(1,1)
export function contact(p){
 const s=new T.Mesh(quad,contactMat)
 s.rotation.x=-Math.PI/2
 s.scale.set((p.w+.08)*128/94,(p.d+.08)*128/94,1)
 s.position.set(p.x,.003,p.z)
 p.group.add(s)
}
const paint=surface(128,64,(ctx,w,h)=>{
 ctx.fillStyle=ramp(ctx,h,[[0,'#ffffff'],[.09,'#e3edf3'],[.22,'#ccd9e1'],[.88,'#bbc7ce'],[1,'#86909b']])
 ctx.fillRect(0,0,w,h)
 grain(ctx,w,h,191,.035)
})
export function finish(g){
 const done=new Set()
 for(const mesh of g.children){
  const m=mesh.material
  if(!m?.isMeshStandardMaterial)continue
  mesh.receiveShadow=true
  if(done.has(m))continue
  done.add(m)
  const post=m.color.getHex()===0x174f7a,deck=m.color.getHex()===0x172d48
  m.color.set(deck?'#647687':post?'#275e85':'#4884ad')
  m.roughness=deck ? .53 : .36
  m.metalness=deck ? .4 : .24
  if(!post)m.map=paint
 }
}
export const glass=new T.MeshStandardMaterial({
 map:surface(128,128,(ctx,w,h)=>{
  ctx.fillStyle=ramp(ctx,h,[[0,'#bdd6ef'],[.7,'#f6fbff'],[.92,'#d2e2e6'],[1,'#b8cbd1']])
  ctx.fillRect(0,0,w,h)
  grain(ctx,w,h,113,.045)
 }),roughness:.23,metalness:.12,emissive:0xa6c9df,emissiveIntensity:.7
})
export const oak=new T.MeshStandardMaterial({
 map:surface(512,128,(ctx,w,h)=>{
  ctx.fillStyle='#eee4d7';ctx.fillRect(0,0,w,h)
  ctx.save();ctx.scale(9,1);grain(ctx,w/9,h,697,.11);ctx.restore()
  for(let i=0;i<130;i++){
   ctx.beginPath();ctx.strokeStyle='rgba(93,51,20,.13)';ctx.lineWidth=.65
   ctx.moveTo(0,i);ctx.bezierCurveTo(175,i+Math.cos(i*.23)*6,315,i-3,w,i+Math.sin(i*.2)*4);ctx.stroke()
  }
 }),roughness:.56
})
