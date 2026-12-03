# `s5a-maths` 與 `mock`（DSE Mock Fighter）深度對比研究報告

> **研究基準**：一手來源對照 `/tmp/s5a-maths-ref`（`s5a-maths` 唯讀快照，簡稱 `s5a-maths/...`）與 `/home/t073/CodeBuddy/mock`（`mock` 工作區及 `git` 歷史 `f369e1b`..`fe40e8d`，簡稱 repo 相對路徑）。  
> **查證時間**：2026-12-03（涵蓋已驗證之靜態檢查 `tools/build.py --check`、`tools/smoke_test.js`、`git status`、`git diff -w` 及 Python 全量掃描）。

---

## 1. 文件與規範盤點（`s5a-maths` 既有設計／寫作／測試文件）

`s5a-maths` 在工程實作之外維護了一套完整的多層產品與技術文件，把「內容撰寫規則」、「UI token 與雙語排版」、「圖形幾何驗證」及「發佈測試閘門」寫成可執行的契約；反觀 `mock` 目前僅有 agent 工作流約定（[AGENTS.md](file:///home/t073/CodeBuddy/mock/AGENTS.md) 與 `docs/agents/`），尚未建立產品定位、內容寫作、UI 交接及領域詞彙文件。

### 1.1 `s5a-maths` 既有文件一覽與核心規範

| 一手檔案 | 性質與涵蓋範圍 | 定義的關鍵規範（摘要） |
|---|---|---|
| `s5a-maths/PRODUCT.md`（L1–L63） | 產品憲章（Impeccable schema） | 定義目標用戶（S.K.H. Bishop Baker 5A 班）、核心定位（Exam-faithful per-question review）、五大原則（Keep the paper intact、Attempt before explanation、Explain the reasoning、Treat the data as the product、Respect the student）、`//` 平行寫法、離線優先及發佈閘門。 |
| `s5a-maths/README.md`（L1–L315） | 系統地圖與日常操作手冊 | 檔案地圖、`build.py`（S1–S21）／`smoke_test.js`／`preview_figures.py` 指令與收工準則、Khan Academy v2 視覺規範、LLM Prompt 雙層生成機制、`circle.js` 色彩語意與 `ref` 定理簡寫、章節心得架構、`figpack → figimport` 流程、內容四原則（自然英文書面語、`//`、`localStorage` `s5a-progress:v1`）。 |
| `s5a-maths/docs/ADD-CONTENT-HANDOFF.md`（L1–L837） | 內容作者與交接規範 | 題目 JSON 骨架、`mc`/`long`/`tf` 題型規則、`answerInput` 核對與 3 s.f. 判等規則（§4b）、提交後對答案（§4c）、Review 模式（§4d）、圓幾何座標／簡寫／雙語公式同步（§4e–§4i）、**九條內容寫作硬規則**（§6：數式純英文、單行 ≤ 約 44 字按 `=`/`\Rightarrow` 前斷行、不標籤學生、禁用 `**`、運算次序 `[ ]`、教學卡 `{{math:N}}` 置末、`alt` 與 `tip` 分離、`traps` 排序 S18、自然英文不用受控語言）及各章驗收紀錄（§9.1–§9.33）。 |
| `s5a-maths/docs/UI-DESIGN-HANDOFF.md`（L1–L221） | UI 設計與前端交接規範 | Design tokens 紀律（1 主色 `#4f46e5` + 1 強調色 `#f97316` + 狀態三色，禁寫死色碼）、`.part-btn::before` 狀態色條與內容卡角色色帶分離（§2.1–§2.2）、`.mchips`（§2.3）、互動示範無拖放／純文字規則（§2.5）、**中英顯示規則**（§3：`setPair` vs `setPairLines` vs `setPairArrow` 避免並列雙重箭頭）、Windows Chrome 截圖與 `mobile-harness.html` 390px 驗收流程（§4）、P0/P1 完成紀錄與 P2 待辦（§5–§6）。 |
| `s5a-maths/tools/doc-extract/README.md`（L1–L40） | `.doc` 試卷抽取指引 | WordOpenXML + `transcript.py` / `extract_media.py` / `runs.py` / `vml_dump.py` / `analyze_fig.py` 流程與 Equation 3.0 WMF / `w:sym` / VML 座標系說明。 |
| `s5a-maths/data/src/theorem-abbreviations.json` | 共用幾何定理簡寫表 | 核對課本 `5A11_E.pdf` p.11.76–11.78 的 22 個官方簡寫及 `otherGeometryReasons`。 |
| `s5a-maths/.impeccable/config.json`（L1–L3） | Impeccable 設定 | 記錄 `{"buildPath": "code"}`。 |

### 1.2 `mock` 現有文件與缺口

* **現有文件**：僅有 [AGENTS.md](file:///home/t073/CodeBuddy/mock/AGENTS.md)（L1–L13）、[docs/agents/domain.md](file:///home/t073/CodeBuddy/mock/docs/agents/domain.md)、[docs/agents/issue-tracker.md](file:///home/t073/CodeBuddy/mock/docs/agents/issue-tracker.md)、[docs/agents/triage-labels.md](file:///home/t073/CodeBuddy/mock/docs/agents/triage-labels.md)，屬於 GitHub Issues（`math-lov/dse-mock-fighter`）與 `/grill-with-docs` 流程設定。
* **關鍵缺口**：
  1. 缺少產品定位文件（`PRODUCT.md`）與專案入口說明（`README.md`）——導致 `mock` 的品牌文字、目標受眾（HKDSE 考生 vs 5A 班）與功能範圍（是否包含 `classwork`/`notes`/`demos`/`llmPrompt`）未曾正式拍板。
  2. 缺少內容寫作與對卷標準（相當於 `s5a-maths/docs/ADD-CONTENT-HANDOFF.md`）——直接導致 `school-b-p1.json` 出現雙反斜線 LaTeX、`\t` 控制字元、非 DSE 課綱公式、過早四捨五入、`keywords` 覆蓋斷層等問題（詳見第 4 節）。
  3. 缺少 UI 設計與雙語渲染交接規範（相當於 `s5a-maths/docs/UI-DESIGN-HANDOFF.md`）——直接導致 commits `3616e29`..`fe40e8d` 改寫播放器時寫死 hex 色碼、忘記使用 `setPairArrow()`、留下孤立 `}` 及誤刪原有按鈕（詳見第 2.3 與第 5 節）。
  4. 缺少 `GLOSSARY.md` 與 `docs/adr/`（[AGENTS.md](file:///home/t073/CodeBuddy/mock/AGENTS.md#L11-L13) 已預留架構，目前尚未建立）。

---

## 2. 功能對照矩陣（`s5a-maths` vs `mock`）

### 2.1 站點殼層對比

| 項目 | `s5a-maths`（`/tmp/s5a-maths-ref`） | `mock`（`/home/t073/CodeBuddy/mock`） | 差異與風險 |
|---|---|---|---|
| `index.html` | 品牌「5A 數學溫習站 · 5A Maths Revision」；同時列「測驗檢討」與「課本練習」（`s5a-maths/index.html:L6-L64`）；「用法」第 1–8 點與實際功能完全對應（L66–L134）。 | 品牌改為「文憑試模擬卷精研站 · DSE Mock Fighter」，`#parts` 標題改為「模擬卷檢討」（[index.html:L6-L58](file:///home/t073/CodeBuddy/mock/index.html#L6-L58)）；但「用法」第 1、4、5、7 點仍照搬 `s5a-maths` 舊文案（[index.html:L72-L122](file:///home/t073/CodeBuddy/mock/index.html#L72-L122)）。 | `index.html` 頁底 `usage` 與現行 `site.json` / `app.js` 行為多處矛盾（詳見第 5 節）。 |
| `quiz.html` | `<title>測驗檢討 · 5A 數學溫習站</title>`（`s5a-maths/quiz.html:L6`），載入 `index.js`、`figures.js`、`parts.js`、`demos.js`、`circle.js`、`inequalities.js`、`app.js`，`window.__V = "ea9eddae"`。 | `<title>逐題檢討 · 文憑試模擬卷精研站</title>`（[quiz.html:L6](file:///home/t073/CodeBuddy/mock/quiz.html#L6)），script 載入鏈相同，`window.__V = "2bf9944a"`（[quiz.html:L43-L50](file:///home/t073/CodeBuddy/mock/quiz.html#L43-L50)）。 | 殼層結構一致，仍保留 `circle.js` / `inequalities.js` / `demos.js` / `parts.js` 載入但目前零使用。 |
| `chapter.html` | 由 `build.py`（`STAMP_HTML`）同步更新 `window.__V = "ea9eddae"`；配合 `site.json` `classwork.chapters` 運作（`s5a-maths/chapter.html:L1-L54`）。 | 仍沿用 `<title>課本練習 · 5A 數學溫習站</title>`（[chapter.html:L6](file:///home/t073/CodeBuddy/mock/chapter.html#L6)），版本戳停留在舊值 `e341820c`（[chapter.html:L11, L45](file:///home/t073/CodeBuddy/mock/chapter.html#L11-L45)）。 | 漏出殘留品牌文案；且因 `mock/tools/build.py:L807` 移除 `"chapter.html"`，其快取戳永遠不會更新。 |
| `notes.html` | 存在（`s5a-maths/notes.html:L1-L54`），動態載入 `data/notes-<id>.js`。 | **不存在**（[assets/app.js:L1027](file:///home/t073/CodeBuddy/mock/assets/app.js#L1027) 仍有 `renderNotes` 相關程式碼）。 | 若日後無章節心得功能，相關死碼與 `build.py` S21 成為多餘負荷。 |
| `demos/` | 11 個獨立互動示範頁（`code`、`combination`、`complement`、`floor`、`grouping`、`menu`、`path`、`slot-in`、`tie-up`、`venn-calc`、`venn`）。 | **不存在**（但 `assets/demos.js` 與 `assets/parts.js` 仍完整保留）。 | 缺少獨立頁外殼，現有 `demos.js` 處於「已載入但無卡片引用」狀態。 |
| `data/src/site.json` | 含 `llmPrompt: true`、`parts`（25 個課題，含 `quiz` 與 `classwork`）、`classwork.chapters`、`comingSoon` 等（`s5a-maths/data/src/site.json:L1-L1215`）。 | `llmPrompt: false`（[site.json:L7](file:///home/t073/CodeBuddy/mock/data/src/site.json#L7)）；`parts` 僅 1 份 `school-b-p1`（`questions: 19, marks: 105`）；無 `classwork` 區塊；`comingSoon` 仍寫「陸續加入 School B Paper 1 的甲(二)部、乙部…」（[site.json:L83-L86](file:///home/t073/CodeBuddy/mock/data/src/site.json#L83-L86)）。 | `comingSoon` 已過時（甲(二)部與乙部已在 `e1c2fa9` 完成）；`llmPrompt: false` 與 `index.html` 用法矛盾。 |
| `package.json` | `name: "s5a-maths"`，scripts 含 `build`、`check`、`figures`、`test`，`devDependencies: { "jsdom": "30.0.1" }`（`s5a-maths/package.json:L1-L15`）。 | **一字未改複製**（[package.json:L1-L15](file:///home/t073/CodeBuddy/mock/package.json#L1-L15)），仍寫 `"name": "s5a-maths"`、`"description": "5A 數學溫習站..."` 及 `"figures": "python tools/preview_figures.py"`。 | 執行 `npm run figures` 會立即失敗（`mock/tools/preview_figures.py` 不存在）；且 `node_modules` 未安裝時 `s5a-maths` 式 `jsdom` 測試無法直接開跑。 |
| `localStorage` keys | `LANG_KEY = "s5a-lang"`、`PROG_KEY = "s5a-progress:v1"`、`SOL_KEY = "s5a-sol:v2"`（`s5a-maths/assets/app.js:L16-L18`、`s5a-maths/assets/demos.js:L77`）。 | **完全相同**：`s5a-lang`、`s5a-progress:v1`、`s5a-sol:v2`（[assets/app.js:L16-L18](file:///home/t073/CodeBuddy/mock/assets/app.js#L16-L18)、[assets/demos.js:L77](file:///home/t073/CodeBuddy/mock/assets/demos.js#L77)）。 | **同網域嚴重碰撞風險**：兩站均託管於 `https://math-lov.github.io`（同一 origin），瀏覽器共享 `localStorage`。在 `mock` 按首頁「清除本機『已掌握』記錄」（`#reset`）或寫入 `hints`/`picked`/`ans`，會**直接覆寫或清光學生在 `s5a-maths` 的溫習進度**（反之亦然）。 |

---

### 2.2 題目與互動功能對比

| 功能／欄位 | `s5a-maths` 程式碼與資料現況 | `mock` 程式碼與 `school-b-p1.json` 現況 | 差異評析 |
|---|---|---|---|
| `parse`（逐句拆解） | `app.js` `parseCard()`（L2317）完整支援；`build.py` S17 驗證原文逐字串接；`ch18-quiz`（11/11）、`ch18-test`（10/25）、`ch17-test`（1/15）已實作。 | `app.js` 保留 `parseCard()`（[L2327](file:///home/t073/CodeBuddy/mock/assets/app.js#L2327)），但 `school-b-p1.json` **0 / 19 題**使用。 | DSE Paper 1 長題（如 Q10、Q14、Q18、Q19）英文條件繁複，缺少拆句鷹架。 |
| `review`（反思追問） | `app.js` `reviewThinking()`（L1615）／`reviewPractice()`（L1699）支援；`build.py` S20 驗證；`ch18-quiz`（11/11 題）完整啟用（含錯誤回饋、跟進選擇題、自我確認才標記掌握）。 | `app.js` 保留函式（[L1624, L1708](file:///home/t073/CodeBuddy/mock/assets/app.js#L1624)），`school-b-p1.json` **0 / 19 題**使用。 | 與 `s5a-maths` 一般測驗一致，未開啟 post-quiz review 模式。 |
| `anim`（圓形幾何逐步圖解） | `assets/circle.js`（1003 行）；第 11–12 章共 8 個課題（`ch11-1`..`ch12-revision`，逾 320 題）使用 `cg-split` 左圖右步播放器及共同定理簡寫 `ref`。 | 載入 `circle.js`（1003 行），`school-b-p1.json` **0 / 19 題**使用（本卷無圓幾何大題；Q19 內切圓屬坐標幾何）。 | 引擎保留但本卷未用。 |
| `inequalityAnim`（不等式逐步動畫） | `assets/inequalities.js`（896 行）；第 10 章四個課題共 226 / 239 題使用 `cg-split` 互動數線／拋物線播放器（`build.py` S22 驗證）。 | 載入 `inequalities.js`（896 行），**0 / 19 題**使用。Q7（複合不等式 `or`）僅用靜態 `numline-q7`。 | `mock` 已有現成引擎卻未於 Q7 啟用 `inequalityAnim`。 |
| `cards`（教學卡） | 全 17 個 `classwork` 小節均有 3–7 張教學卡（`build.py` S14 驗證），支援 `{{math:N}}` 與 `demo`。 | `app.js` 支援渲染，`school-b-p1.json` **0 張**（無 `cards` 欄位）。 | 測驗卷模式通常不設教學卡（與 `ch10-test` / `ut-review` 相同）。 |
| `demos`（互動示範） | `assets/demos.js`（3261 行）支援 16 種 `DEMO_TYPES`（`build.py:L628-L630`），掛載於教學卡及 `demos/*.html`。 | `assets/demos.js` 完整複製，無 `cards` 亦無 `demos/` 獨立頁。 | 程式碼冗餘載入。 |
| `introSteps`（總覽引導） | **25 / 25 課題全數提供**（2–6 條），避免總覽頁引言過長（`build.py` S16）。 | **0 條**（`school-b-p1.json` 頂層僅 `id`, `title`, `intro`, `sections`）。 | 缺少溫習建議與各部比重拆解步驟。 |
| `classPerf`（全班表現） | `ut-review.json` 啟用（總覽統計＋每題 `avg`/`facility`/`rank` chips，`build.py` S20 驗證）。 | **未使用**。 | Mock 卷若無校內統計數據則屬預期差異，但可考慮是否要留欄位供日後輸入分數。 |
| `llmPrompt`（AI 提問） | `site.json:L7` 為 `true`，題底「複製提問 Prompt（整題）」＋每步「問 AI」。 | `site.json:L7` 設為 `false`（[site.json:L7](file:///home/t073/CodeBuddy/mock/data/src/site.json#L7)），且改版後的 `sol-gate` 播放器亦未渲染 `.pm-step`。 | 功能被關閉但 `index.html:L119-L122` 仍宣傳此功能。 |
| `answerInput`（長題輸入核對） | `site.json` 標記 `"answerInput": true`（覆蓋 8 個非圓幾何課題及第 11–12 章），`answers[]` 含自動抽出或明寫的 `input`，支援分數與 3 s.f.。 | `site.json:L24` 為 `true`；19 題中部分數值小題有 `input`（如 Q3=`126`、Q5=`10`、Q6=`648`、Q7(b)=`-1`、Q8=`8.64` 等），符號／證明題寫 `null`。 | Q18(a)(i) 有 `input: "78.0"`，但 (b)「同意/不同意」或 Q11(b) 等文字判斷題為 `null`；另 `Q11.answers[1..2]`、`Q14.answers[1]`、`Q17.answers[1]`、`Q18.answers[2]` 的 `math` 欄出現 `\t` 跳脫錯誤（見第 4 節）。 |
| `alt`（另一解法） | 用 `<details class="alt-box">` 預設收起（`ch17-1` 8 題、`ch17-3`、`ch17-quiz`、`ch18-4`、`ut-review` 等均有採用，`build.py` S13 驗證）。 | 僅 **1 / 19 題**（Q8 面積比法）有 `alt`，且其 `zh` 欄有 `\triangle` 寫成 `\t` 的 bug。 | 多題可用 DSE 替代法（如 Q18(b) 餘弦定理法、Q19(b) 圖像變換法）卻未善用 `alt`。 |
| `traps`（常見錯誤） | **25 / 25 課題 100% 覆蓋所有題目**（如 `ch10-test` B3 有 4 條、`ut-review` 19 有 5 條）。 | 19 / 19 題皆有（共 45 條），但覆蓋不均（Q16 僅 1 條），且 Q12、Q15、Q16、Q18、Q19 的 `traps[].zh` 含有雙反斜線 LaTeX 錯誤。 | 有結構無品管，部分陷阱出現渲染損壞。 |
| `keywords`（題目字眼） | **所有 6 份測驗／溫習卷 100% 題目皆有**（`ch10-test` 11/11、`ch17-quiz` 11/11、`ch17-test` 15/15、`ch18-quiz` 11/11、`ch18-test` 25/25、`ut-review` 9/9）。 | 僅 **9 / 19 題**（47%）有 `keywords`：Q1–Q3、Q5–Q10 有；**Q4 及 Q11–Q19 全無**。 | 越深越需要拆解關鍵字眼（如 `partly varies`、`remainder`、`frustum`、`circumcentre`、`inscribed circle`）的 A2 與 B 部反而空白。 |

---

### 2.3 核心程式碼差異（`assets/app.js` 與 `assets/style.css`）

#### (A) `s5a-maths` 原生雙層機制：`anim-card`（「Figure, step by step」）vs `sol-gate`（「逐步提示」）
在 `s5a-maths` 中，兩個元件各司其職、互不取代：
1. **「逐步圖解 / Figure, step by step」**（`s5a-maths/assets/app.js:L2866-L2888`）：
   - 僅當題目擁有結構化幾何資料 `q.anim`（`circle.js`）或不等式資料 `q.inequalityAnim`（`inequalities.js`）時，在題目卡下方、題解卡上方獨立掛載 `<div class="card anim-card">`。
   - 播放器使用 `.cg.cg-split` 左右分欄（左圖右步），內建自己的 `Next step →`、`← Back`、`Restart`、`Auto play ▶` 與定理簡寫 `ref` 區，箭頭全數透過 `buttonLabel` / `setPairArrow` 隔離在 `<span class="arw" aria-hidden="true">` 之外。
2. **題解卡與 `sol-gate`**（`s5a-maths/assets/app.js:L2610-L2798`）：
   - 當 `solHidden()` 為真（預設收起）時，`stepsHost`（`.steps.sol-body`）渲染已揭曉的 `all.slice(0, shown)` 個 `.step` 完整卡片（保留步驟標題、`marking` 批改欄、數學公式、`zh`/`en` 解說、`.flip-note`、`.hl` 重點框、步驟附圖及「問 AI」按鈕）。
   - `sol-gate` 位於 `stepsHost` 與 `.sol-extra` 之後，內含：引導語 `UI.hint`、計數「已顯示 n / N 步」、以及三個明確按鈕：
     - `[data-hint]`：**顯示提示（第 n+1 / N 步）**（或全部顯示後的 `UI.hintsDone`）
     - `[data-peek]`：**顯示答案／收起答案**（只切換 `.answer-box.sol-answer.on`，不揭露步驟，方便做完先對答案）
     - `[data-all-steps]`：**顯示全部題解**（直接執行 `setSolHidden(false)` 展開完整步驟、陷阱、技巧與另一解法）
   - 同時 `assets/style.css:L810, L813-L814` 配合 `body[data-sol="hide"]` 收起 `.sol-extra` 與 `.sol-answer`。

#### (B) `mock` commits `3616e29`..`fe40e8d` 的演變與造成的退化／衝突
透過 `git log -p 3616e29^..fe40e8d` 查證，`mock` 在 2026-12-03 上午連續四個 commit 對 `sol-gate` 進行了大幅改寫：

1. **`3616e29`（加「逐步動畫播放器」）**：
   - 在 `assets/app.js` 新增模組級 `AUTO_PLAYING`、`AUTO_TIMER`、`stopAuto()`（現位於 [L3062-L3064](file:///home/t073/CodeBuddy/mock/assets/app.js#L3062-L3064)）與 `revealPrev()` / `restartSteps()`（[L2630-L2642](file:///home/t073/CodeBuddy/mock/assets/app.js#L2630-L2642)），並在 `sol-gate` 加入進度條、`▶ 自動播放`、`← 上一步`、`↻ 重播`。此階段仍保留 `all.slice(0, shown)` 累積步驟與 `data-hint`/`data-peek`/`data-all-steps`。
2. **`b187246`（Q18/Q19 圖改為逐步動畫）**：
   - 把 `school-b-p1.json` 中 Q18 的 `solution.figures: ["q18b-cross"]` 移至 `steps[6].figure`，把 Q19 的 `solution.figures: ["graph-q19"]` 移至 `steps[5].figure`（將靜態圖掛入特定步驟）。
3. **`27d270e`（播放器改為左右分欄長格）**：
   - **關鍵轉折**：將 [assets/app.js:L2645](file:///home/t073/CodeBuddy/mock/assets/app.js#L2645) 由 `all.slice(0, shown)` 改為 `(solHidden() ? [] : all)`，把 `sol-gate` 移至 `stepsHost` 上方並改成只顯示單一步驟（`cur = shown > 0 ? all[shown - 1] : null`）的 `.sol-player-body`（左欄圖或放大公式，右欄步驟標題與解釋）。
4. **`fe40e8d`（播放器改為 s5a-maths「Figure, step by step」格式）**：
   - 進一步把 `sol-gate` 改造成仿 `circle.js` 的「逐步圖解 / FIGURE, STEP BY STEP」雙卡播放器（[assets/app.js:L2697-L2791](file:///home/t073/CodeBuddy/mock/assets/app.js#L2697-L2791)），同時移除 `cur.title`、移除 `UI.hint`、並**徹底刪除 `[data-hint]`、「顯示答案 `[data-peek]`」及「顯示全部題解 `[data-all-steps]`」按鈕**；並在 [assets/style.css:L2122-L2138](file:///home/t073/CodeBuddy/mock/assets/style.css#L2122-L2138) 新增樣式時留下孤立 `}` 與硬寫色碼。

**以上改動造成的具體功能退化與架構衝突**：
1. **累積步驟閱讀體驗消失**：在預設收起題解狀態下，學生無法像 `s5a-maths` 一樣「一邊看前面 1..k-1 步推導、一邊推第 k 步」；每次按 Next 只看見當前單一步（`all[shown - 1]`），跨步參照必須反覆按 `Back` 或展開全部題解。
2. **步驟重要欄位在播放器內遺失**：`.sol-player-right` 刪除了 `cur.title`（`fe40e8d` 移除 `.sol-player-title`），且完全沒有渲染 `cur.highlight`（重點框）、`cur.flip`（變號警示）與 `.pm-step`（「問 AI」按鈕）；當無 `cur.figure` 時 `cur.math` 放到左欄（無 `title` 上下文），只有展開整題題解才能看見完整資訊。
3. **「偷睇答案」與「展開全部題解／陷阱／技巧」入口斷裂**：刪除 `data-peek` 與 `data-all-steps` 後，學生就算按到最後一步（`Step N of N`），`sol-gate` 內沒有任何按鈕可揭曉答案欄（`.sol-answer`）或顯示 `.sol-extra`（`traps`、`tip`、`alt`、`sol.figures`）；`Next step` 變灰後畫面停留在最後一步，學生必須捲回頁面頂欄按 `#sol-toggle`（「顯示題解」），與 [index.html:L99-L107](file:///home/t073/CodeBuddy/mock/index.html#L99-L107) 的操作說明直接衝突。
4. **語意與文案混亂**：把純文字／代數題解面板命名為 `"FIGURE, STEP BY STEP"`（大寫英文）與「逐步圖解」，但多數題目並無圖形（左欄只顯示一條純公式）；`s5a-maths` 原有的 `.cg-split` 樣式與命名空間完全未被重用，反而另造了一套 `.sol-player-*` CSS。
5. **雙語箭頭與狀態殘留缺陷**：`Next step →`、`← Back`、`↻ Restart`、`⏸ 暫停` 未使用 `setPairArrow()`（詳見第 5 節）；另若在自動播放途中按頂欄 `#sol-toggle` 展開題解（`setSolHidden(false)`），`setSolHidden` 未呼叫 `stopAuto()`，使 `AUTO_PLAYING` 與計時器殘留至下一個 2.2 秒回呼才自行停止（[assets/app.js:L235-L242, L2625, L2786-L2789](file:///home/t073/CodeBuddy/mock/assets/app.js#L235-L242)）。

> **附註（`mock` 在 `app.js` 的合理微調）**：`mock` 新增的 `zh === en` 去重（[L25-L31, L43-L48](file:///home/t073/CodeBuddy/mock/assets/app.js#L25-L48)）、`loadPart()` 加上 `?v=`（[L1065](file:///home/t073/CodeBuddy/mock/assets/app.js#L1065)）及 `hasSubLabels` 避免無標籤單題出空圓點清單（[L1912-L1913](file:///home/t073/CodeBuddy/mock/assets/app.js#L1912-L1913)）皆屬正向補丁，但與 `sol-gate` 退化無關。

---

## 3. 建置與測試守門員差異（`tools/*`）

### 3.1 工具腳本盤點與對照

| 工具檔案 | `s5a-maths/tools/` | `mock/tools/` | 差異說明 |
|---|---|---|---|
| `build.py` | 1,072 行（S1–S22 檢查＋產出 `data/*.js`；`STAMP_HTML` 含 4 份 HTML） | 1,072 行（幾乎全同，僅 `build.py:L807` 把 `STAMP_HTML` 縮為 `("index.html", "quiz.html")`） | `mock` 漏了更新 `chapter.html` 的版本戳；且兩者原本就**沒有**攔截「雙反斜線 LaTeX」與「JSON 控制字元 `\t`/`\b`/`\f`/`\r`」。 |
| `smoke_test.js` | **4,450 行**：使用 `jsdom`＋真 `katex.min.js`＋`auto-render.min.js`＋注入真 `assets/style.css` 驗證 `getComputedStyle`、DOM 互動、錯誤重試、`.katex-error === 0`、雙語箭頭數、所有 HTML 版本戳。 | **125 行**：只用 Node `vm` 載入 `data/*.js` 驗 JSON 基本欄位（題數、分數加總、`parts`/`answers` 數量、部分 `input`、3 張圖存在），共 292 項資料檢查。 | **完全跳過前端執行**：不載入 `index.html`/`quiz.html`、不跑 `app.js`、不跑 KaTeX、不讀 `style.css`。 |
| `make_figures.py` | 686 行（`numline`/`graph`/`grid`/`venn`/`tree` SVG 生成器） | 686 行（完全相同） | SVG 生成邏輯一致。 |
| `preview_figures.py` | 36 行（用 PyMuPDF 將 `data/figures.js` 轉 2x PNG 至 `tools/_preview/` 供肉眼驗圖） | **缺漏** | 導致 `mock/package.json` 的 `npm run figures` 指令失效，且無圖形批量預覽機制。 |
| `preview_prompt.js` | 64 行（以 `jsdom` 預覽某題實際生成的 AI Prompt） | **缺漏** | — |
| `figcheck.py` / `figpack.py` / `figimport.py` / `figsheet.py` / `figshots.js` | 5 支圓幾何圖形座標角度驗證、抽圖打包、匯入與截圖檢查工具 | **全數缺漏** | 目前 `mock` 無圓幾何 `anim`，若未來納入幾何題 `anim` 需評估補回。 |
| `backup.py` / `mobile-harness.html` | 本機雙重快照腳本／390px 手機 iframe 預覽工具 | **缺漏** | `mock` 缺少 390px 離線手機排版驗證外殼。 |
| `doc-extract/*` / `make_worksheet_docx.py` / `verify_*.py` | `.doc` 抽取（6 檔）、DOCX 工作紙生成、各章專用數學驗證腳本（14 支） | **缺漏** | `mock` 採用 PDF 轉 PNG＋視覺轉錄，尚無對應各卷的獨立數學驗算腳本（如正餘弦定理、四捨五入精度核對）。 |

### 3.2 為何 `mock` 漏過 41 處 `\\` LaTeX 過度轉義、6 處 `\t` 控制字元與 `style.css` 語法錯？

1. **為何漏過 41 處 `\\` 與 6 處 `\t`（實測 `python3 tools/build.py --check` 與 `node tools/smoke_test.js` 均回傳 exit 0）**：
   - 在 [tools/build.py:L82-L103](file:///home/t073/CodeBuddy/mock/tools/build.py#L82-L103) 中，`check_text()` 只檢查非空、`"**"`、`"$"` 成對、`rad` / `\frac{\pi}` 及中文字數（≥ 8 字），**完全沒有檢查雙反斜線 LaTeX 指令**（在 JSON 字串寫成 `"\\\\frac"`，經 `json.load()` 後變成 Python 字串 `"\\frac"`，送進 KaTeX 時 `\\` 會被解析成「強制換行」後接純文字 `frac`）。
   - 同時 `check_text()` 亦無檢查因 JSON 單反斜線誤寫導致的控制字元（如 `"\text"` 變成 ASCII TAB `0x09` + `"ext"`、`"\triangle"` 變成 TAB + `"riangle"`）。
   - 在 `s5a-maths/tools/smoke_test.js`（例如 `L200, L639, L864, L1606, L2323`）中，每個題目都會經過真 `katex.min.js` + `autoRender` 渲染並斷言 `$$(".katex-error").length === 0`（及檢查內容）；雖然單純 `\\frac` 在某些情況下可能不會拋出 `.katex-error` 而是錯誤斷行渲染成斜體字 `frac`（因此**更需要在 `build.py` 靜態掃描攔截**），但像 `Q14.answers[1].math` 等含 `\t` 控制字元與非預期換行則可被 `jsdom` + KaTeX / DOM 檢查直接暴露。`mock` 把 `smoke_test.js` 簡化為 125 行純資料檢查後，連 DOM 與 KaTeX 都沒有載入，自然零防護。
2. **為何漏過 `assets/style.css:L2122` 的孤立 `}`**：
   - `s5a-maths/tools/smoke_test.js:L342-L383` 會讀取 `assets/style.css` 並透過 `bootCss()` 注入 `jsdom` 檢查關鍵 selector 的 `getComputedStyle` 與規則存在性；雖然瀏覽器／jsdom CSSOM 遇孤立 `}` 會做錯誤復原，但 `mock` 的 125 行 `smoke_test.js` 根本沒有讀取或解析 `assets/style.css`（也沒有任何 CSS 語法括號配對檢查），因此連低級的語法多餘右括號與違規硬寫色碼都無從察覺。

### 3.3 建議恢復與新增的自動化守門員清單

| 守門員類別 | 來源／定位 | 檢查內容 |
|---|---|---|
| **1. `build.py` 靜態 LaTeX 與 JSON 跳脫檢查**（新增） | `tools/build.py` `check_text()` / `check_question()` | ① 偵測任何字符串內的 `\\\\[A-Za-z]+`（區分合法矩陣／`cases` 換行 `\\\\ `）；② 偵測 ASCII 控制字元 `\t`、`\b`、`\f`、`\r`（攔截 `\text`、`\triangle`、`\frac`、`\beta`、`\right` 少寫反斜線的災難）；③ 檢查雙語字串不可含 `←`/`→`/`✓`/`✗`（應由 `setPairArrow` 輸出）。 |
| **2. `build.py` 版本戳清單對齊**（修復） | `tools/build.py:L807` | 視是否保留 `chapter.html`／`notes.html` 決定 `STAMP_HTML`，避免 `chapter.html` 殘留過期版本戳。 |
| **3. `jsdom` + 真 KaTeX + 真 CSS 整合 `smoke_test.js`**（從 `s5a-maths` 恢復並適配） | `tools/smoke_test.js`（配合 `package.json` `jsdom` 依賴） | 恢復 `boot()` 與 `bootCss()`：載入實際 `index.html`、`quiz.html`、`assets/app.js`、`assets/style.css`、真 `katex.min.js`；驗齊 19 題渲染後 `.katex-error === 0`、雙語切換無重複箭頭、MC／長題作答流程、`sol-gate` 互動按鈕、`window.__V` 一致性。 |
| **4. CSS 語法與 Design Token 檢查**（新增） | `tools/smoke_test.js` 或獨立檢查 | 驗證 `assets/style.css` `{` 與 `}` 深度全程平衡（不可歸零後多出 `}`）；可加警告檢查新增規則是否使用 `:root` tokens。 |
| **5. 數學內容深度覆蓋檢查**（從 `s5a-maths` 強化） | `tools/build.py` | 若拍板測驗卷必須逐題附 `keywords`（關鍵字眼）與 `traps`（常見錯誤），可將 `keywords` 缺失從忽略改為 warn/err，並檢查題幹數值／3 s.f. 精度一致性（類似 `s5a-maths` 的 `verify_*.py`）。 |
| **6. 圖形肉眼預覽腳本**（從 `s5a-maths` 恢復） | `tools/preview_figures.py` | 恢復此腳本使 `npm run figures` 可用，便於驗收 `q8-triangle`、`q13-stemleaf`、`q15-tree`、`q18-triangle`、`q18b-cross`、`graph-q19` 等圖形排版。 |

---

## 4. 題解品質對標（`s5a-maths` 範例長題 vs `mock` `data/src/school-b-p1.json`）

### 4.1 整體數據與對標範例

在 `s5a-maths` 的測驗檢討長題中（如 `s5a-maths/data/src/ch10-test.json` B3（9 分）拆成 **12 步**、中文平均 **76.0 字**、`keywords` 2 條、`traps` 4 條；`s5a-maths/data/src/ut-review.json` Q19（9 分）拆成 **9 步**、中文平均 **101.0 字**、`keywords` 3 條、`traps` 5 條），每一步都嚴格遵守「一個獨立數學動作＋白話解說為什麼＋對應 `(1M)`/`(1A)`」，且所有測驗／溫習卷的 `keywords` 與 `traps` 覆蓋率均為 **100%**。

反觀 [data/src/school-b-p1.json](file:///home/t073/CodeBuddy/mock/data/src/school-b-p1.json)（19 題、105 分），全題庫逐題量化指標如下：

| 題號 | 分部 | 分數 | 小題數 | 步驟數 | 步驟均長 (zh/en) | `keywords` | `traps` | `alt` | 圖數 | `parse` / `review` / `anim` |
|---|---|---|---|---|---|---|---|---|---|---|
| Q1 | A1 | 3 | 1 | 3 | 89.3 / 151.3 | 1 | 3 | 0 | 0 | 0 / 0 / 0 |
| Q2 | A1 | 3 | 1 | 3 | 77.0 / 126.0 | 1 | 2 | 0 | 0 | 0 / 0 / 0 |
| Q3 | A1 | 3 | 1 | 4 | 74.8 / 106.5 | 1 | 2 | 0 | 0 | 0 / 0 / 0 |
| Q4 | A1 | 4 | 3 | 4 | 80.8 / 112.5 | **0** | 3 | 0 | 0 | 0 / 0 / 0 |
| Q5 | A1 | 4 | 2 | 5 | 67.4 / 89.4 | 2 | 3 | 0 | 1 | 0 / 0 / 0 |
| Q6 | A1 | 5 | 2 | 5 | 60.2 / 93.8 | 2 | 3 | 0 | 0 | 0 / 0 / 0 |
| Q7 | A1 | 4 | 2 | 5 | 55.6 / 103.0 | 1 | 3 | 0 | 1 | 0 / 0 / 0 |
| Q8 | A1 | 5 | 2 | 8 | 87.8 / 94.1 | 2 | 4 | 1 | 1 | 0 / 0 / 0 |
| Q9 | A1 | 4 | 2 | 9 | 112.4 / 145.8 | 2 | 3 | 0 | 1 | 0 / 0 / 0 |
| Q10 | A2 | 6 | 2 | 6 | 93.7 / 108.5 | 1 | 2 | 0 | 0 | 0 / 0 / 0 |
| Q11 | A2 | 8 | 3 | 8 | 98.4 / 124.6 | **0** | 3 | 0 | 0 | 0 / 0 / 0 |
| Q12 | A2 | 7 | 3 | 6 | 139.3 / 148.2 | **0** | 3 | 0 | 0 | 0 / 0 / 0 |
| Q13 | A2 | 7 | 3 | 5 | 107.2 / 151.8 | **0** | 2 | 0 | 1 | 0 / 0 / 0 |
| Q14 | A2 | 7 | 2 | 6 | 119.7 / 149.2 | **0** | 2 | 0 | 1 | 0 / 0 / 0 |
| Q15 | B | 5 | 2 | 4 | 100.2 / 102.2 | **0** | 2 | 0 | 1 | 0 / 0 / 0 |
| Q16 | B | 4 | 2 | 4 | 132.8 / 116.2 | **0** | **1** | 0 | 0 | 0 / 0 / 0 |
| Q17 | B | 7 | 2 | 6 | 86.5 / 121.3 | **0** | 2 | 0 | 0 | 0 / 0 / 0 |
| Q18 | B | 7 | 3 | 7 | 122.7 / 109.3 | **0** | 2 | 0 | 2 | 0 / 0 / 0 |
| Q19 | B | 12 | 5 | 8 | 132.1 / 124.4 | **0** | 2 | 0 | 1 | 0 / 0 / 0 |

### 4.2 `school-b-p1.json` 具體品質問題完整盤點

#### (1) 41 處雙反斜線 LaTeX 字串（187 個 `\\cmd` token）＋ 6 處 JSON `\t` 控制字元錯誤
Python 遞迴掃描 `school-b-p1.json` 全欄位（已排除 `Q16.stem.en` 與 `Q16.stem.zh` 內 `\begin{cases}...\end{cases}` 的合法換行 `\\ `），共查獲 **41 個欄位路徑**（全數集中於 **Q10–Q19 的 `.zh` 欄位**：33 處 `solution.steps[i].zh` 與 8 處 `solution.traps[i].zh`）把單一 LaTeX 指令錯寫成雙反斜線 `\\\\cmd`（JSON 解析後為 `\\cmd`），令 KaTeX 把第一個 `\\` 當成換行符、指令名稱變純斜體字母：

* **Q10**（1 處）：
  * `Q10.solution.steps[5].zh`：`\\frac`, `\\times`（×2） — 例：`$= \\frac{1}{2} \\times 4 \\times 35 = 70$`
* **Q11**（3 處）：
  * `Q11.solution.steps[4].zh`：`\\times`
  * `Q11.solution.steps[6].zh`：`\\frac`, `\\Delta`
  * `Q11.solution.steps[7].zh`：`\\frac` — 例：`隻有 $x = -\\frac{5}{2}$`
* **Q12**（6 處）：
  * `Q12.solution.steps[1].zh`：`\\frac`（×3）, `\\pi`（×4）
  * `Q12.solution.steps[3].zh`：`\\frac`（×5）, `\\times`（×2）, `\\pi`（×4）
  * `Q12.solution.steps[4].zh`：`\\pi`（×6）, `\\sqrt`（×6）
  * `Q12.solution.steps[5].zh`：`\\pi`（×5）, `\\sqrt`（×2）, `\\frac`, `\\approx`
  * `Q12.solution.traps[1].zh`：`\\frac`（×3）, `\\times`, `\\pi`（×3）
  * `Q12.solution.traps[2].zh`：`\\pi`, `\\sqrt`（×2）
* **Q13**（2 處）：
  * `Q13.solution.steps[3].zh`：`\\frac`（×3）
  * `Q13.solution.steps[4].zh`：`\\frac`（×2）
* **Q14**（4 處）：
  * `Q14.solution.steps[0].zh`：`\\perp`, `\\triangle`, `\\frac`（×2）, `\\times`（×2）
  * `Q14.solution.steps[1].zh`：`\\frac`
  * `Q14.solution.steps[3].zh`：`\\Gamma`
  * `Q14.solution.steps[4].zh`：`\\triangle`（×3）, `\\frac`（×2）, `\\times`（×2）, `\\sqrt`（×2）
* **Q15**（4 處）：
  * `Q15.solution.steps[0].zh`：`\\frac`（×3）
  * `Q15.solution.steps[2].zh`：`\\times`, `\\frac`（×3）
  * `Q15.solution.traps[0].zh`：`\\frac`（×2）
  * `Q15.solution.traps[1].zh`：`\\times`, `\\frac`
* **Q16**（3 處）：
  * `Q16.solution.steps[1].zh`：`\\log`（×3）, `\\frac`（×3）
  * `Q16.solution.steps[3].zh`：`\\log`（×2）, `\\frac`（×3）
  * `Q16.solution.traps[0].zh`：`\\frac`
* **Q17**（3 處）：
  * `Q17.solution.steps[3].zh`：`\\frac`（×2）
  * `Q17.solution.steps[4].zh`：`\\frac`（×2）, `\\infty`
  * `Q17.solution.steps[5].zh`：`\\ge`, `\\infty`
* **Q18**（8 處）：
  * `Q18.solution.steps[0].zh`：`\\triangle`, `\\cos`, `\\angle`
  * `Q18.solution.steps[1].zh`：`\\sqrt`, `\\cos`, `\\circ`, `\\ldots`
  * `Q18.solution.steps[3].zh`：`\\sin`（×2）, `\\angle`（×2）, `\\frac`, `\\circ`（×4）
  * `Q18.solution.steps[4].zh`：`\\sin`（×2）, `\\circ`（×2）, `\\frac`, `\\times`
  * `Q18.solution.steps[5].zh`：`\\triangle`, `\\frac`, `\\ldots`
  * `Q18.solution.steps[6].zh`：`\\theta`（×3）, `\\sin`（×2）, `\\frac`（×2）, `\\circ`（×3）, `\\approx`
  * `Q18.solution.traps[0].zh`：`\\angle`, `\\circ`（×2）
  * `Q18.solution.traps[1].zh`：`\\sin`, `\\circ`
* **Q19**（7 處）：
  * `Q19.solution.steps[2].zh`：`\\frac`（×3）
  * `Q19.solution.steps[3].zh`：`\\frac`（×3）, `\\sqrt`（×2）（同一字串內前兩個 `\frac` 單反斜線正確，後段卻變雙反斜線！）
  * `Q19.solution.steps[4].zh`：`\\frac`（×3）, `\\sqrt`
  * `Q19.solution.steps[5].zh`：`\\sqrt`（×5）, `\\triangle`
  * `Q19.solution.steps[6].zh`：`\\frac`（×3）, `\\sqrt`（×5）
  * `Q19.solution.steps[7].zh`：`\\sqrt`（×5）**另含多餘 `\\ `**（`(2,\\ 2\\sqrt3-4)` 內應為 `\ `）
  * `Q19.solution.traps[1].zh`：`\\sqrt`（×4）

此外，掃描控制字元發現 **6 處單反斜線誤寫導致 JSON 解析成 ASCII TAB（`\t`）的嚴重錯誤**：
1. `Q8.solution.alt[0].zh`：`'\triangle BXE...'` → 實際字串含 `<TAB>riangle BXE`
2. `Q11.answers[1].math`：`'\text{ is a factor}'` → 實際字串含 `x-3 <TAB>ext{ is a factor}`
3. `Q11.answers[2].math`：`'\text{agree, two real roots}'` → `<TAB>ext{agree, two real roots}`
4. `Q14.answers[1].math`：`'\text{disagree}'` → `<TAB>ext{disagree}`
5. `Q17.answers[1].math`：`'\text{agree}'` → `<TAB>ext{agree}`
6. `Q18.answers[2].math`：`'\text{agree}'` → `<TAB>ext{agree}`

#### (2) 步驟過簡、跳步與題解推導事實錯誤
對比 `s5a-maths`（如 `ut-review` Q19 9 分拆 9 步、每步單一推理）與 [data/raw/school-b-p1-source.md](file:///home/t073/CodeBuddy/mock/data/raw/school-b-p1-source.md)：
* **步驟壓縮／跳步**：
  * **Q14(b)**（[school-b-p1.json:L1911-L1943](file:///home/t073/CodeBuddy/mock/data/src/school-b-p1.json#L1911-L1943)，全題 7 分僅 6 步，(b) 第 2 步單步塞進多個關鍵推論）：直接寫出「其中 $OB = 4\sqrt{2}$、$C$ 到 $OB$（$y=x$）的距離 $= \frac{|2c+4|}{\sqrt{2}}$，得 $\triangle OCB = 4c+8$」，未交代如何求得 $OB=4\sqrt{2}$ 與 $OB$ 直線方程 $y=x$，亦未解釋為何把絕對值 $|4c+8|$ 去掉正負號（事實上因 $C$ 在第四象限 $c>0$，故 $2c+4>0$，且若用標準 DSE 拆底高／坐標面積更無需依賴部分必修科學生不熟的點線距公式）。
  * **Q11(a)**（`steps[0]–[1]`）：未展示展開 $(2x^2+3x-5)(px^2+qx+r)$ 過程便直接列出係數比較方程。
  * **Q13(b)(ii)**（`steps[3]`，7 分僅 5 步）：總和直接跳至 `108 + 376 + (218+c) + 511 + 97`，未列各「莖」逐行加總。
  * **Q15**（5 分僅 4 步）與 **Q16**（4 分僅 4 步）：步驟數偏少（如 Q16 直接從換底公式跳到通分得二次方程，省略代數整理）；另 **Q12(c)** 在 [school-b-p1-source.md:L167](file:///home/t073/CodeBuddy/mock/data/raw/school-b-p1-source.md#L167) 明記官方評分錯寫 `7`、應為 `8`，但 `Q12` 題解與 `tip`/`traps` 並未註明此官方勘誤（對比 `s5a-maths` `site.json:L428` 與 `ADD-CONTENT-HANDOFF.md:§9.2` 的透明度做法）。
* **推導事實錯誤（必須修正）**：
  * **Q11(c) `steps[5]`**：`zh` 與 `en` 均寫道「`2x^2-8x+5` 再用長除法抽出 `(x-3)` 後餘 `2x^2-4x+1`」（[school-b-p1.json:L1469-L1471](file:///home/t073/CodeBuddy/mock/data/src/school-b-p1.json#L1469-L1471)）。**這是代數錯誤**：$2x^2-8x+5$ 是二次多項式，在 $x=3$ 時值為 $-1 \ne 0$，不可能被 $(x-3)$ 整除、更不可能除以一次式後商仍為二次式 `2x^2-4x+1`；實際上是先將 $f(x) - 5(2x+5)(3-x) = 0$ 抽出 $(2x+5)$ 得到三次因子 $(x-1)(2x^2-8x+5) + 2 + 5(x-3) = 2x^3 - 10x^2 + 18x - 18$（或在原式 $(x-1)(2x^2-8x+5)+2 = 2x^3-10x^2+13x-3 = (x-3)(2x^2-4x+1)$ 才對），再抽出 $(x-3)$ 得到 $(2x+5)(x-3)(2x^2-4x+6)=0$。

#### (3) 非標準 DSE 教法與過早四捨五入
1. **Q18(a)(ii) 過早四捨五入＋數值前後矛盾**（`Q18.solution.steps[3]`，[school-b-p1.json:L2400-L2403](file:///home/t073/CodeBuddy/mock/data/src/school-b-p1.json#L2400-L2403)）：
   - 公式與解說寫入已四捨五入的 `78.0`（$\sin\angle QPR = \frac{90\sin 55^\circ}{78.0}$），但按 `78.0` 實際算出 $\angle QPR \approx 109.06^\circ$（銳角 $70.94^\circ$），而題解卻寫「得 `70.8°` 或 `109.2°`」（這兩數實為未捨入 $PR = 78.049102\ldots$ 的計算結果 $70.8357^\circ$ / $109.1643^\circ$）。教學上既示範了「用捨入中間值代入」的壞習慣，算出的數字亦與所寫算式不符。
2. **Q18(b) 超出 DSE 必修課綱（Apollonius 中線公式）＋ 算錯中間值 ＋ 過早四捨五入**（`steps[5]–[6]`，[school-b-p1.json:L2426-L2446](file:///home/t073/CodeBuddy/mock/data/src/school-b-p1.json#L2426-L2446)）：
   - **非標準 DSE 教法**：`steps[5]` 使用課綱外的 Apollonius 中線定理 $QM^2 = \frac{2PQ^2+2QR^2-PR^2}{4}$；HKDSE 必修科標準做法是在 $\triangle PQM$ 直接用餘弦定理（已知 $PQ=26$、$PM = \frac{1}{2}PR \approx 39.0246$、$\angle QPR \approx 109.164^\circ$，一步得出 $QM$）。
   - **中間值數字誤差**：`steps[5]` 寫 `QM = 53.58...`，但實測用精確 $PR$ 算得 $QM = 53.526483\ldots$（用 $PR=78.0$ 算得 $53.544374\ldots$，用 $\angle QPR=109^\circ$ 算得 $53.453271\ldots$），均非 `53.58`。
   - **過早四捨五入＋前後不符**：`steps[6]` 寫 $\frac{45\sin 20^\circ}{53.6} \approx 0.2875$，但 $45\sin 20^\circ / 53.6 \approx 0.287144$（對應 $16.687^\circ$），而 `0.2875` 其實是由精確 $QM = 53.526483\ldots$ 算出的 $0.287538$（對應 $16.7106^\circ$）！
3. **Q19(b) 未按 1 分「Write down」用圖像變換法**（`steps[1]`，[school-b-p1.json:L2584-L2593](file:///home/t073/CodeBuddy/mock/data/src/school-b-p1.json#L2584-L2593)）：
   - 題目僅 1 分且寫 `"Write down"`（`tip` 亦正確指出「頂點 $x$ 坐標除以 3、$y$ 取負」），但 `steps[1]` 卻展開 $-(9x^2-12k^2x+4k^4+2k)$ 再代頂點公式 $-b/(2a)$，與 `tip` 教法脫節。
4. **Q19(d)(ii) 超出 DSE 必修課綱（質心／加權平均內心公式）**（`steps[6]`，[school-b-p1.json:L2639-L2646](file:///home/t073/CodeBuddy/mock/data/src/school-b-p1.json#L2639-L2646)）：
   - `steps[6]` 用「加權平均 $= \frac{8O + 4Q + 4\sqrt{3}R}{8+4+4\sqrt{3}}$」求內心。HKDSE 必修科並不教重心以外的內心邊長加權平均公式；標準 DSE 教法應利用 $\triangle QRO$ 在 $O$ 處為直角，設內心 $I(h,k)$ 或利用過 $O$ 的角平分線與圓心到切線距離 $= r$（例如 $OI = \sqrt{2}r$，或從 $OQ$、$OR$ 兩條互相垂直的切線斜率與點線距解出圓心）。

#### (4) 欄位不一致清單
* `keywords`：Q1–Q3、Q5–Q10 共 9 題有；**Q4 及 Q11–Q19 共 10 題全空**。
* `traps`：Q16 僅 1 條；其餘 2–4 條。
* `inequalityAnim`：Q7 為複合不等式並集題，已有 `assets/inequalities.js` 卻只配靜態 `numline-q7`。
* `parse`、`review`、`cards`、`introSteps`、`classPerf`：全卷皆空。
* `alt`：僅 Q8 有 1 條（且 `.zh` 含 `\t` 錯誤）。

---

## 5. UI/UX 缺陷清單（全數於一手檔案查證）

| 編號 | 一手檔案與行號 | 缺陷描述與實證 | 影響 |
|---|---|---|---|
| U1 | [assets/style.css:L2122](file:///home/t073/CodeBuddy/mock/assets/style.css#L2122) | 第 2122 行出現**孤立右大括號 `}`**（前無對應未閉合區塊，於 `fe40e8d` 修改時遺留）。 | CSS 語法錯誤，導致後面 `.sol-player-*` 規則依瀏覽器錯誤復原處理或遭後續驗證工具判錯。 |
| U2 | [assets/style.css:L2125-L2137](file:///home/t073/CodeBuddy/mock/assets/style.css#L2125-L2137) | 11 處直接硬寫色碼（`#4338ca`, `#e2def0`, `#faf7f2`, `#eee7db`, `#eef0fb`, `#dcdcf2`, `#dfe0f5`, `#4f46e5`, `#8b8b98`, `#d6d3e1`, `#fff`），違反 `UI-DESIGN-HANDOFF.md` §1「只用 `:root` token」規則。 | 破壞全站主題單一來源（連米白 `#faf7f2` 都與 `--bg: #faf7f3` 輕微偏差）。 |
| U3 | [assets/app.js:L2752, L2764, L2772, L2777](file:///home/t073/CodeBuddy/mock/assets/app.js#L2752-L2777) | 播放器 4 個按鈕將箭頭／符號寫入 `{ zh, en }` 而未使用 `setPairArrow()`（`下一步 →` / `Next step →`、`← 上一步` / `← Back`、`↻ 重播` / `↻ Restart`、`⏸ 暫停` / `⏸ Pause`）。 | 在預設「中英（both）」模式下顯示成「`下一步 →Next step →`」、「`← 上一步← Back`」、「`↻ 重播↻ Restart`」、「`⏸ 暫停⏸ Pause`」**雙重符號**。 |
| U4 | [assets/app.js:L2721, L2752](file:///home/t073/CodeBuddy/mock/assets/app.js#L2721-L2752) | 中文提示寫「按『`Next step`』或『`Auto play`』開始」，但主按鈕中文實際印「下一步 →」；而 Auto play 按鈕的 `zh` 卻寫成 `"▶ Auto play"`（暫停時卻又變中文 `"⏸ 暫停"`）。 | 中文模式中英夾雜且與實際按鈕文字對不上。 |
| U5 | [index.html:L72-L73, L97-L108, L119-L122](file:///home/t073/CodeBuddy/mock/index.html#L72-L122) vs [assets/app.js:L2697-L2791](file:///home/t073/CodeBuddy/mock/assets/app.js#L2697-L2791) & [site.json:L7](file:///home/t073/CodeBuddy/mock/data/src/site.json#L7) | 首頁「用法」第 1、4、5、7 點與現況嚴重矛盾：① 寫「測驗檢討／課本練習…第 17 章 17.1/17.2/17.3」（首頁實際為「模擬卷檢討」且無課本練習）；② 寫「顯示提示（第 n / N 步）」「顯示全部題解」（該組按鈕已於 `fe40e8d` 被刪除）；③ 寫「複製提問 Prompt（整題）／問 AI」（`site.json` 設為 `llmPrompt: false`）。 | 誤導首次使用學生按不存在的按鈕。 |
| U6 | [assets/app.js:L2645, L2697-L2791](file:///home/t073/CodeBuddy/mock/assets/app.js#L2645-L2791) | `sol-gate` 改寫後退化：① 收起題解時無法看到前面步驟、步驟標題（`cur.title`）、重點框（`highlight`）、變號警示（`flip`）；② 移除 `data-peek` 後無法只偷睇答案；③ 移除 `data-all-steps` 後走完最後一步仍無法在卡片內展開完整題解與陷阱／技巧；④ 展開題解（`setSolHidden(false)`）時未立即呼叫 `stopAuto()`。 | 學生操作卡在 `Step N of N`，需捲回頂欄按「顯示題解」。 |
| U7 | [chapter.html:L6, L11, L45](file:///home/t073/CodeBuddy/mock/chapter.html#L6-L45) & [tools/build.py:L807](file:///home/t073/CodeBuddy/mock/tools/build.py#L807) | `chapter.html` 標題殘留「5A 數學溫習站」，且因 `build.py` 的 `STAMP_HTML` 移除 `chapter.html`，其快取戳停留舊值 `e341820c`（`index.html`/`quiz.html` 為 `2bf9944a`）。 | 殘留舊站品牌與快取不一致。 |
| U8 | [package.json:L2, L5, L9](file:///home/t073/CodeBuddy/mock/package.json#L2-L9) | `package.json` 仍寫 `"name": "s5a-maths"`、`"description": "5A 數學溫習站..."`，且 `"figures": "python tools/preview_figures.py"` 指向不存在的檔案。 | 套件識別錯誤、`npm run figures` 報錯。 |
| U9 | [data/src/site.json:L7, L83-L86](file:///home/t073/CodeBuddy/mock/data/src/site.json#L7-L86) | `comingSoon` 寫「陸續加入 School B Paper 1 的甲(二)部、乙部…」，但 School B Paper 1 全卷 19 題（A1/A2/B）已於 `e1c2fa9` 上線；另 `llmPrompt: false` 亦與首頁文案不符。 | 首頁「之後會加」與實際已上線內容矛盾。 |
| U10 | [assets/app.js:L16-L18](file:///home/t073/CodeBuddy/mock/assets/app.js#L16-L18) & [assets/demos.js:L77](file:///home/t073/CodeBuddy/mock/assets/demos.js#L77) | `localStorage` key 未改名（`s5a-lang`、`s5a-progress:v1`、`s5a-sol:v2`）。 | 部署於 `math-lov.github.io` 同網域時與 `s5a-maths` 直接撞 key 互相覆寫或清除進度。 |
| U11 | `git status`（12 個 modified 檔案） | `.nojekyll`、`assets/demos.js`、`assets/parts.js`、`data/raw/school-b-p1-source.md`、`data/src/{figures,prompt-templates,school-b-p1,site}.json`、`package.json`、`tools/{build,make_figures}.py`、`vendor/katex/katex.min.css` 全檔顯示 modified（`git diff --shortstat`: `8707 insertions(+), 8707 deletions(-)`），經 `git diff -w --stat` 證實為**純 CRLF / LF 換行符改動**（跨 Windows/Linux 檢出所致）。 | 干擾 `git diff` 與後續 commit 審查，易掩蓋真正程式碼改動。 |

---

## 6. 待 `/grill-with-docs` 拍板的決策點清單

以下僅客觀列出待決策問題、影響範圍與可選方案，供架構／產品會議逐項拍板：

1. **產品定位與功能邊界（精簡版 vs 全功能繼承）**
   - **事實**：`mock` 保留了 `s5a-maths` 的 `chapter.html`、`demos.js`、`parts.js`、`circle.js`、`inequalities.js` 及 `app.js` 內的 `notes`/`review`/`parse` 引擎，但目前僅載入 1 份 Mock Paper 1（無課本練習、無章節心得、無獨立示範頁、`llmPrompt: false`）。
   - **決策點**：`mock` 的長期定位是「純模擬試卷逐題精研站」，還是也會收錄複習卡／章節筆記？
   - **選項**：
     - (A) **專注模擬卷**：移除未用的 `chapter.html`（及 `build.py` 對應檢查／`app.js` 冗餘路徑），同步更新 `index.html` 用法說明與 `site.json` `comingSoon`；決定 `llmPrompt` 究為開啟（`true`）抑或關閉並刪除「用法」第 7 點。
     - (B) **保留教學卡與互動模組**：保留引擎並在重點題（如 Q7 不等式用 `inequalityAnim`）與高難度題（如 Q14/Q18/Q19）逐步補上教學鷹架。

2. **`localStorage` 命名空間隔離**
   - **事實**：`mock` 與 `s5a-maths` 共用 `s5a-lang`、`s5a-progress:v1`、`s5a-sol:v2`；若同掛於 `math-lov.github.io`，兩個網站會讀寫同一份儲存空間並互相清零。
   - **選項**：
     - (A) **全面改名隔離**（如 `dmf-progress:v1`、`dmf-sol:v2`、`dmf-lang`；或語言沿用/獨立）。
     - (B) 僅隔離進度與題解偏好（`dmf-progress:v1`、`dmf-sol:v2`），語言偏好刻意跨站共用。

3. **題解播放器設計方向（`sol-gate` vs `Figure, step by step`）**
   - **事實**：`fe40e8d` 將 `sol-gate` 改為單步左右分欄播放器後，失去了累積步驟顯示、`cur.title`/`highlight`/`flip`、`data-peek`（偷睇答案）及 `data-all-steps`（展開全部題解＋陷阱＋技巧），並與 `index.html` 用法說明衝突。
   - **選項**：
     - (A) **回歸 `s5a-maths` 原設計**：`sol-gate` 恢復「累積顯示已揭步驟 ＋ 顯示提示 ＋ 顯示答案（peek）＋ 顯示全部題解」；只有具幾何／不等式動畫資料的題目才顯示獨立 `anim-card`（「Figure, step by step」）。
     - (B) **保留並修復現行單步播放器**：修復 `style.css` 孤立 `}` 與 tokens、用 `setPairArrow()` 消除雙重箭頭、補回 `cur.title`/`highlight`/`data-peek`/`data-all-steps` 及結束 `stopAuto()`，並改用貼合文字／公式的標題（而非一律叫「Figure, step by step」）。
     - (C) **雙模式分流**：有圖步驟題才用左右分欄播放器，純代數題用 `s5a-maths` 漸進揭示清單。

4. **題解數學規範與品質基準（`school-b-p1.json` 修正與後續出題標準）**
   - **事實**：`school-b-p1.json` 有 41 處雙反斜線 LaTeX、6 處 `\t` 控制字元、Q11(c) 代數描述錯誤、Q18(a)(ii)/(b) 過早四捨五入與數值誤差、Q18(b)/Q19(d)(ii) 超出 DSE 必修課綱解法（Apollonius 中線公式、內心加權平均）、Q19(b) 未用圖像變換法、`keywords` 缺漏 10 題、Q12(c) 未於題面註明官方評分錯誤。
   - **決策點**：
     - ① 是否硬性規定主解法（`solution.steps`）**必須採用 HKDSE 必修科標準教法且禁止中間步驟過早四捨五入**（課外捷徑如 Apollonius／加權平均移入 `solution.alt` 或刪除）？
     - ② 測驗卷題目是否強制 100% 補齊 `keywords`、每題至少 2 條 `traps`、以及官方 MS 勘誤於題解顯式標註？
     - ③ 寫作語言風格是否沿用 `s5a-maths` 的「9 條內容規則」（含禁止 `**`、數式純英文、單行長度控制、自然英文書面語）？

5. **建置與測試守門員規格（`tools/*`）**
   - **事實**：`mock/tools/smoke_test.js`（125 行）完全沒有 `jsdom`、真 KaTeX 或真 CSS 驗證；`build.py` 未攔截 `\\cmd` 與 `\t` 控制字元；`preview_figures.py` 缺失。
   - **選項**：
     - (A) **對齊 `s5a-maths` 完整守門員**：在 `build.py` 新增雙反斜線 LaTeX 與控制字元檢查；恢復 `jsdom` + 真 KaTeX（`.katex-error === 0`）+ 真 `style.css` 括號平衡與 computed style 斷言的 `smoke_test.js`；補回 `preview_figures.py`；安裝 `jsdom` 依賴使 `npm test` 本機即開即跑。
     - (B) **分階段補齊**：先在 `build.py` 加上靜態 LaTeX／CSS 語法守門員，再逐步補完 `jsdom` 端對端測試。

6. **Repo 文件建立與工作區衛生**
   - **事實**：`mock` 缺少 `PRODUCT.md`、`README.md`、`ADD-CONTENT-HANDOFF.md`、`UI-DESIGN-HANDOFF.md`、`GLOSSARY.md`、`docs/adr/`；`package.json` 殘留 `s5a-maths` 資訊；目前工作區有 12 個純換行符變更檔案（CRLF vs LF）。
   - **決策點**：
     - ① `/grill-with-docs` 後應建立哪幾份常駐規範文件（及是否以 `.gitattributes` 統一強制 LF 換行符，避免 Windows/Linux 協作產生大量假 diff）？
     - ② 目前工作區 12 檔純換行符差異應還原（`git checkout --`）抑或連同 `.gitattributes` 一次正規化提交？
