// Tầng I3: hai hàng khay xanh, đánh số từ đầu kệ vào trong.
export function taoKhayKeI({THREE,group,mat}) {
  const blue=mat('#536ac2'),label=mat('#e5bf62'),hitMat=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false});
  const pitch=(4.1-.18)/11,width=pitch-.012,front=.47,back=-.32,depth=front-back,mid=(front+back)/2,baseY=.28+2*.57+.075;
  const geometry=new THREE.BoxGeometry(1,1,1),batches=new Map(),dummy=new THREE.Object3D();
  function part(material,x,y,z,w,h,d){let list=batches.get(material);if(!list){list=[];batches.set(material,list)}dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.updateMatrix();list.push(dummy.matrix.clone())}
  for(let col=0;col<22;col++)for(let row=1;row<=2;row++){
    const x=col<11?4.1-.09-(col+.5)*pitch:-.09-(col-11+.5)*pitch,y=baseY+(row-1)*.22;
    part(blue,x,y,mid,width,.03,depth);part(blue,x,y+.09,back,width,.18,.025);
    for(const side of [-1,1])part(blue,x+side*(width/2-.012),y+.09,mid,.024,.18,depth);
    part(blue,x,y+.035,front,width,.07,.025);part(label,x,y+.045,front+.016,width*.78,.026,.008);
    const hit=new THREE.Mesh(new THREE.BoxGeometry(width,.18,depth),hitMat);hit.position.set(x,y+.09,mid);hit.userData.location={level:3,column:col+1,row};group.add(hit);
  }
  for(const [material,matrices] of batches){const mesh=new THREE.InstancedMesh(geometry,material,matrices.length);matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();group.add(mesh)}
}
