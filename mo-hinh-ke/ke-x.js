// Mười cột ngăn kéo tầng X4, đánh số từ phải sang trái.
export function taoHopKeX({THREE,group,mat}){
  const colors=[mat('#bbc4c8'),mat('#bbc4c8'),mat('#bbc4c8'),mat('#e2a06c'),mat('#e2a06c'),mat('#e2a06c'),mat('#bbc4c8'),mat('#bbc4c8'),mat('#e2a06c'),mat('#4a6b78')],body=mat('#c6cac6'),label=mat('#e6cb67');
  const hitMat=new THREE.MeshStandardMaterial({transparent:true,opacity:0,depthWrite:false}),geo=new THREE.BoxGeometry(1,1,1),batches=new Map(),dummy=new THREE.Object3D();
  function part(material,x,y,z,w,h,d){let a=batches.get(material);if(!a){a=[];batches.set(material,a)}dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.updateMatrix();a.push(dummy.matrix.clone())}
  const pitch=(1.6-.13)/5,width=pitch-.012,base=.18+5*.42+.08;
  for(let col=0;col<10;col++)for(let row=1;row<=3;row++){
    const x=col<5?1.6-.07-(col+.5)*pitch:-.06-(col-5+.5)*pitch,y=base+(3-row)*.108;
    part(body,x,y,0,width,.102,.72);part(colors[col],x,y-.046,.367,width,.012,.02);part(colors[col],x,y+.042,.367,width,.012,.02);part(label,x,y+.017,.381,width*.68,.022,.009);
    const hit=new THREE.Mesh(new THREE.BoxGeometry(width,.102,.74),hitMat);hit.position.set(x,y,0);hit.userData.location={level:4,column:col+1,row};group.add(hit);
  }
  // X3: năm cột bên trái cây giữa, bốn cột bên phải; đánh số trái sang phải.
  const x3colors=[colors[0],colors[3],colors[0],colors[3],colors[0],colors[3],colors[0],colors[3],colors[3]];
  for(let col=0;col<9;col++)for(let row=1;row<=3;row++){
    const x=col<5?-1.53+(col+.5)*pitch:.06+(col-5+.5)*pitch,y=.18+4*.42+.08+(3-row)*.108;
    part(body,x,y,0,width,.102,.72);part(x3colors[col],x,y-.046,.367,width,.012,.02);part(x3colors[col],x,y+.042,.367,width,.012,.02);part(label,x,y+.017,.381,width*.68,.022,.009);
    const hit=new THREE.Mesh(new THREE.BoxGeometry(width,.102,.74),hitMat);hit.position.set(x,y,0);hit.userData.location={level:3,column:col+1,row};group.add(hit);
  }
  // X2: các cột đã chụp, đánh số từ phải qua trái.
  const x2colors=[colors[3],colors[0],colors[0],colors[0],colors[3],colors[0],colors[3],colors[3],colors[3]];
  for(let col=0;col<9;col++)for(let row=1;row<=3;row++){
    const x=col<5?1.6-.07-(col+.5)*pitch:-.06-(col-5+.5)*pitch,y=.18+3*.42+.08+(3-row)*.108;
    part(body,x,y,0,width,.102,.72);part(x2colors[col],x,y-.046,.367,width,.012,.02);part(x2colors[col],x,y+.042,.367,width,.012,.02);part(label,x,y+.017,.381,width*.68,.022,.009);
    const hit=new THREE.Mesh(new THREE.BoxGeometry(width,.102,.74),hitMat);hit.position.set(x,y,0);hit.userData.location={level:2,column:col+1,row};group.add(hit);
  }
  // Tầng chưa có nhãn giữa X1 và X2: mười cột, đánh số từ phải sang trái.
  const x1colors=[colors[0],colors[0],colors[3],colors[0],colors[0],colors[3],colors[9],colors[3],colors[0],colors[3]];
  for(let col=0;col<10;col++)for(let row=1;row<=3;row++){
    const x=col<5?1.6-.07-(col+.5)*pitch:-.06-(col-5+.5)*pitch,y=.18+2*.42+.08+(3-row)*.108;
    part(body,x,y,0,width,.102,.72);part(x1colors[col],x,y-.046,.367,width,.012,.02);part(x1colors[col],x,y+.042,.367,width,.012,.02);part(label,x,y+.017,.381,width*.68,.022,.009);
    const hit=new THREE.Mesh(new THREE.BoxGeometry(width,.102,.74),hitMat);hit.position.set(x,y,0);hit.userData.location={level:1.5,column:col+1,row};group.add(hit);
  }
  // X1: các hộp đã chụp, đánh số cột từ phải sang trái.
  const x1slots=[[1,3],[2,1],[2,2],[2,3],[3,1],[3,2],[3,3],[4,1],[4,2],[4,3],[5,1],[5,2],[5,3],[6,1],[6,2],[6,3]];
  for(const [column,row] of x1slots){
    const col=column-1,x=col<5?1.6-.07-(col+.5)*pitch:-.06-(col-5+.5)*pitch,y=.18+.42+.08+(3-row)*.108;
    part(body,x,y,0,width,.102,.72);part(colors[col],x,y-.046,.367,width,.012,.02);part(colors[col],x,y+.042,.367,width,.012,.02);part(label,x,y+.017,.381,width*.68,.022,.009);
    const hit=new THREE.Mesh(new THREE.BoxGeometry(width,.102,.74),hitMat);hit.position.set(x,y,0);hit.userData.location={level:1,column,row};group.add(hit);
  }
  for(const [material,matrices] of batches){const mesh=new THREE.InstancedMesh(geo,material,matrices.length);matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();group.add(mesh)}
}
