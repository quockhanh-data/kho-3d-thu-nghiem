import {themKhayMo} from '../ke-hang.js?v=v4-khay-a';

export function taoHopKeDD({THREE,group,mat}){
 const body=mat('#315bcb'), label=mat('#e6cc75');
 const columns=11;
 const pitch=(group.userData.len-.24)/columns;
 for(let column=1;column<=columns;column++){
  const x=(6-column)*pitch;
  const location={level:1,column,row:1};
  themKhayMo((material,w,h,d,px,py,pz)=>{
   const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
   part.position.set(px,py,pz);
   part.userData.location=location;
   group.add(part);
  },{x,base:.28+.57+.10,width:pitch-.025,front:.49,back:-.40,body,label:column===8?null:label});
 }
}

