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
  if(isOutsideBay)addBin(2,column,x,pitch,column!==6);
 }

 function addBin(level,column,x,pitch,hasLabel){
  const location={level,column,row:1};
  themKhayMo((material,w,h,d,px,py,pz)=>{
   const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
   part.position.set(px,py,pz);
   part.userData.location=location;
   group.add(part);
  },{x,base:.28+level*.57+.10,width:pitch-.025,front:.49,back:-.40,body,label:hasLabel?label:null});
 }
}

