import {themKhayMo} from '../ke-hang.js?v=v4-khay-a';

export function taoHopKeM({THREE,group,mat}){
 const body=mat('#315bcb'), label=mat('#e6cc75');
 const pitch=(group.userData.len/2-.18)/5;
 for(let col=1;col<=10;col++)for(let row=(col<=5?1:2);row<=2;row++){
  const x=col<=5?group.userData.len/2-.09-(col-.5)*pitch:-.09-(col-5-.5)*pitch;
  const base=.28+.57+.10+(2-row)*.225;
  addBin(1,col,row,x,base,pitch-.025,col<=5&&!(row===1&&(col===2||col===4)));
 }
 const smallPitch=pitch*.6;
 const m2Pitch=(pitch*5-smallPitch)/5;
 for(let col=1;col<=6;col++){
  const width=col===6?smallPitch:m2Pitch;
  const x=group.userData.len/2-.09-(col-1)*m2Pitch-width/2;
  for(let row=1;row<=2;row++){
   const base=.28+2*.57+.10+(2-row)*.225;
   addBin(2,col,row,x,base,width-.025,true);
  }
 }

 for(let col=7;col<=11;col++){
  const x=-.09-(col-7+.5)*pitch;
  for(let row=1;row<=2;row++){
   const base=.28+2*.57+.10+(2-row)*.225;
   const hasLabel=col<11&&(row===2||col===7||col===10);
   addBin(2,col,row,x,base,pitch-.025,hasLabel);
  }
 }

 for(let col=1;col<=6;col++){
  const width=col===1?smallPitch:m2Pitch;
  const left=col===1?0:smallPitch+(col-2)*m2Pitch;
  const x=group.userData.len/2-.09-left-width/2;
  for(let row=col===1?2:1;row<=2;row++){
   const base=.28+3*.57+.10+(2-row)*.225;
   addBin(3,col,row,x,base,width-.025,true);
  }
 }

 for(let col=7;col<=11;col++){
  const x=-.09-(col-7+.5)*pitch;
  const base=.28+3*.57+.10;
  addBin(3,col,2,x,base,pitch-.025,col===8||col===9);
 }

 for(let col=1;col<=4;col++){
  const x=group.userData.len/2-.09-(col-.5)*pitch;
  const base=.28+4*.57+.10;
  addBin(4,col,2,x,base,pitch-.025,col<=3);
 }

 function addBin(level,column,row,x,base,width,hasLabel){
  const location={level,column,row};
  themKhayMo((material,w,h,d,px,py,pz)=>{
   const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
   part.position.set(px,py,pz);
   part.userData.location=location;
   group.add(part);
  },{x,base,width,front:-.49,back:.40,body,label:hasLabel?label:null});
 }
}
