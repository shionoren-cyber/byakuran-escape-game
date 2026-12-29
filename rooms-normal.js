/**
 * 中級（★★☆）部屋モジュール
 * ---------------------------------------------------------
 * 現在：中級 01「深夜のレトロ喫茶からの脱出」を収録。
 * 今後、中級 02〜05 をこのファイルへ追加していきます。
 */
(() => {
  const wrapSvg = (aria, inner) =>
    `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}">${inner}</svg>`;

  function renderCafeScene(viewId, state) {
    const powerOn = state.flags.powerOn;
    const base = `
      <defs>
        <radialGradient id="cafeWallLit" cx="50%" cy="18%" r="75%">
          <stop offset="0%" stop-color="#4e3426" />
          <stop offset="65%" stop-color="#2c1d18" />
          <stop offset="100%" stop-color="#181110" />
        </radialGradient>
        <radialGradient id="cafeWallDim" cx="50%" cy="20%" r="75%">
          <stop offset="0%" stop-color="#251d20" />
          <stop offset="70%" stop-color="#171316" />
          <stop offset="100%" stop-color="#0e0b0d" />
        </radialGradient>
        <linearGradient id="cafeNightSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#0b1529" />
          <stop offset="100%" stop-color="#1b2d4d" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="${powerOn ? "url(#cafeWallLit)" : "url(#cafeWallDim)"}" />
      <rect x="0" y="325" width="960" height="95" fill="${powerOn ? "#1d3028" : "#121d19"}" />
      <line x1="0" y1="325" x2="960" y2="325" stroke="${powerOn ? "#7d5b3b" : "#3a2d21"}" stroke-width="5" />
      <rect x="0" y="420" width="960" height="120" fill="${powerOn ? "#261a15" : "#15100e"}" />
      <line x1="0" y1="420" x2="960" y2="420" stroke="#0d0907" stroke-width="4" />
      <line x1="480" y1="0" x2="480" y2="42" stroke="#181310" stroke-width="4" />
      <path d="M 442 66 Q 480 28 518 66 Z" fill="#8b5a2b" stroke="#3c2411" stroke-width="2" />
      ${
        powerOn
          ? `<ellipse cx="480" cy="68" rx="22" ry="8" fill="#ffe699" /><circle cx="480" cy="88" r="140" fill="#ffd97d" opacity="0.11" />`
          : `<ellipse cx="480" cy="68" rx="18" ry="6" fill="#47413c" />`
      }
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <rect x="180" y="84" width="250" height="338" rx="4" fill="#3b2316" stroke="#1b0f09" stroke-width="4" />
        <g class="hotspot" data-action="cafe-door">
          ${
            unlocked
              ? `
                <rect x="198" y="102" width="214" height="318" fill="url(#cafeNightSky)" />
                <circle cx="348" cy="166" r="24" fill="#f7e7a1" />
                <circle cx="358" cy="160" r="20" fill="#0f1d36" />
                <polygon points="198,102 252,120 252,410 198,420" fill="#593521" stroke="#26140b" stroke-width="3" />
                <text x="328" y="285" text-anchor="middle" fill="#ffe799" font-size="24" font-weight="bold">OPEN!</text>
              `
              : `
                <rect x="198" y="102" width="214" height="318" fill="#5a3621" stroke="#29170d" stroke-width="3" />
                <rect x="220" y="122" width="170" height="170" fill="url(#cafeNightSky)" stroke="#331d11" stroke-width="4" />
                <circle cx="348" cy="164" r="16" fill="#f5e399" opacity="0.9" />
                <line x1="220" y1="207" x2="390" y2="207" stroke="#472a19" stroke-width="5" />
                <line x1="305" y1="122" x2="305" y2="292" stroke="#472a19" stroke-width="5" />
                <rect x="255" y="188" width="100" height="34" rx="4" fill="#7d2c26" stroke="#e3c07d" stroke-width="2" />
                <text x="305" y="210" text-anchor="middle" fill="#f8ecd4" font-size="14" font-weight="bold" letter-spacing="2">CLOSED</text>
                <rect x="366" y="308" width="24" height="58" rx="4" fill="#c7a04a" stroke="#5c4516" stroke-width="2" />
                <circle cx="378" cy="326" r="8" fill="#ebd081" stroke="#5c4516" stroke-width="2" />
              `
          }
        </g>
        <g class="hotspot" data-action="cafe-blackboard">
          <rect x="520" y="106" width="275" height="205" rx="6" fill="#6b4428" stroke="#2c1a0e" stroke-width="4" />
          <rect x="536" y="122" width="243" height="173" fill="#1b2b24" stroke="#43594f" stroke-width="2" />
          <text x="658" y="152" text-anchor="middle" fill="#f2d68a" font-size="17" font-weight="bold">★ マスターの覚え書き ★</text>
          <text x="658" y="192" text-anchor="middle" fill="#e8f0ec" font-size="14">レジの4色ロックの順番は</text>
          <text x="658" y="218" text-anchor="middle" fill="#ffd97d" font-size="15" font-weight="bold">「席のカード」のマーク順</text>
          <text x="658" y="246" text-anchor="middle" fill="#e8f0ec" font-size="14">×「棚のボトル」の色</text>
          <text x="658" y="278" text-anchor="middle" fill="#a2bfb2" font-size="12">※閉店時は東の電源を切ること</text>
        </g>
      `;
    } else if (viewId === "east") {
      const hasCloth = !state.flags.clothTaken;
      body = `
        <g class="hotspot" data-action="cafe-power-switch">
          <rect x="115" y="170" width="96" height="128" rx="8" fill="#464d52" stroke="#1e2226" stroke-width="4" />
          <rect x="131" y="186" width="64" height="24" rx="4" fill="#1c2024" />
          <text x="163" y="203" text-anchor="middle" fill="${powerOn ? "#6ef29a" : "#ff7e75"}" font-size="12" font-weight="bold">
            ${powerOn ? "POWER ON" : "POWER OFF"}
          </text>
          <circle cx="163" cy="228" r="8" fill="${powerOn ? "#4ee080" : "#b83c34"}" stroke="#1a1e21" stroke-width="2" />
          <rect x="148" y="244" width="30" height="40" rx="4" fill="#25292d" />
          <rect x="152" y="${powerOn ? "248" : "264"}" width="22" height="16" rx="3" fill="${powerOn ? "#e0b354" : "#8b949c"}" />
        </g>

        <rect x="300" y="196" width="520" height="16" rx="3" fill="#633f24" stroke="#29180c" stroke-width="3" />
        <g class="hotspot" data-action="cafe-bottles">
          <g transform="translate(345, 92)">
            <rect x="20" y="0" width="22" height="22" rx="3" fill="#c79e54" />
            <rect x="6" y="20" width="50" height="84" rx="10" fill="#c94038" stroke="#631b17" stroke-width="3" />
            <rect x="13" y="42" width="36" height="40" rx="4" fill="#f7eed9" />
            <text x="31" y="70" text-anchor="middle" font-size="24">🍓</text>
          </g>
          <g transform="translate(465, 92)">
            <rect x="20" y="0" width="22" height="22" rx="3" fill="#c79e54" />
            <rect x="6" y="20" width="50" height="84" rx="10" fill="#3273c4" stroke="#183863" stroke-width="3" />
            <rect x="13" y="42" width="36" height="40" rx="4" fill="#f7eed9" />
            <text x="31" y="70" text-anchor="middle" font-size="24">💧</text>
          </g>
          <g transform="translate(585, 92)">
            <rect x="20" y="0" width="22" height="22" rx="3" fill="#c79e54" />
            <rect x="6" y="20" width="50" height="84" rx="10" fill="#dfb62d" stroke="#6e5710" stroke-width="3" />
            <rect x="13" y="42" width="36" height="40" rx="4" fill="#f7eed9" />
            <text x="31" y="70" text-anchor="middle" font-size="24">🍋</text>
          </g>
          <g transform="translate(705, 92)">
            <rect x="20" y="0" width="22" height="22" rx="3" fill="#c79e54" />
            <rect x="6" y="20" width="50" height="84" rx="10" fill="#3a9454" stroke="#1b4d29" stroke-width="3" />
            <rect x="13" y="42" width="36" height="40" rx="4" fill="#f7eed9" />
            <text x="31" y="70" text-anchor="middle" font-size="24">🍃</text>
          </g>
        </g>

        <rect x="260" y="302" width="600" height="24" rx="4" fill="#70472a" stroke="#2c1a0e" stroke-width="3" />
        <rect x="280" y="326" width="560" height="128" fill="#452b19" stroke="#24150b" stroke-width="3" />
        <g class="hotspot" data-action="cafe-coffee-pot">
          <rect x="690" y="246" width="58" height="56" rx="14" fill="#2e201a" stroke="#a6b6c2" stroke-width="3" />
          <rect x="698" y="266" width="42" height="30" rx="6" fill="#472414" />
          <path d="M 748 258 C 768 258 768 292 748 292" fill="none" stroke="#1c1512" stroke-width="6" />
        </g>
        ${
          hasCloth
            ? `
              <g class="hotspot" data-action="cafe-take-cloth">
                <path d="M 380 288 Q 415 268 465 278 L 482 300 Q 430 308 370 300 Z" fill="#d9edf7" stroke="#6994ab" stroke-width="2.5" />
                <path d="M 398 286 Q 430 278 460 286" fill="none" stroke="#9ec4d9" stroke-width="2" />
              </g>
            `
            : ""
        }
      `;
    } else if (viewId === "south") {
      const cleaned = state.flags.cardCleaned;
      body = `
        <g class="hotspot" data-action="cafe-poster">
          <rect x="355" y="64" width="250" height="145" rx="4" fill="#5e3e24" stroke="#29190d" stroke-width="4" />
          <rect x="370" y="78" width="220" height="117" fill="#efe2c3" />
          <text x="480" y="114" text-anchor="middle" fill="#6b2b20" font-size="18" font-weight="bold" letter-spacing="2">CAFE MIDNIGHT</text>
          <text x="480" y="144" text-anchor="middle" fill="#4f3926" font-size="13">SINCE 1978 — HAND DRIP</text>
          <text x="480" y="176" text-anchor="middle" fill="#825b34" font-size="22">☕  ✦  ☕</text>
        </g>
        <rect x="190" y="236" width="580" height="106" rx="14" fill="#732024" stroke="#3b0d10" stroke-width="4" />
        <rect x="180" y="330" width="600" height="60" rx="8" fill="#8c292e" stroke="#3b0d10" stroke-width="4" />
        <rect x="265" y="348" width="430" height="26" rx="6" fill="#6e4629" stroke="#2c1a0e" stroke-width="3" />
        <rect x="462" y="374" width="36" height="92" fill="#2e231c" />
        <g class="hotspot" data-action="cafe-table-card">
          <rect x="345" y="294" width="235" height="62" rx="6" fill="#f7eed8" stroke="#9e875f" stroke-width="3" />
          ${
            cleaned
              ? `
                <text x="462" y="314" text-anchor="middle" fill="#6b5130" font-size="11" font-weight="bold">ORDER CARD</text>
                <text x="462" y="344" text-anchor="middle" fill="#2b1e12" font-size="24" font-weight="bold">🍃 → 🍓 → 🍋 → 💧</text>
              `
              : `
                <text x="462" y="314" text-anchor="middle" fill="#9c8a6d" font-size="11">ORDER CARD</text>
                <ellipse cx="425" cy="332" rx="46" ry="20" fill="#4a2815" opacity="0.92" />
                <ellipse cx="485" cy="328" rx="54" ry="22" fill="#3d1f10" opacity="0.95" />
                <text x="462" y="336" text-anchor="middle" fill="#b8987b" font-size="12" font-weight="bold">コーヒーで汚れている…</text>
              `
          }
        </g>
      `;
    } else if (viewId === "west") {
      const registerOpened = state.flags.registerOpened;
      const keyAvailable = registerOpened && !state.flags.keyTaken;
      body = `
        <g class="hotspot" data-action="cafe-neon">
          <rect x="315" y="64" width="330" height="72" rx="12" fill="#171418" stroke="${powerOn ? "#ff9d5c" : "#443d45"}" stroke-width="4" />
          <text x="480" y="112" text-anchor="middle" fill="${powerOn ? "#ffcf7d" : "#4a434a"}" font-size="34" font-weight="bold" letter-spacing="8">COFFEE</text>
        </g>
        <rect x="275" y="340" width="410" height="24" rx="4" fill="#6b4427" stroke="#29180c" stroke-width="3" />
        <rect x="295" y="364" width="370" height="106" fill="#422918" stroke="#21140b" stroke-width="3" />
        <g class="${registerOpened ? "" : "hotspot"}" ${registerOpened ? "" : 'data-action="cafe-register"'}>
          <rect x="395" y="182" width="170" height="58" rx="6" fill="#3b4248" stroke="#1b1f22" stroke-width="3" />
          <rect x="411" y="196" width="138" height="30" rx="4" fill="${powerOn ? "#122419" : "#181a1c"}" />
          ${
            powerOn
              ? `
                <circle cx="440" cy="211" r="7" fill="${registerOpened ? "#47a863" : "#d94b43"}" />
                <circle cx="467" cy="211" r="7" fill="${registerOpened ? "#d94b43" : "#3b82d6"}" />
                <circle cx="494" cy="211" r="7" fill="#e8c23a" />
                <circle cx="521" cy="211" r="7" fill="${registerOpened ? "#3b82d6" : "#47a863"}" />
              `
              : `<text x="480" y="216" text-anchor="middle" fill="#525a61" font-size="13" font-family="monospace">NO POWER</text>`
          }
          <polygon points="368,240 592,240 612,306 348,306" fill="#4f5861" stroke="#1e2226" stroke-width="3" />
          <circle cx="418" cy="274" r="10" fill="#d94b43" />
          <circle cx="458" cy="274" r="10" fill="#3b82d6" />
          <circle cx="498" cy="274" r="10" fill="#e8c23a" />
          <circle cx="538" cy="274" r="10" fill="#47a863" />
          <rect x="348" y="306" width="264" height="36" rx="3" fill="#394047" stroke="#1b1f22" stroke-width="3" />
        </g>
        ${
          registerOpened
            ? `
              <rect x="364" y="336" width="232" height="58" rx="4" fill="#23282d" stroke="#5d6873" stroke-width="3" />
              <rect x="378" y="346" width="204" height="38" rx="2" fill="#13161a" />
              ${
                keyAvailable
                  ? `
                    <g class="hotspot" data-action="cafe-take-key">
                      <circle cx="445" cy="365" r="12" fill="none" stroke="#dce6f0" stroke-width="5" />
                      <rect x="456" y="362" width="54" height="6" rx="2" fill="#dce6f0" />
                      <rect x="488" y="368" width="6" height="10" fill="#dce6f0" />
                      <rect x="500" y="368" width="6" height="8" fill="#dce6f0" />
                      <rect x="404" y="357" width="28" height="16" rx="4" fill="#c7433a" stroke="#f0c878" stroke-width="1.5" />
                    </g>
                  `
                  : `<text x="480" y="370" text-anchor="middle" fill="#6b7680" font-size="13">引き出しは空だ</text>`
              }
            `
            : ""
        }
      `;
    }
    const dimOverlay = powerOn
      ? ""
      : `<rect x="0" y="0" width="960" height="540" fill="#090c16" opacity="0.22" pointer-events="none" />`;
    return wrapSvg(`cafe-${viewId}`, `${base}${body}${dimOverlay}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "cafe",
    difficultyId: "normal",
    number: "中級 01",
    title: "深夜のレトロ喫茶からの脱出",
    estimatedTime: "目安 4〜6分",
    summary: "閉店後の純喫茶に閉じ込められた。電源スイッチを入れ、汚れたカードと4色ボトルからレジを解錠しよう。",
    introMessage: "気づけば深夜の純喫茶に閉じ込められていた。店内は薄暗い。まずは周囲を調べてみよう。",
    clearMessage: "カランコロンとドアベルが鳴り、涼しい夜風が頬をなでた。<br />無事に「深夜のレトロ喫茶」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（入口ドアと黒板）" },
      { id: "east", label: "東の壁（カウンターと電源）" },
      { id: "south", label: "南の壁（ボックス席）" },
      { id: "west", label: "西の壁（レジスター）" },
    ],
    items: {
      wetCloth: {
        id: "wetCloth",
        name: "濡れ布巾",
        icon: "🧻",
        inspectHtml: `<h2>🧻 濡れ布巾</h2><p>湿り気のある清潔な布巾。こぼれたコーヒーのシミを拭き取れそうだ。</p>`,
      },
      cafeKey: {
        id: "cafeKey",
        name: "店のマスターキー",
        icon: "🔑",
        inspectHtml: `<h2>🔑 店のマスターキー</h2><p>レトロなタグの付いた銀色の鍵。北の入口ガラス扉を開けられそうだ。</p>`,
      },
    },
    createInitialFlags() {
      return { powerOn: false, clothTaken: false, cardCleaned: false, registerOpened: false, keyTaken: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!f.powerOn) return [{ title: "まず電源を入れよう", body: "東の壁（左側）の電源スイッチを押して店内とレジに通電させましょう。" }];
      if (!f.clothTaken) return [{ title: "汚れを拭くものを探そう", body: "東のカウンターの上にある「濡れ布巾」を拾ってみましょう。" }];
      if (!f.cardCleaned) return [{ title: "テーブルのカードを拭こう", body: "「濡れ布巾」を選択した状態で、南のテーブルの汚れたカードをクリックしましょう。" }];
      if (!f.registerOpened) return [{ title: "レジの4色カラーロック", body: "「🍃 → 🍓 → 🍋 → 💧」を東のボトルの色に変換すると「緑 → 赤 → 黄 → 青」です。" }];
      if (!f.keyTaken) return [{ title: "鍵を手に入れよう", body: "開いたレジの引き出しから「店のマスターキー」を拾いましょう。" }];
      return [{ title: "お店から脱出しよう", body: "「店のマスターキー」を選択して、北の入口ドアをクリックしましょう。" }];
    },
    renderScene: renderCafeScene,
    renderThumbnail() {
      const s = GAME_REGISTRY.createInitialState("cafe");
      s.flags.powerOn = true;
      return renderCafeScene("north", s);
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "cafe-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "cafeKey") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("cafeKey");
            ctx.sound.clear();
            ctx.setMessage("マスターキーで施錠を外した！カランコロンとドアベルが鳴り、扉が開いた！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("入口のガラス扉だ。外には夜の街が見えるが、しっかり鍵がかかっている。");
          }
          break;
        case "cafe-blackboard":
          ctx.sound.click();
          ctx.setMessage("黒板メモ：「レジの4色ロックの順番は『席のカード』のマーク順 ×『棚のボトル』の色。閉店時は東の電源を切ること」");
          break;
        case "cafe-power-switch":
          if (state.flags.powerOn) {
            ctx.sound.click();
            ctx.setMessage("店内の電源はすでに入っている。レジや照明が稼働している。");
          } else {
            state.flags.powerOn = true;
            ctx.sound.unlock();
            ctx.setMessage("カチン！電源スイッチをONにした！店内の明かりとネオンが灯り、レジにも通電したようだ！");
            ctx.render();
          }
          break;
        case "cafe-bottles":
          ctx.sound.click();
          ctx.setMessage("4本の色付きボトル：赤＝🍓、青＝💧、黄＝🍋、緑＝🍃 のマークが付いている。");
          break;
        case "cafe-coffee-pot":
          ctx.sound.click();
          ctx.setMessage("すっかり冷めてしまったコーヒーサーバーだ。");
          break;
        case "cafe-take-cloth":
          state.flags.clothTaken = true;
          ctx.addItem("wetCloth");
          ctx.setMessage("カウンターの上から「濡れ布巾」を手に入れた！");
          ctx.render();
          break;
        case "cafe-poster":
          ctx.sound.click();
          ctx.setMessage("「CAFE MIDNIGHT — SINCE 1978」と書かれたレトロなポスターだ。");
          break;
        case "cafe-table-card":
          if (state.flags.cardCleaned) {
            ctx.sound.click();
            ctx.setMessage("綺麗に拭いたオーダーカードに「🍃 → 🍓 → 🍋 → 💧」の順でマークが描かれている。");
          } else if (state.selectedItemId === "wetCloth") {
            state.flags.cardCleaned = true;
            ctx.removeItem("wetCloth");
            ctx.sound.unlock();
            ctx.setMessage("濡れ布巾でコーヒーのシミを拭き取った！「🍃 → 🍓 → 🍋 → 💧」のマークが現れた！");
            ctx.render();
          } else {
            ctx.sound.click();
            ctx.setMessage("テーブルのカードにコーヒーがこぼれて文字が読めない。濡れた布があれば拭き取れそうだ。");
          }
          break;
        case "cafe-neon":
          ctx.sound.click();
          ctx.setMessage(state.flags.powerOn ? "温かな琥珀色に輝く「COFFEE」のネオンサインだ。" : "「COFFEE」のネオンサイン。電源が切れていて消灯している。");
          break;
        case "cafe-register":
          if (!state.flags.powerOn) {
            ctx.sound.error();
            ctx.setMessage("レトロなレジスターだが、電源が入っていない。東の壁の電源スイッチを探そう。");
            return;
          }
          ctx.sound.click();
          ctx.openColorLock({
            title: "🎨 レジスターのカラーロック",
            description: "各ボタンを押して色を変え、正しい4色の順番に揃えて開けよう。",
            code: ["green", "red", "yellow", "blue"],
            onSuccess() {
              state.flags.registerOpened = true;
              ctx.setMessage("チーン！レジスターの引き出しが勢いよく開いた！");
              ctx.render();
            },
          });
          break;
        case "cafe-take-key":
          state.flags.keyTaken = true;
          ctx.addItem("cafeKey");
          ctx.setMessage("レジスターの引き出しから「店のマスターキー」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });
})();
