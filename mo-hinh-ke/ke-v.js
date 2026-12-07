// V2: cột 1 ở ngoài cùng bên phải; cột 10 nằm sát bên trái trụ giữa.
export function taoHopKeV({THREE,group,mat}){
 const body=mat('#edece4'),label=mat('#e4c568'),colors=['#b8bcb6','#a9c7d0','#d4b2b4','#a6c7bd','#a6c7bd','#d4b2b4','#a9c7d0','#b8bcb6','#d4b2b4','#a6c7bd','#b8bcb6','#a9c7d0','#b8bcb6','#d4b2b4','#a9c7d0','#a6c7bd','#a9c7d0','#d4b2b4','#b8bcb6'].map(c=>mat(c));
 for(let col=1;col<=19;col++)for(let row=1;row<=4;row++){
  const pitch=col<=9?3.82/9:3.82/10,x=col<=9?3.91-(col-.5)*pitch:-.09-(col-9-.5)*pitch,y=.28+.57+.11+(4-row)*.105,w=pitch-.015;
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.10,.70),row===1?colors[col-1]:body);box.position.set(x,y,0);box.userData.location={level:2,column:col,row};group.add(box);
  if(!((col===17||col===18)&&row===2)){const tag=new THREE.Mesh(new THREE.BoxGeometry(w*.68,.022,.012),label);tag.position.set(x,y+.025,.356);group.add(tag);}
 }
 // V1: mười chồng bên phải trụ giữa, tiếp theo chín chồng bên trái.
 const v1Colors=['#d4b2b4','#e5d3a4','#b8bcb6','#d4b2b4','#b8bcb6','#d4b2b4','#b8bcb6','#d4b2b4','#a6c7bd','#b8bcb6','#d4b2b4','#b8bcb6','#e5d3a4','#e5d3a4','#e5d3a4','#e5d3a4','#a6c7bd','#e5d3a4','#a6c7bd'].map(c=>mat(c));
 for(let col=1;col<=19;col++)for(let row=1;row<=4;row++){
  const pitch=col<=10?3.82/10:3.82/9,x=col<=10?3.91-(col-.5)*pitch:-.09-(col-10-.5)*pitch,y=.28+.11+(4-row)*.105,w=pitch-.015;
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.10,.70),row===1?v1Colors[col-1]:body);box.position.set(x,y,0);box.userData.location={level:1,column:col,row};group.add(box);
  if(col<19||row===1){const tag=new THREE.Mesh(new THREE.BoxGeometry(w*.68,.022,.012),label);tag.position.set(x,y+.025,.356);group.add(tag);}
 }
}
