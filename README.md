# 静かな書斎からの脱出 — プロトタイプ（GitHub Pages & PWA 対応）

HTML / CSS / JavaScript のみで作られた、**そのまま動く＆すぐ公開できる脱出ゲームテンプレート**です。

## 遊び方
- **ローカルで試す**：`index.html` をブラウザでダブルクリックして開きます。
- **操作方法**：
  - 左右の矢印ボタン（またはキーボード `←` / `→`）：部屋の4面を切り替え
  - 部屋の中をクリック：調べる・アイテムを拾う・ギミックを操作
  - インベントリ：クリックで選択、再クリック（または「調べる」）で詳細確認

---

## GitHub Pages で無料公開する手順（初回のみ3分）

1. **個人用の GitHub アカウント**で新しいリポジトリを作成します（無料枠で Pages を使うため **Public** を選択）。
2. このフォルダでターミナルを開き、以下を実行してプッシュします：
   ```bash
   git init
   git add .
   git commit -m "Initial escape game prototype"
   git branch -M main
   git remote add origin https://github.com/<あなたのユーザー名>/<リポジトリ名>.git
   git push -u origin main
   ```
3. GitHub のリポジトリ画面で **Settings** → 左メニューの **Pages** を開きます。
4. **Build and deployment** の Source を `Deploy from a branch`、Branch を `main` / `/ (root)` に設定して **Save** をクリックします。
5. 1〜2分待つとページ上部に公開 URL（`https://<ユーザー名>.github.io/<リポジトリ名>/`）が表示されます。
   - 以後は編集して `git push` するだけで自動更新されます！

---

## PC・スマホへアプリとしてインストール（PWA）

GitHub Pages で公開した URL を開くと、アプリのようにインストールできます。
- **Android（Chrome）**：メニュー →「アプリをインストール」または「ホーム画面に追加」
- **iPhone（Safari）**：共有ボタン →「ホーム画面に追加」
- **PC（Chrome / Edge）**：アドレスバー右端のインストールアイコンをクリック

---

## ファイル構成と改造ポイント

| ファイル | 役割 | 改造するときの見どころ |
| :--- | :--- | :--- |
| `index.html` | 画面レイアウト・PWA 登録 | タイトルやボタン配置の変更 |
| `style.css` | 見た目・配色 | テーマカラー（ホラー風、ポップ風など）の変更 |
| `game-data.js` | **難易度定義・部屋レジストリ** | 難易度の枠組みや共通状態管理 |
| `rooms-easy.js` | **初級5部屋** | 書斎・教室・温室・パン屋・展望室（全5部屋収録済み） |
| `rooms-normal.js` | **中級5部屋** | レトロ喫茶（残り4部屋を順次追加） |
| `rooms-hard.js` | **上級5部屋** | 時計塔・錬金術・潜水艦・鏡の美術館・黄金金庫室（全5部屋収録済み） |
| `main.js` | **ゲームエンジン** | 難易度タブ・クリア記録・4種の汎用パズル（数字・色・英字・絵柄） |
| `sound.js` | 効果音（Web Audio API） | 外部ファイル不要の簡易SE |
| `manifest.json` / `sw.js` | PWA 設定・オフライン対応 | アプリ名・アイコン・更新キャッシュ戦略（Network First） |
| `.gitignore` / `.nojekyll` | Git 管理・公開補助 | 秘密ファイルの誤プッシュ防止、Pages 公開の高速化 |

---

## 将来的に Android APK にする場合

この GitHub Pages の URL を **WebView** または **TWA（Trusted Web Activity）** で読み込む軽量 APK を作れば、ゲーム内容を変更しても **APK を再配布せず `git push` だけで即座に最新版へ更新** できます。
