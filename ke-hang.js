// Tạo khung kệ, tầng kệ và các khay nhựa.
export function taoKeHang({THREE,scene,steel,beam,binMat,dark,boxMat,mat}) {
const rackRegistry=[];
function rack(x,z,len,depth,axis='z',bins=9,opts={}){
  const g=new THREE.Group();
  const turn=axis==='z',L=len,D=depth;
  const style=opts.style??(rackRegistry.length<3?'frame':rackRegistry.length<=5?'doubleBins':'simpleBins');
  const levels=opts.levels??5,levelStep=opts.levelStep??.57,baseY=opts.baseY??.28,postH=opts.postH??3.15;
  const hasRoof=opts.roof??(rackRegistry.length===0);
  const leftCols=opts.leftCols??10,rightCols=opts.rightCols??10,hasCustomSplit=opts.leftCols!=null||opts.rightCols!=null;
  const totalCols=leftCols+rightCols,bayGap=hasCustomSplit?.14:0;
  const colPitch=(L-.30-bayGap)/totalCols;
  const middleX=hasCustomSplit?(-L/2+.15+leftCols*colPitch+bayGap/2):0;
  for(const sx of [-L/2,L/2])for(const dz of [-D/2,D/2]){const p=new THREE.Mesh(new THREE.BoxGeometry(.11,postH,.11),steel);p.position.set(sx,postH/2,dz);p.castShadow=true;g.add(p)}
  if(style==='doubleBins'){for(const dz of [-D/2,D/2]){const middle=new THREE.Mesh(new THREE.BoxGeometry(.11,postH,.11),steel);middle.position.set(middleX,postH/2,dz);middle.castShadow=true;g.add(middle)}}
  for(let level=0;level<levels;level++){
    const y=baseY+level*levelStep;
    const deck=new THREE.Mesh(new THREE.BoxGeometry(L,.10,D),dark);deck.position.set(0,y,0);deck.castShadow=true;deck.receiveShadow=true;g.add(deck);
    const rail=new THREE.Mesh(new THREE.BoxGeometry(L,.09,.08),beam);rail.position.set(0,y+.07,D/2);if(rackRegistry.length!==0&&opts.rail!==false)g.add(rail);
    if(style==='doubleBins'){
      const backRail=rail.clone();backRail.position.z=-D/2;g.add(backRail);
      const divider=new THREE.Mesh(new THREE.BoxGeometry(L-.18,.47,.09),dark);divider.position.set(0,y+.29,0);g.add(divider);
      const bw=colPitch-.035;
      for(const face of [-1,1])for(let row=0;row<2;row++){const base=y+.10+row*.225;for(let i=0;i<totalCols;i++){const bx=hasCustomSplit?(i<leftCols?-L/2+.15+(i+.5)*colPitch:middleX+bayGap/2+(i-leftCols+.5)*colPitch):(-L/2+.15+(i+.5)*colPitch);const makePart=(w,h,d,px,py,pz,color)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),color);m.position.set(px,py,pz);g.add(m)};const inner=face*.10,front=face*(D*.46),mid=(inner+front)/2,depth=Math.abs(front-inner);makePart(bw,.035,depth,bx,base,mid,binMat);makePart(bw,.18,.035,bx,base+.09,inner,binMat);for(const side of [-1,1])makePart(.025,.18,depth,bx+side*(bw/2-.012),base+.09,mid,binMat);makePart(bw,.055,.035,bx,base+.035,front,binMat);makePart(bw*.76,.023,.012,bx,base+.052,front+face*.022,mat(i%2?'#e6cc75':'#eaa19b'))}}
    }else if(style==='simpleBins'){
      for(const row of [-1,1]){const n=Math.max(3,Math.round(bins/2));for(let i=0;i<n;i++){const bw=(L-.24)/n-.045;const bx=-L/2+.12+(i+.5)*(L-.24)/n;const b=new THREE.Mesh(new THREE.BoxGeometry(bw,.34,D*.43),binMat);b.position.set(bx,y+.27,row*D*.245);b.castShadow=true;g.add(b);const front=new THREE.Mesh(new THREE.BoxGeometry(bw*.88,.035,.035),mat(i%3===0?'#f1ca62':'#e6a456'));front.position.set(bx,y+.22,row*D*.46);g.add(front);const inner=new THREE.Mesh(new THREE.BoxGeometry(bw*.78,.08,D*.30),dark);inner.position.set(bx,y+.37,row*D*.245);g.add(inner)}}
    }
  }
  if(hasRoof){const roof=new THREE.Mesh(new THREE.BoxGeometry(L,.10,D),dark);roof.position.set(0,opts.roofY??3.16,0);roof.castShadow=true;roof.receiveShadow=true;g.add(roof)}
  if(style==='doubleBins'){const topDeck=new THREE.Mesh(new THREE.BoxGeometry(L,.10,D),dark);topDeck.position.set(0,3.16,0);topDeck.castShadow=true;topDeck.receiveShadow=true;g.add(topDeck);for(const z of [-D/2,D/2]){const topRail=new THREE.Mesh(new THREE.BoxGeometry(L,.09,.08),beam);topRail.position.set(0,3.16,z);g.add(topRail)}}
  if(style==='simpleBins'){for(let i=0;i<Math.floor(L/1.25);i++){if(i%2===0){const c=new THREE.Mesh(new THREE.BoxGeometry(.85,.55,.7),boxMat);c.position.set(-L/2+.6+i*1.2,3.45,0);c.castShadow=true;g.add(c)}}}
  g.position.set(x,0,z);if(turn)g.rotation.y=Math.PI/2;g.userData={x,z,len,depth,axis};rackRegistry.push(g);scene.add(g);return g
}
return {rackRegistry,rack};
}
