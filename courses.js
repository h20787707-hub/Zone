/**
 * 學習冒險基地 — 課程設定清單
 * ============================================================
 * 以後只要新增課程網頁，請直接複製下方「課程範本」，
 * 貼到 ADVENTURE_COURSES 陣列的最後面並修改內容即可，
 * 首頁會自動產生新的關卡卡片與分類按鈕！
 *
 * 【新增課程範本】
 * {
 *   id: "unique-id",               // 唯一代號（英文或數字）
 *   title: "新課程名稱",            // 卡片大標題
 *   description: "一句話介紹這個關卡", // 卡片簡介
 *   category: "自然探索",           // 分類名稱（填新名稱會自動長出新篩選按鈕）
 *   tags: ["自然", "初級"],         // 顯示在標題下方的小標籤（最多建議 2~3 個）
 *   url: "new-course.html",        // 相對於 Shcool 資料夾的檔案路徑
 *   bannerColor: "#7CE0C3",        // 上方插圖區背景色（可選）
 *   buttonColor: "green",          // 按鈕配色："green" | "orange" | "purple" | "blue"
 *   iconType: "star",              // 內建可愛圖示："passport-basic" | "passport-adv" | "math-star" | "book" | "science" | "game" | "star"
 *   emoji: "",                     // 若想直接用 Emoji 當圖示可填這裡（例如 "🚀"），有填會優先顯示
 *   isNew: true                    // 是否顯示「NEW」閃亮貼紙（true / false）
 * },
 */

// 分類按鈕的順序與顏色設定（未列出的新分類也會自動出現在後面）
window.ADVENTURE_CATEGORIES = [
  { name: "全部關卡", color: "amber" },
  { name: "英語冒險", color: "purple" },
  { name: "數學挑戰", color: "pink" }
];

// 目前收錄在 Shcool 資料夾中的課程清單
window.ADVENTURE_COURSES = [
  {
    id: "english-basic",
    title: "英語護照｜基礎級",
    description: "拼單字與拖拉組句型自學網站",
    category: "英語冒險",
    tags: [
      { label: "英語", color: "#2596D9" },
      { label: "基礎級", color: "#FF9F2E" }
    ],
    url: "code_artifact.index.html.html",
    bannerColor: "#85D7FF",
    buttonColor: "green",
    iconType: "passport-basic",
    isNew: false
  },
  {
    id: "english-advanced",
    title: "英語護照｜進階級",
    description: "單字與句型自學網站",
    category: "英語冒險",
    tags: [
      { label: "英語", color: "#4D79FF" },
      { label: "進階級", color: "#E84AA6" }
    ],
    url: "code_artifact-1.html",
    bannerColor: "#A67DF5",
    buttonColor: "green",
    iconType: "passport-adv",
    isNew: false
  },
  {
    id: "math-multiplication",
    title: "九九乘法表練習",
    description: "寶可夢進化版九九乘法互動關卡",
    category: "數學挑戰",
    tags: [
      { label: "數學", color: "#1FA6E0" },
      { label: "寶可夢進化版", color: "#FF5E3A" }
    ],
    url: "multiplication-table.html",
    bannerColor: "#FFE234",
    buttonColor: "orange",
    iconType: "math-star",
    isNew: false
  }
];
