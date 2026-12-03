// Màu sắc và ngăn kéo kệ nhỏ bốn tầng.
export function taoHopKeNho({THREE,smallRack,mat,steel,beam,dark}){
const smallRackSteel=mat('#979e9d'),smallRackDeck=mat('#8a9290'),smallDrawerWhite=mat('#f4f3eb'),smallDrawerYellow=mat('#e4cc69');
smallRack.traverse(o=>{if(o.isMesh){if(o.material===steel||o.material===beam)o.material=smallRackSteel;else if(o.material===dark)o.material=smallRackDeck}});
const smallColors=['#e8d6a4','#a6b8e2','#e8b3c3','#aed2b8'].map(c=>mat(c));
const smallLid=new THREE.MeshStandardMaterial({color:'#e3e8e5',transparent:true,opacity:.68,roughness:.3});
for(let column=0;column<4;column++){const x=-.795+column*.53;for(let row=0;row<4;row++){const y=1.31+row*.15;const front=new THREE.Mesh(new THREE.BoxGeometry(.48,.14,.68),row===3?smallColors[column]:smallDrawerWhite);front.position.set(x,y,0);front.userData.location={level:4,column:column+1,row:row+1};front.castShadow=true;smallRack.add(front);const trim=new THREE.Mesh(new THREE.BoxGeometry(.48,.021,.70),smallColors[column]);trim.position.set(x,y-.062,0);smallRack.add(trim);const label=new THREE.Mesh(new THREE.BoxGeometry(.26,.026,.012),smallDrawerYellow);label.position.set(x,y+.028,.348);smallRack.add(label);if(row<3){const handle=new THREE.Mesh(new THREE.TorusGeometry(.035,.008,6,16,Math.PI),smallColors[column]);handle.position.set(x,y-.01,.356);handle.rotation.z=Math.PI;smallRack.add(handle)}else{const lid=new THREE.Mesh(new THREE.BoxGeometry(.43,.055,.012),smallLid);lid.position.set(x,y+.042,.349);smallRack.add(lid)}}}

}
