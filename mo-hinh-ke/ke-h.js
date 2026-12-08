// HP4: một hàng bảy hộp như ảnh, có khoảng trống trên mặt kệ.
export function taoHopHP4({THREE,group,mat}){
 const blue=mat('#536ac2'),card=mat('#e8d8a7'),red=mat('#d74b4b');
 const labels=[null,'#b6cc87','#db9b66','#db9b66','#e2b0a7','#db9b66',null];
 const pitch=.43,w=.41,front=-.68,back=-.08,mid=(front+back)/2,depth=back-front,y=.15+4*.57+.06;
 function part(m,x,py,z,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,py,z);group.add(o)}
 for(let i=0;i<7;i++){
  const x=3.70-i*pitch;
  part(blue,x,y,mid,w,.035,depth);part(blue,x,y+.13,back,w,.26,.025);
  for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.13,mid,.024,.26,depth);
  part(blue,x,y+.04,front,w,.08,.025);part(red,x,y+.085,front-.017,w*.85,.06,.01);part(card,x,y+.085,front-.024,w*.65,.037,.01);
  if(labels[i])part(mat(labels[i]),x,y+.085,front-.031,w*.58,.03,.008);
 }
}
