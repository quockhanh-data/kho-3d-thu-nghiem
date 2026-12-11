// FP2: 11 cột đầu tiên, mỗi cột hai hộp từ trên xuống.
export function taoHopFP2({THREE,group,mat}){
 const blue=mat('#536ac2'),pink=mat('#e4a5b2'),green=mat('#b7d99d');
 const hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/11,w=pitch-.012,front=-.68,back=-.08,depth=back-front,base=.15+2*.57+.08;
 for(let col=1;col<=11;col++)for(let row=1;row<=2;row++){
  const x=3.91-(col-.5)*pitch,y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,w,.03,depth);part(blue,x,y+.09,back,w,.18,.025);
  for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.09,(front+back)/2,.024,.18,depth);
  part(blue,x,y+.035,front,w,.07,.025);part(row===1?green:pink,x,y+.05,front-.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:2,column:col,row,face:'P'};group.add(box);
 }
}
