/**
 * 脱出ゲーム コレクション メインエンジン（難易度別15部屋対応）
 * ---------------------------------------------------------
 * 難易度タブ切替、クリア記録保存、4種の汎用パズルUI（数字・カラー・英字・シンボル）を提供します。
 */
(() => {
  const MAX_SLOTS = 5;
  const STORAGE_KEY = "escape_collection_records_v1";
  const COLOR_CYCLE = ["red", "blue", "yellow", "green"];
  const COLOR_LABELS = { red: "赤", blue: "青", yellow: "黄", green: "緑" };

  let activeDifficultyId = "easy";
  let currentRoom = null;
  let state = null;

  // DOM 要素参照（選択画面）
  const elSelectScreen = document.getElementById("select-screen");
  const elPlayScreen = document.getElementById("play-screen");
  const elDifficultyTabs = document.getElementById("difficulty-tabs");
  const elDifficultyBanner = document.getElementById("difficulty-banner");
  const elRoomList = document.getElementById("room-list");
  const elClearProgress = document.getElementById("clear-progress-text");
  const btnSoundTitle = document.getElementById("btn-sound-title");

  // DOM 要素参照（プレイ画面）
  const elGameDiffPill = document.getElementById("game-diff-pill");
  const elGameTitle = document.getElementById("game-title");
  const elViewLabel = document.getElementById("view-label");
  const elSceneContainer = document.getElementById("scene-container");
  const elMessage = document.getElementById("message-text");
  const elInventorySlots = document.getElementById("inventory-slots");
  const elSelectedHint = document.getElementById("selected-item-hint");
  const btnInspect = document.getElementById("btn-inspect-item");
  const btnBackSelect = document.getElementById("btn-back-select");
  const btnSound = document.getElementById("btn-sound");
  const btnHint = document.getElementById("btn-hint");
  const btnReset = document.getElementById("btn-reset");
  const btnLeft = document.getElementById("btn-turn-left");
  const btnRight = document.getElementById("btn-turn-right");

  // DOM 要素参照（モーダル）
  const elModalOverlay = document.getElementById("modal-overlay");
  const elModalBody = document.getElementById("modal-body");
  const btnModalClose = document.getElementById("btn-modal-close");

  // =========================================================
  // クリア記録の保存・読み込み
  // =========================================================
  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveClearRecord(roomId, elapsedSec) {
    try {
      const records = loadRecords();
      const prev = records[roomId];
      records[roomId] = {
        cleared: true,
        bestSec: prev && prev.bestSec ? Math.min(prev.bestSec, elapsedSec) : elapsedSec,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // ストレージ制限環境では記録をスキップ
    }
  }

  function formatTime(sec) {
    const min = Math.floor(sec / 60);
    const rem = sec % 60;
    return min > 0 ? `${min}分${rem}秒` : `${rem}秒`;
  }

  // =========================================================
  // 部屋選択画面（難易度タブ＆部屋カード）
  // =========================================================
  function showSelectScreen() {
    closeModal();
    elPlayScreen.classList.add("hidden");
    elSelectScreen.classList.remove("hidden");
    renderSelectScreen();
  }

  function renderSelectScreen() {
    const records = loadRecords();
    const allRooms = GAME_REGISTRY.getAllRooms();

    // 難易度タブ描画
    elDifficultyTabs.innerHTML = "";
    GAME_REGISTRY.difficulties.forEach((diff) => {
      const diffRooms = GAME_REGISTRY.getRoomsByDifficulty(diff.id);
      const clearedInDiff = diffRooms.filter((r) => records[r.id]?.cleared).length;

      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = `diff-tab${activeDifficultyId === diff.id ? " active" : ""}`;
      tab.dataset.diff = diff.id;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(activeDifficultyId === diff.id));
      tab.innerHTML = `
        <span>${diff.stars} ${diff.label}</span>
        <span class="tab-count">${clearedInDiff} / ${diff.targetCount}</span>
      `;
      tab.addEventListener("click", () => {
        if (activeDifficultyId !== diff.id) {
          activeDifficultyId = diff.id;
          SoundFX.click();
          renderSelectScreen();
        }
      });
      elDifficultyTabs.appendChild(tab);
    });

    // 選択中の難易度バナー
    const activeDiff = GAME_REGISTRY.getDifficultyById(activeDifficultyId);
    const roomsInDiff = GAME_REGISTRY.getRoomsByDifficulty(activeDifficultyId);
    const clearedHere = roomsInDiff.filter((r) => records[r.id]?.cleared).length;

    elDifficultyBanner.className = `difficulty-banner ${activeDiff.id}`;
    elDifficultyBanner.innerHTML = `
      <div><strong>${activeDiff.stars} ${activeDiff.label}ステージ</strong>：<span>${activeDiff.description}</span></div>
      <span>公開中 ${roomsInDiff.length}/${activeDiff.targetCount} 部屋（クリア ${clearedHere}）</span>
    `;

    // 部屋カード描画（未実装枠は Coming Soon 表示で全5枠を見せる）
    elRoomList.innerHTML = "";

    roomsInDiff.forEach((room) => {
      const rec = records[room.id];
      const isCleared = Boolean(rec && rec.cleared);

      const card = document.createElement("article");
      card.className = "room-card";
      card.innerHTML = `
        <div class="room-thumb">
          ${room.renderThumbnail()}
          ${isCleared ? `<span class="room-cleared-badge">✓ クリア済み</span>` : ""}
        </div>
        <div class="room-card-body">
          <div class="room-meta">
            <span>${room.number}</span>
            <span>${room.estimatedTime}</span>
          </div>
          <h2>${room.title}</h2>
          <p>${room.summary}</p>
          <div class="room-card-footer">
            <span class="best-time-label">
              ${isCleared && rec.bestSec ? `ベスト: ${formatTime(rec.bestSec)}` : "未クリア"}
            </span>
            <button type="button" class="play-room-btn">
              ${isCleared ? "もう一度 ▶" : "プレイ ▶"}
            </button>
          </div>
        </div>
      `;
      card.addEventListener("click", () => startRoom(room.id));
      elRoomList.appendChild(card);
    });

    for (let i = roomsInDiff.length + 1; i <= activeDiff.targetCount; i++) {
      const slotNum = String(i).padStart(2, "0");
      const placeholder = document.createElement("article");
      placeholder.className = "room-card coming-soon";
      placeholder.innerHTML = `
        <div class="room-thumb">
          <div class="coming-soon-thumb">
            <div class="lock-icon">🔒</div>
            <div class="lock-label">COMING SOON</div>
          </div>
        </div>
        <div class="room-card-body">
          <div class="room-meta">
            <span>${activeDiff.label} ${slotNum}</span>
            <span>制作予定</span>
          </div>
          <h2>新しい部屋を準備中…</h2>
          <p>この${activeDiff.label}ステージは次回のアップデートで追加予定です。お楽しみに！</p>
          <div class="room-card-footer">
            <span class="best-time-label">未公開</span>
            <button type="button" class="coming-soon-btn" disabled>準備中</button>
          </div>
        </div>
      `;
      elRoomList.appendChild(placeholder);
    }

    // 総合進捗
    const totalCleared = allRooms.filter((r) => records[r.id]?.cleared).length;
    const totalPlanned = GAME_REGISTRY.getTotalPlannedRooms();
    elClearProgress.textContent = `総合クリア状況: ${totalCleared} / ${totalPlanned} 部屋（公開中 ${allRooms.length} 部屋）`;
  }

  // =========================================================
  // プレイ画面制御
  // =========================================================
  function startRoom(roomId) {
    currentRoom = GAME_REGISTRY.getRoomById(roomId);
    activeDifficultyId = currentRoom.difficultyId;
    state = GAME_REGISTRY.createInitialState(currentRoom.id);

    const diff = GAME_REGISTRY.getDifficultyById(currentRoom.difficultyId);
    elGameDiffPill.textContent = `${diff.label}`;
    elGameDiffPill.className = `diff-pill ${diff.id}`;
    elGameTitle.textContent = currentRoom.title;
    setMessage(currentRoom.introMessage);

    elSelectScreen.classList.add("hidden");
    elPlayScreen.classList.remove("hidden");
    SoundFX.click();
    renderPlayScene();
  }

  function syncSoundButtons() {
    const label = SoundFX.isEnabled() ? "🔊 音: ON" : "🔇 音: OFF";
    btnSound.textContent = label;
    btnSoundTitle.textContent = label;
  }

  function setMessage(text) {
    elMessage.textContent = text;
  }

  function addItem(itemId) {
    if (!state.inventory.includes(itemId)) {
      state.inventory.push(itemId);
      state.selectedItemId = itemId;
      SoundFX.pickup();
    }
  }

  function removeItem(itemId) {
    state.inventory = state.inventory.filter((id) => id !== itemId);
    if (state.selectedItemId === itemId) {
      state.selectedItemId = null;
    }
  }

  function renderPlayScene() {
    const view = currentRoom.views[state.currentViewIndex];
    elViewLabel.textContent = view.label;
    elSceneContainer.innerHTML = currentRoom.renderScene(view.id, state);
    renderInventory();
  }

  function renderInventory() {
    elInventorySlots.innerHTML = "";

    for (let i = 0; i < MAX_SLOTS; i++) {
      const itemId = state.inventory[i];
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "item-slot";

      if (itemId) {
        const item = currentRoom.items[itemId];
        slot.classList.add("has-item");
        if (state.selectedItemId === itemId) {
          slot.classList.add("selected");
        }
        slot.innerHTML = `
          <span class="item-icon">${item.icon}</span>
          <span class="item-name">${item.name}</span>
        `;
        slot.addEventListener("click", () => handleSlotClick(itemId));
      } else {
        slot.disabled = true;
        slot.innerHTML = `<span>—</span>`;
      }
      elInventorySlots.appendChild(slot);
    }

    if (state.selectedItemId) {
      const selected = currentRoom.items[state.selectedItemId];
      elSelectedHint.textContent = `選択中: ${selected.name}（再クリックか「調べる」で詳細表示）`;
      btnInspect.disabled = false;
    } else {
      elSelectedHint.textContent =
        state.inventory.length > 0
          ? "アイテムをクリックして選択・使用"
          : "まだアイテムを持っていません";
      btnInspect.disabled = true;
    }
  }

  function handleSlotClick(itemId) {
    if (state.selectedItemId === itemId) {
      SoundFX.click();
      openItemInspectModal(itemId);
      return;
    }

    // すでに別アイテムを選択中なら、部屋独自のアイテム合成をチェック
    if (state.selectedItemId && typeof currentRoom.combineItems === "function") {
      const combined = currentRoom.combineItems(state.selectedItemId, itemId, buildActionContext());
      if (combined) {
        return;
      }
    }

    SoundFX.click();
    state.selectedItemId = itemId;
    const item = currentRoom.items[itemId];
    setMessage(`「${item.name}」を選択した。使いたい場所（または組み合わせるアイテム）をクリックしよう。`);
    renderInventory();
  }

  function turnView(delta) {
    const len = currentRoom.views.length;
    state.currentViewIndex = (state.currentViewIndex + delta + len) % len;
    SoundFX.turn();
    renderPlayScene();
  }

  // =========================================================
  // 汎用モーダル ＆ 4種類のパズルUI
  // =========================================================
  function openModal(html) {
    elModalBody.innerHTML = html;
    elModalOverlay.classList.remove("hidden");
  }

  function closeModal() {
    elModalOverlay.classList.add("hidden");
    elModalBody.innerHTML = "";
  }

  function openItemInspectModal(itemId) {
    const item = currentRoom.items[itemId];
    if (item) openModal(item.inspectHtml);
  }

  // 1) 4桁数字テンキー
  function openKeypad({ title, description, code, onSuccess }) {
    let input = "";
    const len = code.length;

    openModal(`
      <h2>${title}</h2>
      <p>${description}</p>
      <div id="keypad-display" class="keypad-display">${"-".repeat(len)}</div>
      <div class="keypad-grid">
        <button class="key-btn" data-key="1">1</button>
        <button class="key-btn" data-key="2">2</button>
        <button class="key-btn" data-key="3">3</button>
        <button class="key-btn" data-key="4">4</button>
        <button class="key-btn" data-key="5">5</button>
        <button class="key-btn" data-key="6">6</button>
        <button class="key-btn" data-key="7">7</button>
        <button class="key-btn" data-key="8">8</button>
        <button class="key-btn" data-key="9">9</button>
        <button class="key-btn key-btn-clear" data-key="C">C</button>
        <button class="key-btn" data-key="0">0</button>
        <button class="key-btn key-btn-enter" data-key="OK">決定</button>
      </div>
    `);

    const updateDisp = (isErr = false) => {
      const disp = document.getElementById("keypad-display");
      if (!disp) return;
      disp.textContent = input.padEnd(len, "-");
      disp.classList.toggle("error", isErr);
    };

    elModalBody.querySelectorAll(".key-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        if (key === "C") {
          SoundFX.click();
          input = "";
          updateDisp(false);
        } else if (key === "OK") {
          if (input === code) {
            SoundFX.unlock();
            closeModal();
            onSuccess();
          } else {
            SoundFX.error();
            updateDisp(true);
            setMessage("番号が違うようだ…。部屋のヒントをもう一度確認してみよう。");
            setTimeout(() => {
              input = "";
              updateDisp(false);
            }, 450);
          }
        } else if (input.length < len) {
          SoundFX.click();
          input += key;
          updateDisp(false);
        }
      });
    });
  }

  // 2) 4色カラーロック
  function openColorLock({ title, description, code, onSuccess }) {
    const selection = code.map(() => "red");

    openModal(`
      <h2>${title}</h2>
      <p>${description}</p>
      <div class="color-lock-slots">
        ${selection
          .map(
            (c, i) => `
              <button type="button" class="color-slot-btn" data-slot="${i}">
                <span class="color-dot ${c}" id="puzzle-dot-${i}"></span>
                <span class="color-slot-label" id="puzzle-label-${i}">${COLOR_LABELS[c]}</span>
              </button>
            `
          )
          .join("")}
      </div>
      <div id="puzzle-status" class="puzzle-status"></div>
      <div class="puzzle-actions">
        <button type="button" id="btn-puzzle-reset" class="secondary-btn">リセット</button>
        <button type="button" id="btn-puzzle-submit" class="primary-btn">解除する</button>
      </div>
    `);

    const refresh = (msg = "") => {
      selection.forEach((c, i) => {
        const dot = document.getElementById(`puzzle-dot-${i}`);
        const lbl = document.getElementById(`puzzle-label-${i}`);
        if (dot) dot.className = `color-dot ${c}`;
        if (lbl) lbl.textContent = COLOR_LABELS[c];
      });
      const st = document.getElementById("puzzle-status");
      if (st) st.textContent = msg;
    };

    elModalBody.querySelectorAll(".color-slot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.slot);
        selection[i] = COLOR_CYCLE[(COLOR_CYCLE.indexOf(selection[i]) + 1) % COLOR_CYCLE.length];
        SoundFX.click();
        refresh("");
      });
    });

    document.getElementById("btn-puzzle-reset").addEventListener("click", () => {
      selection.fill("red");
      SoundFX.click();
      refresh("");
    });

    document.getElementById("btn-puzzle-submit").addEventListener("click", () => {
      if (code.every((c, i) => selection[i] === c)) {
        SoundFX.unlock();
        closeModal();
        onSuccess();
      } else {
        SoundFX.error();
        refresh("色の順番が違うようだ…ヒントをもう一度確認しよう。");
        setMessage("ロックは開かない。色の順番が違うようだ。");
      }
    });
  }

  // 3) 4文字アルファベットダイヤル
  function openLetterLock({ title, description, code, alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", onSuccess }) {
    const chars = alphabet.split("");
    const indices = code.split("").map(() => 0);

    openModal(`
      <h2>${title}</h2>
      <p>${description}</p>
      <div class="letter-lock-slots">
        ${indices
          .map(
            (idx, i) => `
              <div class="letter-dial">
                <button type="button" class="dial-step-btn" data-slot="${i}" data-dir="-1">▲</button>
                <div class="dial-char" id="dial-char-${i}">${chars[idx]}</div>
                <button type="button" class="dial-step-btn" data-slot="${i}" data-dir="1">▼</button>
              </div>
            `
          )
          .join("")}
      </div>
      <div id="puzzle-status" class="puzzle-status"></div>
      <div class="puzzle-actions">
        <button type="button" id="btn-puzzle-reset" class="secondary-btn">リセット</button>
        <button type="button" id="btn-puzzle-submit" class="primary-btn">解除する</button>
      </div>
    `);

    const refresh = (msg = "") => {
      indices.forEach((charIdx, i) => {
        const el = document.getElementById(`dial-char-${i}`);
        if (el) el.textContent = chars[charIdx];
      });
      const st = document.getElementById("puzzle-status");
      if (st) st.textContent = msg;
    };

    elModalBody.querySelectorAll(".dial-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.slot);
        const dir = Number(btn.dataset.dir);
        indices[i] = (indices[i] + dir + chars.length) % chars.length;
        SoundFX.click();
        refresh("");
      });
    });

    document.getElementById("btn-puzzle-reset").addEventListener("click", () => {
      indices.fill(0);
      SoundFX.click();
      refresh("");
    });

    document.getElementById("btn-puzzle-submit").addEventListener("click", () => {
      const attempt = indices.map((idx) => chars[idx]).join("");
      if (attempt === code) {
        SoundFX.unlock();
        closeModal();
        onSuccess();
      } else {
        SoundFX.error();
        refresh("合言葉が違うようだ…値札の頭文字と順番を確認しよう。");
        setMessage("ダイヤルが噛み合わない。合言葉が違うようだ。");
      }
    });
  }

  // 4) 4絵柄シンボルロック
  function openSymbolLock({ title, description, symbols, code, onSuccess }) {
    const indices = code.map(() => 0);

    openModal(`
      <h2>${title}</h2>
      <p>${description}</p>
      <div class="symbol-lock-slots">
        ${indices
          .map(
            (symIdx, i) => `
              <button type="button" class="symbol-slot-btn" data-slot="${i}">
                <span class="symbol-icon-big" id="sym-icon-${i}">${symbols[symIdx].icon}</span>
                <span class="color-slot-label" id="sym-label-${i}">${symbols[symIdx].label}</span>
              </button>
            `
          )
          .join("")}
      </div>
      <div id="puzzle-status" class="puzzle-status"></div>
      <div class="puzzle-actions">
        <button type="button" id="btn-puzzle-reset" class="secondary-btn">リセット</button>
        <button type="button" id="btn-puzzle-submit" class="primary-btn">解除する</button>
      </div>
    `);

    const refresh = (msg = "") => {
      indices.forEach((symIdx, i) => {
        const iconEl = document.getElementById(`sym-icon-${i}`);
        const lblEl = document.getElementById(`sym-label-${i}`);
        if (iconEl) iconEl.textContent = symbols[symIdx].icon;
        if (lblEl) lblEl.textContent = symbols[symIdx].label;
      });
      const st = document.getElementById("puzzle-status");
      if (st) st.textContent = msg;
    };

    elModalBody.querySelectorAll(".symbol-slot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.slot);
        indices[i] = (indices[i] + 1) % symbols.length;
        SoundFX.click();
        refresh("");
      });
    });

    document.getElementById("btn-puzzle-reset").addEventListener("click", () => {
      indices.fill(0);
      SoundFX.click();
      refresh("");
    });

    document.getElementById("btn-puzzle-submit").addEventListener("click", () => {
      const attempt = indices.map((idx) => symbols[idx].id);
      if (code.every((c, i) => attempt[i] === c)) {
        SoundFX.unlock();
        closeModal();
        onSuccess();
      } else {
        SoundFX.error();
        refresh("天体の順番が違うようだ…望遠鏡で大きさを確認しよう。");
        setMessage("ロックは解除されない。順番が違うようだ。");
      }
    });
  }

  // ヒントモーダル
  function openHintModal() {
    const hints = currentRoom.getHints(state.flags);
    openModal(`
      <h2>💡 ヒント（${currentRoom.title}）</h2>
      <div class="hint-list">
        ${hints
          .map(
            (h) => `
              <div class="hint-item">
                <strong>${h.title}</strong>
                <div>${h.body}</div>
              </div>
            `
          )
          .join("")}
      </div>
    `);
  }

  // クリアモーダル
  function openClearModal() {
    const elapsedSec = Math.max(1, Math.floor((Date.now() - state.startedAt) / 1000));
    saveClearRecord(currentRoom.id, elapsedSec);

    const sameDiffRooms = GAME_REGISTRY.getRoomsByDifficulty(currentRoom.difficultyId);
    const idx = sameDiffRooms.findIndex((r) => r.id === currentRoom.id);
    const nextRoom = sameDiffRooms[idx + 1] || null;

    openModal(`
      <div class="clear-box">
        <div class="clear-emoji">🎉</div>
        <h2>脱出成功！</h2>
        <p>${currentRoom.clearMessage}</p>
        <div class="clear-stats">
          <div>⏱ クリア時間：<strong>${formatTime(elapsedSec)}</strong></div>
          <div>🖱 クリック数：<strong>${state.clicks}回</strong></div>
        </div>
        <div class="clear-actions">
          ${nextRoom ? `<button id="btn-next-room" class="primary-btn">次の部屋へ（${nextRoom.number}）▶</button>` : ""}
          <button id="btn-clear-select" class="secondary-btn">部屋選択に戻る</button>
          <button id="btn-play-again" class="secondary-btn">もう一度遊ぶ</button>
        </div>
      </div>
    `);

    const btnNext = document.getElementById("btn-next-room");
    if (btnNext && nextRoom) {
      btnNext.addEventListener("click", () => {
        closeModal();
        startRoom(nextRoom.id);
      });
    }

    document.getElementById("btn-clear-select").addEventListener("click", () => {
      SoundFX.click();
      showSelectScreen();
    });

    document.getElementById("btn-play-again").addEventListener("click", () => {
      closeModal();
      resetCurrentRoom();
    });
  }

  function resetCurrentRoom() {
    if (!currentRoom) return;
    state = GAME_REGISTRY.createInitialState(currentRoom.id);
    SoundFX.click();
    setMessage(currentRoom.introMessage);
    renderPlayScene();
  }

  // 各部屋のハンドラに渡す共通コンテキスト
  function buildActionContext() {
    return {
      state,
      sound: SoundFX,
      setMessage,
      addItem,
      removeItem,
      render: renderPlayScene,
      openModal,
      openKeypad,
      openColorLock,
      openLetterLock,
      openSymbolLock,
      triggerClear: openClearModal,
    };
  }

  // =========================================================
  // イベントリスナー登録
  // =========================================================
  elSceneContainer.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target || !currentRoom) return;
    state.clicks += 1;
    currentRoom.handleAction(target.dataset.action, buildActionContext());
  });

  btnBackSelect.addEventListener("click", () => {
    SoundFX.click();
    showSelectScreen();
  });

  btnLeft.addEventListener("click", () => turnView(-1));
  btnRight.addEventListener("click", () => turnView(1));

  btnInspect.addEventListener("click", () => {
    if (state && state.selectedItemId) {
      SoundFX.click();
      openItemInspectModal(state.selectedItemId);
    }
  });

  function toggleSound() {
    const on = SoundFX.toggle();
    syncSoundButtons();
    if (on) SoundFX.click();
  }

  btnSound.addEventListener("click", toggleSound);
  btnSoundTitle.addEventListener("click", toggleSound);

  btnHint.addEventListener("click", () => {
    SoundFX.click();
    openHintModal();
  });

  btnReset.addEventListener("click", () => {
    if (confirm("この部屋の進行状況をリセットして最初からやり直しますか？")) {
      resetCurrentRoom();
    }
  });

  btnModalClose.addEventListener("click", () => {
    SoundFX.click();
    closeModal();
  });

  elModalOverlay.addEventListener("click", (event) => {
    if (event.target === elModalOverlay) {
      SoundFX.click();
      closeModal();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (!elModalOverlay.classList.contains("hidden")) {
      if (event.key === "Escape") closeModal();
      return;
    }
    if (elPlayScreen.classList.contains("hidden")) return;

    if (event.key === "ArrowLeft") turnView(-1);
    else if (event.key === "ArrowRight") turnView(1);
  });

  // 初期表示
  syncSoundButtons();
  showSelectScreen();
})();
