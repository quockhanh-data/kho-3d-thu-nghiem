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
  const location={level:1,column,row:1};
  themKhayMo((material,w,h,d,px,py,pz)=>{
   const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
   part.position.set(px,py,pz);
   part.userData.location=location;
   group.add(part);
  },{x,base:.28+.57+.10,width:pitch-.025,front:.49,back:-.40,body,label:column===8?null:label});
 }
}

