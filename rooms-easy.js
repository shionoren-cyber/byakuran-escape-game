/**
 * 初級（★☆☆）全5部屋モジュール
 * ---------------------------------------------------------
 * 1. 静かな書斎からの脱出（4桁数字テンキー）
 * 2. 放課後の教室からの脱出（黒板消し＆4桁数字テンキー）
 * 3. ガラス温室からの脱出（水やり開花＆4色カラーロック）
 * 4. 焼きたてパン屋からの脱出（オーブンミトン＆4文字英字ダイヤル）
 * 5. 星降る展望室からの脱出（望遠鏡レンズ＆4天体シンボルロック）
 */
(() => {
  const wrapSvg = (aria, inner) =>
    `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}">${inner}</svg>`;

  // =========================================================
  // 初級 01：静かな書斎からの脱出（study）
  // =========================================================
  function renderStudyScene(viewId, state) {
    const base = `
      <defs>
        <radialGradient id="studyRoomGlow" cx="50%" cy="22%" r="72%">
          <stop offset="0%" stop-color="#47382b" />
          <stop offset="65%" stop-color="#2c231c" />
          <stop offset="100%" stop-color="#1b1510" />
        </radialGradient>
        <linearGradient id="studyFloorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2f2218" />
          <stop offset="100%" stop-color="#1c140e" />
        </linearGradient>
        <linearGradient id="studyWoodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6c492f" />
          <stop offset="100%" stop-color="#482f1d" />
        </linearGradient>
        <linearGradient id="studyExitLight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fff8d6" />
          <stop offset="100%" stop-color="#f2c96d" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="url(#studyRoomGlow)" />
      <rect x="0" y="320" width="960" height="100" fill="#291f17" />
      <line x1="0" y1="320" x2="960" y2="320" stroke="#533f2e" stroke-width="4" />
      <line x1="0" y1="420" x2="960" y2="420" stroke="#16100b" stroke-width="4" />
      <rect x="0" y="420" width="960" height="120" fill="url(#studyFloorGrad)" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <rect x="355" y="75" width="250" height="350" rx="4" fill="#3a2719" stroke="#1e130c" stroke-width="4" />
        <g class="hotspot" data-action="study-door">
          ${
            unlocked
              ? `
                <rect x="372" y="92" width="216" height="330" fill="url(#studyExitLight)" />
                <polygon points="372,92 430,112 430,412 372,422" fill="#593a24" stroke="#2c1b0f" stroke-width="3" />
                <text x="505" y="265" text-anchor="middle" fill="#6b4b12" font-size="24" font-weight="bold">OPEN!</text>
              `
              : `
                <rect x="372" y="92" width="216" height="330" fill="url(#studyWoodGrad)" stroke="#2b1b10" stroke-width="3" />
                <rect x="396" y="116" width="168" height="118" rx="3" fill="none" stroke="#3c2515" stroke-width="4" />
                <rect x="396" y="256" width="168" height="138" rx="3" fill="none" stroke="#3c2515" stroke-width="4" />
                <rect x="542" y="242" width="24" height="58" rx="4" fill="#c79b42" stroke="#5a4114" stroke-width="2" />
                <circle cx="554" cy="258" r="8" fill="#e5bd67" stroke="#5a4114" stroke-width="2" />
                <circle cx="554" cy="280" r="4" fill="#21170d" />
              `
          }
        </g>
        <g class="hotspot" data-action="study-exit-sign">
          <rect x="430" y="34" width="100" height="30" rx="4" fill="#1f3b28" stroke="#6ea87d" stroke-width="2" />
          <text x="480" y="54" text-anchor="middle" fill="#bdf0c9" font-size="15" font-weight="bold" letter-spacing="3">EXIT</text>
        </g>
        <polygon points="330,435 630,435 675,510 285,510" fill="#5e2924" stroke="#8a4c3e" stroke-width="3" />
      `;
    } else if (viewId === "east") {
      const hasDriver = !state.flags.screwdriverTaken;
      body = `
        <g class="hotspot" data-action="study-clock">
          <circle cx="245" cy="165" r="76" fill="#4b321f" stroke="#22150c" stroke-width="5" />
          <circle cx="245" cy="165" r="64" fill="#f5ecd8" stroke="#c0a575" stroke-width="3" />
          <text x="245" y="121" text-anchor="middle" fill="#2c2117" font-size="17" font-weight="bold">12</text>
          <text x="294" y="171" text-anchor="middle" fill="#b3392e" font-size="18" font-weight="bold">3</text>
          <text x="245" y="218" text-anchor="middle" fill="#2c2117" font-size="17" font-weight="bold">6</text>
          <text x="196" y="171" text-anchor="middle" fill="#2c2117" font-size="17" font-weight="bold">9</text>
          <line x1="245" y1="165" x2="245" y2="124" stroke="#221912" stroke-width="4" stroke-linecap="round" />
          <line x1="245" y1="165" x2="278" y2="165" stroke="#b3392e" stroke-width="5.5" stroke-linecap="round" />
          <circle cx="245" cy="165" r="5" fill="#221912" />
        </g>
        <rect x="440" y="75" width="380" height="350" rx="4" fill="#4e3320" stroke="#23160d" stroke-width="4" />
        <rect x="458" y="95" width="344" height="90" fill="#2b1c12" />
        <rect x="458" y="200" width="344" height="92" fill="#2b1c12" />
        <rect x="458" y="308" width="344" height="96" fill="#2b1c12" />
        <g class="hotspot" data-action="study-books">
          <rect x="468" y="114" width="24" height="71" fill="#8b322c" />
          <rect x="495" y="122" width="20" height="63" fill="#2d4f6c" />
          <rect x="518" y="108" width="28" height="77" fill="#3b5e41" />
          <rect x="549" y="120" width="22" height="65" fill="#8e6c32" />
          <rect x="690" y="115" width="24" height="70" fill="#2f5a57" />
          <rect x="740" y="110" width="26" height="75" fill="#465775" />
          <rect x="470" y="216" width="26" height="76" fill="#3a4c6e" />
          <rect x="526" y="212" width="24" height="80" fill="#87382e" />
          <rect x="654" y="214" width="24" height="78" fill="#8a682e" />
        </g>
        ${
          hasDriver
            ? `
              <g class="hotspot" data-action="study-take-screwdriver">
                <rect x="572" y="378" width="44" height="16" rx="6" fill="#d95838" stroke="#662213" stroke-width="2" />
                <rect x="616" y="383" width="66" height="6" rx="2" fill="#cfd6dc" stroke="#69747d" stroke-width="1.5" />
                <polygon points="682,382 692,386 682,390" fill="#aeb8c0" />
                <circle cx="630" cy="386" r="46" fill="#f5d178" opacity="0.08" />
              </g>
            `
            : ""
        }
      `;
    } else if (viewId === "south") {
      const hasMemo = !state.flags.memoTaken;
      const panelOpened = state.flags.panelOpened;
      body = `
        <g class="hotspot" data-action="study-painting">
          <rect x="305" y="42" width="350" height="186" rx="4" fill="#8a6530" stroke="#473212" stroke-width="5" />
          <rect x="322" y="58" width="316" height="154" fill="#101a33" stroke="#d4af5a" stroke-width="2" />
          <circle cx="378" cy="108" r="22" fill="#f7e29c" />
          <circle cx="387" cy="102" r="19" fill="#101a33" />
          <text x="440" y="102" fill="#ffe270" font-size="26">★</text>
          <text x="505" y="90"  fill="#ffe270" font-size="22">★</text>
          <text x="575" y="112" fill="#ffe270" font-size="26">★</text>
          <text x="472" y="150" fill="#ffe270" font-size="24">★</text>
          <text x="546" y="164" fill="#ffe270" font-size="25">★</text>
          <polygon points="322,212 395,168 470,212" fill="#091021" />
          <polygon points="435,212 528,158 638,212" fill="#0b1329" />
        </g>
        <rect x="195" y="280" width="570" height="24" rx="3" fill="#6b472b" stroke="#2d1c10" stroke-width="3" />
        <rect x="215" y="304" width="160" height="146" fill="#4f331e" stroke="#26170d" stroke-width="3" />
        <rect x="585" y="304" width="160" height="146" fill="#4f331e" stroke="#26170d" stroke-width="3" />
        <rect x="600" y="318" width="130" height="50" fill="#5e3e26" stroke="#2b1a0e" stroke-width="2" />
        <circle cx="665" cy="343" r="6" fill="#d4aa55" />
        <g class="hotspot" data-action="study-desk-panel">
          ${
            panelOpened
              ? `
                <rect x="600" y="378" width="130" height="58" rx="3" fill="#1d1510" stroke="#856540" stroke-width="2" />
                <text x="665" y="421" text-anchor="middle" fill="#ff6b57" font-size="40" font-weight="bold" font-family="monospace">8</text>
              `
              : `
                <rect x="600" y="378" width="130" height="58" rx="3" fill="#777d82" stroke="#3c4145" stroke-width="3" />
                <circle cx="612" cy="390" r="4.5" fill="#b4bbc2" stroke="#3a3f44" stroke-width="1.5" />
                <circle cx="718" cy="390" r="4.5" fill="#b4bbc2" stroke="#3a3f44" stroke-width="1.5" />
                <circle cx="612" cy="424" r="4.5" fill="#b4bbc2" stroke="#3a3f44" stroke-width="1.5" />
                <circle cx="718" cy="424" r="4.5" fill="#b4bbc2" stroke="#3a3f44" stroke-width="1.5" />
                <text x="665" y="411" text-anchor="middle" fill="#2d3135" font-size="12" font-weight="bold">PLATE</text>
              `
          }
        </g>
        ${
          hasMemo
            ? `
              <g class="hotspot" data-action="study-take-memo">
                <polygon points="365,274 448,266 462,282 375,290" fill="#f3e5c3" stroke="#a68d5b" stroke-width="2" />
                <line x1="382" y1="276" x2="436" y2="271" stroke="#6f5a38" stroke-width="1.8" />
                <line x1="386" y1="282" x2="432" y2="278" stroke="#6f5a38" stroke-width="1.8" />
              </g>
            `
            : ""
        }
      `;
    } else if (viewId === "west") {
      const safeOpened = state.flags.safeOpened;
      const keyAvailable = safeOpened && !state.flags.keyTaken;
      body = `
        <g class="hotspot" data-action="study-lamp">
          <rect x="215" y="438" width="76" height="14" rx="4" fill="#4f3b22" />
          <rect x="248" y="185" width="10" height="255" fill="#705532" />
          <polygon points="205,195 301,195 282,126 224,126" fill="#e6c47a" stroke="#8a682e" stroke-width="3" />
        </g>
        <rect x="440" y="346" width="260" height="20" rx="3" fill="#5e3e26" stroke="#26170d" stroke-width="3" />
        <rect x="462" y="366" width="18" height="86" fill="#462d1b" />
        <rect x="660" y="366" width="18" height="86" fill="#462d1b" />
        <rect x="468" y="168" width="204" height="178" rx="8" fill="#384047" stroke="#1b2024" stroke-width="4" />
        ${
          safeOpened
            ? `
              <rect x="486" y="186" width="168" height="142" rx="4" fill="#181c20" stroke="#2c3339" stroke-width="3" />
              <rect x="672" y="180" width="56" height="154" rx="4" fill="#465059" stroke="#1b2024" stroke-width="3" />
              ${
                keyAvailable
                  ? `
                    <g class="hotspot" data-action="study-take-key">
                      <circle cx="545" cy="272" r="18" fill="none" stroke="#f0c254" stroke-width="7" />
                      <rect x="561" y="268" width="56" height="8" rx="3" fill="#f0c254" />
                      <rect x="596" y="276" width="7" height="14" rx="1" fill="#f0c254" />
                      <rect x="608" y="276" width="7" height="10" rx="1" fill="#f0c254" />
                    </g>
                  `
                  : `<text x="570" y="262" text-anchor="middle" fill="#6b7680" font-size="14">中身は空だ</text>`
              }
            `
            : `
              <g class="hotspot" data-action="study-safe">
                <rect x="484" y="184" width="172" height="146" rx="5" fill="#4b555e" stroke="#242a30" stroke-width="3" />
                <rect x="572" y="206" width="66" height="86" rx="4" fill="#23292e" stroke="#7d8a96" stroke-width="2" />
                <rect x="580" y="214" width="50" height="18" rx="2" fill="#102116" />
                <text x="605" y="227" text-anchor="middle" fill="#6be893" font-size="10" font-family="monospace">----</text>
                <circle cx="530" cy="256" r="22" fill="#2e353b" stroke="#9aa6b0" stroke-width="4" />
                <line x1="514" y1="256" x2="546" y2="256" stroke="#c3ced6" stroke-width="4" />
                <line x1="530" y1="240" x2="530" y2="272" stroke="#c3ced6" stroke-width="4" />
              </g>
            `
        }
      `;
    }
    return wrapSvg(`study-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "study",
    difficultyId: "easy",
    number: "初級 01",
    title: "静かな書斎からの脱出",
    estimatedTime: "目安 3〜5分",
    summary: "古い書斎に閉じ込められた。時計・絵画・机を調べて金庫の4桁暗証番号を解き明かそう。",
    introMessage: "見知らぬ書斎に閉じ込められてしまった。部屋を調べて脱出の手がかりを探そう。",
    clearMessage: "重い扉が開き、柔らかな朝の光が差し込んだ。<br />無事に「静かな書斎」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（脱出扉）" },
      { id: "east", label: "東の壁（本棚と時計）" },
      { id: "south", label: "南の壁（机と絵画）" },
      { id: "west", label: "西の壁（金庫）" },
    ],
    items: {
      memo: {
        id: "memo",
        name: "メモの切れ端",
        icon: "📜",
        inspectHtml: `
          <h2>📜 メモの切れ端</h2>
          <p>丁寧な万年筆の文字で、次のように記されている。</p>
          <div class="memo-paper">
            <strong>【金庫の暗証番号（4桁）】</strong>
            <ul>
              <li><strong>1〜2桁目：</strong>止まった時計の「時」（2桁）</li>
              <li><strong>3桁目：</strong>夜空の絵にある「星」の数</li>
              <li><strong>4桁目：</strong>机のプレートの裏に刻まれた数字</li>
            </ul>
          </div>
        `,
      },
      screwdriver: {
        id: "screwdriver",
        name: "ドライバー",
        icon: "🪛",
        inspectHtml: `<h2>🪛 プラスドライバー</h2><p>先端がしっかりした金属製のプラスドライバー。ネジで固定された場所に使えそうだ。</p>`,
      },
      brassKey: {
        id: "brassKey",
        name: "真鍮の鍵",
        icon: "🗝️",
        inspectHtml: `<h2>🗝️ 真鍮の鍵</h2><p>金庫の中から見つけた古い鍵。北の壁の脱出扉を開けられそうだ。</p>`,
      },
    },
    createInitialFlags() {
      return { memoTaken: false, screwdriverTaken: false, panelOpened: false, safeOpened: false, keyTaken: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!f.memoTaken) return [{ title: "南の壁を調べよう", body: "書斎机の上の「メモの切れ端」を拾って、インベントリで調べてみましょう。" }];
      if (!f.panelOpened) return [{ title: "机の金属プレートを外そう", body: "東の本棚下段にある「ドライバー」を使って、南の机のネジ留めプレートを外しましょう。" }];
      if (!f.safeOpened) return [{ title: "金庫の4桁番号", body: "時計（03）＋絵画の星の数（5）＋プレート裏の数字（8）＝「0358」です。" }];
      if (!f.keyTaken) return [{ title: "金庫から鍵を取ろう", body: "開いた金庫の中の「真鍮の鍵」をクリックして拾いましょう。" }];
      return [{ title: "いよいよ脱出！", body: "「真鍮の鍵」を選択した状態で、北の壁の扉をクリックしましょう。" }];
    },
    renderScene: renderStudyScene,
    renderThumbnail() {
      return renderStudyScene("north", GAME_REGISTRY.createInitialState("study"));
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "study-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "brassKey") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("brassKey");
            ctx.sound.clear();
            ctx.setMessage("真鍮の鍵がぴったり合った！重い扉がゆっくりと開いた！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("頑丈な木の扉だ。しっかりと鍵がかかっていて開かない。");
          }
          break;
        case "study-exit-sign":
          ctx.sound.click();
          ctx.setMessage("「EXIT」と書かれたプレート。この扉を開ければ外に出られそうだ。");
          break;
        case "study-clock":
          ctx.sound.click();
          ctx.setMessage("大きな掛け時計だ。ちょうど「3時」を指したまま止まっている。");
          break;
        case "study-books":
          ctx.sound.click();
          ctx.setMessage("古い洋書がぎっしり並んでいる。特に怪しい仕掛けはなさそうだ。");
          break;
        case "study-take-screwdriver":
          state.flags.screwdriverTaken = true;
          ctx.addItem("screwdriver");
          ctx.setMessage("本棚の下段から「ドライバー」を手に入れた！");
          ctx.render();
          break;
        case "study-painting":
          ctx.sound.click();
          ctx.setMessage("夜空の絵画だ。三日月のまわりに、金色に輝く星が5つくっきりと描かれている。");
          break;
        case "study-take-memo":
          state.flags.memoTaken = true;
          ctx.addItem("memo");
          ctx.setMessage("机の上から「メモの切れ端」を手に入れた！（インベントリの「調べる」で読めます）");
          ctx.render();
          break;
        case "study-desk-panel":
          if (state.flags.panelOpened) {
            ctx.sound.click();
            ctx.setMessage("外したプレートの奥に、赤い文字で「8」と刻まれている。");
          } else if (state.selectedItemId === "screwdriver") {
            state.flags.panelOpened = true;
            ctx.removeItem("screwdriver");
            ctx.sound.unlock();
            ctx.setMessage("ドライバーでネジを外した！中から赤い数字「8」が現れた！");
            ctx.render();
          } else {
            ctx.sound.click();
            ctx.setMessage("金属プレートが4つのネジで固定されている。工具があれば外せそうだ。");
          }
          break;
        case "study-lamp":
          ctx.sound.click();
          ctx.setMessage("温かな光を灯すスタンドライトだ。");
          break;
        case "study-safe":
          ctx.sound.click();
          ctx.openKeypad({
            title: "🔐 金庫の暗証番号（4桁）",
            description: "部屋のヒントをもとに、4桁の番号を入力しよう。",
            code: "0358",
            onSuccess() {
              state.flags.safeOpened = true;
              ctx.setMessage("ガチャリ！金庫のロックが解除され、扉が開いた！");
              ctx.render();
            },
          });
          break;
        case "study-take-key":
          state.flags.keyTaken = true;
          ctx.addItem("brassKey");
          ctx.setMessage("金庫の中から「真鍮の鍵」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });

  // =========================================================
  // 初級 02：放課後の教室からの脱出（classroom）
  // =========================================================
  function renderClassroomScene(viewId, state) {
    const base = `
      <defs>
        <linearGradient id="sunsetWall" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#5e3c2e" />
          <stop offset="60%" stop-color="#3c2824" />
          <stop offset="100%" stop-color="#251a19" />
        </linearGradient>
        <linearGradient id="sunsetSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#54335c" />
          <stop offset="45%" stop-color="#c95b3c" />
          <stop offset="100%" stop-color="#f2b259" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="url(#sunsetWall)" />
      <rect x="0" y="328" width="960" height="92" fill="#4b3526" />
      <line x1="0" y1="328" x2="960" y2="328" stroke="#7d5c42" stroke-width="4" />
      <rect x="0" y="420" width="960" height="120" fill="#3a281d" />
      <line x1="0" y1="420" x2="960" y2="420" stroke="#1f140d" stroke-width="4" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      const erased = state.flags.chalkErased;
      body = `
        <!-- 教室の引き戸 -->
        <rect x="90" y="88" width="215" height="332" fill="#4a3322" stroke="#22160e" stroke-width="4" />
        <g class="hotspot" data-action="class-door">
          ${
            unlocked
              ? `
                <rect x="104" y="102" width="187" height="316" fill="#f7c873" />
                <rect x="104" y="102" width="52" height="316" fill="#6b4a30" stroke="#2b1b10" stroke-width="3" />
                <text x="224" y="270" text-anchor="middle" fill="#663c12" font-size="22" font-weight="bold">OPEN!</text>
              `
              : `
                <rect x="104" y="102" width="187" height="316" fill="#704f35" stroke="#2b1b10" stroke-width="3" />
                <rect x="122" y="122" width="150" height="130" fill="#8ca8b8" opacity="0.42" stroke="#3c281a" stroke-width="4" />
                <line x1="122" y1="187" x2="272" y2="187" stroke="#3c281a" stroke-width="4" />
                <rect x="256" y="274" width="18" height="48" rx="3" fill="#c79e4a" stroke="#4f3a12" stroke-width="2" />
                <text x="197" y="162" text-anchor="middle" fill="#f5e6cc" font-size="14" font-weight="bold">3年2組 出口</text>
              `
          }
        </g>

        <!-- 黒板 -->
        <rect x="355" y="76" width="525" height="236" rx="4" fill="#6e4b2e" stroke="#2e1d11" stroke-width="4" />
        <rect x="372" y="92" width="491" height="204" fill="#1d4030" />
        <!-- 黒板の文字（ヒント） -->
        <g class="hotspot" data-action="class-blackboard-hint">
          <text x="530" y="132" text-anchor="middle" fill="#f2f0e6" font-size="18" font-weight="bold">【先生の箱の番号（4桁）】</text>
          <text x="530" y="168" text-anchor="middle" fill="#e6ebd8" font-size="15">①②：カレンダーの赤丸の日（2桁）</text>
          <text x="530" y="200" text-anchor="middle" fill="#e6ebd8" font-size="15">③　：夕焼け窓の「鳥」の数</text>
          <text x="530" y="232" text-anchor="middle" fill="#ffd875" font-size="15">④　：右のチョークを消した数字</text>
        </g>

        <!-- チョークで汚れたエリア（黒板消しで消すと 7 が出る） -->
        <g class="hotspot" data-action="class-chalk-smudge">
          ${
            erased
              ? `
                <rect x="720" y="148" width="110" height="106" rx="6" fill="#163326" stroke="#4f7a65" stroke-width="2" stroke-dasharray="4 4" />
                <text x="775" y="218" text-anchor="middle" fill="#ff8478" font-size="56" font-weight="bold">7</text>
              `
              : `
                <ellipse cx="775" cy="198" rx="56" ry="44" fill="#dfe6e1" opacity="0.82" />
                <ellipse cx="760" cy="188" rx="38" ry="26" fill="#ffffff" opacity="0.72" />
                <text x="775" y="204" text-anchor="middle" fill="#46574f" font-size="13" font-weight="bold">チョーク汚れ</text>
              `
          }
        </g>
        <!-- チョーク受け -->
        <rect x="362" y="308" width="510" height="12" fill="#825a38" />
      `;
    } else if (viewId === "east") {
      const hasEraser = !state.flags.eraserTaken;
      body = `
        <!-- 夕焼けの大きな窓（鳥が4羽） -->
        <g class="hotspot" data-action="class-window">
          <rect x="130" y="64" width="430" height="236" rx="4" fill="#4f3624" stroke="#24160e" stroke-width="5" />
          <rect x="148" y="82" width="394" height="200" fill="url(#sunsetSky)" />
          <!-- 夕日 -->
          <circle cx="345" cy="242" r="46" fill="#ffe28a" opacity="0.92" />
          <!-- 飛んでいる4羽の鳥 -->
          <path d="M 205 130 Q 218 116 230 130 Q 242 116 255 130" fill="none" stroke="#24141c" stroke-width="4" stroke-linecap="round" />
          <path d="M 285 112 Q 297 98 308 112 Q 320 98 332 112" fill="none" stroke="#24141c" stroke-width="4" stroke-linecap="round" />
          <path d="M 382 146 Q 394 132 406 146 Q 418 132 430 146" fill="none" stroke="#24141c" stroke-width="4" stroke-linecap="round" />
          <path d="M 452 118 Q 464 104 476 118 Q 488 104 500 118" fill="none" stroke="#24141c" stroke-width="4" stroke-linecap="round" />
          <!-- 窓枠 -->
          <line x1="345" y1="82" x2="345" y2="282" stroke="#4f3624" stroke-width="8" />
          <line x1="148" y1="184" x2="542" y2="184" stroke="#4f3624" stroke-width="6" />
        </g>

        <!-- 掃除・備品棚 -->
        <rect x="640" y="138" width="210" height="284" rx="4" fill="#5e422c" stroke="#291a0f" stroke-width="4" />
        <rect x="658" y="160" width="174" height="110" fill="#2d1e14" />
        <rect x="658" y="290" width="174" height="112" fill="#2d1e14" />
        <text x="745" y="154" text-anchor="middle" fill="#e6cfa3" font-size="12" font-weight="bold">備品棚</text>

        ${
          hasEraser
            ? `
              <!-- 黒板消し -->
              <g class="hotspot" data-action="class-take-eraser">
                <rect x="698" y="224" width="96" height="22" rx="4" fill="#d97236" stroke="#662f10" stroke-width="2" />
                <rect x="698" y="244" width="96" height="20" rx="2" fill="#3a454d" stroke="#1b2126" stroke-width="2" />
                <rect x="720" y="216" width="52" height="10" rx="3" fill="#b85821" />
                <circle cx="746" cy="242" r="48" fill="#ffd98a" opacity="0.09" />
              </g>
            `
            : `<text x="745" y="224" text-anchor="middle" fill="#7d6a58" font-size="13">空いている</text>`
        }
      `;
    } else if (viewId === "south") {
      body = `
        <!-- 後ろの掲示板＆カレンダー -->
        <rect x="180" y="68" width="600" height="210" rx="6" fill="#6b4b2e" stroke="#2c1d10" stroke-width="4" />
        <rect x="198" y="84" width="564" height="178" fill="#3d5243" />

        <!-- 学級目標の紙 -->
        <g class="hotspot" data-action="class-poster">
          <rect x="225" y="106" width="230" height="134" rx="3" fill="#f5eedc" stroke="#c2b495" stroke-width="2" />
          <text x="340" y="142" text-anchor="middle" fill="#2d261e" font-size="16" font-weight="bold">学級目標</text>
          <text x="340" y="182" text-anchor="middle" fill="#4f3d2d" font-size="22" font-weight="bold">「よく見て考えよう」</text>
          <text x="340" y="218" text-anchor="middle" fill="#827260" font-size="12">3年2組 一同</text>
        </g>

        <!-- カレンダー（12日に赤丸） -->
        <g class="hotspot" data-action="class-calendar">
          <rect x="520" y="102" width="195" height="142" rx="4" fill="#fbf7ee" stroke="#bda986" stroke-width="2" />
          <rect x="520" y="102" width="195" height="32" rx="4" fill="#b84239" />
          <text x="617" y="123" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold">OCTOBER</text>
          <text x="556" y="164" text-anchor="middle" fill="#444" font-size="15">10</text>
          <text x="598" y="164" text-anchor="middle" fill="#444" font-size="15">11</text>
          <circle cx="640" cy="158" r="18" fill="none" stroke="#d9382e" stroke-width="4" />
          <text x="640" y="164" text-anchor="middle" fill="#c72b22" font-size="17" font-weight="bold">12</text>
          <text x="682" y="164" text-anchor="middle" fill="#444" font-size="15">13</text>
          <text x="556" y="206" text-anchor="middle" fill="#666" font-size="15">17</text>
          <text x="598" y="206" text-anchor="middle" fill="#666" font-size="15">18</text>
          <text x="640" y="206" text-anchor="middle" fill="#666" font-size="15">19</text>
          <text x="682" y="206" text-anchor="middle" fill="#666" font-size="15">20</text>
        </g>

        <!-- 教室の机（装飾） -->
        <rect x="260" y="346" width="180" height="16" rx="3" fill="#8f6743" stroke="#3a2718" stroke-width="2" />
        <rect x="280" y="362" width="10" height="90" fill="#5e666e" />
        <rect x="410" y="362" width="10" height="90" fill="#5e666e" />
        <rect x="520" y="346" width="180" height="16" rx="3" fill="#8f6743" stroke="#3a2718" stroke-width="2" />
        <rect x="540" y="362" width="10" height="90" fill="#5e666e" />
        <rect x="670" y="362" width="10" height="90" fill="#5e666e" />
      `;
    } else if (viewId === "west") {
      const boxOpened = state.flags.boxOpened;
      const keyAvailable = boxOpened && !state.flags.keyTaken;
      body = `
        <!-- 教卓 -->
        <rect x="290" y="316" width="380" height="22" rx="4" fill="#7c5636" stroke="#301f12" stroke-width="3" />
        <rect x="312" y="338" width="336" height="122" fill="#593c24" stroke="#291a0e" stroke-width="3" />

        <!-- 教卓の上の先生の鍵付き箱 -->
        ${
          boxOpened
            ? `
              <rect x="392" y="202" width="176" height="114" rx="6" fill="#2c3338" stroke="#181c1f" stroke-width="3" />
              <rect x="406" y="218" width="148" height="82" rx="4" fill="#14181c" />
              <polygon points="392,202 414,158 590,158 568,202" fill="#46525c" stroke="#1c2226" stroke-width="3" />
              ${
                keyAvailable
                  ? `
                    <g class="hotspot" data-action="class-take-key">
                      <circle cx="456" cy="260" r="14" fill="none" stroke="#f0c859" stroke-width="6" />
                      <rect x="468" y="256" width="52" height="7" rx="2" fill="#f0c859" />
                      <rect x="498" y="263" width="6" height="12" fill="#f0c859" />
                      <rect x="510" y="263" width="6" height="9" fill="#f0c859" />
                    </g>
                  `
                  : `<text x="480" y="264" text-anchor="middle" fill="#6f7a82" font-size="13">箱は空だ</text>`
              }
            `
            : `
              <g class="hotspot" data-action="class-teacher-box">
                <rect x="392" y="202" width="176" height="114" rx="6" fill="#46525c" stroke="#1b2024" stroke-width="4" />
                <rect x="418" y="220" width="124" height="28" rx="4" fill="#18221c" stroke="#7c8b96" stroke-width="2" />
                <text x="480" y="239" text-anchor="middle" fill="#77eb9c" font-size="14" font-family="monospace">----</text>
                <text x="480" y="280" text-anchor="middle" fill="#dce5eb" font-size="14" font-weight="bold">先生の貴重品箱</text>
                <text x="480" y="300" text-anchor="middle" fill="#a5b4bf" font-size="11">4桁の番号を入力</text>
              </g>
            `
        }
      `;
    }
    return wrapSvg(`classroom-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "classroom",
    difficultyId: "easy",
    number: "初級 02",
    title: "放課後の教室からの脱出",
    estimatedTime: "目安 3〜5分",
    summary: "夕焼けが差し込む放課後の教室。黒板の汚れを消し、窓やカレンダーのヒントから先生の箱を開けよう。",
    introMessage: "気づけば放課後の教室にひとり取り残されていた。出口の引き戸には鍵がかかっているようだ。",
    clearMessage: "ガラガラと引き戸が開き、夕焼け色の廊下へ飛び出した！<br />無事に「放課後の教室」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（黒板と出口）" },
      { id: "east", label: "東の壁（夕焼け窓と備品棚）" },
      { id: "south", label: "南の壁（掲示板とカレンダー）" },
      { id: "west", label: "西の壁（教卓）" },
    ],
    items: {
      eraser: {
        id: "eraser",
        name: "黒板消し",
        icon: "🧽",
        inspectHtml: `<h2>🧽 黒板消し</h2><p>チョークの粉を拭き取れる定番の黒板消し。黒板に怪しい汚れがないか探してみよう。</p>`,
      },
      classKey: {
        id: "classKey",
        name: "教室の鍵",
        icon: "🔑",
        inspectHtml: `<h2>🔑 教室の鍵</h2><p>「3年2組」の札が付いた鍵。北の壁の引き戸を開けられそうだ。</p>`,
      },
    },
    createInitialFlags() {
      return { eraserTaken: false, chalkErased: false, boxOpened: false, keyTaken: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!f.eraserTaken) return [{ title: "東の備品棚を調べよう", body: "東の壁の備品棚に「黒板消し」が置かれています。拾ってみましょう。" }];
      if (!f.chalkErased) return [{ title: "黒板の汚れを消そう", body: "「黒板消し」を選択した状態で、北の黒板の右側にある白いチョーク汚れをクリックしましょう。" }];
      if (!f.boxOpened) return [{ title: "先生の箱の4桁番号", body: "カレンダーの赤丸（12）＋夕焼け窓の鳥の数（4）＋黒板の隠し数字（7）＝「1247」を西の教卓の箱に入力しましょう。" }];
      if (!f.keyTaken) return [{ title: "鍵を取り出そう", body: "開いた箱の中にある「教室の鍵」をクリックして手に入れましょう。" }];
      return [{ title: "出口から脱出しよう", body: "「教室の鍵」を選択した状態で、北の壁の引き戸をクリックしましょう。" }];
    },
    renderScene: renderClassroomScene,
    renderThumbnail() {
      return renderClassroomScene("east", GAME_REGISTRY.createInitialState("classroom"));
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "class-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "classKey") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("classKey");
            ctx.sound.clear();
            ctx.setMessage("カチャリ！教室の鍵が開き、引き戸がスムーズに開いた！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("教室の引き戸だ。鍵がかかっていてびくともしない。");
          }
          break;
        case "class-blackboard-hint":
          ctx.sound.click();
          ctx.setMessage("黒板に番号のヒントが書いてある：「①②カレンダーの赤丸、③窓の鳥の数、④右のチョークを消した数字」");
          break;
        case "class-chalk-smudge":
          if (state.flags.chalkErased) {
            ctx.sound.click();
            ctx.setMessage("汚れの下から現れた赤い数字は「7」だ。");
          } else if (state.selectedItemId === "eraser") {
            state.flags.chalkErased = true;
            ctx.removeItem("eraser");
            ctx.sound.unlock();
            ctx.setMessage("黒板消しで白い汚れを拭き取った！中から赤い数字「7」が現れた！");
            ctx.render();
          } else {
            ctx.sound.click();
            ctx.setMessage("チョークの粉でべったり塗りつぶされている。黒板消しがあれば消せそうだ。");
          }
          break;
        case "class-window":
          ctx.sound.click();
          ctx.setMessage("美しい夕焼け空だ。よく見ると、シルエットの鳥が「4羽」飛んでいる。");
          break;
        case "class-take-eraser":
          state.flags.eraserTaken = true;
          ctx.addItem("eraser");
          ctx.setMessage("備品棚から「黒板消し」を手に入れた！");
          ctx.render();
          break;
        case "class-poster":
          ctx.sound.click();
          ctx.setMessage("学級目標「よく見て考えよう」。脱出ゲームにもぴったりな言葉だ。");
          break;
        case "class-calendar":
          ctx.sound.click();
          ctx.setMessage("10月のカレンダー。「12」の日付に大きく赤い丸がついている。");
          break;
        case "class-teacher-box":
          ctx.sound.click();
          ctx.openKeypad({
            title: "🔐 先生の貴重品箱（4桁）",
            description: "黒板のヒントをもとに、4桁の番号を入力しよう。",
            code: "1247",
            onSuccess() {
              state.flags.boxOpened = true;
              ctx.setMessage("カチャッ！先生の貴重品箱が開いた！");
              ctx.render();
            },
          });
          break;
        case "class-take-key":
          state.flags.keyTaken = true;
          ctx.addItem("classKey");
          ctx.setMessage("箱の中から「教室の鍵」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });

  // =========================================================
  // 初級 03：ガラス温室からの脱出（greenhouse）
  // =========================================================
  function renderGreenhouseScene(viewId, state) {
    const base = `
      <defs>
        <linearGradient id="glassSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1c403c" />
          <stop offset="55%" stop-color="#295c50" />
          <stop offset="100%" stop-color="#1e3d34" />
        </linearGradient>
      </defs>
      <!-- ガラス温室の骨組み＆外光 -->
      <rect x="0" y="0" width="960" height="420" fill="url(#glassSky)" />
      <line x1="160" y1="0" x2="160" y2="420" stroke="#7fb3a6" stroke-width="5" opacity="0.35" />
      <line x1="320" y1="0" x2="320" y2="420" stroke="#7fb3a6" stroke-width="5" opacity="0.35" />
      <line x1="480" y1="0" x2="480" y2="420" stroke="#7fb3a6" stroke-width="5" opacity="0.35" />
      <line x1="640" y1="0" x2="640" y2="420" stroke="#7fb3a6" stroke-width="5" opacity="0.35" />
      <line x1="800" y1="0" x2="800" y2="420" stroke="#7fb3a6" stroke-width="5" opacity="0.35" />
      <line x1="0" y1="150" x2="960" y2="150" stroke="#7fb3a6" stroke-width="4" opacity="0.28" />
      <rect x="0" y="340" width="960" height="80" fill="#3a4540" />
      <rect x="0" y="420" width="960" height="120" fill="#2c3330" />
      <line x1="0" y1="420" x2="960" y2="420" stroke="#1b211f" stroke-width="4" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <!-- ガラスのアーチ扉 -->
        <path d="M 355 420 L 355 170 A 125 110 0 0 1 605 170 L 605 420 Z" fill="#2b453e" stroke="#a6cfc4" stroke-width="6" />
        <g class="hotspot" data-action="green-door">
          ${
            unlocked
              ? `
                <path d="M 372 418 L 372 175 A 108 94 0 0 1 588 175 L 588 418 Z" fill="#d9f7dc" />
                <text x="480" y="268" text-anchor="middle" fill="#1e5c37" font-size="26" font-weight="bold">OPEN!</text>
              `
              : `
                <path d="M 372 418 L 372 175 A 108 94 0 0 1 588 175 L 588 418 Z" fill="#3b786a" opacity="0.65" stroke="#cde8e0" stroke-width="3" />
                <line x1="480" y1="82" x2="480" y2="418" stroke="#cde8e0" stroke-width="5" />
                <rect x="454" y="252" width="52" height="44" rx="6" fill="#d4a74a" stroke="#5e4414" stroke-width="3" />
                <circle cx="480" cy="274" r="6" fill="#2b1e0a" />
              `
          }
        </g>

        <!-- 木製の案内看板 -->
        <g class="hotspot" data-action="green-sign">
          <rect x="660" y="236" width="215" height="114" rx="6" fill="#6b4b2e" stroke="#2d1e10" stroke-width="4" />
          <rect x="758" y="350" width="18" height="84" fill="#4f351f" />
          <text x="767" y="268" text-anchor="middle" fill="#ffe699" font-size="15" font-weight="bold">🌿 温室メモ 🌿</text>
          <text x="767" y="298" text-anchor="middle" fill="#f5efe2" font-size="13">園芸ボックスの4色ロックは</text>
          <text x="767" y="324" text-anchor="middle" fill="#a8f5be" font-size="14" font-weight="bold">南の花を「背の低い順」に！</text>
        </g>
      `;
    } else if (viewId === "east") {
      const hasCan = !state.flags.canTaken;
      body = `
        <!-- 鉢植え棚 -->
        <rect x="210" y="260" width="540" height="22" rx="4" fill="#704d30" stroke="#2e1d10" stroke-width="3" />
        <rect x="235" y="282" width="20" height="148" fill="#523721" />
        <rect x="705" y="282" width="20" height="148" fill="#523721" />

        <!-- 観葉植物の鉢（装飾） -->
        <g class="hotspot" data-action="green-pots">
          <polygon points="270,260 330,260 318,210 282,210" fill="#a85538" stroke="#522616" stroke-width="2" />
          <ellipse cx="300" cy="194" rx="34" ry="22" fill="#469658" />
          <polygon points="620,260 680,260 668,210 632,210" fill="#a85538" stroke="#522616" stroke-width="2" />
          <ellipse cx="650" cy="188" rx="30" ry="28" fill="#3a804b" />
        </g>

        ${
          hasCan
            ? `
              <!-- 水の入ったじょうろ -->
              <g class="hotspot" data-action="green-take-can">
                <rect x="445" y="192" width="84" height="66" rx="10" fill="#4aa1c9" stroke="#1c4b61" stroke-width="3" />
                <!-- 注ぎ口 -->
                <polygon points="445,232 390,192 398,182 445,216" fill="#4aa1c9" stroke="#1c4b61" stroke-width="2.5" />
                <ellipse cx="390" cy="186" rx="10" ry="14" fill="#7cc9eb" stroke="#1c4b61" stroke-width="2" />
                <!-- 持ち手 -->
                <path d="M 529 204 C 560 204 560 248 529 248" fill="none" stroke="#2d6e8c" stroke-width="8" />
                <text x="487" y="232" text-anchor="middle" fill="#e8f9ff" font-size="13" font-weight="bold">WATER</text>
              </g>
            `
            : `<text x="480" y="238" text-anchor="middle" fill="#9bc2b8" font-size="14">じょうろを拾った</text>`
        }
      `;
    } else if (viewId === "south") {
      const bloomed = state.flags.roseBloomed;
      body = `
        <!-- 4つの花壇（背の低い順に：青(小) → 黄(中) → 緑(大) → 赤バラ(特大・水やり開花)） -->
        <rect x="130" y="346" width="700" height="84" rx="6" fill="#5e3d28" stroke="#2e1c11" stroke-width="4" />
        <rect x="148" y="358" width="664" height="24" fill="#382417" />

        <!-- 1番目：青（一番低い） -->
        <g class="hotspot" data-action="green-flowers">
          <line x1="230" y1="364" x2="230" y2="308" stroke="#3c8c4a" stroke-width="6" />
          <circle cx="230" cy="296" r="22" fill="#3b82d6" stroke="#c7e2ff" stroke-width="3" />
          <circle cx="230" cy="296" r="8" fill="#ffe680" />
          <text x="230" y="405" text-anchor="middle" fill="#b8d9ff" font-size="14" font-weight="bold">青（低）</text>

          <!-- 2番目：黄（2番目に低い） -->
          <line x1="395" y1="364" x2="395" y2="254" stroke="#3c8c4a" stroke-width="6" />
          <circle cx="395" cy="238" r="26" fill="#e8c23a" stroke="#fff3ba" stroke-width="3" />
          <circle cx="395" cy="238" r="10" fill="#8f5c1a" />
          <text x="395" y="405" text-anchor="middle" fill="#ffe899" font-size="14" font-weight="bold">黄</text>

          <!-- 3番目：緑（3番目） -->
          <line x1="560" y1="364" x2="560" y2="196" stroke="#2e733b" stroke-width="8" />
          <ellipse cx="560" cy="182" rx="34" ry="26" fill="#47a863" stroke="#baf5c9" stroke-width="3" />
          <ellipse cx="536" cy="240" rx="22" ry="12" fill="#47a863" />
          <ellipse cx="584" cy="222" rx="22" ry="12" fill="#47a863" />
          <text x="560" y="405" text-anchor="middle" fill="#a8f5be" font-size="14" font-weight="bold">緑</text>
        </g>

        <!-- 4番目：一番背が高い花（水やり前はつぼみ、じょうろで真っ赤なバラが開花！） -->
        <g class="hotspot" data-action="green-bud">
          <line x1="725" y1="364" x2="725" y2="128" stroke="#2f703a" stroke-width="8" />
          <ellipse cx="700" cy="252" rx="22" ry="11" fill="#3d8c4b" />
          <ellipse cx="750" cy="212" rx="22" ry="11" fill="#3d8c4b" />
          ${
            bloomed
              ? `
                <circle cx="725" cy="112" r="36" fill="#d94b43" stroke="#ffb8b3" stroke-width="4" />
                <circle cx="725" cy="112" r="20" fill="#b52d26" />
                <circle cx="725" cy="112" r="8" fill="#ff9e96" />
                <text x="725" y="405" text-anchor="middle" fill="#ffb3ad" font-size="14" font-weight="bold">赤（高）</text>
              `
              : `
                <path d="M 707 132 Q 725 82 743 132 Z" fill="#5b7553" stroke="#99b591" stroke-width="3" />
                <text x="725" y="405" text-anchor="middle" fill="#c7d4cc" font-size="13">乾いたつぼみ（高）</text>
              `
          }
        </g>
      `;
    } else if (viewId === "west") {
      const boxOpened = state.flags.boxOpened;
      const keyAvailable = boxOpened && !state.flags.keyTaken;
      body = `
        <!-- 園芸作業台 -->
        <rect x="255" y="330" width="450" height="24" rx="4" fill="#704d30" stroke="#2e1d10" stroke-width="3" />
        <rect x="280" y="354" width="22" height="106" fill="#4f351f" />
        <rect x="658" y="354" width="22" height="106" fill="#4f351f" />

        <!-- 園芸ツールボックス（4色カラーロック） -->
        ${
          boxOpened
            ? `
              <rect x="372" y="206" width="216" height="124" rx="8" fill="#2c5241" stroke="#142b21" stroke-width="4" />
              <rect x="390" y="224" width="180" height="88" rx="4" fill="#13241c" />
              ${
                keyAvailable
                  ? `
                    <g class="hotspot" data-action="green-take-key">
                      <circle cx="448" cy="268" r="15" fill="none" stroke="#f0c859" stroke-width="6" />
                      <rect x="462" y="264" width="54" height="7" rx="2" fill="#f0c859" />
                      <rect x="494" y="271" width="6" height="12" fill="#f0c859" />
                      <rect x="506" y="271" width="6" height="9" fill="#f0c859" />
                    </g>
                  `
                  : `<text x="480" y="272" text-anchor="middle" fill="#6f9484" font-size="13">中身は空だ</text>`
              }
            `
            : `
              <g class="hotspot" data-action="green-box">
                <rect x="372" y="206" width="216" height="124" rx="8" fill="#356952" stroke="#163024" stroke-width="4" />
                <rect x="406" y="232" width="148" height="44" rx="6" fill="#1b2e25" stroke="#8dc2aa" stroke-width="2" />
                <circle cx="430" cy="254" r="10" fill="#d94b43" />
                <circle cx="463" cy="254" r="10" fill="#3b82d6" />
                <circle cx="497" cy="254" r="10" fill="#e8c23a" />
                <circle cx="530" cy="254" r="10" fill="#47a863" />
                <text x="480" y="306" text-anchor="middle" fill="#d9f2e6" font-size="13" font-weight="bold">園芸ボックス（4色ロック）</text>
              </g>
            `
        }
      `;
    }
    return wrapSvg(`greenhouse-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "greenhouse",
    difficultyId: "easy",
    number: "初級 03",
    title: "ガラス温室からの脱出",
    estimatedTime: "目安 3〜5分",
    summary: "緑あふれるガラス温室。乾いたつぼみに水をあげて花を咲かせ、4色カラーロックを解除しよう。",
    introMessage: "穏やかなガラス温室に閉じ込められた。ツタの絡まるアーチ扉には南京錠がかかっている。",
    clearMessage: "南京錠が外れ、爽やかな風がガラス扉の向こうから吹き込んだ！<br />無事に「ガラス温室」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（ガラス扉と看板）" },
      { id: "east", label: "東の壁（鉢植え棚）" },
      { id: "south", label: "南の壁（4つの花壇）" },
      { id: "west", label: "西の壁（作業台）" },
    ],
    items: {
      wateringCan: {
        id: "wateringCan",
        name: "じょうろ",
        icon: "🚿",
        inspectHtml: `<h2>🚿 水の入ったじょうろ</h2><p>冷たい水がたっぷり入っている。乾いたつぼみにあげれば花が咲きそうだ。</p>`,
      },
      greenKey: {
        id: "greenKey",
        name: "温室の鍵",
        icon: "🗝️",
        inspectHtml: `<h2>🗝️ 温室の鍵</h2><p>葉っぱの形に細工された鍵。北のガラス扉の南京錠を開けられそうだ。</p>`,
      },
    },
    createInitialFlags() {
      return { canTaken: false, roseBloomed: false, boxOpened: false, keyTaken: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!f.canTaken) return [{ title: "水やり道具を探そう", body: "東の壁の鉢植え棚に「じょうろ」が置いてあります。拾ってみましょう。" }];
      if (!f.roseBloomed) return [{ title: "つぼみに水をあげよう", body: "「じょうろ」を選択して、南の花壇の一番高い「乾いたつぼみ」をクリックしましょう。" }];
      if (!f.boxOpened) return [{ title: "4色ロックの順番", body: "南の花を背の低い順に並べると「青 → 黄 → 緑 → 赤」になります。西の園芸ボックスへ入力しましょう。" }];
      if (!f.keyTaken) return [{ title: "鍵を手に入れよう", body: "開いた園芸ボックスの中から「温室の鍵」を拾いましょう。" }];
      return [{ title: "ガラス扉を開けよう", body: "「温室の鍵」を選択した状態で、北の壁のガラス扉をクリックしましょう。" }];
    },
    renderScene: renderGreenhouseScene,
    renderThumbnail() {
      const s = GAME_REGISTRY.createInitialState("greenhouse");
      s.flags.roseBloomed = true;
      return renderGreenhouseScene("south", s);
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "green-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "greenKey") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("greenKey");
            ctx.sound.clear();
            ctx.setMessage("カチャン！南京錠が外れ、ガラスのアーチ扉が開いた！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("ガラスの扉には大きな南京錠がかかっている。鍵を探そう。");
          }
          break;
        case "green-sign":
          ctx.sound.click();
          ctx.setMessage("看板のメモ：「園芸ボックスの4色ロックは、南の花を『背の低い順』に並べた色！」");
          break;
        case "green-pots":
          ctx.sound.click();
          ctx.setMessage("元気よく育った観葉植物の鉢植えが並んでいる。");
          break;
        case "green-take-can":
          state.flags.canTaken = true;
          ctx.addItem("wateringCan");
          ctx.setMessage("棚の上から「水の入ったじょうろ」を手に入れた！");
          ctx.render();
          break;
        case "green-flowers":
          ctx.sound.click();
          ctx.setMessage("背の低い順に「青（低）」「黄」「緑」の植物が並んでいる。右端が一番背が高い。");
          break;
        case "green-bud":
          if (state.flags.roseBloomed) {
            ctx.sound.click();
            ctx.setMessage("一番背の高い位置に、鮮やかな「赤」のバラが満開に咲いている！");
          } else if (state.selectedItemId === "wateringCan") {
            state.flags.roseBloomed = true;
            ctx.removeItem("wateringCan");
            ctx.sound.unlock();
            ctx.setMessage("じょうろで水をあげると、つぼみが一気に開き、真っ「赤」なバラが咲いた！");
            ctx.render();
          } else {
            ctx.sound.click();
            ctx.setMessage("一番背が高い鉢だが、土が乾いてつぼみのままだ。水をあげれば何色の花か分かりそうだ。");
          }
          break;
        case "green-box":
          ctx.sound.click();
          ctx.openColorLock({
            title: "🎨 園芸ボックス（4色ロック）",
            description: "南の花を「背の低い順」に並べた4色をセットしよう。",
            code: ["blue", "yellow", "green", "red"],
            onSuccess() {
              state.flags.boxOpened = true;
              ctx.setMessage("パチン！園芸ボックスのロックが外れて開いた！");
              ctx.render();
            },
          });
          break;
        case "green-take-key":
          state.flags.keyTaken = true;
          ctx.addItem("greenKey");
          ctx.setMessage("園芸ボックスから「温室の鍵」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });

  // =========================================================
  // 初級 04：焼きたてパン屋からの脱出（bakery）
  // =========================================================
  function renderBakeryScene(viewId, state) {
    const base = `
      <defs>
        <linearGradient id="bakeryWall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5e4431" />
          <stop offset="100%" stop-color="#3b291d" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="url(#bakeryWall)" />
      <!-- ストライプ装飾 -->
      <rect x="0" y="0" width="960" height="36" fill="#9c3f36" />
      <rect x="0" y="328" width="960" height="92" fill="#4a3120" />
      <rect x="0" y="420" width="960" height="120" fill="#2e2017" />
      <line x1="0" y1="420" x2="960" y2="420" stroke="#1a110c" stroke-width="4" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <!-- パン屋の入口扉 -->
        <rect x="170" y="84" width="235" height="336" rx="4" fill="#472b19" stroke="#211209" stroke-width="4" />
        <g class="hotspot" data-action="bakery-door">
          ${
            unlocked
              ? `
                <rect x="186" y="100" width="203" height="318" fill="#fff0c2" />
                <text x="287" y="268" text-anchor="middle" fill="#824d13" font-size="24" font-weight="bold">OPEN!</text>
              `
              : `
                <rect x="186" y="100" width="203" height="318" fill="#8c5832" stroke="#301c0e" stroke-width="3" />
                <rect x="212" y="124" width="150" height="148" rx="6" fill="#d9c6a3" opacity="0.5" stroke="#472b19" stroke-width="4" />
                <text x="287" y="205" text-anchor="middle" fill="#472512" font-size="18" font-weight="bold">BAKERY</text>
                <circle cx="364" cy="312" r="10" fill="#e6be63" stroke="#5c4212" stroke-width="2" />
              `
          }
        </g>

        <!-- レシピボード -->
        <g class="hotspot" data-action="bakery-board">
          <rect x="490" y="104" width="310" height="202" rx="8" fill="#754c2c" stroke="#2c1a0e" stroke-width="4" />
          <rect x="506" y="120" width="278" height="170" fill="#2b2420" />
          <text x="645" y="152" text-anchor="middle" fill="#ffd97d" font-size="17" font-weight="bold">🥐 店長の合言葉メモ</text>
          <text x="645" y="190" text-anchor="middle" fill="#f5ede0" font-size="14">西の木箱の4文字合言葉は</text>
          <text x="645" y="220" text-anchor="middle" fill="#ffbe73" font-size="15" font-weight="bold">4つのパンの「頭文字」を</text>
          <text x="645" y="248" text-anchor="middle" fill="#a8f5be" font-size="16" font-weight="bold">値段の『安い順』に並べよ！</text>
          <text x="645" y="276" text-anchor="middle" fill="#b8a898" font-size="12">※最後の1つは南のオーブンの中</text>
        </g>
      `;
    } else if (viewId === "east") {
      const hasMitt = !state.flags.mittTaken;
      body = `
        <!-- パン陳列棚 -->
        <rect x="145" y="104" width="520" height="316" rx="6" fill="#633f24" stroke="#29170b" stroke-width="4" />
        <rect x="165" y="126" width="480" height="124" fill="#3a2314" />
        <rect x="165" y="270" width="480" height="128" fill="#3a2314" />

        <!-- 3つのパンと値札 -->
        <g class="hotspot" data-action="bakery-shelf">
          <!-- [C] Croissant ¥120 -->
          <ellipse cx="245" cy="194" rx="44" ry="22" fill="#e09f4a" stroke="#7d4c14" stroke-width="3" />
          <rect x="188" y="218" width="114" height="28" rx="4" fill="#fbf2df" />
          <text x="245" y="237" text-anchor="middle" fill="#382312" font-size="14" font-weight="bold">[C] ¥120</text>

          <!-- [A] Anpan ¥180 -->
          <circle cx="405" cy="190" r="28" fill="#c97d36" stroke="#6b3c12" stroke-width="3" />
          <circle cx="405" cy="186" r="5" fill="#2e1e14" />
          <rect x="348" y="218" width="114" height="28" rx="4" fill="#fbf2df" />
          <text x="405" y="237" text-anchor="middle" fill="#382312" font-size="14" font-weight="bold">[A] ¥180</text>

          <!-- [K] Kurumi ¥250 -->
          <ellipse cx="565" cy="192" rx="38" ry="24" fill="#a6642e" stroke="#522c0f" stroke-width="3" />
          <rect x="508" y="218" width="114" height="28" rx="4" fill="#fbf2df" />
          <text x="565" y="237" text-anchor="middle" fill="#382312" font-size="14" font-weight="bold">[K] ¥250</text>

          <text x="405" y="340" text-anchor="middle" fill="#c4a68b" font-size="15">香ばしいパンが並んでいる（C:120円 / A:180円 / K:250円）</text>
        </g>

        <!-- 壁のフックとオーブンミトン -->
        <circle cx="775" cy="166" r="7" fill="#c79e4a" />
        ${
          hasMitt
            ? `
              <g class="hotspot" data-action="bakery-take-mitt">
                <path d="M 755 174 L 795 174 L 802 238 Q 775 262 748 238 Z" fill="#d94e43" stroke="#751f18" stroke-width="3" />
                <ellipse cx="745" cy="214" rx="14" ry="18" fill="#d94e43" stroke="#751f18" stroke-width="3" />
                <text x="775" y="274" text-anchor="middle" fill="#ffd9b3" font-size="12" font-weight="bold">ミトン</text>
              </g>
            `
            : `<text x="775" y="218" text-anchor="middle" fill="#9c826e" font-size="12">フック</text>`
        }
      `;
    } else if (viewId === "south") {
      const ovenOpened = state.flags.ovenOpened;
      body = `
        <!-- 業務用パンオーブン -->
        <rect x="260" y="114" width="440" height="310" rx="10" fill="#464d54" stroke="#1e2226" stroke-width="5" />
        <rect x="295" y="138" width="370" height="38" rx="4" fill="#23282e" />
        <text x="480" y="163" text-anchor="middle" fill="#ff9d5c" font-size="16" font-weight="bold">🔥 BAKERY OVEN — 200℃ 🔥</text>

        <g class="hotspot" data-action="bakery-oven">
          ${
            ovenOpened
              ? `
                <rect x="305" y="196" width="350" height="190" rx="6" fill="#2b1710" stroke="#7d4a26" stroke-width="4" />
                <!-- 焼きたてのエクレア [E] ¥300 -->
                <rect x="385" y="254" width="190" height="44" rx="20" fill="#592e18" stroke="#e0a967" stroke-width="4" />
                <rect x="405" y="314" width="150" height="38" rx="6" fill="#fbf2df" />
                <text x="480" y="339" text-anchor="middle" fill="#b82e25" font-size="18" font-weight="bold">[E] Eclair ¥300</text>
              `
              : `
                <rect x="305" y="196" width="350" height="190" rx="6" fill="#32383e" stroke="#7c8791" stroke-width="4" />
                <rect x="335" y="220" width="290" height="120" rx="4" fill="#7a3218" opacity="0.72" />
                <text x="480" y="286" text-anchor="middle" fill="#ffd9a8" font-size="18" font-weight="bold">熱々のオーブン扉</text>
                <rect x="390" y="206" width="180" height="10" rx="4" fill="#c7cfd6" />
              `
          }
        </g>
      `;
    } else if (viewId === "west") {
      const boxOpened = state.flags.boxOpened;
      const keyAvailable = boxOpened && !state.flags.keyTaken;
      body = `
        <!-- レジカウンター -->
        <rect x="240" y="326" width="480" height="26" rx="4" fill="#754c2c" stroke="#2c1a0e" stroke-width="3" />
        <rect x="260" y="352" width="440" height="108" fill="#52331d" stroke="#26160b" stroke-width="3" />

        <!-- 秘密の木箱（4文字英字ロック：CAKE） -->
        ${
          boxOpened
            ? `
              <rect x="370" y="206" width="220" height="120" rx="8" fill="#4f331d" stroke="#211309" stroke-width="4" />
              <rect x="388" y="224" width="184" height="84" rx="4" fill="#1f140c" />
              ${
                keyAvailable
                  ? `
                    <g class="hotspot" data-action="bakery-take-key">
                      <circle cx="448" cy="266" r="15" fill="none" stroke="#f0c859" stroke-width="6" />
                      <rect x="462" y="262" width="56" height="7" rx="2" fill="#f0c859" />
                      <rect x="496" y="269" width="6" height="12" fill="#f0c859" />
                      <rect x="508" y="269" width="6" height="9" fill="#f0c859" />
                    </g>
                  `
                  : `<text x="480" y="272" text-anchor="middle" fill="#87725e" font-size="13">木箱は空だ</text>`
              }
            `
            : `
              <g class="hotspot" data-action="bakery-box">
                <rect x="370" y="206" width="220" height="120" rx="8" fill="#6e4729" stroke="#29170b" stroke-width="4" />
                <rect x="404" y="232" width="152" height="42" rx="6" fill="#21160e" stroke="#d9a84e" stroke-width="2" />
                <text x="480" y="260" text-anchor="middle" fill="#ffe4a1" font-size="22" font-family="monospace" letter-spacing="8">AAAA</text>
                <text x="480" y="304" text-anchor="middle" fill="#f5e6d0" font-size="13" font-weight="bold">秘密の木箱（4文字ダイヤル）</text>
              </g>
            `
        }
      `;
    }
    return wrapSvg(`bakery-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "bakery",
    difficultyId: "easy",
    number: "初級 04",
    title: "焼きたてパン屋からの脱出",
    estimatedTime: "目安 3〜5分",
    summary: "甘い香りのパン屋さん。熱々のオーブンを開け、パンの値札から4文字の合言葉を導き出そう。",
    introMessage: "焼きたてパンの香りに包まれた店内に閉じ込められた。4文字の合言葉を見つけて脱出しよう。",
    clearMessage: "ドアベルが軽やかに鳴り、朝の街並みが広がった！<br />無事に「焼きたてパン屋」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（入口とボード）" },
      { id: "east", label: "東の壁（パン棚とフック）" },
      { id: "south", label: "南の壁（オーブン）" },
      { id: "west", label: "西の壁（レジ台）" },
    ],
    items: {
      ovenMitt: {
        id: "ovenMitt",
        name: "オーブンミトン",
        icon: "🧤",
        inspectHtml: `<h2>🧤 厚手のオーブンミトン</h2><p>耐熱性の高い赤いミトン。熱々のオーブンも安全に開けられそうだ。</p>`,
      },
      bakeryKey: {
        id: "bakeryKey",
        name: "パン屋の鍵",
        icon: "🔑",
        inspectHtml: `<h2>🔑 パン屋の鍵</h2><p>クロワッサンのチャームが付いた鍵。北の入口扉を開けられそうだ。</p>`,
      },
    },
    createInitialFlags() {
      return { mittTaken: false, ovenOpened: false, boxOpened: false, keyTaken: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!f.mittTaken) return [{ title: "熱いオーブンを開ける道具", body: "東の壁の右側フックに赤い「オーブンミトン」が掛かっています。拾いましょう。" }];
      if (!f.ovenOpened) return [{ title: "オーブンを開けよう", body: "「オーブンミトン」を選択した状態で、南の壁の熱いオーブンをクリックしましょう。" }];
      if (!f.boxOpened) return [{ title: "4文字の合言葉", body: "安い順に ¥120[C] → ¥180[A] → ¥250[K] → ¥300[E] ＝「CAKE」を西の秘密の木箱へ入力しましょう。" }];
      if (!f.keyTaken) return [{ title: "鍵を取ろう", body: "開いた木箱の中から「パン屋の鍵」を拾いましょう。" }];
      return [{ title: "お店から脱出しよう", body: "「パン屋の鍵」を選択して、北の入口扉をクリックしましょう。" }];
    },
    renderScene: renderBakeryScene,
    renderThumbnail() {
      return renderBakeryScene("east", GAME_REGISTRY.createInitialState("bakery"));
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "bakery-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "bakeryKey") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("bakeryKey");
            ctx.sound.clear();
            ctx.setMessage("カチャリ！パン屋の扉が開いて、爽やかな朝の風が入った！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("パン屋の入口扉だ。鍵がかかっていて開かない。");
          }
          break;
        case "bakery-board":
          ctx.sound.click();
          ctx.setMessage("店長のメモ：「西の木箱の合言葉は、4つのパンの頭文字を『値段の安い順』に並べた4文字！」");
          break;
        case "bakery-shelf":
          ctx.sound.click();
          ctx.setMessage("値札が付いている：[C] クロワッサン ¥120、[A] あんぱん ¥180、[K] くるみパン ¥250。あと1つはオーブンの中だ。");
          break;
        case "bakery-take-mitt":
          state.flags.mittTaken = true;
          ctx.addItem("ovenMitt");
          ctx.setMessage("壁のフックから「オーブンミトン」を手に入れた！");
          ctx.render();
          break;
        case "bakery-oven":
          if (state.flags.ovenOpened) {
            ctx.sound.click();
            ctx.setMessage("焼きたての「[E] Eclair ¥300」が入っている！これで4つの値段が全部そろった。");
          } else if (state.selectedItemId === "ovenMitt") {
            state.flags.ovenOpened = true;
            ctx.removeItem("ovenMitt");
            ctx.sound.unlock();
            ctx.setMessage("オーブンミトンで熱い扉を開けた！中から焼きたての「[E] Eclair ¥300」が現れた！");
            ctx.render();
          } else {
            ctx.sound.error();
            ctx.setMessage("アツッ！オーブンの取っ手がとても熱い。ミトンなどの耐熱手袋が必要だ。");
          }
          break;
        case "bakery-box":
          ctx.sound.click();
          ctx.openLetterLock({
            title: "🔤 秘密の木箱（4文字ダイヤル）",
            description: "4つのパンの頭文字を「安い順」に並べて英字4文字を揃えよう。",
            code: "CAKE",
            alphabet: "ACEKMNPRST",
            onSuccess() {
              state.flags.boxOpened = true;
              ctx.setMessage("カチャッ！木箱のダイヤルが噛み合い、フタが開いた！");
              ctx.render();
            },
          });
          break;
        case "bakery-take-key":
          state.flags.keyTaken = true;
          ctx.addItem("bakeryKey");
          ctx.setMessage("木箱の中から「パン屋の鍵」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });

  // =========================================================
  // 初級 05：星降る展望室からの脱出（planetarium）
  // =========================================================
  function renderPlanetariumScene(viewId, state) {
    const base = `
      <defs>
        <radialGradient id="domeSky" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stop-color="#1b2c59" />
          <stop offset="65%" stop-color="#0f1833" />
          <stop offset="100%" stop-color="#090d1c" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="960" height="420" fill="url(#domeSky)" />
      <!-- 背景の小さな星々 -->
      <circle cx="110" cy="70" r="2" fill="#fff5cc" opacity="0.8" />
      <circle cx="240" cy="48" r="2.5" fill="#fff5cc" opacity="0.7" />
      <circle cx="420" cy="64" r="2" fill="#9ed8ff" opacity="0.8" />
      <circle cx="670" cy="52" r="2.5" fill="#fff5cc" opacity="0.75" />
      <circle cx="830" cy="84" r="2" fill="#9ed8ff" opacity="0.7" />
      <rect x="0" y="340" width="960" height="80" fill="#182038" />
      <line x1="0" y1="340" x2="960" y2="340" stroke="#475c8f" stroke-width="3" />
      <rect x="0" y="420" width="960" height="120" fill="#101526" />
    `;

    let body = "";
    if (viewId === "north") {
      const unlocked = state.flags.doorUnlocked;
      body = `
        <!-- ドームの金属出口扉 -->
        <rect x="350" y="84" width="260" height="336" rx="14" fill="#2c3854" stroke="#7d95c9" stroke-width="4" />
        <g class="hotspot" data-action="star-door">
          ${
            unlocked
              ? `
                <rect x="368" y="102" width="224" height="316" rx="8" fill="#cce6ff" />
                <text x="480" y="268" text-anchor="middle" fill="#163259" font-size="25" font-weight="bold">OPEN!</text>
              `
              : `
                <rect x="368" y="102" width="224" height="316" rx="8" fill="#3a4a6e" stroke="#182238" stroke-width="3" />
                <circle cx="480" cy="200" r="54" fill="#0d1730" stroke="#9db6eb" stroke-width="4" />
                <text x="480" y="208" text-anchor="middle" fill="#ffe899" font-size="22">✦ ✦ ✦</text>
                <!-- カードリーダー -->
                <rect x="546" y="286" width="32" height="48" rx="4" fill="#182030" stroke="#7d95c9" stroke-width="2" />
                <circle cx="562" cy="300" r="5" fill="#ff6e66" />
              `
          }
        </g>
        <g class="hotspot" data-action="star-sign">
          <rect x="658" y="182" width="215" height="112" rx="8" fill="#16213d" stroke="#7d95c9" stroke-width="3" />
          <text x="765" y="216" text-anchor="middle" fill="#ffe28a" font-size="15" font-weight="bold">🔭 観測室ガイド</text>
          <text x="765" y="246" text-anchor="middle" fill="#e6f0ff" font-size="13">西の天体ロックは、望遠鏡で見える</text>
          <text x="765" y="272" text-anchor="middle" fill="#9ed8ff" font-size="14" font-weight="bold">4つの天体を「大きい順」に入力</text>
        </g>
      `;
    } else if (viewId === "east") {
      const lensSet = state.flags.lensSet;
      body = `
        <!-- ドームのスリット窓 -->
        <path d="M 520 0 L 820 0 L 760 320 L 460 320 Z" fill="#070d1f" stroke="#475c8f" stroke-width="4" />
        <circle cx="640" cy="110" r="3" fill="#ffe899" />
        <circle cx="710" cy="150" r="2.5" fill="#9ed8ff" />
        <circle cx="590" cy="180" r="2.5" fill="#fff" />

        <!-- 天体望遠鏡 -->
        <g class="hotspot" data-action="star-telescope">
          <!-- 三脚 -->
          <line x1="450" y1="275" x2="355" y2="450" stroke="#7c8ea8" stroke-width="10" stroke-linecap="round" />
          <line x1="450" y1="275" x2="450" y2="458" stroke="#5b6d87" stroke-width="10" stroke-linecap="round" />
          <line x1="450" y1="275" x2="545" y2="450" stroke="#7c8ea8" stroke-width="10" stroke-linecap="round" />
          <!-- 鏡筒 -->
          <g transform="translate(460 240) rotate(-26)">
            <rect x="-125" y="-24" width="270" height="48" rx="8" fill="#e0e8f5" stroke="#556987" stroke-width="4" />
            <rect x="120" y="-29" width="38" height="58" rx="4" fill="#d4a74a" stroke="#664a14" stroke-width="3" />
            <!-- 接眼レンズ部分 -->
            <rect x="-152" y="-12" width="28" height="24" rx="3" fill="${lensSet ? "#54b8f0" : "#2e3645"}" stroke="#9db6eb" stroke-width="2" />
          </g>
          <text x="450" y="345" text-anchor="middle" fill="${lensSet ? "#9ef5bd" : "#ffb8b3"}" font-size="14" font-weight="bold">
            ${lensSet ? "🔭 レンズ装着済み（クリックして覗く）" : "⚠ 望遠鏡のレンズが外れている"}
          </text>
        </g>
      `;
    } else if (viewId === "south") {
      const hasLens = !state.flags.lensTaken;
      body = `
        <!-- 星座ポスター -->
        <g class="hotspot" data-action="star-poster">
          <rect x="295" y="54" width="370" height="175" rx="6" fill="#142142" stroke="#d4af5a" stroke-width="4" />
          <text x="480" y="94" text-anchor="middle" fill="#ffe28a" font-size="18" font-weight="bold">✦ CELESTIAL CHART ✦</text>
          <text x="480" y="136" text-anchor="middle" fill="#dceaff" font-size="15">今夜の観測対象： 🌙 月 / 🪐 土星 / ⭐ 恒星 / ☄️ 彗星</text>
          <text x="480" y="176" text-anchor="middle" fill="#9ed8ff" font-size="14">天体ロックは「大きい順」に4つを揃えよ</text>
        </g>

        <!-- 観測デスク -->
        <rect x="210" y="294" width="540" height="24" rx="4" fill="#3a4869" stroke="#1b2338" stroke-width="3" />
        <rect x="235" y="318" width="24" height="130" fill="#27324a" />
        <rect x="701" y="318" width="24" height="130" fill="#27324a" />

        ${
          hasLens
            ? `
              <!-- 机の上の交換用レンズ -->
              <g class="hotspot" data-action="star-take-lens">
                <circle cx="480" cy="272" r="24" fill="#6bc8ff" stroke="#d4af5a" stroke-width="6" />
                <circle cx="472" cy="264" r="7" fill="#ffffff" opacity="0.65" />
                <text x="480" y="238" text-anchor="middle" fill="#b8e4ff" font-size="13" font-weight="bold">交換用レンズ</text>
              </g>
            `
            : `<text x="480" y="276" text-anchor="middle" fill="#6f80a6" font-size="13">観測デスクの上は片付いている</text>`
        }
      `;
    } else if (viewId === "west") {
      const boxOpened = state.flags.boxOpened;
      const keyAvailable = boxOpened && !state.flags.keyTaken;
      body = `
        <!-- 天体制御コンソール -->
        <rect x="295" y="176" width="370" height="254" rx="10" fill="#24304a" stroke="#6f87bd" stroke-width="4" />
        ${
          boxOpened
            ? `
              <rect x="330" y="216" width="300" height="156" rx="6" fill="#0f1729" stroke="#4f679c" stroke-width="3" />
              ${
                keyAvailable
                  ? `
                    <g class="hotspot" data-action="star-take-card">
                      <rect x="415" y="262" width="130" height="76" rx="8" fill="#e6be5a" stroke="#fff0b8" stroke-width="3" />
                      <rect x="415" y="280" width="130" height="16" fill="#2a354d" />
                      <text x="480" y="324" text-anchor="middle" fill="#2a210d" font-size="13" font-weight="bold">STAR KEY CARD</text>
                    </g>
                  `
                  : `<text x="480" y="300" text-anchor="middle" fill="#6a7da6" font-size="14">カードスロットは空だ</text>`
              }
            `
            : `
              <g class="hotspot" data-action="star-console">
                <rect x="330" y="210" width="300" height="114" rx="6" fill="#111a2e" stroke="#85a1db" stroke-width="3" />
                <text x="480" y="254" text-anchor="middle" fill="#ffe28a" font-size="28" letter-spacing="10">🌙🪐⭐☄️</text>
                <text x="480" y="298" text-anchor="middle" fill="#9ed8ff" font-size="14" font-weight="bold">天体シンボルロック（4つ）</text>
                <text x="480" y="376" text-anchor="middle" fill="#b4c6eb" font-size="13">クリックして天体の順番を入力</text>
              </g>
            `
        }
      `;
    }
    return wrapSvg(`planetarium-${viewId}`, `${base}${body}`);
  }

  GAME_REGISTRY.registerRoom({
    id: "planetarium",
    difficultyId: "easy",
    number: "初級 05",
    title: "星降る展望室からの脱出",
    estimatedTime: "目安 3〜5分",
    summary: "満天の星が広がるドーム型展望室。望遠鏡にレンズを取り付けて夜空を覗き、天体ロックを解除しよう。",
    introMessage: "夜の天体観測ドームに閉じ込められた。カードキーを見つけて北の出口を開けよう。",
    clearMessage: "電子音とともにドームの扉が開き、澄み渡った星空が目の前に広がった！<br />無事に「星降る展望室」から脱出できた！",
    views: [
      { id: "north", label: "北の壁（ドーム出口）" },
      { id: "east", label: "東の壁（天体望遠鏡）" },
      { id: "south", label: "南の壁（観測デスク）" },
      { id: "west", label: "西の壁（天体制御盤）" },
    ],
    items: {
      lens: {
        id: "lens",
        name: "交換用レンズ",
        icon: "🔎",
        inspectHtml: `<h2>🔎 交換用レンズ</h2><p>望遠鏡の接眼部に取り付けるガラスレンズ。東の天体望遠鏡に装着してみよう。</p>`,
      },
      starCard: {
        id: "starCard",
        name: "展望室のカードキー",
        icon: "💳",
        inspectHtml: `<h2>💳 展望室のカードキー</h2><p>星マークが刻まれた金色のカードキー。北の出口扉のカードリーダーに使えそうだ。</p>`,
      },
    },
    createInitialFlags() {
      return { lensTaken: false, lensSet: false, boxOpened: false, keyTaken: false, doorUnlocked: false };
    },
    getHints(f) {
      if (!f.lensTaken) return [{ title: "レンズを探そう", body: "南の壁の観測デスクの上に「交換用レンズ」が置いてあります。拾ってみましょう。" }];
      if (!f.lensSet) return [{ title: "望遠鏡を直そう", body: "「交換用レンズ」を選択した状態で、東の壁の天体望遠鏡をクリックしましょう。" }];
      if (!f.boxOpened) return [{ title: "4つの天体を大きい順に", body: "望遠鏡を覗くと、大きい順に「🌙 月 → 🪐 土星 → ⭐ 恒星 → ☄️ 彗星」と見えます。西の天体制御盤へ入力しましょう。" }];
      if (!f.keyTaken) return [{ title: "カードキーを取ろう", body: "開いた天体制御盤から「展望室のカードキー」を拾いましょう。" }];
      return [{ title: "ドームから脱出しよう", body: "「展望室のカードキー」を選択した状態で、北の出口扉をクリックしましょう。" }];
    },
    renderScene: renderPlanetariumScene,
    renderThumbnail() {
      const s = GAME_REGISTRY.createInitialState("planetarium");
      s.flags.lensSet = true;
      return renderPlanetariumScene("east", s);
    },
    handleAction(action, ctx) {
      const { state } = ctx;
      switch (action) {
        case "star-door":
          if (state.flags.doorUnlocked) { ctx.triggerClear(); return; }
          if (state.selectedItemId === "starCard") {
            state.flags.doorUnlocked = true;
            ctx.removeItem("starCard");
            ctx.sound.clear();
            ctx.setMessage("ピピッ！カードキーが認証され、ドームの扉が静かに開いた！");
            ctx.render();
            setTimeout(() => ctx.triggerClear(), 420);
          } else {
            ctx.sound.error();
            ctx.setMessage("電子ロックされた金属扉だ。カードキーをかざす必要がある。");
          }
          break;
        case "star-sign":
          ctx.sound.click();
          ctx.setMessage("観測室ガイド：「西の天体ロックは、望遠鏡で見える4つの天体を『大きい順』に入力！」");
          break;
        case "star-poster":
          ctx.sound.click();
          ctx.setMessage("今夜の観測対象は 🌙月・🪐土星・⭐恒星・☄️彗星 の4つ。大きい順に並べるのがカギだ。");
          break;
        case "star-take-lens":
          state.flags.lensTaken = true;
          ctx.addItem("lens");
          ctx.setMessage("観測デスクの上から「交換用レンズ」を手に入れた！");
          ctx.render();
          break;
        case "star-telescope":
          if (state.flags.lensSet) {
            ctx.sound.click();
            ctx.setMessage("望遠鏡を覗いた！4つの天体の大きさがくっきり見える（🌙 > 🪐 > ⭐ > ☄️）。");
            ctx.openModal(`
              <h2>🔭 望遠鏡の視界</h2>
              <p>レンズ越しに4つの天体がくっきりと見える。大きさを比べてみよう！</p>
              <div class="telescope-view">
                <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
                  <rect width="420" height="220" fill="#070d1f" />
                  <circle cx="210" cy="110" r="102" fill="#0d1838" stroke="#5b78b8" stroke-width="4" />
                  <!-- 特大：月 -->
                  <text x="150" y="102" text-anchor="middle" font-size="56">🌙</text>
                  <!-- 大：土星 -->
                  <text x="255" y="96" text-anchor="middle" font-size="40">🪐</text>
                  <!-- 中：恒星 -->
                  <text x="180" y="164" text-anchor="middle" font-size="27">⭐</text>
                  <!-- 小：彗星 -->
                  <text x="258" y="162" text-anchor="middle" font-size="18">☄️</text>
                </svg>
              </div>
              <p style="margin-top:10px; font-size:0.86rem; color:#b5a795;">大きい順：🌙（特大） → 🪐（大） → ⭐（中） → ☄️（小）</p>
            `);
          } else if (state.selectedItemId === "lens") {
            state.flags.lensSet = true;
            ctx.removeItem("lens");
            ctx.sound.unlock();
            ctx.setMessage("望遠鏡に交換用レンズを装着した！もう一度クリックして覗いてみよう！");
            ctx.render();
          } else {
            ctx.sound.click();
            ctx.setMessage("天体望遠鏡だが、接眼レンズが外れていて覗けない。レンズを探して取り付けよう。");
          }
          break;
        case "star-console":
          ctx.sound.click();
          ctx.openSymbolLock({
            title: "🔭 天体シンボルロック",
            description: "望遠鏡で観測した4つの天体を「大きい順」に揃えよう。",
            symbols: [
              { id: "moon", icon: "🌙", label: "月" },
              { id: "saturn", icon: "🪐", label: "土星" },
              { id: "star", icon: "⭐", label: "恒星" },
              { id: "comet", icon: "☄️", label: "彗星" },
            ],
            code: ["moon", "saturn", "star", "comet"],
            onSuccess() {
              state.flags.boxOpened = true;
              ctx.setMessage("ウィーン！天体制御盤のロックが解除され、カードスロットが開いた！");
              ctx.render();
            },
          });
          break;
        case "star-take-card":
          state.flags.keyTaken = true;
          ctx.addItem("starCard");
          ctx.setMessage("制御盤から「展望室のカードキー」を手に入れた！");
          ctx.render();
          break;
      }
    },
  });
})();
