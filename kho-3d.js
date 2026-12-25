import {themKhayMo} from './ke-hang.js?v=rack-r4-new-105';
import {taoHopKeDD} from './mo-hinh-ke/ke-dd.js?v=pt1-complete-055';
import {taoHopKeM} from './mo-hinh-ke/ke-m.js?v=m4-bon-hop';
import {taoHopE3,taoHopE4} from './mo-hinh-ke/ke-e.js?v=v3-complete-1';
import {taoHopFP2,taoHopFP3,taoHopFT1,taoHopFT2,taoHopFT3} from './mo-hinh-ke/ke-f.js?v=v3-complete-1';
import {taoHopHP4} from './mo-hinh-ke/ke-h.js?v=2';
import {taoHopGP1,taoHopGP2,taoHopGP3,taoHopGT1,taoHopGT2,taoHopGT3} from './mo-hinh-ke/ke-g.js?v=12';
import {taoHopKeL} from './mo-hinh-ke/ke-l.js?v=6';
import {taoHopKeV} from './mo-hinh-ke/ke-v.js?v=v4-nua-dau';
import {taoHopKeU} from './mo-hinh-ke/ke-u.js?v=u1-gray-center-3';
import {taoHopKeNho} from './mo-hinh-ke/ke-nho.js?v=2';
import {taoHopKeX} from './mo-hinh-ke/ke-x.js?v=9';
import {taoKhayKeI} from './mo-hinh-ke/ke-i.js?v=so0-1';
import {taoHopKeK} from './mo-hinh-ke/ke-k.js?v=so0-1';
import {khoiTaoTuongTacHop} from './tuong-tac-hop.js?v=rack-r4-new-105';
import { taoDieuKhienCamera } from './dieu-khien-camera.js?v=rack-r-camera-1';
import {taoKeHang} from './ke-hang.js?v=rack-r4-new-105';
import {demoItems} from './du-lieu-mau.js';

import * as THREE from 'three';import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const canvas=document.querySelector('#view'),scene=new THREE.Scene();scene.background=new THREE.Color('#eef2f5');scene.fog=new THREE.Fog('#eef2f5',45,95);
const camera=new THREE.PerspectiveCamera(42,innerWidth/Math.max(1,innerHeight-54),.1,150);camera.position.set(20,24,28);
const mobileGraphics=matchMedia('(pointer: coarse)').matches;const renderer=new THREE.WebGLRenderer({canvas,antialias:!mobileGraphics});renderer.setPixelRatio(Math.min(devicePixelRatio,mobileGraphics?1:2));renderer.shadowMap.enabled=!mobileGraphics;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
const viewStatus=document.getElementById('viewStatus');
canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();if(viewStatus){viewStatus.hidden=false;viewStatus.textContent='Mô hình đang khôi phục hiển thị…'}});
canvas.addEventListener('webglcontextrestored',()=>{resize();if(viewStatus)viewStatus.hidden=true});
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
  tex.repeat.set(14/0.5,58.90/0.5);
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.anisotropy=8;
  return tex;
}
const mat=(c,r=.82)=>new THREE.MeshStandardMaterial({color:c,roughness:r});const floorMat=new THREE.MeshStandardMaterial({map:createFloorPixelTexture(),roughness:.85}),wallMat=mat('#e8dfcf'),steel=mat('#174f7a'),beam=mat('#2472a6'),binMat=mat('#315bcb'),dark=mat('#172d48'),boxMat=mat('#b99669'),deskMat=mat('#c99350');
const floor=new THREE.Mesh(new THREE.BoxGeometry(15.4,.18,58.90),floorMat);floor.position.set(1,-.1,-15.95);floor.receiveShadow=true;scene.add(floor);
// Ba khúc theo chiều dài kho, tách rõ bằng hai vạch ngang trên sàn như sơ đồ tay.
const walls=new THREE.Group();scene.add(walls);
const sectionLineMat=new THREE.MeshStandardMaterial({color:'#d5c3a4',roughness:.9});for(const z of [-29.80,5.35]){const parts=z<0?[[-1.775,9.85],[6.575,4.25]]:[[-5.75,1.9],[2.95,11.5]];for(const [x,w] of parts){const wallSeg=new THREE.Mesh(new THREE.BoxGeometry(w,4.0,.08),wallMat);wallSeg.position.set(x,2.0,z);wallSeg.castShadow=true;wallSeg.receiveShadow=true;walls.add(wallSeg)}}
function wall(x,y,z,w,h,d){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wallMat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;walls.add(m)}
// End walls and side wall sections with realistic door gaps
wall(-6.6,2.1,-29.25,.22,4.2,32.30);wall(-6.6,2.1,0.90,.22,4.2,25.20);wall(8.6,2.1,-15.95,.22,4.2,58.90);wall(1,2.1,-45.30,15.4,4.2,.22);wall(-2.25,2.1,13.40,8.9,4.2,.22);wall(6.85,2.1,13.40,3.7,4.2,.22);
// doorway openings are shown by outlined gray door panels in their marked approximate places
function door(x,z,rot=0){const g=new THREE.Group();const panel=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.3,.08),mat('#9ca9b7'));panel.position.set(.65,1.15,0);panel.castShadow=true;g.add(panel);const frame=new THREE.Mesh(new THREE.BoxGeometry(1.42,2.42,.12),dark);frame.position.set(.65,1.21,0);frame.material=mat('#647488');g.add(frame);g.position.set(x,0,z);g.rotation.y=rot;scene.add(g)}
// rack builder: five shelves, twin rows of blue open-front parts bins each level
const {rackRegistry,rack}=taoKeHang({THREE,scene,steel,beam,binMat,dark,boxMat,mat});
// Bố cục bám sơ đồ tay: ba đoạn nối tiếp dọc kho; các kệ ngang ngắn, không tạo các lối kệ dài song song.
// KHÚC 1 · Diện tích vừa phải (nới dài thêm 1.5m so với bản nén), 3 kệ U, S, T thoáng và cân đối.
rack(-5.35,8.35,5.4,1.10,'z',10);rack(2.50,6.05,5.4,1.10,'x',10,{style:'frame',levels:5,roof:true,rail:false});rack(-1.85,12.10,5.4,1.10,'x',10,{style:'frame',levels:5,roof:true,rail:false});
// Hộp nhựa minh họa theo ảnh: tầng 2, 3, 4, tính từ dưới lên.
const demoDrawers=rackRegistry[0],drawerWhite=mat('#edece4'),drawerColors=['#a6c7bd','#d4b2b4','#a9c7d0','#b8bcb6'],drawerLabel=mat('#e4c568'),drawerHandle=mat('#a5aeb1');
taoHopKeU({THREE,demoDrawers,mat,drawerWhite,drawerColors,drawerLabel,drawerHandle});
// KHÚC 2 · Kéo dài ra, chia làm 2 nửa với bàn máy tính làm trung tâm.
// Nửa trên Khúc 2 (từ bàn hướng về kho lạnh): KỆ A, KỆ B, KỆ C, KỆ D lấy chuẩn 23 ô (8.05m: 12 trái + 11 phải) và KỆ Đ sát vách kho lạnh.
const doubleBinsRacks=[
  rack(-1.875,-15.50,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,customAT:true}),
  rack(-1.875,-18.90,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,emptyGround:true,customBP1:true}),
  rack(-1.875,-22.30,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,customCT3:true,emptyGround:true}),
  rack(-1.875,-25.70,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,emptyGround:true,customDP1:true})
];
// BP1 nửa đầu: tám cặp hộp từ đầu ngoài đến trụ giữa.
const rackB=doubleBinsRacks[1],bp1Pitch=(rackB.userData.len/2-.21)/8,bp1Body=mat('#315bcb');
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'P'};
 const x=rackB.userData.len/2-.12-(column-.5)*bp1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+.57+.10+(2-row)*.225,width:bp1Pitch-.025,front:-.67,back:-.08,body:bp1Body,label:null});
}
// BT1 nửa đầu: tám cặp hộp từ đầu ngoài đến trụ giữa.
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'T'};
 const x=rackB.userData.len/2-.12-(column-.5)*bp1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+.57+.10+(2-row)*.225,width:bp1Pitch-.025,front:.67,back:.08,body:bp1Body,label:null});
}
// BT2 nửa đầu: tám cặp hộp từ đầu ngoài đến trụ giữa.
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'T'};
 const x=rackB.userData.len/2-.12-(column-.5)*bp1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+2*.57+.10+(2-row)*.225,width:bp1Pitch-.025,front:.67,back:.08,body:bp1Body,label:null});
}
// BT2 nửa còn lại: tám cặp hộp từ trụ giữa đến đầu còn lại.
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'T'};
 const x=-.105-(column-8-.5)*bp1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+2*.57+.10+(2-row)*.225,width:bp1Pitch-.025,front:.67,back:.08,body:bp1Body,label:null});
}
// BP2 nửa đầu: tám cặp hộp từ đầu ngoài đến trụ giữa.
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'P'};
 const x=rackB.userData.len/2-.12-(column-.5)*bp1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+2*.57+.10+(2-row)*.225,width:bp1Pitch-.025,front:-.67,back:-.08,body:bp1Body,label:null});
}
// BP3 nửa đầu: 11 cặp hộp từ đầu ngoài đến trụ giữa.
const bp3Pitch=(rackB.userData.len/2-.21)/11;
for(let column=1;column<=11;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'P'};
 const x=rackB.userData.len/2-.12-(column-.5)*bp3Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+3*.57+.10+(2-row)*.225,width:bp3Pitch-.025,front:-.67,back:-.08,body:bp1Body,label:null});
}
// BT3 nửa đầu: 11 cặp hộp từ đầu ngoài đến trụ giữa.
for(let column=1;column<=11;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'T'};
 const x=rackB.userData.len/2-.12-(column-.5)*bp3Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+3*.57+.10+(2-row)*.225,width:bp3Pitch-.025,front:.67,back:.08,body:bp1Body,label:null});
}
// BP1 nửa trong: tám cặp hộp từ trụ giữa đến sát tường.
const bp1InnerPitch=(rackB.userData.len/2-.32)/8;
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'P'};
 const x=-.20-(column-8.5)*bp1InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+.57+.10+(2-row)*.225,width:bp1InnerPitch-.025,front:-.67,back:-.08,body:bp1Body,label:null});
}
// BT1 nửa trong: tám cặp hộp từ trụ giữa đến sát tường.
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'T'};
 const x=-.20-(column-8.5)*bp1InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+.57+.10+(2-row)*.225,width:bp1InnerPitch-.025,front:.67,back:.08,body:bp1Body,label:null});
}
// BP2 nửa trong: tám cặp hộp từ trụ giữa đến sát tường.
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'P'};
 const x=-.20-(column-8.5)*bp1InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+2*.57+.10+(2-row)*.225,width:bp1InnerPitch-.025,front:-.67,back:-.08,body:bp1Body,label:null});
}
// BP3 nửa trong: 12 cặp hộp từ trụ giữa đến sát tường.
const bp3InnerPitch=(rackB.userData.len/2-.32)/12;
for(let column=12;column<=23;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'P'};
 const x=-.20-(column-11.5)*bp3InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+3*.57+.10+(2-row)*.225,width:bp3InnerPitch-.025,front:-.67,back:-.08,body:bp1Body,label:null});
}
// BT3 nửa trong: 12 cặp hộp từ trụ giữa đến sát tường.
for(let column=12;column<=23;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'T'};
 const x=-.20-(column-11.5)*bp3InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(px,py,pz);part.userData.location=location;rackB.add(part)}, {x,base:.28+3*.57+.10+(2-row)*.225,width:bp3InnerPitch-.025,front:.67,back:.08,body:bp1Body,label:null});
}
// CT3: 11 cặp khay đã chụp ở nửa đầu, tính từ đầu kệ đến trụ giữa.
const rackC=doubleBinsRacks[2],ct3Pitch=(rackC.userData.len/2-.21)/11,ct3Body=mat('#315bcb');
for(let column=1;column<=11;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'T'};
 const x=rackC.userData.len/2-.12-(column-.5)*ct3Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+3*.57+.10+(2-row)*.225,width:ct3Pitch-.025,front:.67,back:.08,body:ct3Body,label:null});
}
// CP3: 11 cặp khay từ đầu ngoài đến trụ giữa.
for(let column=1;column<=11;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'P'};
 const x=rackC.userData.len/2-.12-(column-.5)*ct3Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+3*.57+.10+(2-row)*.225,width:ct3Pitch-.025,front:-.67,back:-.08,body:ct3Body,label:null});
}
// CT1 nửa đầu: tám cặp hộp, từ đầu ngoài tới trụ giữa.
const ct1Pitch=(rackC.userData.len/2-.21)/8;
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'T'};
 const x=rackC.userData.len/2-.12-(column-.5)*ct1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+.57+.10+(2-row)*.225,width:ct1Pitch-.025,front:.67,back:.08,body:ct3Body,label:null});
}
// CT1 nửa trong: tám cặp hộp chưa có nhãn.
const ct1InnerPitch=(rackC.userData.len/2-.32)/8;
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'T'};
 const x=-.20-(column-8.5)*ct1InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+.57+.10+(2-row)*.225,width:ct1InnerPitch-.025,front:.67,back:.08,body:ct3Body,label:null});
}
// CP1 nửa đầu: tám cặp khay từ đầu ngoài đến trụ giữa.
const cp1Pitch=(rackC.userData.len/2-.21)/8;
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'P'};
 const x=rackC.userData.len/2-.12-(column-.5)*cp1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+.57+.10+(2-row)*.225,width:cp1Pitch-.025,front:-.67,back:-.08,body:ct3Body,label:null});
}
// CP1 nửa trong: tám cặp khay từ trụ giữa đến sát tường.
const cp1InnerPitch=(rackC.userData.len/2-.32)/8;
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'P'};
 const x=-.20-(column-8.5)*cp1InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+.57+.10+(2-row)*.225,width:cp1InnerPitch-.025,front:-.67,back:-.08,body:ct3Body,label:null});
}
// CT2: mỗi nửa có tám cặp hộp chưa có nhãn.
for(let column=1;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'T'};
 const pitch=column<=8?ct1Pitch:ct1InnerPitch;
 const x=column<=8?rackC.userData.len/2-.12-(column-.5)*pitch:-.20-(column-8.5)*pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+2*.57+.10+(2-row)*.225,width:pitch-.025,front:.67,back:.08,body:ct3Body,label:null});
}
// CP2: tám cặp khay từ đầu ngoài đến trụ giữa.
const cp2Pitch=(rackC.userData.len/2-.21)/8;
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'P'};
 const x=rackC.userData.len/2-.12-(column-.5)*cp2Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+2*.57+.10+(2-row)*.225,width:cp2Pitch-.025,front:-.67,back:-.08,body:ct3Body,label:null});
}
// CP2 nửa trong: tám cặp khay từ trụ giữa đến sát tường.
const cp2InnerPitch=(rackC.userData.len/2-.32)/8;
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'P'};
 const x=-.20-(column-8.5)*cp2InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+2*.57+.10+(2-row)*.225,width:cp2InnerPitch-.025,front:-.67,back:-.08,body:ct3Body,label:null});
}
// CT3 nửa trong: hàng trên có mã, hàng dưới là hộp chưa có nhãn.
const ct3InnerPitch=(rackC.userData.len/2-.32)/12;
// CP3 nửa trong: hai hàng, từ trụ giữa đến sát tường.
for(let column=12;column<=23;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'P'};
 const x=-.20-(column-11.5)*ct3InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+3*.57+.10+(2-row)*.225,width:ct3InnerPitch-.025,front:-.67,back:-.08,body:ct3Body,label:null});
}
for(let column=12;column<=23;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'T'};
 const x=-.20-(column-11.5)*ct3InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackC.add(part);
 },{x,base:.28+3*.57+.10+(2-row)*.225,width:ct3InnerPitch-.025,front:.67,back:.08,body:ct3Body,label:null});
}
const rackD=doubleBinsRacks[3];
const dp1Pitch=(rackD.userData.len/2-.21)/8;
const dp1Body=mat('#315bcb');
for(let column=1;column<=8;column++){
 for(let row=1;row<=2;row++){
  const location={level:1,column,row,face:'P'};
  const x=rackD.userData.len/2-.12-(column-.5)*dp1Pitch;
  themKhayMo((material,w,h,d,px,py,pz)=>{
   const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
   part.position.set(px,py,pz);
   part.userData.location=location;
   rackD.add(part);
  },{x,base:.28+.57+.10+(2-row)*.225,width:dp1Pitch-.025,front:-.67,back:-.08,body:dp1Body,label:null});
 }
}
// DT1: hai hàng khay từ đầu ngoài đến trụ giữa.
const dt1Pitch=(rackD.userData.len/2-.21)/8;
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'T'};
 const x=rackD.userData.len/2-.12-(column-.5)*dt1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+.57+.10+(2-row)*.225,width:dt1Pitch-.025,front:.67,back:.08,body:dp1Body,label:null});
}
// DT1: hai hàng tiếp nối sau trụ giữa về phía tường.
const dt1InnerPitch=(rackD.userData.len/2-.32)/8;
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'T'};
 const x=-.20-(column-8.5)*dt1InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+.57+.10+(2-row)*.225,width:dt1InnerPitch-.025,front:.67,back:.08,body:dp1Body,label:null});
}
// DT2: hai hàng khay nửa đầu, theo thứ tự từ trên xuống.
const dt2Pitch=(rackD.userData.len/2-.21)/8;
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'T'};
 const x=rackD.userData.len/2-.12-(column-.5)*dt2Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+2*.57+.10+(2-row)*.225,width:dt2Pitch-.025,front:.67,back:.08,body:dp1Body,label:null});
}
// DT2: hai hàng khay nửa trong, tiếp nối sau trụ giữa.
const dt2InnerPitch=(rackD.userData.len/2-.32)/8;
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'T'};
 const x=-.20-(column-8.5)*dt2InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+2*.57+.10+(2-row)*.225,width:dt2InnerPitch-.025,front:.67,back:.08,body:dp1Body,label:null});
}
// DT3: hai hàng khay nửa đầu, từ trên xuống.
const dt3Pitch=(rackD.userData.len/2-.21)/8;
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'T'};
 const x=rackD.userData.len/2-.12-(column-.5)*dt3Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+3*.57+.10+(2-row)*.225,width:dt3Pitch-.025,front:.67,back:.08,body:dp1Body,label:null});
}
// DT3: hai hàng khay nửa trong, tiếp nối sau trụ giữa.
const dt3InnerPitch=(rackD.userData.len/2-.32)/8;
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'T'};
 const x=-.20-(column-8.5)*dt3InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+3*.57+.10+(2-row)*.225,width:dt3InnerPitch-.025,front:.67,back:.08,body:dp1Body,label:null});
}
// DP2: các hộp từ đầu kệ đến trụ giữa, theo cùng chiều đánh số với DP1.
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'P'};
 const x=rackD.userData.len/2-.12-(column-.5)*dp1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);
  part.userData.location=location;
  rackD.add(part);
 },{x,base:.28+2*.57+.10+(2-row)*.225,width:dp1Pitch-.025,front:-.67,back:-.08,body:dp1Body,label:null});
}
// DP3: tám cặp hộp từ đầu kệ đến trụ giữa.
for(let column=1;column<=8;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'P'};
 const x=rackD.userData.len/2-.12-(column-.5)*dp1Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);
  part.userData.location=location;
  rackD.add(part);
 },{x,base:.28+3*.57+.10+(2-row)*.225,width:dp1Pitch-.025,front:-.67,back:-.08,body:dp1Body,label:null});
}
const dp1MiddleLocation={level:1,column:9,row:2,face:'P'};
themKhayMo((material,w,h,d,px,py,pz)=>{
 const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
 part.position.set(px,py,pz);
 part.userData.location=dp1MiddleLocation;
 rackD.add(part);
},{x:.06,base:.28+.57+.10,width:.22,front:-.67,back:-.08,body:dp1Body,label:null});
const dp1InnerPitch=(rackD.userData.len/2-.32)/8;
for(let column=10;column<=17;column++)for(let row=1;row<=2;row++){
 const location={level:1,column,row,face:'P'};
 const x=-.20-(column-9.5)*dp1InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);
  part.userData.location=location;
  rackD.add(part);
 },{x,base:.28+.57+.10+(2-row)*.225,width:dp1InnerPitch-.025,front:-.67,back:-.08,body:dp1Body,label:null});
}
// DP2: nửa còn lại từ trụ giữa về tường.
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:2,column,row,face:'P'};
 const x=-.20-(column-8.5)*dp1InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);
  part.userData.location=location;
  rackD.add(part);
 },{x,base:.28+2*.57+.10+(2-row)*.225,width:dp1InnerPitch-.025,front:-.67,back:-.08,body:dp1Body,label:null});
}
// DP3: nửa còn lại từ trụ giữa về tường, theo thứ tự ảnh.
for(let column=9;column<=16;column++)for(let row=1;row<=2;row++){
 const location={level:3,column,row,face:'P'};
 const x=-.20-(column-8.5)*dp1InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);
  part.userData.location=location;
  rackD.add(part);
 },{x,base:.28+3*.57+.10+(2-row)*.225,width:dp1InnerPitch-.025,front:-.67,back:-.08,body:dp1Body,label:null});
}
// DP4: một hàng khay từ đầu kệ đến trụ giữa, gồm cả hai khay không nhãn.
const dp4Pitch=(rackD.userData.len/2-.21)/12;
for(let column=1;column<=12;column++){
 const location={level:4,column,row:1,face:'P'};
 const x=rackD.userData.len/2-.12-(column-.5)*dp4Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+4*.57+.10,width:dp4Pitch-.025,front:-.67,back:-.08,body:dp1Body,label:null});
}
// DP4: tiếp tục một hàng từ trụ giữa về phía tường.
const dp4InnerPitch=(rackD.userData.len/2-.32)/11;
for(let column=13;column<=23;column++){
 const location={level:4,column,row:1,face:'P'};
 const x=-.20-(column-12.5)*dp4InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+4*.57+.10,width:dp4InnerPitch-.025,front:-.67,back:-.08,body:dp1Body,label:null});
}
// DT4: một hàng khay nửa ngoài, từ đầu kệ đến trụ giữa.
const dt4Pitch=(rackD.userData.len/2-.21)/11;
for(let column=1;column<=11;column++){
 const location={level:4,column,row:1,face:'T'};
 const x=rackD.userData.len/2-.12-(column-.5)*dt4Pitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+4*.57+.10,width:dt4Pitch-.025,front:.67,back:.08,body:dp1Body,label:null});
}
// DT4: tiếp tục từ trụ giữa về phía tường.
const dt4InnerPitch=(rackD.userData.len/2-.32)/12;
for(let column=12;column<=23;column++){
 const location={level:4,column,row:1,face:'T'};
 const x=-.20-(column-11.5)*dt4InnerPitch;
 themKhayMo((material,w,h,d,px,py,pz)=>{
  const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  part.position.set(px,py,pz);part.userData.location=location;rackD.add(part);
 },{x,base:.28+4*.57+.10,width:dt4InnerPitch-.025,front:.67,back:.08,body:dp1Body,label:null});
}
// Các nhãn DP5 tại nửa phía trong, sau trụ giữa; khoảng cách minh họa theo thứ tự ảnh.
const dp5Codes=['09TBP-BE0248','09TBP-BE0311','09TBP-BE0069','09TBP-BE0076'];
for(let i=0;i<dp5Codes.length;i++){
 const code=dp5Codes[i],x=-.65-i*.88;
 const part=new THREE.Mesh(new THREE.BoxGeometry(.38,.024,.012),new THREE.MeshBasicMaterial({color:0xffd54a}));
 part.position.set(x,3.16,-.735);part.userData.itemCode=code;rackD.add(part);

}
// Vật tư để tạm trên D5: các thanh dài nằm trên cùng mặt kệ liên tục.
for(const z of [-.18,.02,.22]){
 const rail=new THREE.Mesh(new THREE.BoxGeometry(6.8,.055,.11),mat('#bdc9bf'));
 rail.position.set(0,3.22,z);rackD.add(rail);
 for(const side of [-1,1]){
  const edge=new THREE.Mesh(new THREE.BoxGeometry(6.8,.025,.02),mat('#e4ede3'));
  edge.position.set(0,3.26,z+side*.045);rackD.add(edge);
 }
}
const rackDD=rack(-1.875,-28.90,8.05,1.05,'x',14,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});
// Nửa dưới Khúc 2 (từ vách ngăn Khúc 1 tới bàn máy tính):
// Trái: B07 -> KỆ V PHỐT, BU LÔNG (khung 5 tầng giống KỆ U) kéo từ KỆ R tới mí đầu KỆ O; kế bên là KỆ X BU LÔNG (6 tầng, thấp hơn KỆ V).
const rackV=rack(-5.35,1.10,8.0,1.10,'z',10,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});
taoHopKeV({THREE,group:rackV,mat});
const rackX=rack(-5.35,-5.35,3.2,1.10,'z',8,{style:'frame',levels:7,baseY:0.18,levelStep:0.42,postH:2.82,roof:true,roofY:2.76,rail:false,middlePost:true});
taoHopKeX({THREE,group:rackX,mat});
const smallRack=rack(-5.35,-8.90,2.2,1.10,'z',4,{style:'frame',levels:4,baseY:0.15,levelStep:0.35,postH:1.27,roof:true,roofY:1.22,rail:false});
// Kệ nhỏ theo ảnh: khung thép xám, bốn chồng hộp trên mặt kệ.
taoHopKeNho({THREE,smallRack,mat,steel,beam,dark});
// Cân lại chiều cao KỆ X (~3.4m, thấp hơn KỆ V 4.58m) và KỆ NHỎ (mặt kệ ngang tầng X3, chồng hộp cao ngang X4) theo ảnh thực tế.
rackRegistry[9].scale.y=1.45;smallRack.scale.y=1.20;

// Phải: KỆ R DÂY ĐAI sát tường ngăn, rồi 4 kệ giống KỆ A BẠC ĐẠN (23 ô, 8.05m): KỆ Q, KỆ P, KỆ O, KỆ N.
// Kệ R gồm hai khung liền nhau; khung ngoài R0–R6, khung trong R0–R7, cùng chiều cao.
const rackR=rack(4.30,4.65,7.6,1.05,'x',10,{style:'frame',levels:0,roof:false,rail:false,noPosts:true});
rackR.scale.y=1.45;
const rackRParts=[];
for(const [x,levels,columns] of [[1.97,7,6],[-1.97,6,5]]){
 const g=new THREE.Group(),width=3.56,height=3.15,depth=1.05,frameColor=mat(x>0?'#214d78':'#777c7d');
 for(const xx of [-width/2,width/2])for(const z of [-depth/2,depth/2]){const post=new THREE.Mesh(new THREE.BoxGeometry(.075,height,.075),frameColor);post.position.set(xx,height/2,z);g.add(post)}
 for(let i=0;i<=levels;i++){const shelf=new THREE.Mesh(new THREE.BoxGeometry(width,.065,depth),dark);shelf.position.set(0,.05+i*(height-.10)/levels,0);g.add(shelf)}
 for(let level=0;level<levels;level++){
  const levelColumns=x>0 && (level===1 || level===2 || level===3 || level===4 || level===5 || level===6)?7:columns, step=(height-.10)/levels;
  for(let i=1;i<levelColumns;i++){const divider=new THREE.Mesh(new THREE.BoxGeometry(.035,step-.065,depth),dark);divider.position.set(-width/2+i*width/levelColumns,.05+(level+.5)*step,0);g.add(divider)}
 }
 // Lưng và hai đầu kín, mặt trước hướng ra lối đi để lấy hàng.
 const panelMaterial=mat('#bfc0b7');
 const rear=new THREE.Mesh(new THREE.BoxGeometry(width-.08,height-.12,.035),panelMaterial);rear.position.set(0,height/2,depth/2-.025);g.add(rear);
 for(const side of [-1,1]){const end=new THREE.Mesh(new THREE.BoxGeometry(.035,height-.12,depth-.08),panelMaterial);end.position.set(side*(width/2-.035),height/2,0);g.add(end)}

 if(x>0){
  const c=document.createElement('canvas');c.width=512;c.height=280;const ctx=c.getContext('2d');
  ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,512,280);ctx.fillStyle='#394044';ctx.textAlign='center';ctx.font='bold 90px system-ui';ctx.fillText('KỆ R',256,115);ctx.font='bold 58px system-ui';ctx.fillText('DÂY ĐAI',256,205);
  const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(.54,.30),new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}));sign.rotation.y=Math.PI/2;sign.position.set(width/2-.012,height*.56,0);g.add(sign);
 }

 g.position.x=x;g.userData={len:width,depth};rackR.add(g);rackRParts.push({group:g,levels,columns,section:x>0?'trong':'ngoài'});
}

doubleBinsRacks.push(
  rack(3.675,1.40,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,customQT:true}),
  rack(3.675,-2.05,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,emptyGround:true,customPT1:true,customPT2Right:true,customPT3Right:true,emptyPT4:true,customPP1First:true,customPP2:true,customPP3First:true,customPP4First:true}),
  rack(3.675,-5.50,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,emptyGround:true,customOT1:true,customOT2Front:true,customOT3First:true,customOP1First:true,customOP2First:true,customOP3First:true,emptyO4:true}),
  rack(3.675,-8.95,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,emptyGround:true,customNT1Right:true,emptyNP1Front:true,customNT2Wall:true,customNP2Front:true})
);
// Tầng 0 kệ P: vật đặt rời dùng chung hai mặt, không gán mã vật tư.
{
 const shelf=rackRegistry[13], steel=mat('#62676a'), wrap=mat('#a8a9a6'), blue=mat('#2854bf'), dark=mat('#303537'), sack=mat('#72904c');
 function cyl(radius,length,x,y,z,material,axis='x'){const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,length,24),material);mesh.position.set(x,y,z);mesh.rotation.z=axis==='x'?Math.PI/2:0;shelf.add(mesh);return mesh}
 for(const [x,z,radius,length] of [[-2.3,-.32,.09,2.15],[-2.25,-.08,.09,2.15],[-2.2,.16,.09,2.05],[-.8,.05,.19,2.2]])cyl(radius,length,x,.34+radius,z,wrap);
 for(const [x,z,radius,material] of [[.7,-.22,.16,blue],[1.12,.18,.16,blue],[1.75,-.12,.22,steel]]){
  cyl(radius,.12,x,.40,z,material,'y');cyl(radius*.38,.15,x,.48,z,dark,'y');
  for(let j=0;j<16;j++){const angle=j*Math.PI/8,tooth=new THREE.Mesh(new THREE.BoxGeometry(.035,.12,.035),material);tooth.position.set(x+Math.cos(angle)*radius,.40,z+Math.sin(angle)*radius);shelf.add(tooth)}
 }
 const bag=new THREE.Mesh(new THREE.BoxGeometry(.42,.38,.28),sack);bag.position.set(2.25,.52,.10);bag.rotation.z=.08;shelf.add(bag);
 for(let i=0;i<3;i++){const coil=new THREE.Mesh(new THREE.TorusGeometry(.20+i*.035,.035,8,32),dark);coil.position.set(2.95,.50,-.10);coil.rotation.x=Math.PI/2;shelf.add(coil)}
}
// Kệ M DỆT và KỆ L DỆT sát tường phải, dùng khung kệ 5 tầng giống KỆ V.
const rackM=rack(7.35,-13.45,6.2,1.05,'z',10,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});
taoHopKeM({THREE,group:rackM,mat});
taoHopKeDD({THREE,group:rackDD,mat});
const rackL=rack(7.35,-21.85,7.6,1.05,'z',12,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});
taoHopKeL({THREE,group:rackL,mat});
// KHÚC 3 · Kho lạnh: KỆ H (C01), KỆ G (C02), KỆ F (C03) giống KỆ A BẠC ĐẠN (8.05m, 23 ô: 12 trái + 11 phải), cùng KỆ K, KỆ E và KỆ I THIẾT BỊ ĐIỆN.
doubleBinsRacks.push(
  rack(-1.695,-40.80,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,levels:5,baseY:.15,postH:3.05,topY:3.00,empty:true}),
  rack(-1.695,-37.40,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,levels:5,baseY:.15,postH:3.05,topY:3.00,emptyGround:true,customGP1:true}),
  rack(-1.695,-34.00,8.05,1.45,'x',14,{style:'doubleBins',leftCols:12,rightCols:11,levels:5,baseY:.15,postH:3.05,topY:3.00,emptyGround:true,emptyFP1:true})
);
taoHopHP4({THREE,group:rackRegistry[18],mat});
const rackF=rackRegistry[20];taoHopFP2({THREE,group:rackF,mat});taoHopFP3({THREE,group:rackF,mat});taoHopFT1({THREE,group:rackF,mat});taoHopFT2({THREE,group:rackF,mat});taoHopFT3({THREE,group:rackF,mat});
const rackG=rackRegistry[19];taoHopGP1({THREE,group:rackG,mat});taoHopGP2({THREE,group:rackG,mat});taoHopGP3({THREE,group:rackG,mat});taoHopGT1({THREE,group:rackG,mat});taoHopGT2({THREE,group:rackG,mat});taoHopGT3({THREE,group:rackG,mat});
const rackK=rack(7.35,-37.55,7.6,1.05,'z',12,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});const rackE=rack(-1.60,-30.80,8.2,1.05,'x',12,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});const rackI=rack(-1.60,-44.00,8.2,1.05,'x',12,{style:'frame',levels:5,roof:true,rail:false,middlePost:true});
// Kệ K: ba tầng hộp ngăn kéo màu, tầng trên cùng có hai hàng khay xanh.
// Các chi tiết giống nhau được vẽ theo nhóm để phù hợp cả điện thoại.
taoHopKeK({THREE,group:rackK,mat,drawerWhite,drawerLabel,binMat});
taoKhayKeI({THREE,group:rackI,mat});
taoHopE3({THREE,group:rackE,mat});
taoHopE4({THREE,group:rackE,mat});
// NT1: nửa đầu trống; nửa từ giữa đến tường có tám cột, hai hộp mỗi cột.
const rackN=rackRegistry[15],nt1Start=-8.05/2+.15+12*((8.05-.30-.14)/23)+.14,nt1Pitch=(8.05/2-.15-nt1Start)/8,nt1Body=mat('#315bcb');
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:1,column:13+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackN.add(part)}, {x:nt1Start+(i+.5)*nt1Pitch,base:.28+.57+.10+(2-row)*.225,width:nt1Pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// NT2: tám cột từ phía tường đến giữa kệ, mỗi cột hai hộp.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:2,column:13+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackN.add(part)}, {x:nt1Start+(i+.5)*nt1Pitch,base:.28+2*.57+.10+(2-row)*.225,width:nt1Pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// Nửa NT2 từ giữa ra đầu kệ: tám cột, hai hộp mỗi cột.
const nt2FrontStart=-8.05/2+.15,nt2FrontPitch=(nt1Start-.14-nt2FrontStart)/8;
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:2,column:5+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackN.add(part)}, {x:nt2FrontStart+(i+.5)*nt2FrontPitch,base:.28+2*.57+.10+(2-row)*.225,width:nt2FrontPitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// Nửa NP2 từ đầu kệ đến giữa: tám cột, hai hộp mỗi cột.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:2,column:5+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackN.add(part)}, {x:nt2FrontStart+(i+.5)*nt2FrontPitch,base:.28+2*.57+.10+(2-row)*.225,width:nt2FrontPitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// Nửa NP2 từ giữa đến tường: tám cột, hai hộp mỗi cột.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:2,column:13+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackN.add(part)}, {x:nt1Start+(i+.5)*nt1Pitch,base:.28+2*.57+.10+(2-row)*.225,width:nt1Pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// NP1 từ giữa đến tường: tám cột, hai hộp mỗi cột.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:1,column:13+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackN.add(part)}, {x:nt1Start+(i+.5)*nt1Pitch,base:.28+.57+.10+(2-row)*.225,width:nt1Pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// QT1 nửa đầu: 11 cột, mỗi hộp có thể chứa nhiều mã.
const rackQ=rackRegistry[12];
{
 const pitch=(nt1Start-.14-nt2FrontStart)/11;
 for(let i=0;i<11;i++)for(const row of [1,2]){
  const location={level:1,column:5+i,row,face:'T'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt2FrontStart+(i+.5)*pitch,base:.28+.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
 }
}
// QP1 nửa đầu: 11 cột, mỗi cột hai hộp.
{
 const pitch=(nt1Start-.14-nt2FrontStart)/11;
 for(let i=0;i<11;i++)for(const row of [1,2]){
  const location={level:1,column:5+i,row,face:'P'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt2FrontStart+(i+.5)*pitch,base:.28+.57+.10+(2-row)*.225,width:pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
 }
}
// QP1 nửa còn lại: 11 cột, hai hộp mỗi cột.
{
 const pitch=(8.05/2-.15-nt1Start)/11;
 for(let i=0;i<11;i++)for(const row of [1,2]){
  const location={level:1,column:16+i,row,face:'P'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt1Start+(i+.5)*pitch,base:.28+.57+.10+(2-row)*.225,width:pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
 }
}
// QP2 nửa đầu: 12 cột, hai hộp mỗi cột.
{
 const pitch=(nt1Start-.14-nt2FrontStart)/12;
 for(let i=0;i<12;i++)for(const row of [1,2]){
  const location={level:2,column:5+i,row,face:'P'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt2FrontStart+(i+.5)*pitch,base:.28+2*.57+.10+(2-row)*.225,width:pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
 }
}
// QP2 nửa còn lại: 11 cột, hai hộp mỗi cột.
{
 const pitch=(8.05/2-.15-nt1Start)/11;
 for(let i=0;i<11;i++)for(const row of [1,2]){
  const location={level:2,column:17+i,row,face:'P'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt1Start+(i+.5)*pitch,base:.28+2*.57+.10+(2-row)*.225,width:pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
 }
}
// QP3 nửa đầu: 11 cột, hai hộp mỗi cột.
{
 const pitch=(nt1Start-.14-nt2FrontStart)/11;
 for(let i=0;i<11;i++)for(const row of [1,2]){
  const location={level:3,column:5+i,row,face:'P'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt2FrontStart+(i+.5)*pitch,base:.28+3*.57+.10+(2-row)*.225,width:pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
 }
}
// QP3 nửa còn lại: 12 cột, hai hộp mỗi cột.
{
  const pitch=(8.05/2-.15-nt1Start)/12;
  for(let i=0;i<12;i++)for(const row of [1,2]){
    const location={level:3,column:16+i,row,face:'P'};
    themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt1Start+(i+.5)*pitch,base:.28+3*.57+.10+(2-row)*.225,width:pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
  }
}
// QP4: hộp ngăn kéo màu, bố trí tạm theo hai nửa kệ.
for(const [start,count,columnStart,end] of [[nt2FrontStart,9,5,nt1Start-.14],[nt1Start,9,14,8.05/2-.15]]) {
 const pitch=(end-start)/count, colors=columnStart===5?['#d4b2b4','#d4b2b4','#d4b2b4','#a6c7bd','#b8bcb6','#b8bcb6','#a9c7d0','#a6c7bd','#a6c7bd']:['#b8bcb6','#a6c7bd','#a9c7d0','#b8bcb6','#d4b2b4','#a9c7d0','#d4b2b4','#a6c7bd','#a9c7d0'];
 for(let i=0;i<count;i++)for(let row=1;row<=4;row++){
  const x=start+(i+.5)*pitch,y=.28+4*.57+.115+(4-row)*.105,color=mat(colors[i%colors.length]);
  const box=new THREE.Mesh(new THREE.BoxGeometry(pitch-.025,.10,.56),row===1?color:drawerWhite);
  box.position.set(x,y,.385);box.userData.location={level:4,column:columnStart+i,row,face:'P'};rackQ.add(box);
  const label=new THREE.Mesh(new THREE.BoxGeometry((pitch-.025)*.48,.022,.012),drawerLabel);label.position.set(x,y+.03,.672);rackQ.add(label);
  const handle=new THREE.Mesh(new THREE.TorusGeometry(.035,.007,6,16,Math.PI),color);handle.position.set(x,y-.012,.68);handle.rotation.z=Math.PI;rackQ.add(handle);
 }
}
// QT1: mười hai cột bên phải, hai hộp mỗi cột.
{
 const pitch=(8.05/2-.15-nt1Start)/12;
 for(let i=0;i<12;i++)for(const row of [1,2]){
  const location={level:1,column:16+i,row,face:'T'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt1Start+(i+.5)*pitch,base:.28+.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
 }
}
// QT2: ba cột đầu có ba hộp xếp chồng.
{
 const pitch=(nt1Start-.14-nt2FrontStart)/11, bottom=.28+2*.57+.10;
 for(let i=0;i<3;i++)for(let row=1;row<=3;row++){
  const location={level:2,column:5+i,row,face:'T'},base=bottom+(3-row)*.15;
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h*2/3,d),material);part.position.set(x,base+(y-base)*2/3,z);part.userData.location=location;rackQ.add(part)}, {x:nt2FrontStart+(i+.5)*pitch,base,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
 }
}
// QT2: các cột tiếp theo trở lại hai hộp.
{
 const pitch=(nt1Start-.14-nt2FrontStart)/11;
 for(let i=3;i<11;i++)for(const row of [1,2]){
  const location={level:2,column:5+i,row,face:'T'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt2FrontStart+(i+.5)*pitch,base:.28+2*.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
 }
}
// QT2: nửa còn lại có 12 cột, hai hộp mỗi cột.
{
 const pitch=(8.05/2-.15-nt1Start)/12;
 for(let i=0;i<12;i++)for(const row of [1,2]){
  const location={level:2,column:16+i,row,face:'T'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt1Start+(i+.5)*pitch,base:.28+2*.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
 }
}
// QT3: nửa đầu có 12 cột, hai hộp mỗi cột.
{
 const pitch=(nt1Start-.14-nt2FrontStart)/12;
 for(let i=0;i<12;i++)for(const row of [1,2]){
  const location={level:3,column:5+i,row,face:'T'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt2FrontStart+(i+.5)*pitch,base:.28+3*.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
 }
}
// QT3: nửa còn lại có 11 cột, hai hộp mỗi cột.
{
 const pitch=(8.05/2-.15-nt1Start)/11;
 for(let i=0;i<11;i++)for(const row of [1,2]){
  const location={level:3,column:17+i,row,face:'T'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt1Start+(i+.5)*pitch,base:.28+3*.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
 }
}
// QT4: nửa đầu có 10 cột, mỗi cột hai hộp.
{
 const pitch=(nt1Start-.14-nt2FrontStart)/10;
 for(let i=0;i<10;i++)for(const row of [1,2]){
  const location={level:4,column:5+i,row,face:'T'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt2FrontStart+(i+.5)*pitch,base:.28+4*.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
 }
}
// QT4: nửa từ giữa kệ đến tường, 12 cột hai hộp.
{
 const pitch=(8.05/2-.15-nt1Start)/12;
 for(let i=0;i<12;i++)for(const row of [1,2]){
  const location={level:4,column:15+i,row,face:'T'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackQ.add(part)}, {x:nt1Start+(i+.5)*pitch,base:.28+4*.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
 }
}
// PT1: tám cột mỗi nửa, hai hộp mỗi cột.
const rackP=rackRegistry[13];
for(const half of [0,1])for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:1,column:(half?13:5)+i,row,face:'T'};
 const start=half?nt1Start:nt2FrontStart,pitch=half?nt1Pitch:nt2FrontPitch;
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:start+(i+.5)*pitch,base:.28+.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// PP1 nửa đầu: tám cột, mỗi cột hai hộp.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:1,column:5+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:nt2FrontStart+(i+.5)*nt2FrontPitch,base:.28+.57+.10+(2-row)*.225,width:nt2FrontPitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// PP1 nửa sát tường: tám cột, gồm một hộp không nhãn.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:1,column:13+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:nt1Start+(i+.5)*nt1Pitch,base:.28+.57+.10+(2-row)*.225,width:nt1Pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// PT3 nửa đầu: tám cột, mỗi cột hai hộp.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:3,column:13+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:nt1Start+(i+.5)*nt1Pitch,base:.28+3*.57+.10+(2-row)*.225,width:nt1Pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// PT3 nửa còn lại: bảy cột, mỗi cột hai hộp.
const pt3LeftPitch=(nt1Start-.14-nt2FrontStart)/7;
for(let i=0;i<7;i++)for(const row of [1,2]){
 const location={level:3,column:6+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:nt2FrontStart+(i+.5)*pt3LeftPitch,base:.28+3*.57+.10+(2-row)*.225,width:pt3LeftPitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// PT2 nửa đầu: 12 cột, mỗi cột hai hộp.
const pt2Pitch=(8.05/2-.15-nt1Start)/12;
for(let i=0;i<12;i++)for(const row of [1,2]){
 const location={level:2,column:13+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:nt1Start+(i+.5)*pt2Pitch,base:.28+2*.57+.10+(2-row)*.225,width:pt2Pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// PT2 nửa còn lại: tám cột, gồm cả hai hộp không nhãn.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:2,column:5+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:nt2FrontStart+(i+.5)*nt2FrontPitch,base:.28+2*.57+.10+(2-row)*.225,width:nt2FrontPitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// OT1: mỗi nửa có tám cột, mỗi cột hai hộp không nhãn.
const rackO=rackRegistry[14];
for(const half of [0,1])for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:1,column:(half?13:5)+i,row,face:'T'};
 const start=half?nt1Start:nt2FrontStart,pitch=half?nt1Pitch:nt2FrontPitch;
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:start+(i+.5)*pitch,base:.28+.57+.10+(2-row)*.225,width:pitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// OP1 nửa đầu: tám cột, hai hộp mỗi cột.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:1,column:5+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt2FrontStart+(i+.5)*nt2FrontPitch,base:.28+.57+.10+(2-row)*.225,width:nt2FrontPitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// OP1 nửa còn lại: tám cột, hai hộp mỗi cột.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:1,column:13+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt1Start+(i+.5)*nt1Pitch,base:.28+.57+.10+(2-row)*.225,width:nt1Pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// OP2 nửa đầu: tám cột, hai hộp mỗi cột.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:2,column:5+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt2FrontStart+(i+.5)*nt2FrontPitch,base:.28+2*.57+.10+(2-row)*.225,width:nt2FrontPitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// OP2 nửa còn lại: tám cột, hai hộp mỗi cột.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:2,column:13+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt1Start+(i+.5)*nt1Pitch,base:.28+2*.57+.10+(2-row)*.225,width:nt1Pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// PP3 nửa đầu: mười hai cột, mỗi cột hai hộp.
{
 const pitch=(nt1Start-.14-nt2FrontStart)/12;
 for(let i=0;i<12;i++)for(const row of [1,2]) {
  const location={level:3,column:5+i,row,face:'P'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:nt2FrontStart+(i+.5)*pitch,base:.28+3*.57+.10+(2-row)*.225,width:pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
 }
}
// PP3: 11 cột nửa còn lại, hai hàng hộp.
{
 const pitch=(8.05/2-.15-nt1Start)/11;
 for(let i=0;i<11;i++)for(const row of [1,2]) {
  const location={level:3,column:17+i,row,face:'P'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:nt1Start+(i+.5)*pitch,base:.28+3*.57+.10+(2-row)*.225,width:pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
 }
}
// PP4 nửa đầu: bảy cột hộp, mỗi cột bốn ngăn.
{
 const pitch=(nt1Start-.14-nt2FrontStart)/7, colors=['#b8bcb6','#a6c7bd','#d4b2b4','#b8bcb6','#d4b2b4','#a9c7d0','#d4b2b4'];
 for(let i=0;i<7;i++)for(let row=1;row<=4;row++){
  const x=nt2FrontStart+(i+.5)*pitch,y=.28+4*.57+.115+(4-row)*.105;
  const box=new THREE.Mesh(new THREE.BoxGeometry(pitch-.025,.10,.56),row===1?mat(colors[i]):drawerWhite);
  box.position.set(x,y,.385);box.userData.location={level:4,column:i+5,row,face:'P'};rackP.add(box);
  const label=new THREE.Mesh(new THREE.BoxGeometry((pitch-.025)*.48,.022,.012),drawerLabel);label.position.set(x,y+.03,.672);rackP.add(label);
  const handle=new THREE.Mesh(new THREE.TorusGeometry(.035,.007,6,16,Math.PI),mat(colors[i]));handle.position.set(x,y-.012,.68);handle.rotation.z=Math.PI;rackP.add(handle);
 }
}
// PP4 nửa còn lại: chín cột hộp, mỗi cột bốn ngăn.
{
 const pitch=(8.05/2-.15-nt1Start)/9, colors=['#a9c7d0','#b8bcb6','#d4b2b4','#a6c7bd','#b8bcb6','#d4b2b4','#a6c7bd','#b8bcb6','#a6c7bd'];
 for(let i=0;i<9;i++)for(let row=1;row<=4;row++){
  const x=nt1Start+(i+.5)*pitch,y=.28+4*.57+.115+(4-row)*.105;
  const box=new THREE.Mesh(new THREE.BoxGeometry(pitch-.025,.10,.56),row===1?mat(colors[i]):drawerWhite);
  box.position.set(x,y,.385);box.userData.location={level:4,column:i+12,row,face:'P'};rackP.add(box);
  const label=new THREE.Mesh(new THREE.BoxGeometry((pitch-.025)*.48,.022,.012),drawerLabel);label.position.set(x,y+.03,.672);rackP.add(label);
  const handle=new THREE.Mesh(new THREE.TorusGeometry(.035,.007,6,16,Math.PI),mat(colors[i]));handle.position.set(x,y-.012,.68);handle.rotation.z=Math.PI;rackP.add(handle);
 }
}
// PP2: 12 cột nửa đầu và 11 cột nửa còn lại, hai hàng hộp.
for(const [start,count,columnStart,end] of [[nt2FrontStart,12,5,nt1Start-.14],[nt1Start,11,17,8.05/2-.15]]) {
 const pitch=(end-start)/count;
 for(let i=0;i<count;i++)for(const row of [1,2]) {
  const location={level:2,column:columnStart+i,row,face:'P'};
  themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackP.add(part)}, {x:start+(i+.5)*pitch,base:.28+2*.57+.10+(2-row)*.225,width:pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
 }
}
// OP3: mười hai cột từ đầu kệ đến giữa, mỗi cột hai hộp.
const op3Pitch=(nt1Start-.14-nt2FrontStart)/12;
for(let i=0;i<12;i++)for(const row of [1,2]){
 const location={level:3,column:5+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt2FrontStart+(i+.5)*op3Pitch,base:.28+3*.57+.10+(2-row)*.225,width:op3Pitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// OP3 nửa còn lại: mười một cột từ giữa kệ đến tường.
const op3RightPitch=(8.05/2-.15-nt1Start)/11;
for(let i=0;i<11;i++)for(const row of [1,2]){
 const location={level:3,column:17+i,row,face:'P'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt1Start+(i+.5)*op3RightPitch,base:.28+3*.57+.10+(2-row)*.225,width:op3RightPitch-.025,front:.667,back:.10,body:nt1Body,label:null});
}
// OT3 đầu kệ đến giữa: 001/069 đến 015/053, 11 cột.
const ot3FirstPitch=(nt1Start-.14-nt2FrontStart)/11;
for(let i=0;i<11;i++)for(const row of [1,2]){
 const location={level:3,column:5+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt2FrontStart+(i+.5)*ot3FirstPitch,base:.28+3*.57+.10+(2-row)*.225,width:ot3FirstPitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// OT3 giữa kệ đến tường: 016/052 đến 040/041, 11 cột.
const ot3RightPitch=(8.05/2-.15-nt1Start)/11;
for(let i=0;i<11;i++)for(const row of [1,2]){
 const location={level:3,column:16+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt1Start+(i+.5)*ot3RightPitch,base:.28+3*.57+.10+(2-row)*.225,width:ot3RightPitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// OT2 nửa đầu: tám cột hộp, mỗi cột hai tầng.
for(let i=0;i<8;i++)for(const row of [1,2]){
 const location={level:2,column:5+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt2FrontStart+(i+.5)*nt2FrontPitch,base:.28+2*.57+.10+(2-row)*.225,width:nt2FrontPitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// OT2 nửa còn lại: chín cột, mỗi cột hai hộp.
const ot2RightPitch=(8.05/2-.15-nt1Start)/9;
for(let i=0;i<9;i++)for(const row of [1,2]){
 const location={level:2,column:13+i,row,face:'T'};
 themKhayMo((material,w,h,d,x,y,z)=>{const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);part.position.set(x,y,z);part.userData.location=location;rackO.add(part)}, {x:nt1Start+(i+.5)*ot2RightPitch,base:.28+2*.57+.10+(2-row)*.225,width:ot2RightPitch-.025,front:-.667,back:-.10,body:nt1Body,label:null});
}
// OT5 và OP5: thùng carton xếp kín trên mặt kệ, chưa gán mã vật tư.
const oCartonColors=[mat('#c7a273'),mat('#b88f60'),mat('#d1ae80'),mat('#bb986c')];
for(const side of [-1,1])for(let col=0;col<10;col++)for(let row=0;row<2;row++){
 const width=.75,height=.32,depth=.66;
 const carton=new THREE.Mesh(new THREE.BoxGeometry(width,height,depth),oCartonColors[(col+row*2+(side+1)/2)%oCartonColors.length]);
 carton.position.set(-3.45+col*.765,3.21+height/2+row*height,side*.35);
 carton.castShadow=true;carton.receiveShadow=true;rackO.add(carton);
}
// Raise walls, A01, KỆ Đ, KỆ V, M, L, K, E, I and all doubleBins racks (matching KỆ E height).
// Thùng trang trí ở các tầng E0–E2; chưa gán vật tư.
for(const [x,level,w,h,d] of [[-2.9,0,.70,.34,.62],[.2,1,.82,.38,.68],[2.8,2,.72,.35,.60]]){const carton=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),boxMat);carton.position.set(x,.28+level*.57+.05+h/2,0);carton.castShadow=true;carton.receiveShadow=true;rackE.add(carton)}
demoDrawers.scale.y=1.45;rackRegistry[1].scale.y=1.45;rackRegistry[2].scale.y=1.45;rackDD.scale.y=1.45;rackV.scale.y=1.45;rackM.scale.y=1.45;rackL.scale.y=1.45;rackK.scale.y=1.45;rackE.scale.y=1.45;rackI.scale.y=1.45;for(const g of doubleBinsRacks)g.scale.y=1.45;scene.traverse(o=>{if(o.isMesh&&o.material===wallMat){o.position.y*=1.45;o.scale.y*=1.45}});
// Nhãn tầng cho các kệ đặt sát tường hoặc vách ngăn; số bắt đầu từ tầng dưới cùng.
function addWallRackLevelLabels(group,letter,levels,baseY=.28,step=.57,face=1,start=1){
  for(let i=0;i<levels;i++){
    const level=start+i;
    const c=document.createElement('canvas');c.width=160;c.height=96;const ctx=c.getContext('2d');
    ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,160,96);ctx.fillStyle='#24333c';ctx.font='bold 62px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(letter+level,80,51);
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
    const label=new THREE.Mesh(new THREE.PlaneGeometry(.23,.14),new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}));
    const labelY=letter==='X'?baseY+i*step:['U','L','M','V','K','I','E','Đ','R','S','T'].includes(letter)?baseY+level*step:level===0?.08:baseY+(level-1)*step;
    label.position.set(group.userData.len/2,labelY,face*(group.userData.depth/2+.062));
    if(face<0)label.rotation.y=Math.PI;
    label.userData.levelTag={level,side:'all'};
    group.add(label);
  }
}
for(const [index,letter,levels,base,step,face,start] of [[0,'U',6,.28,.57,1,0],[1,'S',6,.28,.57,1,0],[2,'T',6,.28,.57,-1,0],[7,'Đ',6,.28,.57,1,0],[8,'V',6,.28,.57,1,0],[16,'M',6,.28,.57,-1,0],[17,'L',6,.28,.57,-1,0],[21,'K',6,.28,.57,-1,0],[22,'E',6,.28,.57,-1,0],[23,'I',6,.28,.57,1,0]])addWallRackLevelLabels(rackRegistry[index],letter,levels,base,step,face,start);
// Nhãn tầng đặt ở đầu mỗi khung, đánh số từ dưới lên.
for(const {group,levels,columns,section} of rackRParts){
 const width=group.userData.len,step=(3.15-.10)/levels;
 function makeRLabel(text,w,h,font){
  const c=document.createElement('canvas');c.width=384;c.height=96;const ctx=c.getContext('2d');
  ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#24333c';ctx.font=`bold ${font}px system-ui`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,192,50);
  const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
  const label=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}));label.rotation.y=Math.PI;group.add(label);return label;
 }
 for(let level=0;level<levels;level++){
  const y=.05+level*step+.09;
  const title=makeRLabel(`R ${section} ${level}`,.29,.09,46);title.position.set(section==='trong'?width/2-.19:-width/2+.19,y+.10,-.59);title.userData.levelTag={level,side:'all'};
  if(section==='trong' && level===6){
   for(const [column,text] of [[7,'09TBP-IN0071'],[6,'09TBP-IN0070'],[5,'09TBP-IN0069'],[4,'09TBP-IN0068'],[3,'09TBP-IN0067'],[2,'09TBP-IN0066'],[1,'09TBP-IN0052']]){
    const code=makeRLabel(text,.42,.08,46);code.position.set(width/2-(column-.5)*width/7,y,-.59);
   }
  }
  if(section==='trong' && level===5){
   for(const [column,text] of [[7,'09TBP-IN0072'],[6,'BE0384 / BE0452'],[5,'09TBP-IN0201'],[4,'09TBP-IN0165'],[3,'09TBP-IN0164'],[2,'09TBP-IN0155'],[1,'09TBP-IN0140']]){
    const code=makeRLabel(text,.42,.08,46);code.position.set(width/2-(column-.5)*width/7,y,-.59);
   }
  }
  if(section==='trong' && level===4){
   for(const [column,text] of [[7,'09TBP-BE0151'],[6,'09TBP-BE0191'],[5,'09TBP-BE0244'],[4,'09TBP-BE0308'],[3,'09TBP-BE0369'],[2,'09TBP-IN00143'],[1,'09TBP-IN00142']]){
    const code=makeRLabel(text,.42,.08,46);code.position.set(width/2-(column-.5)*width/7,y,-.59);
   }
  }
  if(section==='trong' && level===3){
   for(const [column,text] of [[7,'09TBP-BE0139'],[6,'09TBP-BE0138'],[5,'09TBP-BE0137'],[4,'09TBP-BE0136'],[3,'09TBP-BE0135'],[2,'09TBP-BE0134'],[1,'09TBP-BE0133']]){
    const code=makeRLabel(text,.42,.08,46);code.position.set(width/2-(column-.5)*width/7,y,-.59);
   }
  }
  if(section==='trong' && level===2){
   for(const [column,text] of [[7,'09TBP-BE0125'],[6,'09TBP-BE0126'],[5,'09TBP-BE0127'],[3,'09TBP-BE0129'],[2,'09TBP-BE0130'],[1,'09TBP-BE0131']]){
    const code=makeRLabel(text,.42,.08,46);code.position.set(width/2-(column-.5)*width/7,y,-.59);
   }
  }
  if(section==='trong' && level===1){
   for(const [column,text] of [[7,'09TBP-BE0124'],[6,'09TBP-BE0123'],[5,'09TBP-BE0122'],[4,'09TBP-BE0121'],[3,'09TBP-BE0120'],[2,'09TBP-BE0119'],[1,'09TBP-BE0118']]){
    const code=makeRLabel(text,.42,.08,46);code.position.set(width/2-(column-.5)*width/7,y,-.59);
   }
  }
  if(section==='trong' && level===0){
   for(const [column,text] of [[6,'09TBP-BE0450'],[1,'09TBP-BE0117']]){
    const code=makeRLabel(text,.43,.08,46);code.position.set(width/2-(column-.5)*width/columns,y,-.59);
   }
  }
  if(section==='ngoài' && level===4){
   for(const [column,text] of [[5,'09TBP-TR0084'],[4,'09TBP-TR4.1.42'],[3,'09TBP-TR4.1.27'],[2,'09TBP-TR0115'],[1,'09TBP-TR0103']]){
    const code=makeRLabel(text,.50,.08,46);code.position.set(width/2-(column-.5)*width/columns,y,-.59);
   }
  }
  if(section==='ngoài' && level===3){
   const code=makeRLabel('09TBP-SO0146',.50,.08,46);code.position.set(width/2-(4-.5)*width/columns,y,-.59);
  }
  if(section==='ngoài' && level===1){
   for(const [column,text] of [[4,'09TBP-SO0134'],[3,'09TBP-SO0135'],[2,'09TBP-SO0136']]){
    const code=makeRLabel(text,.50,.08,46);code.position.set(width/2-(column-.5)*width/columns,y,-.59);
   }
  }
  if(section==='ngoài' && level===0){
   for(const [column,text] of [[5,'09TBP-SO0132'],[4,'09TBP-SO0131'],[3,'09TBP-SO0130'],[2,'09TBP-SO0129']]){
    const code=makeRLabel(text,.50,.08,46);code.position.set(width/2-(column-.5)*width/columns,y,-.59);
   }
  }
 }
}

// Kệ X có một tầng chưa dán nhãn giữa X1 và X2.
for(const [i,n] of [[0,0],[1,1],[3,2],[4,3],[5,4],[6,5]]){addWallRackLevelLabels(rackX,'X',1,.18+i*.42,.42,1,n)}
// Nhãn tầng hai mặt trái/phải cho các kệ lấy hàng hai bên: <TênKệ>Tx (trái) và <TênKệ>Px (phải).
function addDoubleRackLevelLabels(group,letter,endSign){
  const halfL=group.userData.len/2,halfD=group.userData.depth/2,geo=new THREE.PlaneGeometry(.31,.14);
  const sides=[['T',endSign],['P',-endSign]];
  for(const [sideCode,zSign] of sides){
    for(let level=0;level<=5;level++){
      const c=document.createElement('canvas');c.width=200;c.height=96;const ctx=c.getContext('2d');
      ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,200,96);ctx.strokeStyle='#c9b078';ctx.lineWidth=4;ctx.strokeRect(2,2,196,92);
      ctx.fillStyle='#24333c';ctx.font='bold 58px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(`${letter}${sideCode}${level}`,100,51);
      const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
      const matLabel=new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide});
      const y=['F','G','H'].includes(letter)?.15+level*.57:.28+level*.57;
      const endTag=new THREE.Mesh(geo,matLabel);
      endTag.position.set(endSign*(halfL+.062),y,zSign*(halfD-.17));
      endTag.rotation.y=endSign>0?Math.PI/2:-Math.PI/2;
      endTag.userData.levelTag={level,side:sideCode};
      const sideTag=new THREE.Mesh(geo,matLabel);
      sideTag.position.set(endSign*(halfL-.17),y,zSign*(halfD+.062));
      if(zSign<0)sideTag.rotation.y=Math.PI;
      sideTag.userData.levelTag={level,side:sideCode};
      group.add(endTag,sideTag);
    }
  }
}
for(const [index,letter,endSign] of [[3,'A',1],[4,'B',1],[5,'C',1],[6,'D',1],[12,'Q',-1],[13,'P',-1],[14,'O',-1],[15,'N',-1],[18,'H',1],[19,'G',1],[20,'F',1]])addDoubleRackLevelLabels(rackRegistry[index],letter,endSign);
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
coldUnit.position.set(5.15,4.60,-44.94);scene.add(coldUnit);
// Nhãn ba khúc của mặt bằng.
function makeLabel(text,z){const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#ffffffd9';ctx.fillRect(0,0,512,128);ctx.fillStyle='#263648';ctx.font='bold 48px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,64);const tex=new THREE.CanvasTexture(c);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true}));sprite.position.set(0,3.9,z);sprite.scale.set(3.4,.85,1);scene.add(sprite)}
// work table + chair + cooler placed beside KỆ M DỆT matching real photo
const desk=new THREE.Group();const top=new THREE.Mesh(new THREE.BoxGeometry(2.5,.16,1.7),deskMat);top.position.y=1.02;top.castShadow=true;desk.add(top);for(const x of [-1,1])for(const z of [-.65,.65]){const leg=new THREE.Mesh(new THREE.BoxGeometry(.12,1,.12),mat('#8b6236'));leg.position.set(x,.5,z);desk.add(leg)}const mon=new THREE.Mesh(new THREE.BoxGeometry(.85,.65,.08),dark);mon.position.set(0,1.48,-.35);desk.add(mon);
const chair=new THREE.Group();const seat=new THREE.Mesh(new THREE.BoxGeometry(.62,.10,.58),mat('#1f242c',.55));seat.position.y=.52;seat.castShadow=true;chair.add(seat);const back=new THREE.Mesh(new THREE.BoxGeometry(.60,.70,.10),mat('#1f242c',.55));back.position.set(0,.88,.25);back.castShadow=true;chair.add(back);for(const sx of [-.25,.25])for(const sz of [-.22,.22]){const cl=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.50,8),mat('#94a3b8',.35));cl.position.set(sx,.25,sz);chair.add(cl)}chair.position.set(.10,0,1.05);desk.add(chair);
const cooler=new THREE.Group();const cBody=new THREE.Mesh(new THREE.BoxGeometry(.44,1.05,.62),mat('#e2e8f0',.6));cBody.position.y=.525;cBody.castShadow=true;cooler.add(cBody);const cGrill=new THREE.Mesh(new THREE.BoxGeometry(.03,.66,.50),mat('#94a3b8',.7));cGrill.position.set(-.22,.62,0);cooler.add(cGrill);cooler.position.set(1.52,0,-.25);desk.add(cooler);
desk.position.set(4.35,0,-12.40);scene.add(desk);
// three doors along the walls, placed according to X marks in the sketch
// upper right side door, left side mid door (at Khúc 2 center desk), lower right end door
const doorGroup=new THREE.Group();scene.add(doorGroup);function doorMark(x,z,angle,height=2.2){const doorWidth=(z>10)?1.6:1.3;const d=new THREE.Mesh(new THREE.BoxGeometry(doorWidth,height,.12),mat('#738194'));d.position.set(x,height/2,z);d.rotation.y=angle;d.castShadow=true;doorGroup.add(d);const swing=new THREE.Mesh(new THREE.BoxGeometry((z>10)?1.65:1.35,.04,.16),mat('#d6dbe0'));swing.position.set(x,height+.04,z);swing.rotation.y=angle;doorGroup.add(swing)}doorMark(4.45,-29.15,Math.PI/2);for(const x of [3.15,4.45]){const jamb=new THREE.Mesh(new THREE.BoxGeometry(.10,2.4,.18),mat('#d9e4e9'));jamb.position.set(x,1.2,-29.80);doorGroup.add(jamb)}const coldHeader=new THREE.Mesh(new THREE.BoxGeometry(1.4,.12,.18),mat('#d9e4e9'));coldHeader.position.set(3.8,2.4,-29.80);doorGroup.add(coldHeader);const coldLintel=new THREE.Mesh(new THREE.BoxGeometry(1.30,3.34,.22),wallMat);coldLintel.position.set(3.8,4.13,-29.80);coldLintel.castShadow=true;coldLintel.receiveShadow=true;walls.add(coldLintel);const coldSignC=document.createElement('canvas');coldSignC.width=320;coldSignC.height=96;const cs=coldSignC.getContext('2d');cs.fillStyle='#174f7a';cs.fillRect(0,0,320,96);cs.strokeStyle='#bae6fd';cs.lineWidth=6;cs.strokeRect(6,6,308,84);cs.fillStyle='#ffffff';cs.font='bold 48px system-ui';cs.textAlign='center';cs.textBaseline='middle';cs.fillText('KHO LẠNH',160,50);const coldSignTex=new THREE.CanvasTexture(coldSignC);coldSignTex.colorSpace=THREE.SRGBColorSpace;const coldSignSide=mat('#174f7a'),coldSignFace=new THREE.MeshBasicMaterial({map:coldSignTex});const coldSign=new THREE.Mesh(new THREE.BoxGeometry(1.36,.44,.26),[coldSignSide,coldSignSide,coldSignSide,coldSignSide,coldSignFace,coldSignFace]);coldSign.position.set(3.8,2.82,-29.80);doorGroup.add(coldSign);doorMark(-6.60,-12.40,Math.PI/2,3.20);const exitC=document.createElement('canvas');exitC.width=128;exitC.height=48;const ex=exitC.getContext('2d');ex.fillStyle='#15803d';ex.fillRect(0,0,128,48);ex.fillStyle='#fff';ex.font='bold 30px system-ui';ex.textAlign='center';ex.textBaseline='middle';ex.fillText('EXIT',64,25);const exitSign=new THREE.Mesh(new THREE.BoxGeometry(.08,.22,.56),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(exitC)}));exitSign.position.set(-6.48,3.45,-12.40);doorGroup.add(exitSign);doorMark(3.8,13.28,0);
const rackCodes=['A01','A02','A03','B03','KB1','KC1','KD1','KDD','B07','X01','X02','B10','Q01','P01','O01','N01','M01','L01','C01','C02','C03','C04','E01','I01'];
const rackTagTitles={
  A01:['KỆ U','VẬT TƯ PHỤ',34,24],
  A02:['KỆ S','VẬT TƯ PHỤ',34,24],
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
const tagLayer=document.createElement('div');
tagLayer.className='rack-pins';
canvas.after(tagLayer);
const rackPicker=document.createElement('select');
rackPicker.id='rackPicker';
rackPicker.setAttribute('aria-label','Chọn kệ để chỉ đường');
rackPicker.add(new Option('Chọn kệ',''));
rackPicker.options[0].disabled=true;
const pinToggle=new Option('Ẩn nhãn kệ','toggle');
rackPicker.add(pinToggle);
document.getElementById('home').after(rackPicker);
function buildRackOptions(){
  const sorted=[...racks].sort((a,b)=>a.tag.button.title.localeCompare(b.tag.button.title,'vi',{numeric:true}));
  for(const r of sorted)rackPicker.add(new Option(r.tag.button.title,'rack:'+r.id));
}
rackPicker.onchange=()=>{
  const value=rackPicker.value;
  rackPicker.selectedIndex=0;
  if(value==='toggle'){
    tagLayer.hidden=!tagLayer.hidden;
    if(!tagLayer.hidden)positionRackPins();
    pinToggle.textContent=tagLayer.hidden?'Hiện nhãn kệ':'Ẩn nhãn kệ';
  }else navigateToRack(racks.find(r=>'rack:'+r.id===value));
};
const signMeasure=document.createElement('canvas').getContext('2d');
function makeRackTag(code,x,z,tagY=3.8){
  const [title,detail]=rackTagTitles[code]||[code,''];
  const button=document.createElement('button');
  button.type='button';
  button.className='rack-pin';
  const name=document.createElement('strong'),kind=document.createElement('span');
  name.textContent=title;
  kind.textContent=detail;
  button.append(name,kind,document.createElement('i'));
  signMeasure.font='700 11px "Segoe UI",system-ui,sans-serif';
  const titleWidth=signMeasure.measureText(title).width;
  signMeasure.font='600 9px "Segoe UI",system-ui,sans-serif';
  const halfWidth=Math.ceil(Math.max(46,titleWidth,signMeasure.measureText(detail).width)/2)+7;
  button.style.width=(halfWidth*2)+'px';
  button.title=[title,detail].filter(Boolean).join(' · ');
  button.setAttribute('aria-label','Chỉ đường đến '+button.title);
  button.hidden=true;
  button.onclick=()=>navigateToRack(racks.find(r=>r.id===code));
  tagLayer.append(button);
  return {position:new THREE.Vector3(x,tagY-.48,z),button,halfWidth,visible:true};
}
const pinPoint=new THREE.Vector3();
function positionRackPins(){
  if(tagLayer.hidden)return;
  const w=canvas.clientWidth,h=canvas.clientHeight,used=[];
  const pinKey=w+':'+h+':'+camera.fov+':'+camera.matrixWorld.elements.join(',')+':'+filterTargetRacks+':'+[...routeRackIds].join(',');
  if(positionRackPins.last===pinKey)return;
  positionRackPins.last=pinKey;
  const ordered=routeRackIds.size?[...racks].sort((a,b)=>Number(routeRackIds.has(b.id))-Number(routeRackIds.has(a.id))):racks;
  for(const r of ordered){
    const {button,position,visible}=r.tag,active=routeRackIds.has(r.id);
    const p=pinPoint.copy(position).project(camera);
    const x=Math.round((1+p.x)*w/2),y=Math.round((1-p.y)*h/2);
    const half=r.tag.halfWidth;
    let tx,ty;
    if(visible && (!routeRackIds.size||active) && p.z>=-1 && p.z<=1 && x>0 && x<w && y>=0 && y<h){
      for(const [sx,sy] of [[0,30],[-28,32],[28,32],[0,48],[-54,38],[54,38]]){
        const cx=Math.max(half+3,Math.min(w-half-3,x+sx)),cy=y-sy;
        if(cy<22||used.some(a=>Math.abs(a.x-cx)<half+a.half+7&&Math.abs(a.y-cy)<38))continue;
        if(used.some(a=>Math.abs(a.x-x)<a.half+6&&Math.abs(a.y-y)<18||Math.abs(a.px-cx)<half+6&&Math.abs(a.py-cy)<18))continue;
        tx=cx;ty=cy;used.push({x:cx,y:cy,half,px:x,py:y});break;
      }
    }
    const hide=ty===undefined;
    if(button.hidden!==hide)button.hidden=hide;
    if(hide)continue;
    button.classList.toggle('target',active);
    const dx=x-tx,dy=y-ty-18;
    if(button.dataset.offset!==dx+','+dy){
      button.dataset.offset=dx+','+dy;
      button.style.setProperty('--dx',dx+'px');
      button.style.setProperty('--dy',dy+'px');
      button.style.setProperty('--angle',Math.atan2(-dx,dy)+'rad');
      button.style.setProperty('--length',Math.hypot(dx,dy)+'px');
    }
    const transform='translate('+tx+'px,'+ty+'px) translate(-50%,-50%)';
    if(button.style.transform!==transform)button.style.transform=transform;
  }
}
function navigateToRack(r){
  if(!r)return;
  if(activeTrip){toast('Hãy đóng lộ trình nhiều điểm trước khi chọn kệ.');return}
  const route=routePoints(r,null);
  if(!route||route.points.length<2){toast('Chưa tìm được đường đến kệ này.');return}
  activeTrip=null;
  selectedItem=null;
  closeSearchPanel();
  restoreRackColors();
  routeRackIds=new Set([r.id]);
  applyRackFilter();
  lightRack(r,.18);
  drawRoute(r,null,null,route);
  $('top').click();
  const bounds=new THREE.Box3().setFromPoints(route.points.map(p=>new THREE.Vector3(p.x,0,p.z)));
  bounds.expandByPoint(new THREE.Vector3(r.x,0,r.z));
  const center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());
  const narrow=canvas.clientWidth<=760;
  const height=Math.max(21,Math.min(82,Math.max(size.z+6,(size.x+5)/camera.aspect)/(2*Math.tan(camera.fov*Math.PI/360)*(narrow ? .66 : .83))));
  const cz=center.z+(narrow?height*.08:0);
  controls.target.set(center.x,0,cz);
  camera.position.set(center.x,height,cz+.01);
  controls.update();
  setTripCollapsed(false,1);
  $('tripEdit').hidden=true;
  $('tripNav').hidden=true;
  $('tripSteps').innerHTML='<button type="button" class="trip-step active"><span class="trip-num">1</span><span class="trip-info"><b></b><span>Xem cận cảnh kệ</span></span></button>';
  $('tripSteps').querySelector('b').textContent=r.tag.button.title;
  $('tripSteps').firstElementChild.onclick=()=>focusRack(r);
  $('tripBar').hidden=false;
  $('statline').textContent=r.tag.button.title;
}
const racks=rackRegistry.map((g,i)=>{const id=rackCodes[i],section=i<3?'Khúc 1':i<18?'Khúc 2':'Kho lạnh · Khúc 3';g.userData.rackId=id;g.userData.section=section;const maxY=new THREE.Box3().setFromObject(g).max.y;const tag=makeRackTag(id,g.userData.x,g.userData.z,maxY+0.52);return{id,section,group:g,tag,...g.userData}});
const storageKey='warehouse3d-items-v1',deletedKey='warehouse3d-deleted-v1';let sharedItems=[],sharedLoadError=false,items=[],itemsLoading=true;async function loadItems(){try{
  const result=await initialInventory;
  if(result.error)throw result.error;
  sharedItems=result;
  sharedLoadError=false;
}catch(error){
  console.error('Không tải được vật tư',error);
  sharedLoadError=true;
}
try{const saved=JSON.parse(localStorage.getItem(storageKey)||'null'),deleted=JSON.parse(localStorage.getItem(deletedKey)||'[]'),local=Array.isArray(saved)?saved.filter(item=>!demoItems.some(d=>['code','name','quantity','rack','level','bin'].every(key=>item[key]===d[key]))):[];if(!localStorage.getItem('warehouse3d-u-box-top-down-v1')){let changed=false;for(const item of local){const row=String(item.binRow??'');if(['A01','KỆ U','KỆ U VẬT TƯ PHỤ'].includes(item.rack)&&['1','2','3','4'].includes(row)){item.binRow=String(5-Number(row));changed=true}}if(changed)localStorage.setItem(storageKey,JSON.stringify(saved));localStorage.setItem('warehouse3d-u-box-top-down-v1','1')}if(!localStorage.getItem('warehouse3d-restore-u-v1')&&!sharedLoadError&&Array.isArray(deleted)){const uCodes=new Set(sharedItems.filter(i=>(['A01','KỆ U','KỆ U VẬT TƯ PHỤ'].includes(i.rack))).map(i=>i.code));localStorage.setItem(deletedKey,JSON.stringify(deleted.filter(code=>!uCodes.has(code))));deleted.splice(0,deleted.length,...deleted.filter(code=>!uCodes.has(code)));localStorage.setItem('warehouse3d-restore-u-v1','1')}items=[...local.map(item=>{const shared=sharedItems.find(x=>x.code?.toLowerCase()===item.code?.toLowerCase());if(!shared)return item;const merged={...shared,...item};const changedRacks=new Set(['A01','C04','I01','L01','B07']);if(changedRacks.has(rackId(shared.rack))&&rackId(item.rack)===rackId(shared.rack)&&String(item.bin??'')===String(shared.bin??'')&&String(item.binRow??'')===String(shared.binRow??'')&&levelNumber(item.level)===levelNumber(shared.level)+1)merged.level=shared.level;for(const key of ['level','bin','binRow'])if(merged[key]==null||merged[key]==='')merged[key]=shared[key];return merged}),...sharedItems.filter(item=>!local.some(x=>x.code?.toLowerCase()===item.code?.toLowerCase())&&!(Array.isArray(deleted)&&deleted.includes(item.code)))]}catch{items=[...sharedItems]}itemsLoading=false;updateBinCodeMarkers();renderItems();$('addItem').disabled=false;}
let selectedItem=null,currentEditCode=null,activeTrip=null,multiSelectMode=false;const pickCodes=[];let routeGroup=new THREE.Group();scene.add(routeGroup);
const $=id=>document.getElementById(id),search=$('search'),results=$('results'),editor=$('editor'),form=$('itemForm');
let filterTargetRacks=false, routeRackIds=new Set();
function applyRackFilter(){
  walls.visible=!filterTargetRacks;
  for(const rack of racks){const visible=!filterTargetRacks||routeRackIds.has(rack.id);rack.group.visible=visible;rack.tag.visible=visible}
  const button=$('tripFilter');button.classList.toggle('on',filterTargetRacks);button.setAttribute('aria-pressed',String(filterTargetRacks));
  const label=filterTargetRacks?'Hiện tất cả kệ và tường':'Ẩn tường và các kệ ngoài lộ trình';button.setAttribute('aria-label',label);button.title=label;$('tripFilterLabel').textContent=filterTargetRacks?'Hiện tất cả':'Ẩn kệ khác và tường';button.hidden=routeRackIds.size===0;
}
function resetRackFilter(){filterTargetRacks=false;routeRackIds.clear();applyRackFilter()}
$('tripFilter').onclick=()=>{filterTargetRacks=!filterTargetRacks;applyRackFilter()};
const isAdmin=new URLSearchParams(location.search).get('admin')==='1';
$('addItem').hidden=!isAdmin;if($('adminNote'))$('adminNote').hidden=!isAdmin;if($('uploadModeRow'))$('uploadModeRow').hidden=!isAdmin;
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function saveItems(){localStorage.setItem(storageKey,JSON.stringify(items));updateBinCodeMarkers();renderItems()}
const RACK_ALIASES={'KỆ U':'A01','KỆ U VẬT TƯ PHỤ':'A01','KỆ T':'A03','KỆ T VẬT TƯ PHỤ':'A03','KỆ A':'B03','KỆ A BẠC ĐẠN':'B03','KỆ B':'KB1','KỆ B TẠO SỢI':'KB1','KỆ C':'KC1','KỆ C BẾ BAO':'KC1','KỆ D':'KD1','KỆ D BẾ BAO':'KD1','KỆ Đ':'KDD','KỆ Đ BẾ BAO':'KDD','KỆ V':'B07','KỆ V PHỐT, BU LÔNG':'B07','KỆ X':'X01','KỆ X BU LÔNG':'X01','KỆ X BU LONG':'X01','KỆ NHỎ':'X02','KỆ NHỎ 4 TẦNG':'X02','KỆ R':'B10','KỆ R DÂY ĐAI':'B10','KỆ Q':'Q01','KỆ Q CÔNG CỤ, DỤNG CỤ':'Q01','KỆ P':'P01','KỆ P IN':'P01','KỆ O':'O01','KỆ O TRÁNG':'O01','KỆ N':'N01','KỆ N XY LANH':'N01','KỆ M':'M01','KỆ M DỆT':'M01','KỆ L':'L01','KỆ L DỆT':'L01','KỆ K':'C04','KỆ K THIẾT BỊ ĐIỆN':'C04','KỆ E':'E01','KỆ E THIẾT BỊ ĐIỆN':'E01','KỆ F':'C03','KỆ F THIẾT BỊ ĐIỆN':'C03','KỆ G':'C02','KỆ G BẾ BAO':'C02','KỆ H':'C01','KỆ H BẾ BAO':'C01','KỆ I':'I01','KỆ I THIẾT BỊ ĐIỆN':'I01'};
const RACK_DISPLAY_NAMES={A01:'U VẬT TƯ PHỤ',A02:'S VẬT TƯ PHỤ',A03:'T VẬT TƯ PHỤ',B03:'A BẠC ĐẠN',KB1:'B TẠO SỢI',KC1:'C BẾ BAO',KD1:'D BẾ BAO',KDD:'Đ BẾ BAO',B07:'V PHỐT, BU LÔNG',X01:'X BU LÔNG',X02:'NHỎ 4 TẦNG',B10:'R DÂY ĐAI',Q01:'Q CÔNG CỤ, DỤNG CỤ',P01:'P IN',O01:'O TRÁNG',N01:'N XY LANH',M01:'M DỆT',L01:'L DỆT',C04:'K THIẾT BỊ ĐIỆN',E01:'E THIẾT BỊ ĐIỆN',C03:'F THIẾT BỊ ĐIỆN',C02:'G BẾ BAO',C01:'H BẾ BAO',I01:'I THIẾT BỊ ĐIỆN'};
function rackId(value){return RACK_ALIASES[value]||value}function rackFor(item){return racks.find(r=>r.id===rackId(item.rack))}
function levelNumber(value){return Number(String(value??'').replace(/^U/i,''))}function rackDisplay(id){const rid=rackId(id);return RACK_DISPLAY_NAMES[rid]||id}function locationText(item){const r=rackFor(item);return [item.warehouse?'Kho '+item.warehouse:'',item.rack?'Kệ '+rackDisplay(item.rack):'Chưa gán kệ',item.level!=null&&item.level!==''?(rackId(item.rack)==='X01'&&levelNumber(item.level)===1.5?'Tầng chưa có nhãn (giữa X1 và X2)':rackId(item.rack)==='A01'?'Tầng U'+levelNumber(item.level):'Tầng '+item.level):'Chưa gán tầng',item.section?'Phía '+item.section:'',faceText(item),item.bin?'Cột '+item.bin:'',item.binRow?'Hộp '+item.binRow:''].filter(Boolean).join(' · ')+(Array.isArray(item.extraLocations)&&item.extraLocations.length?' | Vị trí khác: '+item.extraLocations.map(l=>[l.rack?'Kệ '+rackDisplay(l.rack):'',l.section?'Phía '+l.section:'',faceText(l),l.level!=null&&l.level!==''?'Tầng '+l.level:'',l.bin?'Cột '+l.bin:'',l.binRow?'Hộp '+l.binRow:''].filter(Boolean).join(' · ')).join('; '):'')}
function stockStatus(i){if(i.quantity==null)return 'Chưa có số lượng tồn';if(i.minStock!=null&&Number(i.quantity)<Number(i.minStock))return 'Dưới mức tối thiểu';if(i.maxStock!=null&&Number(i.quantity)>Number(i.maxStock))return 'Trên mức tối đa';if(i.minStock!=null||i.maxStock!=null)return 'Trong mức đã đặt';return 'Chưa đặt mức tồn'}
function renderItems(){const query=search.value.trim().toLocaleLowerCase('vi');if(!query&&!(multiSelectMode&&pickCodes.length)){ $('statline').textContent=multiSelectMode?`Đã chọn ${pickCodes.length}`:`${items.length} mã vật tư`;results.classList.add('empty');results.textContent=itemsLoading?'Đang tải danh sách vật tư…':sharedLoadError?'Không tải được dữ liệu chung. Vui lòng kiểm tra mạng và tải lại trang.':'Nhập mã hoặc tên vật tư để tìm.';return}const found=items.filter(i=>(query?`${(i.extraLocations||[]).map(loc=>[loc.name,loc.rack,rackDisplay(loc.rack)].join(" ")).join(" ")} ${i.code} ${i.name} ${i.warehouse||""} ${i.rack||""} ${rackDisplay(i.rack)} ${i.level||""} ${i.face||""} ${i.bin||""} ${i.binRow||""}`.toLocaleLowerCase('vi').includes(query):pickCodes.includes(i.code)));$('statline').textContent=multiSelectMode?`Đã chọn ${pickCodes.length} · ${found.length} mã`:`${found.length}/${items.length} mã`;if(!found.length){results.textContent=itemsLoading?'Đang tải danh sách vật tư…':sharedLoadError?'Không tải được dữ liệu chung. Vui lòng kiểm tra mạng và tải lại trang.':'Chưa có vật tư hoặc không tìm thấy kết quả.';results.classList.add('empty');return}results.classList.remove('empty');results.innerHTML=found.map(i=>{const adminBtns=isAdmin?`<button data-action="edit" data-code="${esc(i.code)}">Sửa</button><button data-action="delete" data-code="${esc(i.code)}">Xóa</button>`:'';const pickIdx=pickCodes.indexOf(i.code),isPicked=pickIdx>=0;const locs=Array.isArray(i.extraLocations)&&i.extraLocations.length?[i,...i.extraLocations]:[i];const inlineRouteBtn=(!multiSelectMode&&locs.length===1)?`<button class="primary inline-route-btn" data-action="route" data-code="${esc(i.code)}" data-location="0">Chỉ đường</button>`:'';const rightHead=multiSelectMode?`<span class="pick-check" aria-hidden="true">${isPicked?pickIdx+1:''}</span>`:inlineRouteBtn;const extraRouteBtns=(!multiSelectMode&&locs.length>1)?locs.map((loc,index)=>`<button class="primary" data-action="route" data-code="${esc(i.code)}" data-location="${index}">Chỉ đường · ${esc(locationText({...loc,extraLocations:[]}))}</button>`).join(""):'';const actionRow=(extraRouteBtns||adminBtns)?`<div class="itemactions">${extraRouteBtns}${adminBtns}</div>`:'';return `<article class="item ${selectedItem?.code===i.code?'active':''} ${multiSelectMode?'selectable':''} ${multiSelectMode&&isPicked?'picked':''}" ${multiSelectMode?`data-pick-code="${esc(i.code)}"`:''}><div class="itemhead"><span class="code">${esc(i.code)}</span>${rightHead}</div><div class="itemname">${esc(i.name)}</div><div class="loc-chip">📍 ${esc(locationText(i))}</div>${actionRow}</article>`}).join('')}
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
let highlightedBoxes=[],routeAnimState=null;
function restoreRackColors(){
  highlightedBoxes=[];
  for(const r of racks)r.group.traverse(o=>{
    if(o.isMesh&&o.userData.baseMaterial){
      o.material=o.userData.baseMaterial;
      delete o.userData.baseMaterial;
    }
  });
}
function lightRack(r,intensity=0.14,skipSet=null){
  r.group.traverse(o=>{
    if(!o.isMesh||o.userData.levelTag||o.userData.location)return;
    if(skipSet&&(skipSet instanceof Set?skipSet.has(o):o===skipSet))return;
    if(!o.userData.baseMaterial)o.userData.baseMaterial=o.material;
    o.material=Array.isArray(o.material)?o.material.map(m=>{const c=m.clone();if(c.emissive){c.emissive.set('#fbbf24');c.emissiveIntensity=intensity}return c}):o.material.clone();
    if(!Array.isArray(o.material)&&o.material.emissive){o.material.emissive.set('#fbbf24');o.material.emissiveIntensity=intensity}
  });
}
const PIXEL_GRID={x0:-6.0,zTop:13.5,step:0.5,cols:28,rows:118};
function getWarehouseObstacles(){
  const obs=[
    {x0:-6.0,x1:-4.8,z0:5.24,z1:5.46,pad:0.16},
    {x0:-2.8,x1:8.0,z0:5.24,z1:5.46,pad:0.16},
    {x0:-6.0,x1:3.15,z0:-29.91,z1:-29.69,pad:0.16},
    {x0:4.45,x1:8.0,z0:-29.91,z1:-29.69,pad:0.16},
    {x0:4.33,x1:4.57,z0:-29.80,z1:-28.50,pad:0.14},
    {x0:3.10,x1:6.02,z0:-13.25,z1:-11.25,pad:0.16}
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
  if(x<-5.55||x>7.55||z<-45.00||z>13.05)return true;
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
// A tray consists of several sibling meshes. Keep the hit-test mesh stable.
const trayCache=new WeakMap();
function trayParts(box){
  if(!box)return [];
  if(trayCache.has(box))return trayCache.get(box);
  const loc=box.userData.location;
  if(!loc||!box.parent)return [box];
  const parts=box.parent.children.filter(o=>{
    const l=o.userData.location;
    return o.isMesh&&l&&l.level===loc.level&&l.column===loc.column&&l.row===loc.row&&
      l.face===loc.face&&l.section===loc.section&&o.userData.linked===box.userData.linked;
  });
  for(const part of parts)trayCache.set(part,parts);
  return parts;
}
function trayBounds(box){
  const bounds=new THREE.Box3();
  for(const part of trayParts(box))bounds.expandByObject(part);
  return bounds;
}
function faceText(item){
  const side=sideCodeOf(item);
  return side==='T'?'Mặt trái (T)':side==='P'?'Mặt phải (P)':item?.face?'Mặt '+item.face:'';
}
function sideCodeOf(item){
  const face=String(item?.face||'').trim().toUpperCase();
  if(face==='P'||face==='PHẢI')return 'P';
  if(face==='T'||face==='TRÁI')return 'T';
  return '';
}
// Use the physical side signs so mirrored aisles have opposite orientations.
function faceDirection(r,item){
  const side=sideCodeOf(item);
  if(!side)return 0;
  const sign=r.group.children.find(o=>o.userData.levelTag?.side===side);
  return sign?Math.sign(sign.position.z):0;
}
function focusDestination(r,item){
  const box=r.id==='B10'||camera.aspect<1?findPickBox(r,item):null;
  if(!box){focusRack(r,faceDirection(r,item));return}
  const center=trayBounds(box).getCenter(new THREE.Vector3());
  if(r.id==='B10'){
    focusRack(r,-1,{target:center,distance:2.2});
    return;
  }
  const target=r.axis==='x'?{...r,x:center.x}:{...r,z:center.z};
  focusRack(target,faceDirection(r,item));
}
function getApproachCandidates(r,item,boxPos=null,off=0.55){
  const hx=(r.axis==='x'?r.len:r.depth)/2,hz=(r.axis==='x'?r.depth:r.len)/2;
  const faces=[],ends=[];
  if(r.axis==='z'){
    const tz=r.z;
    const front={x:r.x+hx+off,z:tz,nx:1,nz:0};
    const back={x:r.x-hx-off,z:tz,nx:-1,nz:0};
    if(item?.face==='sau')faces.push(back,front);else faces.push(front,back);
    ends.push({x:r.x,z:r.z+hz+off,nx:0,nz:1},{x:r.x,z:r.z-hz-off,nx:0,nz:-1});
  }else{
    const side=faceDirection(r,item);
    const tx=r.x;
    const front={x:tx,z:r.z+hz+off,nx:0,nz:1};
    const back={x:tx,z:r.z-hz-off,nx:0,nz:-1};
    if(side)faces.push(side>0?front:back);else if(['B10','A03'].includes(r.id)||r.id==='E01' && [3,4].includes(levelNumber(item?.level)))faces.push(back);else if(item?.face==='sau')faces.push(back,front);else faces.push(front,back);
    ends.push({x:r.x-hx-off,z:r.z,nx:-1,nz:0},{x:r.x+hx+off,z:r.z,nx:1,nz:0});
  }
  return{faces,ends};
}
function routePoints(r,item,boxPos=null,start={x:3.75,z:12.75},nav=null){
  const obs=nav?nav.obs:getWarehouseObstacles(),grid=nav?nav.grid:buildNavGrid(obs);
  const tryGroup=(group,requireMargin=false)=>{
    let best=null,bestGoal=null,bestScore=Infinity;
    for(const c of group){
      if(isPointBlocked(c.x,c.z,obs))continue;
      if(requireMargin&&isPointBlocked(c.x+c.nx*0.35,c.z+c.nz*0.35,obs))continue;
      const path=findPixelPath(start,c,grid);
      if(!path)continue;
      if(faceDirection(r,item)){
        const last=path[path.length-1];
        if((last.z-r.z)*c.nz<r.depth/2||Math.abs(last.x-c.x)>.6)continue;
      }
      const score=path.length;
      if(score<bestScore){
        bestScore=score;best=path;bestGoal=c;
        if(item?.face&&c===group[0])break;
      }
    }
    return best?{points:best,goal:bestGoal}:null;
  };
  for(const [off,margin] of [[0.85,true],[0.55,false]]){
    const {faces}=getApproachCandidates(r,item,boxPos,off);
    const faceRes=tryGroup(faces,margin);
    if(faceRes)return faceRes;
  }
  if(faceDirection(r,item))return null;
  const {ends}=getApproachCandidates(r,item,boxPos,0.55);
  const endRes=tryGroup(ends,false);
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
function createSleekChevronTexture(){
  const c=document.createElement('canvas');
  c.width=256;c.height=128;
  const ctx=c.getContext('2d');
  ctx.fillStyle='rgba(8,145,178,0.88)';
  ctx.fillRect(0,12,256,104);
  ctx.fillStyle='rgba(255,255,255,0.82)';
  ctx.fillRect(0,10,256,5);
  ctx.fillRect(0,113,256,5);
  for(const cx of [64,192]){
    ctx.strokeStyle='rgba(255,255,255,0.96)';
    ctx.lineWidth=11;
    ctx.lineCap='round';
    ctx.lineJoin='round';
    ctx.beginPath();
    ctx.moveTo(cx-20,38);
    ctx.lineTo(cx+16,64);
    ctx.lineTo(cx-20,90);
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
function addFloatingBeacon(x,y,z,dir='y'){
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
  const pinMat=new THREE.MeshStandardMaterial({color:'#fde047',emissive:'#f59e0b',emissiveIntensity:0.85,roughness:0.22,metalness:0.25});
  const b1=new THREE.Mesh(bladeGeo,pinMat);
  const b2=new THREE.Mesh(bladeGeo,pinMat);
  b2.rotation.y=Math.PI/2;
  pin.add(b1,b2);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:createRadialGlowTexture('rgba(254,240,138,0.45)','rgba(251,191,36,0.18)'),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
  halo.position.y=0.22;halo.scale.set(0.65,0.65,1);
  pin.add(halo);
  if(dir==='-x')pin.rotation.z=-Math.PI/2;
  else if(dir==='+x')pin.rotation.z=Math.PI/2;
  else if(dir==='-z')pin.rotation.x=Math.PI/2;
  else if(dir==='+z')pin.rotation.x=-Math.PI/2;
  pin.position.set(x,y,z);
  routeGroup.add(pin);
  const axis=(dir==='x'||dir==='-x'||dir==='+x')?'x':(dir==='z'||dir==='-z'||dir==='+z')?'z':'y';
  return{pin,baseX:x,baseY:y,baseZ:z,axis};
}
function addRouteStart(startPt){
  const startDot=new THREE.Mesh(new THREE.CircleGeometry(0.18,24),new THREE.MeshBasicMaterial({color:'#06b6d4',side:THREE.DoubleSide,depthWrite:false}));
  startDot.rotation.x=-Math.PI/2;startDot.position.set(startPt.x,0.028,startPt.z);routeGroup.add(startDot);
  const startEdge=new THREE.Mesh(new THREE.RingGeometry(0.18,0.25,28),new THREE.MeshBasicMaterial({color:'#ffffff',side:THREE.DoubleSide,depthWrite:false}));
  startEdge.rotation.x=-Math.PI/2;startEdge.position.set(startPt.x,0.029,startPt.z);routeGroup.add(startEdge);
}
function addRouteStop(endPt){
  if(endPt){
    const targetDot=new THREE.Mesh(new THREE.CircleGeometry(0.20,24),new THREE.MeshBasicMaterial({color:'#facc15',side:THREE.DoubleSide,depthWrite:false}));
    targetDot.rotation.x=-Math.PI/2;targetDot.position.set(endPt.x,0.028,endPt.z);routeGroup.add(targetDot);
    const targetEdge=new THREE.Mesh(new THREE.RingGeometry(0.20,0.28,28),new THREE.MeshBasicMaterial({color:'#0891b2',side:THREE.DoubleSide,depthWrite:false}));
    targetEdge.rotation.x=-Math.PI/2;targetEdge.position.set(endPt.x,0.029,endPt.z);routeGroup.add(targetEdge);
  }
}
function addTargetHighlightVisuals(r,item,box,boxPos,endPt,goal,active=true){
  let beacon=null,cageMat=null;
  if(box&&boxPos){
    const bb=trayBounds(box),size=new THREE.Vector3(),center=new THREE.Vector3();
    bb.getSize(size);bb.getCenter(center);
    const cageGeo=new THREE.BoxGeometry(size.x+0.025,size.y+0.02,size.z+0.035);
    cageMat=new THREE.LineBasicMaterial({color:active?'#f59e0b':'#38bdf8',transparent:true,opacity:active?0.98:0.85});
    const cage=new THREE.LineSegments(new THREE.EdgesGeometry(cageGeo),cageMat);
    cage.renderOrder=5; cageMat.depthWrite=false;
    cage.position.copy(center);routeGroup.add(cage);
    const shell=new THREE.Mesh(cageGeo,new THREE.MeshBasicMaterial({color:active?'#fbbf24':'#38bdf8',transparent:true,opacity:active?0.34:0.20,depthWrite:false}));
    shell.position.copy(center);routeGroup.add(shell);
    if(active){
      const side=faceDirection(r,item);
      const gx=goal?.x??endPt.x,gz=side?r.z+side:(goal?.z??endPt.z);
      if(r.axis==='z')beacon=gx<r.x?addFloatingBeacon(bb.min.x-0.18,center.y,center.z,'+x'):addFloatingBeacon(bb.max.x+0.18,center.y,center.z,'-x');
      else beacon=gz<r.z?addFloatingBeacon(center.x,center.y,bb.min.z-0.18,'+z'):addFloatingBeacon(center.x,center.y,bb.max.z+0.18,'-z');
    }
  }else if(active){
    const hx=(r.axis==='x'?r.len:r.depth)/2,hz=(r.axis==='x'?r.depth:r.len)/2;
    const baseGeo=new THREE.PlaneGeometry(hx*2+0.36,hz*2+0.36);
    cageMat=new THREE.LineBasicMaterial({color:'#fde047',transparent:true,opacity:0.9});
    const foot=new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo),cageMat);
    foot.rotation.x=-Math.PI/2;foot.position.set(r.x,0.032,r.z);routeGroup.add(foot);
    const bx=goal?(endPt.x*0.35+r.x*0.65):r.x,bz=goal?(endPt.z*0.35+r.z*0.65):r.z;
    const rackTop=new THREE.Box3().setFromObject(r.group).max.y;
    beacon=addFloatingBeacon(bx,rackTop+0.25,bz,'y');
  }
  return{beacon,cageMat};
}
function highlightTargetLevelTags(r,item){
  const hasTargetLevel=item?.level!=null&&String(item.level).trim()!=='';
  const targetLevel=levelNumber(item?.level);
  const faceVal=sideCodeOf(item);
  const targetSide=(faceVal==='T'||faceVal==='TRÁI')?'T':(faceVal==='P'||faceVal==='PHẢI')?'P':null;
  const levelTagHighlights=[];
  if(hasTargetLevel&&Number.isInteger(targetLevel)&&targetLevel>=0){
    const tagHaloTex=createRadialGlowTexture('rgba(253,224,71,0.42)','rgba(245,158,11,0.24)');
    r.group.traverse(o=>{
      const lt=o.userData.levelTag;
      if(!lt||lt.level!==targetLevel)return;
      if(targetSide&&lt.side!=='all'&&lt.side!==targetSide)return;
      if(!o.userData.baseMaterial)o.userData.baseMaterial=o.material;
      o.material=o.material.clone();
      o.material.color.set('#facc15');
      const wPos=new THREE.Vector3(),wQuat=new THREE.Quaternion(),wScale=new THREE.Vector3();
      o.getWorldPosition(wPos);o.getWorldQuaternion(wQuat);o.getWorldScale(wScale);
      const pw=o.geometry.parameters.width*wScale.x,ph=o.geometry.parameters.height*wScale.y;
      const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:tagHaloTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
      halo.position.copy(wPos);halo.scale.set(pw*2.2,ph*2.6,1);
      routeGroup.add(halo);
      const borderMat=new THREE.LineBasicMaterial({color:'#fef08a',transparent:true,opacity:0.95});
      const border=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(pw+0.05,ph+0.05,0.025)),borderMat);
      border.position.copy(wPos);border.quaternion.copy(wQuat);
      routeGroup.add(border);
      levelTagHighlights.push({mesh:o,halo,borderMat,baseW:pw*2.2,baseH:ph*2.6});
    });
  }
  return levelTagHighlights;
}
function drawRoute(r,item,box,preparedRoute=null){
  clearRoute();
  let boxPos=null;
  if(box)boxPos=trayBounds(box).getCenter(new THREE.Vector3());
  const route=preparedRoute||routePoints(r,item,boxPos);
  if(!route||route.points.length<2){toast('Chưa tìm được lối đi phù hợp đến kệ này.');return 0}
  const curvePath=buildSmoothCurvePath(route.points);
  if(!curvePath)return 0;
  const totalLen=curvePath.getLength();
  const pts=curvePath.getSpacedPoints(Math.max(24,Math.round(totalLen*6)));
  const chevronTex=createSleekChevronTexture();
  routeGroup.add(new THREE.Mesh(buildRibbonGeometry(pts,0.30,0.025,0.85),new THREE.MeshBasicMaterial({map:chevronTex,transparent:true,depthWrite:false,side:THREE.DoubleSide})));
  const startPt=pts[0],endPt=pts[pts.length-1];
  addRouteStart(startPt);
  addRouteStop(endPt);
  const{beacon,cageMat}=addTargetHighlightVisuals(r,item,box,boxPos,endPt,route.goal,true);
  const levelTagHighlights=highlightTargetLevelTags(r,item);
  routeAnimState={chevronTex,beacon,cageMat,levelTagHighlights};
  return totalLen;
}
function highlightMatchedBox(box){
  for(const part of trayParts(box))if(!highlightedBoxes.includes(part))highlightTrayPart(part);
}
function highlightTrayPart(box){
  if(!box)return;
  if(!box.userData.baseMaterial)box.userData.baseMaterial=box.material;
  box.material=box.material.clone();
  if(box.material.transparent)box.material.opacity=.18;
  box.material.emissive?.set('#ffb300');
  box.material.emissiveIntensity=.5;
  box.material.color?.set('#f6b733');
  if(!highlightedBoxes.includes(box))highlightedBoxes.push(box);
}
function setTripCollapsed(collapsed,count){
  if($('tripCard'))$('tripCard').hidden=collapsed;
  if($('tripBubble'))$('tripBubble').hidden=!collapsed;
  if(count!=null&&$('tripBubbleCount'))$('tripBubbleCount').textContent=String(count);
}
function formatShortTripLoc(r,item){
  const rackShort=rackTagTitles[r?.id]?.[0]||(r?`Kệ ${rackDisplay(r.id)}`:'');
  return [rackShort,item.section,faceText(item),item.level!=null&&item.level!==''?(rackId(item.rack)==='A01'?'U'+levelNumber(item.level):`Tầng ${item.level}`):'',item.bin?`Cột ${item.bin}`:'',item.binRow?`Hộp ${item.binRow}`:''].filter(Boolean).join(' · ');
}
function updateTripBarSingle(item,r){
  setTripCollapsed(false,1);
  if($('tripEdit'))$('tripEdit').hidden=false;
  $('tripNav').hidden=true;
  $('tripSteps').innerHTML=`<button type="button" class="trip-step active" data-focus-single="1"><span class="trip-num">1</span><span class="trip-info"><b>${esc(item.code)} · ${esc(item.name||'')}</b><span>${esc(formatShortTripLoc(r,item))}</span></span></button>`;
  $('tripSteps').firstElementChild?.addEventListener('click',()=>focusDestination(r,item));
  $('tripBar').hidden=false;
}
function showItem(item){
  activeTrip=null;
  activeTrip=null;
  const r=rackFor(item);
  if(!r){toast('Mặt hàng chưa được gán vào dãy kệ.');return}
  selectedItem=item;
  routeRackIds=new Set([r.id]);applyRackFilter();
  restoreRackColors();
  renderItems();
  $('statline').textContent=`${item.code} · ${locationText(item)}`;
  $('top').click();
  let matchedBox=null;
  if(r.id==='A01'||r.id==='X02'){
    const col=Number(item.bin),row=Number(item.binRow),level=levelNumber(item.level);
    if(Number.isInteger(col)&&col>=1&&col<=(r.id==='A01'?13:4)&&Number.isInteger(row)&&row>=1&&row<=4&&Number.isInteger(level)&&level>=(r.id==='A01'?1:4)&&level<=(r.id==='A01'?3:4)){
      matchedBox=r.group.children.find(o=>o.userData.location?.level===level&&o.userData.location?.column===col&&o.userData.location?.row===5-row)||null;
      if(matchedBox){highlightMatchedBox(matchedBox);toast(`Đến ${locationText(item)}`)}
      else toast('Không tìm thấy hộp tương ứng trên mô hình.');
    }else{
      toast(r.id==='A01'?'Chưa đủ vị trí: hãy nhập tầng 1–3, cột 1–13 và hộp 1–4.':'Chưa đủ vị trí của kệ nhỏ.');
    }
  }else if(['B03','C04','E01','I01','X01','B07','L01','M01','C02','C03','KDD','KD1','KC1','KB1','N01','O01','P01','Q01'].includes(r.id)&&(r.id==='X01'?[1,1.5,2,3,4,5]:[0,1,2,3,4,5]).includes(levelNumber(item.level))){
    matchedBox=findPickBox(r,item);
    if(matchedBox){highlightMatchedBox(matchedBox);toast(`Đến ${locationText(item)}`)}
    else toast(`Chưa đủ thông tin tầng, cột hoặc hộp của kệ ${rackDisplay(r.id)}.`);
  }else{
    toast('Đã đến dãy kệ.');
  }
  lightRack(r,matchedBox?0.10:0.16,matchedBox);
  const dist=drawRoute(r,item,matchedBox);
  updateTripBarSingle(item,r,dist);
}
function closeSearchPanel(){$('searchPanel').hidden=true;$('searchToggle').setAttribute('aria-expanded','false')}
function renderPickList(){
  const n=pickCodes.length;
  const badge=$('searchPickBadge');
  if(badge){badge.hidden=n===0;badge.textContent=String(n)}
  const toggleBtn=$('multiPickToggle'),cancelBtn=$('cancelMultiPick'),routeBtn=$('routeMultiPick');
  if(toggleBtn)toggleBtn.hidden=multiSelectMode;
  if(cancelBtn)cancelBtn.hidden=!multiSelectMode;
  if(routeBtn){
    routeBtn.hidden=!multiSelectMode;
    routeBtn.disabled=n===0;
    routeBtn.textContent=`Tìm đường (${n})`;
  }
}
$('multiPickToggle').onclick=()=>{
  multiSelectMode=true;
  renderPickList();
  renderItems();
};
$('cancelMultiPick').onclick=()=>{
  multiSelectMode=false;
  pickCodes.length=0;
  activeTrip=null;selectedItem=null;resetRackFilter();$('tripBar').hidden=true;clearRoute();restoreRackColors();
  renderPickList();
  renderItems();
};
const oldBinLabelColors=new Set([
  'e4c568','e4cc69','e6cb67','e6cc75','eaa19b','e5bf62','e4a5b2','e5bf88',
  'e5d18c','b7d99d','e6b0a7','e6a456','f1ca62','db9b66','e2b0a7','b6cc87'
]);
const codeMarkerGeometry=new THREE.BoxGeometry(1,.024,.012);
const codeMarkerMaterial=new THREE.MeshBasicMaterial({color:0xffd54a});
const codeMarkersByRack=new Map();
function updateBinCodeMarkers(){
  for(const rack of racks){
    if(codeMarkersByRack.has(rack.id))continue;
    const negativeFront=['C04','E01','L01','M01','C01'].includes(rack.id),markers=new Map(),entries=[];
    for(const part of rack.group.children){
      const {width,height,depth}=part.geometry?.parameters??{};
      const oldLabel=oldBinLabelColors.has(part.material?.color?.getHexString()) && (part.isInstancedMesh || depth<=.015);
      if(oldLabel)part.visible=false;
      const pos=part.userData.location;
      if(!pos||oldLabel||!width||!depth)continue;
      const key=binLocationKey(pos.level,pos.column,pos.row,pos.face);
      if(markers.has(key))continue;
      const direction=pos.face? (['N01','O01','P01','Q01'].includes(rack.id)?(pos.face==='T'?-1:1):(pos.face==='P'?-1:1)) : negativeFront?-1:1;
      const y=height<=.04?part.position.y+.05:part.position.y-height/2+.06;
      const entry={index:entries.length,x:part.position.x,y,z:part.position.z+direction*(depth/2+.04),width:width*.68,visible:false};
      entries.push(entry);markers.set(key,entry);
    }
    const mesh=new THREE.InstancedMesh(codeMarkerGeometry,codeMarkerMaterial,entries.length);
    mesh.frustumCulled=false;rack.group.add(mesh);
    codeMarkersByRack.set(rack.id,{markers,entries,mesh});
  }
  for(const group of codeMarkersByRack.values())for(const entry of group.entries)entry.visible=false;
  for(const item of items){
    if(!String(item.code??'').trim())continue;
    for(const loc of [item,...(Array.isArray(item.extraLocations)?item.extraLocations:[])]){
      const id=rackId(loc.rack),level=levelNumber(loc.level);
      if(!loc.bin||!loc.binRow||loc.level==null||loc.level==='')continue;
      const row=(id==='A01'||id==='X02')?5-Number(loc.binRow):id==='C04'&&level===4?loc.binRow:Number(loc.binRow);
      const face=['B03','C02','C03','KD1','KC1','KB1','N01','O01','P01','Q01'].includes(id)?String(loc.face||'P').toUpperCase():'';
      const marker=codeMarkersByRack.get(id)?.markers.get(binLocationKey(level,Number(loc.bin),row,face));
      if(marker)marker.visible=true;
    }
  }
  const matrix=new THREE.Matrix4(),position=new THREE.Vector3(),scale=new THREE.Vector3(),rotation=new THREE.Quaternion();
  for(const {entries,mesh} of codeMarkersByRack.values()){
    for(const entry of entries){
      position.set(entry.x,entry.y,entry.z);scale.set(entry.visible?entry.width:0,entry.visible?1:0,entry.visible?1:0);
      matrix.compose(position,rotation,scale);mesh.setMatrixAt(entry.index,matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
  }
}

function binLocationKey(level,column,row,face=''){
  return JSON.stringify([level,column,row,face]);
}
function findPickBox(r,item){
  if(r.id==='KD1' && levelNumber(item.level)===5 && !item.bin) return r.group.children.find(o=>o.userData.itemCode===item.code)||null;
  if(r.id==='KDD' && levelNumber(item.level)===5 && !item.bin) return r.group.children.find(o=>o.userData.itemCode===item.code)||null;
  const col=Number(item.bin),level=levelNumber(item.level),row=level===4&&r.id==='C04'?item.binRow:Number(item.binRow);
  if(!col||!row||!Number.isFinite(level))return null;
  const modelRow=(r.id==='A01'||r.id==='X02')?5-row:row;
  return r.group.children.find(o=>o.userData.location?.level===level&&o.userData.location?.column===col&&o.userData.location?.row===modelRow&&(!['B03','C02','C03','KD1','KC1','KB1','N01','O01','P01','Q01'].includes(r.id)||o.userData.location?.face===sideCodeOf(item)))||null;
}
function addNumberedStop(n,point,color='#176b94',y=1.25,size=0.34){
  const c=document.createElement('canvas');c.width=128;c.height=128;const ctx=c.getContext('2d');
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(64,64,54,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#ffffff';ctx.lineWidth=8;ctx.stroke();
  ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 64px system-ui';ctx.fillText(String(n),64,67);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,depthTest:false}));
  sprite.position.set(point.x,y,point.z);sprite.scale.set(size,size,1);routeGroup.add(sprite);
}
function buildTripFromCodes(codes){
  const obs=getWarehouseObstacles(),grid=buildNavGrid(obs),nav={obs,grid};
  let start={x:3.75,z:12.75},totalLen=0;const stops=[],problems=[];
  for(const code of codes){
    const item=items.find(i=>i.code===code),r=item&&rackFor(item);
    if(!r){problems.push(`${code}: chưa có kệ`);continue}
    const box=findPickBox(r,item),boxPos=box?trayBounds(box).getCenter(new THREE.Vector3()):null;
    const route=routePoints(r,item,boxPos,start,nav);
    if(!route){problems.push(`${item.code}: chưa tìm được đường`);continue}
    const curve=buildSmoothCurvePath(route.points);
    if(curve)totalLen+=curve.getLength();
    const endPt=route.points[route.points.length-1];
    stops.push({item,r,box,boxPos,route,curve,endPt});
    start={x:endPt.x,z:endPt.z};
  }
  return{stops,totalLen,problems};
}
function renderTrip(flyToActive=true){
  if(!activeTrip||!activeTrip.stops.length)return;
  clearRoute();restoreRackColors();
  const {stops,activeIndex,totalLen}=activeTrip;
  const chevronTex=createSleekChevronTexture(),placedPins=[],stopBoxes=new Set(stops.map(s=>s.box).filter(Boolean)),litRacks=new Set(),seenTags=new Set(),allTagHighlights=[];
  addRouteStart({x:3.75,z:12.75});
  let activeBeacon=null,activeCageMat=null;
  for(let i=0;i<stops.length;i++){
    const s=stops[i],isActive=i===activeIndex;
    addRouteStop(s.endPt);
    if(s.curve){
      const pts=s.curve.getSpacedPoints(Math.max(2,Math.round(s.curve.getLength()*6)));
      routeGroup.add(new THREE.Mesh(buildRibbonGeometry(pts,.28,.025+i*.0015,.85),new THREE.MeshBasicMaterial({map:chevronTex,transparent:true,opacity:1,depthWrite:false,side:THREE.DoubleSide})));
    }
    if(s.boxPos){
      const nx=s.route?.goal?.nx??0,nz=s.route?.goal?.nz??0;
      const extent=trayBounds(s.box).getSize(new THREE.Vector3());
      const px=s.boxPos.x+nx*(extent.x/2+.08),pz=s.boxPos.z+nz*(extent.z/2+.08);
      const sameBox=placedPins.filter(p=>Math.hypot(p.x-px,p.z-pz)<0.22&&Math.abs(p.y-s.boxPos.y)<0.22).length;
      const off=(sameBox%2===1?1:-1)*Math.ceil(sameBox/2)*0.22;
      const pinPt={x:px+(s.r.axis==='x'?off:0),z:pz+(s.r.axis==='z'?off:0)};
      placedPins.push({...pinPt,y:s.boxPos.y});
      addNumberedStop(i+1,pinPt,isActive?'#d97706':'#176b94',s.boxPos.y+0.16,0.32);
    }else{
      const stack=placedPins.filter(p=>Math.hypot(p.x-s.endPt.x,p.z-s.endPt.z)<.75).length;
      placedPins.push({...s.endPt,y:1.05});
      addNumberedStop(i+1,s.endPt,isActive?'#d97706':'#176b94',1.05+stack*0.42,0.40);
    }
    highlightMatchedBox(s.box);
    const{beacon,cageMat}=addTargetHighlightVisuals(s.r,s.item,s.box,s.boxPos,s.endPt,s.route.goal,isActive);
    if(isActive){activeBeacon=beacon;activeCageMat=cageMat}
    for(const h of highlightTargetLevelTags(s.r,s.item)){
      if(seenTags.has(h.mesh)){routeGroup.remove(h.halo)}
      else{seenTags.add(h.mesh);allTagHighlights.push(h)}
    }
    if(!litRacks.has(s.r.id)){litRacks.add(s.r.id);lightRack(s.r,s.box?0.10:0.16,stopBoxes)}
  }
  const active=stops[activeIndex];
  routeAnimState={chevronTex,beacon:activeBeacon,cageMat:activeCageMat,levelTagHighlights:allTagHighlights};
  selectedItem=active.item;
  renderItems();
  setTripCollapsed(false,stops.length);
  if($('tripEdit'))$('tripEdit').hidden=false;
  $('tripNav').hidden=stops.length<2;
  $('tripProgress').textContent=`${activeIndex+1} / ${stops.length}`;
  $('tripPrev').disabled=activeIndex===0;
  $('tripNext').disabled=activeIndex===stops.length-1;
  $('tripSteps').innerHTML=stops.map((s,i)=>{
    const isActive=i===activeIndex;
    return `<button type="button" class="trip-step ${isActive?'active':''}" data-trip-idx="${i}"><span class="trip-num">${i+1}</span><span class="trip-info"><b>${esc(s.item.code)} · ${esc(s.item.name||'')}</b><span>${esc(formatShortTripLoc(s.r,s.item))}</span></span></button>`;
  }).join('');
  $('tripBar').hidden=false;
  if(flyToActive)focusDestination(active.r,active.item);
}
function sortPickCodesNearest(){
  if(pickCodes.length<2)return;
  const obs=getWarehouseObstacles(),grid=buildNavGrid(obs),nav={obs,grid};
  const remaining=[...pickCodes],ordered=[];let start={x:3.75,z:12.75};
  while(remaining.length){
    let bestIdx=0,bestSteps=Infinity,bestEnd=start;
    for(let i=0;i<remaining.length;i++){
      const item=items.find(x=>x.code===remaining[i]),r=item&&rackFor(item);
      if(!r)continue;
      const box=findPickBox(r,item),boxPos=box?trayBounds(box).getCenter(new THREE.Vector3()):null;
      const route=routePoints(r,item,boxPos,start,nav);
      if(route&&route.points.length<bestSteps){bestSteps=route.points.length;bestIdx=i;bestEnd=route.points[route.points.length-1]}
    }
    ordered.push(remaining.splice(bestIdx,1)[0]);
    start={x:bestEnd.x,z:bestEnd.z};
  }
  pickCodes.splice(0,pickCodes.length,...ordered);
  renderPickList();
}
function routeSelectedPicks(){
  if(!pickCodes.length)return;
  if(pickCodes.length>=2)sortPickCodesNearest();
  const {stops,totalLen,problems}=buildTripFromCodes(pickCodes);
  if(!stops.length){toast(problems.join('; ')||'Chưa tìm được lộ trình phù hợp.');return}
  if(stops.length===1&&!problems.length){closeSearchPanel();showItem(stops[0].item);return}
  activeTrip={stops,activeIndex:0,totalLen};
  routeRackIds=new Set(stops.map(stop=>stop.r.id));applyRackFilter();
  if(problems.length)toast(problems.join('; '));
  closeSearchPanel();
  renderTrip(false);
  $('top').click();
}
$('routeMultiPick').onclick=routeSelectedPicks;
$('tripSteps').addEventListener('click',e=>{
  if(!activeTrip)return;
  const row=e.target.closest('[data-trip-idx]');
  if(row){activeTrip.activeIndex=Number(row.dataset.tripIdx);renderTrip(true)}
});
$('tripPrev').onclick=()=>{if(activeTrip&&activeTrip.activeIndex>0){activeTrip.activeIndex--;renderTrip(true)}};
$('tripNext').onclick=()=>{if(activeTrip&&activeTrip.activeIndex<activeTrip.stops.length-1){activeTrip.activeIndex++;renderTrip(true)}};
$('tripMinimize').onclick=()=>setTripCollapsed(true);
$('tripBubble').onclick=()=>setTripCollapsed(false);
$('tripEdit').onclick=()=>{
  if(activeTrip&&!pickCodes.length){
    for(const s of activeTrip.stops)if(!pickCodes.includes(s.item.code))pickCodes.push(s.item.code);
  }else if(selectedItem&&!pickCodes.length){
    pickCodes.push(selectedItem.code);
  }
  multiSelectMode=true;
  switchPanelTab('search');
  $('searchPanel').hidden=false;
  $('searchToggle').setAttribute('aria-expanded','true');
  renderPickList();
  renderItems();
};
$('tripClear').onclick=()=>{activeTrip=null;selectedItem=null;resetRackFilter();clearRoute();restoreRackColors();renderItems();$('tripBar').hidden=true};
function updateLevelLabels(){const isU=rackId(form.elements.rack.value)==='A01',isX=rackId(form.elements.rack.value)==='X01';for(const o of form.elements.level.options){if(!o.value)continue;o.textContent=o.value==='1.5'?'Tầng chưa có nhãn (giữa X1 và X2)':isU?'U'+o.value:'Tầng '+o.value;o.hidden=(isU&&o.value==='6')||(o.value==='1.5'&&!isX)}}
function openEditor(item){editor.hidden=false;currentEditCode=item?.code||null;$('editorTitle').textContent=item?'Sửa mặt hàng':'Thêm mặt hàng';form.elements.code.value=item?.code||'';form.elements.code.readOnly=!!item;form.elements.name.value=item?.name||'';form.elements.quantity.value=item?.quantity??'';form.elements.minStock.value=item?.minStock??'';form.elements.maxStock.value=item?.maxStock??'';form.elements.rack.value=rackId(item?.rack)==='A01'?'KỆ U VẬT TƯ PHỤ':(rackId(item?.rack)||'');updateLevelLabels();form.elements.level.value=item?.level!=null&&item.level!==''?String(levelNumber(item.level)):'';form.elements.bin.value=item?.bin||'';form.elements.face.value=item?.face||'';form.elements.binRow.value=item?.binRow||'';editor.scrollIntoView({behavior:'smooth',block:'nearest'})}
for(const r of racks){const o=document.createElement('option');o.value=r.id==='A01'?'KỆ U VẬT TƯ PHỤ':r.id;o.textContent=`${rackDisplay(r.id)}`;$('rackSelect').append(o)}
form.elements.rack.addEventListener('change',()=>{updateLevelLabels();if(rackId(form.elements.rack.value)==='A01'&&form.elements.level.value==='6')form.elements.level.value=''});search.addEventListener('input',renderItems);$('addItem').onclick=()=>openEditor(null);$('cancelEdit').onclick=()=>{editor.hidden=true;currentEditCode=null};form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),code=String(d.get('code')).trim(),item={...(items.find(i=>i.code===currentEditCode)||{}),code,name:String(d.get('name')).trim(),quantity:String(d.get('quantity')).trim()===''?null:Math.max(0,Number(d.get('quantity'))||0),minStock:String(d.get('minStock')).trim()===''?null:Number(d.get('minStock')),maxStock:String(d.get('maxStock')).trim()===''?null:Number(d.get('maxStock')),rack:String(d.get('rack')),level:d.get('level')?(rackId(String(d.get('rack')))==='A01'?'U'+d.get('level'):Number(d.get('level'))):null,bin:String(d.get('bin')).trim(),face:String(d.get('face')),binRow:String(d.get('binRow'))};let deleted;try{deleted=JSON.parse(localStorage.getItem(deletedKey)||'[]');if(Array.isArray(deleted))localStorage.setItem(deletedKey,JSON.stringify(deleted.filter(v=>v.toLowerCase()!==code.toLowerCase())))}catch{}const idx=items.findIndex(i=>i.code===currentEditCode||i.code.toLowerCase()===code.toLowerCase());if(idx>=0)items[idx]=item;else items.unshift(item);saveItems();editor.hidden=true;search.value=code;renderItems();toast(`Đã lưu ${code}`)};
function togglePickCode(code){
  const idx=pickCodes.indexOf(code);
  if(idx>=0)pickCodes.splice(idx,1);
  else{pickCodes.push(code);multiSelectMode=true}
  if(activeTrip){activeTrip=null;$('tripBar').hidden=true;clearRoute();restoreRackColors()}
  renderPickList();
  renderItems();
}
results.addEventListener('click',e=>{
  const b=e.target.closest('button[data-action]');
  if(b){
    const i=items.find(x=>x.code===b.dataset.code);if(!i)return;
    if(b.dataset.action==='pick'){togglePickCode(i.code);return}
    if(b.dataset.action==='route'){const index=Number(b.dataset.location||0),loc=index>0?i.extraLocations?.[index-1]:null;if(index>0&&!loc)return;closeSearchPanel();showItem(loc?{...i,section:'',face:'',binRow:'',...loc,extraLocations:[]}:i)}
    if(b.dataset.action==='edit')openEditor(i);
    if(b.dataset.action==='delete'){if(sharedItems.some(x=>x.code===i.code)){let deleted;try{deleted=JSON.parse(localStorage.getItem(deletedKey)||'[]');if(!Array.isArray(deleted))deleted=[]}catch{deleted=[]}if(!deleted.includes(i.code))deleted.push(i.code);localStorage.setItem(deletedKey,JSON.stringify(deleted))}items=items.filter(x=>x.code!==i.code);const pIdx=pickCodes.indexOf(i.code);if(pIdx>=0){pickCodes.splice(pIdx,1);renderPickList()}if(selectedItem?.code===i.code){selectedItem=null;activeTrip=null;$('tripBar').hidden=true;clearRoute();restoreRackColors()}saveItems()}
    return;
  }
  if(multiSelectMode){
    const card=e.target.closest('.item[data-pick-code]');
    if(card)togglePickCode(card.dataset.pickCode);
  }
});
$('addItem').disabled=true;renderPickList();renderItems();
const {focusRack, updateCameraFlight} = taoDieuKhienCamera({THREE, camera, controls, canvas, racks, rackRegistry, toast, walls});
function switchPanelTab(tab){
  const isUpload=tab==='upload';
  $('tabSearch').classList.toggle('on',!isUpload);
  $('tabSearch').setAttribute('aria-selected',String(!isUpload));
  $('tabUpload').classList.toggle('on',isUpload);
  $('tabUpload').setAttribute('aria-selected',String(isUpload));
  $('tabSearchBody').hidden=isUpload;
  $('tabUploadBody').hidden=!isUpload;
  if(!isUpload)$('search').focus();
  else refreshResetBtn();
}
function refreshResetBtn(){const b=$('resetLocalData');if(b)b.hidden=!isAdmin||!(localStorage.getItem(storageKey)||localStorage.getItem(deletedKey))}
$('tabSearch').onclick=()=>switchPanelTab('search');
$('tabUpload').onclick=()=>switchPanelTab('upload');

let uploadMode='pick',lastUploadData=null,pdfJsPromise=null;
function normalizeHeader(v){return String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9]/g,'')}
function parseDelimitedText(text){
  const clean=String(text||'').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const firstLine=clean.split('\n').find(l=>l.trim())||'';
  const delim=(firstLine.match(/;/g)||[]).length>(firstLine.match(/,/g)||[]).length?';':firstLine.includes('\t')?'\t':',';
  const rows=[];let row=[],cell='',inQuotes=false;
  for(let i=0;i<clean.length;i++){
    const ch=clean[i];
    if(inQuotes){
      if(ch==='"'&&clean[i+1]==='"'){cell+='"';i++}
      else if(ch==='"')inQuotes=false;
      else cell+=ch;
    }else if(ch==='"'){inQuotes=true}
    else if(ch===delim){row.push(cell.trim());cell=''}
    else if(ch==='\n'){row.push(cell.trim());if(row.some(Boolean))rows.push(row);row=[];cell=''}
    else cell+=ch;
  }
  row.push(cell.trim());
  if(row.some(Boolean))rows.push(row);
  return rows;
}
async function loadPdfJs(){
  if(!pdfJsPromise){
    pdfJsPromise=(async()=>{
      const CDN='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.6.82/build';
      const mod=await import(`${CDN}/pdf.min.mjs`);
      try{if(!globalThis.pdfjsWorker)globalThis.pdfjsWorker=await import(`${CDN}/pdf.worker.min.mjs`)}catch{}
      try{
        const wCode=await (await fetch(`${CDN}/pdf.worker.min.mjs`)).text();
        mod.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([wCode],{type:'text/javascript'}));
      }catch{}
      return mod;
    })().catch(err=>{pdfJsPromise=null;throw err});
  }
  return pdfJsPromise;
}
function isLikelyPartCode(token,docNo=''){
  const t=String(token??'').trim();
  if(!t||t.length<5||t.length>28)return false;
  if(docNo&&t.toUpperCase()===docNo.toUpperCase())return false;
  if(/^\d+IS\d+-\d+$/i.test(t))return false;
  if(!/\d/.test(t)||!/[A-Za-z]/.test(t))return false;
  return /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/.test(t);
}
function extractPdfRequisition(pagesLines){
  const byLower=new Map(items.map(i=>[i.code.toLowerCase(),i]));
  const fullText=pagesLines.flat().map(l=>l.map(t=>t.str).join(' ')).join('\n');
  const docMatch=fullText.match(/Số\s*chứng\s*từ\s*:?\s*([0-9A-Za-z-]+)/i)||fullText.match(/\b(\d+IS\d+-\d+)\b/i);
  const docNo=docMatch?docMatch[1].trim():'';
  const extracted=[];
  for(const lines of pagesLines){
    let headerIdx=-1,colDefs=[];
    for(let li=0;li<lines.length;li++){
      const norms=lines[li].map(t=>({str:t.str,x:t.x,n:normalizeHeader(t.str)}));
      const hasMa=norms.some(t=>t.n==='mahang'||t.n==='ma');
      const hasTenOrKho=norms.some(t=>t.n==='tenhang'||t.n==='yeucau'||t.n==='kho');
      if(hasMa&&hasTenOrKho){
        headerIdx=li;
        const targets=[['code',['mahang','ma']],['name',['tenhang','ten']],['warehouse',['kho']],['machine',['mamay']],['unit',['dvt']],['requested',['yeucau']],['actual',['thucxuat']],['note',['ghichu']]];
        for(const [field,aliases] of targets){
          const hit=norms.find(t=>aliases.includes(t.n));
          if(hit)colDefs.push({field,x:hit.x});
        }
        colDefs.sort((a,b)=>a.x-b.x);
        break;
      }
    }
    if(headerIdx>=0&&colDefs.length){
      const bounds=colDefs.map((c,i)=>({
        field:c.field,
        minX:i===0?-Infinity:(colDefs[i-1].x+c.x)/2-8,
        maxX:i===colDefs.length-1?Infinity:(c.x+colDefs[i+1].x)/2-8
      }));
      const colOf=x=>(bounds.find(b=>x>=b.minX&&x<b.maxX)||bounds[bounds.length-1]).field;
      let cur=null;
      for(let li=headerIdx+1;li<lines.length;li++){
        const line=lines[li];
        const joinedNorm=normalizeHeader(line.map(t=>t.str).join(' '));
        if(joinedNorm.startsWith('tongcong')||joinedNorm.includes('tpvattu')||joinedNorm.includes('ngaythangnam'))break;
        const buckets={code:[],name:[],warehouse:[],unit:[],requested:[]};
        for(const t of line){
          const f=colOf(t.x);
          if(buckets[f])buckets[f].push(t.str);
        }
        const codeCandidate=buckets.code.join('').trim();
        const isCodeToken=byLower.has(codeCandidate.toLowerCase())||isLikelyPartCode(codeCandidate,docNo);
        if(isCodeToken){
          if(cur)extracted.push(cur);
          cur={code:codeCandidate,nameParts:[...buckets.name],warehouse:buckets.warehouse.join(' ').trim(),unit:buckets.unit.join(' ').trim(),requested:buckets.requested.join(' ').trim()};
        }else if(cur){
          if(buckets.name.length)cur.nameParts.push(...buckets.name);
          if(!cur.warehouse&&buckets.warehouse.length)cur.warehouse=buckets.warehouse.join(' ').trim();
          if(!cur.unit&&buckets.unit.length)cur.unit=buckets.unit.join(' ').trim();
          if(!cur.requested&&buckets.requested.length)cur.requested=buckets.requested.join(' ').trim();
        }
      }
      if(cur)extracted.push(cur);
    }
  }
  if(!extracted.length){
    const seen=new Set();
    for(const lines of pagesLines)for(const line of lines)for(const t of line){
      const hit=byLower.get(t.str.trim().toLowerCase());
      const raw=hit?hit.code:isLikelyPartCode(t.str,docNo)?t.str.trim():'';
      if(raw&&!seen.has(raw.toLowerCase())){seen.add(raw.toLowerCase());extracted.push({code:raw,nameParts:[],warehouse:'',unit:'',requested:''})}
    }
  }
  return{
    kind:'rows',
    docNo,
    rows:[['Mã hàng','Tên hàng','Kho','Đvt','Yêu cầu'],...extracted.map(e=>[e.code,e.nameParts.join(' ').replace(/\s+/g,' ').trim(),e.warehouse,e.unit,e.requested])]
  };
}
async function readWorkbookRows(file){
  const ext=file.name.split('.').pop()?.toLowerCase()||'';
  if(ext==='pdf'){
    let pdfjs;
    try{pdfjs=await loadPdfJs()}
    catch{throw new Error('Không tải được bộ đọc PDF. Vui lòng kiểm tra kết nối mạng.')}
    const pdf=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
    const pagesLines=[];
    for(let p=1;p<=pdf.numPages;p++){
      const page=await pdf.getPage(p);
      const tc=await page.getTextContent();
      const rawItems=(tc.items||[]).filter(it=>it.str&&it.str.trim()).map(it=>({str:it.str.trim(),x:it.transform?.[4]??0,y:it.transform?.[5]??0}));
      rawItems.sort((a,b)=>b.y-a.y||a.x-b.x);
      const lines=[];
      for(const it of rawItems){
        const last=lines[lines.length-1];
        if(last&&Math.abs(last[0].y-it.y)<=3.5)last.push(it);
        else lines.push([it]);
      }
      for(const line of lines)line.sort((a,b)=>a.x-b.x);
      pagesLines.push(lines);
    }
    if(!pagesLines.some(l=>l.length))throw new Error('File PDF chưa có lớp chữ (nếu là bản scan ảnh, hãy dùng PDF xuất từ phần mềm hoặc Excel/CSV).');
    return extractPdfRequisition(pagesLines);
  }
  if(ext==='json'){
    const parsed=JSON.parse(await file.text());
    const list=Array.isArray(parsed)?parsed:Array.isArray(parsed?.items)?parsed.items:null;
    if(!list)throw new Error('File JSON phải là một mảng danh sách vật tư.');
    return{kind:'objects',list};
  }
  if(ext==='csv'||ext==='txt'){
    return{kind:'rows',rows:parseDelimitedText(await file.text())};
  }
  if(ext==='xlsx'||ext==='xls'){
    let XLSX;
    try{XLSX=await import('https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs')}
    catch{throw new Error('Không tải được bộ đọc Excel (.xlsx). Vui lòng kiểm tra mạng hoặc lưu file sang .csv/.json.')}
    const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});
    const sheet=wb.Sheets[wb.SheetNames[0]];
    if(!sheet)throw new Error('File Excel không có dữ liệu.');
    return{kind:'rows',rows:XLSX.utils.sheet_to_json(sheet,{header:1,defval:''})};
  }
  throw new Error('Định dạng chưa hỗ trợ. Chọn .pdf, .xlsx, .xls, .csv, .txt hoặc .json.');
}
const HEADER_FIELDS={code:['code','mahang','mavattu','ma','sku','itemcode'],name:['name','tenhang','tenvattu','ten','mota','description'],warehouse:['warehouse','kho'],quantity:['quantity','soluong','ton','tonkho','sl','qty'],requested:['requested','yeucau'],rack:['rack','ke','dayke','vitrike'],level:['level','tang'],face:['face','mat','matke'],bin:['bin','cot','cothop','col'],binRow:['binrow','hop','vitritrongchong','khay','o'],unit:['unit','donvi','dvt'],minStock:['minstock','tontoithieu','min'],maxStock:['maxstock','tontoida','max']};
function mapHeaderColumns(headerRow){
  const cols={};
  headerRow.forEach((cell,idx)=>{
    const norm=normalizeHeader(cell);
    for(const [field,aliases] of Object.entries(HEADER_FIELDS)){
      if(cols[field]==null&&aliases.includes(norm))cols[field]=idx;
    }
  });
  return cols;
}
function rowsToObjects(parsed){
  if(parsed.kind==='objects'){
    return parsed.list.map(v=>typeof v==='string'?{code:v.trim()}:v).filter(v=>v&&v.code!=null&&String(v.code).trim());
  }
  const rows=parsed.rows||[];
  if(!rows.length)return[];
  const cols=mapHeaderColumns(rows[0]);
  const hasHeader=Object.keys(cols).length>0;
  const dataRows=hasHeader?rows.slice(1):rows;
  if(!hasHeader){
    return dataRows.flatMap(r=>r.map(c=>String(c??'').trim()).filter(Boolean).map(code=>({code})));
  }
  return dataRows.map(r=>{
    const codeIdx=cols.code??0;
    const rawCode=String(r[codeIdx]??'').trim();
    if(!rawCode)return null;
    const obj={code:rawCode};
    for(const field of ['name','warehouse','rack','face','binRow','unit']){
      if(cols[field]!=null&&String(r[cols[field]]??'').trim()!=='')obj[field]=String(r[cols[field]]).trim();
    }
    if(cols.bin!=null&&String(r[cols.bin]??'').trim()!=='')obj.bin=String(r[cols.bin]).trim();
    if(cols.level!=null&&String(r[cols.level]??'').trim()!==''){
      const lv=String(r[cols.level]).trim();
      obj.level=/^u/i.test(lv)?lv.toUpperCase():Number.isFinite(Number(lv))?Number(lv):lv;
    }
    for(const numField of ['quantity','requested','minStock','maxStock']){
      if(cols[numField]!=null&&String(r[cols[numField]]??'').trim()!==''){
        const n=Number(String(r[cols[numField]]).replace(/,/g,''));
        if(Number.isFinite(n))obj[numField]=Math.max(0,n);
      }
    }
    return obj;
  }).filter(Boolean);
}
function extractPickMatches(parsed){
  const byLower=new Map(items.map(i=>[i.code.toLowerCase(),i]));
  const matched=[],unmatched=[],seen=new Set(),seenMissing=new Set();
  const pushMeta=(rawCode,meta={})=>{
    const t=String(rawCode??'').trim();
    if(!t)return;
    const hit=byLower.get(t.toLowerCase());
    if(hit){
      if(!seen.has(hit.code)){seen.add(hit.code);matched.push({item:hit,requested:meta.requested??null,unit:meta.unit||hit.unit||'',warehouse:meta.warehouse||hit.warehouse||''})}
    }else if(!seenMissing.has(t.toLowerCase())){
      seenMissing.add(t.toLowerCase());
      unmatched.push({code:t,name:meta.name||'',warehouse:meta.warehouse||'',unit:meta.unit||'',requested:meta.requested??null});
    }
  };
  if(parsed.kind==='objects'){
    for(const entry of parsed.list){
      if(typeof entry==='string')pushMeta(entry);
      else if(entry&&typeof entry==='object')pushMeta(entry.code??entry.maHang??entry['Mã hàng']??'',entry);
    }
  }else{
    const rows=parsed.rows||[];
    if(rows.length){
      const cols=mapHeaderColumns(rows[0]);
      const startRow=Object.keys(cols).length>0?1:0;
      const codeCol=cols.code;
      for(let r=startRow;r<rows.length;r++){
        const row=rows[r];
        const meta={
          name:cols.name!=null?String(row[cols.name]??'').trim():'',
          warehouse:cols.warehouse!=null?String(row[cols.warehouse]??'').trim():'',
          unit:cols.unit!=null?String(row[cols.unit]??'').trim():'',
          requested:cols.requested!=null&&String(row[cols.requested]??'').trim()!==''?Number(String(row[cols.requested]).replace(/,/g,'')):null
        };
        if(codeCol!=null){pushMeta(row[codeCol],meta);continue}
        const rowHit=row.map(c=>byLower.get(String(c??'').trim().toLowerCase())).find(Boolean);
        if(rowHit)pushMeta(rowHit.code,meta);
        else{const first=String(row[0]??'').trim();if(first)pushMeta(first,meta)}
      }
    }
  }
  return{matched,unmatched};
}
function renderUploadPreview(){
  const box=$('uploadPreview');
  if(!lastUploadData){box.hidden=true;box.replaceChildren();return}
  const {fileName,parsed}=lastUploadData;
  const titleText=parsed.docNo?`Phiếu ${parsed.docNo}`:fileName;
  box.hidden=false;
  if(!isAdmin||uploadMode==='pick'){
    const {matched,unmatched}=extractPickMatches(parsed);
    const totalCount=matched.length+unmatched.length;
    const listHtml=matched.slice(0,25).map(({item:i,requested,unit})=>{
      const reqStr=requested!=null&&!Number.isNaN(requested)?` · YC: ${requested}${unit?' '+unit:''}`:'';
      return `<div class="upload-row"><b>${esc(i.code)}</b> · ${esc(i.name||'')}${esc(reqStr)}<span>📍 ${esc(locationText(i))}</span></div>`;
    }).join('');
    const moreHtml=matched.length>25?`<div class="upload-row"><span>… và còn ${matched.length-25} mã khác</span></div>`:'';
    const missingHtml=unmatched.length?`<div class="upload-unmatched-title">Chưa có vị trí 3D trong kho (${unmatched.length} mã):</div><div class="upload-unmatched">${unmatched.slice(0,30).map(u=>{
      const extra=[u.warehouse,u.requested!=null&&!Number.isNaN(u.requested)?`YC: ${u.requested}${u.unit?' '+u.unit:''}`:''].filter(Boolean).join(' · ');
      return `<div class="upload-row is-missing"><b>${esc(u.code)}</b>${u.name?' · '+esc(u.name):''}${extra?`<span>${esc(extra)}</span>`:''}</div>`;
    }).join('')}</div>`:'';
    box.innerHTML=`<div class="upload-preview-head"><strong>${esc(titleText)}</strong><span class="upload-badge">Có vị trí: ${matched.length}/${totalCount}</span></div>${matched.length?`<div class="upload-list">${listHtml}${moreHtml}</div>`:'<div class="upload-warn">Chưa có mã nào trong phiếu được gán vị trí trên kho 3D.</div>'}${missingHtml}${matched.length?`<div class="upload-actions"><button type="button" class="primary" id="uploadRouteNow">Chỉ đường (${matched.length} món)</button><button type="button" id="uploadQueueOnly">Chọn để chỉnh (${matched.length})</button></div>`:''}`;
    const applyMatches=routeNow=>{
      multiSelectMode=true;
      for(const {item:it} of matched)if(!pickCodes.includes(it.code))pickCodes.push(it.code);
      renderPickList();
      renderItems();
      if(routeNow)routeSelectedPicks();
      else{switchPanelTab('search');toast(`Đã chọn ${matched.length} món — bỏ tích món không cần rồi bấm Tìm đường`)}
    };
    const btnRoute=$('uploadRouteNow'),btnQueue=$('uploadQueueOnly');
    if(btnRoute)btnRoute.onclick=()=>{pickCodes.length=0;applyMatches(true)};
    if(btnQueue)btnQueue.onclick=()=>applyMatches(false);
  }else{
    const incoming=rowsToObjects(parsed);
    const existingSet=new Set(items.map(i=>i.code.toLowerCase()));
    let addCount=0,updCount=0;
    for(const row of incoming){if(existingSet.has(row.code.toLowerCase()))updCount++;else addCount++}
    const previewHtml=incoming.slice(0,15).map(r=>`<div class="upload-row"><b>${esc(r.code)}</b>${r.name?' · '+esc(r.name):''}<span>${esc([r.rack?'Kệ '+rackDisplay(r.rack):'',r.level?'Tầng '+r.level:'',r.bin?'Cột '+r.bin:'',r.binRow?'Hộp '+r.binRow:'',r.quantity!=null?'SL: '+r.quantity:''].filter(Boolean).join(' · ')||'Giữ thông tin vị trí hiện tại')}</span></div>`).join('');
    box.innerHTML=`<div class="upload-preview-head"><strong>${esc(fileName)}</strong><span class="upload-badge">${incoming.length} dòng</span></div>${incoming.length?`<div class="upload-desc">+${addCount} mã mới · ${updCount} mã cập nhật</div><div class="upload-list">${previewHtml}${incoming.length>15?`<div class="upload-row"><span>… và ${incoming.length-15} dòng nữa</span></div>`:''}</div><div class="upload-actions"><button type="button" class="primary" id="uploadApplySync">Áp dụng vào kho 3D (${incoming.length})</button></div>`:'<div class="upload-warn">Không đọc được cột Mã hàng (code) hợp lệ trong file.</div>'}`;
    const btnSync=$('uploadApplySync');
    if(btnSync)btnSync.onclick=()=>{
      for(const row of incoming){
        const idx=items.findIndex(x=>x.code.toLowerCase()===row.code.toLowerCase());
        if(idx>=0)items[idx]={...items[idx],...row};
        else items.unshift({name:row.name||row.code,...row});
      }
      saveItems();
      refreshResetBtn();
      renderUploadPreview();
      toast(`Đã cập nhật ${incoming.length} mặt hàng từ file`);
    };
  }
}
function setUploadMode(mode){
  uploadMode=mode;
  $('uploadModePick').classList.toggle('on',mode==='pick');
  $('uploadModeSync').classList.toggle('on',mode==='sync');
  $('uploadDesc').textContent=mode==='pick'
    ?'Đưa file chứa danh sách mã vật tư lên để tìm nhanh vị trí tất cả món cùng lúc.'
    :'Nạp file .json, .csv hoặc .xlsx (có cột Mã hàng, Tên hàng, Kệ, Tầng, Cột, Hộp) để cập nhật dữ liệu trên máy này.';
  renderUploadPreview();
}
$('uploadModePick').onclick=()=>setUploadMode('pick');
$('uploadModeSync').onclick=()=>setUploadMode('sync');
async function handleUploadedFile(file){
  if(!file)return;
  try{
    const parsed=await readWorkbookRows(file);
    lastUploadData={fileName:file.name,parsed};
    renderUploadPreview();
  }catch(err){
    lastUploadData=null;
    renderUploadPreview();
    toast(err?.message||'Không đọc được file.');
  }
}
$('uploadFileInput').addEventListener('change',e=>{handleUploadedFile(e.target.files?.[0]);e.target.value=''});
const dropzone=$('uploadDropzone');
dropzone.addEventListener('dragover',e=>{e.preventDefault();dropzone.classList.add('dragover')});
dropzone.addEventListener('dragleave',()=>dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop',e=>{e.preventDefault();dropzone.classList.remove('dragover');handleUploadedFile(e.dataTransfer?.files?.[0])});
$('resetLocalData').onclick=()=>{
  localStorage.removeItem(storageKey);
  localStorage.removeItem(deletedKey);
  lastUploadData=null;
  renderUploadPreview();
  refreshResetBtn();
  loadItems();
  toast('Đã khôi phục dữ liệu kho mặc định.');
};

khoiTaoTuongTacHop({THREE,canvas,camera,drawers:demoDrawers,rackA:rackRegistry[3],smallRack,rackK,rackE,rackI,rackX,rackV,rackL,rackM,rackDD,rackD,rackC,rackB,rackG,rackF,rackN,rackO,rackP,rackQ,getItems:()=>items,rackId,levelNumber,onShowItem:showItem,isPicked:code=>pickCodes.includes(code),onTogglePick:togglePickCode,onBoxOpened:()=>switchPanelTab('search')});
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}addEventListener('resize',resize);resize();let lastAnimTime=performance.now();
buildRackOptions();
function animate(){
  requestAnimationFrame(animate);
  const now=performance.now(),dt=Math.min(0.05,(now-lastAnimTime)/1000),t=now/1000;
  lastAnimTime=now;
  const pulseIntensity=0.22+0.42*(0.5+0.5*Math.sin(now/220));
  for(const b of highlightedBoxes)b.material.emissiveIntensity=pulseIntensity;
  if(routeAnimState){
    routeAnimState.chevronTex.offset.x-=dt*1.15;
    if(routeAnimState.beacon){
      const b=routeAnimState.beacon;
      if(b.axis==='x'){
        b.pin.position.x=b.baseX+Math.sin(t*4.2)*0.07;
      }else if(b.axis==='z'){
        b.pin.position.z=b.baseZ+Math.sin(t*4.2)*0.07;
      }else{
        b.pin.position.y=b.baseY+Math.sin(t*3.6)*0.12;
        b.pin.rotation.y=t*1.3;
      }
    }
    if(routeAnimState.cageMat)routeAnimState.cageMat.opacity=0.55+0.45*(0.5+0.5*Math.sin(t*4.5));
    if(routeAnimState.levelTagHighlights?.length){
      const glow=0.5+0.5*Math.sin(t*4.5);
      for(const h of routeAnimState.levelTagHighlights){
        h.borderMat.opacity=0.65+0.35*glow;
        h.halo.scale.set(h.baseW*(0.92+0.16*glow),h.baseH*(0.92+0.16*glow),1);
      }
    }
  }
  updateCameraFlight();
  controls.update();
  renderer.render(scene,camera);
  positionRackPins();
  if(viewStatus&&!renderer.getContext().isContextLost())viewStatus.hidden=true;
}

animate();
loadItems();
