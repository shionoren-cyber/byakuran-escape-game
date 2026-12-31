import * as THREE from 'three';

// --- DOM取得 ---
const canvas = document.getElementById('game-canvas');
const reticle = document.getElementById('reticle');
const interactPrompt = document.getElementById('interact-prompt');
const chargeBarWrap = document.getElementById('charge-bar-wrap');
const chargeBarFill = document.getElementById('charge-bar-fill');
const messageBox = document.getElementById('message-box');
const inventorySlots = document.getElementById('inventory-slots');
const startOverlay = document.getElementById('start-overlay');
const startBtn = document.getElementById('start-btn');
const touchActionBtn = document.getElementById('touch-action-btn');
const memoModal = document.getElementById('memo-modal');
const memoText = document.getElementById('memo-text');
const memoCloseBtn = document.getElementById('memo-close-btn');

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

// --- 照明（ローポリ向けシンプル構成） ---
const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.65);
scene.add(ambientLight);

const ceilingLight = new THREE.PointLight(0xfff1cc, 1.4, 14);
ceilingLight.position.set(0, 3.6, 0);
scene.add(ceilingLight);

// --- 部屋のサイズと当たり判定用配列 ---
const ROOM_W = 8;
const ROOM_D = 8;
const ROOM_H = 4;
const colliders = []; // { minX, maxX, minZ, maxZ }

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

// 床・天井
addBoxMesh(ROOM_W, 0.2, ROOM_D, 0x3f3f46, 0, -0.1, 0);
addBoxMesh(ROOM_W, 0.2, ROOM_D, 0x27272a, 0, ROOM_H + 0.1, 0);

// 壁（4面）
addBoxMesh(ROOM_W, ROOM_H, 0.3, 0x475569, 0, ROOM_H / 2, -ROOM_D / 2); // 北壁（ドア側）
addBoxMesh(ROOM_W, ROOM_H, 0.3, 0x475569, 0, ROOM_H / 2, ROOM_D / 2);  // 南壁
addBoxMesh(0.3, ROOM_H, ROOM_D, 0x334155, -ROOM_W / 2, ROOM_H / 2, 0); // 西壁
addBoxMesh(0.3, ROOM_H, ROOM_D, 0x334155, ROOM_W / 2, ROOM_H / 2, 0);  // 東壁

// 天井ライトの見た目
addBoxMesh(1.0, 0.1, 1.0, 0xfef08a, 0, ROOM_H - 0.05, 0);

// 机（西寄り）
addBoxMesh(2.0, 0.8, 1.0, 0x8b5a2b, -2.0, 0.4, -1.0, true);

// 本棚（東寄り）
addBoxMesh(0.6, 2.4, 2.2, 0x6b4423, 3.4, 1.2, 0.5, true);

// 脱出ドア（北壁中央）
const doorMesh = addBoxMesh(1.6, 2.6, 0.18, 0x7c2d12, 0, 1.3, -ROOM_D / 2 + 0.22);
const doorLamp = addBoxMesh(0.24, 0.24, 0.12, 0xef4444, 0, 2.85, -ROOM_D / 2 + 0.25);

// --- インタラクト可能なオブジェクト ---
const interactables = [];

// 1. 机の上のメモ
const memoMesh = addBoxMesh(0.45, 0.04, 0.32, 0xfef3c7, -2.35, 0.82, -1.0);
memoMesh.userData = {
  id: 'memo',
  label: 'メモを読む',
  type: 'memo',
};
interactables.push(memoMesh);

// 2. 机の上の「重石（金属ブロック）」
const weightMesh = addBoxMesh(0.3, 0.24, 0.3, 0x94a3b8, -1.55, 0.92, -1.0);
weightMesh.userData = {
  id: 'weight',
  label: '重石を拾う',
  type: 'pickup',
  itemName: '鉄の重石',
};
interactables.push(weightMesh);

// 3. ドア横のボタン（長押し or 重石固定で解錠）
const buttonBase = addBoxMesh(0.42, 0.42, 0.14, 0x1e293b, 1.25, 1.2, -ROOM_D / 2 + 0.22);
const buttonMesh = addBoxMesh(0.24, 0.24, 0.12, 0x38bdf8, 1.25, 1.2, -ROOM_D / 2 + 0.32);
buttonMesh.userData = {
  id: 'door_button',
  label: 'ボタン（長押し / 重石で固定）',
  type: 'button',
};
interactables.push(buttonMesh);

// --- ゲーム状態 ---
const inventory = [];
let selectedItemId = null;
let doorUnlocked = false;
let buttonLatchedWithWeight = false;
let chargeProgress = 0; // 0〜1
const CHARGE_TIME = 1.6; // ソロ長押しに必要な秒数

let currentTarget = null;
let isHoldingAction = false;
let isMemoOpen = false;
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
  inventory.forEach((item) => {
    const slot = document.createElement('div');
    slot.className = 'inv-slot' + (selectedItemId === item.id ? ' selected' : '');
    slot.textContent = item.name;
    slot.addEventListener('click', () => {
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

// --- プレイヤー視点・移動 ---
let yaw = 0;
let pitch = 0;
const keys = {};
const moveVec = new THREE.Vector2(0, 0); // スマホスティック用

let isPointerLocked = false;
const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

startBtn.addEventListener('click', () => {
  startOverlay.classList.add('hidden');
  if (!isTouchDevice) {
    canvas.requestPointerLock();
  }
  showMessage('まずは机の上のメモと重石を調べてみよう！', 3500);
});

document.addEventListener('pointerlockchange', () => {
  isPointerLocked = document.pointerLockElement === canvas;
});

document.addEventListener('mousemove', (e) => {
  if (!isPointerLocked || isMemoOpen) return;
  const sens = 0.0022;
  yaw -= e.movementX * sens;
  pitch -= e.movementY * sens;
  pitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, pitch));
});

document.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'KeyE' && !isMemoOpen) {
    isHoldingAction = true;
    handleSingleInteract();
  }
});

document.addEventListener('keyup', (e) => {
  keys[e.code] = false;
  if (e.code === 'KeyE') {
    isHoldingAction = false;
  }
});

canvas.addEventListener('mousedown', (e) => {
  if (isTouchDevice || isMemoOpen) return;
  if (!isPointerLocked) {
    canvas.requestPointerLock();
    return;
  }
  if (e.button === 0) {
    isHoldingAction = true;
    handleSingleInteract();
  }
});

document.addEventListener('mouseup', () => {
  isHoldingAction = false;
});

// --- スマホ・iPad用 右側スワイプ視点操作 ---
let lookTouchId = null;
let lastTouchX = 0;
let lastTouchY = 0;

canvas.addEventListener('touchstart', (e) => {
  if (isMemoOpen) return;
  for (const t of e.changedTouches) {
    if (lookTouchId === null && t.clientX > window.innerWidth * 0.35) {
      lookTouchId = t.identifier;
      lastTouchX = t.clientX;
      lastTouchY = t.clientY;
    }
  }
}, { passive: true });

canvas.addEventListener('touchmove', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === lookTouchId) {
      const dx = t.clientX - lastTouchX;
      const dy = t.clientY - lastTouchY;
      yaw -= dx * 0.005;
      pitch -= dy * 0.005;
      pitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, pitch));
      lastTouchX = t.clientX;
      lastTouchY = t.clientY;
    }
  }
}, { passive: true });

canvas.addEventListener('touchend', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === lookTouchId) lookTouchId = null;
  }
});

// --- スマホ・iPad用 左スティック ---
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

touchActionBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  isHoldingAction = true;
  handleSingleInteract();
});
touchActionBtn.addEventListener('touchend', () => {
  isHoldingAction = false;
});

// メモ閉じる
memoCloseBtn.addEventListener('click', () => {
  memoModal.classList.add('hidden');
  isMemoOpen = false;
  if (!isTouchDevice) canvas.requestPointerLock();
});

// --- レイキャスター（中央照準の判定） ---
const raycaster = new THREE.Raycaster();
const centerNDC = new THREE.Vector2(0, 0);

function handleSingleInteract() {
  if (!currentTarget || isMemoOpen) return;
  const data = currentTarget.userData;

  if (data.type === 'memo') {
    memoText.textContent =
      '扉横のボタンは「1.6秒の長押し」または「重いものを固定」すると開く仕組みになっている。\n\n※マルチプレイ実装時は、1人が押している間に仲間が通ることも可能！';
    memoModal.classList.remove('hidden');
    isMemoOpen = true;
    if (document.pointerLockElement) document.exitPointerLock();
  } else if (data.type === 'pickup') {
    inventory.push({ id: data.id, name: data.itemName });
    selectedItemId = data.id;
    currentTarget.visible = false;
    const idx = interactables.indexOf(currentTarget);
    if (idx !== -1) interactables.splice(idx, 1);
    renderInventory();
    showMessage(`「${data.itemName}」を手に入れた！（共有インベントリに追加）`);
  } else if (data.type === 'button' && !doorUnlocked) {
    // 重石を持っていればワンクリックで固定解錠もOK
    const hasWeight = inventory.some((i) => i.id === 'weight');
    if (hasWeight && !buttonLatchedWithWeight) {
      buttonLatchedWithWeight = true;
      // 見た目用にボタン前に重石を配置
      addBoxMesh(0.28, 0.22, 0.16, 0x94a3b8, 1.25, 1.2, -ROOM_D / 2 + 0.44);
      unlockDoor('重石でボタンを固定し、扉が開いた！（ソロ固定ルート）');
    }
  }
}

// --- 当たり判定チェック ---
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

  // カメラ向き反映
  camera.rotation.order = 'YXZ';
  camera.rotation.y = yaw;
  camera.rotation.x = pitch;

  // 移動処理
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

      if (canMoveTo(camera.position.x + dx, camera.position.z)) {
        camera.position.x += dx;
      }
      if (canMoveTo(camera.position.x, camera.position.z + dz)) {
        camera.position.z += dz;
      }
    }
  }

  // レイキャスト調査判定
  raycaster.setFromCamera(centerNDC, camera);
  const hits = raycaster.intersectObjects(interactables, false);
  if (hits.length > 0 && hits[0].distance < 3.4) {
    currentTarget = hits[0].object;
    reticle.classList.add('active');
    interactPrompt.textContent = currentTarget.userData.label;
    interactPrompt.classList.remove('hidden');
    if (isTouchDevice) touchActionBtn.classList.remove('hidden');
  } else {
    currentTarget = null;
    reticle.classList.remove('active');
    interactPrompt.classList.add('hidden');
    if (isTouchDevice) touchActionBtn.classList.add('hidden');
  }

  // 長押しチャージ判定（ボタン）
  if (currentTarget && currentTarget.userData.type === 'button' && isHoldingAction && !doorUnlocked) {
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

  // ドア開閉アニメーション
  if (doorUnlocked && doorMesh.position.x > -1.55) {
    doorMesh.position.x -= dt * 1.8;
  }

  renderer.render(scene, camera);
}

animate();

// リサイズ対応
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
