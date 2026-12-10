// L1: năm hộp trước cột giữa, năm hộp phía sau; hộp 9 chưa có nhãn.
export function taoHopKeL({THREE,group,mat}){
 const blue=mat('#536ac2'),label=mat('#e5bf62'),hit= new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.62/5,w=pitch-.025,front=-.49,back=.40,depth=back-front,mid=(front+back)/2,base=.28+.57+.06;
 for(let col=1;col<=10;col++){
  const x=col<=5?3.71-(col-.5)*pitch:-.09-(col-5-.5)*pitch;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,base,mid,w,.035,depth);part(blue,x,base+.14,back,w,.28,.03);
  for(const side of [-1,1])part(blue,x+side*(w/2-.014),base+.14,mid,.028,.28,depth);
  part(blue,x,base+.06,front,w,.12,.03);
  if(col!==9)part(label,x,base+.07,front-.02,w*.72,.035,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.28,depth),hit);box.position.set(x,base+.14,mid);box.userData.location={level:1,column:col,row:1};group.add(box);
 }
 // L2 có hai hàng, năm cột mỗi bên trụ giữa.
 for(let col=1;col<=10;col++)for(let row=1;row<=2;row++){
  const x=col<=5?3.71-(col-.5)*pitch:-.09-(col-5-.5)*pitch,y=.28+2*.57+.04+(2-row)*.23;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,mid,w,.025,depth);part(blue,x,y+.10,back,w,.20,.025);for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.10,mid,.024,.20,depth);part(blue,x,y+.035,front,w,.07,.025);
  if(!(col===8&&row===1))part(label,x,y+.05,front-.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.20,depth),hit);box.position.set(x,y+.10,mid);box.userData.location={level:2,column:col,row};group.add(box);
 }
 // L3: sáu cột trước trụ giữa (cột cuối nhỏ), năm cột phía sau.
 for(let col=1;col<=11;col++)for(let row=1;row<=2;row++){
  const l3Pitch=3.62/5.65,w=(col===6?l3Pitch*.65:col<=5?l3Pitch:pitch)-.025;
  const x=col<=5?3.71-(col-.5)*l3Pitch:col===6?3.71-(5+.325)*l3Pitch:-.09-(col-6-.5)*pitch,y=.28+3*.57+.04+(2-row)*.23;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,mid,w,.025,depth);part(blue,x,y+.10,back,w,.20,.025);for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.10,mid,.024,.20,depth);part(blue,x,y+.035,front,w,.07,.025);
  if(!([1,2,3,5,7].includes(col)&&row===1))part(label,x,y+.05,front-.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.20,depth),hit);box.position.set(x,y+.10,mid);box.userData.location={level:3,column:col,row};group.add(box);
 }
 // L4: năm hộp mỗi bên trụ giữa.
 for(let col=1;col<=10;col++){
  const x=col<=5?3.71-(col-.5)*pitch:-.09-(col-5-.5)*pitch,y=.28+4*.57+.04;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,mid,w,.025,depth);part(blue,x,y+.10,back,w,.20,.025);for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.10,mid,.024,.20,depth);part(blue,x,y+.035,front,w,.07,.025);part(label,x,y+.05,front-.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.20,depth),hit);box.position.set(x,y+.10,mid);box.userData.location={level:4,column:col,row:1};group.add(box);
 }
}
