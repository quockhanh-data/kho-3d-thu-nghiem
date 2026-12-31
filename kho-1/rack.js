import {taoKeHang} from './ke-hang.js'

// Illustrative slots only. Five columns on each side of the centre post.
const halfColumns=5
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
 const g=rack(p.x,p.z,length*1.65-.11,depth*1.65-.11,alongZ?'z':'x',0,{
  style:'doubleBins',empty:!p.roman,levels,roof:false,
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
 if(p.roman){
  // Native doubleBins batches five blue parts per tray, level → face → row → column.
  const bins=g.children.find(o=>o.isInstancedMesh&&o.material.color.getHex()===0x315bcb)
  const columns=2*halfColumns
  bins.userData.slotAt=instance=>{
   const n=Math.floor(instance/5),row=Math.floor(n/columns)
   return {rack:p.id,level:Math.floor(row/4),face:row%4<2?'T':'P',row:2-row%2,column:n%columns+1}
  }
  const signs=p.tierSigns=new T.Group()
  g.add(signs)
  const plane=new T.PlaneGeometry(.31,.14)
  // Local -X is the aisle end nearest the entrance (world +Z).
  const halfL=g.userData.len/2,halfD=g.userData.depth/2
  for(let level=0;level<p.levels;level++)for(const face of [-1,1]){
   const text=p.roman+'.'+level
   const canvas=document.createElement('canvas')
   canvas.width=200;canvas.height=96
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,200,96)
   ctx.lineWidth=4;ctx.strokeStyle='#c9b078';ctx.strokeRect(2,2,196,92)
   ctx.fillStyle='#24333c';ctx.font='bold 58px system-ui'
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text+(face<0?" T":" P"),100,51,188)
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
   sign.position.set(-halfL+.17,y,face*(halfD+.062))
   sign.rotation.y=face<0?Math.PI:0
   sign.userData.levelTag={text,level,face}
   signs.add(sign)
  }
 }
}
