import {taoKeHang} from './ke-hang.js'

// Illustrative slots only. Five columns on each side of the centre post.
const halfColumns=5
// Rack I has one uninterrupted row of five large trays.
// Local -Z rotates to world -X (desk). Blank label strips face the opening.
function deskBins(T,g,p,levels,base,step,mat){
 const columns=5,count=columns*levels
 const cube=new T.BoxGeometry(1,1,1)
 const body=new T.InstancedMesh(cube,mat('#315bcb'),count*5)
 const labels=new T.InstancedMesh(cube,mat('#fff1ce'),count)
 const trim=new T.InstancedMesh(cube,mat('#bf4842'),count)
 const pitch=(g.userData.len-.30)/columns,edge=g.userData.depth/2-.075
 const matrix=new T.Matrix4()
 // Kho 2 K lower-bin profile, fitted to this frame's full depth.
 const front=-edge,back=edge,depth=back-front,width=pitch-.025
 let part=0
 for(let level=0;level<levels;level++)for(let col=0;col<columns;col++){
  const x=(col-(columns-1)/2)*pitch
  const floor=base+level*step+.05
  function add(px,py,pz,w,h,d){
   body.setMatrixAt(part++,matrix.makeScale(w,h,d).setPosition(px,floor+py,pz))
  }
  add(x,.02,0,width,.04,depth)
  add(x,.18,back,width,.34,.035)
  for(const side of [-1,1])add(x+side*(width/2-.018),.18,0,.035,.34,depth)
  add(x,.065,front,width,.13,.035)
  // Lift the blank strip above the lower rail.
  trim.setMatrixAt(level*columns+col,matrix.makeScale(width*.86,.014,.012).setPosition(x,floor+.078,front-.023))
  labels.setMatrixAt(level*columns+col,matrix.makeScale(width*.86,.046,.012).setPosition(x,floor+.108,front-.022))
 }
 const slot=n=>({rack:p.id,level:Math.floor(n/columns),face:'T',row:1,column:n%columns+1})
 body.userData.slotAt=i=>slot(Math.floor(i/5))
 labels.userData.labelAt=slot
 g.add(body,labels,trim)
}
export function addRack(T,p){
 const mat=color=>new T.MeshStandardMaterial({color,roughness:.82})
 const {rack}=taoKeHang({THREE:T,scene:p.group,mat,steel:mat('#174f7a'),
  beam:mat('#2472a6'),binMat:mat('#315bcb'),dark:mat('#172d48')})
 const alongZ=p.d>p.w
 const length=alongZ?p.d:p.w,depth=alongZ?p.w:p.d
 const base=.28,step=.57,originalTop=base+p.levels*step+.03
 const scaleY=p.h/(originalTop+.05)
 // doubleBins adds its own final deck with flush rails. Count it as .6.
 const levels=p.roman?p.levels-1:p.levels
 const top=p.roman?base+levels*step:originalTop
 if(p.roman)p.h=(top+.05)*scaleY
 const single=p.faces?.length===1
 const g=rack(p.x,p.z,length*1.65-.11,depth*1.65-.11,alongZ?'z':'x',0,{
  style:'doubleBins',empty:!p.roman||single,levels,roof:false,
  ...(p.roman?{leftCols:halfColumns,rightCols:halfColumns}:{}),
  postH:p.roman?top+.05:top,topY:top,baseY:base,levelStep:step
 })
 // The first rack in each Kho 2 registry omits its front rails.
 for(const rail of [...g.children]){
  if(rail.position.z>=0||rail.position.y>=top||rail.material.color.getHex()!==0x2472a6)continue
  const front=rail.clone()
  front.position.z=-rail.position.z
  g.add(front)
 }
 g.scale.set(1/1.65,scaleY,1/1.65)
 p.deckHeights=Array.from({length:p.levels},(_,i)=>(base+step*i)*g.scale.y)
 if(single){
  // Retain the rear support. The desk-facing rail spans all five openings.
  const middle=g.children.find(o=>o.position.z<0&&Math.abs(o.position.x)<1e-6&&o.material.color.getHex()===0x174f7a)
  if(middle)g.remove(middle)
  deskBins(T,g,p,levels,base,step,mat)
 }
 if(p.roman&&!single){
  // Native doubleBins batches five blue parts per tray, level → face → row → column.
  const bins=g.children.find(o=>o.isInstancedMesh&&o.material.color.getHex()===0x315bcb)
  // Keep tray lips behind the .08-deep rails as depth decreases.
  // Scale both tray and label batches along local Z only.
  const depthFit=Math.min(1,(g.userData.depth/2-.065)/(g.userData.depth*.46))
  for(const batch of g.children)if(batch.isInstancedMesh)batch.scale.z=depthFit
  const columns=2*halfColumns
  bins.userData.slotAt=instance=>{
   const n=Math.floor(instance/5),row=Math.floor(n/columns)
   return {rack:p.id,level:Math.floor(row/4),face:row%4<2?'T':'P',row:2-row%2,column:n%columns+1}
  }
 }
 if(p.roman){
  const signs=p.tierSigns=new T.Group()
  g.add(signs)
  const plane=new T.PlaneGeometry(.31,.14)
  // Local -X is the aisle end nearest the entrance (world +Z).
  const halfL=g.userData.len/2,halfD=g.userData.depth/2
  for(let level=0;level<p.levels;level++)for(const face of p.faces){
   const text=p.roman+'.'+level
   const canvas=document.createElement('canvas')
   canvas.width=200;canvas.height=96
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,200,96)
   ctx.lineWidth=4;ctx.strokeStyle='#c9b078';ctx.strokeRect(2,2,196,92)
   ctx.fillStyle='#24333c';ctx.font='bold 58px system-ui'
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(single?text:text+(face<0?" T":" P"),100,51,188)
   const map=new T.CanvasTexture(canvas)
   map.colorSpace=T.SRGBColorSpace
   const material=new T.MeshBasicMaterial({map})
   // Viewed from the entrance: local -Z faces left (T), +Z right (P).
   const y=base+level*step
   const end=new T.Mesh(plane,material)
   end.position.set(-halfL-.062,y,face*(halfD-.17))
   end.rotation.y=-Math.PI/2
   end.userData.levelTag={text,level,face:0,side:face}
   signs.add(end)
   const sign=new T.Mesh(plane,material)
   sign.position.set(single?0:-halfL+.17,y,face*(halfD+.062))
   sign.rotation.y=face<0?Math.PI:0
   sign.userData.levelTag={text,level,face}
   signs.add(sign)
  }
 }
}
