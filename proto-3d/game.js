import * as THREE from 'three';

// --- DOM取得 ---
const canvas = document.getElementById('game-canvas');
const hoverPrompt = document.getElementById('hover-prompt');
const chargeBarWrap = document.getElementById('charge-bar-wrap');
const chargeBarFill = document.getElementById('charge-bar-fill');
const messageBox = document.getElementById('message-box');
const inventorySlots = document.getElementById('inventory-slots');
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

// --- シーン・カメラ・レンダラー ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1b2030);
scene.fog = new THREE.Fog(0x1b2030, 8, 22);

const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 50);
const PLAYER_HEIGHT = 1.6;
camera.position.set(0, PLAYER_HEIGHT, 3.0);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// --- 照明 ---
scene.add(new THREE.AmbientLight(0xdbeafe, 0.65));
const ceilingLight = new THREE.PointLight(0xfff1cc, 1.4, 14);
ceilingLight.position.set(0, 3.6, 0);
scene.add(ceilingLight);

// --- 部屋と当たり判定 ---
const ROOM_W = 8;
const ROOM_D = 8;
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
      minX: x - w / 2,
      maxX: x + w / 2,
      minZ: z - d / 2,
      maxZ: z + d / 2,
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
addBoxMesh(1.0, 0.1, 1.0, 0xfef08a, 0, ROOM_H - 0.05, 0);

// 机・本棚
addBoxMesh(2.0, 0.8, 1.0, 0x8b5a2b, -2.0, 0.4, -1.0, true);
addBoxMesh(0.6, 2.4, 2.2, 0x6b4423, 3.4, 1.2, 0.5, true);

// 脱出ドア
const doorMesh = addBoxMesh(1.6, 2.6, 0.18, 0x7c2d12, 0, 1.3, -ROOM_D / 2 + 0.22);
const doorLamp = addBoxMesh(0.24, 0.24, 0.12, 0xef4444, 0, 2.85, -ROOM_D / 2 + 0.25);

// --- インタラクト可能なオブジェクト ---
const interactables = [];

const memoMesh = addBoxMesh(0.45, 0.04, 0.32, 0xfef3c7, -2.35, 0.82, -1.0);
memoMesh.userData = { id: 'memo', label: 'メモを読む', type: 'memo' };
interactables.push(memoMesh);

const weightMesh = addBoxMesh(0.3, 0.24, 0.3, 0x94a3b8, -1.55, 0.92, -1.0);
weightMesh.userData = { id: 'weight', label: '重石を拾う', type: 'pickup', itemName: '鉄の重石' };
interactables.push(weightMesh);

addBoxMesh(0.42, 0.42, 0.14, 0x1e293b, 1.25, 1.2, -ROOM_D / 2 + 0.22);
const buttonMesh = addBoxMesh(0.24, 0.24, 0.12, 0x38bdf8, 1.25, 1.2, -ROOM_D / 2 + 0.32);
buttonMesh.userData = { id: 'door_button', label: 'ボタン（長押し / 重石選択で固定）', type: 'button' };
interactables.push(buttonMesh);

// --- 状態変数 ---
const inventory = [];
let selectedItemId = null;
let doorUnlocked = false;
let buttonLatchedWithWeight = false;
let chargeProgress = 0;
const CHARGE_TIME = 1.6;

let sensitivity = 1.0;
let isMemoOpen = false;
let isHoldingButton = false;
let activeButtonTarget = null;
let msgTimer = null;

function showMessage(text, duration = 2600) {
  messageBox.textContent = text;
  messageBox.classList.remove('hidden');
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => messageBox.classList.add('hidden'), duration);
}

function renderInventory() {
  inventorySlots.innerHTML = '';
  if (inventory.length === 0) {
    inventorySlots.innerHTML = '<span style="font-size:12px;color:#64748b;">なし</span>';
    return;
  }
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
renderInventory();

function unlockDoor(reasonText) {
  if (doorUnlocked) return;
  doorUnlocked = true;
  doorLamp.material.color.setHex(0x22c55e);
  buttonMesh.material.color.setHex(0x22c55e);
  showMessage(reasonText, 4000);
}

// --- 設定パネル ---
settingsBtn.addEventListener('click', () => {
  settingsPanel.classList.toggle('hidden');
});
settingsCloseBtn.addEventListener('click', () => {
  settingsPanel.classList.add('hidden');
});
sensSlider.addEventListener('input', () => {
  sensitivity = parseFloat(sensSlider.value);
  sensValue.textContent = sensitivity.toFixed(1);
});

// --- 開始 ---
startBtn.addEventListener('click', () => {
  startOverlay.classList.add('hidden');
  showMessage('左ドラッグで視点回転、オブジェクトを直接クリックして調べよう！', 3500);
});

// --- カメラ回転＆カーソル判定 ---
let yaw = 0;
let pitch = 0;
const keys = {};
const moveVec = new THREE.Vector2(0, 0);

const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2(-2, -2);
let hoveredTarget = null;

function getIntersectsAtClientPos(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(interactables, false);
  return hits.length > 0 && hits[0].distance < 5.5 ? hits[0].object : null;
}

function triggerInteract(target) {
  if (!target || isMemoOpen) return;
  const data = target.userData;

  if (data.type === 'memo') {
    memoText.textContent =
      '扉横のボタンは「1.6秒の長押し」または「重石を選んでクリック（固定）」すると開く。\n\n※マルチ実装時は、1人が押している間に仲間が通ることも可能！';
    memoModal.classList.remove('hidden');
    isMemoOpen = true;
  } else if (data.type === 'pickup') {
    inventory.push({ id: data.id, name: data.itemName });
    selectedItemId = data.id;
    target.visible = false;
    const idx = interactables.indexOf(target);
    if (idx !== -1) interactables.splice(idx, 1);
    renderInventory();
    showMessage(`「${data.itemName}」を手に入れた！（1キーまたはクリックで選択）`);
  } else if (data.type === 'button' && !doorUnlocked) {
    if (selectedItemId === 'weight' && !buttonLatchedWithWeight) {
      buttonLatchedWithWeight = true;
      addBoxMesh(0.28, 0.22, 0.16, 0x94a3b8, 1.25, 1.2, -ROOM_D / 2 + 0.44);
      unlockDoor('重石でボタンを固定し、扉が開いた！（ソロ固定ルート）');
    } else {
      isHoldingButton = true;
      activeButtonTarget = target;
    }
  }
}

// --- PC：左ドラッグで視点回転 / クリックで調査 ---
let isMouseDown = false;
let isDragging = false;
let downX = 0;
let downY = 0;
let lastMouseX = 0;
let lastMouseY = 0;

canvas.addEventListener('mousedown', (e) => {
  if (e.button !== 0 || isMemoOpen) return;
  isMouseDown = true;
  isDragging = false;
  downX = lastMouseX = e.clientX;
  downY = lastMouseY = e.clientY;

  const target = getIntersectsAtClientPos(e.clientX, e.clientY);
  if (target && target.userData.type === 'button' && !doorUnlocked && selectedItemId !== 'weight') {
    isHoldingButton = true;
    activeButtonTarget = target;
  }
});

window.addEventListener('mousemove', (e) => {
  if (isMemoOpen) return;

  if (isMouseDown) {
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) {
      isDragging = true;
      canvas.classList.add('dragging');
      isHoldingButton = false; // ドラッグ中は長押し解除
    }
    if (isDragging) {
      const sens = 0.0045 * sensitivity;
      yaw -= dx * sens;
      pitch -= dy * sens;
      pitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, pitch));
    }
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    hoverPrompt.classList.add('hidden');
    return;
  }

  // ホバー判定
  hoveredTarget = getIntersectsAtClientPos(e.clientX, e.clientY);
  if (hoveredTarget) {
    hoverPrompt.textContent = hoveredTarget.userData.label;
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

// --- キーボード：WASD移動 & 数字キー（1〜9）でアイテム選択 ---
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

document.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

// --- スマホ / iPad：タッチスワイプ視点回転 & タップ調査 ---
let lookTouchId = null;
let touchDownX = 0;
let touchDownY = 0;
let lastTouchX = 0;
let lastTouchY = 0;
let touchDragged = false;

canvas.addEventListener('touchstart', (e) => {
  if (isMemoOpen) return;
  for (const t of e.changedTouches) {
    if (lookTouchId === null && t.clientX > window.innerWidth * 0.25) {
      lookTouchId = t.identifier;
      touchDownX = lastTouchX = t.clientX;
      touchDownY = lastTouchY = t.clientY;
      touchDragged = false;

      const target = getIntersectsAtClientPos(t.clientX, t.clientY);
      if (target && target.userData.type === 'button' && !doorUnlocked && selectedItemId !== 'weight') {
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
      const sens = 0.0055 * sensitivity;
      yaw -= dx * sens;
      pitch -= dy * sens;
      pitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, pitch));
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

// --- 左バーチャルスティック ---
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
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }
  joyStick.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  moveVec.set(dx / maxR, -dy / maxR);
}

// メモ閉じる
memoCloseBtn.addEventListener('click', () => {
  memoModal.classList.add('hidden');
  isMemoOpen = false;
});

// --- 当たり判定 ---
function canMoveTo(nx, nz) {
  const margin = 0.45;
  if (nx < -ROOM_W / 2 + margin || nx > ROOM_W / 2 - margin) return false;
  if (nz < -ROOM_D / 2 + margin || nz > ROOM_D / 2 - margin) return false;
  for (const c of colliders) {
    if (nx > c.minX - margin && nx < c.maxX + margin && nz > c.minZ - margin && nz < c.maxZ + margin) {
      return false;
    }
  }
  return true;
}

// --- メインループ ---
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1);

  camera.rotation.order = 'YXZ';
  camera.rotation.y = yaw;
  camera.rotation.x = pitch;

  if (!isMemoOpen) {
    let forward = 0;
    let right = 0;
    if (keys['KeyW'] || keys['ArrowUp']) forward += 1;
    if (keys['KeyS'] || keys['ArrowDown']) forward -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) right += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) right -= 1;

    forward += moveVec.y;
    right += moveVec.x;

    const len = Math.hypot(forward, right);
    if (len > 0.01) {
      const speed = 3.2 * dt;
      const fn = forward / Math.max(len, 1);
      const rn = right / Math.max(len, 1);
      const sin = Math.sin(yaw);
      const cos = Math.cos(yaw);

      const dx = (-sin * fn + cos * rn) * speed;
      const dz = (-cos * fn - sin * rn) * speed;

      if (canMoveTo(camera.position.x + dx, camera.position.z)) camera.position.x += dx;
      if (canMoveTo(camera.position.x, camera.position.z + dz)) camera.position.z += dz;
    }
  }

  // 長押しチャージ
  if (isHoldingButton && activeButtonTarget && !doorUnlocked) {
    chargeProgress = Math.min(1, chargeProgress + dt / CHARGE_TIME);
    chargeBarWrap.classList.remove('hidden');
    chargeBarFill.style.width = `${chargeProgress * 100}%`;
    if (chargeProgress >= 1) {
      unlockDoor('長押しチャージ完了！扉が開いた！');
    }
  } else {
    chargeProgress = Math.max(0, chargeProgress - dt * 1.5);
    if (chargeProgress <= 0 || doorUnlocked) {
      chargeBarWrap.classList.add('hidden');
    } else {
      chargeBarFill.style.width = `${chargeProgress * 100}%`;
    }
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
