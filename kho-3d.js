import { taoDieuKhienCamera } from './dieu-khien-camera.js';
import {taoKeHang} from './ke-hang.js?v=mai-ke-u';
import {demoItems} from './du-lieu-mau.js';

import * as THREE from 'three';import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const canvas=document.querySelector('#view'),scene=new THREE.Scene();scene.background=new THREE.Color('#eef2f5');scene.fog=new THREE.Fog('#eef2f5',35,75);
const camera=new THREE.PerspectiveCamera(42,innerWidth/(innerHeight-76),.1,150);camera.position.set(20,24,28);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,0,0);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.49;controls.enablePan=true;controls.screenSpacePanning=true;controls.minDistance=1.5;controls.maxDistance=85;controls.zoomToCursor=true;controls.mouseButtons.LEFT=THREE.MOUSE.ROTATE;controls.mouseButtons.RIGHT=THREE.MOUSE.PAN;controls.rotateSpeed=1.2;controls.touches.ONE=THREE.TOUCH.ROTATE;controls.touches.TWO=THREE.TOUCH.DOLLY_PAN;
scene.add(new THREE.HemisphereLight(0xffffff,0x87937f,2));const sun=new THREE.DirectionalLight(0xffffff,2.2);sun.position.set(-10,22,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const mat=(c,r=.82)=>new THREE.MeshStandardMaterial({color:c,roughness:r});const floorMat=mat('#6c8274'),wallMat=mat('#e8dfcf'),steel=mat('#174f7a'),beam=mat('#2472a6'),binMat=mat('#315bcb'),dark=mat('#172d48'),boxMat=mat('#b99669'),deskMat=mat('#c99350');
const floor=new THREE.Mesh(new THREE.BoxGeometry(14,.18,38.45),floorMat);floor.position.set(1,-.1,-4.225);floor.receiveShadow=true;scene.add(floor);
// Ba khúc theo chiều dài kho, tách rõ bằng hai vạch ngang trên sàn như sơ đồ tay.
const coldPanelMat=mat('#cfdee5');
for(const x of [-5.76,7.76]){const panel=new THREE.Mesh(new THREE.BoxGeometry(.045,4.0,9.55),coldPanelMat);panel.position.set(x,2.1,-18.62);scene.add(panel)}
const coldEndPanel=new THREE.Mesh(new THREE.BoxGeometry(13.8,4.0,.045),coldPanelMat);coldEndPanel.position.set(1,2.1,-23.19);scene.add(coldEndPanel);
const coldDividerPanel=new THREE.Mesh(new THREE.BoxGeometry(3.55,4.0,.045),coldPanelMat);coldDividerPanel.position.set(6.22,2.1,-13.69);scene.add(coldDividerPanel);const sectionLineMat=new THREE.MeshStandardMaterial({color:'#d5c3a4',roughness:.9});for(const z of [-13.8,5.35]){const parts=z<0?[[-1.425,9.15],[6.225,3.55]]:[[-5.4,1.2],[2.6,10.8]];for(const [x,w] of parts){const wallSeg=new THREE.Mesh(new THREE.BoxGeometry(w,4.0,.22),wallMat);wallSeg.position.set(x,2.0,z);wallSeg.castShadow=true;wallSeg.receiveShadow=true;scene.add(wallSeg)}}
const walls=new THREE.Group();scene.add(walls);function wall(x,y,z,w,h,d){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wallMat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;walls.add(m)}
// End walls and side wall sections with realistic door gaps
wall(-5.9,2.1,-12.075,.22,4.2,22.75);wall(-5.9,2.1,7.85,.22,4.2,14.3);wall(7.9,2.1,-4.225,.22,4.2,38.45);wall(1,2.1,-23.35,14,4.2,.22);wall(-1.9,2.1,14.9,8.2,4.2,.22);wall(6.5,2.1,14.9,3.0,4.2,.22);
// doorway openings are shown by outlined gray door panels in their marked approximate places
function door(x,z,rot=0){const g=new THREE.Group();const panel=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.3,.08),mat('#9ca9b7'));panel.position.set(.65,1.15,0);panel.castShadow=true;g.add(panel);const frame=new THREE.Mesh(new THREE.BoxGeometry(1.42,2.42,.12),dark);frame.position.set(.65,1.21,0);frame.material=mat('#647488');g.add(frame);g.position.set(x,0,z);g.rotation.y=rot;scene.add(g)}
// rack builder: five shelves, twin rows of blue open-front parts bins each level
const {rackRegistry,rack}=taoKeHang({THREE,scene,steel,beam,binMat,dark,boxMat,mat});
// Bố cục bám sơ đồ tay: ba đoạn nối tiếp dọc kho; các kệ ngang ngắn, không tạo các lối kệ dài song song.
// KHÚC 1 · Một kệ dọc sát trái, một kệ ngang phía trên bên phải, một kệ ngang phía dưới bên trái. Lối trống ở cuối thông sang khúc 2.
rack(-5.35,8.40,5.4,1.10,'z',10);rack(5.40,5.9,4.4,1.10,'x',8);rack(-3.85,14.3,4.1,1.10,'x',8);
// Hộp nhựa minh họa theo ảnh: tầng 2, 3, 4, tính từ dưới lên.
const demoDrawers=rackRegistry[0],drawerWhite=mat('#edece4'),drawerColors=['#a6c7bd','#d4b2b4','#a9c7d0','#b8bcb6'],drawerLabel=mat('#e4c568'),drawerHandle=mat('#a5aeb1');
for(const level of [1,2,3]){const deckY=.28+level*.57;for(let column=0;column<13;column++){const x=-2.49+column*.415;for(let row=0;row<4;row++){const y=deckY+.115+row*.105;const drawer=new THREE.Mesh(new THREE.BoxGeometry(.38,.10,.70),row===3?mat(drawerColors[column%drawerColors.length]):drawerWhite);drawer.position.set(x,y,0);drawer.userData.location={level:level+1,column:column+1,row:row+1};drawer.castShadow=true;demoDrawers.add(drawer);const label=new THREE.Mesh(new THREE.BoxGeometry(.18,.022,.012),drawerLabel);label.position.set(x,y+.03,.356);demoDrawers.add(label);const handle=new THREE.Mesh(new THREE.TorusGeometry(.035,.007,6,16,Math.PI),drawerHandle);handle.position.set(x,y-.012,.365);handle.rotation.z=Math.PI;demoDrawers.add(handle)}}}
// Nhãn tầng trên cột đứng của KỆ U, tính từ dưới lên.
for(let level=1;level<=5;level++){const c=document.createElement('canvas');c.width=160;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='#f4dfaa';ctx.fillRect(0,0,160,96);ctx.fillStyle='#24333c';ctx.font='bold 62px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('U'+level,80,51);const label=new THREE.Mesh(new THREE.PlaneGeometry(.23,.14),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));label.position.set(2.70,.28+(level-1)*.57,.612);demoDrawers.add(label)}
// KHÚC 2 · Theo sơ đồ: ba kệ ngang phía trên-trái, ba đoạn kệ dọc bên phải, một kệ dọc dưới-trái và ba kệ ngang dưới-phải.
rack(-2.4,-12.8,7.0,1.45,'x',14);rack(-2.4,-10.2,7.0,1.45,'x',14);rack(-2.4,-7.6,7.0,1.45,'x',14);
rack(7.35,-12.9,1.3,1.0,'z',4);rack(7.35,-11.4,1.3,1.0,'z',4);rack(7.35,-9.9,1.3,1.0,'z',4);
rack(-5.35,2.9,4.8,1.1,'z',8);rack(4.2,1.45,6.0,1.05,'x',8);rack(4.2,3.15,6.0,1.05,'x',8);rack(4.2,4.6,6.0,1.05,'x',8);// KHÚC 3 · Kho lạnh: ba dãy kệ ngang bên trái và một dãy kệ dài sát tường phải, theo ảnh.
rack(-3.35,-21.85,4.9,1.08,'x',8);rack(-3.35,-19.65,4.9,1.08,'x',8);rack(-3.35,-17.45,4.9,1.08,'x',8);rack(7.35,-18.65,9.2,1.10,'z',8);
// Raise walls and rack A01 to give three drawers per level more room.
demoDrawers.scale.y=1.45;scene.traverse(o=>{if(o.isMesh&&(o.material===wallMat||o.material===coldPanelMat)){o.position.y*=1.45;o.scale.y*=1.45}});
// Cooling unit mounted on the cold-room end wall.
const coldUnit=new THREE.Group();const coldBox=new THREE.Mesh(new THREE.BoxGeometry(1.65,.78,.34),mat('#dbe5ec'));coldBox.position.set(0,3.25,-23.07);coldBox.castShadow=true;coldUnit.add(coldBox);const fanRing=new THREE.Mesh(new THREE.TorusGeometry(.25,.045,10,28),mat('#657b8b'));fanRing.position.set(0,3.28,-22.87);fanRing.rotation.x=Math.PI/2;coldUnit.add(fanRing);const fanHub=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.07,16),mat('#596c79'));fanHub.position.set(0,3.28,-22.84);fanHub.rotation.x=Math.PI/2;coldUnit.add(fanHub);scene.add(coldUnit);
// Nhãn ba khúc của mặt bằng.
function makeLabel(text,z){const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#ffffffd9';ctx.fillRect(0,0,512,128);ctx.fillStyle='#263648';ctx.font='bold 48px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,64);const tex=new THREE.CanvasTexture(c);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true}));sprite.position.set(0,3.9,z);sprite.scale.set(3.4,.85,1);scene.add(sprite)}
// work table near lower central-right end
const desk=new THREE.Group();const top=new THREE.Mesh(new THREE.BoxGeometry(2.5,.16,1.7),deskMat);top.position.y=1.02;top.castShadow=true;desk.add(top);for(const x of [-1,1])for(const z of [-.65,.65]){const leg=new THREE.Mesh(new THREE.BoxGeometry(.12,1,.12),mat('#8b6236'));leg.position.set(x,.5,z);desk.add(leg)}const mon=new THREE.Mesh(new THREE.BoxGeometry(.85,.65,.08),dark);mon.position.set(0,1.48,-.35);desk.add(mon);desk.position.set(0.9,0,-.05);scene.add(desk);
// three doors along the walls, placed according to X marks in the sketch
// upper right side door, left side mid door, lower right end door
const doorGroup=new THREE.Group();scene.add(doorGroup);function doorMark(x,z,angle){const doorWidth=(z>10)?1.6:1.3;const d=new THREE.Mesh(new THREE.BoxGeometry(doorWidth,2.2,.12),mat('#738194'));d.position.set(x,1.1,z);d.rotation.y=angle;d.castShadow=true;doorGroup.add(d);const swing=new THREE.Mesh(new THREE.BoxGeometry((z>10)?1.65:1.35,.04,.16),mat('#d6dbe0'));swing.position.set(x,2.24,z);swing.rotation.y=angle;doorGroup.add(swing)}doorMark(4.45,-13.15,Math.PI/2);for(const x of [3.15,4.45]){const jamb=new THREE.Mesh(new THREE.BoxGeometry(.10,2.4,.18),mat('#d9e4e9'));jamb.position.set(x,1.2,-13.8);doorGroup.add(jamb)}const coldHeader=new THREE.Mesh(new THREE.BoxGeometry(1.4,.12,.18),mat('#d9e4e9'));coldHeader.position.set(3.8,2.4,-13.8);doorGroup.add(coldHeader);doorMark(-5.78,.25,Math.PI/2);doorMark(3.8,14.78,0);
const rackCodes=['A01','A02','A03','B01','B02','B03','B04','B05','B06','B07','B08','B09','B10','C01','C02','C03','C04'];
function makeRackTag(code,x,z){const c=document.createElement('canvas');c.width=256;c.height=96;const q=c.getContext('2d');q.fillStyle='#174f7a';q.beginPath();q.roundRect(8,8,240,80,18);q.fill();q.fillStyle='#fff';q.font='bold 46px system-ui';q.textAlign='center';q.textBaseline='middle';if(code==='A01'){q.font='bold 34px system-ui';q.fillText('KỆ U',128,32);q.font='bold 24px system-ui';q.fillText('VẬT TƯ PHỤ',128,65)}else if(code==='A02'){q.font='bold 38px system-ui';q.fillText('S',128,32);q.font='bold 24px system-ui';q.fillText('VẬT TƯ PHỤ',128,65)}else if(code==='B03'){q.font='bold 34px system-ui';q.fillText('Kệ A',128,32);q.font='bold 26px system-ui';q.fillText('BẠC ĐẠN',128,65)}else q.fillText(code,128,48);const tex=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));sp.position.set(x,code==='A01'?5.15:3.8,z);sp.scale.set(['A01','A02','B03'].includes(code)?2.1:1.35,['A01','A02','B03'].includes(code)?.8:.5,1);scene.add(sp)}
const racks=rackRegistry.map((g,i)=>{const id=rackCodes[i],section=i<3?'Khúc 1':i<13?'Khúc 2':'Kho lạnh · Khúc 3';g.userData.rackId=id;g.userData.section=section;makeRackTag(id,g.userData.x,g.userData.z);return{id,section,group:g,...g.userData}});
const storageKey='warehouse3d-items-v1',deletedKey='warehouse3d-deleted-v1';let sharedItems=[],sharedLoadError=false;try{const response=await fetch('./vat-tu.json?v=vi-tri-u-1');if(!response.ok)throw new Error('Không tải được dữ liệu');const data=await response.json();if(!Array.isArray(data))throw new Error('Dữ liệu không hợp lệ');sharedItems=data}catch{sharedLoadError=true}let items;try{const saved=JSON.parse(localStorage.getItem(storageKey)||'null'),deleted=JSON.parse(localStorage.getItem(deletedKey)||'[]'),local=Array.isArray(saved)?saved.filter(item=>!demoItems.some(d=>['code','name','quantity','rack','level','bin'].every(key=>item[key]===d[key]))):[];if(!localStorage.getItem('warehouse3d-restore-u-v1')&&!sharedLoadError&&Array.isArray(deleted)){const uCodes=new Set(sharedItems.filter(i=>i.rack==='A01').map(i=>i.code));localStorage.setItem(deletedKey,JSON.stringify(deleted.filter(code=>!uCodes.has(code))));deleted.splice(0,deleted.length,...deleted.filter(code=>!uCodes.has(code)));localStorage.setItem('warehouse3d-restore-u-v1','1')}items=[...local.map(item=>{const shared=sharedItems.find(x=>x.code?.toLowerCase()===item.code?.toLowerCase());if(!shared)return item;const merged={...shared,...item};for(const key of ['level','bin','binRow'])if(merged[key]==null||merged[key]==='')merged[key]=shared[key];return merged}),...sharedItems.filter(item=>!local.some(x=>x.code?.toLowerCase()===item.code?.toLowerCase())&&!(Array.isArray(deleted)&&deleted.includes(item.code)))]}catch{items=[...sharedItems]}let selectedItem=null,currentEditCode=null;let routeGroup=new THREE.Group();scene.add(routeGroup);
const $=id=>document.getElementById(id),search=$('search'),results=$('results'),editor=$('editor'),form=$('itemForm');
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function saveItems(){localStorage.setItem(storageKey,JSON.stringify(items));renderItems()}
function rackFor(item){return racks.find(r=>r.id===item.rack)}
function rackDisplay(id){return id==='A01'?'U VẬT TƯ PHỤ':id==='A02'?'S VẬT TƯ PHỤ':id==='B03'?'A BẠC ĐẠN':id}function locationText(item){const r=rackFor(item);return [item.warehouse?'Kho '+item.warehouse:'',item.rack?'Kệ '+rackDisplay(item.rack):'Chưa gán kệ',item.level?(item.rack==='A01'?'Tầng U'+item.level:'Tầng '+item.level):'Chưa gán tầng',item.face?'Mặt '+item.face:'',item.bin?'Cột '+item.bin:'',item.binRow?'Hộp '+item.binRow:''].filter(Boolean).join(' · ')}
function stockStatus(i){if(i.quantity==null)return 'Chưa có số lượng tồn';if(i.minStock!=null&&Number(i.quantity)<Number(i.minStock))return 'Dưới mức tối thiểu';if(i.maxStock!=null&&Number(i.quantity)>Number(i.maxStock))return 'Trên mức tối đa';if(i.minStock!=null||i.maxStock!=null)return 'Trong mức đã đặt';return 'Chưa đặt mức tồn'}
function renderItems(){const query=search.value.trim().toLocaleLowerCase('vi');const found=items.filter(i=>`${i.code} ${i.name} ${i.warehouse||""} ${i.rack||""} ${rackDisplay(i.rack)} ${i.level||""} ${i.face||""} ${i.bin||""} ${i.binRow||""}`.toLocaleLowerCase('vi').includes(query));$('statline').textContent=`${items.length} mã hàng · ${found.length} kết quả${localStorage.getItem(storageKey)?' · đã lưu trên thiết bị':''}`;if(!found.length){results.textContent=sharedLoadError?'Không tải được dữ liệu chung. Vui lòng kiểm tra mạng và tải lại trang.':'Chưa có vật tư hoặc không tìm thấy kết quả.';results.classList.add('empty');return}results.classList.remove('empty');results.innerHTML=found.map(i=>`<article class="item ${selectedItem?.code===i.code?'active':''}"><div class="itemhead"><span class="code">${esc(i.code)}</span><span class="qty">${i.quantity==null?'Tồn kho: chưa nhập':'Tồn: '+Number(i.quantity).toLocaleString('vi-VN')+' '+esc(i.unit||'cái')}</span></div><div class="itemname">${esc(i.name)}</div><div class="loc">${esc(stockStatus(i))}${i.minStock!=null?' · Min: '+esc(i.minStock):''}${i.maxStock!=null?' · Max: '+esc(i.maxStock):''}</div><div class="loc">${esc(locationText(i))}${i.requested!=null?" · Yêu cầu: "+esc(i.requested)+" "+esc(i.unit||""):""}</div><div class="itemactions"><button class="primary" data-action="route" data-code="${esc(i.code)}">Chỉ đường</button><button data-action="edit" data-code="${esc(i.code)}">Sửa</button><button data-action="delete" data-code="${esc(i.code)}">Xóa</button></div></article>`).join('')}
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
const NAV_BOUNDS={minX:-5.62,maxX:7.62,minZ:-23.08,maxZ:14.62,step:0.16};
function getWarehouseObstacles(){
  const obs=[
    {x0:-6.0,x1:-4.8,z0:5.24,z1:5.46,pad:0.22},
    {x0:-2.8,x1:8.0,z0:5.24,z1:5.46,pad:0.22},
    {x0:-6.0,x1:3.15,z0:-13.91,z1:-13.69,pad:0.22},
    {x0:4.45,x1:8.0,z0:-13.91,z1:-13.69,pad:0.22},
    {x0:4.33,x1:4.57,z0:-13.80,z1:-12.50,pad:0.20},
    {x0:-0.35,x1:2.15,z0:-0.90,z1:0.80,pad:0.24}
  ];
  for(const r of racks){
    const hx=(r.axis==='x'?r.len:r.depth)/2,hz=(r.axis==='x'?r.depth:r.len)/2;
    obs.push({x0:r.x-hx,x1:r.x+hx,z0:r.z-hz,z1:r.z+hz,pad:0.18});
  }
  return obs;
}
function isPointBlocked(x,z,obs){
  if(x<NAV_BOUNDS.minX||x>NAV_BOUNDS.maxX||z<NAV_BOUNDS.minZ||z>NAV_BOUNDS.maxZ)return true;
  for(const o of obs){
    if(x>=o.x0-o.pad&&x<=o.x1+o.pad&&z>=o.z0-o.pad&&z<=o.z1+o.pad)return true;
  }
  return false;
}
function isSegmentClear(ax,az,bx,bz,obs){
  const dist=Math.hypot(bx-ax,bz-az),steps=Math.max(2,Math.ceil(dist/0.08));
  for(let i=0;i<=steps;i++){
    const t=i/steps;
    if(isPointBlocked(ax+(bx-ax)*t,az+(bz-az)*t,obs))return false;
  }
  return true;
}
function buildNavGrid(obs){
  const {minX,maxX,minZ,maxZ,step}=NAV_BOUNDS;
  const cols=Math.floor((maxX-minX)/step)+1,rows=Math.floor((maxZ-minZ)/step)+1;
  const blocked=new Uint8Array(cols*rows);
  for(let rz=0;rz<rows;rz++){
    const z=minZ+rz*step;
    for(let cx=0;cx<cols;cx++){
      if(isPointBlocked(minX+cx*step,z,obs))blocked[rz*cols+cx]=1;
    }
  }
  return{cols,rows,blocked,minX,minZ,step};
}
function snapGridCell(x,z,grid){
  let cx=Math.max(0,Math.min(grid.cols-1,Math.round((x-grid.minX)/grid.step)));
  let cz=Math.max(0,Math.min(grid.rows-1,Math.round((z-grid.minZ)/grid.step)));
  if(!grid.blocked[cz*grid.cols+cx])return[cx,cz];
  for(let rad=1;rad<=12;rad++){
    for(let dz=-rad;dz<=rad;dz++){
      for(let dx=-rad;dx<=rad;dx++){
        if(Math.abs(dx)!==rad&&Math.abs(dz)!==rad)continue;
        const nx=cx+dx,nz=cz+dz;
        if(nx>=0&&nx<grid.cols&&nz>=0&&nz<grid.rows&&!grid.blocked[nz*grid.cols+nx])return[nx,nz];
      }
    }
  }
  return[cx,cz];
}
function findAStarPath(start,goal,grid){
  const [sx,sz]=snapGridCell(start.x,start.z,grid);
  const [gx,gz]=snapGridCell(goal.x,goal.z,grid);
  const total=grid.cols*grid.rows,startIdx=sz*grid.cols+sx,goalIdx=gz*grid.cols+gx;
  const gScore=new Float32Array(total).fill(Infinity);
  const cameFrom=new Int32Array(total).fill(-1);
  const closed=new Uint8Array(total);
  const heap=[];
  const push=(idx,f)=>{
    heap.push([idx,f]);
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
  gScore[startIdx]=0;
  push(startIdx,Math.hypot(gx-sx,gz-sz));
  const dirs=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];
  let found=false;
  while(heap.length){
    const [cur]=pop();
    if(cur===goalIdx){found=true;break}
    if(closed[cur])continue;
    closed[cur]=1;
    const cx=cur%grid.cols,cz=(cur/grid.cols)|0;
    for(const [dx,dz,cost] of dirs){
      const nx=cx+dx,nz=cz+dz;
      if(nx<0||nx>=grid.cols||nz<0||nz>=grid.rows)continue;
      const nIdx=nz*grid.cols+nx;
      if(closed[nIdx]||grid.blocked[nIdx])continue;
      if(dx!==0&&dz!==0&&(grid.blocked[cz*grid.cols+nx]||grid.blocked[nz*grid.cols+cx]))continue;
      const ng=gScore[cur]+cost;
      if(ng<gScore[nIdx]){
        cameFrom[nIdx]=cur;
        gScore[nIdx]=ng;
        push(nIdx,ng+Math.hypot(gx-nx,gz-nz));
      }
    }
  }
  if(!found)return null;
  const raw=[];
  let cur=goalIdx;
  while(cur!==-1){
    const cx=cur%grid.cols,cz=(cur/grid.cols)|0;
    raw.push(new THREE.Vector3(grid.minX+cx*grid.step,.042,grid.minZ+cz*grid.step));
    cur=cameFrom[cur];
  }
  raw.reverse();
  raw[0]=new THREE.Vector3(start.x,.042,start.z);
  raw[raw.length-1]=new THREE.Vector3(goal.x,.042,goal.z);
  return raw;
}
function smoothRoutePoints(raw,obs){
  if(!raw||raw.length<2)return raw||[];
  const simplified=[raw[0]];
  let i=0;
  while(i<raw.length-1){
    let furthest=i+1;
    for(let j=raw.length-1;j>i+1;j--){
      if(isSegmentClear(raw[i].x,raw[i].z,raw[j].x,raw[j].z,obs)){furthest=j;break}
    }
    simplified.push(raw[furthest]);
    i=furthest;
  }
  if(simplified.length<3)return simplified;
  const curved=[simplified[0]];
  for(let k=1;k<simplified.length-1;k++){
    const prev=simplified[k-1],curr=simplified[k],next=simplified[k+1];
    const v1=prev.clone().sub(curr),v2=next.clone().sub(curr);
    const d1=v1.length(),d2=v2.length();
    if(d1<.05||d2<.05){curved.push(curr);continue}
    v1.normalize();v2.normalize();
    if(v1.dot(v2)<-0.995){curved.push(curr);continue}
    let cut=Math.min(0.75,d1*0.42,d2*0.42);
    while(cut>0.12){
      const p1=curr.clone().addScaledVector(v1,cut);
      const p2=curr.clone().addScaledVector(v2,cut);
      const mid=p1.clone().add(p2).multiplyScalar(0.25).addScaledVector(curr,0.5);
      if(!isPointBlocked(mid.x,mid.z,obs))break;
      cut*=0.65;
    }
    const p1=curr.clone().addScaledVector(v1,cut),p2=curr.clone().addScaledVector(v2,cut);
    const bez=new THREE.QuadraticBezierCurve3(p1,curr,p2);
    const segPts=bez.getPoints(10);
    for(const pt of segPts)curved.push(pt);
  }
  curved.push(simplified[simplified.length-1]);
  return curved;
}
function getApproachCandidates(r,item,boxWorldPos){
  const hx=(r.axis==='x'?r.len:r.depth)/2,hz=(r.axis==='x'?r.depth:r.len)/2,off=0.62;
  const bz=boxWorldPos?boxWorldPos.z:r.z,bx=boxWorldPos?boxWorldPos.x:r.x;
  const cand=[];
  if(r.axis==='z'){
    const front={x:r.x+hx+off,z:bz,facePos:new THREE.Vector3(r.x+hx,1.5,bz)};
    const back={x:r.x-hx-off,z:bz,facePos:new THREE.Vector3(r.x-hx,1.5,bz)};
    if(item?.face==='sau')cand.push(back,front);else cand.push(front,back);
    cand.push({x:r.x,z:r.z+hz+off,facePos:new THREE.Vector3(r.x,1.5,r.z+hz)},{x:r.x,z:r.z-hz-off,facePos:new THREE.Vector3(r.x,1.5,r.z-hz)});
  }else{
    const front={x:bx,z:r.z+hz+off,facePos:new THREE.Vector3(bx,1.5,r.z+hz)};
    const back={x:bx,z:r.z-hz-off,facePos:new THREE.Vector3(bx,1.5,r.z-hz)};
    if(item?.face==='sau')cand.push(back,front);else cand.push(front,back);
    cand.push({x:r.x-hx-off,z:r.z,facePos:new THREE.Vector3(r.x-hx,1.5,r.z)},{x:r.x+hx+off,z:r.z,facePos:new THREE.Vector3(r.x+hx,1.5,r.z)});
  }
  return cand;
}
function routePoints(r,item,boxWorldPos){
  const start=new THREE.Vector3(3.8,.042,14.05);
  const obs=getWarehouseObstacles(),grid=buildNavGrid(obs);
  const cands=getApproachCandidates(r,item,boxWorldPos).filter(c=>!isPointBlocked(c.x,c.z,obs));
  let bestPath=null,bestGoal=null,bestLen=Infinity;
  for(const c of cands){
    const raw=findAStarPath(start,c,grid);
    if(!raw)continue;
    let len=0;
    for(let i=1;i<raw.length;i++)len+=raw[i].distanceTo(raw[i-1]);
    if(len<bestLen){bestLen=len;bestPath=raw;bestGoal=c;if(item?.face&&c===cands[0])break}
  }
  if(!bestPath){
    const fallback=getApproachCandidates(r,item,boxWorldPos)[0];
    const raw=findAStarPath(start,fallback,grid)||[start,new THREE.Vector3(fallback.x,.042,fallback.z)];
    bestPath=raw;bestGoal=fallback;
  }
  return{points:smoothRoutePoints(bestPath,obs),goal:bestGoal};
}
function createChevronTexture(){
  const c=document.createElement('canvas');
  c.width=256;c.height=128;
  const ctx=c.getContext('2d');
  const bg=ctx.createLinearGradient(0,0,0,128);
  bg.addColorStop(0,'rgba(34,211,238,0)');
  bg.addColorStop(0.14,'rgba(34,211,238,0.85)');
  bg.addColorStop(0.24,'rgba(6,182,212,0.42)');
  bg.addColorStop(0.76,'rgba(6,182,212,0.42)');
  bg.addColorStop(0.86,'rgba(34,211,238,0.85)');
  bg.addColorStop(1,'rgba(34,211,238,0)');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,256,128);
  ctx.strokeStyle='rgba(255,255,255,0.96)';
  ctx.lineWidth=14;
  ctx.lineCap='round';
  ctx.lineJoin='round';
  for(const cx of [52,180]){
    ctx.beginPath();
    ctx.moveTo(cx-26,34);
    ctx.lineTo(cx+22,64);
    ctx.lineTo(cx-26,94);
    ctx.stroke();
  }
  const tex=new THREE.CanvasTexture(c);
  tex.wrapS=THREE.RepeatWrapping;
  tex.wrapT=THREE.ClampToEdgeWrapping;
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.anisotropy=8;
  return tex;
}
function createGlowBandTexture(){
  const c=document.createElement('canvas');
  c.width=64;c.height=128;
  const ctx=c.getContext('2d');
  const g=ctx.createLinearGradient(0,0,0,128);
  g.addColorStop(0,'rgba(34,211,238,0)');
  g.addColorStop(0.3,'rgba(34,211,238,0.22)');
  g.addColorStop(0.5,'rgba(103,232,249,0.34)');
  g.addColorStop(0.7,'rgba(34,211,238,0.22)');
  g.addColorStop(1,'rgba(34,211,238,0)');
  ctx.fillStyle=g;
  ctx.fillRect(0,0,64,128);
  const tex=new THREE.CanvasTexture(c);
  tex.wrapS=THREE.RepeatWrapping;
  tex.wrapT=THREE.ClampToEdgeWrapping;
  tex.colorSpace=THREE.SRGBColorSpace;
  return tex;
}
function buildRibbonGeometry(pts,width,y,tileLen=0.72){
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
      if(ml>0.001){
        nx=mx/ml;nz=mz/ml;
        scale=Math.min(1.45,1/Math.max(0.5,nx*n1x+nz*n1z));
      }else{nx=n1x;nz=n1z}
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
function addFloatingBeacon(x,y,z,horizontal=false){
  const pin=new THREE.Group();
  const pinMat=new THREE.MeshStandardMaterial({color:'#fbbf24',emissive:'#f59e0b',emissiveIntensity:0.95,roughness:0.22,metalness:0.15});
  const cone=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.32,24),pinMat);
  cone.rotation.x=Math.PI;
  cone.position.y=0.16;
  pin.add(cone);
  const shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.26,16),pinMat);
  shaft.position.y=0.43;
  pin.add(shaft);
  const halo=new THREE.Mesh(new THREE.TorusGeometry(0.20,0.022,10,28),new THREE.MeshBasicMaterial({color:'#fde047',transparent:true,opacity:0.88}));
  halo.rotation.x=Math.PI/2;
  halo.position.y=0.55;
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
  const {points:pts,goal}=routePoints(r,item,boxPos);
  if(pts.length<2)return;
  const glowTex=createGlowBandTexture();
  const glowMat=new THREE.MeshBasicMaterial({map:glowTex,transparent:true,depthWrite:false,side:THREE.DoubleSide});
  routeGroup.add(new THREE.Mesh(buildRibbonGeometry(pts,0.72,0.032,1.0),glowMat));
  const chevronTex=createChevronTexture();
  const chevronMat=new THREE.MeshBasicMaterial({map:chevronTex,transparent:true,depthWrite:false,side:THREE.DoubleSide});
  routeGroup.add(new THREE.Mesh(buildRibbonGeometry(pts,0.42,0.042,0.72),chevronMat));
  const startPt=pts[0],endPt=pts[pts.length-1];
  const startDot=new THREE.Mesh(new THREE.CircleGeometry(0.15,32),new THREE.MeshBasicMaterial({color:'#22d3ee',side:THREE.DoubleSide}));
  startDot.rotation.x=-Math.PI/2;startDot.position.set(startPt.x,0.048,startPt.z);routeGroup.add(startDot);
  const startInner=new THREE.Mesh(new THREE.RingGeometry(0.21,0.27,32),new THREE.MeshBasicMaterial({color:'#a5f3fc',transparent:true,opacity:0.9,side:THREE.DoubleSide}));
  startInner.rotation.x=-Math.PI/2;startInner.position.set(startPt.x,0.049,startPt.z);routeGroup.add(startInner);
  const startPulseMat=new THREE.MeshBasicMaterial({color:'#22d3ee',transparent:true,opacity:0.85,side:THREE.DoubleSide,depthWrite:false});
  const startPulse=new THREE.Mesh(new THREE.RingGeometry(0.18,0.25,32),startPulseMat);
  startPulse.rotation.x=-Math.PI/2;startPulse.position.set(startPt.x,0.047,startPt.z);routeGroup.add(startPulse);
  const targetDisc=new THREE.Mesh(new THREE.CircleGeometry(0.36,32),new THREE.MeshBasicMaterial({color:'#22d3ee',transparent:true,opacity:0.24,side:THREE.DoubleSide,depthWrite:false}));
  targetDisc.rotation.x=-Math.PI/2;targetDisc.position.set(endPt.x,0.046,endPt.z);routeGroup.add(targetDisc);
  const targetRingMat=new THREE.MeshBasicMaterial({color:'#67e8f9',transparent:true,opacity:0.95,side:THREE.DoubleSide,depthWrite:false});
  const targetRing=new THREE.Mesh(new THREE.RingGeometry(0.24,0.34,32),targetRingMat);
  targetRing.rotation.x=-Math.PI/2;targetRing.position.set(endPt.x,0.050,endPt.z);routeGroup.add(targetRing);
  let beacon=null,cageMat=null;
  if(box&&boxPos){
    const bb=new THREE.Box3().setFromObject(box),size=new THREE.Vector3(),center=new THREE.Vector3();
    bb.getSize(size);bb.getCenter(center);
    const cageGeo=new THREE.BoxGeometry(size.x+0.08,size.y+0.08,size.z+0.08);
    const edges=new THREE.EdgesGeometry(cageGeo);
    cageMat=new THREE.LineBasicMaterial({color:'#fef08a',transparent:true,opacity:1});
    const cage=new THREE.LineSegments(edges,cageMat);
    cage.position.copy(center);
    routeGroup.add(cage);
    const shell=new THREE.Mesh(cageGeo,new THREE.MeshBasicMaterial({color:'#fbbf24',transparent:true,opacity:0.22,depthWrite:false}));
    shell.position.copy(center);
    routeGroup.add(shell);
    beacon=addFloatingBeacon(bb.max.x+0.20,center.y,center.z,true);
  }else{
    const hx=(r.axis==='x'?r.len:r.depth)/2,hz=(r.axis==='x'?r.depth:r.len)/2;
    const rackH=r.id==='A01'?4.6:3.25;
    const cageGeo=new THREE.BoxGeometry(hx*2+0.14,rackH,hz*2+0.14);
    const edges=new THREE.EdgesGeometry(cageGeo);
    cageMat=new THREE.LineBasicMaterial({color:'#fde047',transparent:true,opacity:0.95});
    const cage=new THREE.LineSegments(edges,cageMat);
    cage.position.set(r.x,rackH/2,r.z);
    routeGroup.add(cage);
    const shell=new THREE.Mesh(cageGeo,new THREE.MeshBasicMaterial({color:'#fbbf24',transparent:true,opacity:0.12,depthWrite:false}));
    shell.position.set(r.x,rackH/2,r.z);
    routeGroup.add(shell);
    const bx=goal?(endPt.x*0.35+r.x*0.65):r.x,bz=goal?(endPt.z*0.35+r.z*0.65):r.z;
    beacon=addFloatingBeacon(bx,3.35,bz,false);
  }
  routeAnimState={chevronTex,startPulse,startPulseMat,targetRing,targetRingMat,beacon,cageMat};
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
  if(r.id==='A01'){
    const col=Number(item.bin),row=Number(item.binRow),level=Number(item.level);
    if(Number.isInteger(col)&&col>=1&&col<=13&&Number.isInteger(row)&&row>=1&&row<=4&&Number.isInteger(level)&&level>=2&&level<=4){
      matchedBox=r.group.children.find(o=>o.userData.location?.level===level&&o.userData.location?.column===col&&o.userData.location?.row===row)||null;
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
  }else{
    toast('Đã đến dãy kệ; chỉ sáng từng hộp đang hỗ trợ KỆ U.');
  }
  drawRoute(r,item,matchedBox);
}
function updateLevelLabels(){const isU=form.elements.rack.value==='A01';for(const o of form.elements.level.options){if(!o.value)continue;o.textContent=isU?'U'+o.value:'Tầng '+o.value;o.hidden=isU&&o.value==='6'}}
function openEditor(item){editor.hidden=false;currentEditCode=item?.code||null;$('editorTitle').textContent=item?'Sửa mặt hàng':'Thêm mặt hàng';form.elements.code.value=item?.code||'';form.elements.code.readOnly=!!item;form.elements.name.value=item?.name||'';form.elements.quantity.value=item?.quantity??'';form.elements.minStock.value=item?.minStock??'';form.elements.maxStock.value=item?.maxStock??'';form.elements.rack.value=item?.rack||'';updateLevelLabels();form.elements.level.value=item?.level||'';form.elements.bin.value=item?.bin||'';form.elements.face.value=item?.face||'';form.elements.binRow.value=item?.binRow||'';editor.scrollIntoView({behavior:'smooth',block:'nearest'})}
for(const r of racks){const o=document.createElement('option');o.value=r.id;o.textContent=`${rackDisplay(r.id)}`;$('rackSelect').append(o)}
form.elements.rack.addEventListener('change',()=>{updateLevelLabels();if(form.elements.rack.value==='A01'&&form.elements.level.value==='6')form.elements.level.value=''});search.addEventListener('input',renderItems);$('addItem').onclick=()=>openEditor(null);$('cancelEdit').onclick=()=>{editor.hidden=true;currentEditCode=null};form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),code=String(d.get('code')).trim(),item={...(items.find(i=>i.code===currentEditCode)||{}),code,name:String(d.get('name')).trim(),quantity:String(d.get('quantity')).trim()===''?null:Math.max(0,Number(d.get('quantity'))||0),minStock:String(d.get('minStock')).trim()===''?null:Number(d.get('minStock')),maxStock:String(d.get('maxStock')).trim()===''?null:Number(d.get('maxStock')),rack:String(d.get('rack')),level:d.get('level')?Number(d.get('level')):null,bin:String(d.get('bin')).trim(),face:String(d.get('face')),binRow:String(d.get('binRow'))};let deleted;try{deleted=JSON.parse(localStorage.getItem(deletedKey)||'[]');if(Array.isArray(deleted))localStorage.setItem(deletedKey,JSON.stringify(deleted.filter(v=>v.toLowerCase()!==code.toLowerCase())))}catch{}const idx=items.findIndex(i=>i.code===currentEditCode||i.code.toLowerCase()===code.toLowerCase());if(idx>=0)items[idx]=item;else items.unshift(item);saveItems();editor.hidden=true;search.value=code;renderItems();toast(`Đã lưu ${code}`)};
results.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;const i=items.find(x=>x.code===b.dataset.code);if(!i)return;if(b.dataset.action==='route')showItem(i);if(b.dataset.action==='edit')openEditor(i);if(b.dataset.action==='delete'){if(sharedItems.some(x=>x.code===i.code)){let deleted;try{deleted=JSON.parse(localStorage.getItem(deletedKey)||'[]');if(!Array.isArray(deleted))deleted=[]}catch{deleted=[]}if(!deleted.includes(i.code))deleted.push(i.code);localStorage.setItem(deletedKey,JSON.stringify(deleted))}items=items.filter(x=>x.code!==i.code);if(selectedItem?.code===i.code){selectedItem=null;clearRoute();restoreRackColors()}saveItems()}});
renderItems();
const {focusRack, updateCameraFlight} = taoDieuKhienCamera({THREE, camera, controls, canvas, racks, rackRegistry, toast, walls});
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}addEventListener('resize',resize);resize();let lastAnimTime=performance.now();
function animate(){
  requestAnimationFrame(animate);
  const now=performance.now(),dt=Math.min(0.05,(now-lastAnimTime)/1000),t=now/1000;
  lastAnimTime=now;
  if(highlightedBox)highlightedBox.material.emissiveIntensity=0.7+1.3*(0.5+0.5*Math.sin(now/220));
  if(routeAnimState){
    routeAnimState.chevronTex.offset.x-=dt*1.9;
    const pulse=(t*0.75)%1;
    routeAnimState.startPulse.scale.setScalar(1+pulse*1.7);
    routeAnimState.startPulseMat.opacity=(1-pulse)*0.85;
    const ringWave=0.5+0.5*Math.sin(t*4.2);
    routeAnimState.targetRing.scale.setScalar(1+0.14*ringWave);
    routeAnimState.targetRingMat.opacity=0.6+0.35*ringWave;
    if(routeAnimState.beacon){
      const b=routeAnimState.beacon;
      if(b.horizontal){
        b.pin.position.x=b.baseX+Math.sin(t*4.5)*0.09;
        b.pin.rotation.x=t*1.6;
      }else{
        b.pin.position.y=b.baseY+Math.sin(t*3.8)*0.14;
        b.pin.rotation.y=t*1.4;
      }
    }
    if(routeAnimState.cageMat)routeAnimState.cageMat.opacity=0.55+0.45*(0.5+0.5*Math.sin(t*4.5));
  }
  updateCameraFlight();
  controls.update();
  renderer.render(scene,camera);
}

animate();
