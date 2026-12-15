import {themKhayMo} from '../ke-hang.js?v=v4-khay-a';

export function taoHopKeDD({THREE,group,mat}){
 const body=mat('#315bcb'), label=mat('#e6cc75');
 const columns=11;
 const outsideColumns=6;
 const endInset=.12,centerInset=.09;
 const bayWidth=group.userData.len/2-endInset-centerInset;
 for(let column=1;column<=columns;column++){
  const isOutsideBay=column<=outsideColumns;
  const pitch=bayWidth/(isOutsideBay?outsideColumns:columns-outsideColumns);
  const x=isOutsideBay
   ? group.userData.len/2-endInset-(column-.5)*pitch
   : -centerInset-(column-outsideColumns-.5)*pitch;
  addBin(1,column,x,pitch,column!==8);
  if(isOutsideBay){
   addBin(2,column,x,pitch,column!==6);
   addBin(3,column,x,pitch,true);
  }
 }

 const insidePitch=bayWidth/6;
 for(let column=7;column<=11;column++){
  const x=-centerInset-(column-6.5)*insidePitch;
  addBin(2,column,x,insidePitch,column<=8);
  if(column<11)addBin(3,column,x,insidePitch,true);
 }
 const rollX=-centerInset-5.5*insidePitch;
 const fabric=mat('#947058'),liner=mat('#d0ae87');
 addShelfMarker(2,12,rollX,insidePitch);
 addRoll(2,12,rollX+insidePitch*.23,.13,.29);
 addRoll(2,12,rollX-insidePitch*.23,.095,.17);

 const dd3FabricX=-centerInset-5*insidePitch;
 addShelfMarker(3,11,dd3FabricX,2*insidePitch);
 addRoll(3,11,dd3FabricX+.19,.16,.33);
 addRoll(3,11,dd3FabricX-.19,.14,.25);

 const dd4OutsideColumns=11,dd4InsideColumns=12;
 for(let column=1;column<=dd4OutsideColumns+dd4InsideColumns;column++){
  const isOutsideBay=column<=dd4OutsideColumns;
  const dd4Pitch=bayWidth/(isOutsideBay?dd4OutsideColumns:dd4InsideColumns);
  const x=isOutsideBay
   ? group.userData.len/2-endInset-(column-.5)*dd4Pitch
   : -centerInset-(column-dd4OutsideColumns-.5)*dd4Pitch;
  addBin(4,column,x,dd4Pitch,true,1,.225);
  addBin(4,column,x,dd4Pitch,true,2);
 }

 // Tầng 5 là một mặt kệ liền; các thanh được đặt cùng nhau như vật tư để tạm.
 const guides=[['09TBP-BE0340',-.18],['09TBP-BE0436',.02],['',.21]];
 for(const [code,z] of guides){
  const rail=new THREE.Mesh(new THREE.BoxGeometry(6.8,.055,.12),mat('#b8c5b8'));
  rail.position.set(0,3.22,z);if(code)rail.userData.itemCode=code;group.add(rail);
  for(const side of [-1,1]){
   const edge=new THREE.Mesh(new THREE.BoxGeometry(6.8,.035,.022),mat('#e4ede3'));
   edge.position.set(0,3.265,z+side*.049);group.add(edge);
  }
 }
 for(const x of [1.45,-1.45]){
  const mark=new THREE.Mesh(new THREE.BoxGeometry(.38,.024,.012),new THREE.MeshBasicMaterial({color:0xffd54a}));
  mark.position.set(x,3.16,.535);group.add(mark);
 }

 function addShelfMarker(level,column,x,width){
  // Điểm gắn mã nằm ngay trên mép kệ, không tạo khay chứa.
  const anchor=new THREE.Mesh(new THREE.BoxGeometry(width-.025,.035,.025),mat('#172d48'));
  anchor.position.set(x,.28+level*.57+.07,.51);
  anchor.userData.location={level,column,row:1};group.add(anchor);
 }

 function addRoll(level,column,x,radius,height){
  const location={level,column,row:1};
  const roll=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,height,32),fabric);
  roll.position.set(x,.28+level*.57+.12+height/2,.22);
  roll.userData.location=location;
  group.add(roll);

  const rim=new THREE.Mesh(new THREE.RingGeometry(radius*.44,radius,32),liner);
  rim.rotation.x=-Math.PI/2;
  rim.position.set(x,roll.position.y+height/2+.001,.22);
  rim.userData.location=location;
  group.add(rim);

  const core=new THREE.Mesh(new THREE.CircleGeometry(radius*.44,32),fabric);
  core.rotation.x=-Math.PI/2;
  core.position.set(x,rim.position.y-.002,.22);
  core.userData.location=location;
  group.add(core);
 }

 function addBin(level,column,x,pitch,hasLabel,row=1,heightOffset=0){
  const location={level,column,row};
  themKhayMo((material,w,h,d,px,py,pz)=>{
   const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
   part.position.set(px,py,pz);
   part.userData.location=location;
   group.add(part);
  },{x,base:.28+level*.57+.10+heightOffset,width:pitch-.025,front:.49,back:-.40,body,label:hasLabel?label:null});
 }
}

