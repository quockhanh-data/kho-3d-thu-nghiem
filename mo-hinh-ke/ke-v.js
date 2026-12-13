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
 // V3: 30 cột từ trái sang phải, ba hàng; trụ giữa cột 15 và 16.
 const blue=mat('#536ac2'),hitMat=mat('#536ac2'),emptyV3=new Set(["1-2", "1-3", "10-3", "11-3", "12-3", "13-3", "14-3", "15-2", "15-3", "2-3", "25-2", "3-3", "30-2", "4-3", "5-2", "5-3", "6-2", "6-3", "7-2", "7-3", "8-3", "9-3"]);
 for(let col=1;col<=30;col++)for(let row=1;row<=3;row++){
  const pitch=3.82/15,x=col<=15?-3.91+(col-.5)*pitch:.09+(col-15-.5)*pitch,y=.28+2*.57+.07+(3-row)*.145,w=pitch-.012;
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.13,.70),blue);box.position.set(x,y,0);box.userData.location={level:2,column:col,row};group.add(box);
  if(!emptyV3.has(`${col}-${row}`)){const tag=new THREE.Mesh(new THREE.BoxGeometry(w*.75,.025,.012),label);tag.position.set(x,y-.018,.356);group.add(tag);}
 }
 // V3: 30 cột theo hướng mũi tên, ba hàng.
 for(let col=1;col<=30;col++)for(let row=1;row<=3;row++){
  const pitch=3.82/15,x=col<=15?-3.91+(col-.5)*pitch:.09+(col-15-.5)*pitch,y=.28+3*.57+.07+(3-row)*.145,w=pitch-.012;
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.13,.70),blue);box.position.set(x,y,0);box.userData.location={level:3,column:col,row};group.add(box);
  if(!((col===13&&row===2)||(col>=24&&col<=27&&row===1))){const tag=new THREE.Mesh(new THREE.BoxGeometry(w*.75,.025,.012),label);tag.position.set(x,y-.018,.356);group.add(tag)}
 }


 // V4: hai hàng. Số cột mỗi nửa là tạm tính theo bộ ảnh.
 const v4ColumnsPerHalf=11, v4Label=mat('#eee2b4');
 const v4Pitch=3.82/v4ColumnsPerHalf;
 for(let col=1;col<=2*v4ColumnsPerHalf;col++)for(let row=1;row<=2;row++){
  const x=col<=v4ColumnsPerHalf?-3.91+(col-.5)*v4Pitch:.09+(col-v4ColumnsPerHalf-.5)*v4Pitch;
  const y=.28+4*.57+.07+(2-row)*.145;
  const width=v4Pitch-.012, depth=.70, wall=.014;
  const location={level:4,column:col,row};
  const parts=[
   [width,wall,depth,0,-.052,0,blue],
   [wall,.13,depth,-(width-wall)/2,0,0,blue],
   [wall,.13,depth,(width-wall)/2,0,0,blue],
   [width,.13,wall,0,0,-(depth-wall)/2,blue],
   [width,.057,wall,0,-.025,(depth-wall)/2,blue],
   [width*.78,.033,.006,0,-.025,depth/2+.003,v4Label],
  ];
  for(const [w,h,d,dx,dy,dz,material] of parts){
   const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
   part.position.set(x+dx,y+dy,dz);
   part.userData.location=location;
   group.add(part);
  }
 }
}
