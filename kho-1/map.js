import {addRack} from './rack.js?v=c4'
import * as T from './three.js'
import {OrbitControls} from './orbit.js'
import {room,start,points,clutter,zones,route,sideEntry} from './layout.js?v=c4'
const $=id=>document.getElementById(id),main=document.querySelector('main')
$('status').textContent='Không thể mở mô hình. Hãy tải lại hoặc bật WebGL.'
const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
const canvas=renderer.domElement
main.append(canvas)
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();$('status').hidden=false})
canvas.addEventListener('webglcontextrestored',()=>location.reload())
const scene=new T.Scene(),V=T.Vector3,pi=Math.PI
scene.background=new T.Color('#eef2f5')
scene.fog=new T.Fog('#eef2f5',45,95)
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=1.06
const mobile=matchMedia('(pointer: coarse)').matches
renderer.shadowMap.enabled=!mobile
renderer.shadowMap.type=T.PCFSoftShadowMap
scene.add(new T.HemisphereLight(0xffffff,0x87937f,2))
const sun=new T.DirectionalLight(0xffffff,2.2)
sun.position.set(-10,22,10)
sun.castShadow=true
sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-13,right:13,top:12,bottom:-12,near:1,far:50})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.normalBias=.012
scene.add(sun)
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(.5,12,8),round=new T.CylinderGeometry(.5,.5,1,24)
const dummy=new T.Object3D(),material=new T.MeshStandardMaterial({roughness:.81})
let batches=new Map()
function box(x,y,z,w,h,d,color,geo=cube,rx=0,ry=0,rz=0){
 if(!batches.has(geo))batches.set(geo,[])
 dummy.position.set(x,y,z)
 dummy.scale.set(w,h,d)
 dummy.rotation.set(rx,ry,rz)
 dummy.updateMatrix()
 batches.get(geo).push([dummy.matrix.clone(),new T.Color(color)])
}
function flush(group){
 for(const [geo,items] of batches){
  const m=new T.InstancedMesh(geo,material,items.length)
  items.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,c)})
  group.add(m)
 }
 batches.clear()
}
const ink=0x243549,steel=0x788994,tin=0xb5c4cb,wood=0xb67646,cream=0xfaf3df,blue=0x154bb6
const signs=[-1,1]
const {left:L,right:R,front:F,back:B}=room,c=(L+R)/2
box(c,-.135,0,R-L+.16,.22,6.56,ink)
// Match the half-unit floor grid of Kho 2, scaled to this room.
const tile=document.createElement('canvas')
tile.width=tile.height=128
const ctx=tile.getContext('2d')
ctx.fillStyle='#63796c'
ctx.fillRect(0,0,128,128)
for(const [size,width,stroke] of [[128,1.5,'rgba(255,255,255,.065)'],[10,2,'rgba(220,245,235,.16)']]){
 ctx.strokeStyle=stroke;ctx.lineWidth=width
 ctx.beginPath();ctx.moveTo(0,width/2);ctx.lineTo(size,width/2)
 ctx.moveTo(width/2,0);ctx.lineTo(width/2,size);ctx.stroke()
}
const grid=new T.CanvasTexture(tile)
grid.wrapS=grid.wrapT=T.RepeatWrapping
grid.repeat.set((R-L)*2,(F-B)*2)
grid.colorSpace=T.SRGBColorSpace
grid.anisotropy=8
const floor=new T.Mesh(new T.PlaneGeometry(R-L,F-B),new T.MeshStandardMaterial({map:grid,roughness:.85}))
floor.rotation.x=-pi/2
floor.position.x=c
floor.receiveShadow=true
scene.add(floor)
for(const a of [L,R])box(a,.08,0,.08,.16,6.4,steel)
for(const [l,r] of [[L,-1.03],[1.03,R]])box((l+r)/2,.09,F,r-l,.18,.08,steel)
for(const s of signs)box(s*1.03,1.13,F,.09,2.26,.09,ink)
box(0,.016,F,2,.032,.28,0x00877b)
flush(scene)
const walls=[]
for(const side of ['back','left','right','front']){
 const g=new T.Group()
 if(side==='front'){
  for(const [l,r] of [[L,-1.03],[1.03,R]]){
   box((l+r)/2,1.48,F+.055,r-l,2.96,.1,0xe8dfcf)
   box((l+r)/2,2.98,F+.055,r-l,.06,.13,tin)
  }
 }else if(side==='back'){
  box(c,1.48,B-.055,R-L,2.96,.1,0xe8dfcf)
  box(c,2.98,B-.055,R-L,.06,.13,tin)
  box(c,.08,B,R-L,.16,.05,steel)
  for(let i=0;i<10;i++){
   const x=L+1+i*1.64
   box(x,2.49,B,.91,.71,.07,steel)
   box(x,2.49,B+.034,.82,.62,.04,0xd1f5ff)
   box(x,2.49,B+.06,.035,.64,.025,cream)
   box(x,2.14,B+.025,.95,.06,.14,cream)
  }
 }else{
  const a=side==='left'?L-.05:R+.05
  box(a,1.48,0,.1,2.96,6.4,0xe8dfcf)
  box(a,2.98,0,.13,.06,6.4,tin)
 }
 flush(g);walls.push(g);scene.add(g)
}
function chair(x,z){
 box(x,.25,z,.065,.5,.065,ink,round)
 box(x,.48,z,.47,.09,.43,ink)
 box(x,.79,z-.21,.44,.55,.06,ink)
 for(let i=0;i<3;i++)box(x,.065,z,.54,.045,.043,ink,cube,0,i*pi/3)
}
const pick=[],shadow=new T.MeshBasicMaterial({color:0x3c2516,transparent:true,opacity:.125,depthWrite:false})
const entrance=$('entrance')
entrance.onclick=()=>view('door')
const fixtures=new T.Group()
scene.add(fixtures)
for(const p of points){
 p.group=new T.Group();scene.add(p.group)
 const {x,z,w,d,kind:k}=p
 const h=p.h=({desk:1.04,cabinet:1.02,exit:2.2,cloth:1.75,blue:2.14})[k]||2
 for(let i=1;i<4;i++){
  const o=new T.Mesh(cube,shadow)
  o.scale.set(w+i*.07,.002,d+i*.066);o.position.set(x+.035,.004+i*.001,z-.03);p.group.add(o)
 }
 const hit=new T.Mesh(cube,new T.MeshBasicMaterial({visible:false}))
 hit.position.set(x,h/2,z);hit.scale.set(w,h,d);hit.userData=p
 scene.add(hit);pick.push(hit)
 if(k==='desk'){
  box(x,.76,z,w,.08,d,0xd18d59)
  for(const s of signs)box(x+s*.83,.36,z,.07,.72,.75,wood)
  box(x,.82,z,.53,.03,.32,ink);box(x,1,z+.15,.53,.35,.03,ink)
  box(x-.58,.92,z,.12,.24,.12,blue,round)
  chair(x,z-.76)
 }else if(k==='cabinet'){
  box(x,.5,z,w,1,d,wood)
  for(const s of signs){
   box(x+s*.25,.5,z+.24,.48,.91,.03,0xd89c6a)
   box(x+s*.09,.55,z+.28,.03,.16,.04,ink)
  }
 }else if(k==='exit'){
  box(x,1.1,z,w,2.2,d,0x165491)
  box(x+.06,1.45,z,.02,.83,1,0x9dd4de)
  box(x+.1,.96,z+.48,.1,.06,.14,ink)
 }else{
  addRack(T,p)
 }
 flush(p.group)
}
// Screen-facing nameplates, anchored to the upper rail of each rack.
const pins=document.createElement('div')
pins.className='rack-pins'
main.insertBefore(pins,entrance)
const markers=points.filter(p=>p.deckHeights).map(p=>{
 const el=document.createElement('button')
 el.type='button'
 el.className=p.roman?'rack-pin rack-number':'rack-pin'
 el.textContent=p.roman||p.name
 el.title=p.name
 el.setAttribute('aria-label','Chỉ đường đến '+p.name)
 el.onclick=()=>{toggleTools(false);choose(p)}
 const line=document.createElement('i')
 pins.append(line,el)
 return {p,el,line}
})
function drawNumbers(){
 const used=[]
 pins.classList.toggle("angled",mode==="all")
 const project=p=>{
  const v=new V(p.x,p.h,p.z).project(camera)
  return {x:Math.round((1+v.x)*W/2),y:Math.round((1-v.y)*H/2),depth:v.z}
 }
 // Fan the numbers out above the scene when the projected centers are too close.
 const row=markers.filter(m=>m.p.roman).map(({p})=>({...project(p),p})).sort((a,b)=>a.x-b.x)
 const fanOut=!selected&&mode==='all'&&W<=820&&row.every(a=>a.y>80&&a.x>0&&a.x<W)&&
  Math.hypot(row[0].x-row[8].x,row[0].y-row[8].y)<205
 const pitch=Math.min(40,(W-6)/row.length)
 const sizes=markers.map(({el,line,p})=>{
  line.hidden=true
  el.hidden=mode==='focus'||!p.group.visible||!!selected&&selected!==p
  el.classList.toggle('target',p===selected)
  return el.hidden?null:{el,line,p}
 })
 for(const m of sizes)if(m){m.w=m.el.offsetWidth/2;m.h=m.el.offsetHeight/2}
 for(const m of sizes){
  if(!m)continue
  const {el,line,p,w,h}=m
  const put=(a,tx,ty)=>{
   const x=Math.max(w+3,Math.min(W-w-3,tx)),y=Math.max(h+3,Math.min(H-h-3,ty))
   if(used.some(b=>Math.abs(b.x-x)<w+b.w+2&&Math.abs(b.y-y)<h+b.h+2))return false
   used.push({x,y,w,h})
   el.style.left=x+'px';el.style.top=y+'px'
   const d=Math.hypot(a.x-x,a.y-y)
   if(d>h){
    line.hidden=false
    line.style.cssText='left:'+x+'px;top:'+y+'px;width:'+d+'px;transform:rotate('+Math.atan2(a.y-y,a.x-x)+'rad)'
   }
   return true
  }
  if(fanOut&&p.roman){
   const a=project(p)
   const rank=row.findIndex(b=>b.p===p)
   if(put(a,W/2+(rank-4)*pitch,row.reduce((y,b)=>Math.min(y,b.y),H)-66))continue
  }
  const a=project(p)
  if(Math.abs(a.depth)>1||a.x<0||a.x>W||a.y<0||a.y>H){el.hidden=true;continue}
  if(fanOut&&!p.roman){
   const dx={steel:-103,white:-36,cloth:-46,near:0,cartons:50,belts:30}[p.id]
   const dy={steel:-2,white:-27,cloth:36,near:52,cartons:22,belts:-10}[p.id]
   if(dx!==undefined&&put(a,a.x+dx,a.y+dy))continue
  }
  // Keep the projected centerline. Only separate overlapping labels vertically.
  if(p.roman&&mode==='all'&&!selected&&!fanOut&&Math.abs(row[8].y-row[0].y)>85&&
     row.some((b,i)=>i&&b.x-row[i-1].x<2*w+2&&Math.abs(b.y-row[i-1].y)<2*h+2)){
   const rank=row.findIndex(b=>b.p===p)
   const y=row[4].y+(rank-4)*Math.sign(row[8].y-row[0].y)*(2*h+3)
   if(Math.abs(y-a.y)<56&&put(a,a.x,y))continue
  }
  const shifts=[0,-14,14,-28,28,-42,42,-56,56,-70,70,-84,84]
  el.hidden=!shifts.some(dy=>put(a,a.x,a.y+dy))

 }
}
{
  const [x,z]=clutter[0] // fan
  box(x,.06,z,.39,.1,.39,ink,round);box(x,.64,z,.04,1.23,.04,ink)
  box(x,1.34,z,.55,.15,.55,ink,round,pi/2)
  for(let j=0;j<10;j++)box(x,1.34,z+.08,.54,.012,.01,steel,cube,0,0,j*pi/10)
  box(x,1.34,z+.09,.14,.14,.08,steel,ball)
}
// Closed leaf sits between the inner edges of the posts. Routing starts inside.
const leafWidth=2*1.03-.09
box(room.door,1.1,F,leafWidth,2.2,.09,ink)
box(room.door,1.2,F,leafWidth-.14,1.86,.10,0xb9d6dc)
box(room.door,1,F,leafWidth,.08,.11,ink)
flush(fixtures)
let camera,controls,selected,mode='all',W,H
let side=-1,reachable=false
let showWalls=true,isolate=false
const pathGroup=new T.Group()
scene.add(pathGroup)
const lineMat=new T.MeshBasicMaterial({color:0x0097ae})
const lightMat=new T.MeshBasicMaterial({color:0xffffff})
function mark(x,y,z,w,h,d,mat=lineMat,geo=cube){
 const mesh=new T.Mesh(geo,mat)
 mesh.position.set(x,y,z);mesh.scale.set(w,h,d);pathGroup.add(mesh)
}
const endMat=new T.MeshBasicMaterial({color:0xffcf35})
let chosen=null,items=[]
const cartons=new Map(),normal=new T.MeshStandardMaterial({color:0xc8955a}),active=new T.MeshStandardMaterial({color:0xffb400})
const slot=x=>JSON.stringify([x.rack,x.level,x.bin])
function highlight(item){
 if(chosen)chosen.mesh.material=normal
 chosen=item
 if(item)item.mesh.material=active
}
function choose(p,face=-1,next='top',item=null){
 highlight(item)
 side=face
 selected=p
 toggleTools(false)
 document.querySelector('article').hidden=false
 $('zone').textContent=zones[p.zone]
 const entry=p.kind==='blue'?sideEntry(p,side):p.entry
 const path=route({entry})
 reachable=path.length>0
 $('info').textContent=path.length?'Từ cửa vào, theo vạch xanh đến chấm tròn.':'Chưa xác định được lối đi.'
 pathGroup.clear()
 path.forEach(([x,z],i)=>{
  if(!i)return
  const [a,b]=path[i-1],dx=x-a,dz=z-b,len=Math.hypot(dx,dz)
  mark((x+a)/2,.025,(z+b)/2,.145+Math.abs(dx),.02,.145+Math.abs(dz))
  for(let t=.24;t<len-.06;t+=.44){
   for(const s of signs){
    const ang=Math.atan2(dx,dz)
    mark(a+dx*t/len+s*.025*dz/len,.04,b+dz*t/len-s*.025*dx/len,.026,.01,.077,lightMat)
    pathGroup.children.at(-1).rotation.y=ang-s*.8
   }
  }
  if(i===path.length-1){
   mark(x,.05,z,.31,.04,.31,lineMat,round)
   mark(x,.08,z,.21,.035,.21,endMat,round)
  }
 })
 view(next)
}
function draw(){
 const detail=mode==='focus'
 const solo=detail||isolate
 $('tripFilter').hidden=!selected||detail
 const title=isolate?'Hiện tất cả':'Ẩn kệ khác và tường'
 $('tripFilterLabel').textContent=title
 $('tripFilter').title=title
 $('tripFilter').setAttribute('aria-label',title)
 $('tripFilter').setAttribute('aria-pressed',isolate)
 const eye=camera.getWorldDirection(new V())
 for(const p of points){
  p.group.visible=!solo||selected===p
  if(!p.tierSigns)continue
  const scale=camera.isOrthographicCamera?camera.zoom:
   H*camera.zoom/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2))*camera.position.distanceTo(new V(p.x,p.h/2,p.z)))
  p.tierSigns.visible=p.group.visible&&Math.abs(eye.x)>.3&&(detail||scale>=76)
 }
 fixtures.visible=!solo
 pathGroup.visible=!detail

 $('flip').hidden=!detail||selected?.kind!=='blue'
 $('focus').textContent=detail?'Chỉ đường':'Xem cận cảnh'
 if(selected){
  const blueRack=selected.kind==='blue'
  const face=side===-1?'Mặt phía bàn':'Mặt phía cuối kho'
  $('zone').textContent=blueRack?face:zones[selected.zone]
  $('name').textContent=chosen?chosen.code+' · '+chosen.rack+' · Tầng '+chosen.level+' · Hộp '+chosen.bin:selected.stockLabel||selected.name
  $('info').textContent=detail?'Chọn Chỉ đường để xem lối đi':(reachable?'Từ cửa vào, theo mũi tên đến chấm vàng.':'Chưa xác định được lối đi.')
 }
 for(const wall of walls)wall.visible=showWalls&&!solo
 renderer.render(scene,camera)
 drawNumbers()
 const v=new V(start[0],.02,3.55).project(camera)
 const x=(v.x+1)*W/2,y=(1-v.y)*H/2
 entrance.hidden=detail||mode==='door'||Math.abs(v.z)>1||x<0||x>W||y<16||y>H-(selected&&W<=1050?138:16)
 entrance.style.left=Math.max(34,Math.min(W-34,x))+'px'
 entrance.style.top=y+'px'
}
let pendingFrame=0,touchRotate=true
function cameraChanged(){
 if(pendingFrame)return
 pendingFrame=requestAnimationFrame(()=>{
  pendingFrame=0
  controls.update()
  draw()
 })
}
function view(next){
 cancelAnimationFrame(pendingFrame)
 pendingFrame=0
 mode=next
 controls?.dispose()
 W=main.clientWidth;H=main.clientHeight
 renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1:2))
 renderer.setSize(W,H,false)
 const tall=H>W*1.12
 const overhead=next==='top',close=next==='focus',door=next==='door'
 const target=new V(c,.88,0)
 // Kho 2 home vector (20,24,28), rotated to follow Kho 1's long axis.
 let dir=new V(-28,24,20)
 if(overhead)dir=tall?new V(.001,1,0):new V(0,1,.001)
 if(close){
  target.set(selected.x,.95,selected.z)
  if(selected.kind==='blue')dir.set(side,.075,0)
  else dir.set(selected.entry[0]-selected.x,.28,selected.entry[1]-selected.z)
  if(W<=1100)target.y=.68
 }
 if(door){
  camera=new T.PerspectiveCamera(78,W/H,.025,100)
  camera.position.set(0,1.58,2.12);target.set(0,1,-1.65)
 }else if(next==='all'){
  camera=new T.PerspectiveCamera(42,W/H,.025,150)
  dir.normalize()
  const corners=[]
  for(const x of [L-.12,R+.12])for(const y of [-.25,3.04])for(const z of [B-.12,F+.12])
   corners.push(new V(x,y,z))
  const marginX=Math.min(28,W*.045),marginY=Math.min(26,H*.05)
  const limitX=1-2*marginX/W,limitY=1-2*marginY/H
  const slope=Math.tan(T.MathUtils.degToRad(camera.fov/2))
  // Fit the projected room, including the near corners, without changing its proportions.
  let dist=25
  for(let pass=0;pass<12;pass++){
   camera.position.copy(target).addScaledVector(dir,dist)
   camera.lookAt(target);camera.updateMatrixWorld()
   const bounds=new T.Box3().setFromPoints(corners.map(v=>v.clone().project(camera)))
   const center=bounds.getCenter(new V()),size=bounds.getSize(new V())
   const right=new V().setFromMatrixColumn(camera.matrixWorld,0)
   const up=new V().setFromMatrixColumn(camera.matrixWorld,1)
   target.addScaledVector(right,center.x*slope*dist*camera.aspect*.8)
   target.addScaledVector(up,center.y*slope*dist*.8)
   dist*=Math.pow(Math.max(size.x/(2*limitX),size.y/(2*limitY)),.65)
  }
  camera.position.copy(target).addScaledVector(dir,dist)
 }else{
  camera=new T.OrthographicCamera(-W/2,W/2,H/2,-H/2,.01,130)
  camera.position.copy(target).addScaledVector(dir.normalize(),35)
  camera.lookAt(target);camera.updateMatrixWorld()
  let maxX=0,maxY=0
  for(const x of [L,R])for(const y of [0,3])for(const z of [B,F]){
   const v=new V(x,y,z).applyMatrix4(camera.matrixWorldInverse)
   maxX=Math.max(maxX,Math.abs(v.x));maxY=Math.max(maxY,Math.abs(v.y))
  }
  const fit=Math.min((W-24)/(2*maxX),(H-(selected?225:100))/(2*maxY))
  camera.zoom=close?Math.min(W/(Math.max(selected.w,selected.d)+1.25),H/3.65):Math.max(5,fit)
  camera.updateProjectionMatrix()
 }
 controls=new OrbitControls(camera,canvas)
 controls.target.copy(target)
 controls.maxPolarAngle=door?pi*.6:pi*.49
 controls.minZoom=5;controls.maxZoom=850;controls.minDistance=.28;controls.maxDistance=next==='all'?100:23
 // Kho 2 gestures with Kho 1's own view limits.
 controls.enableDamping=true
 controls.dampingFactor=.05
 controls.rotateSpeed=1.2
 controls.screenSpacePanning=true
 controls.zoomToCursor=true
 controls.touches.ONE=touchRotate?T.TOUCH.ROTATE:T.TOUCH.PAN
 controls.update()
 controls.addEventListener('change',cameraChanged)
 for(const id of ['all','door','top'])$(id).setAttribute('aria-pressed',id===mode)
 draw()
}
$('flip').onclick=()=>choose(selected,-side,'focus',chosen)
$('focus').onclick=()=>view(mode==='focus'?'top':'focus')
for(const id of ['all','door','top'])$(id).onclick=()=>{toggleTools(false);view(id)}
$('tripFilter').onclick=()=>{isolate=!isolate;draw()}
$('clear').onclick=()=>{
 highlight(null);selected=null;isolate=false;pathGroup.clear()
 document.querySelector('article').hidden=true
 view('all')
}
for(const id of ['plus','minus'])$(id).onclick=()=>{
 camera.zoom=T.MathUtils.clamp(camera.zoom*(id==='plus'?1.32:1/1.32),camera.isPerspectiveCamera?.6:5,camera.isPerspectiveCamera?4:850)
 camera.updateProjectionMatrix();draw()
}
$('walls').onclick=()=>{
 showWalls=!showWalls
 $('walls').textContent=showWalls?'Ẩn tường':'Hiện tường'
 draw()
}
function toggleTools(open){
 $('tools').hidden=!open
 if(open)findItems()
 $('menu').setAttribute('aria-expanded',open)
}
$('menu').onclick=()=>toggleTools($('tools').hidden)
function closeTools(){toggleTools(false);$('menu').focus()}
$('closeTools').onclick=closeTools
window.onkeydown=e=>{if(e.key==='Escape'&&!$('tools').hidden)closeTools()}
const rackList=$('rackList')
for(const point of points.filter(p=>p.deckHeights)){
 rackList.add(new Option(point.name,point.id))
}
rackList.onchange=()=>{
 const rack=points.find(p=>p.id===rackList.value)
 if(rack?.deckHeights)choose(rack)
 rackList.value=''
}
const ray=new T.Raycaster()
for(const id of ['touchMove','touchRotate'])$(id).onclick=()=>{
 touchRotate=id==='touchRotate'
 controls.touches.ONE=touchRotate?T.TOUCH.ROTATE:T.TOUCH.PAN
 for(const button of ['touchMove','touchRotate']){
  $(button).classList.toggle('on',button===id)
  $(button).setAttribute('aria-pressed',button===id)
 }
 toggleTools(false)
}
// Small pixel deltas pan in screen space. Pinch and wheel ticks stay with OrbitControls.
canvas.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.deltaMode!==0||Math.abs(e.deltaY)>=90)return
 e.preventDefault()
 e.stopImmediatePropagation()
 const height=camera.isPerspectiveCamera
  ?2*camera.position.distanceTo(controls.target)*Math.tan(T.MathUtils.degToRad(camera.fov/2))
  :camera.top-camera.bottom
 const scale=height/(canvas.clientHeight*camera.zoom)
 const delta=new V().setFromMatrixColumn(camera.matrix,0).multiplyScalar(e.deltaX*scale)
 delta.addScaledVector(new V().setFromMatrixColumn(camera.matrix,1),-e.deltaY*scale)
 camera.position.add(delta)
 controls.target.add(delta)
 controls.update()
},{capture:true,passive:false})
let down=null
function checkDrag(e){
 if(down&&(down.id!==e.pointerId||Math.hypot(e.clientX-down.x,e.clientY-down.y)>5))down=null
}
canvas.addEventListener('pointerdown',e=>{
 down=e.isPrimary&&e.button===0&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey&&$('tools').hidden
  ?{id:e.pointerId,x:e.clientX,y:e.clientY}:null
 toggleTools(false)
})
canvas.addEventListener('pointermove',checkDrag)
canvas.addEventListener('pointercancel',()=>{down=null})
canvas.addEventListener('pointerup',e=>{
 checkDrag(e)
 if(!down)return
 down=null
 const r=canvas.getBoundingClientRect()
 ray.setFromCamera(new T.Vector2((e.clientX-r.left)*2/W-1,1-(e.clientY-r.top)*2/H),camera)
 if(mode==='focus')return
 const hit=ray.intersectObjects(pick.filter(m=>m.userData.group.visible),false)[0]
 if(hit)choose(hit.object.userData)
})
window.onresize=()=>view(mode)
view('all')
$('status').hidden=true

function findItems(){
 const q=$('query').value.trim().toUpperCase(),list=$('results')
 list.replaceChildren()
 list.hidden=!q
 if(!q)return
 const exact=items.filter(x=>x.code.toUpperCase()===q)
 const matches=exact.length?exact:items.filter(x=>x.code.toUpperCase().includes(q)||String(x.name||'').toUpperCase().includes(q))
 if(!matches.length)list.textContent='Không tìm thấy vật tư'
 for(const x of matches){
  const btn=document.createElement('button')
  btn.textContent=x.code+' · '+x.name+' — '+x.rack+' · Tầng '+x.level+' · Hộp '+x.bin
  btn.onclick=()=>{list.hidden=true;choose(x.point,-1,'top',x)}
  list.append(btn)
 }
}
$('query').oninput=$('query').onfocus=$('query').onclick=findItems
document.addEventListener('pointerdown',e=>{if(!$('lookup').contains(e.target))$('results').hidden=true})
function displayInventory(data){
 if(chosen)$('clear').click()
 for(const {mesh} of cartons.values())mesh.removeFromParent()
 cartons.clear()
 for(const p of points)p.stockLabel=''
 const racks=new Map(data.racks.map(r=>[r.label,r]))
 for(const b of data.bins){
  const r=racks.get(b.rack),p=points.find(p=>p.id===r.id)
  p.stockLabel=r.label
  const alongX=p.w>p.d,span=Math.max(p.w,p.d)/r.cols
  const offset=(b.bin-.5-r.cols/2)*span
  const mesh=new T.Mesh(cube,normal)
  const h=Math.min(.26,(p.deckHeights[1]-p.deckHeights[0])*.68)
  mesh.scale.set(alongX?span*.78:p.w*.76,h,alongX?p.d*.76:span*.78)
  mesh.position.set(alongX?offset*Math.sign(p.entry[1]-p.z):0,p.deckHeights[b.level-1]+h/2+.04,alongX?0:offset*Math.sign(p.x-p.entry[0]))
  mesh.position.x+=p.x;mesh.position.z+=p.z
  p.group.add(mesh)
  cartons.set(slot(b),{point:p,mesh})
 }
 items=data.rows.map(x=>({...x,...cartons.get(slot(x))})).filter(x=>x.mesh)
 $('query').disabled=!items.length
 if(!items.length)$('query').value=''
 $('hint').textContent=!$('syncError').hidden?'Chưa tải được danh mục':items.length?'Chọn kết quả để chỉ đường':'Kho 1 chưa có mã vật tư'
 findItems()
 draw()
}
// Standalone layout preview. No inventory or remote synchronization.
displayInventory({racks:[],bins:[],rows:[]})
