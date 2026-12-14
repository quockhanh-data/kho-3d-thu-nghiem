import {themKhayMo} from '../ke-hang.js?v=v4-khay-a';

// V2: cột 1 ở ngoài cùng bên phải; cột 10 nằm sát bên trái trụ giữa.
export function taoHopKeV({THREE,group,mat}){
 const body=mat('#edece4'),label=mat('#e4c568'),colors=['#b8bcb6','#a9c7d0','#d4b2b4','#a6c7bd','#a6c7bd','#d4b2b4','#a9c7d0','#b8bcb6','#d4b2b4','#a6c7bd','#b8bcb6','#a9c7d0','#b8bcb6','#d4b2b4','#a9c7d0','#a6c7bd','#a9c7d0','#d4b2b4','#b8bcb6'].map(c=>mat(c));
 for(let col=1;col<=19;col++)for(let row=1;row<=4;row++){
  const pitch=col<=9?3.82/9:3.82/10,x=col<=9?3.91-(col-.5)*pitch:-.09-(col-9-.5)*pitch,y=.28+.57+.11+(4-row)*.105,w=pitch-.015;
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.10,.70),row===1?colors[col-1]:body);box.position.set(x,y,0);box.userData.location={level:1,column:col,row};group.add(box);
  if(!((col===17||col===18)&&row===2)){const tag=new THREE.Mesh(new THREE.BoxGeometry(w*.68,.022,.012),label);tag.position.set(x,y+.025,.356);group.add(tag);}
 }
 // V1: mười chồng bên phải trụ giữa, tiếp theo chín chồng bên trái.
 const v1Colors=['#d4b2b4','#e5d3a4','#b8bcb6','#d4b2b4','#b8bcb6','#d4b2b4','#b8bcb6','#d4b2b4','#a6c7bd','#b8bcb6','#d4b2b4','#b8bcb6','#e5d3a4','#e5d3a4','#e5d3a4','#e5d3a4','#a6c7bd','#e5d3a4','#a6c7bd'].map(c=>mat(c));
 for(let col=1;col<=19;col++)for(let row=1;row<=4;row++){
  const pitch=col<=10?3.82/10:3.82/9,x=col<=10?3.91-(col-.5)*pitch:-.09-(col-10-.5)*pitch,y=.28+.11+(4-row)*.105,w=pitch-.015;
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.10,.70),row===1?v1Colors[col-1]:body);box.position.set(x,y,0);box.userData.location={level:0,column:col,row};group.add(box);
  if(col<19||row===1){const tag=new THREE.Mesh(new THREE.BoxGeometry(w*.68,.022,.012),label);tag.position.set(x,y+.025,.356);group.add(tag);}
 }
 const trayBlue=mat('#315bcb'),trayPink=mat('#eaa19b'),trayYellow=mat('#e6cc75');
 const emptyV2=new Set(["6-1","1-2","1-3","10-3","11-3","12-3","13-3","14-3","15-2","15-3","2-3","25-2","3-3","30-2","4-3","5-2","5-3","6-2","6-3","7-2","7-3","8-3","9-3"]);
 const shelves=[
  {level:2,columnsPerHalf:15,rows:3,rowPitch:.145,empty:emptyV2},
  {level:3,columnsPerHalf:15,rows:3,rowPitch:.145,empty:new Set()},
  {level:4,columnsPerHalf:12,rightColumns:11,rows:2,rowPitch:.225,empty:new Set(["3-2","4-2","6-1","9-2","13-2","14-1","15-2","16-2","17-2","18-2","19-2","20-2","21-2","22-2","23-1","23-2"])},
 ];
 for(const {level,columnsPerHalf,rightColumns=columnsPerHalf,rows,rowPitch,empty} of shelves){
  const pitch=3.82/columnsPerHalf;
  const heightScale=rowPitch/.225;
  for(let col=1;col<=columnsPerHalf+rightColumns;col++)for(let row=1;row<=rows;row++){
   const x=col<=columnsPerHalf?-3.91+(col-.5)*pitch:.09+(col-columnsPerHalf-.5)*(3.82/rightColumns);
   const base=.28+level*.57+.10+(rows-row)*rowPitch;
   const location={level,column:col,row};
   const trayLabel=empty.has(col+'-'+row)?null:col%2?trayPink:trayYellow;
   themKhayMo((material,w,h,d,px,py,pz)=>{
    const part=new THREE.Mesh(new THREE.BoxGeometry(w,h*heightScale,d),material);
    part.position.set(px,base+(py-base)*heightScale,pz);
    part.userData.location=location;
    group.add(part);
   },{x,base,width:3.82/(col<=columnsPerHalf?columnsPerHalf:rightColumns)-.035,back:-.35,front:.35,body:trayBlue,label:trayLabel});
  }
 }
}
