// GP1: các hộp lớn ở mặt trước, hai hàng tính từ trên xuống.
export function taoHopGP1({THREE,group,mat}){
 const blue=mat('#536ac2'),label=mat('#e5bf62'),hitMat=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/8,w=pitch-.012,front=-.68,back=-.08,depth=back-front,base=.15+.57+.08;
 for(let col=1;col<=16;col++)for(let row=1;row<=2;row++){
  const x=col<=8?3.91-(col-.5)*pitch:-.09-(col-8-.5)*pitch,y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,w,.03,depth);part(blue,x,y+.09,back,w,.18,.025);for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.09,(front+back)/2,.024,.18,depth);part(blue,x,y+.035,front,w,.07,.025);
  if(row===1||(row===2&&col>=8))part(label,x,y+.05,front-.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.18,depth),hitMat);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:1,column:col,row,face:'P'};group.add(box);
 }
}

// GP2: 16 cột, mỗi cột hai hộp theo ảnh trên xuống.
export function taoHopGP2({THREE,group,mat}){
 const blue=mat('#536ac2'),pink=mat('#e4a5b2'),orange=mat('#e5bf88'),hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/8,w=pitch-.012,front=-.68,back=-.08,depth=back-front,base=.15+2*.57+.08;
 for(let col=1;col<=16;col++)for(let row=1;row<=2;row++){
  const x=col<=8?3.91-(col-.5)*pitch:-.09-(col-8-.5)*pitch,y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,w,.03,depth);part(blue,x,y+.09,back,w,.18,.025);for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.09,(front+back)/2,.024,.18,depth);part(blue,x,y+.035,front,w,.07,.025);
  part(col===5&&row===2?orange:pink,x,y+.05,front-.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:2,column:col,row,face:'P'};group.add(box);
 }
}

// GP3: 16 cột ở mặt trước.
export function taoHopGP3({THREE,group,mat}){
 const blue=mat('#536ac2'),pink=mat('#e4a5b2'),orange=mat('#e5bf88'),yellow=mat('#e5d18c'),hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/8,w=pitch-.012,front=-.68,back=-.08,depth=back-front,base=.15+3*.57+.08;
 for(let col=1;col<=16;col++)for(let row=1;row<=2;row++){
  const x=col<=8?3.91-(col-.5)*pitch:-.09-(col-8-.5)*pitch,y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,w,.03,depth);part(blue,x,y+.09,back,w,.18,.025);for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.09,(front+back)/2,.024,.18,depth);part(blue,x,y+.035,front,w,.07,.025);
  if(!(col===15&&row===2)&&!(col===16&&row===1))part(col===15&&row===1?yellow:pink,x,y+.05,front-.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:3,column:col,row,face:'P'};group.add(box);
 }
}

// GT1: hai hàng khay từ đầu kệ hướng vào tường.
export function taoHopGT1({THREE,group,mat}){
 const blue=mat('#536ac2'),pink=mat('#e4a5b2'),yellow=mat('#e5d18c'),hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/8,w=pitch-.012,front=.68,back=.08,depth=front-back,base=.15+.57+.08;
 const yellows=new Set(['1-2','2-2','4-2','6-1','6-2','7-2']);
 for(let col=1;col<=14;col++)for(let row=1;row<=2;row++){
  const x=col<=8?3.91-(col-.5)*pitch:-.09-(col-8-.5)*pitch,y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,w,.03,depth);part(blue,x,y+.09,back,w,.18,.025);for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.09,(front+back)/2,.024,.18,depth);part(blue,x,y+.035,front,w,.07,.025);
  part(yellows.has(col+'-'+row)?yellow:pink,x,y+.05,front+.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:1,column:col,row,face:'T'};group.add(box);
 }
}

// GT2: hai hàng, đánh số từ đầu kệ tới cây giữa.
export function taoHopGT2({THREE,group,mat}){
 const blue=mat('#536ac2'),pink=mat('#e4a5b2'),yellow=mat('#e5d18c'),hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/8,w=pitch-.012,front=.68,back=.08,depth=front-back,base=.15+2*.57+.08;
 const yellows=new Set(['1-2','3-1','4-2']);
 for(let col=1;col<=16;col++)for(let row=1;row<=2;row++){
  const x=col<=8?3.91-(col-.5)*pitch:-.09-(col-8-.5)*pitch,y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,w,.03,depth);part(blue,x,y+.09,back,w,.18,.025);for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.09,(front+back)/2,.024,.18,depth);part(blue,x,y+.035,front,w,.07,.025);
  part(yellows.has(col+'-'+row)?yellow:pink,x,y+.05,front+.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:2,column:col,row,face:'T'};group.add(box);
 }
}

// GT3: hộp đầu phía dưới chưa có nhãn.
export function taoHopGT3({THREE,group,mat}){
 const blue=mat('#536ac2'),pink=mat('#e4a5b2'),yellow=mat('#e5d18c'),hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/8,w=pitch-.012,front=.68,back=.08,depth=front-back,base=.15+3*.57+.08;
 const yellows=new Set(['5-2']);
 for(let col=1;col<=16;col++)for(let row=1;row<=2;row++){
  const x=col<=8?3.91-(col-.5)*pitch:-.09-(col-8-.5)*pitch,y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,w,.03,depth);part(blue,x,y+.09,back,w,.18,.025);for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.09,(front+back)/2,.024,.18,depth);part(blue,x,y+.035,front,w,.07,.025);
  if(!(col===1&&row===2))part(yellows.has(col+'-'+row)?yellow:pink,x,y+.05,front+.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:3,column:col,row,face:'T'};group.add(box);
 }
}
