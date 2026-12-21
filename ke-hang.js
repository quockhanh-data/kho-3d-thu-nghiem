export function themKhayMo(addPart,{x,base,width,front,back,body,label}){
 const middle=(back+front)/2,depth=Math.abs(front-back);
 addPart(body,width,.035,depth,x,base,middle);
 addPart(body,width,.18,.035,x,base+.09,back);
 for(const side of [-1,1])addPart(body,.025,.18,depth,x+side*(width/2-.012),base+.09,middle);
 addPart(body,width,.055,.035,x,base+.035,front);
 if(label)addPart(label,width*.76,.023,.012,x,base+.052,front+Math.sign(front-back)*.022);
}

// Tạo khung kệ, tầng kệ và các khay nhựa.
export function taoKeHang({THREE,scene,steel,beam,binMat,dark,boxMat,mat}) {
const rackRegistry=[];
// Dùng chung hình khối và vật liệu để vẽ nhiều bộ phận khay trong ít lượt hơn.
const unitBox=new THREE.BoxGeometry(1,1,1), labelYellow=mat('#e6cc75'), labelPink=mat('#eaa19b'),simpleYellow=mat('#f1ca62'),simpleOrange=mat('#e6a456');
function rack(x,z,len,depth,axis='z',bins=9,opts={}){
  const g=new THREE.Group(),batches=new Map();
  function addBatch(material,w,h,d,x,y,z){let matrices=batches.get(material);if(!matrices){matrices=[];batches.set(material,matrices)}const matrix=new THREE.Matrix4();matrix.compose(new THREE.Vector3(x,y,z),new THREE.Quaternion(),new THREE.Vector3(w,h,d));matrices.push(matrix)}
  const turn=axis==='z',L=len,D=depth;
  const style=opts.style??(rackRegistry.length<3?'frame':rackRegistry.length<=5?'doubleBins':'simpleBins');
  const levels=opts.levels??5,levelStep=opts.levelStep??.57,baseY=opts.baseY??.28,postH=opts.postH??3.15;
  const hasRoof=opts.roof??(rackRegistry.length===0);
  const leftCols=opts.leftCols??10,rightCols=opts.rightCols??10,hasCustomSplit=opts.leftCols!=null||opts.rightCols!=null;
  const totalCols=leftCols+rightCols,bayGap=hasCustomSplit?.14:0;
  const colPitch=(L-.30-bayGap)/totalCols;
  const middleX=hasCustomSplit?(-L/2+.15+leftCols*colPitch+bayGap/2):0;
  if(!opts.noPosts)for(const sx of [-L/2,L/2])for(const dz of [-D/2,D/2]){const p=new THREE.Mesh(new THREE.BoxGeometry(.11,postH,.11),steel);p.position.set(sx,postH/2,dz);p.castShadow=true;g.add(p)}
  if(style==='doubleBins'||opts.middlePost){for(const dz of [-D/2,D/2]){const middle=new THREE.Mesh(new THREE.BoxGeometry(.11,postH,.11),steel);middle.position.set(middleX,postH/2,dz);middle.castShadow=true;g.add(middle)}}
  for(let level=0;level<levels;level++){
    const y=baseY+level*levelStep;
    const deck=new THREE.Mesh(new THREE.BoxGeometry(L,.10,D),dark);deck.position.set(0,y,0);deck.castShadow=true;deck.receiveShadow=true;g.add(deck);
    const rail=new THREE.Mesh(new THREE.BoxGeometry(L,.09,.08),beam);rail.position.set(0,y+.07,D/2);if(rackRegistry.length!==0&&opts.rail!==false)g.add(rail);
    if(style==='doubleBins'){
      const backRail=rail.clone();backRail.position.z=-D/2;g.add(backRail);
      if(opts.customAT && (level===0||level===1||level===2||level===3||level===4)){
        for(const face of (level===0?[1]:[-1,1]))for(let i=0;i<(level===0?12:(level===3||level===4)?23:16);i++){
          const n=level===0?6:(level===3||level===4)?12:8;
          const start=i<n?-L/2+.15:middleX+bayGap/2;
          const span=i<n?middleX-bayGap/2-start:L/2-.15-start;
          const pitch=span/((level===3||level===4)&&i>=n?11:n);
          const bx=start+(i%n+.5)*pitch;
          for(const row of [1,2]){
          const location={level,column:(level===3||level===4)&&face===-1?23-i:(level===1||level===2)&&face===-1?16-i:i+1,row,face:face===1?'T':'P'};
          themKhayMo((material,w,h,d,px,py,pz)=>{
            const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
            part.position.set(px,py,pz);part.userData.location=location;g.add(part);
          },{x:bx,base:y+.10+(row===1?.225:0),width:pitch-.035,front:face*D*.46,back:face*.10,body:binMat,label:null});
          }
        }
      }
      if(!opts.singleRow && !opts.empty && !(opts.emptyGround && level===0)){
      const divider=new THREE.Mesh(new THREE.BoxGeometry(L-.18,.47,.09),dark);divider.position.set(0,y+.29,0);g.add(divider);
      const bw=colPitch-.035;
      for(const face of [-1,1])for(let row=0;row<2;row++){const base=y+.10+row*.225;for(let i=0;i<totalCols;i++){if((opts.customQT && face===-1 && (level===0 || level===1 || level===2 || level===3 || level===4)) || (opts.customQT && face===1 && level===1) || (opts.customQT && face===1 && level===2) || (opts.customQT && face===1 && level===3) || (opts.customQT && face===1 && level===4) || (opts.customPP4First && level===4 && face===1) || (opts.customPP3First && level===3 && face===1) || (opts.customPP2 && level===2 && face===1) || (opts.customPP1First && level===1 && face===1) || (opts.emptyPT4 && level===4 && face===-1) || (opts.customPT3Right && level===3 && face===-1) || (opts.customPT2Right && level===2 && face===-1) || (opts.customPT1 && level===1 && face===-1) || (opts.customOT1 && level===1 && face===-1) || (opts.customOP1First && level===1 && face===1) || (opts.customOP2First && level===2 && face===1) || (opts.customOP3First && level===3 && face===1) || (opts.customOT2Front && level===2 && face===-1) || (opts.customOT3First && level===3 && face===-1) || (opts.emptyO4 && level===4) || (opts.customNT1Right && level===1 && face===-1) || (opts.emptyNP1Front && level===1 && face===1) || (opts.customNT2Wall && level===2 && face===-1) || (opts.customNP2Front && level===2 && face===1) || (opts.customAT && (level===0||level===1||level===2||level===3||level===4)) || (opts.customBP1 && (level===4 || (face===-1 && (level===1 || level===2 || level===3)) || (face===1 && (level===1 || level===2 || level===3)))) || (opts.customCT3 && (level===4 || level===3 || (level===2) || (level===1 && (face===-1 || face===1)))) || (opts.customDP1 && ((face===-1 && (level===1 || level===2 || level===3 || level===4)) || (face===1 && (level===1 || level===2 || level===3 || level===4)))) || (opts.emptyFP1 && ((face===1 && (level===1 || level===2 || level===3)) || (face===-1 && (level===2 || level===3)) || level===4)) || (opts.customGP1 && ((face===-1 && (level===1||level===2||level===3)) || (face===1 && (level===1||level===2||level===3)) || level===4)))continue;const bx=hasCustomSplit?(i<leftCols?-L/2+.15+(i+.5)*colPitch:middleX+bayGap/2+(i-leftCols+.5)*colPitch):(-L/2+.15+(i+.5)*colPitch);themKhayMo(addBatch,{x:bx,base,width:bw,front:face*(D*.46),back:face*.10,body:binMat,label:i%2?labelYellow:labelPink})}}
      }
    }else if(style==='simpleBins'){
      for(const row of [-1,1]){const n=Math.max(3,Math.round(bins/2));for(let i=0;i<n;i++){const bw=(L-.24)/n-.045;const bx=-L/2+.12+(i+.5)*(L-.24)/n;addBatch(binMat,bw,.34,D*.43,bx,y+.27,row*D*.245);addBatch(i%3===0?simpleYellow:simpleOrange,bw*.88,.035,.035,bx,y+.22,row*D*.46);addBatch(dark,bw*.78,.08,D*.30,bx,y+.37,row*D*.245)}}
    }
  }
  // Mỗi nhóm cùng màu chỉ cần một đối tượng vẽ cho toàn bộ khay của kệ.
  for(const [material,matrices] of batches){const mesh=new THREE.InstancedMesh(unitBox,material,matrices.length);matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();g.add(mesh)}
  if(hasRoof){const roof=new THREE.Mesh(new THREE.BoxGeometry(L,.10,D),dark);roof.position.set(0,opts.roofY??3.16,0);roof.castShadow=true;roof.receiveShadow=true;g.add(roof)}
  if(style==='doubleBins'){const topDeck=new THREE.Mesh(new THREE.BoxGeometry(L,.10,D),dark);topDeck.position.set(0,opts.topY??3.16,0);topDeck.castShadow=true;topDeck.receiveShadow=true;g.add(topDeck);for(const z of [-D/2,D/2]){const topRail=new THREE.Mesh(new THREE.BoxGeometry(L,.09,.08),beam);topRail.position.set(0,opts.topY??3.16,z);g.add(topRail)}}
  if(style==='simpleBins'){for(let i=0;i<Math.floor(L/1.25);i++){if(i%2===0){const c=new THREE.Mesh(new THREE.BoxGeometry(.85,.55,.7),boxMat);c.position.set(-L/2+.6+i*1.2,3.45,0);c.castShadow=true;g.add(c)}}}
  g.position.set(x,0,z);if(turn)g.rotation.y=Math.PI/2;g.userData={x,z,len,depth,axis,style};rackRegistry.push(g);scene.add(g);return g
}
return {rackRegistry,rack};
}
