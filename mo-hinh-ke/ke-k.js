// Hộp và khay của kệ K trong kho lạnh.
export function taoHopKeK({THREE,group,mat,drawerWhite,drawerLabel,binMat}){
  const batches=new Map(),unitBox=new THREE.BoxGeometry(1,1,1),handleGeo=new THREE.TorusGeometry(.035,.007,6,16,Math.PI),dummy=new THREE.Object3D();
  const colors=['#a9c7d0','#b8bcb6','#d4b2b4','#aed2b8','#e8d6a4','#a8b1d8'].map(c=>mat(c));
  function part(geometry,material,x,y,z,sx=1,sy=1,sz=1,rz=0){let byMaterial=batches.get(geometry);if(!byMaterial){byMaterial=new Map();batches.set(geometry,byMaterial)}let matrices=byMaterial.get(material);if(!matrices){matrices=[];byMaterial.set(material,matrices)}dummy.position.set(x,y,z);dummy.rotation.set(0,0,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();matrices.push(dummy.matrix.clone())}
  // K4: 10 cột phía cửa, 9 cột phía góc; đánh số từ cửa vào.
  const k4Gap=.14,k4Half=(7.24-k4Gap)/2,k4HitMat=new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false});
  const k4Palette=[3,0,4,3,4,4,3,4,2,0,2,3,3,1,0,2,2,1,0];
  const k3Palette=[3,3,3,0,0,2,3,2,4,4,0,4,2,0,3,0,2,0,4];
  const k2Palette=[[4,4,4,4],[2,2,2,2],[5,5,5,5],[4,4,4,4],[3,3,3,3],[2,2,2,2],[5,5,5,5],[4,4,4,2],[3,3,3,3],[2,5,4,2],[5,2,5,2],[2,2,4,4],[4,5,2,4],[3,3,3,3],[2,2,2,2],[4,4,4,4],[2,2,2,2],[3,3,3,3],[4,4,4,4]];
  for(let level=2;level<=4;level++)for(let column=0;column<19;column++){
    const nearDoor=column<10,n=nearDoor?10:9,index=nearDoor?column:column-10,pitchHalf=k4Half/n,widthHalf=pitchHalf-.018;
    const x=nearDoor?-3.62+(index+.5)*pitchHalf:k4Gap/2+(index+.5)*pitchHalf,color=colors[(level===3?k3Palette:k4Palette)[column]];
    const hitGeo=new THREE.BoxGeometry(widthHalf,.10,.70);
    for(let row=0;row<4;row++){
      const y=.28+(level-1)*.57+.115+row*.105,boxColor=level===2?colors[k2Palette[column][3-row]]:color;
      part(unitBox,row===3?boxColor:drawerWhite,x,y,0,widthHalf,.10,.70);
      part(unitBox,boxColor,x,y-.045,-.354,widthHalf,.012,.012);
      part(unitBox,drawerLabel,x,y+.030,-.357,widthHalf*.55,.020,.012);
      if(row<3)part(handleGeo,boxColor,x,y-.010,-.369,1,1,1,Math.PI);
      const hit=new THREE.Mesh(hitGeo,k4HitMat);hit.position.set(x,y,0);hit.userData.location={level:level-1,column:column+1,row:4-row};group.add(hit);
    }
  }
  // K1: bốn khay phía trong và sáu khay từ cột giữa ra cửa.
  const lowerBin=mat('#686fc0'),lowerLabel=mat('#e6b0a7'),lowerY=.28+.05,lowerWidth=(k4Half/4)-.025,lowerHitGeo=new THREE.BoxGeometry(lowerWidth,.36,.80);
  for(let column=0;column<10;column++){
    const x=column<4?3.62-(column+.5)*(k4Half/4):-k4Gap/2-(column-4+.5)*(k4Half/6),width=column<4?lowerWidth:k4Half/6-.025,front=-.46,back=.34,mid=(front+back)/2,depth=back-front;
    part(unitBox,lowerBin,x,lowerY+.02,mid,width,.04,depth);
    part(unitBox,lowerBin,x,lowerY+.18,back,width,.34,.035);
    for(const side of [-1,1])part(unitBox,lowerBin,x+side*(width/2-.018),lowerY+.18,mid,.035,.34,depth);
    part(unitBox,lowerBin,x,lowerY+.065,front,width,.13,.035);
    part(unitBox,lowerLabel,x,lowerY+.075,front-.022,width*.86,.06,.012);
    const hit=new THREE.Mesh(column<4?lowerHitGeo:new THREE.BoxGeometry(width,.36,.80),k4HitMat);hit.position.set(x,lowerY+.18,mid);hit.userData.location={level:0,column:column+1,row:1};group.add(hit);
  }
  const kBinHitGeo=new THREE.BoxGeometry((7.24-.14)/16-.025,.18,.80),kBinHitMat=new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false});
  const binColumns=16,binGap=.14,binPitch=(7.24-binGap)/binColumns,binWidth=binPitch-.025,front=-.48,back=.32,mid=(front+back)/2,depth=back-front,deckY=.28+4*.57;
  for(let row=0;row<2;row++)for(let column=0;column<binColumns;column++){
    const x=-3.62+(column+.5)*binPitch+(column>=8?binGap:0),base=deckY+.10+row*.225;
    part(unitBox,binMat,x,base,mid,binWidth,.035,depth);
    part(unitBox,binMat,x,base+.09,back,binWidth,.18,.035);
    for(const side of [-1,1])part(unitBox,binMat,x+side*(binWidth/2-.012),base+.09,mid,.025,.18,depth);
    part(unitBox,binMat,x,base+.035,front,binWidth,.055,.035);
    part(unitBox,drawerLabel,x,base+.052,front-.022,binWidth*.76,.023,.012);
    const hit=new THREE.Mesh(kBinHitGeo,kBinHitMat);hit.position.set(x,base+.09,mid);hit.userData.location={level:4,column:column+1,row:row===1?'trên':'dưới'};group.add(hit);
  }
  for(const [geometry,materials] of batches)for(const [material,matrices] of materials){const mesh=new THREE.InstancedMesh(geometry,material,matrices.length);matrices.forEach((matrix,index)=>mesh.setMatrixAt(index,matrix));mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();group.add(mesh)}
}
