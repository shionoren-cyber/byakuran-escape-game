/**
 * 脱出ゲーム コレクション：難易度定義 ＆ 部屋レジストリ
 * ---------------------------------------------------------
 * 各難易度ファイル（rooms-easy.js / rooms-normal.js / rooms-hard.js）が
 * GAME_REGISTRY.registerRoom(...) を呼んで部屋を登録します。
 * これにより、全15部屋になってもファイルが肥大化せず見通しよく管理できます。
 */
const GAME_REGISTRY = (() => {
  const difficulties = [
    {
      id: "easy",
      label: "初級",
      stars: "★☆☆",
      targetCount: 5,
      description: "まずはここから！直感的な謎解きとアイテム活用が楽しめる全5部屋。",
    },
    {
      id: "normal",
      label: "中級",
      stars: "★★☆",
      targetCount: 5,
      description: "複数の手がかりや状態変化を組み合わせる全5部屋。（順次追加中）",
    },
    {
      id: "hard",
      label: "上級",
      stars: "★★★",
      targetCount: 5,
      description: "2段階ギミック・アイテム合成・論理推理に挑む本格派の全5部屋。",
    },
  ];

  const rooms = [];

  return {
    difficulties,

    registerRoom(roomConfig) {
      rooms.push(roomConfig);
    },

    getAllRooms() {
      return rooms;
    },

    getRoomsByDifficulty(diffId) {
      return rooms.filter((r) => r.difficultyId === diffId);
    },

    getDifficultyById(diffId) {
      return difficulties.find((d) => d.id === diffId) || difficulties[0];
    },

    getRoomById(roomId) {
      return rooms.find((r) => r.id === roomId) || rooms[0];
    },

    getTotalPlannedRooms() {
      return difficulties.reduce((sum, d) => sum + d.targetCount, 0);
    },

    createInitialState(roomId) {
      const room = this.getRoomById(roomId);
      return {
        roomId: room.id,
        currentViewIndex: 0,
        inventory: [],
        selectedItemId: null,
        flags: room.createInitialFlags(),
        clicks: 0,
        startedAt: Date.now(),
      };
    },
  };
})();
