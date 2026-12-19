// Tương tác xem hộp; không can thiệp điều khiển camera.
export function khoiTaoTuongTacHop({
  THREE,
  canvas,
  camera,
  drawers,
  rackA,
  smallRack,
  rackK,
  rackE,
  rackI,
  rackX,
  rackV,
  rackL,
  rackM,
  rackDD,
  rackD,
  rackC,
  rackB,
  rackG,
  rackF,
  rackN,
  rackO,
  rackP,
  rackQ,
  getItems,
  rackId,
  levelNumber,
  onShowItem,
  isPicked,
  onTogglePick,
  onBoxOpened,
}) {
  const panel = document.getElementById('searchPanel');
  const toggle = document.getElementById('searchToggle');
  const close = document.getElementById('closeSearch');
  const details = document.getElementById('boxDetails');
  const search = document.getElementById('search');
  const results = document.getElementById('results');
  const statRow = document.getElementById('statRow') || document.getElementById('statline');

  function showResultsList() {
    details.hidden = true;
    results.hidden = false;
    statRow.hidden = false;
  }

  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) details.hidden = true;
  }

  toggle.addEventListener('click', () => {
    showResultsList();
    setOpen(panel.hidden);
    if (!panel.hidden && !document.getElementById('tabSearchBody')?.hidden) search.focus();
  });
  close.addEventListener('click', () => {
    setOpen(false);
    toggle.focus();
  });

  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let down = null;
  const active = new Set();

  canvas.addEventListener('pointerdown', e => {
    active.add(e.pointerId);
    if (active.size === 1 && e.isPrimary && (e.button === 0 || e.pointerType === 'touch')) {
      down = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    } else {
      down = null;
    }
  });
  canvas.addEventListener('pointermove', e => {
    if (down && e.pointerId === down.id && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) {
      down.moved = true;
    }
  });
  canvas.addEventListener('pointercancel', e => {
    active.delete(e.pointerId);
    down = null;
  });
  canvas.addEventListener('pointerup', e => {
    active.delete(e.pointerId);
    if (!down || down.id !== e.pointerId || down.moved) {
      down = null;
      return;
    }
    down = null;

    const rect = canvas.getBoundingClientRect();
    pointer.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    ray.setFromCamera(pointer, camera);

    const boxes = [
      ...drawers.children,
      ...rackA.children,
      ...smallRack.children,
      ...rackK.children,
      ...rackE.children,
      ...rackI.children,
      ...rackX.children,
      ...rackV.children,
      ...rackL.children,
      ...rackM.children,
      ...rackDD.children,
      ...rackD.children,
      ...rackC.children,
      ...rackB.children,
      ...rackG.children,
      ...rackF.children,
      ...rackN.children,
      ...rackO.children,
      ...rackP.children,
      ...rackQ.children,
    ].filter(o => o.userData.location);

    const hit = ray.intersectObjects(boxes, false)[0];
    if (!hit) return;

    const pos = hit.object.userData.location;
    const isA = hit.object.parent === rackA;
    const isK = hit.object.parent === rackK;
    const isE = hit.object.parent === rackE;
    const isI = hit.object.parent === rackI;
    const isX = hit.object.parent === rackX;
    const isV = hit.object.parent === rackV;
    const isDD = hit.object.parent === rackDD;
    const isD = hit.object.parent === rackD;
    const isC = hit.object.parent === rackC;
    const isB = hit.object.parent === rackB;
    const isM = hit.object.parent === rackM;
    const isL = hit.object.parent === rackL;
    const isF = hit.object.parent === rackF;
    const isN = hit.object.parent === rackN;
    const isO = hit.object.parent === rackO;
    const isP = hit.object.parent === rackP;
    const isQ = hit.object.parent === rackQ;
    const isG = hit.object.parent === rackG;
    const isSmall = hit.object.parent === smallRack;
    const row = (isA || isK || isE || isI || isX || isV || isL || isM || isDD || isD || isC || isB || isG || isF || isN || isO || isP || isQ) ? pos.row : 5 - pos.row;
    const targetRack = isQ ? 'Q01' : isP ? 'P01' : isO ? 'O01' : isN ? 'N01' : isE ? 'E01' : isK ? 'C04' : isI ? 'I01' : isX ? 'X01' : isV ? 'B07' : isL ? 'L01' : isM ? 'M01' : isDD ? 'KDD' : isD ? 'KD1' : isC ? 'KC1' : isB ? 'KB1' : isG ? 'C02' : isF ? 'C03' : isSmall ? 'X02' : isA ? 'B03' : 'A01';

    const matches = getItems().filter(i => (
      (rackId(i.rack) === targetRack
        && (!(isA || isG || isF || isD || isC || isB || isN || isO || isP || isQ) || !pos.face || String(i.face || "P").toUpperCase() === pos.face)
        && levelNumber(i.level) === pos.level
        && Number(i.bin) === pos.column
        && (isK && pos.level === 4 ? i.binRow === row : Number(i.binRow) === row))
      || (!isSmall && Array.isArray(i.extraLocations) && i.extraLocations.some(l => (
        rackId(l.rack) === targetRack
        && (!(isA || isG || isF || isD || isC || isB || isN || isO || isP || isQ) || !pos.face || String(l.face || "P").toUpperCase() === pos.face)
        && levelNumber(l.level) === pos.level
        && Number(l.bin) === pos.column
        && Number(l.binRow) === row
      )))
    ));

    details.replaceChildren();

    const head = document.createElement('div');
    head.className = 'box-details-head';

    const heading = document.createElement('strong');
    const unitLabel = (isDD && ((pos.level === 2 && pos.column === 12) || (pos.level === 3 && pos.column === 11))) ? 'Khay' : (isI || (isK && pos.level === 0)) ? 'Khay' : (isK && pos.level === 4) ? 'Ô' : 'Hộp';
    const rackLabel = isQ ? `KỆ Q CÔNG CỤ, DỤNG CỤ · Q${pos.face || "T"}${pos.level}` : isN ? `KỆ N XY LANH · N${pos.face || "T"}${pos.level}` : isA ? `KỆ A BẠC ĐẠN · A${pos.face || "T"}${pos.level}` : isE
      ? `KỆ E THIẾT BỊ ĐIỆN · E${pos.level}`
      : isK
      ? `KỆ K THIẾT BỊ ĐIỆN · K${pos.level}`
      : isI
        ? `KỆ I THIẾT BỊ ĐIỆN · I${pos.level}`
        : isF
          ? `KỆ F THIẾT BỊ ĐIỆN · F${pos.face || "P"}${pos.level}`
        : isG
          ? `KỆ G BẾ BAO · G${pos.face || "P"}${pos.level}`
        : isB
          ? `KỆ B TẠO SỢI · B${pos.face || "P"}${pos.level}`
        : isC
          ? `KỆ C BẾ BAO · C${pos.face || "P"}${pos.level}`
        : isD
          ? `KỆ D BẾ BAO · D${pos.face || "P"}${pos.level}`
        : isDD
          ? `KỆ Đ BẾ BAO · Đ${pos.level}`
        : isM
          ? `KỆ M DỆT · M${pos.level}`
        : isL
          ? `KỆ L DỆT · L${pos.level}`
        : isV
          ? `KỆ V PHỐT, BU LÔNG · V${pos.level}`
        : isX
          ? `KỆ X BU LÔNG · X${pos.level}`
          : isSmall
            ? 'KỆ NHỎ 4 TẦNG · Tầng 4'
            : `KỆ U VẬT TƯ PHỤ · U${pos.level}`;
    heading.textContent = `${rackLabel} · Cột ${pos.column} · ${unitLabel} ${row} (${matches.length} mã)`;

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'box-back-btn';
    backBtn.textContent = 'Quay lại';
    backBtn.addEventListener('click', showResultsList);

    head.append(heading, backBtn);
    details.append(head);

    if (!matches.length) {
      const note = document.createElement('p');
      note.textContent = isK && pos.level === 3 && (pos.column >= 12 || (pos.column === 11 && row === 4))
        ? 'Hộp trống, chưa đựng vật tư.'
        : 'Chưa có thông tin vật tư cho hộp này.';
      details.append(note);
    } else {
      const list = document.createElement('div');
      list.className = 'box-item-list';
      for (const item of matches) {
        const card = document.createElement('div');
        card.className = 'box-item-card';

        const top = document.createElement('div');
        top.className = 'box-item-top';

        const codeEl = document.createElement('span');
        codeEl.className = 'code';
        codeEl.textContent = item.code;
        top.append(codeEl);

        const nameEl = document.createElement('div');
        nameEl.className = 'box-item-name';
        nameEl.textContent = item.name;

        const actions = document.createElement('div');
        actions.className = 'box-item-actions';

        const routeBtn = document.createElement('button');
        routeBtn.type = 'button';
        routeBtn.className = 'primary';
        routeBtn.textContent = 'Chỉ đường';
        routeBtn.addEventListener('click', () => {
          setOpen(false);
          onShowItem({ ...item, rack: targetRack, level: pos.level, bin: String(pos.column), binRow: String(row), face: pos.face || item.face });
        });
        actions.append(routeBtn);

        if (onTogglePick) {
          const pickBtn = document.createElement('button');
          pickBtn.type = 'button';
          const refreshPick = () => {
            const picked = isPicked ? isPicked(item.code) : false;
            pickBtn.className = picked ? 'on' : '';
            pickBtn.textContent = picked ? '✓ Đã chọn' : '＋ Chọn cùng';
          };
          refreshPick();
          pickBtn.addEventListener('click', () => {
            onTogglePick(item.code);
            refreshPick();
          });
          actions.append(pickBtn);
        }

        card.append(top, nameEl, actions);
        list.append(card);
      }
      details.append(list);
    }

    details.hidden = false;
    onBoxOpened?.();
    setOpen(true);
    search.value = '';
    results.hidden = true;
    statRow.hidden = true;
    details.scrollIntoView({ block: 'nearest' });
  });

  search.addEventListener('input', showResultsList);
}
