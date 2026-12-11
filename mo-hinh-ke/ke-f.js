// FP2: hai phần của kệ, mỗi cột hai hộp từ trên xuống.
export function taoHopFP2({THREE,group,mat}){
 const blue=mat('#536ac2'),pink=mat('#e4a5b2'),green=mat('#b7d99d'),yellow=mat('#e5d18c');
 const hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/11,w=pitch-.012,front=-.68,back=-.08,depth=back-front,base=.15+2*.57+.08;
 for(let col=1;col<=22;col++)for(let row=1;row<=2;row++){
  const binWidth=w;
  const x=col<=11?3.91-(col-.5)*pitch:-.09-(col-11-.5)*pitch,y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,binWidth,.03,depth);part(blue,x,y+.09,back,binWidth,.18,.025);
  for(const side of [-1,1])part(blue,x+side*(binWidth/2-.012),y+.09,(front+back)/2,.024,.18,depth);
  part(blue,x,y+.035,front,binWidth,.07,.025);part(row===1?(col>=20?yellow:green):(col===22?yellow:pink),x,y+.05,front-.017,binWidth*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(binWidth,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:2,column:col,row,face:'P'};group.add(box);
 }
}

// FP3: hai phần, theo thứ tự ảnh từ đầu kệ.
export function taoHopFP3({THREE,group,mat}){
 const blue=mat('#536ac2'),pink=mat('#e4a5b2'),green=mat('#b7d99d'),yellow=mat('#e5d18c');
 const hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/12,w=pitch-.012,front=-.68,back=-.08,depth=back-front,base=.15+3*.57+.08;
 const unlabeled=new Set(['5-1','6-2','8-1']);
 for(let col=1;col<=23;col++)for(let row=1;row<=2;row++){
  const binWidth=col<=12?w:3.72/11-.012;
  const x=col<=12?3.91-(col-.5)*pitch:-.09-(col-12-.5)*(3.72/11),y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,binWidth,.03,depth);part(blue,x,y+.09,back,binWidth,.18,.025);
  for(const side of [-1,1])part(blue,x+side*(binWidth/2-.012),y+.09,(front+back)/2,.024,.18,depth);
  part(blue,x,y+.035,front,binWidth,.07,.025);part(unlabeled.has(col+'-'+row)?pink:((row===1&&col===13)||(row===2&&[10,11,13,15,20,22].includes(col))?yellow:green),x,y+.05,front-.017,binWidth*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(binWidth,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:3,column:col,row,face:'P'};group.add(box);
 }
}

// FT1: từ đầu ngoài vào tường.
export function taoHopFT1({THREE,group,mat}){
 const blue=mat('#536ac2'),green=mat('#b7d99d'),yellow=mat('#e5d18c');
 const hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/11,w=pitch-.012,front=.68,back=.08,depth=front-back,base=.15+.57+.08;
 for(let col=1;col<=19;col++)for(let row=1;row<=2;row++){
  const binWidth=col<=11?w:3.72/8-.012;
  const x=col<=11?3.91-(col-.5)*pitch:-.09-(col-11-.5)*(3.72/8),y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,binWidth,.03,depth);part(blue,x,y+.09,back,binWidth,.18,.025);
  for(const side of [-1,1])part(blue,x+side*(binWidth/2-.012),y+.09,(front+back)/2,.024,.18,depth);
  part(blue,x,y+.035,front,binWidth,.07,.025);part((row===1&&((col>=3&&col<=9)||col===16))||(row===2&&[6,14,15,16].includes(col))?yellow:green,x,y+.05,front+.017,binWidth*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(binWidth,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:1,column:col,row,face:'T'};group.add(box);
 }
}

// FT2: phần ngoài, theo thứ tự từ đầu ngoài vào tường.
export function taoHopFT2({THREE,group,mat}){
 const blue=mat('#536ac2'),green=mat('#b7d99d'),yellow=mat('#e5d18c');
 const hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/11,w=pitch-.012,front=.68,back=.08,depth=front-back,base=.15+2*.57+.08;
 for(let col=1;col<=22;col++)for(let row=1;row<=2;row++){
  const x=col<=11?3.91-(col-.5)*pitch:-.09-(col-11-.5)*pitch,y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,w,.03,depth);part(blue,x,y+.09,back,w,.18,.025);
  for(const side of [-1,1])part(blue,x+side*(w/2-.012),y+.09,(front+back)/2,.024,.18,depth);
  part(blue,x,y+.035,front,w,.07,.025);part(row===1||[8,9,22].includes(col)?yellow:green,x,y+.05,front+.017,w*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(w,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:2,column:col,row,face:'T'};group.add(box);
 }
}

// FT3: từ đầu ngoài đến giữa kệ.
export function taoHopFT3({THREE,group,mat}){
 const blue=mat('#536ac2'),green=mat('#b7d99d'),yellow=mat('#e5d18c');
 const hit=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.72/11,w=pitch-.012,front=.68,back=.08,depth=front-back,base=.15+3*.57+.08;
 for(let col=1;col<=23;col++)for(let row=1;row<=2;row++){
  const binWidth=col<=11?w:3.72/12-.012;
  const x=col<=11?3.91-(col-.5)*pitch:-.09-(col-11-.5)*(3.72/12),y=base+(2-row)*.225;
  function part(m,px,py,pz,sx,sy,sz){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);group.add(o)}
  part(blue,x,y,(front+back)/2,binWidth,.03,depth);part(blue,x,y+.09,back,binWidth,.18,.025);
  for(const side of [-1,1])part(blue,x+side*(binWidth/2-.012),y+.09,(front+back)/2,.024,.18,depth);
  part(blue,x,y+.035,front,binWidth,.07,.025);part(yellow,x,y+.05,front+.017,binWidth*.75,.025,.01);
  const box=new THREE.Mesh(new THREE.BoxGeometry(binWidth,.18,depth),hit);box.position.set(x,y+.09,(front+back)/2);box.userData.location={level:3,column:col,row,face:'T'};group.add(box);
 }
}
