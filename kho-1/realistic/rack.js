import {finish} from './surface.js'
import {taoKeHang} from './ke-hang.js'

// One empty Kho 2 steel frame per existing footprint. Leave the stock data untouched.
export function addRack(T,p){
 const mat=color=>new T.MeshStandardMaterial({color,roughness:.82})
 const {rack}=taoKeHang({THREE:T,scene:p.group,mat,steel:mat('#174f7a'),
  beam:mat('#2472a6'),dark:mat('#172d48')})
 const alongZ=p.d>p.w
 const length=alongZ?p.d:p.w,depth=alongZ?p.w:p.d
 const base=.28,step=.57,top=base+p.levels*step+.03
 const g=rack(p.x,p.z,length*1.65-.11,depth*1.65-.11,alongZ?'z':'x',0,{
  style:'doubleBins',empty:true,levels:p.levels,roof:false,
  postH:top,topY:top,baseY:base,levelStep:step
 })
 // The first rack in each Kho 2 registry omits its front rails.
 for(const rail of [...g.children]){
  if(rail.position.z>=0||rail.position.y>=top||rail.material.color.getHex()!==0x2472a6)continue
  const front=rail.clone()
  front.position.z=-rail.position.z
  g.add(front)
 }
 finish(g)
 g.scale.set(1/1.65,p.h/(top+.05),1/1.65)
 p.deckHeights=Array.from({length:p.levels},(_,i)=>(base+step*i)*g.scale.y)
 if(p.roman){
  const signs=p.tierSigns=new T.Group()
  g.add(signs)
  const plane=new T.PlaneGeometry(.86,.30)
  for(let level=0;level<p.levels;level++){
   const text=p.roman+'.'+level
   const canvas=document.createElement('canvas')
   canvas.width=320;canvas.height=96
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,320,96)
   ctx.lineWidth=4;ctx.strokeStyle='#c9b078';ctx.strokeRect(2,2,316,92)
   ctx.fillStyle='#24333c';ctx.font='bold 66px system-ui'
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,160,51,298)
   const map=new T.CanvasTexture(canvas)
   map.colorSpace=T.SRGBColorSpace
   const material=new T.MeshBasicMaterial({map,toneMapped:false})
   // Match the rail center and clear the middle post on each picking face.
   for(const face of [-1,1]){
    const sign=new T.Mesh(plane,material)
    sign.position.set(0,base+level*step+.07,face*(g.userData.depth/2+.062))
    sign.rotation.y=face<0?Math.PI:0
    sign.userData.levelTag={text,level,face}
    signs.add(sign)
   }
  }
 }
}
