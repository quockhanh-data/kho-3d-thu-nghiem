// E3: 22 cột từ cửa vào; hộp cuối một hàng và chưa có mã.
export function taoHopE3({THREE,group,mat}){
 const blue=mat('#536ac2'),green=mat('#b7d99d'),yellow=mat('#e5d18c');
 const hitMat=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.92/11,width=pitch-.012,front=-.47,back=.32,depth=back-front,mid=(front+back)/2,base=.28+3*.57+.075;
 for(let col=1;col<=22;col++)for(let row=1;row<=2;row++){
  if(col===22 && row===1)continue;
  const x=col<=11?4.01-(col-.5)*pitch:-.09-(col-11-.5)*pitch,y=base+(2-row)*.22;
  function part(m,x,y,z,w,h,d){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);group.add(o)}
  part(blue,x,y,mid,width,.03,depth);part(blue,x,y+.09,back,width,.18,.025);
  for(const side of [-1,1])part(blue,x+side*(width/2-.012),y+.09,mid,.024,.18,depth);
  part(blue,x,y+.035,front,width,.07,.025);part(row===1&&col<=5?green:yellow,x,y+.045,front-.016,width*.78,.026,.008);
  const box=new THREE.Mesh(new THREE.BoxGeometry(width,.18,depth),hitMat);box.position.set(x,y+.09,mid);box.userData.location={level:3,column:col,row};group.add(box);
 }
}

// E4: bảy cột ở nửa đầu và tám cột ở nửa sau, tính từ cửa vào.
export function taoHopE4({THREE,group,mat}){
 const blue=mat('#536ac2'),green=mat('#b7d99d'),yellow=mat('#e5d18c');
 const hitMat=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
 const pitch=3.92/7,width=pitch-.012,front=-.47,back=.32,depth=back-front,mid=(front+back)/2,base=.28+4*.57+.075;
 for(let col=1;col<=15;col++)for(let row=1;row<=2;row++){
  const step=col<=7?pitch:3.92/8, boxWidth=step-.012;
  const x=col<=7?4.01-(col-.5)*pitch:-.09-(col-7-.5)*step,y=base+(2-row)*.22;
  const width=boxWidth;
  function part(m,x,y,z,w,h,d){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);group.add(o)}
  part(blue,x,y,mid,width,.03,depth);part(blue,x,y+.09,back,width,.18,.025);
  for(const side of [-1,1])part(blue,x+side*(width/2-.012),y+.09,mid,.024,.18,depth);
  part(blue,x,y+.035,front,width,.07,.025);part((row===2&&[7,8,11,12,15].includes(col))||(row===1&&[8,11].includes(col))?yellow:green,x,y+.045,front-.016,width*.78,.026,.008);
  const box=new THREE.Mesh(new THREE.BoxGeometry(width,.18,depth),hitMat);box.position.set(x,y+.09,mid);box.userData.location={level:4,column:col,row};group.add(box);
 }
}
