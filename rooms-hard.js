/**
 * 上級（★★★）全5部屋モジュール
 * ---------------------------------------------------------
 * 1. 歯車の時計塔からの脱出（振り子番号推理 → 歯車修復 → 時刻加算）
 * 2. 錬金術師のアトリエからの脱出（試薬調合 → 鍵付き引き出し → 4文字英字推理）
 * 3. 深海潜水艦からの脱出（配管たどり → ソナー起動 → 深度＆計器合算）
 * 4. 鏡の美術館からの脱出（アイテム合成UVライト → ブラックライト照射 → 鏡写し反転）
 * 5. 大富豪の黄金金庫室からの脱出（レーザー解除 → 数式モニター → 最終鋼鉄扉）
 */
(() => {
  const wrapSvg = (aria, inner) =>
    `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}">${inner}</svg>`;

  // =========================================================
  // 上級 01：歯車の時計塔からの脱出（clocktower）
  // =========================================================
  function renderClocktowerScene(viewId, state) {
    const base = `
      <defs>
        <radialGradient id="towerWall" cx="50%" cy="25%" r="78%">
          <stop offset="0%" stop-color="#30384a" />
          <stop offset="65%" stop-color="#1b212e" />
          <stop offset="100%" stop-color="#10131c" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="url(#towerWall)" />
      <!-- 背景の装飾歯車シルエット -->
      <circle cx="140" cy="110" r="85" fill="none" stroke="#c99b44" stroke-width="14" stroke-dasharray="18 12" opacity="0.12" />
      <circle cx="830" cy="130" r="95" fill="none" stroke="#c99b44" stroke-width="16" stroke-dasharray="20 14" opacity="0.1" />
      <rect x="0" y="335" width="960" height="85" fill="#232936" />
      <line x1="0" y1="335" x2="960" y2="335" stroke="#8a6c35" stroke-width="4" />
      <rect x="0" y="420" width="960" height="120" fill="#181c26" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <!-- 鉄の重扉 -->
        <rect x="170" y="80" width="245" height="340" rx="10" fill="#2e3542" stroke="#8f723b" stroke-width="5" />
        <g class="hotspot" data-action="tower-door">
          ${
            unlocked
              ? `
                <rect x="188" y="98" width="209" height="320" rx="6" fill="#e8f1ff" />
                <text x="292" y="266" text-anchor="middle" fill="#1c3052" font-size="25" font-weight="bold">OPEN!</text>
              `
              : `
                <rect x="188" y="98" width="209" height="320" rx="6" fill="#3c4454" stroke="#181c24" stroke-width="3" />
                <circle cx="292" cy="212" r="48" fill="none" stroke="#c79e4a" stroke-width="6" stroke-dasharray="12 8" />
                <rect x="352" y="266" width="24" height="54" rx="4" fill="#c79e4a" stroke="#543f14" stroke-width="2" />
                <circle cx="364" cy="296" r="5" fill="#1c150a" />
              `
          }
        </g>

        <!-- 管理人のメモプレート -->
        <g class="hotspot" data-action="tower-memo">
          <rect x="495" y="114" width="320" height="196" rx="8" fill="#252b38" stroke="#c79e4a" stroke-width="4" />
          <text x="655" y="150" text-anchor="middle" fill="#ffd97d" font-size="17" font-weight="bold">⚙ 時計塔・管理人メモ</text>
          <text x="655" y="186" text-anchor="middle" fill="#e6edf7" font-size="14">西の真鍮金庫の4桁番号は…</text>
          <text x="655" y="218" text-anchor="middle" fill="#9ed8ff" font-size="15" font-weight="bold">動き出した大時計の時刻(HHMM)</text>
          <text x="655" y="250" text-anchor="middle" fill="#ff9e8a" font-size="17" font-weight="bold">＋ 1時間15分（+0115）</text>
          <text x="655" y="284" text-anchor="middle" fill="#a8b4c7" font-size="12">※東の歯車が欠けているため要修復</text>
        </g>
      `;
    } else if (viewId === "east") {
      const boxOpened = state.flags.boxOpened;
      const gearAvailable = boxOpened && !state.flags.gearTaken;
      const gearFixed = state.flags.gearFixed;
      body = `
        <!-- 巨大歯車機構 -->
        <g class="hotspot" data-action="tower-gears">
          <rect x="110" y="92" width="370" height="270" rx="10" fill="#181d29" stroke="#7d6435" stroke-width="4" />
          <circle cx="220" cy="210" r="64" fill="#8f6d2f" stroke="#e6be6a" stroke-width="10" stroke-dasharray="16 10" />
          <circle cx="220" cy="210" r="22" fill="#1c212e" />
          <circle cx="378" cy="260" r="46" fill="#705424" stroke="#d4ab55" stroke-width="8" stroke-dasharray="14 8" />
          <circle cx="378" cy="260" r="14" fill="#1c212e" />
          <!-- 欠けた中央歯車スロット -->
          ${
            gearFixed
              ? `
                <circle cx="332" cy="166" r="40" fill="#e0b24c" stroke="#fff0b8" stroke-width="8" stroke-dasharray="12 8" />
                <circle cx="332" cy="166" r="12" fill="#2a2214" />
                <text x="295" y="344" text-anchor="middle" fill="#8df5b0" font-size="15" font-weight="bold">✓ 歯車噛み合い正常・大時計稼働中！</text>
              `
              : `
                <circle cx="332" cy="166" r="38" fill="#10141c" stroke="#ff8278" stroke-width="3" stroke-dasharray="6 6" />
                <text x="332" y="171" text-anchor="middle" fill="#ff9c94" font-size="12" font-weight="bold">歯車欠損</text>
                <text x="295" y="344" text-anchor="middle" fill="#ffb8b2" font-size="14">歯車が1つ足りず停止している</text>
              `
          }
        </g>

        <!-- 右側の工具棚＆4色ロック小箱 -->
        <rect x="545" y="294" width="300" height="22" rx="4" fill="#594127" stroke="#24190d" stroke-width="3" />
        <rect x="565" y="316" width="260" height="114" fill="#3a2a19" stroke="#24190d" stroke-width="3" />
        ${
          boxOpened
            ? `
              <rect x="595" y="180" width="200" height="114" rx="6" fill="#2c3545" stroke="#8596b3" stroke-width="3" />
              <rect x="612" y="196" width="166" height="82" rx="4" fill="#141922" />
              ${
                gearAvailable
                  ? `
                    <g class="hotspot" data-action="tower-take-gear">
                      <circle cx="695" cy="238" r="26" fill="#e6b84c" stroke="#fff0b8" stroke-width="7" stroke-dasharray="10 6" />
                      <circle cx="695" cy="238" r="8" fill="#1a1f29" />
                    </g>
                  `
                  : `<text x="695" y="242" text-anchor="middle" fill="#778499" font-size="13">箱は空だ</text>`
              }
            `
            : `
              <g class="hotspot" data-action="tower-box">
                <rect x="595" y="180" width="200" height="114" rx="6" fill="#374254" stroke="#b5944f" stroke-width="4" />
                <rect x="622" y="206" width="146" height="40" rx="6" fill="#181e29" />
                <circle cx="646" cy="226" r="9" fill="#d94b43" />
                <circle cx="678" cy="226" r="9" fill="#3b82d6" />
                <circle cx="711" cy="226" r="9" fill="#e8c23a" />
                <circle cx="744" cy="226" r="9" fill="#47a863" />
                <text x="695" y="274" text-anchor="middle" fill="#f0e2c4" font-size="13" font-weight="bold">部品箱（4色ロック）</text>
              </g>
            `
        }
      `;
    } else if (viewId === "south") {
      body = `
        <!-- 4連の彩色振り子（配置はバラバラだが重りの番号①〜④順に読むと 赤→黄→青→緑） -->
        <rect x="145" y="54" width="670" height="24" rx="4" fill="#5e4726" stroke="#261c0d" stroke-width="3" />
        <g class="hotspot" data-action="tower-pendulums">
          <!-- 左1：③ 青 -->
          <line x1="245" y1="78" x2="245" y2="275" stroke="#c7a04a" stroke-width="5" />
          <circle cx="245" cy="295" r="36" fill="#3b82d6" stroke="#d4e8ff" stroke-width="4" />
          <text x="245" y="303" text-anchor="middle" fill="#fff" font-size="24" font-weight="bold">③</text>

          <!-- 左2：① 赤 -->
          <line x1="402" y1="78" x2="402" y2="225" stroke="#c7a04a" stroke-width="5" />
          <circle cx="402" cy="245" r="36" fill="#d94b43" stroke="#ffd4d1" stroke-width="4" />
          <text x="402" y="253" text-anchor="middle" fill="#fff" font-size="24" font-weight="bold">①</text>

          <!-- 左3：④ 緑 -->
          <line x1="558" y1="78" x2="558" y2="305" stroke="#c7a04a" stroke-width="5" />
          <circle cx="558" cy="325" r="36" fill="#47a863" stroke="#d1ffde" stroke-width="4" />
          <text x="558" y="333" text-anchor="middle" fill="#fff" font-size="24" font-weight="bold">④</text>

          <!-- 左4：② 黄 -->
          <line x1="715" y1="78" x2="715" y2="250" stroke="#c7a04a" stroke-width="5" />
          <circle cx="715" cy="270" r="36" fill="#e8c23a" stroke="#fff7cc" stroke-width="4" />
          <text x="715" y="278" text-anchor="middle" fill="#2b2109" font-size="24" font-weight="bold">②</text>
        </g>

        <rect x="255" y="390" width="450" height="44" rx="6" fill="#181e2b" stroke="#8a703a" stroke-width="2" />
        <text x="480" y="418" text-anchor="middle" fill="#e8dbb8" font-size="14">番号順（①→②→③→④）に振り子の色を確認せよ</text>
      `;
    } else if (viewId === "west") {
      const gearFixed = state.flags.gearFixed;
      const safeOpened = state.flags.safeOpened;
      const keyAvailable = safeOpened && !state.flags.keyTaken;
      body = `
        <!-- 大時計の文字盤（歯車修復前は00:00、修復後は04:30） -->
        <g class="hotspot" data-action="tower-clock">
          <circle cx="285" cy="215" r="118" fill="#3a2f1e" stroke="#d4a74a" stroke-width="7" />
          <circle cx="285" cy="215" r="102" fill="${gearFixed ? "#f7eed8" : "#2b303a"}" />
          <text x="285" y="138" text-anchor="middle" fill="${gearFixed ? "#241b11" : "#6c7687"}" font-size="18" font-weight="bold">12</text>
          <text x="366" y="222" text-anchor="middle" fill="${gearFixed ? "#241b11" : "#6c7687"}" font-size="18" font-weight="bold">3</text>
          <text x="285" y="304" text-anchor="middle" fill="${gearFixed ? "#241b11" : "#6c7687"}" font-size="18" font-weight="bold">6</text>
          <text x="204" y="222" text-anchor="middle" fill="${gearFixed ? "#241b11" : "#6c7687"}" font-size="18" font-weight="bold">9</text>
          ${
            gearFixed
              ? `
                <!-- 04:30 の針 -->
                <line x1="285" y1="215" x2="328" y2="250" stroke="#b8342a" stroke-width="7" stroke-linecap="round" />
                <line x1="285" y1="215" x2="285" y2="288" stroke="#1f1a14" stroke-width="5" stroke-linecap="round" />
                <circle cx="285" cy="215" r="7" fill="#1f1a14" />
                <rect x="225" y="346" width="120" height="32" rx="6" fill="#17241c" stroke="#75e09b" stroke-width="2" />
                <text x="285" y="368" text-anchor="middle" fill="#82f7aa" font-size="18" font-family="monospace" font-weight="bold">04:30</text>
              `
              : `
                <rect x="225" y="346" width="120" height="32" rx="6" fill="#1c1618" stroke="#c95b53" stroke-width="2" />
                <text x="285" y="368" text-anchor="middle" fill="#ff8e85" font-size="16" font-family="monospace">STOPPED</text>
              `
          }
        </g>

        <!-- 真鍮金庫 -->
        <rect x="530" y="186" width="250" height="218" rx="10" fill="#5e4924" stroke="#241b0c" stroke-width="5" />
        ${
          safeOpened
            ? `
              <rect x="552" y="208" width="206" height="174" rx="5" fill="#1d1810" />
              ${
                keyAvailable
                  ? `
                    <g class="hotspot" data-action="tower-take-key">
                      <circle cx="622" cy="296" r="18" fill="none" stroke="#ffd86b" stroke-width="7" />
                      <rect x="638" y="292" width="66" height="8" rx="3" fill="#ffd86b" />
                      <rect x="676" y="300" width="8" height="14" fill="#ffd86b" />
                      <rect x="692" y="300" width="8" height="10" fill="#ffd86b" />
                    </g>
                  `
                  : `<text x="655" y="300" text-anchor="middle" fill="#80735b" font-size="14">金庫は空だ</text>`
              }
            `
            : `
              <g class="hotspot" data-action="tower-safe">
                <rect x="552" y="208" width="206" height="174" rx="5" fill="#7a6030" stroke="#362912" stroke-width="3" />
                <rect x="582" y="232" width="146" height="36" rx="4" fill="#162119" stroke="#e3c06b" stroke-width="2" />
                <text x="655" y="256" text-anchor="middle" fill="#7df7a6" font-size="16" font-family="monospace">----</text>
                <text x="655" y="324" text-anchor="middle" fill="#fff1cc" font-size="15" font-weight="bold">真鍮金庫（4桁）</text>
              </g>
            `
        }
      `;
    }
    return wrapSvg(`clocktower-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "clocktower",
    difficultyId: "hard",
    number: "上級 01",
    title: "歯車の時計塔からの脱出",
    estimatedTime: "目安 5〜8分",
    summary: "止まった時計塔の最上階。振り子の番号から部品箱を開け、歯車を修復して時刻を計算しよう。",
    introMessage: "巨大な歯車が静止した時計塔の最上階に閉じ込められた。まずは時計を動かす手がかりを探そう。",
    clearMessage: "鐘の音とともに重い鉄扉が開き、夜明けの街が一望できた！<br />無事に「歯車の時計塔」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（鉄扉とメモ）" },
      { id: "east", label: "東の壁（歯車機構と部品箱）" },
      { id: "south", label: "南の壁（4連の振り子）" },
      { id: "west", label: "西の壁（大時計と金庫）" },
    ],
    items: {
      brassGear: {
        id: "brassGear",
        name: "真鍮の歯車",
        icon: "⚙️",
        inspectHtml: `<h2>⚙️ 真鍮の歯車</h2><p>精巧に刻まれた真鍮の歯車。東の歯車機構の欠けた場所にはまりそうだ。</p>`,
      },
      towerKey: {
        id: "towerKey",
        name: "時計塔の鍵",
        icon: "🗝️",
        inspectHtml: `<h2>🗝️ 時計塔の鍵</h2><p>歯車の紋章が入った重厚な鍵。北の壁の鉄扉を開けられそうだ。</p>`,
      },
    },
    createInitialFlags() {
      return { boxOpened: false, gearTaken: false, gearFixed: false, safeOpened: false, keyTaken: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!f.boxOpened) return [{ title: "部品箱の4色ロック", body: "南の4連振り子を番号順（①→②→③→④）に読むと「赤 → 黄 → 青 → 緑」です。東の部品箱へ入力しましょう。" }];
      if (!f.gearTaken) return [{ title: "歯車を取ろう", body: "開いた部品箱の中から「真鍮の歯車」を拾いましょう。" }];
      if (!f.gearFixed) return [{ title: "時計塔を動かそう", body: "「真鍮の歯車」を選択して、東の欠けた歯車機構をクリックしましょう。" }];
      if (!f.safeOpened) return [{ title: "金庫の4桁を計算しよう", body: "西の大時計は「04:30」を指しています。北のメモ通り +1時間15分（+0115）すると「0545」になります。" }];
      if (!f.keyTaken) return [{ title: "鍵を手に入れよう", body: "開いた真鍮金庫から「時計塔の鍵」を拾いましょう。" }];
      return [{ title: "鉄扉から脱出しよう", body: "「時計塔の鍵」を選択して、北の鉄扉をクリックしましょう。" }];
    },
    renderScene: renderClocktowerScene,
    renderThumbnail() {
      const s = GAME_REGISTRY.createInitialState("clocktower");
      s.flags.gearFixed = true;
      return renderClocktowerScene("west", s);
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "tower-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "towerKey") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("towerKey");
            ctx.sound.clear();
            ctx.setMessage("ゴゴゴ…重い鉄扉の鍵が開き、外の風が一気に吹き込んだ！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("分厚い鉄の扉だ。時計塔の鍵がないと開かない。");
          }
          break;
        case "tower-memo":
          ctx.sound.click();
          ctx.setMessage("管理人メモ：「西の金庫4桁＝動き出した大時計の時刻(HHMM) に +1時間15分（+0115）足した値」");
          break;
        case "tower-pendulums":
          ctx.sound.click();
          ctx.setMessage("4つの振り子が並んでいる。番号順に読むと ①赤 → ②黄 → ③青 → ④緑 だ。");
          break;
        case "tower-box":
          ctx.sound.click();
          ctx.openColorLock({
            title: "🎨 部品箱（4色ロック）",
            description: "南の振り子を番号順（①→②→③→④）に並べた4色をセットしよう。",
            code: ["red", "yellow", "blue", "green"],
            onSuccess() {
              state.flags.boxOpened = true;
              ctx.setMessage("カチャッ！部品箱が開き、中から真鍮の歯車が姿を見せた！");
              ctx.render();
            },
          });
          break;
        case "tower-take-gear":
          state.flags.gearTaken = true;
          ctx.addItem("brassGear");
          ctx.setMessage("部品箱から「真鍮の歯車」を手に入れた！");
          ctx.render();
          break;
        case "tower-gears":
          if (state.flags.gearFixed) {
            ctx.sound.click();
            ctx.setMessage("歯車が規則正しく回転している。西の大時計が動き出しているはずだ！");
          } else if (state.selectedItemId === "brassGear") {
            state.flags.gearFixed = true;
            ctx.removeItem("brassGear");
            ctx.sound.unlock();
            ctx.setMessage("ガチャン！歯車が噛み合い、時計塔全体が動き出した！西の大時計を確認しよう！");
            ctx.render();
          } else {
            ctx.sound.click();
            ctx.setMessage("中央の歯車が1つ欠けて止まっている。合う歯車を見つけてはめ込もう。");
          }
          break;
        case "tower-clock":
          ctx.sound.click();
          ctx.setMessage(
            state.flags.gearFixed
              ? "大時計が動き出し、はっきりと「04:30」を指している！"
              : "大時計は止まったままだ。東の歯車機構を直せば動き出しそうだ。"
          );
          break;
        case "tower-safe":
          ctx.sound.click();
          ctx.openKeypad({
            title: "🔐 真鍮金庫（4桁）",
            description: "動き出した大時計の時刻に +1時間15分 を足した4桁を入力しよう。",
            code: "0545",
            onSuccess() {
              state.flags.safeOpened = true;
              ctx.setMessage("ガチャン！真鍮金庫のロックが解除された！");
              ctx.render();
            },
          });
          break;
        case "tower-take-key":
          state.flags.keyTaken = true;
          ctx.addItem("towerKey");
          ctx.setMessage("真鍮金庫から「時計塔の鍵」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });

  // =========================================================
  // 上級 02：錬金術師のアトリエからの脱出（alchemy）
  // =========================================================
  function renderAlchemyScene(viewId, state) {
    const base = `
      <defs>
        <radialGradient id="alchWall" cx="50%" cy="22%" r="78%">
          <stop offset="0%" stop-color="#38254a" />
          <stop offset="65%" stop-color="#20152b" />
          <stop offset="100%" stop-color="#120c18" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="url(#alchWall)" />
      <rect x="0" y="330" width="960" height="90" fill="#22192b" />
      <line x1="0" y1="330" x2="960" y2="330" stroke="#7d5ca3" stroke-width="4" />
      <rect x="0" y="420" width="960" height="120" fill="#17101f" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <!-- 封印された石扉 -->
        <rect x="175" y="76" width="245" height="344" rx="12" fill="#3a3345" stroke="#b5944f" stroke-width="5" />
        <g class="hotspot" data-action="alch-door">
          ${
            unlocked
              ? `
                <rect x="194" y="96" width="207" height="322" rx="8" fill="#fff5cc" />
                <text x="297" y="264" text-anchor="middle" fill="#6b4e10" font-size="25" font-weight="bold">OPEN!</text>
              `
              : `
                <rect x="194" y="96" width="207" height="322" rx="8" fill="#4b4259" stroke="#221b2b" stroke-width="3" />
                <circle cx="297" cy="210" r="56" fill="none" stroke="#d9b259" stroke-width="4" />
                <polygon points="297,160 340,236 254,236" fill="none" stroke="#d9b259" stroke-width="3" />
                <circle cx="297" cy="296" r="10" fill="#d9b259" />
              `
          }
        </g>

        <!-- 錬金術の石板（2文字目の「O」のヒント） -->
        <g class="hotspot" data-action="alch-tablet">
          <rect x="505" y="106" width="305" height="206" rx="8" fill="#2c2438" stroke="#c9a453" stroke-width="4" />
          <text x="657" y="142" text-anchor="middle" fill="#ffe28a" font-size="16" font-weight="bold">✦ 太陽の石板 ✦</text>
          <circle cx="657" cy="204" r="36" fill="none" stroke="#ffd86b" stroke-width="8" />
          <text x="657" y="214" text-anchor="middle" fill="#ffd86b" font-size="28" font-weight="bold">O</text>
          <text x="657" y="274" text-anchor="middle" fill="#d7c9e8" font-size="13">完全なる円環「O」は永遠の象徴</text>
        </g>
      `;
    } else if (viewId === "east") {
      const hasBlue = !state.flags.blueTaken;
      const hasYellow = !state.flags.yellowTaken;
      const bluePoured = state.flags.bluePoured;
      const yellowPoured = state.flags.yellowPoured;
      const mixed = bluePoured && yellowPoured;
      const copperAvailable = mixed && !state.flags.copperTaken;
      const liquidColor = mixed ? "#47b868" : bluePoured ? "#3b82d6" : yellowPoured ? "#e8c23a" : "#262030";

      body = `
        <!-- 試薬棚（4本のフラスコ＝4番目の文字 D の手がかりにもなる！） -->
        <rect x="120" y="190" width="360" height="16" rx="3" fill="#63452a" stroke="#291a0d" stroke-width="3" />
        <g class="hotspot" data-action="alch-flasks">
          <!-- 装飾フラスコ 4本カウント対象 -->
          <polygon points="150,190 170,132 184,132 204,190" fill="#a8495c" stroke="#f0c7d0" stroke-width="2" />
          <polygon points="228,190 248,132 262,132 282,190" fill="#6d4ba8" stroke="#d9c7f0" stroke-width="2" />
          <polygon points="306,190 326,132 340,132 360,190" fill="#3a8585" stroke="#c2f0f0" stroke-width="2" />
          <polygon points="384,190 404,132 418,132 438,190" fill="#a86f38" stroke="#f5dec2" stroke-width="2" />
          <text x="294" y="112" text-anchor="middle" fill="#d6c5e8" font-size="13">棚のフラスコ（合計4本）</text>
        </g>

        <!-- 下段の取れる2色の試薬 -->
        <rect x="120" y="320" width="360" height="18" rx="3" fill="#63452a" stroke="#291a0d" stroke-width="3" />
        ${
          hasBlue
            ? `
              <g class="hotspot" data-action="alch-take-blue">
                <rect x="195" y="254" width="44" height="66" rx="10" fill="#3b82d6" stroke="#c7e2ff" stroke-width="3" />
                <text x="217" y="294" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">青</text>
              </g>
            `
            : ""
        }
        ${
          hasYellow
            ? `
              <g class="hotspot" data-action="alch-take-yellow">
                <rect x="335" y="254" width="44" height="66" rx="10" fill="#e8c23a" stroke="#fff5bd" stroke-width="3" />
                <text x="357" y="294" text-anchor="middle" fill="#2b2109" font-size="13" font-weight="bold">黄</text>
              </g>
            `
            : ""
        }

        <!-- 右側：調合大釜 -->
        <g class="hotspot" data-action="alch-cauldron">
          <ellipse cx="695" cy="316" rx="102" ry="72" fill="#2e3138" stroke="#6f7887" stroke-width="4" />
          <ellipse cx="695" cy="264" rx="84" ry="24" fill="${liquidColor}" stroke="#9ea7b8" stroke-width="3" />
          <text x="695" y="416" text-anchor="middle" fill="${mixed ? "#8ef5ad" : "#cfc4db"}" font-size="14" font-weight="bold">
            ${mixed ? "緑（Green）の聖水が完成！" : "調合釜（青と黄を注ごう）"}
          </text>
        </g>
        ${
          copperAvailable
            ? `
              <g class="hotspot" data-action="alch-take-copper">
                <circle cx="668" cy="264" r="11" fill="none" stroke="#e08955" stroke-width="5" />
                <rect x="678" y="261" width="38" height="6" rx="2" fill="#e08955" />
                <rect x="702" y="267" width="5" height="9" fill="#e08955" />
              </g>
            `
            : ""
        }
      `;
    } else if (viewId === "south") {
      const drawerOpened = state.flags.drawerOpened;
      body = `
        <!-- 魔導書デスク -->
        <rect x="210" y="274" width="540" height="24" rx="4" fill="#5e3e27" stroke="#26170d" stroke-width="3" />
        <rect x="235" y="298" width="490" height="142" fill="#422a1b" stroke="#21140c" stroke-width="3" />

        <!-- 開かれた魔導書（装飾） -->
        <g class="hotspot" data-action="alch-book">
          <rect x="370" y="218" width="220" height="56" rx="4" fill="#efe2c4" stroke="#7d5932" stroke-width="3" />
          <line x1="480" y1="218" x2="480" y2="274" stroke="#7d5932" stroke-width="3" />
          <text x="480" y="250" text-anchor="middle" fill="#4a3119" font-size="13" font-weight="bold">「青と黄が交わるとき緑が生まれる」</text>
        </g>

        <!-- 銅の鍵で開く引き出し -->
        <g class="hotspot" data-action="alch-drawer">
          <rect x="360" y="324" width="240" height="82" rx="4" fill="${drawerOpened ? "#211610" : "#573924"}" stroke="#b5944f" stroke-width="3" />
          ${
            drawerOpened
              ? `<text x="480" y="370" text-anchor="middle" fill="#a8937e" font-size="14">羊皮紙を取り出した</text>`
              : `
                <circle cx="480" cy="364" r="9" fill="#d98752" stroke="#592e14" stroke-width="2" />
                <text x="480" y="396" text-anchor="middle" fill="#f0d9b8" font-size="12">銅の鍵穴がある引き出し</text>
              `
          }
        </g>
      `;
    } else if (viewId === "west") {
      const chestOpened = state.flags.chestOpened;
      const keyAvailable = chestOpened && !state.flags.keyTaken;
      body = `
        <!-- 黄金の天秤（L が重くて下がっている → 3文字目は L） -->
        <g class="hotspot" data-action="alch-scale">
          <rect x="220" y="388" width="130" height="18" rx="4" fill="#c9a049" stroke="#5c4514" stroke-width="2" />
          <rect x="278" y="168" width="14" height="220" fill="#d4ad55" stroke="#5c4514" stroke-width="2" />
          <!-- 傾いた腕（左 L が低い＝重い） -->
          <line x1="170" y1="216" x2="400" y2="162" stroke="#e6be63" stroke-width="8" stroke-linecap="round" />
          <!-- 左皿 L -->
          <line x1="180" y1="214" x2="180" y2="296" stroke="#c7a04a" stroke-width="3" />
          <ellipse cx="180" cy="300" rx="46" ry="12" fill="#d9ad4e" stroke="#5c4514" stroke-width="2" />
          <rect x="160" y="264" width="40" height="34" rx="4" fill="#465266" stroke="#b8c9e0" stroke-width="2" />
          <text x="180" y="288" text-anchor="middle" fill="#fff" font-size="22" font-weight="bold">L</text>
          <!-- 右皿 R -->
          <line x1="390" y1="164" x2="390" y2="236" stroke="#c7a04a" stroke-width="3" />
          <ellipse cx="390" cy="240" rx="46" ry="12" fill="#d9ad4e" stroke="#5c4514" stroke-width="2" />
          <rect x="372" y="210" width="36" height="28" rx="4" fill="#465266" stroke="#b8c9e0" stroke-width="2" />
          <text x="390" y="230" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold">R</text>
        </g>

        <!-- 錬金箱（4文字英字ダイヤル：GOLD） -->
        <rect x="525" y="212" width="270" height="190" rx="10" fill="#4a3159" stroke="#d9b259" stroke-width="4" />
        ${
          chestOpened
            ? `
              <rect x="548" y="236" width="224" height="142" rx="6" fill="#1a1121" />
              ${
                keyAvailable
                  ? `
                    <g class="hotspot" data-action="alch-take-key">
                      <circle cx="628" cy="306" r="18" fill="none" stroke="#ffe066" stroke-width="7" />
                      <rect x="644" y="302" width="66" height="8" rx="3" fill="#ffe066" />
                      <rect x="682" y="310" width="8" height="14" fill="#ffe066" />
                      <rect x="698" y="310" width="8" height="10" fill="#ffe066" />
                    </g>
                  `
                  : `<text x="660" y="312" text-anchor="middle" fill="#857396" font-size="14">錬金箱は空だ</text>`
              }
            `
            : `
              <g class="hotspot" data-action="alch-chest">
                <rect x="556" y="250" width="208" height="52" rx="6" fill="#1d1426" stroke="#e6c063" stroke-width="2" />
                <text x="660" y="284" text-anchor="middle" fill="#ffe28a" font-size="24" font-family="monospace" letter-spacing="10">AAAA</text>
                <text x="660" y="352" text-anchor="middle" fill="#f0e4ff" font-size="15" font-weight="bold">賢者の錬金箱（英字4文字）</text>
              </g>
            `
        }
      `;
    }
    return wrapSvg(`alchemy-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "alchemy",
    difficultyId: "hard",
    number: "上級 02",
    title: "錬金術師のアトリエからの脱出",
    estimatedTime: "目安 5〜8分",
    summary: "妖しく光る錬金術工房。2色の試薬を調合して銅の鍵を生み出し、羊皮紙の暗号から4文字を解き明かせ。",
    introMessage: "不思議な香りのする錬金術師のアトリエに閉じ込められた。試薬棚や魔導書を調べてみよう。",
    clearMessage: "魔法陣が金色に輝き、封印の石扉が重々しく開いた！<br />無事に「錬金術師のアトリエ」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（封印扉と石板）" },
      { id: "east", label: "東の壁（試薬棚と調合釜）" },
      { id: "south", label: "南の壁（魔導書デスク）" },
      { id: "west", label: "西の壁（天秤と錬金箱）" },
    ],
    items: {
      blueVial: { id: "blueVial", name: "青い試薬", icon: "🧪", inspectHtml: `<h2>🧪 青い試薬</h2><p>澄んだ青色の液体。東の調合釜に注いでみよう。</p>` },
      yellowVial: { id: "yellowVial", name: "黄色い試薬", icon: "⚗️", inspectHtml: `<h2>⚗️ 黄色い試薬</h2><p>輝く黄色の液体。青い試薬と混ぜると別の色に変わりそうだ。</p>` },
      copperKey: { id: "copperKey", name: "小さな銅の鍵", icon: "🔑", inspectHtml: `<h2>🔑 小さな銅の鍵</h2><p>緑の聖水から浮かび上がった銅の鍵。南の机の引き出しに合いそうだ。</p>` },
      parchment: {
        id: "parchment",
        name: "暗号の羊皮紙",
        icon: "📜",
        inspectHtml: `
          <h2>📜 暗号の羊皮紙</h2>
          <p>西の「賢者の錬金箱」を開く4文字の英単語のヒントが記されている。</p>
          <div class="memo-paper">
            <strong>【4文字の導き方】</strong>
            <ul>
              <li><strong>1文字目：</strong>青と黄を混ぜた色の頭文字（英語）</li>
              <li><strong>2文字目：</strong>北の太陽の石板に刻まれた文字</li>
              <li><strong>3文字目：</strong>西の天秤で「重い（下がった）」皿の文字</li>
              <li><strong>4文字目：</strong>東の棚のフラスコ本数番目の英字（A=1, B=2…）</li>
            </ul>
          </div>
        `,
      },
      philosopherKey: { id: "philosopherKey", name: "賢者の鍵", icon: "🗝️", inspectHtml: `<h2>🗝️ 賢者の鍵</h2><p>純金で鍛えられた鍵。北の封印扉を開けられる！</p>` },
    },
    createInitialFlags() {
      return { blueTaken: false, yellowTaken: false, bluePoured: false, yellowPoured: false, copperTaken: false, drawerOpened: false, chestOpened: false, keyTaken: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!(f.bluePoured && f.yellowPoured)) return [{ title: "2色の試薬を調合しよう", body: "東の棚から「青い試薬」と「黄色い試薬」を拾い、両方とも右の調合釜に注ぎましょう。" }];
      if (!f.copperTaken) return [{ title: "浮かび上がった鍵を取ろう", body: "緑色に変わった調合釜の中から「小さな銅の鍵」を拾いましょう。" }];
      if (!f.drawerOpened) return [{ title: "南の引き出しを開けよう", body: "「小さな銅の鍵」を選択して、南の魔導書デスクの引き出しを開け、羊皮紙を読みましょう。" }];
      if (!f.chestOpened) return [{ title: "4文字の英単語", body: "1:Greenの「G」、2:石板の「O」、3:天秤の重い皿「L」、4:フラスコ4本目(A,B,C,D)の「D」＝「GOLD」です。" }];
      if (!f.keyTaken) return [{ title: "鍵を手に入れよう", body: "開いた錬金箱から「賢者の鍵」を拾いましょう。" }];
      return [{ title: "封印扉を開けよう", body: "「賢者の鍵」を選択して、北の封印扉をクリックしましょう。" }];
    },
    renderScene: renderAlchemyScene,
    renderThumbnail() {
      const s = GAME_REGISTRY.createInitialState("alchemy");
      s.flags.bluePoured = true;
      s.flags.yellowPoured = true;
      return renderAlchemyScene("east", s);
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "alch-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "philosopherKey") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("philosopherKey");
            ctx.sound.clear();
            ctx.setMessage("賢者の鍵が黄金に輝き、封印の石扉が開いた！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("魔法陣で封印された石扉だ。特別な鍵が必要らしい。");
          }
          break;
        case "alch-tablet":
          ctx.sound.click();
          ctx.setMessage("太陽の石板だ。中央に大きく「O」の文字が刻まれている。");
          break;
        case "alch-flasks":
          ctx.sound.click();
          ctx.setMessage("上段の棚にはガラスのフラスコがちょうど「4本」並んでいる。");
          break;
        case "alch-take-blue":
          state.flags.blueTaken = true;
          ctx.addItem("blueVial");
          ctx.setMessage("棚から「青い試薬」を手に入れた！");
          ctx.render();
          break;
        case "alch-take-yellow":
          state.flags.yellowTaken = true;
          ctx.addItem("yellowVial");
          ctx.setMessage("棚から「黄色い試薬」を手に入れた！");
          ctx.render();
          break;
        case "alch-cauldron":
          if (state.selectedItemId === "blueVial") {
            state.flags.bluePoured = true;
            ctx.removeItem("blueVial");
            ctx.sound.unlock();
            ctx.setMessage(state.flags.yellowPoured ? "青と黄が混ざり「緑（Green）」の聖水が完成！底から小さな銅の鍵が浮かび上がった！" : "調合釜に青い試薬を注いだ。もう一色混ぜてみよう。");
            ctx.render();
          } else if (state.selectedItemId === "yellowVial") {
            state.flags.yellowPoured = true;
            ctx.removeItem("yellowVial");
            ctx.sound.unlock();
            ctx.setMessage(state.flags.bluePoured ? "青と黄が混ざり「緑（Green）」の聖水が完成！底から小さな銅の鍵が浮かび上がった！" : "調合釜に黄色い試薬を注いだ。もう一色混ぜてみよう。");
            ctx.render();
          } else {
            ctx.sound.click();
            ctx.setMessage(state.flags.bluePoured && state.flags.yellowPoured ? "緑（Green）の聖水が静かに光っている。" : "空の調合釜だ。2つの試薬を注いで混ぜられそうだ。");
          }
          break;
        case "alch-take-copper":
          state.flags.copperTaken = true;
          ctx.addItem("copperKey");
          ctx.setMessage("聖水の中から「小さな銅の鍵」を拾い上げた！");
          ctx.render();
          break;
        case "alch-book":
          ctx.sound.click();
          ctx.setMessage("魔導書には「青と黄が交わるとき緑が生まれる」と記されている。");
          break;
        case "alch-drawer":
          if (state.flags.drawerOpened) {
            ctx.sound.click();
            ctx.setMessage("引き出しの中はもう空だ。");
          } else if (state.selectedItemId === "copperKey") {
            state.flags.drawerOpened = true;
            ctx.removeItem("copperKey");
            ctx.addItem("parchment");
            ctx.setMessage("銅の鍵で引き出しを開け、「暗号の羊皮紙」を手に入れた！（「調べる」で読めます）");
            ctx.render();
          } else {
            ctx.sound.error();
            ctx.setMessage("銅色の小さな鍵穴がある引き出しだ。鍵を探そう。");
          }
          break;
        case "alch-scale":
          ctx.sound.click();
          ctx.setMessage("黄金の天秤だ。左の「L」の皿の方が重くて下がっている。");
          break;
        case "alch-chest":
          ctx.sound.click();
          ctx.openLetterLock({
            title: "🔤 賢者の錬金箱（英字4文字）",
            description: "暗号の羊皮紙の4つのヒントから、英単語4文字を揃えよう。",
            code: "GOLD",
            alphabet: "ABDEFGHKLMNOPRST",
            onSuccess() {
              state.flags.chestOpened = true;
              ctx.setMessage("カチャリ！黄金の光とともに賢者の錬金箱が開いた！");
              ctx.render();
            },
          });
          break;
        case "alch-take-key":
          state.flags.keyTaken = true;
          ctx.addItem("philosopherKey");
          ctx.setMessage("錬金箱から「賢者の鍵」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });

  // =========================================================
  // 上級 03：深海潜水艦からの脱出（submarine）
  // =========================================================
  function renderSubmarineScene(viewId, state) {
    const sonarOn = state.flags.sonarOn;
    const base = `
      <defs>
        <linearGradient id="subWall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#192938" />
          <stop offset="100%" stop-color="#0f1821" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="url(#subWall)" />
      <!-- リベット装飾 -->
      <line x1="0" y1="68" x2="960" y2="68" stroke="#314a63" stroke-width="4" />
      <line x1="0" y1="334" x2="960" y2="334" stroke="#314a63" stroke-width="4" />
      <rect x="0" y="420" width="960" height="120" fill="#131c24" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <!-- 耐圧脱出ハッチ -->
        <g class="hotspot" data-action="sub-hatch">
          <circle cx="305" cy="250" r="142" fill="#2c3e50" stroke="#7c96b0" stroke-width="8" />
          ${
            unlocked
              ? `
                <circle cx="305" cy="250" r="118" fill="#bfe8ff" />
                <text x="305" y="260" text-anchor="middle" fill="#103454" font-size="26" font-weight="bold">OPEN!</text>
              `
              : `
                <circle cx="305" cy="250" r="118" fill="#3a4f63" stroke="#18222c" stroke-width="5" />
                <circle cx="305" cy="250" r="22" fill="#1c2630" stroke="#a6bdd4" stroke-width="4" />
                <text x="305" y="314" text-anchor="middle" fill="#ffb8b2" font-size="13" font-weight="bold">ハンドル欠損</text>
              `
          }
        </g>

        <!-- 緊急脱出マニュアル -->
        <g class="hotspot" data-action="sub-manual">
          <rect x="515" y="106" width="325" height="214" rx="8" fill="#172430" stroke="#5fa8d3" stroke-width="3" />
          <text x="677" y="140" text-anchor="middle" fill="#ff9c7a" font-size="16" font-weight="bold">⚠ 緊急ハンドル保管庫マニュアル</text>
          <text x="677" y="176" text-anchor="middle" fill="#dcebf7" font-size="14">西の保管庫（4桁）の暗証コード：</text>
          <text x="677" y="210" text-anchor="middle" fill="#82f7aa" font-size="14" font-weight="bold">上2桁：ソナーの「深度(m)」の上2桁</text>
          <text x="677" y="242" text-anchor="middle" fill="#ffd97d" font-size="14" font-weight="bold">下2桁：東の「赤い異常計器」の合計</text>
          <text x="677" y="284" text-anchor="middle" fill="#9bb4c9" font-size="12">※ソナーは東の4色ブレーカーで起動</text>
        </g>
      `;
    } else if (viewId === "east") {
      body = `
        <!-- 3つの圧力計器（赤警告は A:12 と C:14 → 合計 26） -->
        <g class="hotspot" data-action="sub-gauges">
          <rect x="105" y="96" width="420" height="178" rx="8" fill="#17222d" stroke="#5c768f" stroke-width="3" />
          <text x="315" y="126" text-anchor="middle" fill="#cfe2f5" font-size="14" font-weight="bold">圧力計器モニター（赤＝異常警告）</text>

          <!-- A:12 異常(赤) -->
          <circle cx="185" cy="198" r="46" fill="#2b1719" stroke="#ff5e57" stroke-width="5" />
          <text x="185" y="190" text-anchor="middle" fill="#ff9e99" font-size="12" font-weight="bold">異常 A</text>
          <text x="185" y="218" text-anchor="middle" fill="#fff" font-size="24" font-family="monospace" font-weight="bold">12</text>

          <!-- B:09 正常(緑) -->
          <circle cx="315" cy="198" r="46" fill="#152920" stroke="#4cd480" stroke-width="4" />
          <text x="315" y="190" text-anchor="middle" fill="#94f0b5" font-size="12">正常 B</text>
          <text x="315" y="218" text-anchor="middle" fill="#fff" font-size="24" font-family="monospace" font-weight="bold">09</text>

          <!-- C:14 異常(赤) -->
          <circle cx="445" cy="198" r="46" fill="#2b1719" stroke="#ff5e57" stroke-width="5" />
          <text x="445" y="190" text-anchor="middle" fill="#ff9e99" font-size="12" font-weight="bold">異常 C</text>
          <text x="445" y="218" text-anchor="middle" fill="#fff" font-size="24" font-family="monospace" font-weight="bold">14</text>
        </g>

        <!-- ソナー電力ブレーカー（4色カラーロック：青・緑・赤・黄） -->
        <g class="${sonarOn ? "" : "hotspot"}" ${sonarOn ? "" : 'data-action="sub-breaker"'}>
          <rect x="590" y="112" width="250" height="220" rx="8" fill="#263442" stroke="${sonarOn ? "#5ce68a" : "#e0a643"}" stroke-width="4" />
          <text x="715" y="150" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold">ソナー電力ブレーカー</text>
          <rect x="625" y="176" width="180" height="44" rx="6" fill="#121c24" />
          <text x="715" y="204" text-anchor="middle" fill="${sonarOn ? "#78f5a3" : "#ff8c82"}" font-size="15" font-family="monospace" font-weight="bold">
            ${sonarOn ? "SONAR ONLINE" : "SONAR OFFLINE"}
          </text>
          <text x="715" y="268" text-anchor="middle" fill="#b8cce0" font-size="13">
            ${sonarOn ? "✓ 電力供給完了" : "南の配管図1〜4の色順で起動"}
          </text>
        </g>
      `;
    } else if (viewId === "south") {
      body = `
        <!-- 深海丸窓 -->
        <g class="hotspot" data-action="sub-porthole">
          <circle cx="240" cy="220" r="102" fill="#07182b" stroke="#6c859e" stroke-width="10" />
          <circle cx="215" cy="190" r="4" fill="#70f0ff" />
          <circle cx="268" cy="240" r="3" fill="#70f0ff" />
          <text x="240" y="232" text-anchor="middle" font-size="36">🪼</text>
        </g>

        <!-- 4色の交差配管図（左1→青, 2→緑, 3→赤, 4→黄） -->
        <g class="hotspot" data-action="sub-pipes">
          <rect x="415" y="88" width="445" height="266" rx="8" fill="#17232e" stroke="#6e8ca8" stroke-width="3" />
          <text x="637" y="118" text-anchor="middle" fill="#ffd97d" font-size="15" font-weight="bold">ソナー配管図（番号1〜4の色をたどれ）</text>

          <!-- 左側番号 -->
          <text x="456" y="164" text-anchor="middle" fill="#fff" font-size="20" font-weight="bold">1</text>
          <text x="456" y="216" text-anchor="middle" fill="#fff" font-size="20" font-weight="bold">2</text>
          <text x="456" y="268" text-anchor="middle" fill="#fff" font-size="20" font-weight="bold">3</text>
          <text x="456" y="320" text-anchor="middle" fill="#fff" font-size="20" font-weight="bold">4</text>

          <!-- 1 → 青（上から2番目へ） -->
          <path d="M 480 158 L 570 158 L 690 210 L 765 210" fill="none" stroke="#3b82d6" stroke-width="10" stroke-linecap="round" />
          <!-- 2 → 緑（一番下へ） -->
          <path d="M 480 210 L 545 210 L 665 314 L 765 314" fill="none" stroke="#47a863" stroke-width="10" stroke-linecap="round" />
          <!-- 3 → 赤（一番上へ） -->
          <path d="M 480 262 L 605 262 L 710 158 L 765 158" fill="none" stroke="#d94b43" stroke-width="10" stroke-linecap="round" />
          <!-- 4 → 黄（3番目へ） -->
          <path d="M 480 314 L 580 314 L 680 262 L 765 262" fill="none" stroke="#e8c23a" stroke-width="10" stroke-linecap="round" />

          <!-- 右側バルブ色ラベル -->
          <circle cx="792" cy="158" r="14" fill="#d94b43" />
          <circle cx="792" cy="210" r="14" fill="#3b82d6" />
          <circle cx="792" cy="262" r="14" fill="#e8c23a" />
          <circle cx="792" cy="314" r="14" fill="#47a863" />
        </g>
      `;
    } else if (viewId === "west") {
      const lockerOpened = state.flags.lockerOpened;
      const wheelAvailable = lockerOpened && !state.flags.wheelTaken;
      body = `
        <!-- ソナーモニター -->
        <g class="hotspot" data-action="sub-sonar">
          <rect x="115" y="102" width="330" height="256" rx="10" fill="#1d2b38" stroke="#6c87a1" stroke-width="4" />
          <circle cx="280" cy="212" r="82" fill="${sonarOn ? "#0d2b1d" : "#12171c"}" stroke="${sonarOn ? "#5ce68a" : "#3a4550"}" stroke-width="3" />
          ${
            sonarOn
              ? `
                <circle cx="280" cy="212" r="52" fill="none" stroke="#2d7a47" stroke-width="2" />
                <line x1="280" y1="130" x2="280" y2="294" stroke="#2d7a47" stroke-width="1.5" />
                <line x1="198" y1="212" x2="362" y2="212" stroke="#2d7a47" stroke-width="1.5" />
                <circle cx="316" cy="186" r="7" fill="#82f7aa" />
                <text x="280" y="330" text-anchor="middle" fill="#82f7aa" font-size="22" font-family="monospace" font-weight="bold">DEPTH: 3800m</text>
              `
              : `<text x="280" y="218" text-anchor="middle" fill="#63707d" font-size="16" font-family="monospace">NO SIGNAL</text>`
          }
        </g>

        <!-- 緊急ハンドル保管庫（4桁数字：3826） -->
        <rect x="520" y="128" width="300" height="236" rx="8" fill="#2c3a47" stroke="#859eb5" stroke-width="4" />
        ${
          lockerOpened
            ? `
              <rect x="542" y="152" width="256" height="188" rx="5" fill="#131b24" />
              ${
                wheelAvailable
                  ? `
                    <g class="hotspot" data-action="sub-take-wheel">
                      <circle cx="670" cy="246" r="46" fill="none" stroke="#e0564c" stroke-width="12" />
                      <line x1="624" y1="246" x2="716" y2="246" stroke="#e0564c" stroke-width="10" />
                      <line x1="670" y1="200" x2="670" y2="292" stroke="#e0564c" stroke-width="10" />
                      <circle cx="670" cy="246" r="12" fill="#f0c859" />
                    </g>
                  `
                  : `<text x="670" y="252" text-anchor="middle" fill="#6d8094" font-size="14">保管庫は空だ</text>`
              }
            `
            : `
              <g class="hotspot" data-action="sub-locker">
                <rect x="548" y="160" width="244" height="44" rx="5" fill="#121e17" stroke="#6ea882" stroke-width="2" />
                <text x="670" y="189" text-anchor="middle" fill="#7df7a6" font-size="18" font-family="monospace">----</text>
                <text x="670" y="264" text-anchor="middle" fill="#e6f2ff" font-size="16" font-weight="bold">緊急ハンドル保管庫</text>
                <text x="670" y="294" text-anchor="middle" fill="#a2b8cc" font-size="13">4桁コードを入力</text>
              </g>
            `
        }
      `;
    }
    return wrapSvg(`submarine-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "submarine",
    difficultyId: "hard",
    number: "上級 03",
    title: "深海潜水艦からの脱出",
    estimatedTime: "目安 5〜8分",
    summary: "深海で停止した潜水艦。交差する配管からソナーを起動し、深度と異常計器の合計から脱出ハッチを開けよ。",
    introMessage: "水深数千メートルの潜水艦指令室に閉じ込められた。緊急ハッチのハンドルを探して脱出しよう。",
    clearMessage: "バルブハンドルを回し切ると脱出ポッドが切り離され、青い海面へと浮上した！<br />無事に「深海潜水艦」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（耐圧ハッチと説明書）" },
      { id: "east", label: "東の壁（計器とブレーカー）" },
      { id: "south", label: "南の壁（丸窓と配管図）" },
      { id: "west", label: "西の壁（ソナーと保管庫）" },
    ],
    items: {
      hatchWheel: { id: "hatchWheel", name: "緊急バルブハンドル", icon: "🎡", inspectHtml: `<h2>🎡 緊急バルブハンドル</h2><p>真っ赤な鉄製ハンドル。北の耐圧ハッチ中央に取り付けて回せば脱出できる！</p>` },
    },
    createInitialFlags() {
      return { sonarOn: false, lockerOpened: false, wheelTaken: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!f.sonarOn) return [{ title: "ソナーを起動しよう", body: "南の配管図の番号1〜4をたどると「1:青、2:緑、3:赤、4:黄」です。東のソナー電力ブレーカーに入力しましょう。" }];
      if (!f.lockerOpened) return [{ title: "保管庫の4桁を計算しよう", body: "西のソナー深度「3800m」の上2桁（38）＋ 東の赤い異常計器2つの合計（12 + 14 = 26）＝「3826」です。" }];
      if (!f.wheelTaken) return [{ title: "ハンドルを取ろう", body: "開いた保管庫の中から赤い「緊急バルブハンドル」を拾いましょう。" }];
      return [{ title: "耐圧ハッチを開けよう", body: "「緊急バルブハンドル」を選択して、北の耐圧ハッチをクリックしましょう。" }];
    },
    renderScene: renderSubmarineScene,
    renderThumbnail() {
      const s = GAME_REGISTRY.createInitialState("submarine");
      s.flags.sonarOn = true;
      return renderSubmarineScene("west", s);
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "sub-hatch":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "hatchWheel") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("hatchWheel");
            ctx.sound.clear();
            ctx.setMessage("ギィィ…ハンドルを力いっぱい回し、耐圧ハッチが開放された！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("脱出用の耐圧ハッチだが、回すためのバルブハンドルが外されている。");
          }
          break;
        case "sub-manual":
          ctx.sound.click();
          ctx.setMessage("マニュアル：「保管庫の4桁＝上2桁『ソナー深度(m)の上2桁』＋下2桁『東の赤い異常計器の合計』」");
          break;
        case "sub-gauges":
          ctx.sound.click();
          ctx.setMessage("計器モニター：異常(赤) A=12、正常(緑) B=09、異常(赤) C=14。赤い異常値だけを足すと…？");
          break;
        case "sub-pipes":
          ctx.sound.click();
          ctx.setMessage("交差する配管をたどると：1→青、2→緑、3→赤、4→黄 につながっている。");
          break;
        case "sub-porthole":
          ctx.sound.click();
          ctx.setMessage("暗い深海の向こうに発光するクラゲが漂っている。");
          break;
        case "sub-breaker":
          ctx.sound.click();
          ctx.openColorLock({
            title: "🎨 ソナー電力ブレーカー（4色）",
            description: "南の配管図の番号 1 → 2 → 3 → 4 につながる色を順番にセットしよう。",
            code: ["blue", "green", "red", "yellow"],
            onSuccess() {
              state.flags.sonarOn = true;
              ctx.setMessage("ブォン！ソナーの電源が入った！西のモニターを確認しよう！");
              ctx.render();
            },
          });
          break;
        case "sub-sonar":
          ctx.sound.click();
          ctx.setMessage(state.flags.sonarOn ? "ソナーが目標深度「DEPTH: 3800m」を表示している！" : "ソナーの電源が落ちている。東の電力ブレーカーを起動しよう。");
          break;
        case "sub-locker":
          ctx.sound.click();
          ctx.openKeypad({
            title: "🔐 緊急ハンドル保管庫（4桁）",
            description: "深度の上2桁 ＋ 赤い異常計器の合計（下2桁）を入力しよう。",
            code: "3826",
            onSuccess() {
              state.flags.lockerOpened = true;
              ctx.setMessage("ガチャン！緊急ハンドル保管庫の扉が開いた！");
              ctx.render();
            },
          });
          break;
        case "sub-take-wheel":
          state.flags.wheelTaken = true;
          ctx.addItem("hatchWheel");
          ctx.setMessage("保管庫から「緊急バルブハンドル」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });

  // =========================================================
  // 上級 04：鏡の美術館からの脱出（gallery）★アイテム合成あり
  // =========================================================
  function renderGalleryScene(viewId, state) {
    const base = `
      <defs>
        <linearGradient id="galWall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#381d26" />
          <stop offset="100%" stop-color="#1f1016" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="url(#galWall)" />
      <rect x="0" y="340" width="960" height="80" fill="#261a1e" />
      <line x1="0" y1="340" x2="960" y2="340" stroke="#c9a453" stroke-width="3" />
      <rect x="0" y="420" width="960" height="120" fill="#1b1518" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <!-- 美術館の大扉 -->
        <rect x="175" y="76" width="245" height="344" rx="6" fill="#2b1e22" stroke="#d4af5a" stroke-width="5" />
        <g class="hotspot" data-action="gal-door">
          ${
            unlocked
              ? `
                <rect x="192" y="94" width="211" height="324" fill="#f2f6ff" />
                <text x="297" y="264" text-anchor="middle" fill="#2d1b2e" font-size="25" font-weight="bold">OPEN!</text>
              `
              : `
                <rect x="192" y="94" width="211" height="324" fill="#472832" stroke="#1f1016" stroke-width="3" />
                <line x1="297" y1="94" x2="297" y2="418" stroke="#241219" stroke-width="4" />
                <circle cx="282" cy="264" r="8" fill="#e6be63" />
                <circle cx="312" cy="264" r="8" fill="#e6be63" />
              `
          }
        </g>

        <!-- 館長の銘板 -->
        <g class="hotspot" data-action="gal-plaque">
          <rect x="500" y="122" width="325" height="184" rx="8" fill="#21161b" stroke="#d4af5a" stroke-width="4" />
          <text x="662" y="160" text-anchor="middle" fill="#ffe28a" font-size="17" font-weight="bold">🖼 館長からのメッセージ</text>
          <text x="662" y="198" text-anchor="middle" fill="#f5e9ec" font-size="14">「真実は鏡の向こうに映る」</text>
          <text x="662" y="232" text-anchor="middle" fill="#b49eff" font-size="14" font-weight="bold">青い光（UV）で浮かぶ4記号を</text>
          <text x="662" y="264" text-anchor="middle" fill="#ffd97d" font-size="16" font-weight="bold">『右から左（鏡写し）』に入力せよ</text>
        </g>
      `;
    } else if (viewId === "east") {
      const caseOpened = state.flags.caseOpened;
      const keyAvailable = caseOpened && !state.flags.keyTaken;
      const hasBattery = !state.flags.batteryTaken;
      body = `
        <!-- ガラス展示ケース（4記号ロック：👑 💎 🎭 🌹） -->
        <rect x="315" y="308" width="330" height="118" fill="#2e2328" stroke="#c9a453" stroke-width="3" />
        <rect x="335" y="120" width="290" height="188" fill="#63879c" opacity="${caseOpened ? "0.14" : "0.34"}" stroke="#d9f0ff" stroke-width="4" />
        ${
          caseOpened
            ? keyAvailable
              ? `
                <g class="hotspot" data-action="gal-take-key">
                  <circle cx="450" cy="252" r="16" fill="none" stroke="#ffd86b" stroke-width="6" />
                  <rect x="464" y="248" width="58" height="7" rx="2" fill="#ffd86b" />
                  <rect x="498" y="255" width="7" height="12" fill="#ffd86b" />
                  <rect x="512" y="255" width="7" height="9" fill="#ffd86b" />
                </g>
              `
              : `<text x="480" y="252" text-anchor="middle" fill="#9c8a92" font-size="14">展示ケースは空だ</text>`
            : `
              <g class="hotspot" data-action="gal-case">
                <text x="480" y="218" text-anchor="middle" fill="#ffe28a" font-size="22" font-weight="bold">🗝 展示中の鍵</text>
                <rect x="380" y="336" width="200" height="58" rx="6" fill="#1a1216" stroke="#d4af5a" stroke-width="2" />
                <text x="480" y="372" text-anchor="middle" fill="#f5e6cc" font-size="14" font-weight="bold">4記号ロックを解除</text>
              </g>
            `
        }

        ${
          hasBattery
            ? `
              <!-- 床の隅に落ちている乾電池 -->
              <g class="hotspot" data-action="gal-take-battery">
                <rect x="740" y="394" width="58" height="24" rx="4" fill="#d95448" stroke="#5c1b15" stroke-width="2" />
                <rect x="798" y="400" width="8" height="12" rx="2" fill="#cfd8e0" />
                <text x="769" y="411" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">乾電池</text>
              </g>
            `
            : ""
        }
      `;
    } else if (viewId === "south") {
      const lit = state.flags.paintingLit;
      const hasUv = !state.flags.uvTaken;
      body = `
        <!-- 大きな抽象画（UVライト照射で左から右に 🌹 → 🎭 → 💎 → 👑 が浮かび上がる！） -->
        <g class="hotspot" data-action="gal-painting">
          <rect x="220" y="54" width="520" height="226" rx="6" fill="#8a6730" stroke="#422e0f" stroke-width="6" />
          <rect x="242" y="74" width="476" height="186" fill="${lit ? "#160f38" : "#1d1a21"}" stroke="#d4af5a" stroke-width="2" />
          ${
            lit
              ? `
                <text x="480" y="114" text-anchor="middle" fill="#a89eff" font-size="15" font-weight="bold">✦ UV光で隠し記号が浮かび上がった！ ✦</text>
                <text x="480" y="184" text-anchor="middle" fill="#9ee8ff" font-size="44" letter-spacing="16">🌹 🎭 💎 👑</text>
                <text x="480" y="236" text-anchor="middle" fill="#c7bfff" font-size="13">左から右：薔薇 → 仮面 → 宝石 → 王冠</text>
              `
              : `
                <circle cx="380" cy="166" r="56" fill="#2d2633" />
                <rect x="470" y="112" width="130" height="110" fill="#28232e" />
                <text x="480" y="242" text-anchor="middle" fill="#7c7085" font-size="13">暗い抽象画…特殊な光を当てれば何か見えそうだ</text>
              `
          }
        </g>

        <!-- 美術館ベンチ -->
        <rect x="275" y="356" width="410" height="24" rx="6" fill="#5e2934" stroke="#2b1016" stroke-width="3" />
        <rect x="305" y="380" width="20" height="62" fill="#3a282c" />
        <rect x="635" y="380" width="20" height="62" fill="#3a282c" />

        ${
          hasUv
            ? `
              <!-- ベンチの上の電池切れUVライト -->
              <g class="hotspot" data-action="gal-take-uv">
                <rect x="435" y="330" width="76" height="24" rx="6" fill="#3c4452" stroke="#9aa8bf" stroke-width="2" />
                <rect x="511" y="326" width="18" height="32" rx="4" fill="#6354a8" stroke="#c3b8ff" stroke-width="2" />
                <text x="480" y="318" text-anchor="middle" fill="#d0c7ff" font-size="12" font-weight="bold">UVライト</text>
              </g>
            `
            : ""
        }
      `;
    } else if (viewId === "west") {
      body = `
        <!-- 大きな姿見（鏡のヒント） -->
        <g class="hotspot" data-action="gal-mirror">
          <rect x="335" y="56" width="290" height="358" rx="140" fill="#a8813c" stroke="#473311" stroke-width="6" />
          <rect x="355" y="76" width="250" height="318" rx="122" fill="#2b3d4a" stroke="#f0d99e" stroke-width="3" />
          <line x1="392" y1="142" x2="452" y2="104" stroke="#ffffff" stroke-width="5" opacity="0.28" stroke-linecap="round" />
          <line x1="402" y1="176" x2="492" y2="118" stroke="#ffffff" stroke-width="3" opacity="0.2" stroke-linecap="round" />
          <text x="480" y="230" text-anchor="middle" fill="#d7eefc" font-size="20" font-weight="bold">◀ 鏡の世界 ▶</text>
          <text x="480" y="266" text-anchor="middle" fill="#b8d5e8" font-size="14">左右が反転して映る</text>
        </g>
      `;
    }
    return wrapSvg(`gallery-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "gallery",
    difficultyId: "hard",
    number: "上級 04",
    title: "鏡の美術館からの脱出",
    estimatedTime: "目安 5〜8分",
    summary: "閉館後の静かな美術館。乾電池とUVライトを合成して絵画の秘密を暴き、鏡写しの法則でケースを開けよう。",
    introMessage: "閉館後の美術館に閉じ込められた。手に入れたアイテム同士を組み合わせることもできそうだ。",
    clearMessage: "重厚な大扉が開き、静かな夜の美術館ロビーへ抜け出した！<br />無事に「鏡の美術館」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（大扉と銘板）" },
      { id: "east", label: "東の壁（展示ケース）" },
      { id: "south", label: "南の壁（暗い絵画とベンチ）" },
      { id: "west", label: "西の壁（大きな鏡）" },
    ],
    items: {
      battery: { id: "battery", name: "乾電池", icon: "🔋", inspectHtml: `<h2>🔋 乾電池</h2><p>新品の乾電池。電池切れの道具があれば、インベントリで選択して組み合わせられそうだ！</p>` },
      deadUv: { id: "deadUv", name: "UVライト(電池切)", icon: "🔦", inspectHtml: `<h2>🔦 UVライト（電池切れ）</h2><p>スイッチを押しても点かない。乾電池と組み合わせれば使えそうだ！</p>` },
      uvLight: { id: "uvLight", name: "点灯UVライト", icon: "🟣", inspectHtml: `<h2>🟣 点灯UVライト</h2><p>紫色のブラックライトが力強く光っている！南の暗い抽象画に当ててみよう。</p>` },
      galleryKey: { id: "galleryKey", name: "美術館の鍵", icon: "🗝️", inspectHtml: `<h2>🗝️ 美術館の鍵</h2><p>展示ケースの中から手に入れた鍵。北の大扉を開けられそうだ。</p>` },
    },
    createInitialFlags() {
      return { batteryTaken: false, uvTaken: false, paintingLit: false, caseOpened: false, keyTaken: false, doorUnlocked: false };
    },
    // アイテム合成：乾電池 ＋ UVライト(電池切) → 点灯UVライト
    combineItems(itemA, itemB, ctx) {
      const pair = [itemA, itemB].sort().join("+");
      if (pair === "battery+deadUv") {
        ctx.removeItem("battery");
        ctx.removeItem("deadUv");
        ctx.addItem("uvLight");
        ctx.sound.unlock();
        ctx.setMessage("✨ 乾電池をセットして「点灯UVライト」が完成した！南の暗い絵画に当ててみよう！");
        ctx.render();
        return true;
      }
      return false;
    },
    getHints(f) {
      if (!f.batteryTaken || !f.uvTaken) return [{ title: "2つのアイテムを集めよう", body: "東の床の「乾電池」と、南のベンチの「UVライト(電池切)」を両方拾いましょう。" }];
      if (!f.paintingLit) return [{ title: "アイテムを合成して絵画を照らそう", body: "インベントリで「乾電池」を選択した状態で「UVライト」をクリックすると合成できます！完成した「点灯UVライト」を南の暗い絵画に使いましょう。" }];
      if (!f.caseOpened) return [{ title: "鏡写し（右から左）に反転！", body: "絵画の「🌹 → 🎭 → 💎 → 👑」を右から左へ反転すると「👑 王冠 → 💎 宝石 → 🎭 仮面 → 🌹 薔薇」になります。東の展示ケースに入力しましょう。" }];
      if (!f.keyTaken) return [{ title: "鍵を取ろう", body: "開いた展示ケースから「美術館の鍵」を拾いましょう。" }];
      return [{ title: "大扉から脱出しよう", body: "「美術館の鍵」を選択して、北の大扉をクリックしましょう。" }];
    },
    renderScene: renderGalleryScene,
    renderThumbnail() {
      const s = GAME_REGISTRY.createInitialState("gallery");
      s.flags.paintingLit = true;
      return renderGalleryScene("south", s);
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "gal-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "galleryKey") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("galleryKey");
            ctx.sound.clear();
            ctx.setMessage("カチャリ！大扉のロックが外れ、外への道が開いた！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("展示室の大扉だ。鍵がかかっていて開かない。");
          }
          break;
        case "gal-plaque":
          ctx.sound.click();
          ctx.setMessage("館長の言葉：「青い光（UV）で浮かぶ4記号を『右から左（鏡写し）』に入力せよ」");
          break;
        case "gal-take-battery":
          state.flags.batteryTaken = true;
          ctx.addItem("battery");
          ctx.setMessage("床の隅から「乾電池」を手に入れた！（別のアイテムと組み合わせられるかも）");
          ctx.render();
          break;
        case "gal-take-uv":
          state.flags.uvTaken = true;
          ctx.addItem("deadUv");
          ctx.setMessage("ベンチから「UVライト(電池切)」を手に入れた！（インベントリで乾電池と組み合わせよう）");
          ctx.render();
          break;
        case "gal-painting":
          if (state.flags.paintingLit) {
            ctx.sound.click();
            ctx.setMessage("UV光で浮かび上がった記号（左から右）：🌹 → 🎭 → 💎 → 👑。鏡写しにすると…？");
          } else if (state.selectedItemId === "uvLight") {
            state.flags.paintingLit = true;
            ctx.removeItem("uvLight");
            ctx.sound.unlock();
            ctx.setMessage("UVライトを当てた！絵の中に「🌹 → 🎭 → 💎 → 👑」の4記号が浮かび上がった！");
            ctx.render();
          } else {
            ctx.sound.click();
            ctx.setMessage("真っ暗な抽象画だ。UVライトの光を当てれば隠された模様が見えるかもしれない。");
          }
          break;
        case "gal-mirror":
          ctx.sound.click();
          ctx.setMessage("大きな姿見だ。鏡の中では右と左が逆さまに映る。");
          break;
        case "gal-case":
          ctx.sound.click();
          ctx.openSymbolLock({
            title: "🖼 展示ケース（4記号ロック）",
            description: "UV光で見えた4記号を「右から左（鏡写し）」の順で入力しよう。",
            symbols: [
              { id: "rose", icon: "🌹", label: "薔薇" },
              { id: "mask", icon: "🎭", label: "仮面" },
              { id: "gem", icon: "💎", label: "宝石" },
              { id: "crown", icon: "👑", label: "王冠" },
            ],
            code: ["crown", "gem", "mask", "rose"],
            onSuccess() {
              state.flags.caseOpened = true;
              ctx.setMessage("ウィーン！ガラス展示ケースのロックが解除された！");
              ctx.render();
            },
          });
          break;
        case "gal-take-key":
          state.flags.keyTaken = true;
          ctx.addItem("galleryKey");
          ctx.setMessage("展示ケースから「美術館の鍵」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });

  // =========================================================
  // 上級 05：大富豪の黄金金庫室からの脱出（vault）
  // =========================================================
  function renderVaultScene(viewId, state) {
    const laserOff = state.flags.laserOff;
    const base = `
      <defs>
        <radialGradient id="vaultWall" cx="50%" cy="22%" r="78%">
          <stop offset="0%" stop-color="#2c3038" />
          <stop offset="65%" stop-color="#191c22" />
          <stop offset="100%" stop-color="#0d0f14" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="url(#vaultWall)" />
      <rect x="0" y="340" width="960" height="80" fill="#1e2229" />
      <line x1="0" y1="340" x2="960" y2="340" stroke="#c9a049" stroke-width="3" />
      <rect x="0" y="420" width="960" height="120" fill="#14171c" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <!-- 極厚の鋼鉄金庫扉 -->
        <g class="hotspot" data-action="vault-door">
          <circle cx="480" cy="238" r="168" fill="#3a404a" stroke="#c9a049" stroke-width="8" />
          ${
            unlocked
              ? `
                <circle cx="480" cy="238" r="142" fill="#fff2bd" />
                <text x="480" y="248" text-anchor="middle" fill="#6b4b0d" font-size="28" font-weight="bold">ESCAPED!</text>
              `
              : `
                <circle cx="480" cy="238" r="142" fill="#4b525e" stroke="#1e2229" stroke-width="5" />
                <circle cx="480" cy="238" r="64" fill="#2e333b" stroke="#d4af5a" stroke-width="8" />
                <line x1="416" y1="238" x2="544" y2="238" stroke="#e6be63" stroke-width="8" />
                <line x1="480" y1="174" x2="480" y2="302" stroke="#e6be63" stroke-width="8" />
                <text x="480" y="348" text-anchor="middle" fill="${laserOff ? "#82f7aa" : "#ff8e85"}" font-size="14" font-weight="bold">
                  ${laserOff ? "最終4桁パスコードを入力" : "レーザー稼働中・接近不可"}
                </text>
              `
          }
        </g>

        ${
          laserOff
            ? ""
            : `
              <!-- 赤いレーザーバリア -->
              <line x1="80" y1="120" x2="880" y2="220" stroke="#ff3b30" stroke-width="5" opacity="0.85" pointer-events="none" />
              <line x1="80" y1="220" x2="880" y2="120" stroke="#ff3b30" stroke-width="5" opacity="0.85" pointer-events="none" />
              <line x1="80" y1="300" x2="880" y2="300" stroke="#ff3b30" stroke-width="5" opacity="0.85" pointer-events="none" />
            `
        }
      `;
    } else if (viewId === "east") {
      const hasCard = !state.flags.cardTaken;
      body = `
        <!-- 金塊ラック（金塊が6本！） -->
        <rect x="130" y="130" width="410" height="286" rx="6" fill="#2b3038" stroke="#808b9c" stroke-width="4" />
        <rect x="150" y="154" width="370" height="110" fill="#181b21" />
        <rect x="150" y="284" width="370" height="110" fill="#181b21" />

        <g class="hotspot" data-action="vault-gold">
          <!-- 上段3本 -->
          <polygon points="180,250 194,212 256,212 270,250" fill="#f0c243" stroke="#8f6714" stroke-width="3" />
          <polygon points="290,250 304,212 366,212 380,250" fill="#f0c243" stroke="#8f6714" stroke-width="3" />
          <polygon points="400,250 414,212 476,212 490,250" fill="#f0c243" stroke="#8f6714" stroke-width="3" />
          <!-- 下段3本（合計6本） -->
          <polygon points="180,380 194,342 256,342 270,380" fill="#f0c243" stroke="#8f6714" stroke-width="3" />
          <polygon points="290,380 304,342 366,342 380,380" fill="#f0c243" stroke="#8f6714" stroke-width="3" />
          <polygon points="400,380 414,342 476,342 490,380" fill="#f0c243" stroke="#8f6714" stroke-width="3" />
          <text x="335" y="188" text-anchor="middle" fill="#ffe28a" font-size="14" font-weight="bold">純金インゴット（全6本）</text>
        </g>

        <!-- 右側の額縁＆はみ出たセキュリティカード -->
        <rect x="625" y="114" width="210" height="156" rx="4" fill="#6e5326" stroke="#2c1e0c" stroke-width="4" />
        <rect x="642" y="130" width="176" height="124" fill="#232833" />
        <text x="730" y="198" text-anchor="middle" fill="#d4af5a" font-size="22" font-weight="bold">RICH MAN</text>
        ${
          hasCard
            ? `
              <g class="hotspot" data-action="vault-take-card">
                <rect x="695" y="254" width="96" height="58" rx="6" fill="#e8f1ff" stroke="#4a89d6" stroke-width="3" />
                <text x="743" y="288" text-anchor="middle" fill="#1b3a63" font-size="12" font-weight="bold">暗号カード</text>
              </g>
            `
            : ""
        }
      `;
    } else if (viewId === "south") {
      body = `
        <!-- 4つの宝石ディスプレイ（高い順：赤$500M → 緑$300M → 黄$200M → 青$100M） -->
        <g class="hotspot" data-action="vault-gems">
          <!-- 緑 $300M -->
          <rect x="100" y="274" width="160" height="146" fill="#252930" stroke="#7d8796" stroke-width="3" />
          <polygon points="180,176 218,214 180,256 142,214" fill="#47a863" stroke="#bdf5cc" stroke-width="3" />
          <text x="180" y="324" text-anchor="middle" fill="#a8f5be" font-size="18" font-weight="bold">$300M</text>
          <text x="180" y="352" text-anchor="middle" fill="#b8c2cf" font-size="13">エメラルド（緑）</text>

          <!-- 青 $100M -->
          <rect x="300" y="274" width="160" height="146" fill="#252930" stroke="#7d8796" stroke-width="3" />
          <polygon points="380,176 418,214 380,256 342,214" fill="#3b82d6" stroke="#c2dfff" stroke-width="3" />
          <text x="380" y="324" text-anchor="middle" fill="#9ed0ff" font-size="18" font-weight="bold">$100M</text>
          <text x="380" y="352" text-anchor="middle" fill="#b8c2cf" font-size="13">サファイア（青）</text>

          <!-- 赤 $500M -->
          <rect x="500" y="274" width="160" height="146" fill="#252930" stroke="#7d8796" stroke-width="3" />
          <polygon points="580,176 618,214 580,256 542,214" fill="#d94b43" stroke="#ffc2bd" stroke-width="3" />
          <text x="580" y="324" text-anchor="middle" fill="#ffa8a1" font-size="18" font-weight="bold">$500M</text>
          <text x="580" y="352" text-anchor="middle" fill="#b8c2cf" font-size="13">ルビー（赤）</text>

          <!-- 黄 $200M -->
          <rect x="700" y="274" width="160" height="146" fill="#252930" stroke="#7d8796" stroke-width="3" />
          <polygon points="780,176 818,214 780,256 742,214" fill="#e8c23a" stroke="#fff3b8" stroke-width="3" />
          <text x="780" y="324" text-anchor="middle" fill="#ffe68a" font-size="18" font-weight="bold">$200M</text>
          <text x="780" y="352" text-anchor="middle" fill="#b8c2cf" font-size="13">トパーズ（黄）</text>
        </g>
      `;
    } else if (viewId === "west") {
      body = `
        <!-- レーザー制御端末（4色ロック：赤・緑・黄・青） -->
        <g class="${laserOff ? "" : "hotspot"}" ${laserOff ? "" : 'data-action="vault-terminal"'}>
          <rect x="115" y="128" width="320" height="234" rx="10" fill="#252b33" stroke="${laserOff ? "#5ce68a" : "#ff594f"}" stroke-width="4" />
          <text x="275" y="168" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">レーザー制御端末（4色）</text>
          <rect x="155" y="196" width="240" height="52" rx="6" fill="#11161c" />
          <text x="275" y="229" text-anchor="middle" fill="${laserOff ? "#7df7a6" : "#ff7e75"}" font-size="18" font-family="monospace" font-weight="bold">
            ${laserOff ? "LASER DISABLED" : "LASER ACTIVE"}
          </text>
          <text x="275" y="302" text-anchor="middle" fill="#b4bfcc" font-size="13">
            ${laserOff ? "✓ 北のレーザーを停止済み" : "宝石を高い値段の順に入力"}
          </text>
        </g>

        <!-- 監視モニター（レーザー解除後に 7 × 12 = ?? が出現！） -->
        <g class="hotspot" data-action="vault-monitor">
          <rect x="515" y="128" width="330" height="234" rx="10" fill="#1a1f26" stroke="#7d8a9c" stroke-width="4" />
          <rect x="538" y="152" width="284" height="172" rx="4" fill="#0d1712" />
          ${
            laserOff
              ? `
                <text x="680" y="194" text-anchor="middle" fill="#7df7a6" font-size="14" font-family="monospace">FINAL CODE (3-4桁目)</text>
                <text x="680" y="256" text-anchor="middle" fill="#ffe28a" font-size="38" font-family="monospace" font-weight="bold">7 × 12 = ??</text>
              `
              : `
                <text x="680" y="232" text-anchor="middle" fill="#52615a" font-size="16" font-family="monospace">LOCKED BY LASER</text>
                <text x="680" y="264" text-anchor="middle" fill="#52615a" font-size="13">レーザー解除で表示</text>
              `
          }
        </g>
      `;
    }
    return wrapSvg(`vault-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "vault",
    difficultyId: "hard",
    number: "上級 05",
    title: "大富豪の黄金金庫室からの脱出",
    estimatedTime: "目安 5〜8分",
    summary: "赤いレーザーが張り巡らされた地下金庫室。宝石の価値からレーザーを止め、最終鋼鉄扉の4桁を解け！",
    introMessage: "厳重な地下の黄金金庫室に閉じ込められた。北の鋼鉄扉には赤いレーザーが張り巡らされている。",
    clearMessage: "極厚の鋼鉄扉が轟音とともに回転し、見事すべてのセキュリティを突破した！<br />上級ステージ「大富豪の黄金金庫室」完全制覇おめでとう！",
    views: [
      { id: "north", label: "北の壁（鋼鉄扉とレーザー）" },
      { id: "east", label: "東の壁（金塊ラックと額縁）" },
      { id: "south", label: "南の壁（4つの宝石展示）" },
      { id: "west", label: "西の壁（制御端末とモニター）" },
    ],
    items: {
      secCard: {
        id: "secCard",
        name: "暗号カード",
        icon: "💳",
        inspectHtml: `
          <h2>💳 金庫室セキュリティ暗号カード</h2>
          <div class="memo-paper">
            <strong>【① レーザー解除（西の4色端末）】</strong>
            <p style="color:#2f2519; margin-top:4px;">南の宝石を「高い値段の順」に並べた4色</p>
            <strong style="display:block; margin-top:12px;">【② 最終鋼鉄扉（北の4桁コード）】</strong>
            <ul>
              <li><strong>1桁目：</strong>東のラックの「金塊の本数」</li>
              <li><strong>2桁目：</strong>南の展示の「宝石の合計個数」</li>
              <li><strong>3〜4桁目：</strong>レーザー解除後に西のモニターへ出る計算の答え</li>
            </ul>
          </div>
        `,
      },
    },
    createInitialFlags() {
      return { cardTaken: false, laserOff: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!f.cardTaken) return [{ title: "まず暗号カードを探そう", body: "東の壁の額縁の下からはみ出ている「暗号カード」を拾って中身を調べましょう。" }];
      if (!f.laserOff) return [{ title: "レーザーの4色解除順", body: "南の宝石を高い順に並べると $500M(赤) → $300M(緑) → $200M(黄) → $100M(青) です。西のレーザー制御端末に入力しましょう。" }];
      return [{ title: "最終扉の4桁コード", body: "金塊の本数（6）＋ 宝石の個数（4）＋ モニターの計算 7×12（84）＝「6484」を北の鋼鉄扉に入力しましょう！" }];
    },
    renderScene: renderVaultScene,
    renderThumbnail() {
      return renderVaultScene("north", GAME_REGISTRY.createInitialState("vault"));
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "vault-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (!state.flags.laserOff) {
            ctx.sound.error();
            ctx.setMessage("赤いレーザーバリアが張られていて扉に近づけない！西の制御端末で解除しよう。");
            return;
          }
          ctx.sound.click();
          ctx.openKeypad({
            title: "🔐 最終鋼鉄扉（4桁コード）",
            description: "金塊の本数・宝石の個数・監視モニターの計算結果を並べて入力しよう。",
            code: "6484",
            onSuccess() {
              state.flags.doorUnlocked = true;
              ctx.sound.clear();
              ctx.setMessage("ゴゴゴゴ…！極厚の鋼鉄扉が完全に開いた！脱出成功！");
              ctx.render();
              setTimeout(() => ctx.triggerClear(), 450);
            },
          });
          break;
        case "vault-gold":
          ctx.sound.click();
          ctx.setMessage("眩しく輝く純金インゴットが、上段3本・下段3本の合計「6本」並んでいる。");
          break;
        case "vault-take-card":
          state.flags.cardTaken = true;
          ctx.addItem("secCard");
          ctx.setMessage("額縁の裏から「暗号カード」を手に入れた！（インベントリの「調べる」で読めます）");
          ctx.render();
          break;
        case "vault-gems":
          ctx.sound.click();
          ctx.setMessage("4個の宝石が展示されている：緑=$300M、青=$100M、赤=$500M、黄=$200M。");
          break;
        case "vault-terminal":
          ctx.sound.click();
          ctx.openColorLock({
            title: "🎨 レーザー制御端末（4色）",
            description: "南の宝石を「高い値段の順」に並べた4色をセットしよう。",
            code: ["red", "green", "yellow", "blue"],
            onSuccess() {
              state.flags.laserOff = true;
              ctx.setMessage("プシュン…！北の赤いレーザーが消滅し、右の監視モニターに計算式が表示された！");
              ctx.render();
            },
          });
          break;
        case "vault-monitor":
          ctx.sound.click();
          ctx.setMessage(
            state.flags.laserOff
              ? "監視モニターに「7 × 12 = ??」と表示されている！（最終コードの3〜4桁目）"
              : "レーザー稼働中はロックされて表示されない。左の制御端末でレーザーを止めよう。"
          );
          break;
      }
    },
  });
})();
