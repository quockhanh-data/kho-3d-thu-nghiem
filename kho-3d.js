import {khoiTaoTuongTacHop} from './tuong-tac-hop.js?v=ke-k-4-1';
import { taoDieuKhienCamera } from './dieu-khien-camera.js?v=ke-k5-1';
import {taoKeHang} from './ke-hang.js?v=cay-giua-1';
import {demoItems} from './du-lieu-mau.js';

import * as THREE from 'three';import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const canvas=document.querySelector('#view'),scene=new THREE.Scene();scene.background=new THREE.Color('#eef2f5');scene.fog=new THREE.Fog('#eef2f5',45,95);
const camera=new THREE.PerspectiveCamera(42,innerWidth/(innerHeight-76),.1,150);camera.position.set(20,24,28);
const mobileGraphics=matchMedia('(pointer: coarse)').matches;const renderer=new THREE.WebGLRenderer({canvas,antialias:!mobileGraphics});renderer.setPixelRatio(Math.min(devicePixelRatio,mobileGraphics?1.25:2));renderer.shadowMap.enabled=!mobileGraphics;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,0,0);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.49;controls.enablePan=true;controls.screenSpacePanning=true;controls.minDistance=1.5;controls.maxDistance=85;controls.zoomToCursor=true;controls.mouseButtons.LEFT=THREE.MOUSE.ROTATE;controls.mouseButtons.RIGHT=THREE.MOUSE.PAN;controls.rotateSpeed=1.2;controls.touches.ONE=THREE.TOUCH.ROTATE;controls.touches.TWO=THREE.TOUCH.DOLLY_PAN;
scene.add(new THREE.HemisphereLight(0xffffff,0x87937f,2));const sun=new THREE.DirectionalLight(0xffffff,2.2);sun.position.set(-10,22,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
function createFloorPixelTexture(){
  const c=document.createElement('canvas');
  c.width=128;c.height=128;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#63796c';
  ctx.fillRect(0,0,128,128);
  ctx.strokeStyle='rgba(255,255,255,0.065)';
  ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(0,0.75);ctx.lineTo(128,0.75);ctx.moveTo(0.75,0);ctx.lineTo(0.75,128);ctx.stroke();
  ctx.strokeStyle='rgba(220,245,235,0.16)';
  ctx.lineWidth=2;
  ctx.beginPath();
  ctx.moveTo(0,1);ctx.lineTo(10,1);
  ctx.moveTo(1,0);ctx.lineTo(1,10);
  ctx.stroke();
  const tex=new THREE.CanvasTexture(c);
  tex.wrapS=THREE.RepeatWrapping;
  tex.wrapT=THREE.RepeatWrapping;
  tex.repeat.set(14/0.5,51.95/0.5);
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.anisotropy=8;
  return tex;
}
const mat=(c,r=.82)=>new THREE.MeshStandardMaterial({color:c,roughness:r});const floorMat=new THREE.MeshStandardMaterial({map:createFloorPixelTexture(),roughness:.85}),wallMat=mat('#e8dfcf'),steel=mat('#174f7a'),beam=mat('#2472a6'),binMat=mat('#315bcb'),dark=mat('#172d48'),boxMat=mat('#b99669'),deskMat=mat('#c99350');
const floor=new THREE.Mesh(new THREE.BoxGeometry(14,.18,51.95),floorMat);floor.position.set(1,-.1,-10.975);floor.receiveShadow=true;scene.add(floor);
// Ba khúc theo chiều dài kho, tách rõ bằng hai vạch ngang trên sàn như sơ đồ tay.
const sectionLineMat=new THREE.MeshStandardMaterial({color:'#d5c3a4',roughness:.9});for(const z of [-24.8,5.35]){const parts=z<0?[[-1.425,9.15],[6.225,3.55]]:[[-5.4,1.2],[2.6,10.8]];for(const [x,w] of parts){const wallSeg=new THREE.Mesh(new THREE.BoxGeometry(w,4.0,.22),wallMat);wallSeg.position.set(x,2.0,z);wallSeg.castShadow=true;wallSeg.receiveShadow=true;scene.add(wallSeg)}}
const walls=new THREE.Group();scene.add(walls);function wall(x,y,z,w,h,d){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wallMat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;walls.add(m)}
// End walls and side wall sections with realistic door gaps
wall(-5.9,2.1,-24.90,.22,4.2,24.10);wall(-5.9,2.1,1.775,.22,4.2,26.45);wall(7.9,2.1,-10.975,.22,4.2,51.95);wall(1,2.1,-36.85,14,4.2,.22);wall(-1.9,2.1,14.9,8.2,4.2,.22);wall(6.5,2.1,14.9,3.0,4.2,.22);
// doorway openings are shown by outlined gray door panels in their marked approximate places
function door(x,z,rot=0){const g=new THREE.Group();const panel=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.3,.08),mat('#9ca9b7'));panel.position.set(.65,1.15,0);panel.castShadow=true;g.add(panel);const frame=new THREE.Mesh(new THREE.BoxGeometry(1.42,2.42,.12),dark);frame.position.set(.65,1.21,0);frame.material=mat('#647488');g.add(frame);g.position.set(x,0,z);g.rotation.y=rot;scene.add(g)}
// rack builder: five shelves, twin rows of blue open-front parts bins each level
const {rackRegistry,rack}=taoKeHang({THREE,scene,steel,beam,binMat,dark,boxMat,mat});
// Bố cục bám sơ đồ tay: ba đoạn nối tiếp dọc kho; các kệ ngang ngắn, không tạo các lối kệ dài song song.
// KHÚC 1 · Một kệ dọc sát trái, một kệ ngang phía trên bên phải, một kệ ngang phía dưới bên trái. Lối trống ở cuối thông sang khúc 2.
rack(-5.35,8.40,5.4,1.10,'z',10);rack(5.40,5.9,4.4,1.10,'x',8);rack(-3.85,14.3,4.1,1.10,'x',8);
// Hộp nhựa minh họa theo ảnh: tầng 2, 3, 4, tính từ dưới lên.
const demoDrawers=rackRegistry[0],drawerWhite=mat('#edece4'),drawerColors=['#a6c7bd','#d4b2b4','#a9c7d0','#b8bcb6'],drawerLabel=mat('#e4c568'),drawerHandle=mat('#a5aeb1');
const drawerGeo=new THREE.BoxGeometry(.38,.10,.70),drawerMats=drawerColors.map(color=>mat(color));
const drawerLabels=new THREE.InstancedMesh(new THREE.BoxGeometry(.18,.022,.012),drawerLabel,156),drawerHandles=new THREE.InstancedMesh(new THREE.TorusGeometry(.035,.007,6,16,Math.PI),drawerHandle,156),drawerMatrix=new THREE.Matrix4();let drawerIndex=0;
for(const level of [1,2,3]){const deckY=.28+level*.57;for(let column=0;column<13;column++){const x=-2.49+column*.415;for(let row=0;row<4;row++){const y=deckY+.115+row*.105;const drawer=new THREE.Mesh(drawerGeo,row===3?drawerMats[column%drawerMats.length]:drawerWhite);drawer.position.set(x,y,0);drawer.userData.location={level:level+1,column:column+1,row:row+1};drawer.castShadow=true;demoDrawers.add(drawer);drawerMatrix.makeTranslation(x,y+.03,.356);drawerLabels.setMatrixAt(drawerIndex,drawerMatrix);drawerMatrix.makeRotationZ(Math.PI);drawerMatrix.setPosition(x,y-.012,.365);drawerHandles.setMatrixAt(drawerIndex,drawerMatrix);drawerIndex++}}}
drawerLabels.instanceMatrix.needsUpdate=true;drawerHandles.instanceMatrix.needsUpdate=true;drawerLabels.computeBoundingSphere();drawerHandles.computeBoundingSphere();demoDrawers.add(drawerLabels,drawerHandles);
// Nhãn tầng trên cột đứng của KỆ U, tính từ dưới lên.
for(let level=1;level<=5;level++){const c=document.createElement('canvas');c.width=160;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,160,96);ctx.fillStyle='#24333c';ctx.font='bold 62px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('U'+level,80,51);const label=new THREE.Mesh(new THREE.PlaneGeometry(.23,.14),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));label.position.set(2.70,.28+(level-1)*.57,.612);demoDrawers.add(label)}
// KHÚC 2 · Kéo dài ra, chia làm 2 nửa với bàn máy tính làm trung tâm.
// Nửa trên Khúc 2 (từ bàn hướng về kho lạnh): KỆ A, KỆ B, KỆ C, KỆ D lấy chuẩn 23 ô (8.05m: 12 trái + 11 phải) và KỆ Đ sát vách kho lạnh.
const doubleBinsRacks=[
  rack(-1.875,-13.90,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11}),
  rack(-1.875,-16.50,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11}),
  rack(-1.875,-19.10,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11}),
  rack(-1.875,-21.70,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11})
];
const rackDD=rack(-1.875,-24.10,8.05,1.05,'x',14,{style:'frame',levels:5,roof:true,rail:false});
// Nửa dưới Khúc 2 (từ vách ngăn Khúc 1 tới bàn máy tính):
// Trái: B07 -> KỆ V PHỐT, BU LÔNG (khung 5 tầng giống KỆ U) kéo từ KỆ R tới mí đầu KỆ O; kế bên là KỆ X BU LÔNG (6 tầng, thấp hơn KỆ V).
const rackV=rack(-5.35,1.10,8.0,1.10,'z',10,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});
rack(-5.35,-5.80,4.8,1.10,'z',8,{style:'frame',levels:6,baseY:0.22,levelStep:0.48,postH:3.15,roof:true,roofY:3.10,rail:false});
const smallRack=rack(-5.35,-9.55,2.4,1.10,'z',4,{style:'frame',levels:4,baseY:0.20,levelStep:0.50,postH:2.05,roof:true,roofY:1.98,rail:false});
// Kệ nhỏ theo ảnh: khung thép xám, bốn chồng hộp trên mặt kệ.
const smallRackSteel=mat('#979e9d'),smallRackDeck=mat('#8a9290'),smallDrawerWhite=mat('#f4f3eb'),smallDrawerYellow=mat('#e4cc69');
smallRack.traverse(o=>{if(o.isMesh){if(o.material===steel||o.material===beam)o.material=smallRackSteel;else if(o.material===dark)o.material=smallRackDeck}});
const smallColors=['#e8d6a4','#a6b8e2','#e8b3c3','#aed2b8'].map(c=>mat(c));
const smallLid=new THREE.MeshStandardMaterial({color:'#e3e8e5',transparent:true,opacity:.68,roughness:.3});
for(let column=0;column<4;column++){const x=-.87+column*.58;for(let row=0;row<4;row++){const y=2.09+row*.18;const front=new THREE.Mesh(new THREE.BoxGeometry(.52,.17,.68),row===3?smallColors[column]:smallDrawerWhite);front.position.set(x,y,0);front.userData.location={level:4,column:column+1,row:row+1};front.castShadow=true;smallRack.add(front);const trim=new THREE.Mesh(new THREE.BoxGeometry(.52,.025,.70),smallColors[column]);trim.position.set(x,y-.075,0);smallRack.add(trim);const label=new THREE.Mesh(new THREE.BoxGeometry(.26,.026,.012),smallDrawerYellow);label.position.set(x,y+.035,.348);smallRack.add(label);if(row<3){const handle=new THREE.Mesh(new THREE.TorusGeometry(.042,.009,6,16,Math.PI),smallColors[column]);handle.position.set(x,y-.01,.356);handle.rotation.z=Math.PI;smallRack.add(handle)}else{const lid=new THREE.Mesh(new THREE.BoxGeometry(.43,.055,.012),smallLid);lid.position.set(x,y+.052,.349);smallRack.add(lid)}}}

// Phải: KỆ R DÂY ĐAI sát tường ngăn, rồi 4 kệ giống KỆ A BẠC ĐẠN (23 ô, 8.05m): KỆ Q, KỆ P, KỆ O, KỆ N.
rack(4.30,4.65,6.8,1.05,'x',10,{style:'simpleBins',roof:true});
doubleBinsRacks.push(
  rack(3.675,2.05,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11}),
  rack(3.675,-0.75,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11}),
  rack(3.675,-3.55,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11}),
  rack(3.675,-6.35,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11})
);
// Kệ M DỆT và KỆ L DỆT sát tường phải, dùng khung kệ 5 tầng giống KỆ V.
const rackM=rack(7.35,-10.60,6.2,1.05,'z',10,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});
const rackL=rack(7.35,-18.00,7.6,1.05,'z',12,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});
// KHÚC 3 · Kho lạnh: KỆ H (C01), KỆ G (C02), KỆ F (C03) giống KỆ A BẠC ĐẠN (8.05m, 23 ô: 12 trái + 11 phải), cùng KỆ K, KỆ E và KỆ I THIẾT BỊ ĐIỆN.
doubleBinsRacks.push(
  rack(-1.695,-33.225,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11}),
  rack(-1.695,-30.575,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11}),
  rack(-1.695,-27.925,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11})
);
const rackK=rack(7.35,-30.80,7.6,1.05,'z',12,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});const rackE=rack(-1.60,-25.45,8.2,1.05,'x',12,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});const rackI=rack(-1.60,-35.675,8.2,1.05,'x',12,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});
// Kệ K: ba tầng hộp ngăn kéo màu, tầng trên cùng có hai hàng khay xanh.
// Các chi tiết giống nhau được vẽ theo nhóm để phù hợp cả điện thoại.
function populateRackK(group){
  const batches=new Map(),unitBox=new THREE.BoxGeometry(1,1,1),handleGeo=new THREE.TorusGeometry(.035,.007,6,16,Math.PI),dummy=new THREE.Object3D();
  const colors=['#a9c7d0','#b8bcb6','#d4b2b4','#aed2b8','#e8d6a4'].map(c=>mat(c));
  function part(geometry,material,x,y,z,sx=1,sy=1,sz=1,rz=0){let byMaterial=batches.get(geometry);if(!byMaterial){byMaterial=new Map();batches.set(geometry,byMaterial)}let matrices=byMaterial.get(material);if(!matrices){matrices=[];byMaterial.set(material,matrices)}dummy.position.set(x,y,z);dummy.rotation.set(0,0,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();matrices.push(dummy.matrix.clone())}
  const columns=18,pitch=7.24/columns,width=pitch-.018;
  for(let level=2;level<=3;level++)for(let column=0;column<columns;column++)for(let row=0;row<4;row++){
    const x=-3.62+(column+.5)*pitch,y=.28+(level-1)*.57+.115+row*.105,color=colors[column%colors.length];
    part(unitBox,row===3?color:drawerWhite,x,y,0,width,.10,.70);
    part(unitBox,color,x,y-.045,-.354,width,.012,.012);
    part(unitBox,drawerLabel,x,y+.030,-.357,width*.55,.020,.012);
    if(row<3)part(handleGeo,color,x,y-.010,-.369,1,1,1,Math.PI);
  }
  // K4: 10 cột phía cửa, 9 cột phía góc; đánh số từ cửa vào.
  const k4Gap=.14,k4Half=(7.24-k4Gap)/2,k4HitMat=new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false});
  const k4Palette=[3,0,4,3,4,4,3,4,2,0,2];
  for(let column=0;column<19;column++){
    const nearDoor=column<10,n=nearDoor?10:9,index=nearDoor?column:column-10,pitchHalf=k4Half/n,widthHalf=pitchHalf-.018;
    const x=nearDoor?-3.62+(index+.5)*pitchHalf:k4Gap/2+(index+.5)*pitchHalf,color=colors[k4Palette[column]??column%colors.length];
    const hitGeo=new THREE.BoxGeometry(widthHalf,.10,.70);
    for(let row=0;row<4;row++){
      const y=.28+3*.57+.115+row*.105;
      part(unitBox,row===3?color:drawerWhite,x,y,0,widthHalf,.10,.70);
      part(unitBox,color,x,y-.045,-.354,widthHalf,.012,.012);
      part(unitBox,drawerLabel,x,y+.030,-.357,widthHalf*.55,.020,.012);
      if(row<3)part(handleGeo,color,x,y-.010,-.369,1,1,1,Math.PI);
      const hit=new THREE.Mesh(hitGeo,k4HitMat);hit.position.set(x,y,0);hit.userData.location={level:4,column:column+1,row:4-row};group.add(hit);
    }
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
    const hit=new THREE.Mesh(kBinHitGeo,kBinHitMat);hit.position.set(x,base+.09,mid);hit.userData.location={level:5,column:column+1,row:row===1?'trên':'dưới'};group.add(hit);
  }
  for(const [geometry,materials] of batches)for(const [material,matrices] of materials){const mesh=new THREE.InstancedMesh(geometry,material,matrices.length);matrices.forEach((matrix,index)=>mesh.setMatrixAt(index,matrix));mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();group.add(mesh)}
}
populateRackK(rackK);
// Raise walls, A01, KỆ Đ, KỆ V, M, L, K, E, I and all doubleBins racks (matching KỆ E height).
demoDrawers.scale.y=1.45;rackDD.scale.y=1.45;rackV.scale.y=1.45;rackM.scale.y=1.45;rackL.scale.y=1.45;rackK.scale.y=1.45;rackE.scale.y=1.45;rackI.scale.y=1.45;for(const g of doubleBinsRacks)g.scale.y=1.45;scene.traverse(o=>{if(o.isMesh&&o.material===wallMat){o.position.y*=1.45;o.scale.y*=1.45}});
// Nhãn tầng cho các kệ đặt sát tường hoặc vách ngăn; số bắt đầu từ tầng dưới cùng.
function addWallRackLevelLabels(group,letter,levels,baseY=.28,step=.57,face=1){
  for(let level=1;level<=levels;level++){
    const c=document.createElement('canvas');c.width=160;c.height=96;const ctx=c.getContext('2d');
    ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,160,96);ctx.fillStyle='#24333c';ctx.font='bold 62px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(letter+level,80,51);
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
    const label=new THREE.Mesh(new THREE.PlaneGeometry(.23,.14),new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}));
    label.position.set(group.userData.len/2,.28+(level-1)*step+(baseY-.28),face*(group.userData.depth/2+.062));
    if(face<0)label.rotation.y=Math.PI;
    group.add(label);
  }
}
for(const [index,letter,levels,base,step,face] of [[1,'S',5,.28,.57,1],[2,'T',5,.28,.57,-1],[7,'Đ',5,.28,.57,-1],[8,'V',5,.28,.57,1],[9,'X',6,.22,.48,1],[11,'R',5,.28,.57,-1],[16,'M',5,.28,.57,-1],[17,'L',5,.28,.57,-1],[21,'K',5,.28,.57,-1],[22,'E',5,.28,.57,-1],[23,'I',5,.28,.57,1]])addWallRackLevelLabels(rackRegistry[index],letter,levels,base,step,face);
// Wall-mounted AC unit positioned on the back wall in the open space between KỆ I and KỆ K.
const coldUnit=new THREE.Group();
const acBodyMat=mat('#f4f7fb',.35),acTrimMat=mat('#cbd5e1',.48),acRecessMat=mat('#1e293b',.7),acFinMat=mat('#64748b',.5),acPipeMat=mat('#dbe4ee',.5);
const acMount=new THREE.Mesh(new THREE.BoxGeometry(2.16,.56,.04),acTrimMat);acMount.position.set(0,0,-.23);coldUnit.add(acMount);
const acBody=new THREE.Mesh(new THREE.BoxGeometry(2.10,.62,.46),acBodyMat);acBody.castShadow=true;acBody.receiveShadow=true;coldUnit.add(acBody);
const acFrontTrim=new THREE.Mesh(new THREE.BoxGeometry(2.12,.045,.475),acTrimMat);acFrontTrim.position.set(0,.10,.008);coldUnit.add(acFrontTrim);
const acTopIntake=new THREE.Mesh(new THREE.BoxGeometry(1.90,.025,.24),acRecessMat);acTopIntake.position.set(0,.305,-.04);coldUnit.add(acTopIntake);
for(let i=-3;i<=3;i++){const fin=new THREE.Mesh(new THREE.BoxGeometry(.025,.03,.24),acFinMat);fin.position.set(i*.26,.305,-.04);coldUnit.add(fin)}
const acVent=new THREE.Mesh(new THREE.BoxGeometry(1.88,.14,.05),acRecessMat);acVent.position.set(0,-.20,.215);coldUnit.add(acVent);
const acVane=new THREE.Mesh(new THREE.BoxGeometry(1.86,.055,.10),acBodyMat);acVane.position.set(0,-.24,.25);acVane.rotation.x=.42;coldUnit.add(acVane);
const acAccent=new THREE.Mesh(new THREE.BoxGeometry(1.88,.025,.02),new THREE.MeshBasicMaterial({color:'#38bdf8'}));acAccent.position.set(0,-.11,.235);coldUnit.add(acAccent);
const acLedC=document.createElement('canvas');acLedC.width=160;acLedC.height=64;const al=acLedC.getContext('2d');al.fillStyle='#0f172a';al.fillRect(0,0,160,64);al.strokeStyle='#38bdf8';al.lineWidth=4;al.strokeRect(4,4,152,56);al.fillStyle='#38bdf8';al.font='bold 34px system-ui';al.textAlign='center';al.textBaseline='middle';al.fillText('18°C',80,33);
const acDisplay=new THREE.Mesh(new THREE.BoxGeometry(.38,.15,.02),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(acLedC)}));acDisplay.position.set(.68,.00,.232);coldUnit.add(acDisplay);
const acPipeDuct=new THREE.Mesh(new THREE.BoxGeometry(.14,.95,.10),acPipeMat);acPipeDuct.position.set(1.12,.58,-.20);coldUnit.add(acPipeDuct);
const acPipeHoriz=new THREE.Mesh(new THREE.BoxGeometry(.22,.12,.10),acPipeMat);acPipeHoriz.position.set(1.08,.12,-.20);coldUnit.add(acPipeHoriz);
coldUnit.position.set(5.15,4.60,-36.49);scene.add(coldUnit);
// Nhãn ba khúc của mặt bằng.
function makeLabel(text,z){const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#ffffffd9';ctx.fillRect(0,0,512,128);ctx.fillStyle='#263648';ctx.font='bold 48px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,64);const tex=new THREE.CanvasTexture(c);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true}));sprite.position.set(0,3.9,z);sprite.scale.set(3.4,.85,1);scene.add(sprite)}
// work table + chair + cooler placed beside KỆ M DỆT matching real photo
const desk=new THREE.Group();const top=new THREE.Mesh(new THREE.BoxGeometry(2.5,.16,1.7),deskMat);top.position.y=1.02;top.castShadow=true;desk.add(top);for(const x of [-1,1])for(const z of [-.65,.65]){const leg=new THREE.Mesh(new THREE.BoxGeometry(.12,1,.12),mat('#8b6236'));leg.position.set(x,.5,z);desk.add(leg)}const mon=new THREE.Mesh(new THREE.BoxGeometry(.85,.65,.08),dark);mon.position.set(0,1.48,-.35);desk.add(mon);
const chair=new THREE.Group();const seat=new THREE.Mesh(new THREE.BoxGeometry(.62,.10,.58),mat('#1f242c',.55));seat.position.y=.52;seat.castShadow=true;chair.add(seat);const back=new THREE.Mesh(new THREE.BoxGeometry(.60,.70,.10),mat('#1f242c',.55));back.position.set(0,.88,.25);back.castShadow=true;chair.add(back);for(const sx of [-.25,.25])for(const sz of [-.22,.22]){const cl=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.50,8),mat('#94a3b8',.35));cl.position.set(sx,.25,sz);chair.add(cl)}chair.position.set(.10,0,1.05);desk.add(chair);
const cooler=new THREE.Group();const cBody=new THREE.Mesh(new THREE.BoxGeometry(.44,1.05,.62),mat('#e2e8f0',.6));cBody.position.y=.525;cBody.castShadow=true;cooler.add(cBody);const cGrill=new THREE.Mesh(new THREE.BoxGeometry(.03,.66,.50),mat('#94a3b8',.7));cGrill.position.set(-.22,.62,0);cooler.add(cGrill);cooler.position.set(1.52,0,-.25);desk.add(cooler);
desk.position.set(4.35,0,-9.55);scene.add(desk);
// three doors along the walls, placed according to X marks in the sketch
// upper right side door, left side mid door (at Khúc 2 center desk), lower right end door
const doorGroup=new THREE.Group();scene.add(doorGroup);function doorMark(x,z,angle,height=2.2){const doorWidth=(z>10)?1.6:1.3;const d=new THREE.Mesh(new THREE.BoxGeometry(doorWidth,height,.12),mat('#738194'));d.position.set(x,height/2,z);d.rotation.y=angle;d.castShadow=true;doorGroup.add(d);const swing=new THREE.Mesh(new THREE.BoxGeometry((z>10)?1.65:1.35,.04,.16),mat('#d6dbe0'));swing.position.set(x,height+.04,z);swing.rotation.y=angle;doorGroup.add(swing)}doorMark(4.45,-24.15,Math.PI/2);for(const x of [3.15,4.45]){const jamb=new THREE.Mesh(new THREE.BoxGeometry(.10,2.4,.18),mat('#d9e4e9'));jamb.position.set(x,1.2,-24.8);doorGroup.add(jamb)}const coldHeader=new THREE.Mesh(new THREE.BoxGeometry(1.4,.12,.18),mat('#d9e4e9'));coldHeader.position.set(3.8,2.4,-24.8);doorGroup.add(coldHeader);const coldLintel=new THREE.Mesh(new THREE.BoxGeometry(1.30,3.34,.22),wallMat);coldLintel.position.set(3.8,4.13,-24.8);coldLintel.castShadow=true;coldLintel.receiveShadow=true;scene.add(coldLintel);const coldSignC=document.createElement('canvas');coldSignC.width=320;coldSignC.height=96;const cs=coldSignC.getContext('2d');cs.fillStyle='#174f7a';cs.fillRect(0,0,320,96);cs.strokeStyle='#bae6fd';cs.lineWidth=6;cs.strokeRect(6,6,308,84);cs.fillStyle='#ffffff';cs.font='bold 48px system-ui';cs.textAlign='center';cs.textBaseline='middle';cs.fillText('KHO LẠNH',160,50);const coldSignTex=new THREE.CanvasTexture(coldSignC);coldSignTex.colorSpace=THREE.SRGBColorSpace;const coldSignSide=mat('#174f7a'),coldSignFace=new THREE.MeshBasicMaterial({map:coldSignTex});const coldSign=new THREE.Mesh(new THREE.BoxGeometry(1.36,.44,.26),[coldSignSide,coldSignSide,coldSignSide,coldSignSide,coldSignFace,coldSignFace]);coldSign.position.set(3.8,2.82,-24.8);doorGroup.add(coldSign);doorMark(-5.78,-12.15,Math.PI/2,3.20);const exitC=document.createElement('canvas');exitC.width=128;exitC.height=48;const ex=exitC.getContext('2d');ex.fillStyle='#15803d';ex.fillRect(0,0,128,48);ex.fillStyle='#fff';ex.font='bold 30px system-ui';ex.textAlign='center';ex.textBaseline='middle';ex.fillText('EXIT',64,25);const exitSign=new THREE.Mesh(new THREE.BoxGeometry(.08,.22,.56),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(exitC)}));exitSign.position.set(-5.74,3.45,-12.15);doorGroup.add(exitSign);doorMark(3.8,14.78,0);
const rackCodes=['A01','A02','A03','B03','KB1','KC1','KD1','KDD','B07','X01','X02','B10','Q01','P01','O01','N01','M01','L01','C01','C02','C03','C04','E01','I01'];
const rackTagTitles={
  A01:['KỆ U','VẬT TƯ PHỤ',34,24],
  A02:['S','VẬT TƯ PHỤ',38,24],
  A03:['KỆ T','VẬT TƯ PHỤ',34,24],
  B03:['KỆ A','BẠC ĐẠN',34,26],
  KB1:['KỆ B','TẠO SỢI',34,24],
  KC1:['KỆ C','BẾ BAO',34,24],
  KD1:['KỆ D','BẾ BAO',34,24],
  KDD:['KỆ Đ','BẾ BAO',34,24],
  B07:['KỆ V','PHỐT, BU LÔNG',34,22],
  X01:['KỆ X','BU LÔNG',34,24],
  X02:['KỆ NHỎ','4 TẦNG',30,22],
  B10:['KỆ R','DÂY ĐAI',34,24],
  Q01:['KỆ Q','CÔNG CỤ, DỤNG CỤ',34,19],
  P01:['KỆ P','IN',34,26],
  O01:['KỆ O','TRÁNG',34,26],
  N01:['KỆ N','XY LANH',34,24],
  M01:['KỆ M','DỆT',34,24],
  L01:['KỆ L','DỆT',34,24],
  C01:['KỆ H','BẾ BAO',34,24],
  C02:['KỆ G','BẾ BAO',34,24],
  C03:['KỆ F','THIẾT BỊ ĐIỆN',34,22],
  C04:['KỆ K','THIẾT BỊ ĐIỆN',34,22],
  E01:['KỆ E','THIẾT BỊ ĐIỆN',34,22],
  I01:['KỆ I','THIẾT BỊ ĐIỆN',34,22]
};
function makeRackTag(code,x,z,tagY=3.8){
  const c=document.createElement('canvas');c.width=280;c.height=96;const q=c.getContext('2d');
  q.fillStyle='#174f7a';q.beginPath();q.roundRect(8,8,264,80,18);q.fill();
  q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';
  const t=rackTagTitles[code];
  if(t){
    q.font=`bold ${t[2]}px system-ui`;q.fillText(t[0],140,32);
    q.font=`bold ${t[3]}px system-ui`;q.fillText(t[1],140,65);
  }else{
    q.font='bold 46px system-ui';q.fillText(code,140,48);
  }
  const tex=new THREE.CanvasTexture(c);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));
  sp.position.set(x,tagY,z);
  sp.scale.set(t?(code==='Q01'?2.35:2.15):1.35,t?.82:.5,1);
  scene.add(sp);
}
const racks=rackRegistry.map((g,i)=>{const id=rackCodes[i],section=i<3?'Khúc 1':i<18?'Khúc 2':'Kho lạnh · Khúc 3';g.userData.rackId=id;g.userData.section=section;const tagX=id==='B10'?g.userData.x-g.userData.len/2:id==='KD1'?g.userData.x+g.userData.len/2:g.userData.x;makeRackTag(id,tagX,g.userData.z,g.scale.y>1.2?5.15:id==='X02'?3.55:3.8);return{id,section,group:g,...g.userData}});
const storageKey='warehouse3d-items-v1',deletedKey='warehouse3d-deleted-v1';let sharedItems=[],sharedLoadError=false,items=[],itemsLoading=true;async function loadItems(){const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);try{const response=await fetch('./vat-tu.json?v=ke-k4-43-1',{signal:controller.signal});if(!response.ok)throw new Error('Không tải được dữ liệu');const data=await response.json();if(!Array.isArray(data))throw new Error('Dữ liệu không hợp lệ');sharedItems=data}catch{sharedLoadError=true}finally{clearTimeout(timeout)}try{const saved=JSON.parse(localStorage.getItem(storageKey)||'null'),deleted=JSON.parse(localStorage.getItem(deletedKey)||'[]'),local=Array.isArray(saved)?saved.filter(item=>!demoItems.some(d=>['code','name','quantity','rack','level','bin'].every(key=>item[key]===d[key]))):[];if(!localStorage.getItem('warehouse3d-u-box-top-down-v1')){let changed=false;for(const item of local){const row=String(item.binRow??'');if(['A01','KỆ U','KỆ U VẬT TƯ PHỤ'].includes(item.rack)&&['1','2','3','4'].includes(row)){item.binRow=String(5-Number(row));changed=true}}if(changed)localStorage.setItem(storageKey,JSON.stringify(saved));localStorage.setItem('warehouse3d-u-box-top-down-v1','1')}if(!localStorage.getItem('warehouse3d-restore-u-v1')&&!sharedLoadError&&Array.isArray(deleted)){const uCodes=new Set(sharedItems.filter(i=>(['A01','KỆ U','KỆ U VẬT TƯ PHỤ'].includes(i.rack))).map(i=>i.code));localStorage.setItem(deletedKey,JSON.stringify(deleted.filter(code=>!uCodes.has(code))));deleted.splice(0,deleted.length,...deleted.filter(code=>!uCodes.has(code)));localStorage.setItem('warehouse3d-restore-u-v1','1')}items=[...local.map(item=>{const shared=sharedItems.find(x=>x.code?.toLowerCase()===item.code?.toLowerCase());if(!shared)return item;const merged={...shared,...item};for(const key of ['level','bin','binRow'])if(merged[key]==null||merged[key]==='')merged[key]=shared[key];return merged}),...sharedItems.filter(item=>!local.some(x=>x.code?.toLowerCase()===item.code?.toLowerCase())&&!(Array.isArray(deleted)&&deleted.includes(item.code)))]}catch{items=[...sharedItems]}itemsLoading=false;renderItems();$('addItem').disabled=false;}
let selectedItem=null,currentEditCode=null;let routeGroup=new THREE.Group();scene.add(routeGroup);
const $=id=>document.getElementById(id),search=$('search'),results=$('results'),editor=$('editor'),form=$('itemForm');
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function saveItems(){localStorage.setItem(storageKey,JSON.stringify(items));renderItems()}
const RACK_ALIASES={'KỆ U':'A01','KỆ U VẬT TƯ PHỤ':'A01','KỆ T':'A03','KỆ T VẬT TƯ PHỤ':'A03','KỆ A':'B03','KỆ A BẠC ĐẠN':'B03','KỆ B':'KB1','KỆ B TẠO SỢI':'KB1','KỆ C':'KC1','KỆ C BẾ BAO':'KC1','KỆ D':'KD1','KỆ D BẾ BAO':'KD1','KỆ Đ':'KDD','KỆ Đ BẾ BAO':'KDD','KỆ V':'B07','KỆ V PHỐT, BU LÔNG':'B07','KỆ X':'X01','KỆ X BU LÔNG':'X01','KỆ X BU LONG':'X01','KỆ NHỎ':'X02','KỆ NHỎ 4 TẦNG':'X02','KỆ R':'B10','KỆ R DÂY ĐAI':'B10','KỆ Q':'Q01','KỆ Q CÔNG CỤ, DỤNG CỤ':'Q01','KỆ P':'P01','KỆ P IN':'P01','KỆ O':'O01','KỆ O TRÁNG':'O01','KỆ N':'N01','KỆ N XY LANH':'N01','KỆ M':'M01','KỆ M DỆT':'M01','KỆ L':'L01','KỆ L DỆT':'L01','KỆ K':'C04','KỆ K THIẾT BỊ ĐIỆN':'C04','KỆ E':'E01','KỆ E THIẾT BỊ ĐIỆN':'E01','KỆ F':'C03','KỆ F THIẾT BỊ ĐIỆN':'C03','KỆ G':'C02','KỆ G BẾ BAO':'C02','KỆ H':'C01','KỆ H BẾ BAO':'C01','KỆ I':'I01','KỆ I THIẾT BỊ ĐIỆN':'I01'};
const RACK_DISPLAY_NAMES={A01:'U VẬT TƯ PHỤ',A02:'S VẬT TƯ PHỤ',A03:'T VẬT TƯ PHỤ',B03:'A BẠC ĐẠN',KB1:'B TẠO SỢI',KC1:'C BẾ BAO',KD1:'D BẾ BAO',KDD:'Đ BẾ BAO',B07:'V PHỐT, BU LÔNG',X01:'X BU LÔNG',X02:'NHỎ 4 TẦNG',B10:'R DÂY ĐAI',Q01:'Q CÔNG CỤ, DỤNG CỤ',P01:'P IN',O01:'O TRÁNG',N01:'N XY LANH',M01:'M DỆT',L01:'L DỆT',C04:'K THIẾT BỊ ĐIỆN',E01:'E THIẾT BỊ ĐIỆN',C03:'F THIẾT BỊ ĐIỆN',C02:'G BẾ BAO',C01:'H BẾ BAO',I01:'I THIẾT BỊ ĐIỆN'};
function rackId(value){return RACK_ALIASES[value]||value}function rackFor(item){return racks.find(r=>r.id===rackId(item.rack))}
function levelNumber(value){return Number(String(value??'').replace(/^U/i,''))}function rackDisplay(id){const rid=rackId(id);return RACK_DISPLAY_NAMES[rid]||id}function locationText(item){const r=rackFor(item);return [item.warehouse?'Kho '+item.warehouse:'',item.rack?'Kệ '+rackDisplay(item.rack):'Chưa gán kệ',item.level?(rackId(item.rack)==='A01'?'Tầng U'+levelNumber(item.level):'Tầng '+item.level):'Chưa gán tầng',item.face?'Mặt '+item.face:'',item.bin?'Cột '+item.bin:'',item.binRow?'Hộp '+item.binRow:''].filter(Boolean).join(' · ')}
function stockStatus(i){if(i.quantity==null)return 'Chưa có số lượng tồn';if(i.minStock!=null&&Number(i.quantity)<Number(i.minStock))return 'Dưới mức tối thiểu';if(i.maxStock!=null&&Number(i.quantity)>Number(i.maxStock))return 'Trên mức tối đa';if(i.minStock!=null||i.maxStock!=null)return 'Trong mức đã đặt';return 'Chưa đặt mức tồn'}
function renderItems(){const query=search.value.trim().toLocaleLowerCase('vi');const rackFilter=$('rackFilter').value,levelFilter=$('levelFilter').value;const found=items.filter(i=>(!rackFilter||(rackFilter==='__unassigned'?!i.rack:rackId(i.rack)===rackFilter))&&(!levelFilter||(levelFilter==='__unassigned'?!i.level:levelNumber(i.level)===Number(levelFilter)))&&`${i.code} ${i.name} ${i.warehouse||""} ${i.rack||""} ${rackDisplay(i.rack)} ${i.level||""} ${i.face||""} ${i.bin||""} ${i.binRow||""}`.toLocaleLowerCase('vi').includes(query));$('rackSummary').textContent=rackFilter?(rackFilter==='__unassigned'?'Vật tư chưa gán kệ':`Kệ ${rackDisplay(rackFilter)} · ${items.filter(i=>rackId(i.rack)===rackFilter).length} mã hàng`):'Xem toàn kho hoặc chọn một kệ để xem vị trí.';$('statline').textContent=`${items.length} mã hàng · ${found.length} kết quả${localStorage.getItem(storageKey)?' · đã lưu trên thiết bị':''}`;if(!found.length){results.textContent=itemsLoading?'Đang tải danh sách vật tư…':sharedLoadError?'Không tải được dữ liệu chung. Vui lòng kiểm tra mạng và tải lại trang.':'Chưa có vật tư hoặc không tìm thấy kết quả.';results.classList.add('empty');return}results.classList.remove('empty');if(rackFilter){found.sort((a,b)=>(levelNumber(a.level)||0)-(levelNumber(b.level)||0)||Number(a.bin||0)-Number(b.bin||0)||String(a.binRow||'').localeCompare(String(b.binRow||''),'vi',{numeric:true}));}let previousLocation='';results.innerHTML=found.map(i=>{const location=rackFilter?locationText(i):'';const heading=location&&location!==previousLocation?`<div class="location-group">${esc(location)}</div>`:'';previousLocation=location;return `${heading}<article class="item ${selectedItem?.code===i.code?'active':''}"><div class="itemhead"><span class="code">${esc(i.code)}</span><span class="qty">${i.quantity==null?'Tồn kho: chưa nhập':'Tồn: '+Number(i.quantity).toLocaleString('vi-VN')+' '+esc(i.unit||'cái')}</span></div><div class="itemname">${esc(i.name)}</div><div class="loc">${esc(stockStatus(i))}${i.minStock!=null?' · Min: '+esc(i.minStock):''}${i.maxStock!=null?' · Max: '+esc(i.maxStock):''}</div><div class="loc">${esc(locationText(i))}${i.requested!=null?" · Yêu cầu: "+esc(i.requested)+" "+esc(i.unit||""):""}</div><div class="itemactions"><button class="primary" data-action="route" data-code="${esc(i.code)}">Chỉ đường</button><button data-action="edit" data-code="${esc(i.code)}">Sửa</button><button data-action="delete" data-code="${esc(i.code)}">Xóa</button></div></article>`}).join('')}
function toast(message){const t=$('toast');t.textContent=message;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),3200)}
function clearRoute(){
  scene.remove(routeGroup);
  routeGroup.traverse(o=>{
    o.geometry?.dispose();
    if(o.material){
      if(Array.isArray(o.material))o.material.forEach(m=>{m.map?.dispose();m.dispose()});
      else{o.material.map?.dispose();o.material.dispose()}
    }
  });
  routeGroup=new THREE.Group();
  routeAnimState=null;
  scene.add(routeGroup);
}
let highlightedBox=null,routeAnimState=null;
function restoreRackColors(){
  highlightedBox=null;
  for(const r of racks)r.group.traverse(o=>{
    if(o.isMesh&&o.userData.baseMaterial){
      o.material=o.userData.baseMaterial;
      delete o.userData.baseMaterial;
    }
  });
}
function lightRack(r){
  r.group.traverse(o=>{
    if(!o.isMesh)return;
    if(!o.userData.baseMaterial)o.userData.baseMaterial=o.material;
    o.material=Array.isArray(o.material)?o.material.map(m=>{const c=m.clone();if(c.emissive){c.emissive.set('#fbbf24');c.emissiveIntensity=.35}return c}):o.material.clone();
    if(!Array.isArray(o.material)&&o.material.emissive){o.material.emissive.set('#fbbf24');o.material.emissiveIntensity=.35}
  });
}
const PIXEL_GRID={x0:-6.0,zTop:15.0,step:0.5,cols:28,rows:104};
function getWarehouseObstacles(){
  const obs=[
    {x0:-6.0,x1:-4.8,z0:5.24,z1:5.46,pad:0.16},
    {x0:-2.8,x1:8.0,z0:5.24,z1:5.46,pad:0.16},
    {x0:-6.0,x1:3.15,z0:-24.91,z1:-24.69,pad:0.16},
    {x0:4.45,x1:8.0,z0:-24.91,z1:-24.69,pad:0.16},
    {x0:4.33,x1:4.57,z0:-24.80,z1:-23.50,pad:0.14},
    {x0:3.10,x1:6.02,z0:-10.40,z1:-8.40,pad:0.16}
  ];
  for(const r of racks){
    const hx=(r.axis==='x'?r.len:r.depth)/2,hz=(r.axis==='x'?r.depth:r.len)/2;
    obs.push({x0:r.x-hx,x1:r.x+hx,z0:r.z-hz,z1:r.z+hz,pad:0.14});
  }
  return obs;
}
function cellCenter(cx,rz){
  return{x:PIXEL_GRID.x0+(cx+0.5)*PIXEL_GRID.step,z:PIXEL_GRID.zTop-(rz+0.5)*PIXEL_GRID.step};
}
function worldToCell(x,z){
  const cx=Math.max(1,Math.min(PIXEL_GRID.cols-2,Math.floor((x-PIXEL_GRID.x0)/PIXEL_GRID.step)));
  const rz=Math.max(1,Math.min(PIXEL_GRID.rows-2,Math.floor((PIXEL_GRID.zTop-z)/PIXEL_GRID.step)));
  return[cx,rz];
}
function isPointBlocked(x,z,obs){
  if(x<-5.55||x>7.55||z<-36.55||z>14.55)return true;
  for(const o of obs){
    if(x>=o.x0-o.pad&&x<=o.x1+o.pad&&z>=o.z0-o.pad&&z<=o.z1+o.pad)return true;
  }
  return false;
}
function buildNavGrid(obs){
  const {cols,rows}=PIXEL_GRID;
  const blocked=new Uint8Array(cols*rows);
  for(let rz=0;rz<rows;rz++){
    for(let cx=0;cx<cols;cx++){
      const {x,z}=cellCenter(cx,rz);
      if(isPointBlocked(x,z,obs))blocked[rz*cols+cx]=1;
    }
  }
  return{cols,rows,blocked};
}
function snapGridCell(x,z,grid){
  const [cx,rz]=worldToCell(x,z);
  if(!grid.blocked[rz*grid.cols+cx])return[cx,rz];
  for(let rad=1;rad<=8;rad++){
    for(let dz=-rad;dz<=rad;dz++){
      for(let dx=-rad;dx<=rad;dx++){
        if(Math.abs(dx)!==rad&&Math.abs(dz)!==rad)continue;
        const nx=cx+dx,nz=rz+dz;
        if(nx>=0&&nx<grid.cols&&nz>=0&&nz<grid.rows&&!grid.blocked[nz*grid.cols+nx])return[nx,nz];
      }
    }
  }
  return[cx,rz];
}
function findPixelPath(start,goal,grid){
  const [sx,sz]=snapGridCell(start.x,start.z,grid);
  const [gx,gz]=snapGridCell(goal.x,goal.z,grid);
  const totalStates=grid.cols*grid.rows*4;
  const gScore=new Float32Array(totalStates).fill(Infinity);
  const cameFrom=new Int32Array(totalStates).fill(-1);
  const closed=new Uint8Array(totalStates);
  const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
  const heap=[];
  const push=(state,f)=>{
    heap.push([state,f]);
    let i=heap.length-1;
    while(i>0){
      const p=(i-1)>>1;
      if(heap[p][1]<=heap[i][1])break;
      [heap[p],heap[i]]=[heap[i],heap[p]];
      i=p;
    }
  };
  const pop=()=>{
    const top=heap[0],last=heap.pop();
    if(heap.length){
      heap[0]=last;
      let i=0;
      while(true){
        let l=i*2+1,r=l+1,m=i;
        if(l<heap.length&&heap[l][1]<heap[m][1])m=l;
        if(r<heap.length&&heap[r][1]<heap[m][1])m=r;
        if(m===i)break;
        [heap[i],heap[m]]=[heap[m],heap[i]];
        i=m;
      }
    }
    return top;
  };
  const h=(cx,rz)=>Math.abs(gx-cx)+Math.abs(gz-rz);
  const startCell=sz*grid.cols+sx;
  for(let d=0;d<4;d++){
    const s=startCell*4+d;
    gScore[s]=0;
    push(s,h(sx,sz));
  }
  let endState=-1;
  while(heap.length){
    const [cur]=pop();
    if(closed[cur])continue;
    closed[cur]=1;
    const cell=(cur/4)|0,dir=cur%4;
    const cx=cell%grid.cols,cz=(cell/grid.cols)|0;
    if(cx===gx&&cz===gz){endState=cur;break}
    for(let nd=0;nd<4;nd++){
      const [dx,dz]=dirs[nd];
      const nx=cx+dx,nz=cz+dz;
      if(nx<0||nx>=grid.cols||nz<0||nz>=grid.rows)continue;
      const nCell=nz*grid.cols+nx;
      if(grid.blocked[nCell])continue;
      const nState=nCell*4+nd;
      if(closed[nState])continue;
      const ng=gScore[cur]+1+(nd!==dir?0.35:0);
      if(ng<gScore[nState]){
        cameFrom[nState]=cur;
        gScore[nState]=ng;
        push(nState,ng+h(nx,nz));
      }
    }
  }
  if(endState===-1)return null;
  const cells=[];
  let cur=endState;
  while(cur!==-1){
    const cell=(cur/4)|0;
    const cx=cell%grid.cols,cz=(cell/grid.cols)|0;
    const {x,z}=cellCenter(cx,cz);
    cells.push(new THREE.Vector3(x,.028,z));
    cur=cameFrom[cur];
  }
  cells.reverse();
  return cells;
}
function getApproachCandidates(r,item){
  const hx=(r.axis==='x'?r.len:r.depth)/2,hz=(r.axis==='x'?r.depth:r.len)/2,off=0.55;
  const faces=[],ends=[];
  if(r.axis==='z'){
    const front={x:r.x+hx+off,z:r.z};
    const back={x:r.x-hx-off,z:r.z};
    if(item?.face==='sau')faces.push(back,front);else faces.push(front,back);
    ends.push({x:r.x,z:r.z+hz+off},{x:r.x,z:r.z-hz-off});
  }else{
    const front={x:r.x,z:r.z+hz+off};
    const back={x:r.x,z:r.z-hz-off};
    if(item?.face==='sau')faces.push(back,front);else faces.push(front,back);
    ends.push({x:r.x-hx-off,z:r.z},{x:r.x+hx+off,z:r.z});
  }
  return{faces,ends};
}
function routePoints(r,item){
  const start={x:3.75,z:14.25};
  const obs=getWarehouseObstacles(),grid=buildNavGrid(obs);
  const {faces,ends}=getApproachCandidates(r,item);
  const tryGroup=group=>{
    let best=null,bestGoal=null,bestScore=Infinity;
    for(const c of group){
      if(isPointBlocked(c.x,c.z,obs))continue;
      const path=findPixelPath(start,c,grid);
      if(!path)continue;
      const score=path.length;
      if(score<bestScore){
        bestScore=score;best=path;bestGoal=c;
        if(item?.face&&c===group[0])break;
      }
    }
    return best?{points:best,goal:bestGoal}:null;
  };
  const faceRes=tryGroup(faces);
  if(faceRes)return faceRes;
  const endRes=tryGroup(ends);
  if(endRes)return endRes;
  return null;
}
function buildSmoothCurvePath(pts){
  if(pts.length<2)return null;
  const corners=[pts[0]];
  for(let i=1;i<pts.length-1;i++){
    const dx1=Math.sign(pts[i].x-pts[i-1].x),dz1=Math.sign(pts[i].z-pts[i-1].z);
    const dx2=Math.sign(pts[i+1].x-pts[i].x),dz2=Math.sign(pts[i+1].z-pts[i].z);
    if(dx1!==dx2||dz1!==dz2)corners.push(pts[i]);
  }
  corners.push(pts[pts.length-1]);
  const cp=new THREE.CurvePath();
  if(corners.length===2){
    cp.add(new THREE.LineCurve3(corners[0].clone(),corners[1].clone()));
    return cp;
  }
  let cur=corners[0].clone();
  for(let i=1;i<corners.length-1;i++){
    const corner=corners[i],next=corners[i+1];
    const v1=cur.clone().sub(corner),v2=next.clone().sub(corner);
    const d1=v1.length(),d2=v2.length();
    if(d1<0.05||d2<0.05)continue;
    v1.normalize();v2.normalize();
    const r=Math.min(0.85,d1*0.42,d2*0.42);
    const p1=corner.clone().addScaledVector(v1,r),p2=corner.clone().addScaledVector(v2,r);
    if(cur.distanceTo(p1)>0.02)cp.add(new THREE.LineCurve3(cur,p1));
    cp.add(new THREE.QuadraticBezierCurve3(p1,corner.clone(),p2));
    cur=p2;
  }
  const end=corners[corners.length-1].clone();
  if(cur.distanceTo(end)>0.02)cp.add(new THREE.LineCurve3(cur,end));
  return cp;
}
function buildRibbonGeometry(pts,width,y,tileLen=0.85){
  const clean=[pts[0]];
  for(let i=1;i<pts.length;i++){
    if(pts[i].distanceTo(clean[clean.length-1])>0.015)clean.push(pts[i]);
  }
  if(clean.length<2)return new THREE.BufferGeometry();
  const pos=[],uvs=[],idx=[],half=width/2;
  let dist=0;
  for(let i=0;i<clean.length;i++){
    if(i>0)dist+=clean[i].distanceTo(clean[i-1]);
    const tPrev=i>0?clean[i].clone().sub(clean[i-1]).setY(0).normalize():null;
    const tNext=i<clean.length-1?clean[i+1].clone().sub(clean[i]).setY(0).normalize():null;
    let nx,nz,scale=1;
    if(tPrev&&tNext){
      const n1x=-tPrev.z,n1z=tPrev.x,n2x=-tNext.z,n2z=tNext.x;
      const mx=n1x+n2x,mz=n1z+n2z,ml=Math.hypot(mx,mz);
      if(ml>0.001){nx=mx/ml;nz=mz/ml;scale=Math.min(1.4,1/Math.max(0.5,nx*n1x+nz*n1z))}
      else{nx=n1x;nz=n1z}
    }else{
      const t=tNext||tPrev;
      nx=-t.z;nz=t.x;
    }
    const u=dist/tileLen;
    pos.push(clean[i].x+nx*half*scale,y,clean[i].z+nz*half*scale);
    pos.push(clean[i].x-nx*half*scale,y,clean[i].z-nz*half*scale);
    uvs.push(u,0,u,1);
    if(i<clean.length-1){
      const b=i*2;
      idx.push(b,b+2,b+1,b+1,b+2,b+3);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
function createGlowBandTexture(){
  const c=document.createElement('canvas');
  c.width=64;c.height=128;
  const ctx=c.getContext('2d');
  const g=ctx.createLinearGradient(0,0,0,128);
  g.addColorStop(0,'rgba(14,165,233,0)');
  g.addColorStop(0.28,'rgba(34,211,238,0.16)');
  g.addColorStop(0.5,'rgba(103,232,249,0.34)');
  g.addColorStop(0.72,'rgba(34,211,238,0.16)');
  g.addColorStop(1,'rgba(14,165,233,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,64,128);
  const tex=new THREE.CanvasTexture(c);
  tex.wrapS=THREE.RepeatWrapping;tex.wrapT=THREE.ClampToEdgeWrapping;tex.colorSpace=THREE.SRGBColorSpace;
  return tex;
}
function createSleekChevronTexture(){
  const c=document.createElement('canvas');
  c.width=256;c.height=128;
  const ctx=c.getContext('2d');
  const bg=ctx.createLinearGradient(0,0,0,128);
  bg.addColorStop(0,'rgba(56,189,248,0)');
  bg.addColorStop(0.10,'rgba(125,211,252,0.85)');
  bg.addColorStop(0.18,'rgba(14,165,233,0.34)');
  bg.addColorStop(0.5,'rgba(6,182,212,0.48)');
  bg.addColorStop(0.82,'rgba(14,165,233,0.34)');
  bg.addColorStop(0.90,'rgba(125,211,252,0.85)');
  bg.addColorStop(1,'rgba(56,189,248,0)');
  ctx.fillStyle=bg;ctx.fillRect(0,0,256,128);
  for(const cx of [64,192]){
    const grad=ctx.createLinearGradient(cx-44,0,cx+24,0);
    grad.addColorStop(0,'rgba(255,255,255,0)');
    grad.addColorStop(0.6,'rgba(224,242,254,0.85)');
    grad.addColorStop(1,'rgba(255,255,255,0.98)');
    ctx.strokeStyle=grad;
    ctx.lineWidth=11;
    ctx.lineCap='round';
    ctx.lineJoin='round';
    ctx.beginPath();
    ctx.moveTo(cx-24,34);
    ctx.lineTo(cx+18,64);
    ctx.lineTo(cx-24,94);
    ctx.stroke();
  }
  const tex=new THREE.CanvasTexture(c);
  tex.wrapS=THREE.RepeatWrapping;tex.wrapT=THREE.ClampToEdgeWrapping;tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  return tex;
}
function createRadialGlowTexture(inner='rgba(103,232,249,0.95)',mid='rgba(34,211,238,0.35)'){
  const c=document.createElement('canvas');
  c.width=128;c.height=128;
  const ctx=c.getContext('2d');
  const g=ctx.createRadialGradient(64,64,2,64,64,62);
  g.addColorStop(0,inner);
  g.addColorStop(0.35,mid);
  g.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace;
  return tex;
}
function createTechRingTexture(color='#67e8f9'){
  const c=document.createElement('canvas');
  c.width=256;c.height=256;
  const ctx=c.getContext('2d');
  ctx.translate(128,128);
  ctx.strokeStyle=color;
  ctx.lineCap='round';
  ctx.lineWidth=8;
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2;
    ctx.beginPath();ctx.arc(0,0,104,a+0.14,a+Math.PI/2-0.14);ctx.stroke();
  }
  ctx.lineWidth=3.5;
  ctx.globalAlpha=0.7;
  ctx.beginPath();ctx.arc(0,0,82,0,Math.PI*2);ctx.stroke();
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  return tex;
}
function createBeamFadeTexture(){
  const c=document.createElement('canvas');
  c.width=64;c.height=128;
  const ctx=c.getContext('2d');
  const g=ctx.createLinearGradient(0,0,0,128);
  g.addColorStop(0,'rgba(56,189,248,0)');
  g.addColorStop(0.65,'rgba(56,189,248,0.10)');
  g.addColorStop(1,'rgba(125,211,252,0.34)');
  ctx.fillStyle=g;ctx.fillRect(0,0,64,128);
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace;
  return tex;
}
function addFloatingBeacon(x,y,z,horizontal=false){
  const pin=new THREE.Group();
  const s=new THREE.Shape();
  s.moveTo(0,0);
  s.lineTo(0.13,0.19);
  s.lineTo(0.045,0.16);
  s.lineTo(0.045,0.38);
  s.lineTo(-0.045,0.38);
  s.lineTo(-0.045,0.16);
  s.lineTo(-0.13,0.19);
  s.closePath();
  const bladeGeo=new THREE.ExtrudeGeometry(s,{depth:0.036,bevelEnabled:true,bevelThickness:0.012,bevelSize:0.010,bevelSegments:2});
  bladeGeo.translate(0,0,-0.018);
  const pinMat=new THREE.MeshStandardMaterial({color:'#fde047',emissive:'#f59e0b',emissiveIntensity:0.95,roughness:0.18,metalness:0.35});
  const b1=new THREE.Mesh(bladeGeo,pinMat);
  const b2=new THREE.Mesh(bladeGeo,pinMat);
  b2.rotation.y=Math.PI/2;
  pin.add(b1,b2);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:createRadialGlowTexture('rgba(254,240,138,0.85)','rgba(251,191,36,0.32)'),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
  halo.position.y=0.22;halo.scale.set(0.75,0.75,1);
  pin.add(halo);
  if(horizontal)pin.rotation.z=-Math.PI/2;
  pin.position.set(x,y,z);
  routeGroup.add(pin);
  return{pin,baseX:x,baseY:y,horizontal};
}
function drawRoute(r,item,box){
  clearRoute();
  let boxPos=null;
  if(box){boxPos=new THREE.Vector3();box.getWorldPosition(boxPos)}
  const route=routePoints(r,item);
  if(!route||route.points.length<2){toast('Chưa tìm được lối đi phù hợp đến kệ này.');return}
  const curvePath=buildSmoothCurvePath(route.points);
  if(!curvePath)return;
  const totalLen=curvePath.getLength();
  const pts=curvePath.getSpacedPoints(Math.max(24,Math.round(totalLen*6)));
  const glowTex=createGlowBandTexture();
  routeGroup.add(new THREE.Mesh(buildRibbonGeometry(pts,0.92,0.020,1.0),new THREE.MeshBasicMaterial({map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})));
  const chevronTex=createSleekChevronTexture();
  routeGroup.add(new THREE.Mesh(buildRibbonGeometry(pts,0.34,0.028,0.85),new THREE.MeshBasicMaterial({map:chevronTex,transparent:true,depthWrite:false,side:THREE.DoubleSide})));
  const orbTex=createRadialGlowTexture('rgba(255,255,255,0.95)','rgba(56,189,248,0.55)');
  const orbGeo=new THREE.PlaneGeometry(0.28,0.28);
  const orbCount=Math.max(4,Math.min(10,Math.round(totalLen/2.2)));
  const orbs=[];
  for(let i=0;i<orbCount;i++){
    const m=new THREE.MeshBasicMaterial({map:orbTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
    const mesh=new THREE.Mesh(orbGeo,m);
    mesh.rotation.x=-Math.PI/2;
    routeGroup.add(mesh);
    orbs.push({mesh,offset:i/orbCount});
  }
  const startPt=pts[0],endPt=pts[pts.length-1];
  const startGlow=new THREE.Mesh(new THREE.PlaneGeometry(0.95,0.95),new THREE.MeshBasicMaterial({map:createRadialGlowTexture(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  startGlow.rotation.x=-Math.PI/2;startGlow.position.set(startPt.x,0.024,startPt.z);routeGroup.add(startGlow);
  const startRing=new THREE.Mesh(new THREE.PlaneGeometry(0.56,0.56),new THREE.MeshBasicMaterial({map:createTechRingTexture('#7dd3fc'),transparent:true,depthWrite:false,side:THREE.DoubleSide}));
  startRing.rotation.x=-Math.PI/2;startRing.position.set(startPt.x,0.032,startPt.z);routeGroup.add(startRing);
  const startPulseMat=new THREE.MeshBasicMaterial({color:'#38bdf8',transparent:true,opacity:0.85,side:THREE.DoubleSide,depthWrite:false});
  const startPulse=new THREE.Mesh(new THREE.RingGeometry(0.18,0.23,32),startPulseMat);
  startPulse.rotation.x=-Math.PI/2;startPulse.position.set(startPt.x,0.033,startPt.z);routeGroup.add(startPulse);
  const targetGlow=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.15),new THREE.MeshBasicMaterial({map:createRadialGlowTexture('rgba(253,224,71,0.75)','rgba(34,211,238,0.35)'),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  targetGlow.rotation.x=-Math.PI/2;targetGlow.position.set(endPt.x,0.025,endPt.z);routeGroup.add(targetGlow);
  const targetRing=new THREE.Mesh(new THREE.PlaneGeometry(0.76,0.76),new THREE.MeshBasicMaterial({map:createTechRingTexture('#fde047'),transparent:true,depthWrite:false,side:THREE.DoubleSide}));
  targetRing.rotation.x=-Math.PI/2;targetRing.position.set(endPt.x,0.034,endPt.z);routeGroup.add(targetRing);
  const beamMat=new THREE.MeshBasicMaterial({map:createBeamFadeTexture(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const beamMesh=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.34,1.25,32,1,true),beamMat);
  beamMesh.position.set(endPt.x,0.65,endPt.z);routeGroup.add(beamMesh);
  let beacon=null,cageMat=null;
  if(box&&boxPos){
    const bb=new THREE.Box3().setFromObject(box),size=new THREE.Vector3(),center=new THREE.Vector3();
    bb.getSize(size);bb.getCenter(center);
    const cageGeo=new THREE.BoxGeometry(size.x+0.06,size.y+0.06,size.z+0.06);
    cageMat=new THREE.LineBasicMaterial({color:'#fef08a',transparent:true,opacity:0.95});
    const cage=new THREE.LineSegments(new THREE.EdgesGeometry(cageGeo),cageMat);
    cage.position.copy(center);routeGroup.add(cage);
    const shell=new THREE.Mesh(cageGeo,new THREE.MeshBasicMaterial({color:'#fbbf24',transparent:true,opacity:0.20,depthWrite:false}));
    shell.position.copy(center);routeGroup.add(shell);
    beacon=addFloatingBeacon(bb.max.x+0.18,center.y,center.z,true);
  }else{
    const hx=(r.axis==='x'?r.len:r.depth)/2,hz=(r.axis==='x'?r.depth:r.len)/2;
    const baseGeo=new THREE.PlaneGeometry(hx*2+0.36,hz*2+0.36);
    cageMat=new THREE.LineBasicMaterial({color:'#fde047',transparent:true,opacity:0.9});
    const foot=new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo),cageMat);
    foot.rotation.x=-Math.PI/2;foot.position.set(r.x,0.032,r.z);routeGroup.add(foot);
    const bx=route.goal?(endPt.x*0.35+r.x*0.65):r.x,bz=route.goal?(endPt.z*0.35+r.z*0.65):r.z;
    const rackTop=new THREE.Box3().setFromObject(r.group).max.y;
    beacon=addFloatingBeacon(bx,rackTop+0.25,bz,false);
  }
  routeAnimState={chevronTex,curvePath,totalLen,orbs,startRing,startPulse,startPulseMat,targetRing,beacon,cageMat};
}
function showItem(item){
  const r=rackFor(item);
  if(!r){toast('Mặt hàng chưa được gán vào dãy kệ.');return}
  selectedItem=item;
  restoreRackColors();
  renderItems();
  $('statline').textContent=`${item.code} · ${locationText(item)}`;
  focusRack(r);
  let matchedBox=null;
  if(r.id==='A01'||r.id==='X02'){
    const col=Number(item.bin),row=Number(item.binRow),level=levelNumber(item.level);
    if(Number.isInteger(col)&&col>=1&&col<=(r.id==='A01'?13:4)&&Number.isInteger(row)&&row>=1&&row<=4&&Number.isInteger(level)&&level>=(r.id==='A01'?2:4)&&level<=4){
      matchedBox=r.group.children.find(o=>o.userData.location?.level===level&&o.userData.location?.column===col&&o.userData.location?.row===5-row)||null;
      if(matchedBox){
        matchedBox.userData.baseMaterial=matchedBox.material;
        matchedBox.material=matchedBox.material.clone();
        matchedBox.material.emissive.set('#ffb300');
        matchedBox.material.emissiveIntensity=1.2;
        matchedBox.material.color.set('#ffdc63');
        highlightedBox=matchedBox;
        toast(`Đến ${locationText(item)}`);
      }else{
        toast('Không tìm thấy hộp tương ứng trên mô hình.');
      }
    }else{
      toast('Chưa đủ vị trí: hãy nhập tầng 2–4, cột 1–13 và hộp 1–4.');
    }
  }else if(r.id==='C04'&&[4,5].includes(levelNumber(item.level))){
    const col=Number(item.bin),level=levelNumber(item.level),row=level===4?Number(item.binRow):item.binRow;
    matchedBox=r.group.children.find(o=>o.userData.location?.level===level&&o.userData.location?.column===col&&o.userData.location?.row===row)||null;
    if(matchedBox){matchedBox.userData.baseMaterial=matchedBox.material;matchedBox.material=matchedBox.material.clone();matchedBox.material.opacity=.3;matchedBox.material.emissive.set('#ffb300');matchedBox.material.emissiveIntensity=1.2;matchedBox.material.color.set('#ffdc63');highlightedBox=matchedBox;toast(`Đến ${locationText(item)}`)}else toast('Chưa đủ thông tin tầng, cột hoặc hộp của kệ K.');
  }else{
    toast('Đã đến dãy kệ.');
  }
  drawRoute(r,item,matchedBox);
}
function updateLevelLabels(){const isU=rackId(form.elements.rack.value)==='A01';for(const o of form.elements.level.options){if(!o.value)continue;o.textContent=isU?'U'+o.value:'Tầng '+o.value;o.hidden=isU&&o.value==='6'}}
function openEditor(item){editor.hidden=false;currentEditCode=item?.code||null;$('editorTitle').textContent=item?'Sửa mặt hàng':'Thêm mặt hàng';form.elements.code.value=item?.code||'';form.elements.code.readOnly=!!item;form.elements.name.value=item?.name||'';form.elements.quantity.value=item?.quantity??'';form.elements.minStock.value=item?.minStock??'';form.elements.maxStock.value=item?.maxStock??'';form.elements.rack.value=rackId(item?.rack)==='A01'?'KỆ U VẬT TƯ PHỤ':(rackId(item?.rack)||'');updateLevelLabels();form.elements.level.value=item?.level?String(levelNumber(item.level)):'';form.elements.bin.value=item?.bin||'';form.elements.face.value=item?.face||'';form.elements.binRow.value=item?.binRow||'';editor.scrollIntoView({behavior:'smooth',block:'nearest'})}
for(const r of racks){const o=document.createElement('option');o.value=r.id==='A01'?'KỆ U VẬT TƯ PHỤ':r.id;o.textContent=`${rackDisplay(r.id)}`;$('rackSelect').append(o)}
for(const section of ['Khúc 1','Khúc 2','Kho lạnh · Khúc 3']){const group=document.createElement('optgroup');group.label=section;for(const r of racks.filter(r=>r.section===section)){const o=document.createElement('option');o.value=r.id;o.textContent='Kệ '+rackDisplay(r.id);group.append(o)}$('rackFilter').append(group)}
function updateRackFilter(){const id=$('rackFilter').value,select=$('levelFilter');select.replaceChildren(new Option('Tất cả tầng',''));select.disabled=!id||id==='__unassigned';if(!select.disabled){const max=id==='X01'?6:id==='X02'?4:5;for(let n=1;n<=max;n++)select.add(new Option(id==='A01'?'U'+n:'Tầng '+n,String(n)));select.add(new Option('Chưa gán tầng','__unassigned'))}$('boxDetails').hidden=true;results.hidden=false;$('statline').hidden=false;renderItems()}
$('rackFilter').addEventListener('change',updateRackFilter);$('levelFilter').addEventListener('change',()=>{$('boxDetails').hidden=true;results.hidden=false;$('statline').hidden=false;renderItems()});
form.elements.rack.addEventListener('change',()=>{updateLevelLabels();if(rackId(form.elements.rack.value)==='A01'&&form.elements.level.value==='6')form.elements.level.value=''});search.addEventListener('input',renderItems);$('addItem').onclick=()=>{openEditor(null);const id=$('rackFilter').value;if(id&&id!=='__unassigned'){form.elements.rack.value=id==='A01'?'KỆ U VẬT TƯ PHỤ':id;updateLevelLabels();const level=$('levelFilter').value;if(level&&level!=='__unassigned')form.elements.level.value=level}};$('cancelEdit').onclick=()=>{editor.hidden=true;currentEditCode=null};form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),code=String(d.get('code')).trim(),item={...(items.find(i=>i.code===currentEditCode)||{}),code,name:String(d.get('name')).trim(),quantity:String(d.get('quantity')).trim()===''?null:Math.max(0,Number(d.get('quantity'))||0),minStock:String(d.get('minStock')).trim()===''?null:Number(d.get('minStock')),maxStock:String(d.get('maxStock')).trim()===''?null:Number(d.get('maxStock')),rack:String(d.get('rack')),level:d.get('level')?(rackId(String(d.get('rack')))==='A01'?'U'+d.get('level'):Number(d.get('level'))):null,bin:String(d.get('bin')).trim(),face:String(d.get('face')),binRow:String(d.get('binRow'))};let deleted;try{deleted=JSON.parse(localStorage.getItem(deletedKey)||'[]');if(Array.isArray(deleted))localStorage.setItem(deletedKey,JSON.stringify(deleted.filter(v=>v.toLowerCase()!==code.toLowerCase())))}catch{}const idx=items.findIndex(i=>i.code===currentEditCode||i.code.toLowerCase()===code.toLowerCase());if(idx>=0)items[idx]=item;else items.unshift(item);saveItems();editor.hidden=true;search.value=code;renderItems();toast(`Đã lưu ${code}`)};
results.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;const i=items.find(x=>x.code===b.dataset.code);if(!i)return;if(b.dataset.action==='route')showItem(i);if(b.dataset.action==='edit')openEditor(i);if(b.dataset.action==='delete'){if(sharedItems.some(x=>x.code===i.code)){let deleted;try{deleted=JSON.parse(localStorage.getItem(deletedKey)||'[]');if(!Array.isArray(deleted))deleted=[]}catch{deleted=[]}if(!deleted.includes(i.code))deleted.push(i.code);localStorage.setItem(deletedKey,JSON.stringify(deleted))}items=items.filter(x=>x.code!==i.code);if(selectedItem?.code===i.code){selectedItem=null;clearRoute();restoreRackColors()}saveItems()}});
$('addItem').disabled=true;renderItems();
const {focusRack, updateCameraFlight} = taoDieuKhienCamera({THREE, camera, controls, canvas, racks, rackRegistry, toast, walls});
khoiTaoTuongTacHop({THREE,canvas,camera,drawers:demoDrawers,smallRack,rackK,getItems:()=>items,rackId,levelNumber,onShowItem:showItem});
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}addEventListener('resize',resize);resize();let lastAnimTime=performance.now();
function animate(){
  requestAnimationFrame(animate);
  const now=performance.now(),dt=Math.min(0.05,(now-lastAnimTime)/1000),t=now/1000;
  lastAnimTime=now;
  if(highlightedBox)highlightedBox.material.emissiveIntensity=0.7+1.3*(0.5+0.5*Math.sin(now/220));
  if(routeAnimState){
    routeAnimState.chevronTex.offset.x-=dt*2.2;
    const speed=Math.max(0.14,2.8/Math.max(4,routeAnimState.totalLen));
    for(const o of routeAnimState.orbs){
      const u=(t*speed+o.offset)%1;
      const p=routeAnimState.curvePath.getPointAt(u);
      o.mesh.position.set(p.x,0.036,p.z);
      const fade=Math.sin(u*Math.PI);
      o.mesh.material.opacity=0.25+0.75*fade;
    }
    routeAnimState.startRing.rotation.z=t*0.9;
    routeAnimState.targetRing.rotation.z=-t*1.1;
    const pulse=(t*0.75)%1;
    routeAnimState.startPulse.scale.setScalar(1+pulse*1.7);
    routeAnimState.startPulseMat.opacity=(1-pulse)*0.85;
    if(routeAnimState.beacon){
      const b=routeAnimState.beacon;
      if(b.horizontal){
        b.pin.position.x=b.baseX+Math.sin(t*4.2)*0.07;
      }else{
        b.pin.position.y=b.baseY+Math.sin(t*3.6)*0.12;
        b.pin.rotation.y=t*1.3;
      }
    }
    if(routeAnimState.cageMat)routeAnimState.cageMat.opacity=0.55+0.45*(0.5+0.5*Math.sin(t*4.5));
  }
  updateCameraFlight();
  controls.update();
  renderer.render(scene,camera);
}

animate();
loadItems();
