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
 g.scale.set(1/1.65,p.h/(top+.05),1/1.65)
 p.deckHeights=Array.from({length:p.levels},(_,i)=>(base+step*i)*g.scale.y)
}
