import {themKhayMo} from '../ke-hang.js?v=v4-khay-a';

export function taoHopKeM({THREE,group,mat}){
 const body=mat('#315bcb'), label=mat('#e6cc75');
 const pitch=(group.userData.len/2-.18)/5;
 for(let col=1;col<=10;col++)for(let row=(col<=5?1:2);row<=2;row++){
  const x=col<=5?group.userData.len/2-.09-(col-.5)*pitch:-.09-(col-5-.5)*pitch;
  const base=.28+.57+.10+(2-row)*.225;
  const location={level:1,column:col,row};
  themKhayMo((material,w,h,d,px,py,pz)=>{
   const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
   part.position.set(px,py,pz);
   part.userData.location=location;
   group.add(part);
  },{x,base,width:pitch-.025,front:-.49,back:.40,body,label:col>5||(row===1&&(col===2||col===4))?null:label});
 }
}
