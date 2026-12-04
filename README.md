# JRE 備試室 · 2026 聯合招聘考試

一個為香港 **JRE（Joint Recruitment Examination，聯合招聘考試）** 而設的靜態備試網站。由考試指南、中英文寫作框架、原創題庫、三小時計時模擬試，到 Past Paper 情報、資源庫及進度追蹤，全部集中在一個地方。

> 本網站是獨立備試資源，不是香港特別行政區政府或公務員事務局官方網站。所有考試安排、日期及格式以官方公布為準。

---

## 快速開始

最簡單：直接用瀏覽器打開 `index.html`。

如果想用完整功能（尤其 localStorage 在某些 `file://` 環境可能受限），建議在資料夾內啟動一個本地伺服器：

```bash
cd /Users/carlos/Desktop/jre
python3 -m http.server 8765
```

然後打開：

```
http://127.0.0.1:8765/
```

無需安裝、無需 build step、無外部 CDN 依賴。字體使用系統字體，圖示為內嵌 SVG。

---

## 網站包含什麼

### 1. 考試指南（`exam-guide.html`）
- JRE 是什麼、考核什麼、六個學位職系
- 2026-27 年度時間表（2026 年 12 月 5 日暫定）
- 考試格式、官方樣本題、評分與坊間分數說明的分別
- 互動時間分配器
- 考試日物資及流程
- 10 條常見問題

### 2. 英文個案卷（`paper1.html`）
- Data File 五步法
- 六段文章骨架（Introduction → 2 Problems → 2 Recommendations → Conclusion）
- 數據與圖表閱讀、`so what` 測試
- Discussion paper / report / proposal / memo / email / briefing note 模板
- **六種文件格式完整範例**：每種格式一份全文示範、逐項批註、可複製骨架（`paper1.html#formats`）
- 自評 rubric、句式庫、formal register 對照
- 精神健康綜合中心範文及逐段拆解
- 十大失分位、三題即場大綱練習

### 3. 中文政策卷（`paper2.html`）
- 審題與指令詞拆解
- 支持／反對／有條件支持三種立場
- 四段／五段結構、PEEL + I 論證公式
- 政策分析六鏡（效能、公平、可行性、持份者、持續性、風險）
- 八大政策議題簡報（房屋、安老、勞工、青年、創科、旅遊、環保、醫療）
- 大牌檔官方樣本題範文及逐段批註
- 句式庫、公文用語、常見失分、即場練習

### 4. 題庫操練（`practice.html`）
- **15 條中文政策題**：每題有背景、完整題目、答題指令、建議大綱、關鍵詞及陷阱
- **8 個英文個案**：虛構城市、角色、任務、資料包、建議結構及句式
- 可按主題篩選、搜尋、收藏、標記完成
- 每題可一鍵帶入計時模擬試
- **43 條語文快測**：20 條中文（成語、語病、公文用語、標點）＋ 23 條 English usage（grammar、collocation、register），即時解釋
- **30 張政策詞卡**：中英對照、概念解釋、已掌握追蹤、洗牌

### 5. 三小時模擬考試（`mock.html`）
- 四種模式：全卷 180 分鐘、英文單卷 100 分鐘、中文單卷 80 分鐘、30 分鐘衝刺
- 六套原創模擬卷 A–F（中英配對）
- 真實考試介面：左題目、右作答；英文 data file 可滾動閱讀
- 倒數計時、最後 10／5／1 分鐘提示、時間到自動交卷
- 英文 word count、中文中文字數
- 輸入後約 0.6 秒自動儲存草稿（debounce）
- 交卷後五項自評 rubric（任務回應、分析、結構、語言、可行性）
- 儲存模擬試紀錄、匯出答案 `.txt`、再考一次

### 6. Past Paper 情報站（`past-papers.html`）
- 清楚說明：政府**不公開**歷年 JRE 試卷
- 官方中英文樣本題全文及拆解
- 2013、2023、2024 網上公開回憶題目（明確標示未經官方確認）
- 出題趨勢與五條題材線
- 六套原創模擬卷 A–F 存档
- 「真假 Past Paper」辨識
- 考生回憶記錄器（本地儲存、可匯出 JSON）

### 7. 資源庫（`resources.html`）
- 官方連結：CSB、AO 招聘、CRE、BLNST、2026-27 時間表
- 政策與數據：施政報告、財政預算案、立法會文件、政府統計處、data.gov.hk
- 新聞與評論、寫作及語文資源
- 每日 20 分鐘閱讀菜單
- **每週政策簡報工作台**：自動儲存草稿、儲存多份簡報、載入示例、匯出 JSON

### 8. 我的進度（`progress.html`）
- 整體完成度、連續備試日數、清單、模擬試、測驗最高分
- 42 日學習熱力圖
- 21 日備試清單（按考試日自動計算建議日期）
- 測驗及模擬試紀錄、檢討筆記
- 收藏題目、已完成題目
- 8 個成就
- 每週目標（模擬試、語文測驗、學習分鐘）
- 匯出／匯入進度 JSON、清除進度

### 9. 一頁速查表（`reference.html`）
- A4 列印版：考試快照、時間分配、中英結構、句式、政策六鏡、自評、考試日 checklist
- 可直接用瀏覽器「列印 / 儲存 PDF」

### 10. 全站功能
- 深色／淺色模式（跟隨系統，可手動切換）
- 三級字體大小
- 全站搜尋（`Ctrl / ⌘ + K`）
- 響應式設計（桌面、平板、手機）
- 無外部依賴、可離線使用（除外部連結）
- 所有進度只存於瀏覽器 `localStorage`，不上傳

---

## 專案結構

```
.
├── index.html              首頁 / 今日焦點
├── exam-guide.html         考試指南
├── paper1.html             英文個案卷
├── paper2.html             中文政策卷
├── practice.html           題庫、語文快測、詞卡
├── mock.html               三小時模擬考試
├── past-papers.html        Past Paper 情報 + 回憶記錄器
├── resources.html          資源庫 + 每週簡報
├── progress.html           進度、清單、成就
├── reference.html          列印速查表
├── assets/
│   ├── css/styles.css      設計系統及所有版面
│   ├── img/favicon.svg
│   └── js/
│       ├── data.js         考試資料、21 日清單、語文題、詞卡、政策簡報、成就
│       ├── questions.js    15 條中文題、8 個英文個案、6 套模擬卷
│       ├── app.js          全站 shell、儲存、導航、搜尋、倒數、主題
│       ├── home.js         首頁今日焦點及統計
│       ├── guide.js        時間分配器
│       ├── doc-examples.js 英文卷六種文件格式範例
│       ├── paper2.js       政策議題簡報渲染
│       ├── practice.js     題庫、quiz、flashcards
│       ├── mock.js         模擬考試引擎
│       ├── past.js         模擬卷存档、回憶記錄器
│       ├── resources.js    每週簡報工作台
│       └── progress-page.js 進度頁
└── README.md
```

---

## 資料及內容說明

### 官方資料
以下內容以公務員事務局及相關官方網站為基礎，最後核實日期為 **2026 年 11 月 14 日**：

- JRE 考試格式、官方樣本題
- 2026 年 12 月 5 日暫定考試日及海外城市
- 2026-27 年度招聘時間表
- 六個學位職系、CRE 及 BLNST 門檻

官方來源：
- [公務員事務局 JRE 頁](https://www.csb.gov.hk/tc_chi/recruit/exammat/353.html)
- [政務主任招聘 JRE 頁](https://www.ao-recruitment.gov.hk/tc_chi/jre.html)
- [2026-27 年度招聘時間表](https://www.csb.gov.hk/tc_chi/admin/grade/eo/2184.html)

### 非官方資料
- 坊間「400 分制」、「每卷 80 分合格」、歷年合格率及面試分數，均標示為業界／公開整理，**不是官方公布**。
- 2013、2023、2024 年題目主題來自公開網絡討論，**未經官方確認**。
- 所有英文個案的城市、人物、數據均為虛構，只供練習。
- 所有中文題及英文個案均為原創模擬題，不是真實 JRE 試題。

### 為何沒有「官方 Past Paper」？
政府只公開中、英文各一條參考題目，並沒有公開歷年試卷、評分準則或標準答案。網站因此以「官方樣本 + 公開回憶 + 原創模擬」三層方式設計，並在 Past Paper 頁清楚標示來源及限制。

---

## 自訂內容

### 修改考試日期
默認日期在 `assets/js/data.js` 的 `JRE.data.exam.date`。使用者也可以在瀏覽器 localStorage 的 `jre2026.state.v1.examDate` 覆寫（格式：ISO 8601，例如 `2026-12-05T09:00:00+08:00`）。

### 新增中文題
在 `assets/js/questions.js` 的 `JRE.data.chinesePrompts` 加入物件，跟隨現有欄位：

```js
{
  id: "zh-new",
  title: "題目名稱",
  theme: "房屋",
  difficulty: 2,
  minutes: 80,
  type: "立場題",
  background: "背景…",
  prompt: "題目…",
  asks: ["分析…", "表明…", "提出…"],
  outline: { intro, points: [], stance, recommendations: [], conclusion },
  keyTerms: [],
  traps: []
}
```

### 新增英文個案
在 `JRE.data.englishTasks` 加入物件，跟隨現有欄位；`data` 支援 `facts`、`table`、`quotes` 三種 block。

### 新增模擬卷
在 `JRE.data.mockSets` 加入一組 `en` 及 `zh` 的 id 配對。

### 新增語文題／詞卡
在 `assets/js/data.js` 的 `zhQuiz`、`enQuiz`、`flashcards` 加入物件。

### 修改 21 日清單
在 `assets/js/data.js` 的 `checklist` 修改；`day` 用 1–21，`link` 指向相關頁面。

---

## 進度儲存

- localStorage key：`jre2026.state.v1`
- 內容包括：清單、收藏、完成題目、quiz 紀錄、模擬試紀錄、詞卡、草稿、筆記、活動、每週目標、頁面到訪。
- 進度頁可「匯出進度 JSON」及「匯入進度」。
- 清除瀏覽器資料會失去進度；考試前建議匯出備份。

---

## 瀏覽器支援

建議使用最新版本的 Chrome、Safari、Edge 或 Firefox。網站使用：

- CSS custom properties、`color-mix()`、`clamp()`
- IntersectionObserver
- localStorage
- Blob download
- `URLSearchParams`

在非常舊的瀏覽器可能會有視覺差異，但主要功能仍可用。

---

## 已知限制

- 這是靜態網站，沒有後端、帳戶或跨裝置同步。
- 自評 rubric 不是官方評分；分數只供個人追蹤。
- 英文個案及數據是虛構的，不能當作真實政策資料引用。
- 外部連結可能隨時間失效。
- 列印速查表在部分瀏覽器可能因字體大小而變成兩頁；可在列印對話框調整縮放。

---

## 開發 / 驗證

已完成：

- 所有 JS 以 `node --check` 檢查語法
- 所有本地連結及資源存在
- 無重複 HTML id
- 以 Chrome headless 截圖檢查桌面及手機版面
- Lighthouse（首頁、指南、兩卷、題庫、模擬試、Past Paper、資源、進度、速查表）：
  - Accessibility 100
  - Best Practices 100
  - SEO 100
- 功能測試：導航、搜尋、主題切換、時間分配器、題庫篩選／收藏、quiz、flashcards、模擬試計時／草稿／交卷／自評／儲存、進度清單、每週簡報、回憶記錄器

---

## 免責聲明

本網站為個人／教學用途的獨立備試資源，並非香港特別行政區政府、公務員事務局或任何招聘部門的官方網站。網站內的模擬題、範文、分數說法及政策分析不代表官方立場，亦不構成任何招聘或法律意見。考試安排、資格及成績要求請以官方最新公布為準。
