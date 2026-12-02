#!/usr/bin/env node
/* DSE Mock Fighter · smoke test（資料層）
   載入 data/*.js，驗證站點資料結構、題數、分數、題解、輸入答案與圖形。
   用法：node tools/smoke_test.js   （要見到「all smoke tests passed」） */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

let failures = 0;
let checks = 0;
function ok(cond, msg) {
  checks++;
  if (cond) return;
  failures++;
  console.error("  ✗ " + msg);
}
function section(name) { console.log("\n== " + name + " =="); }

/* 載入 data/*.js（window.XXX = ...），回傳 window 物件 */
function loadJs(rel) {
  const p = path.join(__dirname, "..", rel);
  if (!fs.existsSync(p)) throw new Error("找不到 " + rel);
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(p, "utf8"), ctx);
  return ctx.window;
}

/* 與 build.py 相同的 marking_count：把 "(1M)(1A)" 這類標記加總 */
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

const index = loadJs("data/index.js").S5A_INDEX;
const figs = loadJs("data/figures.js").S5A_FIGURES;

section("站點（index）");
ok(index && index.site, "index.site 存在");
ok(index.site.name && index.site.name.zh === "文憑試模擬卷精研站", "站名正確（中文）");
ok(index.site.name.en === "DSE Mock Fighter", "站名正確（英文）");
ok(Array.isArray(index.parts) && index.parts.length === 1, "有 1 份課題");
const meta = index.parts[0];
ok(meta && meta.id === "school-b-p1", "課題 id 是 school-b-p1");
ok(meta.stats && meta.stats.questions === 9 && meta.stats.marks === 35, "題數 9、分數 35");
ok(meta.answerInput === true, "開啟輸入答案核對");
ok(Array.isArray(meta.qids) && meta.qids.length === 9, "qids 有 9 題");

section("圖形（figures）");
ok(figs && figs["numline-q7"] && figs["numline-q7"].svg, "numline-q7 有 SVG");
ok(figs["graph-q5"] && figs["graph-q5"].svg, "graph-q5 有 SVG");
ok(figs["q8-triangle"] && figs["q8-triangle"].svg, "q8-triangle 有 SVG");

const part = loadJs("data/school-b-p1.js").S5A_PART_SCHOOL_B_P1;
section("課題資料（school-b-p1）");
ok(part && part.id === "school-b-p1", "part id 正確");
ok(Array.isArray(part.sections) && part.sections.length === 1, "有 1 個 section（A1）");
const sec = part.sections[0];
ok(sec.id === "A1" && sec.marks === 35, "section A1 35 分");
const qs = sec.questions || [];
ok(qs.length === 9, "A1 有 9 題");

const expectedCodes = ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Q8", "Q9"];
ok(qs.map((q) => q.code).join(",") === expectedCodes.join(","), "題號 Q1–Q9 順序正確");

section("逐題檢查");
let totalMarks = 0;
const numericInputs = { Q3: "126", Q5: "10", Q6: "648", Q8: "8.64", Q9: "0.907" };
qs.forEach((q) => {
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
  // 每個 step 的中文詳解 ≥ 8 中文字
  q.solution.steps.forEach((st, i) => {
    const cjk = (st.zh || "").match(/[\u4e00-\u9fff]/g) || [];
    ok(cjk.length >= 8, q.code + " step " + (i + 1) + " 中文詳解 ≥ 8 字（" + cjk.length + "）");
  });
  // 輸入答案核對：數值答案有 input，符號答案 null
  (q.answers || []).forEach((a) => {
    if (a.input == null) return;
    ok(typeof a.input === "string" && /\d/.test(a.input), q.code + " input 含數字");
  });
});
ok(totalMarks === 35, "全卷 35 分（" + totalMarks + "）");

/* 指定數值答案的 input 對得上 */
function findQ(code) { return qs.find((q) => q.code === code); }
Object.entries(numericInputs).forEach(([code, val]) => {
  const q = findQ(code);
  const has = (q.answers || []).some((a) => a.input === val);
  ok(has, code + " 有數值 input = " + val);
});
ok(findQ("Q1").answers.every((a) => a.input == null), "Q1（符號答案）無輸入格");
ok(findQ("Q4").answers.every((a) => a.input == null), "Q4（因式分解）無輸入格");
ok(findQ("Q8").solution.alt && findQ("Q8").solution.alt.length === 1, "Q8 有另一做法 alt");

/* 圖形引用要對得上 figures.json */
ok(Array.isArray(findQ("Q7").figures) && findQ("Q7").figures[0] === "numline-q7", "Q7 引用 numline-q7");
ok(Array.isArray(findQ("Q5").figures) && findQ("Q5").figures[0] === "graph-q5", "Q5 引用 graph-q5");
ok(Array.isArray(findQ("Q8").figures) && findQ("Q8").figures[0] === "q8-triangle", "Q8 引用 q8-triangle");

console.log("\n──────────────────────────────");
if (failures) {
  console.log("✗ " + failures + " 個失敗（共 " + checks + " 項檢查）");
  process.exit(1);
}
console.log("all smoke tests passed（" + checks + " 項檢查）");
