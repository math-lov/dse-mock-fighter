#!/usr/bin/env node
/* DSE Mock Fighter · 端對端 smoke test（jsdom + 真 KaTeX + 真 style.css）
 *
 * 用法：
 *   NODE_PATH=/home/t073/CodeBuddy/mock/node_modules node --max-old-space-size=8192 tools/smoke_test.js
 * （要見到「all smoke tests passed」）
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");

function need(name) {
  try {
    return require(name);
  } catch (e) {
    const extra = (process.env.NODE_PATH || "").split(path.delimiter).filter(Boolean);
    for (const dir of extra) {
      const p = path.join(dir, name);
      if (fs.existsSync(p)) return require(p);
    }
    throw e;
  }
}
const { JSDOM } = need("jsdom");

const root = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const katexJs = read("vendor/katex/katex.min.js");
const autoRenderJs = read("vendor/katex/auto-render.min.js");
const appJs = read("assets/app.js");
const circleJs = read("assets/circle.js");
const inequalitiesJs = read("assets/inequalities.js");
const trig3dJs = read("assets/trig3d.js");
const coord2dJs = read("assets/coord2d.js");
const indexJs = read("data/index.js");
const figuresJs = read("data/figures.js");
const cssText = read("assets/style.css");
const dataFiles = fs.readdirSync(path.join(root, "data"))
  .filter((f) => /^[a-z0-9-]+\.js$/.test(f) && f !== "index.js" && f !== "figures.js");

const LANG_KEY = "dmf-lang";
const PROG_KEY = "dmf-progress:v1";
const SOL_KEY = "dmf-sol:v2";

let failures = 0;
let checks = 0;
function ok(cond, msg) {
  checks++;
  if (cond) return;
  failures++;
  console.error("  ✗ " + msg);
}
function section(name) { console.log("\n== " + name + " =="); }

function loadJsData(rel) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(read(rel), ctx);
  return ctx.window;
}

function markingCount(m) {
  let total = 0;
  const re = /\(([^)]*)\)/g;
  let mm;
  while ((mm = re.exec(m || "")) !== null) {
    for (const tok of mm[1].split("+")) {
      const t = tok.trim();
      if (/^\d*\s*[MA]$/.test(t)) total += parseInt(t.match(/\d*/)[0] || "1", 10);
    }
  }
  return total;
}

function cssBracesBalanced(css) {
  const stripped = css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''");
  let depth = 0;
  let minDepth = 0;
  for (let i = 0; i < stripped.length; i++) {
    if (stripped[i] === "{") depth++;
    else if (stripped[i] === "}") {
      depth--;
      if (depth < minDepth) minDepth = depth;
    }
  }
  return minDepth === 0 && depth === 0;
}

function boot(page, search, storage, solPreference, langPreference) {
  const html = read(page);
  const dom = new JSDOM(html, {
    url: "https://example.test/" + page + (search || ""),
    pretendToBeVisual: true,
    runScripts: "outside-only",
  });
  const ctx = dom.getInternalVMContext();
  ctx.window.confirm = () => true;
  try {
    Object.defineProperty(ctx.window.navigator, "clipboard", {
      configurable: true,
      value: { writeText: (t) => { ctx.__clip = t; return Promise.resolve(); } },
    });
  } catch (e) { /* ignore */ }
  const scrolls = [];
  ctx.window.scrollTo = (x, y) => { scrolls.push(y); };
  if (storage) ctx.window.localStorage.setItem(PROG_KEY, storage);
  if (solPreference != null) ctx.window.localStorage.setItem(SOL_KEY, solPreference);
  if (langPreference != null) ctx.window.localStorage.setItem(LANG_KEY, langPreference);

  vm.runInContext(katexJs, ctx, { filename: "katex.min.js" });
  vm.runInContext(autoRenderJs, ctx, { filename: "auto-render.min.js" });
  vm.runInContext(indexJs, ctx, { filename: "index.js" });
  vm.runInContext(figuresJs, ctx, { filename: "figures.js" });

  const needId = /[?&]c=([a-z0-9-]+)/.exec(search || "");
  const defaultId = page === "quiz.html" ? ctx.window.S5A_INDEX.parts[0].id : null;
  const wantFile = needId ? needId[1] + ".js" : (defaultId ? defaultId + ".js" : null);
  dataFiles
    .filter((f) => f === wantFile)
    .forEach((f) => vm.runInContext(read("data/" + f), ctx, { filename: f }));

  vm.runInContext(circleJs, ctx, { filename: "circle.js" });
  vm.runInContext(inequalitiesJs, ctx, { filename: "inequalities.js" });
  vm.runInContext(trig3dJs, ctx, { filename: "trig3d.js" });
  vm.runInContext(coord2dJs, ctx, { filename: "coord2d.js" });
  vm.runInContext(appJs, ctx, { filename: "app.js" });
  if (typeof ctx.window.__S5A_START === "function") ctx.window.__S5A_START();
  const doc = dom.window.document;
  return {
    dom, ctx, doc, scrolls,
    $: (s) => doc.querySelector(s),
    $$: (s) => Array.prototype.slice.call(doc.querySelectorAll(s)),
    store: () => JSON.parse(ctx.window.localStorage.getItem(PROG_KEY) || "{}"),
    lang: () => doc.body.getAttribute("data-lang"),
  };
}

function bootCss(page, search, storage, solPreference, langPreference) {
  const d = boot(page, search, storage, solPreference, langPreference);
  const st = d.doc.createElement("style");
  st.textContent = cssText;
  d.doc.head.appendChild(st);
  return d;
}

const cssDisp = (d, sel) => {
  const n = d.$(sel);
  return n ? d.ctx.window.getComputedStyle(n).display : "MISSING";
};

function ansType(page, idx, val) {
  const inp = page.$$(".ans-input")[idx];
  inp.value = val;
  inp.dispatchEvent(new page.ctx.window.Event("input", { bubbles: true }));
}
function ansSub(page) {
  return page.$("[data-ans-submit]");
}
function storageKeys(page) {
  const ls = page.ctx.window.localStorage;
  return Array.from({ length: ls.length }, (_, i) => ls.key(i));
}

/* ── 0. 站點殼層與設定檢查 ─────────────────────────────────────────────── */
section("站點殼層與設定（shell & config）");
ok(!fs.existsSync(path.join(root, "chapter.html")), "已刪除 chapter.html");
const pkgJson = JSON.parse(read("package.json"));
ok(pkgJson.name === "dse-mock-fighter", "package.json name 為 dse-mock-fighter");
ok(pkgJson.description && !/s5a-maths|5A 數學溫習站/.test(pkgJson.description),
  "package.json description 不再殘留 s5a-maths 文案");

const indexHtmlSrc = read("index.html");
ok(!indexHtmlSrc.includes('id="classwork-wrap"'), "index.html 已移除 #classwork-wrap");
ok(!indexHtmlSrc.includes("demos.js") && !indexHtmlSrc.includes("parts.js"),
  "index.html 不再載入 demos.js 與 parts.js");
ok(indexHtmlSrc.includes("https://math-lov.github.io/s5a-maths/"),
  "index.html「其他網站」列包含 s5a-maths 連結");
ok(!/課本練習|第 17 章|測驗檢討|Classwork/.test(indexHtmlSrc),
  "index.html 文案與用法已更新，無課本練習／測驗檢討殘留");

const quizHtmlSrc = read("quiz.html");
ok(!quizHtmlSrc.includes("demos.js") && !quizHtmlSrc.includes("parts.js"),
  "quiz.html 不再載入 demos.js 與 parts.js");
ok(quizHtmlSrc.includes("circle.js") && quizHtmlSrc.includes("inequalities.js") &&
  quizHtmlSrc.includes("trig3d.js") && quizHtmlSrc.includes("coord2d.js"),
  "quiz.html 仍載入 circle.js、inequalities.js、trig3d.js 與 coord2d.js");
ok(!/^(<<<<<<<|=======|>>>>>>>)/m.test(indexHtmlSrc) &&
  !/^(<<<<<<<|=======|>>>>>>>)/m.test(quizHtmlSrc),
  "index.html 與 quiz.html 無 git 合併衝突標記");

const siteSrc = JSON.parse(read("data/src/site.json"));
ok(siteSrc.site && siteSrc.site.llmPrompt === true, "data/src/site.json 已啟用 llmPrompt: true");
ok(siteSrc.site && siteSrc.site.comingSoon &&
  !/甲\(二\)部|More sections of School B Paper 1/.test(
    (siteSrc.site.comingSoon.zh || "") + " " + (siteSrc.site.comingSoon.en || "")
  ),
  "comingSoon 已更新，不再寫 School B Paper 1 甲(二)部／乙部即將推出");

/* ── 1. CSS 語法與計算樣式 ─────────────────────────────────────────────── */
section("CSS 語法與樣式（style.css）");
ok(cssBracesBalanced(cssText), "assets/style.css 大括號 { } 全程平衡且無多餘閉合");
ok(!/\.sol-player-/.test(cssText), "assets/style.css 已移除所有 .sol-player-* 硬寫色碼樣式");
ok(!/\.sol-card \.sol-body\s*\{\s*display:\s*none/.test(cssText),
  "assets/style.css 不可收起 .sol-body（否則 Progressive Reveal 無法顯示步驟）");

const cssQ1Hide = bootCss("quiz.html", "?c=school-b-p1&p=1", null, "hide");
ok(cssDisp(cssQ1Hide, ".sol-card .sol-body") !== "none", "收起題解時 .sol-body 計算樣式可見");
ok(cssDisp(cssQ1Hide, ".sol-gate") !== "none", "收起題解時 .sol-gate 計算樣式可見");
ok(cssDisp(cssQ1Hide, ".sol-card .sol-extra") === "none", "收起題解時 .sol-extra 計算樣式為 none");
ok(cssDisp(cssQ1Hide, ".answer-box.sol-answer") === "none", "收起題解時 .answer-box.sol-answer 計算樣式為 none");
ok(cssDisp(cssQ1Hide, ".q-stem .l-zh") !== "none" && cssDisp(cssQ1Hide, ".q-stem .l-en") !== "none",
  "both 模式下 .l-zh 與 .l-en 皆可見");
cssQ1Hide.$$(".langbar button")[0].click();
ok(cssQ1Hide.lang() === "zh" && cssDisp(cssQ1Hide, ".q-stem .l-en") === "none" && cssDisp(cssQ1Hide, ".q-stem .l-zh") !== "none",
  "zh 模式下只顯示 .l-zh、隱藏 .l-en");
cssQ1Hide.$$(".langbar button")[1].click();
ok(cssQ1Hide.lang() === "en" && cssDisp(cssQ1Hide, ".q-stem .l-zh") === "none" && cssDisp(cssQ1Hide, ".q-stem .l-en") !== "none",
  "en 模式下只顯示 .l-en、隱藏 .l-zh");
cssQ1Hide.dom.window.close();

const cssQ1Show = bootCss("quiz.html", "?c=school-b-p1&p=1", null, "show");
ok(cssDisp(cssQ1Show, ".sol-card .sol-extra") !== "none", "顯示題解時 .sol-extra 可見");
ok(cssDisp(cssQ1Show, ".answer-box.sol-answer") !== "none", "顯示題解時 .answer-box.sol-answer 可見");
cssQ1Show.dom.window.close();

/* ── 2. 站點與資料結構檢查 ─────────────────────────────────────────────── */
const index = loadJsData("data/index.js").S5A_INDEX;
const figs = loadJsData("data/figures.js").S5A_FIGURES;

section("站點（index）");
ok(index && index.site, "index.site 存在");
ok(index.site.llmPrompt === true, "編譯後 index.site.llmPrompt 為 true");
ok(index.site.name && index.site.name.zh === "文憑試模擬卷精研站", "站名正確（中文）");
ok(index.site.name.en === "DSE Mock Fighter", "站名正確（英文）");
ok(Array.isArray(index.parts) && index.parts.length === 4, "有 4 份課題");
const meta = index.parts[0];
ok(meta && meta.id === "school-b-p1", "課題 id 是 school-b-p1");
ok(meta.stats && meta.stats.questions === 19 && meta.stats.marks === 105, "題數 19、分數 105");
ok(meta.answerInput === true, "開啟輸入答案核對");
ok(Array.isArray(meta.qids) && meta.qids.length === 19, "qids 有 19 題");

section("圖形（figures）");
["numline-q7", "graph-q5", "q8-triangle", "q9-table", "q13-stemleaf", "graph-q14",
  "q15-tree", "q18-triangle", "q18b-cross", "graph-q19"].forEach((k) => {
  ok(figs && figs[k] && figs[k].svg, k + " 有 SVG");
});

const part = loadJsData("data/school-b-p1.js").S5A_PART_SCHOOL_B_P1;
section("課題資料（school-b-p1）");
ok(part && part.id === "school-b-p1", "part id 正確");
ok(Array.isArray(part.sections) && part.sections.length === 3, "有 3 個 section（A1/A2/B）");
const secIds = part.sections.map((s) => s.id).join(",");
ok(secIds === "A1,A2,B", "section 順序 A1、A2、B");
const allQuestions = [];
part.sections.forEach((s) => {
  ok(s.marks === 35, s.id + " 是 35 分");
  allQuestions.push(...(s.questions || []));
});
ok(allQuestions.length === 19, "全卷 19 題");

let totalMarks = 0;
const numericInputs = {
  Q3: "126", Q5: "10", Q6: "648", Q8: "8.64", Q9: "0.907",
  Q10: "70", Q12: "13", Q15: "1", Q16: "7", Q17: "-2", Q18: "78.0"
};
allQuestions.forEach((q) => {
  totalMarks += q.marks || 0;
  ok(q.stem && q.stem.en && q.stem.zh, q.code + " 有中英題幹");
  ok(Array.isArray(q.parts) && q.parts.length >= 1, q.code + " 有 parts");
  const partSum = (q.parts || []).reduce((s, p) => s + (p.marks || 0), 0);
  ok(partSum === q.marks, q.code + " parts 分數加總 = " + q.marks + "（" + partSum + "）");
  ok(q.answers && q.answers.length === q.parts.length, q.code + " answers 與 parts 一對一");
  ok(q.solution && Array.isArray(q.solution.steps) && q.solution.steps.length > 0, q.code + " 有逐步題解");
  const stepSum = q.solution.steps.reduce((s, st) => s + markingCount(st.marking), 0);
  ok(stepSum === q.marks, q.code + " marking 加總 = " + q.marks + "（" + stepSum + "）");
  ok(q.solution.tip && q.solution.tip.zh && q.solution.tip.en, q.code + " 有中英 tip");
  q.solution.steps.forEach((st, i) => {
    const cjk = (st.zh || "").match(/[\u4e00-\u9fff]/g) || [];
    ok(cjk.length >= 8, q.code + " step " + (i + 1) + " 中文詳解 ≥ 8 字（" + cjk.length + "）");
  });
  (q.answers || []).forEach((a) => {
    if (a.input == null) return;
    ok(typeof a.input === "string" && /\d/.test(a.input), q.code + " input 含數字");
  });
});
ok(totalMarks === 105, "全卷 105 分（" + totalMarks + "）");

function findQ(code) { return allQuestions.find((q) => q.code === code); }
Object.entries(numericInputs).forEach(([code, val]) => {
  const q = findQ(code);
  const has = (q.answers || []).some((a) => a.input === val);
  ok(has, code + " 有數值 input = " + val);
});
ok(findQ("Q1").answers.every((a) => a.input == null), "Q1（符號答案）無輸入格");
ok(findQ("Q12").answers.some((a) => a.input === "13"), "Q12(b) input = 13");
ok(findQ("Q12").answers.some((a) => a.input === "8"), "Q12(c) input = 8");
ok(findQ("Q8").solution.alt && findQ("Q8").solution.alt.length === 1, "Q8 有另一做法 alt");
ok(Array.isArray(findQ("Q7").figures) && findQ("Q7").figures[0] === "numline-q7", "Q7 引用 numline-q7");
ok(Array.isArray(findQ("Q5").figures) && findQ("Q5").figures[0] === "graph-q5", "Q5 引用 graph-q5");
ok(Array.isArray(findQ("Q8").figures) && findQ("Q8").figures[0] === "q8-triangle", "Q8 引用 q8-triangle");

/* ── 3. 首頁 DOM 檢查 ──────────────────────────────────────────────────── */
section("首頁 DOM（index.html）");
const home = boot("index.html", "");
ok(home.$$("#parts .part-btn").length === 4, "首頁「模擬卷檢討」列 4 份模擬卷");
ok(!!home.$(".hero h1 .l-zh") && /文憑試模擬卷精研站/.test(home.$(".hero h1 .l-zh").textContent) &&
  /DSE Mock Fighter/.test(home.$(".hero h1 .l-en").textContent), "首頁主標題中英正確");
ok(!!home.$(".part-btn .ring"), "課題卡有進度環");
const qMeta = (home.$(".part-btn .t-meta") || {}).textContent || "";
ok(/19 題/.test(qMeta) && /105 分/.test(qMeta), "課題卡顯示 19 題與 105 分");
ok(home.$$(".langbar button").length === 3, "語言切換有 3 個選項（中文／EN／中英）");
ok(home.lang() === "both", "預設語言為 both");
home.$$(".langbar button")[1].click();
ok(home.lang() === "en" && home.ctx.window.localStorage.getItem(LANG_KEY) === "en",
  "按 EN 後寫入 localStorage 並更新 data-lang");
ok(!!home.$("#reset"), "有清除進度按鈕");
ok(!!home.$("#coming-soon").textContent.trim(), "有「之後會加」說明");
const startBtn = home.$("#start-panel .btn-primary");
ok(!!startBtn, "首頁有開始按鈕");
startBtn.click();
ok(home.ctx.window.__S5A_LAST_NAV === "quiz.html?c=school-b-p1&p=1", "開始按鈕跳至第一題");
home.dom.window.close();

const homeContinue = boot("index.html", "", JSON.stringify({ done: { "sb-p1-q1": true } }));
ok(/q2/i.test((homeContinue.$("#start-panel") || {}).textContent || "") &&
  /繼續這一題/.test((homeContinue.$("#start-panel") || {}).textContent || ""),
  "有進度時「接下來」指向下一未掌握題 Q2");
homeContinue.dom.window.close();

const allDoneMap = Object.fromEntries(index.parts.flatMap((p) => p.qids.map((id) => [id, true])));
const homeDone = boot("index.html", "", JSON.stringify({ done: allDoneMap }));
const doneAct = homeDone.$("#start-panel .btn-primary");
ok(!!doneAct && /重溫模擬卷檢討/.test(doneAct.textContent) && /Review a mock paper/.test(doneAct.textContent),
  "全部題目掌握後「接下來」顯示「重溫模擬卷檢討 / Review a mock paper」");
homeDone.dom.window.close();

const vIndex = (/window\.__V = "([0-9a-f]{8})"/.exec(read("index.html")) || [])[1];
const vQuiz = (/window\.__V = "([0-9a-f]{8})"/.exec(read("quiz.html")) || [])[1];
ok(!!vIndex && vIndex === vQuiz, "index.html 與 quiz.html 版本戳一致（" + vIndex + "）");

/* ── 4. 模擬卷總覽頁 DOM 檢查 ────────────────────────────────────────────── */
section("模擬卷總覽頁（quiz.html?c=school-b-p1&p=0）");
const ov = boot("quiz.html", "?c=school-b-p1&p=0");
ok(ov.doc.body.getAttribute("data-sol") === "hide", "首次進入預設收起題解");
ok(ov.$$("#pagenav .pg").length === 20, "分頁列 = 總覽 + 19 題");
ok(ov.$$("#pagenav .pg-sec").length === 3, "分頁列有 A1 / A2 / B 三個分部");
const ovCur = ov.$("#pagenav .pg.current");
ok(!!ovCur && ovCur.getAttribute("aria-current") === "page", "總覽頁標有 aria-current=page");
ok(!!ov.$(".mark-legend") && /method mark/.test(ov.$(".mark-legend").textContent), "總覽有評分代號圖例");
const ovHow = ov.$(".how-paper");
ok(!!ovHow && ovHow.tagName === "DETAILS" && ovHow.open === false,
  "總覽頁「點做這份卷」預設收起於 <details class=\"how-paper\">");
ok(ov.$$(".how-paper .how-row").length >= 3 && ov.$$(".how-paper .how-row").length <= 5 &&
  ov.$$(".how-paper .how-row .l-zh").length === ov.$$(".how-paper .how-row").length &&
  ov.$$(".how-paper .how-row .l-en").length === ov.$$(".how-paper .how-row").length,
  "總覽頁顯示 3–5 條中英 introSteps 溫習指引");
ok(ov.$$(".katex-error").length === 0, "總覽頁 KaTeX 零錯誤");
ov.dom.window.close();

/* ── 5. 全卷 19 題 × 3 種語言模式 DOM + KaTeX + 作答核對 ───────────────── */
section("全卷 19 題 × (zh / en / both) DOM 與 KaTeX 渲染");
let allRenderOk = true;
let katexTotal = 0;
let katexErrors = 0;
let rawDollarLeaks = [];
let answerInputChecks = 0;
let answerInputPass = true;
let footArrowOk = true;
let buttonArrowOk = true;

const countOf = (s, ch) => (s.match(new RegExp(ch, "g")) || []).length;
const doubledArrowRe = /(→.*→|←.*←|↻.*↻|✓.*✓)/;

for (let p = 1; p <= allQuestions.length; p++) {
  const q = allQuestions[p - 1];
  for (const lang of ["zh", "en", "both"]) {
    const page = boot("quiz.html", "?c=school-b-p1&p=" + p, null, "show", lang);
    const katexCount = page.$$(".katex").length;
    const errNodes = page.$$(".katex-error");
    katexTotal += katexCount;
    if (errNodes.length > 0) {
      katexErrors += errNodes.length;
      console.error("  ✗ " + q.code + " (" + lang + ") KaTeX error:", errNodes.map((n) => n.textContent));
    }
    page.$$("button").forEach((btn) => {
      if (doubledArrowRe.test(btn.textContent || "")) buttonArrowOk = false;
    });
    const stepCount = page.$$(".sol-card .steps .step").length;
    const hasCard = !!page.$('.q-card[data-qid="' + q.id + '"]');
    const hasSol = !!page.$(".sol-card");
    const hasAns = !!page.$(".answer-box");
    const hasTip = !!page.$(".sol-card .tip");
    if (!hasCard || !hasSol || !hasAns || !hasTip || stepCount !== q.solution.steps.length || katexCount === 0) {
      allRenderOk = false;
      console.error("  ✗ " + q.code + " (" + lang + ") DOM mismatch: card=" + hasCard + " sol=" + hasSol +
        " steps=" + stepCount + "/" + q.solution.steps.length + " katex=" + katexCount);
    }

    // 確認沒有未渲染的 $ 符號洩漏到 DOM 文字（忽略轉義貨幣 .cur 與已渲染的 .katex）
    page.$$(".q-stem, .q-parts, .sol-card .why, .sol-card .trap, .sol-card .tip").forEach((node) => {
      const clone = node.cloneNode(true);
      clone.querySelectorAll(".katex, annotation, .cur").forEach((k) => k.remove());
      const txt = (clone.textContent || "").replace(/\\\$/g, "");
      if (txt.includes("$")) {
        rawDollarLeaks.push(q.code + " (" + lang + "): " + txt.slice(0, 60));
      }
    });

    if (lang === "both") {
      const foot = (page.$(".foot-nav") || {}).textContent || "";
      if (countOf(foot, "←") > 2 || countOf(foot, "→") > 1 || countOf(foot, "✓") > 0) {
        footArrowOk = false;
      }
      if (!page.$('.foot-nav .btn .arw[aria-hidden="true"]')) {
        footArrowOk = false;
      }
      // 驗證可輸入數字答案（answerInput）
      const numeric = (q.answers || []).filter((a) => a.input != null);
      if (page.$$(".ans-input").length !== numeric.length) {
        answerInputPass = false;
      } else if (numeric.length > 0) {
        answerInputChecks++;
        ansType(page, 0, "999999");
        ansSub(page).click();
        if ((page.store().done || {})[q.id]) answerInputPass = false;
        numeric.forEach((a, i) => ansType(page, i, a.input));
        ansSub(page).click();
        if (page.$$(".ans-input").some((n) => !n.disabled) || !(page.store().done || {})[q.id]) {
          answerInputPass = false;
        }
      }
    }
    page.dom.window.close();
  }
}

ok(allRenderOk, "19 題 × 3 語言模式全部完整渲染（題幹、步驟、答案欄、技巧、KaTeX）");
ok(katexErrors === 0, "全卷 19 題 × 3 模式 KaTeX 錯誤數 = 0（共渲染 " + katexTotal + " 個數學式）");
ok(rawDollarLeaks.length === 0, "無未渲染的裸 $ 洩漏（" + (rawDollarLeaks[0] || "0 處") + "）");
ok(answerInputChecks >= 10 && answerInputPass, "answerInput 全部題目拒絕錯誤答案並接受正確輸入（檢查 " + answerInputChecks + " 題）");
ok(footArrowOk, "both 模式下底欄導航箭頭無重複且具 aria-hidden");
ok(buttonArrowOk, "zh / en / both 模式下所有互動按鈕均無重複箭頭或狀態符號（→/←/↻/✓）");
ok(!/\{\s*zh:\s*"[^"]*[←→✓✗↻▶⏸]/.test(appJs),
  "app.js 的 {zh, en} 介面文字不含箭頭或狀態符號（一律用 setPairArrow）");

// 同時檢查收起題解（hide）狀態下 zh / en / both 三種語言模式：無重複符號且 KaTeX 零錯誤
let hideModeOk = true;
for (const lang of ["zh", "en", "both"]) {
  const hp = boot("quiz.html", "?c=school-b-p1&p=1", JSON.stringify({ hints: { "sb-p1-q1": 1 }, done: { "sb-p1-q1": true } }), "hide", lang);
  if (hp.$$(".katex-error").length > 0) hideModeOk = false;
  hp.$$("button").forEach((btn) => {
    if (doubledArrowRe.test(btn.textContent || "")) hideModeOk = false;
  });
  hp.dom.window.close();
}
ok(hideModeOk, "收起題解狀態下 zh / en / both 三種模式按鈕均無重複符號且 KaTeX 零錯誤");

/* ── 6. localStorage 隔離與 AI Prompt 功能（ADR-0001 / llmPrompt） ───────── */
section("localStorage 隔離與 AI Prompt（dmf-* / llmPrompt）");
const isoPage = boot("quiz.html", "?c=school-b-p1&p=3");
isoPage.$$(".langbar button")[1].click();
isoPage.$("#sol-toggle").click();
const markBtn = isoPage.$$(".foot-nav .row")[0].querySelectorAll("button")[1];
markBtn.click();
ansType(isoPage, 0, "126");
ansSub(isoPage).click();
const isoKeys = storageKeys(isoPage);
ok(isoKeys.includes("dmf-lang") && isoKeys.includes("dmf-sol:v2") && isoKeys.includes("dmf-progress:v1"),
  "語言／題解／掌握／作答均寫入 dmf-* keys（實際：" + isoKeys.join(", ") + "）");
ok(isoKeys.length > 0 && isoKeys.every((k) => k.startsWith("dmf-")) && !isoKeys.some((k) => k.startsWith("s5a-")),
  "localStorage 零 s5a-* 鍵值，全部為 dmf-*");
isoPage.dom.window.close();

const pmPage = boot("quiz.html", "?c=school-b-p1&p=1", null, "show", "both");
const pmMain = pmPage.$("[data-pm-main]");
ok(!!pmMain, "題目頁顯示 [data-pm-main]（複製提問 Prompt）按鈕");
if (pmMain) {
  pmMain.click();
  const modal = pmPage.$(".prompt-modal");
  const preview = pmPage.$("[data-pm-preview]");
  ok(!!modal && !!preview && preview.value.trim().length > 50 && /Q1/.test(preview.value),
    "點擊 [data-pm-main] 開啟 .prompt-modal 並生成非空 Prompt 內容");
  const closeBtn = pmPage.$(".prompt-modal .pm-x");
  if (closeBtn) closeBtn.click();
  ok(!pmPage.$(".prompt-modal"), "關閉按鈕可正常關閉 .prompt-modal");
}
pmPage.dom.window.close();

/* ── 7. 逐步提示 Progressive Reveal（ADR-0002） ───────────────────────────── */
section("逐步提示 Progressive Reveal（ADR-0002）");
const pr = bootCss("quiz.html", "?c=school-b-p1&p=1");
ok(pr.doc.body.getAttribute("data-sol") === "hide", "首次進入題目頁預設為收起題解（data-sol=hide）");
ok(pr.$$(".sol-card .steps .step").length === 0, "預設收起狀態初始渲染 0 個步驟");
ok(!pr.$(".sol-player-hdr") && !pr.$(".sol-player-body"), "sol-gate 不再包含單步分割播放器（.sol-player-*）");
ok(!!pr.$(".sol-gate .sol-hint"), ".sol-gate 內渲染引導提示（.sol-hint）");
ok(/已顯示 0 \/ 3 步/.test((pr.$(".sol-gate-status") || {}).textContent || ""),
  "初始狀態顯示「已顯示 0 / 3 步」");
ok(!!pr.$(".sol-gate [data-hint]"), ".sol-gate 有下一步提示按鈕 [data-hint]");

pr.$("[data-hint]").click();
const stepsAfter1 = pr.$$(".sol-card .steps .step");
ok(stepsAfter1.length === 1, "按一次 [data-hint] 後累積顯示第 1 步（共 1 步）");
ok(/已顯示 1 \/ 3 步/.test((pr.$(".sol-gate-status") || {}).textContent || ""),
  "按第 1 次提示後進度更新為「已顯示 1 / 3 步」");
ok(!!stepsAfter1[0].querySelector("h4") && !!stepsAfter1[0].querySelector(".marking") &&
  !!stepsAfter1[0].querySelector(".hl") && !!stepsAfter1[0].querySelector(".pm-step"),
  "第 1 步完整渲染標題（h4）、評分代號（.marking）、重點框（.hl）與問 AI 按鈕（.pm-step）");

pr.$("[data-hint]").click();
const stepsAfter2 = pr.$$(".sol-card .steps .step");
ok(stepsAfter2.length === 2, "再按一次 [data-hint] 後累積顯示第 1 與第 2 步（共 2 步同時可見）");
ok(!!stepsAfter2[0].querySelector("h4") && !!stepsAfter2[0].querySelector(".marking") &&
  !!stepsAfter2[0].querySelector(".pm-step") && !!stepsAfter2[1].querySelector("h4"),
  "顯示第 2 步時，第 1 步仍保持可見並保留標題、評分代號與 .pm-step 按鈕");

const enterEv = new (pr.ctx.window.KeyboardEvent)("keydown", { key: "Enter", bubbles: true, cancelable: true });
pr.doc.body.dispatchEvent(enterEv);
ok(pr.$$(".sol-card .steps .step").length === 3 && enterEv.defaultPrevented,
  "按 Enter 鍵可累積揭曉第 3 步並 preventDefault");
pr.dom.window.close();

// 驗證含 step.figure 的題目（Q18 q18b-cross 與 Q19 graph-q19）在累積模式能渲染步驟附圖
const q18FigIdx = findQ("Q18").solution.steps.findIndex((st) => st.figure === "q18b-cross") + 1;
ok(q18FigIdx > 0, "Q18 步驟包含內嵌圖表 q18b-cross");
const prFig = bootCss("quiz.html", "?c=school-b-p1&p=18", JSON.stringify({ hints: { "sb-p1-q18": q18FigIdx } }), "hide");
ok(prFig.$$(".sol-card .steps .step").length === q18FigIdx && !!prFig.$(".sol-card .steps .step .fig svg"),
  "Q18 累積揭曉含 q18b-cross 的步驟時，步驟內嵌圖表正常渲染");
prFig.dom.window.close();

const q19FigIdx = findQ("Q19").solution.steps.findIndex((st) => st.figure === "graph-q19") + 1;
ok(q19FigIdx > 0, "Q19 步驟包含內嵌圖表 graph-q19");
const prFig19 = bootCss("quiz.html", "?c=school-b-p1&p=19", JSON.stringify({ hints: { "sb-p1-q19": q19FigIdx } }), "hide");
ok(prFig19.$$(".sol-card .steps .step").length === q19FigIdx && !!prFig19.$(".sol-card .steps .step .fig svg"),
  "Q19 累積揭曉含 graph-q19 的步驟時，步驟內嵌圖表正常渲染");
prFig19.dom.window.close();

// 驗證 [data-peek]（偷睇答案）、hintsDone 與 [data-all-steps]（顯示全部題解）
const pk = bootCss("quiz.html", "?c=school-b-p1&p=8", null, "hide");
ok(cssDisp(pk, ".answer-box.sol-answer") === "none" && !pk.$(".answer-box.sol-answer").classList.contains("on"),
  "收起題解時 .sol-answer 預設隱藏");
ok(!!pk.$(".sol-gate [data-peek]") && !!pk.$(".sol-gate [data-all-steps]"),
  ".sol-gate 包含 [data-peek] 與 [data-all-steps] 按鈕");

pk.$("[data-peek]").click();
ok(pk.$(".answer-box.sol-answer").classList.contains("on") && cssDisp(pk, ".answer-box.sol-answer") !== "none",
  "按 [data-peek] 切換 .sol-answer.on 並顯示最終答案");
ok(pk.$$(".sol-card .steps .step").length === 0 && cssDisp(pk, ".sol-card .sol-extra") === "none",
  "[data-peek] 只顯示最終答案，不揭露解題步驟或 .sol-extra");

pk.$("[data-hint]").click();
ok(pk.$$(".sol-card .steps .step").length === 1 && cssDisp(pk, ".answer-box.sol-answer") !== "none",
  "按 [data-hint] 重繪後 [data-peek] 答案欄仍維持開啟");

pk.$("[data-peek]").click();
ok(!pk.$(".answer-box.sol-answer").classList.contains("on") && cssDisp(pk, ".answer-box.sol-answer") === "none",
  "再按一次 [data-peek] 收起答案欄");

// 逐一按完所有提示後顯示 hintsDone
for (let i = 1; i < 8; i++) pk.$("[data-hint]").click();
ok(pk.$$(".sol-card .steps .step").length === 8 && !pk.$("[data-hint]") && !!pk.$(".sol-gate .hint-count") &&
  pk.$(".sol-gate .hint-count .bi > .l-zh")?.tagName === "DIV" &&
  pk.$(".sol-gate .hint-count .bi > .l-en")?.tagName === "DIV",
  "全部提示揭曉完畢後顯示 .hint-count（UI.hintsDone，且中英各為 div）");

// 按 [data-all-steps] 展開全部題解與 .sol-extra（traps、tip、alt）
pk.$("[data-all-steps]").click();
ok(pk.doc.body.getAttribute("data-sol") === "show" && !pk.$(".sol-gate"),
  "按 [data-all-steps] 將 data-sol 切換為 show 並移除 .sol-gate");
ok(pk.$$(".sol-card .steps .step").length === 8 && cssDisp(pk, ".sol-card .sol-extra") !== "none" &&
  !!pk.$(".sol-extra .traps") && !!pk.$(".sol-extra .tip") && !!pk.$(".sol-extra .alt-box"),
  "按 [data-all-steps] 展開全部步驟與 .sol-extra（陷阱、技巧、另一解法）");
pk.dom.window.close();

/* ── 8. Q7 互動不等式圖解（inequalityAnim） ─────────────────────────────── */
section("Q7 互動不等式圖解（inequalityAnim）");
const q7Spec = findQ("Q7").inequalityAnim;
ok(!!q7Spec && q7Spec.layout === "side-by-side" && Array.isArray(q7Spec.steps) && q7Spec.steps.length >= 4,
  "Q7 具備 side-by-side inequalityAnim 規格與步驟");
const q7Page = bootCss("quiz.html", "?c=school-b-p1&p=7");
const q7AnimCard = q7Page.$(".anim-card");
const q7Player = q7Page.$(".anim-card .iq-player");
ok(!!q7AnimCard && !!q7Player, "Q7 掛載 .anim-card 與 .iq-player");
ok(q7Page.$$(".anim-card .katex-error").length === 0 &&
  !!q7Player && q7Player.dataset.step === "0" &&
  q7Page.$(".iq-player .cg-back").disabled === true,
  "Q7 Step 0 初始狀態 KaTeX 零錯誤且 Back 按鈕停用");
if (q7Player && q7Spec && Array.isArray(q7Spec.steps)) {
  const sig = () => JSON.stringify([
    q7Page.$(".iq-svg").innerHTML,
    q7Page.$(".cg-say").textContent,
    q7Player.dataset.step,
  ]);
  const states = [sig()];
  let stepsOk = true;
  let sawFlip = false;
  for (let i = 0; i < q7Spec.steps.length; i++) {
    q7Page.$(".iq-player .cg-next").click();
    if (Number(q7Player.dataset.step) !== i + 1 || q7Page.$$(".anim-card .katex-error").length > 0) {
      stepsOk = false;
    }
    const rendered = q7Page.$$(".iq-player .cg-zh .cg-equation").map((n) => n.dataset.formula);
    if (JSON.stringify(rendered) !== JSON.stringify(q7Spec.steps[i].mathLines)) {
      stepsOk = false;
    }
    if (q7Page.$(".iq-callout-flip")) sawFlip = true;
    states.push(sig());
  }
  ok(stepsOk && q7Page.$(".iq-player .cg-next").disabled === true,
    "Q7 Next 逐步推進至最後一步，每步公式與步驟計數正確且 KaTeX 零錯誤");
  ok(sawFlip, "Q7 除以負數步驟顯示 .iq-callout-flip 轉向提示");
  ok(!!q7Page.$('.iq-svg .iq-endpoint[data-value="-1"][data-closed="true"]'),
    "Q7 最後一步數線顯示實心端點 -1（x >= -1 並集）");
  let backOk = true;
  for (let i = q7Spec.steps.length - 1; i >= 0; i--) {
    q7Page.$(".iq-player .cg-back").click();
    if (sig() !== states[i]) backOk = false;
  }
  ok(backOk && q7Player.dataset.step === "0" && q7Page.$(".iq-player .cg-back").disabled === true,
    "Q7 Back 逐步退回皆還原前一步狀態");
  q7Page.$(".iq-player .cg-next").click();
  q7Page.$(".iq-player .cg-restart").click();
  ok(q7Player.dataset.step === "0" && sig() === states[0],
    "Q7 Restart 重設回 Step 0");
}
q7Page.dom.window.close();

/* ── 9. 甲(一)部 Q1–Q9 關鍵字眼、陷阱、拆句與 Q8 另一解法 ─────────────── */
section("甲(一)部 Q1–Q9 內容品質與 Sentence Breakdown");
const a1Questions = part.sections[0].questions || [];
ok(a1Questions.length === 9, "甲(一)部共 9 題（Q1–Q9）");
ok(a1Questions.every((q) => Array.isArray(q.keywords) && q.keywords.length >= 1),
  "Q1–Q9 全部具備 keywords（100% 覆蓋）");
ok(a1Questions.every((q) => q.solution && Array.isArray(q.solution.traps) && q.solution.traps.length >= 2),
  "Q1–Q9 全部至少有 2 條常見錯誤（traps）");

[5, 6, 8, 9].forEach((qNum) => {
  const pPage = bootCss("quiz.html", "?c=school-b-p1&p=" + qNum, null, "show");
  const pBox = pPage.$(".parse-card .parse-box");
  const pRows = pPage.$$(".parse-card .parse-row");
  ok(!!pBox && pBox.tagName === "DETAILS" && pBox.open === false && pRows.length >= 2 &&
    pRows.every((r) => r.querySelector(".parse-src") && r.querySelector(".parse-zh") && r.querySelector(".parse-move")) &&
    pPage.$$(".parse-card .katex-error").length === 0,
    "Q" + qNum + " 掛載預設收起之 .parse-box（含 ≥ 2 句英文原句、中文意思與數學動作，KaTeX 零錯誤）");
  pPage.dom.window.close();
});

const q8Page = bootCss("quiz.html", "?c=school-b-p1&p=8", null, "show");
const q8AltText = (q8Page.$(".sol-extra .alt-box") || {}).textContent || "";
ok(!/[\t\b\f\r]/.test(q8AltText) && q8Page.$$(".sol-extra .alt-box .katex-error").length === 0 &&
  /8\.64/.test(q8AltText),
  "Q8 另一解法（.alt-box）無控制字元損壞且 KaTeX 渲染正常");
q8Page.dom.window.close();

/* ── 10. Section A(2) 內容品質與修正（Q10–Q14，Ticket #6） ──────────────── */
section("Section A(2) 內容與修正（Q10–Q14）");
["Q10", "Q11", "Q12", "Q13", "Q14"].forEach((code) => {
  const q = findQ(code);
  ok(Array.isArray(q.keywords) && q.keywords.length >= 2 &&
    q.keywords.every((k) => k.zh && k.en), code + " 具備 ≥ 2 條中英 keywords");
  ok(Array.isArray(q.parse) && q.parse.length >= 2, code + " 具備 Sentence Breakdown (parse)");
  ok(q.solution && Array.isArray(q.solution.traps) && q.solution.traps.length >= 2,
    code + " 具備 ≥ 2 條 Common Traps");
  const pgNum = allQuestions.indexOf(q) + 1;
  const qp = boot("quiz.html", "?c=school-b-p1&p=" + pgNum, null, "show", "both");
  ok(!!qp.$(".parse-card") && qp.$$(".parse-row").length === q.parse.length,
    code + " DOM 正確渲染 .parse-card 拆句列");
  qp.dom.window.close();
});

const q11 = findQ("Q11");
const q11Text = JSON.stringify(q11.solution);
ok(q11Text.includes("5p - 3q = 34") && !q11Text.includes("5p - 3q = 24"),
  "Q11(a) 展開並比較係數得出正確方程 5p - 3q = 34");
ok(!/2x\^2\s*-\s*8x\s*\+\s*5.*2x\^2\s*-\s*4x\s*\+\s*1/.test(q11Text) &&
  q11Text.includes("2x^3 - 10x^2 + 18x - 18") &&
  q11Text.includes("(2x+5)(x-3)(2x^2-4x+6)"),
  "Q11(c) 不含錯誤多項式除法宣稱，並呈現正確三次因式分解");

const q12 = findQ("Q12");
const q12Text = JSON.stringify(q12.solution);
ok(q12.answers.some((a) => a.part === "(c)" && a.input === "8"),
  "Q12(c) answerInput 為 8");
ok(/勘誤/.test(q12Text) && /Erratum/i.test(q12Text) && /\b7\b/.test(q12Text) && /\b8\b/.test(q12Text),
  "Q12(c) 具備明確中英 Marking Erratum（說明官方 7 與正確答案 8）");

const q13Text = JSON.stringify(findQ("Q13").solution);
ok(["108", "376", "218", "511", "97"].every((n) => q13Text.includes(n)) &&
  /stem 5/i.test(q13Text) && /stem 8/i.test(q13Text) && /莖 5/.test(q13Text),
  "Q13(b)(ii) 逐行列出莖葉圖各組總和（108, 376, 218, 511, 97）");

const q14Text = JSON.stringify(findQ("Q14").solution);
const q14Math = findQ("Q14").solution.steps.map((s) => s.math || "").join("\n");
ok((q14Math.includes("4\\sqrt{2}") || q14Math.includes("4\\sqrt2")) &&
  q14Text.includes("y = x") && /c\s*>\s*0/.test(q14Text),
  "Q14(b) 明確求得 OB = 4√2、直線 y = x 及以 c > 0 說明正負號");

/* ── 11. 乙部（Q15–Q19）HKDSE Compulsory 升級與拆句驗證 ───────────────────── */
section("乙部（Q15–Q19）HKDSE Compulsory 與拆句升級");
for (const [pNum, code] of [[15, "Q15"], [16, "Q16"], [17, "Q17"], [18, "Q18"], [19, "Q19"]]) {
  const q = findQ(code);
  ok(Array.isArray(q.keywords) && q.keywords.length >= 1, code + " 有 keywords");
  ok(Array.isArray(q.parse) && q.parse.length >= 2, code + " 有拆句 parse");
  ok(q.solution && Array.isArray(q.solution.traps) && q.solution.traps.length >= 2,
    code + " 有至少 2 條常見錯誤 traps");
  const pg = bootCss("quiz.html", "?c=school-b-p1&p=" + pNum, null, "show", "both");
  ok(pg.$$(".q-card .kw .k").length >= 1, code + " DOM 渲染 keywords chips");
  const pb = pg.$(".parse-card .parse-box");
  ok(!!pb && !pb.open && pg.$$(".parse-card .parse-row").length === (q.parse || []).length,
    code + " DOM 渲染預設收起的拆句卡（parse-box）");
  ok(pg.$$(".sol-extra .traps .trap").length >= 2, code + " DOM 渲染 ≥ 2 條 traps");
  pg.dom.window.close();
}

// Q18: 無過早 3 s.f. 代入、主要步驟用 Cosine Rule、Apollonius 放進 alt、保留 q18b-cross
const q18 = findQ("Q18");
const q18LaterSteps = q18.solution.steps.filter((st) => {
  const t = ((st.title && st.title.en) || "") + " " + (st.part || "");
  return /\(a\)\(ii\)|\(b\)/.test(t);
});
const q18LaterText = q18LaterSteps.map((st) => [st.math, st.zh, st.en].join(" ")).join("\n");
ok(q18LaterSteps.length >= 4 && !/\b(?:78\.0|53\.6|53\.58)\b/.test(q18LaterText),
  "Q18(a)(ii) 與 (b) 主要步驟不使用過早捨入的 78.0 / 53.6 或錯誤數值 53.58");
ok(/cosine rule|餘弦定理/i.test(q18LaterText) && /PQM/.test(q18LaterText) && !/Apollonius|中線公式/i.test(q18LaterText),
  "Q18(b) 主要步驟使用 △PQM 餘弦定理，且不含 Apollonius 中線定理");
ok(Array.isArray(q18.solution.alt) && q18.solution.alt.length >= 1 &&
  q18.solution.alt.some((a) => /Apollonius|中線/i.test([a.name && a.name.zh, a.name && a.name.en, a.zh, a.en].join(" "))),
  "Q18 有摺疊 Alternative Approach 收錄 Apollonius 中線定理");
const pg18 = bootCss("quiz.html", "?c=school-b-p1&p=18", null, "show", "both");
const alt18 = pg18.$(".sol-extra .alt-box");
ok(!!alt18 && !alt18.open, "Q18 全展開模式 .alt-box 預設摺疊");
ok(!!pg18.$(".sol-card .steps .step .fig svg"), "Q18 全展開模式步驟內嵌圖 q18b-cross 正常渲染");
pg18.dom.window.close();

/* ── 11b. Q18 3D 平面拆解互動圖解（trig3dAnim） ───────────────────────── */
section("Q18 3D 平面拆解互動圖解（trig3dAnim）");
for (const langMode of ["both", "zh", "en"]) {
  const t3Pg = bootCss("quiz.html", "?c=school-b-p1&p=18", null, "hide", langMode);
  const split = t3Pg.$(".anim-card .t3d-split");
  ok(!!split, "Q18（" + langMode + "）掛載 .anim-card .t3d-split 3D 平面拆解卡");
  ok(!!t3Pg.$(".t3d-panel-3d svg.t3d-svg-3d") && !!t3Pg.$(".t3d-panel-2d"),
    "Q18（" + langMode + "）左右並列渲染 3D 主圖與 2D 拆解面板");
  const roadBtns = t3Pg.$$(".t3d-roadmap-btn");
  ok(roadBtns.length === 3, "Q18（" + langMode + "）Step 0 顯示 3 個可點擊平面路線按鈕");

  // 點擊第 1 塊平面卡跳至 Step 1（渲染 2D 抽出三角形 SVG）
  roadBtns[0].click();
  ok(t3Pg.$(".t3d-counter").textContent === "Step 1 / 7" && !!t3Pg.$(".t3d-2d-slot svg.t3d-svg-2d"),
    "Q18（" + langMode + "）點擊路線 1 跳至 Step 1 並渲染 2D 抽出三角形");

  // 回到 Step 0 再點擊第 2 塊平面卡跳至 Step 5（渲染兩塊並列 2D 垂直三角形）
  t3Pg.$('[data-t3d-step="0"]').click();
  t3Pg.$$(".t3d-roadmap-btn")[1].click();
  ok(t3Pg.$(".t3d-counter").textContent === "Step 5 / 7" &&
    t3Pg.$$(".t3d-2d-slot svg.t3d-svg-2d polygon").length >= 2,
    "Q18（" + langMode + "）點擊路線 2 跳至 Step 5 並渲染並列鉛垂三角形");

  // 回到 Step 0 再點擊第 3 塊平面卡跳至 Step 7（顯示 16.7°）
  t3Pg.$('[data-t3d-step="0"]').click();
  t3Pg.$$(".t3d-roadmap-btn")[2].click();
  ok(t3Pg.$(".t3d-counter").textContent === "Step 7 / 7" &&
    /16\.7/.test(t3Pg.$(".t3d-svg-3d").textContent) &&
    /16\.7/.test(t3Pg.$(".t3d-2d-slot svg.t3d-svg-2d").textContent),
    "Q18（" + langMode + "）點擊路線 3 跳至 Step 7 並於 3D/2D 標註 θ ≈ 16.7°");

  // 重設、逐步推進 0..7、上一步、旋轉與縮放控制、檢查無 KaTeX 錯誤與雙重箭頭
  t3Pg.$("[data-t3d-restart]").click();
  ok(t3Pg.$(".t3d-counter").textContent === "Step 0 / 7", "Q18（" + langMode + "）Restart 回到 Step 0");
  for (let s = 1; s <= 7; s++) {
    t3Pg.$("[data-t3d-next]").click();
    ok(t3Pg.$(".t3d-counter").textContent === "Step " + s + " / 7",
      "Q18（" + langMode + "）Next step 推進至 Step " + s);
  }
  ok(t3Pg.$("[data-t3d-next]").disabled, "Q18（" + langMode + "）最後一步時 Next 按鈕停用");
  t3Pg.$("[data-t3d-back]").click();
  ok(t3Pg.$(".t3d-counter").textContent === "Step 6 / 7", "Q18（" + langMode + "）Back 退回 Step 6");

  const beforeRot = t3Pg.$(".t3d-svg-3d").innerHTML;
  t3Pg.$('[data-t3d-rot="left"]').click();
  ok(t3Pg.$(".t3d-svg-3d").innerHTML !== beforeRot, "Q18（" + langMode + "）旋轉按鈕即時重繪 3D 投影");
  t3Pg.$('[data-t3d-rot="right"]').click();
  t3Pg.$('[data-t3d-zoom="in"]').click();
  t3Pg.$('[data-t3d-zoom="out"]').click();
  t3Pg.$("[data-t3d-reset-view]").click();
  ok(t3Pg.$(".t3d-svg-3d").innerHTML === beforeRot, "Q18（" + langMode + "）重設視角恢復預設投影");

  ok(t3Pg.$$(".katex-error").length === 0, "Q18（" + langMode + "）3D 拆解器零 KaTeX 錯誤");
  t3Pg.$$(".t3d-split button").forEach((b) => {
    const txt = b.textContent || "";
    ok(!/→.*→|←.*←|↻.*↻|⟲.*⟲|⟳.*⟳/.test(txt),
      "Q18（" + langMode + "）3D 按鈕無重複符號：" + txt);
  });
  t3Pg.dom.window.close();
}

// Q19: (b) 圖像變換、(d)(ii) HKDSE 幾何、加權平均內心放進 alt、保留 graph-q19
const q19 = findQ("Q19");
const q19bSteps = q19.solution.steps.filter((st) => /\(b\)/.test(((st.title && st.title.en) || "") + " " + (st.part || "")));
const q19bText = q19bSteps.map((st) => [st.math, st.zh, st.en].join(" ")).join("\n");
ok(q19bSteps.length === 1 && /reflect|compress|transform|反射|壓縮|變換/i.test(q19bText) && !/9x\^2\s*-\s*12k\^2x/.test(q19bText),
  "Q19(b) 使用 1 步圖像變換法，不展開二次式重算頂點");
const q19d2Steps = q19.solution.steps.filter((st) => /\(d\)\(ii\)/.test(((st.title && st.title.en) || "") + " " + (st.part || "")));
const q19d2Text = q19d2Steps.map((st) => [st.math, st.zh, st.en].join(" ")).join("\n");
ok(q19d2Steps.length >= 3 && !/8O\s*\+\s*4Q|加權平均|weighted/i.test(q19d2Text),
  "Q19(d)(ii) 主要步驟使用 HKDSE 必修幾何方法，不含加權平均內心公式");
ok(Array.isArray(q19.solution.alt) && q19.solution.alt.length >= 1 &&
  q19.solution.alt.some((a) => /8O|加權平均|weighted/i.test([a.name && a.name.zh, a.name && a.name.en, a.zh, a.en].join(" "))),
  "Q19 有摺疊 Alternative Approach 收錄加權平均內心公式");
const pg19 = bootCss("quiz.html", "?c=school-b-p1&p=19", null, "show", "both");
const alt19 = pg19.$(".sol-extra .alt-box");
ok(!!alt19 && !alt19.open, "Q19 全展開模式 .alt-box 預設摺疊");
ok(!!pg19.$(".sol-card .steps .step .fig svg"), "Q19 全展開模式步驟內嵌圖 graph-q19 正常渲染");
pg19.dom.window.close();

/* ── 11c. Q19 互動直角坐標平面圖解（coordAnim） ───────────────────────── */
section("Q19 互動直角坐標平面圖解（coordAnim）");
for (const langMode of ["zh", "en", "both"]) {
  const c2Pg = bootCss("quiz.html", "?c=school-b-p1&p=19", null, "hide", langMode);
  const split = c2Pg.$(".anim-card .c2d-split");
  ok(!!split, "Q19（" + langMode + "）掛載 .anim-card .c2d-split 互動坐標平面卡");
  const svgNode = c2Pg.$(".c2d-panel-plane svg.c2d-svg");
  ok(!!svgNode && !!c2Pg.$(".c2d-panel-read"), "Q19（" + langMode + "）左右雙欄同時渲染坐標平面與步驟欄");
  ok(c2Pg.$(".c2d-counter").textContent === "Step 0 / 9", "Q19（" + langMode + "）初始在 Step 0 / 9");
  ok(c2Pg.$$(".c2d-pill").length === 10, "Q19（" + langMode + "）有 10 個步驟切換按鈕（總覽 + 9 步）");

  const fullSvgHtml = svgNode.innerHTML;
  const zoomBtn = c2Pg.$('[data-c2d-view="incircle"]');
  ok(!!zoomBtn, "Q19（" + langMode + "）提供「放大 △QRO 與內切圓」視角按鈕");
  zoomBtn.click();
  ok(svgNode.innerHTML !== fullSvgHtml, "Q19（" + langMode + "）切換放大視角即時重繪坐標平面");
  c2Pg.$('[data-c2d-view="full"]').click();
  ok(svgNode.innerHTML === fullSvgHtml, "Q19（" + langMode + "）切回全圖恢復預設坐標範圍");

  for (let s = 1; s <= 9; s++) {
    c2Pg.$("[data-c2d-next]").click();
    ok(c2Pg.$(".c2d-counter").textContent === "Step " + s + " / 9" &&
      c2Pg.$(".c2d-panel-plane svg.c2d-svg") === svgNode,
      "Q19（" + langMode + "）Next 前進至 Step " + s + " 且維持同一個坐標平面");
  }
  ok(c2Pg.$("[data-c2d-next]").disabled, "Q19（" + langMode + "）最後一步時 Next 按鈕停用");
  ok(/2√3 - 2/.test(svgNode.textContent) && /I\(2, 2√3 - 4\)/.test(svgNode.textContent),
    "Q19（" + langMode + "）最終步在坐標平面標出內心 I 與半徑 r = 2√3 - 2");

  c2Pg.$('[data-c2d-step="7"]').click();
  ok(c2Pg.$(".c2d-counter").textContent === "Step 7 / 9" &&
    c2Pg.$$(".c2d-svg polygon").length >= 1 &&
    c2Pg.$$(".c2d-svg polyline").length >= 3,
    "Q19（" + langMode + "）Step 7 亮起正方形 ODIE 與三個直角記號");

  c2Pg.$("[data-c2d-back]").click();
  ok(c2Pg.$(".c2d-counter").textContent === "Step 6 / 9", "Q19（" + langMode + "）Back 退回 Step 6");
  c2Pg.$("[data-c2d-restart]").click();
  ok(c2Pg.$(".c2d-counter").textContent === "Step 0 / 9", "Q19（" + langMode + "）Restart 回到 Step 0");

  ok(c2Pg.$$(".katex-error").length === 0, "Q19（" + langMode + "）坐標平面互動圖解零 KaTeX 錯誤");
  c2Pg.$$(".c2d-split button").forEach((b) => {
    const txt = b.textContent || "";
    const arwMatches = txt.match(/[←→↻]/g) || [];
    ok(arwMatches.length <= 1, "Q19（" + langMode + "）按鈕「" + txt.trim() + "」箭頭不重複");
  });
  c2Pg.dom.window.close();
}

/* ── 11d. School A Q19 互動直角坐標平面圖解（coordAnim） ───────────────── */
section("School A Q19 互動直角坐標平面圖解（coordAnim）");
for (const langMode of ["zh", "en", "both"]) {
  const aPg = bootCss("quiz.html", "?c=school-a-p1&p=19", null, "hide", langMode);
  ok(!!aPg.$(".anim-card .c2d-split"), "School A Q19（" + langMode + "）掛載 .anim-card .c2d-split 互動坐標平面卡");
  ok(aPg.$(".c2d-counter").textContent === "Step 0 / 9", "School A Q19（" + langMode + "）初始在 Step 0 / 9");
  ok(aPg.$$(".c2d-pill").length === 10, "School A Q19（" + langMode + "）有 10 個步驟切換按鈕（總覽 + 9 步）");

  const zoomBtn = aPg.$('[data-c2d-view="circle"]');
  ok(!!zoomBtn, "School A Q19（" + langMode + "）提供「放大九點圓」視角按鈕");
  zoomBtn.click();

  for (let s = 1; s <= 9; s++) aPg.$("[data-c2d-next]").click();
  ok(aPg.$("[data-c2d-next]").disabled, "School A Q19（" + langMode + "）最後一步 Next 按鈕停用");
  const svgTxt = aPg.$(".c2d-panel-plane svg.c2d-svg").textContent || "";
  ok(/10√17/.test(svgTxt) && /N\(15, 20\)/.test(svgTxt),
    "School A Q19（" + langMode + "）最終步標出直徑 10√17 與圓心 N(15, 20)");

  ok(aPg.$$(".katex-error").length === 0, "School A Q19（" + langMode + "）互動圖解零 KaTeX 錯誤");
  aPg.dom.window.close();
}

/* ── 11e. School A Q18 3D 摺疊互動圖解（trig3dAnim） ───────────────────── */
section("School A Q18 3D 摺疊互動圖解（trig3dAnim）");
for (const langMode of ["both", "zh", "en"]) {
  const t3 = bootCss("quiz.html", "?c=school-a-p1&p=18", null, "hide", langMode);
  ok(!!t3.$(".anim-card .t3d-split"), "School A Q18（" + langMode + "）掛載 .anim-card .t3d-split 3D 平面拆解卡");
  ok(t3.$$(".t3d-roadmap-btn").length === 3, "School A Q18（" + langMode + "）Step 0 顯示 3 個平面路線按鈕");

  const roadBtns = t3.$$(".t3d-roadmap-btn");
  roadBtns[0].click();
  ok(t3.$(".t3d-counter").textContent === "Step 1 / 4" && !!t3.$(".t3d-2d-slot svg.t3d-svg-2d"),
    "School A Q18（" + langMode + "）路線 1 跳至 Step 1 並渲染 2D 抽出三角形");

  t3.$('[data-t3d-step="0"]').click();
  roadBtns[2].click();
  ok(t3.$(".t3d-counter").textContent === "Step 4 / 4" && /35\.3/.test(t3.$(".t3d-svg-3d").textContent),
    "School A Q18（" + langMode + "）路線 3 跳至 Step 4 並於 3D 標註 35.3°");

  t3.$("[data-t3d-restart]").click();
  for (let s = 1; s <= 4; s++) t3.$("[data-t3d-next]").click();
  ok(t3.$("[data-t3d-next]").disabled, "School A Q18（" + langMode + "）最後一步 Next 停用");

  ok(t3.$$(".katex-error").length === 0, "School A Q18（" + langMode + "）3D 拆解器零 KaTeX 錯誤");
  t3.dom.window.close();
}

/* ── 11f. School C 互動動畫（inequalityAnim / trig3dAnim / coordAnim） ────── */
section("School C 互動動畫（inequalityAnim / trig3dAnim / coordAnim）");
const scPart = loadJsData("data/school-c-p1.js").S5A_PART_SCHOOL_C_P1;
ok(scPart && scPart.id === "school-c-p1", "school-c-p1 part id 正確");
const scQuestions = [];
scPart.sections.forEach((s) => scQuestions.push(...(s.questions || [])));
ok(scQuestions.length === 19, "School C 全卷 19 題");
const scQ = (code) => scQuestions.find((q) => q.code === code);

// Q5 inequalityAnim（'and' 交集，實心端點 -3）
const scIneq = scQ("Q5").inequalityAnim;
ok(!!scIneq && scIneq.layout === "side-by-side" && Array.isArray(scIneq.steps) && scIneq.steps.length >= 5,
  "School C Q5 具備 side-by-side inequalityAnim 規格與步驟");
const scIneqPage = bootCss("quiz.html", "?c=school-c-p1&p=5", null, "hide");
ok(!!scIneqPage.$(".anim-card .iq-player"), "School C Q5 掛載 .anim-card 與 .iq-player");
for (let i = 0; i < scIneq.steps.length; i++) scIneqPage.$(".iq-player .cg-next").click();
ok(scIneqPage.$$(".anim-card .katex-error").length === 0 &&
  !!scIneqPage.$('.iq-svg .iq-endpoint[data-value="-3"][data-closed="true"]'),
  "School C Q5 最後一步數線顯示實心端點 -3（and 交集）且 KaTeX 零錯誤");
scIneqPage.dom.window.close();

// Q18 trig3dAnim（5 步，標註 ∠CBD ≈ 13.9°）
for (const langMode of ["zh", "en"]) {
  const scT3 = bootCss("quiz.html", "?c=school-c-p1&p=18", null, "hide", langMode);
  ok(!!scT3.$(".anim-card .t3d-split"), "School C Q18（" + langMode + "）掛載 .anim-card .t3d-split 3D 平面拆解卡");
  ok(scT3.$$(".t3d-roadmap-btn").length === 3, "School C Q18（" + langMode + "）Step 0 顯示 3 個平面路線按鈕");
  scT3.$("[data-t3d-restart]").click();
  for (let s = 1; s <= 5; s++) scT3.$("[data-t3d-next]").click();
  ok(scT3.$("[data-t3d-next]").disabled, "School C Q18（" + langMode + "）最後一步 Next 停用");
  ok(/13\.9/.test((scT3.$(".t3d-svg-3d").textContent || "") + (scT3.$(".t3d-2d-slot").textContent || "")),
    "School C Q18（" + langMode + "）3D／2D 標註 ∠CBD ≈ 13.9°");
  ok(scT3.$$(".katex-error").length === 0, "School C Q18（" + langMode + "）3D 拆解器零 KaTeX 錯誤");
  scT3.dom.window.close();
}

// Q19 coordAnim（4 步，標註 r=15 與 R=62.5）
for (const langMode of ["zh", "en"]) {
  const scC2 = bootCss("quiz.html", "?c=school-c-p1&p=19", null, "hide", langMode);
  ok(!!scC2.$(".anim-card .c2d-split"), "School C Q19（" + langMode + "）掛載 .anim-card .c2d-split 互動坐標平面卡");
  ok(scC2.$(".c2d-counter").textContent === "Step 0 / 3", "School C Q19（" + langMode + "）初始在 Step 0 / 3");
  for (let s = 1; s <= 4; s++) scC2.$("[data-c2d-next]").click();
  ok(scC2.$("[data-c2d-next]").disabled, "School C Q19（" + langMode + "）最後一步 Next 停用");
  ok(scC2.$$(".katex-error").length === 0, "School C Q19（" + langMode + "）坐標平面零 KaTeX 錯誤");
  scC2.dom.window.close();
}

// Q12 與 Q16 coordAnim 掛載（逐步坐標幾何）
[[12, "Q12", "Step 0 / 2"], [16, "Q16", "Step 0 / 2"]].forEach(([pg, code, stepLabel]) => {
  const cPage = bootCss("quiz.html", "?c=school-c-p1&p=" + pg, null, "hide", "zh");
  ok(!!cPage.$(".anim-card .c2d-split"), "School C " + code + " 掛載 .c2d-split 坐標平面卡");
  ok(cPage.$(".c2d-counter").textContent === stepLabel, "School C " + code + " 初始在 " + stepLabel);
  ok(cPage.$$(".katex-error").length === 0, "School C " + code + " 坐標平面零 KaTeX 錯誤");
  cPage.dom.window.close();
});

// School C 全卷 19 題 × both 模式 DOM 與 KaTeX 渲染
let scRenderOk = true;
for (let p = 1; p <= scQuestions.length; p++) {
  const q = scQuestions[p - 1];
  const page = boot("quiz.html", "?c=school-c-p1&p=" + p, null, "show", "both");
  const katexCount = page.$$(".katex").length;
  const errNodes = page.$$(".katex-error");
  if (errNodes.length > 0) {
    scRenderOk = false;
    console.error("  ✗ " + q.code + " KaTeX error:", errNodes.map((n) => n.textContent));
  }
  const hasCard = !!page.$('.q-card[data-qid="' + q.id + '"]');
  const hasSol = !!page.$(".sol-card");
  const stepCount = page.$$(".sol-card .steps .step").length;
  if (!hasCard || !hasSol || katexCount === 0 || stepCount !== q.solution.steps.length) {
    scRenderOk = false;
    console.error("  ✗ " + q.code + " DOM mismatch: card=" + hasCard + " sol=" + hasSol +
      " steps=" + stepCount + "/" + q.solution.steps.length + " katex=" + katexCount);
  }
  page.dom.window.close();
}
ok(scRenderOk, "School C 全卷 19 題 both 模式 DOM 與 KaTeX 渲染零錯誤");

/* ── 11g. School E 互動動畫（inequalityAnim / coordAnim / trig3dAnim） ───── */
section("School E 互動動畫（inequalityAnim / coordAnim / trig3dAnim）");
const sePart = loadJsData("data/school-e-p1.js").S5A_PART_SCHOOL_E_P1;
ok(sePart && sePart.id === "school-e-p1", "school-e-p1 part id 正確");
const seQuestions = [];
sePart.sections.forEach((s) => seQuestions.push(...(s.questions || [])));
ok(seQuestions.length === 19, "School E 全卷 19 題");
ok(sePart.sections.reduce((n, s) => n + s.questions.reduce((m, q) => m + q.marks, 0), 0) === 105,
  "School E 全卷 105 分");
const seQ = (code) => seQuestions.find((q) => q.code === code);

// Q5 inequalityAnim（'or' 並集，最後顯示實心端點 7）
const seIneq = seQ("Q5").inequalityAnim;
ok(!!seIneq && seIneq.layout === "side-by-side" && Array.isArray(seIneq.steps) &&
  seIneq.steps.length >= 4, "School E Q5 具備 side-by-side inequalityAnim 規格與至少 4 步");
const seQ5Page = bootCss("quiz.html", "?c=school-e-p1&p=5", null, "hide");
ok(!!seQ5Page.$(".anim-card .iq-player"), "School E Q5 掛載 .anim-card 與 .iq-player");
if (seQ5Page.$(".iq-player")) {
  for (let i = 0; i < seIneq.steps.length; i++) seQ5Page.$(".iq-player .cg-next").click();
  ok(seQ5Page.$$(".anim-card .katex-error").length === 0 &&
    !!seQ5Page.$('.iq-svg .iq-endpoint[data-value="7"][data-closed="true"]'),
    "School E Q5 最後一步數線顯示實心端點 7（or 並集）且 KaTeX 零錯誤");
}
seQ5Page.dom.window.close();

// Q17 coordAnim（步數由規格讀出，k = −3 示意，正交中心 H(−11, 0)）
const seQ17 = seQ("Q17").coordAnim;
for (const langMode of ["zh", "en", "both"]) {
  const sePage = bootCss("quiz.html", "?c=school-e-p1&p=17", null, "hide", langMode);
  ok(!!sePage.$(".anim-card .c2d-split"), "School E Q17（" + langMode + "）掛載 .anim-card .c2d-split 坐標平面卡");
  ok(sePage.$(".c2d-counter").textContent === "Step 0 / " + (seQ17.steps.length - 1),
    "School E Q17（" + langMode + "）初始在 Step 0 / " + (seQ17.steps.length - 1));
  ok(sePage.$$(".c2d-pill").length === seQ17.steps.length,
    "School E Q17（" + langMode + "）步驟切換按鈕數 = " + seQ17.steps.length);
  for (let s = 1; s < seQ17.steps.length; s++) sePage.$("[data-c2d-next]").click();
  ok(sePage.$("[data-c2d-next]").disabled, "School E Q17（" + langMode + "）最後一步 Next 停用");
  ok(/H\(-11, 0\)/.test(sePage.$(".c2d-panel-plane svg.c2d-svg").textContent || ""),
    "School E Q17（" + langMode + "）最終步標出正交中心 H(-11, 0)");
  ok(sePage.$$(".katex-error").length === 0, "School E Q17（" + langMode + "）坐標平面零 KaTeX 錯誤");
  sePage.dom.window.close();
}

// Q18 coordAnim（步數由規格讀出：圓、兩切線、D、Γ）
const seQ18 = seQ("Q18").coordAnim;
const seQ18Last = seQ18.steps.length - 1;
for (const langMode of ["zh", "en"]) {
  const sePage = bootCss("quiz.html", "?c=school-e-p1&p=18", null, "hide", langMode);
  ok(!!sePage.$(".anim-card .c2d-split"), "School E Q18（" + langMode + "）掛載 .anim-card .c2d-split 坐標平面卡");
  ok(sePage.$(".c2d-counter").textContent === "Step 0 / " + seQ18Last,
    "School E Q18（" + langMode + "）初始在 Step 0 / " + seQ18Last);
  ok(sePage.$$(".c2d-pill").length === seQ18.steps.length,
    "School E Q18（" + langMode + "）步驟切換按鈕數 = " + seQ18.steps.length);
  sePage.$('[data-c2d-step="' + seQ18Last + '"]').click();
  ok(sePage.$(".c2d-counter").textContent === "Step " + seQ18Last + " / " + seQ18Last,
    "School E Q18（" + langMode + "）可跳至最後一步 Step " + seQ18Last + " / " + seQ18Last);
  const planeTxt = sePage.$(".c2d-panel-plane svg.c2d-svg").textContent || "";
  ok(/D\(10, -7\)/.test(planeTxt) && /E\(0, 17\)/.test(planeTxt),
    "School E Q18（" + langMode + "）最後一步標出 D(10, -7) 與 E(0, 17)");
  ok(sePage.$$(".katex-error").length === 0, "School E Q18（" + langMode + "）坐標平面零 KaTeX 錯誤");
  sePage.dom.window.close();
}

// Q19 trig3dAnim（步數與 roadmap 由規格讀出；∠DCG ≈ 12.8°）
const seQ19 = seQ("Q19").trig3dAnim;
const seQ19Last = seQ19.steps.length - 1;
for (const langMode of ["zh", "en", "both"]) {
  const seQ19Page = bootCss("quiz.html", "?c=school-e-p1&p=19", null, "hide", langMode);
  ok(!!seQ19Page.$(".anim-card .t3d-split"), "School E Q19（" + langMode + "）掛載 .anim-card .t3d-split 3D 平面拆解卡");
  ok(!!seQ19Page.$(".t3d-panel-3d svg.t3d-svg-3d") && !!seQ19Page.$(".t3d-panel-2d"),
    "School E Q19（" + langMode + "）左右並列渲染 3D 主圖與 2D 拆解面板");
  ok(seQ19Page.$$(".t3d-roadmap-btn").length === seQ19.roadmap.length,
    "School E Q19（" + langMode + "）Step 0 顯示 " + seQ19.roadmap.length + " 個平面路線按鈕");
  ok(seQ19Page.$(".t3d-counter").textContent === "Step 0 / " + seQ19Last,
    "School E Q19（" + langMode + "）初始在 Step 0 / " + seQ19Last);
  seQ19Page.$("[data-t3d-restart]").click();
  seQ19Page.$$(".t3d-roadmap-btn")[0].click();
  ok(seQ19Page.$(".t3d-counter").textContent === "Step 1 / " + seQ19Last && !!seQ19Page.$(".t3d-2d-slot svg.t3d-svg-2d"),
    "School E Q19（" + langMode + "）路線 1 跳至 Step 1 並渲染 2D 抽出三角形");
  seQ19Page.$("[data-t3d-restart]").click();
  for (let s = 1; s < seQ19.steps.length; s++) seQ19Page.$("[data-t3d-next]").click();
  ok(seQ19Page.$("[data-t3d-next]").disabled, "School E Q19（" + langMode + "）最後一步 Next 停用");
  ok(/12\.8/.test((seQ19Page.$(".t3d-svg-3d").textContent || "") + (seQ19Page.$(".t3d-2d-slot").textContent || "")),
    "School E Q19（" + langMode + "）3D／2D 標註 θ ≈ 12.8°");
  ok(seQ19Page.$$(".katex-error").length === 0, "School E Q19（" + langMode + "）3D 拆解器零 KaTeX 錯誤");
  seQ19Page.$$(".t3d-split button").forEach((b) => {
    const txt = b.textContent || "";
    ok(!/→.*→|←.*←|↻.*↻|⟲.*⟲|⟳.*⟳/.test(txt),
      "School E Q19（" + langMode + "）3D 按鈕無重複符號：" + txt);
  });
  seQ19Page.dom.window.close();
}

// School E 全卷 19 題 × both 模式 DOM 與 KaTeX 渲染（含 answerInput 提交核對）
let seRenderOk = true;
let seAnswerOk = true;
let seAnswerQ = 0;
for (let p = 1; p <= seQuestions.length; p++) {
  const q = seQuestions[p - 1];
  const page = boot("quiz.html", "?c=school-e-p1&p=" + p, null, "show", "both");
  const katexCount = page.$$(".katex").length;
  const errNodes = page.$$(".katex-error");
  if (errNodes.length > 0) {
    seRenderOk = false;
    console.error("  ✗ " + q.code + " KaTeX error:", errNodes.map((n) => n.textContent));
  }
  const hasCard = !!page.$('.q-card[data-qid="' + q.id + '"]');
  const hasSol = !!page.$(".sol-card");
  const stepCount = page.$$(".sol-card .steps .step").length;
  if (!hasCard || !hasSol || katexCount === 0 || stepCount !== q.solution.steps.length) {
    seRenderOk = false;
    console.error("  ✗ " + q.code + " DOM mismatch: card=" + hasCard + " sol=" + hasSol +
      " steps=" + stepCount + "/" + q.solution.steps.length + " katex=" + katexCount);
  }
  const numeric = (q.answers || []).filter((a) => a.input != null);
  if (page.$$(".ans-input").length !== numeric.length) {
    seAnswerOk = false;
    console.error("  ✗ " + q.code + " ans-input count " + page.$$(".ans-input").length +
      " ≠ " + numeric.length);
  } else if (numeric.length > 0) {
    seAnswerQ++;
    ansType(page, 0, "999999");
    ansSub(page).click();
    if ((page.store().done || {})[q.id]) seAnswerOk = false;
    numeric.forEach((a, i) => ansType(page, i, a.input));
    ansSub(page).click();
    if (page.$$(".ans-input").some((n) => !n.disabled) || !(page.store().done || {})[q.id]) {
      seAnswerOk = false;
      console.error("  ✗ " + q.code + " answerInput 未接受正確答案 " +
        numeric.map((a) => a.input).join(", "));
    }
  }
  page.dom.window.close();
}
ok(seRenderOk, "School E 全卷 19 題 both 模式 DOM 與 KaTeX 渲染零錯誤");
ok(seAnswerQ >= 8 && seAnswerOk,
  "School E answerInput 拒絕錯誤答案並接受正確輸入（檢查 " + seAnswerQ + " 題）");

/* ── 12. 建置閘門：build.py --check 0 錯 0 警 + S4 keywords / traps 硬閘門 ─── */
section("建置內容完整度閘門（build.py S4 hard gates）");
const buildCheckRes = spawnSync("python3", ["tools/build.py", "--check"], {
  cwd: root,
  encoding: "utf8",
});
ok(buildCheckRes.status === 0, "python3 tools/build.py --check 以 exit 0 通過");
ok(/0 個錯誤、0 個警告/.test((buildCheckRes.stdout || "") + (buildCheckRes.stderr || "")),
  "python3 tools/build.py --check 輸出 0 個錯誤、0 個警告");

function runBuildGateFixture(mutatePy) {
  const py = [
    "import json, os, shutil, sys, tempfile",
    "sys.path.insert(0, os.path.join(os.getcwd(), 'tools'))",
    "import build",
    "with tempfile.TemporaryDirectory() as tmp:",
    "    for fn in os.listdir(build.SRC):",
    "        src_p = os.path.join(build.SRC, fn)",
    "        dst_p = os.path.join(tmp, fn)",
    "        if os.path.isfile(src_p): shutil.copy2(src_p, dst_p)",
    "    p_path = os.path.join(tmp, 'school-b-p1.json')",
    "    with open(p_path, encoding='utf-8') as f: data = json.load(f)",
    "    q0 = data['sections'][0]['questions'][0]",
    "    " + mutatePy,
    "    with open(p_path, 'w', encoding='utf-8') as f: json.dump(data, f, ensure_ascii=False)",
    "    build.SRC = tmp",
    "    build.ERRORS.clear()",
    "    build.WARNINGS.clear()",
    "    sys.argv = ['tools/build.py', '--check']",
    "    rc = build.main()",
    "    sys.exit(rc)",
  ].join("\n");
  return spawnSync("python3", ["-c", py], { cwd: root, encoding: "utf8" });
}

const missingKw = runBuildGateFixture("q0.pop('keywords', None)");
ok(missingKw.status !== 0 && /S4.*keywords/.test((missingKw.stdout || "") + (missingKw.stderr || "")),
  "build.py S4 拒絕缺少 keywords 的題目（non-zero exit）");

const emptyKw = runBuildGateFixture("q0['keywords'] = []");
ok(emptyKw.status !== 0 && /S4.*keywords/.test((emptyKw.stdout || "") + (emptyKw.stderr || "")),
  "build.py S4 拒絕空陣列 keywords 的題目（non-zero exit）");

const oneTrap = runBuildGateFixture("q0['solution']['traps'] = q0['solution']['traps'][:1]");
ok(oneTrap.status !== 0 && /S4.*traps/.test((oneTrap.stdout || "") + (oneTrap.stderr || "")),
  "build.py S4 拒絕少於 2 條 traps 的題目（non-zero exit）");

const bannedLabel = runBuildGateFixture("q0['solution']['tip']['zh'] += '，適合補底學生'");
ok(bannedLabel.status !== 0 && /S6.*標籤化字眼/.test((bannedLabel.stdout || "") + (bannedLabel.stderr || "")),
  "build.py S6 拒絕學生標籤化字眼（補底 / weak students）");

console.log("\n──────────────────────────────");
if (failures) {
  console.log("✗ " + failures + " 個失敗（共 " + checks + " 項檢查）");
  process.exit(1);
}
console.log("all smoke tests passed（" + checks + " 項檢查）");
