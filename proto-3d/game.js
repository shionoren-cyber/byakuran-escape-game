import * as THREE from 'three';

// --- DOM取得 ---
const canvas = document.getElementById('game-canvas');
const hoverPrompt = document.getElementById('hover-prompt');
const chargeBarWrap = document.getElementById('charge-bar-wrap');
const chargeBarFill = document.getElementById('charge-bar-fill');
const messageBox = document.getElementById('message-box');
const inventorySlots = document.getElementById('inventory-slots');
const openOverlayBtn = document.getElementById('open-overlay-btn');
const startOverlay = document.getElementById('start-overlay');
const startBtn = document.getElementById('start-btn');

const memoModal = document.getElementById('memo-modal');
const memoText = document.getElementById('memo-text');
const memoCloseBtn = document.getElementById('memo-close-btn');

const settingsBtn = document.getElementById('settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const settingsCloseBtn = document.getElementById('settings-close-btn');
const sensSlider = document.getElementById('sens-slider');
const sensValue = document.getElementById('sens-value');
const invertLookChk = document.getElementById('invert-look-chk');

const filmModal = document.getElementById('film-modal');
const filmACanvas = document.getElementById('film-a-canvas');
const filmBCanvas = document.getElementById('film-b-canvas');
const filmRotateBtn = document.getElementById('film-rotate-btn');
const filmResetBtn = document.getElementById('film-reset-btn');
const filmCloseBtn = document.getElementById('film-close-btn');

const keypadModal = document.getElementById('keypad-modal');
const keypadDisplay = document.getElementById('keypad-display');
const keypadCloseBtn = document.getElementById('keypad-close-btn');

// --- シーン・カメラ・レンダラー ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1b2030);
scene.fog = new THREE.Fog(0x1b2030, 10, 26);

const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 50);
const PLAYER_HEIGHT = 1.6;
camera.position.set(0, PLAYER_HEIGHT, 3.8);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

scene.add(new THREE.AmbientLight(0xdbeafe, 0.68));
const ceilingLight = new THREE.PointLight(0xfff1cc, 1.5, 18);
ceilingLight.position.set(0, 3.7, 0);
scene.add(ceilingLight);

// --- 部屋（10x10に拡張）と当たり判定 ---
const ROOM_W = 10;
const ROOM_D = 10;
const ROOM_H = 4;
const colliders = [];

function addBoxMesh(w, h, d, color, x, y, z, isCollider = false) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial({ color, flatShading: true });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  scene.add(mesh);
  if (isCollider) {
    colliders.push({
      minX: x - w / 2, maxX: x + w / 2,
      minZ: z - d / 2, maxZ: z + d / 2,
    });
  }
  return mesh;
}

addBoxMesh(ROOM_W, 0.2, ROOM_D, 0x3f3f46, 0, -0.1, 0);
addBoxMesh(ROOM_W, 0.2, ROOM_D, 0x27272a, 0, ROOM_H + 0.1, 0);
addBoxMesh(ROOM_W, ROOM_H, 0.3, 0x475569, 0, ROOM_H / 2, -ROOM_D / 2);
addBoxMesh(ROOM_W, ROOM_H, 0.3, 0x475569, 0, ROOM_H / 2, ROOM_D / 2);
addBoxMesh(0.3, ROOM_H, ROOM_D, 0x334155, -ROOM_W / 2, ROOM_H / 2, 0);
addBoxMesh(0.3, ROOM_H, ROOM_D, 0x334155, ROOM_W / 2, ROOM_H / 2, 0);
addBoxMesh(1.2, 0.1, 1.2, 0xfef08a, 0, ROOM_H - 0.05, 0);

// 机（西寄り）
addBoxMesh(2.2, 0.8, 1.1, 0x8b5a2b, -2.5, 0.4, -1.2, true);
// 本棚（東寄り）
addBoxMesh(0.6, 2.4, 2.4, 0x6b4423, 4.4, 1.2, 0.4, true);

// 脱出ドア（北壁中央）
const doorMesh = addBoxMesh(1.6, 2.6, 0.18, 0x7c2d12, 0, 1.3, -ROOM_D / 2 + 0.22);
const doorLamp = addBoxMesh(0.24, 0.24, 0.12, 0xef4444, 0, 2.85, -ROOM_D / 2 + 0.25);

// --- インタラクト可能なオブジェクト ---
const interactables = [];

const memoMesh = addBoxMesh(0.45, 0.04, 0.32, 0xfef3c7, -3.0, 0.82, -1.2);
memoMesh.userData = { id: 'memo', label: 'メモを読む', type: 'memo' };
interactables.push(memoMesh);

const weightMesh = addBoxMesh(0.3, 0.24, 0.3, 0x94a3b8, -2.0, 0.92, -1.2);
weightMesh.userData = { id: 'weight', label: '鉄の重石を拾う', type: 'pickup', itemName: '鉄の重石' };
interactables.push(weightMesh);

const filmAMesh = addBoxMesh(0.34, 0.03, 0.22, 0x38bdf8, -2.5, 0.82, -0.9);
filmAMesh.userData = { id: 'filmA', label: '透過フィルムAを拾う', type: 'pickup', itemName: 'フィルムA' };
interactables.push(filmAMesh);

const filmBMesh = addBoxMesh(0.34, 0.03, 0.22, 0xfb7185, 3.85, 1.15, 0.4);
filmBMesh.userData = { id: 'filmB', label: '透過フィルムBを拾う', type: 'pickup', itemName: 'フィルムB' };
interactables.push(filmBMesh);

// ドア横ボタン（第1段階：通電解除）
addBoxMesh(0.42, 0.42, 0.14, 0x1e293b, 1.3, 1.25, -ROOM_D / 2 + 0.22);
const buttonMesh = addBoxMesh(0.24, 0.24, 0.12, 0x38bdf8, 1.3, 1.25, -ROOM_D / 2 + 0.32);
buttonMesh.userData = { id: 'door_button', label: '電源ボタン（長押し / 重石固定）', type: 'button' };
interactables.push(buttonMesh);

// ドア横テンキー（第2段階：コード入力）
const keypadMesh = addBoxMesh(0.36, 0.46, 0.14, 0x334155, -1.3, 1.25, -ROOM_D / 2 + 0.24);
keypadMesh.userData = { id: 'keypad', label: 'ロックパネル（要・通電）', type: 'keypad' };
interactables.push(keypadMesh);

// --- 状態管理 ---
const inventory = [];
let selectedItemId = null;
let powerUnlocked = false;
let doorUnlocked = false;
let buttonLatchedWithWeight = false;
let chargeProgress = 0;
const CHARGE_TIME = 1.6;
const CORRECT_CODE = '374';
let inputCode = '';

let sensitivity = 1.0;
let invertLook = false; // デフォルトfalse = 画面を掴んで動かす向き
let isAnyModalOpen = false;
let isHoldingButton = false;
let activeButtonTarget = null;
let msgTimer = null;

function showMessage(text, duration = 2800) {
  messageBox.textContent = text;
  messageBox.classList.remove('hidden');
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => messageBox.classList.add('hidden'), duration);
}

function renderInventory() {
  inventorySlots.innerHTML = '';
  if (inventory.length === 0) {
    inventorySlots.innerHTML = '<span style="font-size:12px;color:#64748b;">なし</span>';
  } else {
    inventory.forEach((item, idx) => {
      const slot = document.createElement('div');
      slot.className = 'inv-slot' + (selectedItemId === item.id ? ' selected' : '');
      slot.innerHTML = `<span class="slot-num">${idx + 1}</span><span>${item.name}</span>`;
      slot.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedItemId = selectedItemId === item.id ? null : item.id;
        renderInventory();
      });
      inventorySlots.appendChild(slot);
    });
  }
  const hasA = inventory.some((i) => i.id === 'filmA');
  const hasB = inventory.some((i) => i.id === 'filmB');
  openOverlayBtn.classList.toggle('hidden', !(hasA && hasB));
}
renderInventory();

function unlockPower(reasonText) {
  if (powerUnlocked) return;
  powerUnlocked = true;
  buttonMesh.material.color.setHex(0x22c55e);
  keypadMesh.material.color.setHex(0x0ea5e9);
  keypadMesh.userData.label = 'ロックパネル（コード入力）';
  showMessage(reasonText, 4000);
}

// --- 透過フィルム描画（AとBを重ねると「374」が浮かぶ） ---
function drawFilmA() {
  const ctx = filmACanvas.getContext('2d');
  ctx.clearRect(0, 0, filmACanvas.width, filmACanvas.height);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // 「3」の上半分と右下
  ctx.beginPath();
  ctx.moveTo(35, 42); ctx.lineTo(75, 42); ctx.lineTo(58, 78);
  ctx.stroke();
  // 「7」の横棒
  ctx.beginPath();
  ctx.moveTo(105, 42); ctx.lineTo(155, 42);
  ctx.stroke();
  // 「4」の縦棒
  ctx.beginPath();
  ctx.moveTo(215, 42); ctx.lineTo(215, 118);
  ctx.stroke();
}

function drawFilmB() {
  const ctx = filmBCanvas.getContext('2d');
  ctx.clearRect(0, 0, filmBCanvas.width, filmBCanvas.height);
  ctx.strokeStyle = 'rgba(225, 29, 72, 0.85)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // 「3」の下半分
  ctx.beginPath();
  ctx.moveTo(58, 78); ctx.lineTo(75, 102); ctx.lineTo(35, 118);
  ctx.stroke();
  // 「7」の斜め棒
  ctx.beginPath();
  ctx.moveTo(155, 42); ctx.lineTo(122, 118);
  ctx.stroke();
  // 「4」の折れ線
  ctx.beginPath();
  ctx.moveTo(215, 42); ctx.lineTo(175, 92); ctx.lineTo(228, 92);
  ctx.stroke();
}
drawFilmA();
drawFilmB();

let filmBX = 45;
let filmBY = 25;
let filmBRot = 90;

function updateFilmBTransform() {
  filmBCanvas.style.transform = `translate(calc(-50% + ${filmBX}px), calc(-50% + ${filmBY}px)) rotate(${filmBRot}deg)`;
}
updateFilmBTransform();

let isDraggingFilm = false;
let fStartX = 0;
let fStartY = 0;

filmBCanvas.addEventListener('pointerdown', (e) => {
  isDraggingFilm = true;
  fStartX = e.clientX - filmBX;
  fStartY = e.clientY - filmBY;
  filmBCanvas.setPointerCapture(e.pointerId);
});
filmBCanvas.addEventListener('pointermove', (e) => {
  if (!isDraggingFilm) return;
  filmBX = e.clientX - fStartX;
  filmBY = e.clientY - fStartY;
  updateFilmBTransform();
});
filmBCanvas.addEventListener('pointerup', () => { isDraggingFilm = false; });

filmRotateBtn.addEventListener('click', () => {
  filmBRot = (filmBRot + 90) % 360;
  updateFilmBTransform();
});
filmResetBtn.addEventListener('click', () => {
  filmBX = 45; filmBY = 25; filmBRot = 90;
  updateFilmBTransform();
});
openOverlayBtn.addEventListener('click', () => {
  filmModal.classList.remove('hidden');
  isAnyModalOpen = true;
});
filmCloseBtn.addEventListener('click', () => {
  filmModal.classList.add('hidden');
  isAnyModalOpen = false;
});

// --- テンキー ---
function updateKeypadDisplay() {
  keypadDisplay.textContent = inputCode.padEnd(3, '-');
}
document.querySelectorAll('.kp-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const k = btn.dataset.key;
    if (k === 'C') {
      inputCode = '';
    } else if (k === 'OK') {
      if (inputCode === CORRECT_CODE) {
        doorUnlocked = true;
        doorLamp.material.color.setHex(0x22c55e);
        keypadModal.classList.add('hidden');
        isAnyModalOpen = false;
        showMessage('解除成功！扉が開いた！脱出完了！', 5000);
      } else {
        showMessage('コードが違うようだ…フィルムを重ねて確認しよう。', 2600);
        inputCode = '';
      }
    } else if (inputCode.length < 3) {
      inputCode += k;
    }
    updateKeypadDisplay();
  });
});
keypadCloseBtn.addEventListener('click', () => {
  keypadModal.classList.add('hidden');
  isAnyModalOpen = false;
});

// --- 設定パネル ---
settingsBtn.addEventListener('click', () => settingsPanel.classList.toggle('hidden'));
settingsCloseBtn.addEventListener('click', () => settingsPanel.classList.add('hidden'));
sensSlider.addEventListener('input', () => {
  sensitivity = parseFloat(sensSlider.value);
  sensValue.textContent = sensitivity.toFixed(1);
});
invertLookChk.addEventListener('change', () => {
  invertLook = invertLookChk.checked;
});

// --- 開始 ---
startBtn.addEventListener('click', () => {
  startOverlay.classList.add('hidden');
  showMessage('まずはメモ・重石・2枚の透過フィルムを探そう！', 3600);
});

// --- カメラ回転＆カーソル判定 ---
let yaw = 0;
let pitch = 0;
const keys = {};
const moveVec = new THREE.Vector2(0, 0);
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2(-2, -2);

function applyLookDelta(dx, dy, scale) {
  const dir = invertLook ? -1 : 1; // デフォルトは掴んで動かす向き
  yaw += dx * scale * dir;
  pitch += dy * scale * dir;
  pitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, pitch));
}

function getIntersectsAtClientPos(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(interactables, false);
  return hits.length > 0 && hits[0].distance < 6.5 ? hits[0].object : null;
}

function triggerInteract(target) {
  if (!target || isAnyModalOpen) return;
  const data = target.userData;

  if (data.type === 'memo') {
    memoText.textContent =
      '① 扉右の電源ボタンを「長押し」または「重石を選択してクリック」で通電させる。\n② 部屋に散らばった2枚の「透過フィルム」を拾って重ね合わせ、扉左のパネルにコードを入力せよ。';
    memoModal.classList.remove('hidden');
    isAnyModalOpen = true;
  } else if (data.type === 'pickup') {
    inventory.push({ id: data.id, name: data.itemName });
    selectedItemId = data.id;
    target.visible = false;
    const idx = interactables.indexOf(target);
    if (idx !== -1) interactables.splice(idx, 1);
    renderInventory();
    showMessage(`「${data.itemName}」を手に入れた！`);
  } else if (data.type === 'button' && !powerUnlocked) {
    if (selectedItemId === 'weight' && !buttonLatchedWithWeight) {
      buttonLatchedWithWeight = true;
      addBoxMesh(0.28, 0.22, 0.16, 0x94a3b8, 1.3, 1.25, -ROOM_D / 2 + 0.44);
      unlockPower('重石で電源を固定した！左のロックパネルにコードを入力しよう。');
    } else {
      isHoldingButton = true;
      activeButtonTarget = target;
    }
  } else if (data.type === 'keypad') {
    if (!powerUnlocked) {
      showMessage('まだ通電していない。右の電源ボタンを先に解除しよう！');
      return;
    }
    if (doorUnlocked) return;
    inputCode = '';
    updateKeypadDisplay();
    keypadModal.classList.remove('hidden');
    isAnyModalOpen = true;
  }
}

// --- PC：左ドラッグで視点回転 / クリックで調査 ---
let isMouseDown = false;
let isDragging = false;
let downX = 0, downY = 0, lastMouseX = 0, lastMouseY = 0;

canvas.addEventListener('mousedown', (e) => {
  if (e.button !== 0 || isAnyModalOpen) return;
  isMouseDown = true;
  isDragging = false;
  downX = lastMouseX = e.clientX;
  downY = lastMouseY = e.clientY;
  const target = getIntersectsAtClientPos(e.clientX, e.clientY);
  if (target && target.userData.type === 'button' && !powerUnlocked && selectedItemId !== 'weight') {
    isHoldingButton = true;
    activeButtonTarget = target;
  }
});

window.addEventListener('mousemove', (e) => {
  if (isAnyModalOpen) return;
  if (isMouseDown) {
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) {
      isDragging = true;
      canvas.classList.add('dragging');
      isHoldingButton = false;
    }
    if (isDragging) applyLookDelta(dx, dy, 0.0045 * sensitivity);
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    hoverPrompt.classList.add('hidden');
    return;
  }
  const hovered = getIntersectsAtClientPos(e.clientX, e.clientY);
  if (hovered) {
    hoverPrompt.textContent = hovered.userData.label;
    hoverPrompt.style.left = `${e.clientX}px`;
    hoverPrompt.style.top = `${e.clientY}px`;
    hoverPrompt.classList.remove('hidden');
    canvas.classList.add('pointer-hover');
  } else {
    hoverPrompt.classList.add('hidden');
    canvas.classList.remove('pointer-hover');
  }
});

window.addEventListener('mouseup', (e) => {
  if (e.button !== 0) return;
  if (isMouseDown && !isDragging) {
    const target = getIntersectsAtClientPos(e.clientX, e.clientY);
    if (target) triggerInteract(target);
  }
  isMouseDown = false;
  isDragging = false;
  isHoldingButton = false;
  activeButtonTarget = null;
  canvas.classList.remove('dragging');
});

// --- キーボード：WASD & 数字キー選択 ---
document.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.key >= '1' && e.key <= '9') {
    const idx = parseInt(e.key, 10) - 1;
    if (inventory[idx]) {
      selectedItemId = selectedItemId === inventory[idx].id ? null : inventory[idx].id;
      renderInventory();
    }
  }
});
document.addEventListener('keyup', (e) => { keys[e.code] = false; });

// --- タッチスワイプ & タップ ---
let lookTouchId = null;
let touchDownX = 0, touchDownY = 0, lastTouchX = 0, lastTouchY = 0;
let touchDragged = false;

canvas.addEventListener('touchstart', (e) => {
  if (isAnyModalOpen) return;
  for (const t of e.changedTouches) {
    if (lookTouchId === null && t.clientX > window.innerWidth * 0.25) {
      lookTouchId = t.identifier;
      touchDownX = lastTouchX = t.clientX;
      touchDownY = lastTouchY = t.clientY;
      touchDragged = false;
      const target = getIntersectsAtClientPos(t.clientX, t.clientY);
      if (target && target.userData.type === 'button' && !powerUnlocked && selectedItemId !== 'weight') {
        isHoldingButton = true;
        activeButtonTarget = target;
      }
    }
  }
}, { passive: true });

canvas.addEventListener('touchmove', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === lookTouchId) {
      const dx = t.clientX - lastTouchX;
      const dy = t.clientY - lastTouchY;
      if (Math.hypot(t.clientX - touchDownX, t.clientY - touchDownY) > 8) {
        touchDragged = true;
        isHoldingButton = false;
      }
      applyLookDelta(dx, dy, 0.0055 * sensitivity);
      lastTouchX = t.clientX;
      lastTouchY = t.clientY;
    }
  }
}, { passive: true });

canvas.addEventListener('touchend', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === lookTouchId) {
      if (!touchDragged) {
        const target = getIntersectsAtClientPos(t.clientX, t.clientY);
        if (target) triggerInteract(target);
      }
      lookTouchId = null;
      isHoldingButton = false;
      activeButtonTarget = null;
    }
  }
});

// --- 左スティック ---
const joyZone = document.getElementById('joystick-zone');
const joyStick = document.getElementById('joystick-stick');
let joyTouchId = null;

joyZone.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (joyTouchId === null) {
    joyTouchId = e.changedTouches[0].identifier;
    updateJoystick(e.changedTouches[0]);
  }
});
joyZone.addEventListener('touchmove', (e) => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === joyTouchId) updateJoystick(t);
  }
});
joyZone.addEventListener('touchend', () => {
  joyTouchId = null;
  moveVec.set(0, 0);
  joyStick.style.transform = 'translate(-50%, -50%)';
});
function updateJoystick(touch) {
  const rect = joyZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let dx = touch.clientX - cx;
  let dy = touch.clientY - cy;
  const maxR = 40;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
  joyStick.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  moveVec.set(dx / maxR, -dy / maxR);
}

memoCloseBtn.addEventListener('click', () => {
  memoModal.classList.add('hidden');
  isAnyModalOpen = false;
});

function canMoveTo(nx, nz) {
  const margin = 0.45;
  if (nx < -ROOM_W / 2 + margin || nx > ROOM_W / 2 - margin) return false;
  if (nz < -ROOM_D / 2 + margin || nz > ROOM_D / 2 - margin) return false;
  for (const c of colliders) {
    if (nx > c.minX - margin && nx < c.maxX + margin && nz > c.minZ - margin && nz < c.maxZ + margin) return false;
  }
  return true;
}

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1);

  camera.rotation.order = 'YXZ';
  camera.rotation.y = yaw;
  camera.rotation.x = pitch;

  if (!isAnyModalOpen) {
    let forward = 0, right = 0;
    if (keys['KeyW'] || keys['ArrowUp']) forward += 1;
    if (keys['KeyS'] || keys['ArrowDown']) forward -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) right += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) right -= 1;
    forward += moveVec.y;
    right += moveVec.x;

    const len = Math.hypot(forward, right);
    if (len > 0.01) {
      const speed = 3.5 * dt;
      const fn = forward / Math.max(len, 1);
      const rn = right / Math.max(len, 1);
      const sin = Math.sin(yaw), cos = Math.cos(yaw);
      const dx = (-sin * fn + cos * rn) * speed;
      const dz = (-cos * fn - sin * rn) * speed;
      if (canMoveTo(camera.position.x + dx, camera.position.z)) camera.position.x += dx;
      if (canMoveTo(camera.position.x, camera.position.z + dz)) camera.position.z += dz;
    }
  }

  if (isHoldingButton && activeButtonTarget && !powerUnlocked) {
    chargeProgress = Math.min(1, chargeProgress + dt / CHARGE_TIME);
    chargeBarWrap.classList.remove('hidden');
    chargeBarFill.style.width = `${chargeProgress * 100}%`;
    if (chargeProgress >= 1) unlockPower('通電完了！左のロックパネルにコードを入力しよう。');
  } else {
    chargeProgress = Math.max(0, chargeProgress - dt * 1.5);
    if (chargeProgress <= 0 || powerUnlocked) chargeBarWrap.classList.add('hidden');
    else chargeBarFill.style.width = `${chargeProgress * 100}%`;
  }

  if (doorUnlocked && doorMesh.position.x > -1.55) {
    doorMesh.position.x -= dt * 1.8;
  }

  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
