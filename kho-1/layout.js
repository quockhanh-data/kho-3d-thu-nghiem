// Relative dimensions estimated from the entrance walkthrough. +x right, +z toward entrance.
// IDs are drawing references only. No item or warehouse rack codes are assigned.
// Kho 2 doubleBins: match rack A outer proportions, including .11 posts on both axes.
const rackLength=2.54,scaleA=rackLength/(8.05+.11)
const rackWidth=(1.45+.11)*scaleA,pitch=3.40*scaleA,first=2.85
const roman=['I','II','III','IV','V','VI','VII','VIII','IX']
export const room={left:-6.55,right:first+roman.length*pitch,front:3.2,back:-3.2,door:0}
export const start=[0,3.1]
export const zones=['Khu cửa vào','Khu bao hàng','Dãy kệ giữa kho','Kệ sát tường']
export const points=[]
function place(id,name,zone,x,z,w,d,kind,levels,entry){
 points.push({id,name,zone,x,z,w,d,kind,levels,entry})
}
place('desk','Bàn làm việc',0,-.53,-1.62,1.82,.82,'desk',0,[-.53,-.88])
place('wood','Tủ gỗ thấp',0,1.03,-2.72,1.04,.46,'cabinet',2,[1.49,-2.15])
place('white','Kệ bao trắng',1,-4.04,-2.74,4.36,.78,'bags',5,[-3.9,-1.93])
place('cloth','Kệ vải và thiết bị',1,-3.58,.47,3.55,.93,'cloth',4,[-3.35,-.43])
place('near','Kệ sắt bên trái cửa',1,-3.52,2.83,3.92,.65,'mixed',5,[-3.43,2.04])
place('exit','Cửa xanh',1,-6.48,-1.06,.10,1.32,'exit',0,[-6.04,-1.06])
place('steel','Kệ sắt sát cửa sổ',3,4.92,-2.83,6.03,.63,'steel',5,[4.9,-2.11])
place('cartons','Kệ thùng carton',3,3.85,2.80,3.8,.68,'boxes',5,[3.9,2.05])
place('belts','Kệ dây đai',3,7.93,2.81,4.15,.64,'belts',5,[7.8,2.04])
// Preview dimensions only. Preserve the rear ID for the easternmost rack.

export const sideEntry=(p,side)=>p.faces.includes(side)?[p.x+side*pitch/2,p.z]:null
roman.forEach((label,i)=>{
 const x=first+pitch*i
 place(i===8?'rear':'blue'+i,'Kệ '+label,2,x,-.08,rackWidth,rackLength,'blue',7,[x-pitch/2,-.08])
 points.at(-1).roman=label
 points.at(-1).faces=i===0?[-1]:[-1,1]
})
const fan=[-1.72,-2.26,.38,.42]
export const clutter=[fan]
const obstacles=[...points.map(p=>[p.x,p.z,p.w,p.d]),...clutter,[-.53,-2.38,.55,.55]]
export function free([x,z]){
 return x>room.left+.14 && x<room.right-.14 && Math.abs(z)<room.front &&
 obstacles.every(([a,b,w,d])=>Math.abs(x-a)>w/2+.165||Math.abs(z-b)>d/2+.165)
}
const key=([x,z])=>x+','+z
export function route(p){
 if(!p.entry)return []
 const grid=v=>v.map(x=>Math.round(x*20))
 const world=v=>v.map(x=>x/20)
 const source=grid(start),end=grid(p.entry)
 const q=[source],prev=new Map([[key(source),null]])
 for(let i=0;i<q.length;i++){
  const v=q[i], [x,z]=v
  if(key(v)===key(end)){
   const path=[]
   for(let a=v;a;a=prev.get(key(a)))path.unshift(world(a))
   return path.filter(([a,b],j)=>!j||j===path.length-1||
     (path[j-1][0]!==a)!==(path[j+1][0]!==a))
  }
  for(const a of [[x,z-1],[x+1,z],[x-1,z],[x,z+1]]){
   if(a[1]>62||a[1]<-60||prev.has(key(a))||!free(world(a)))continue
   prev.set(key(a),v)
   q.push(a)
  }
 }
 return []
}
