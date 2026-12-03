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

function loadJs(rel) {
  const p = path.join(__dirname, "..", rel);
  if (!fs.existsSync(p)) throw new Error("找不到 " + rel);
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(p, "utf8"), ctx);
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

const index = loadJs("data/index.js").S5A_INDEX;
const figs = loadJs("data/figures.js").S5A_FIGURES;

section("站點（index）");
ok(index && index.site, "index.site 存在");
ok(index.site.name && index.site.name.zh === "文憑試模擬卷精研站", "站名正確（中文）");
ok(index.site.name.en === "DSE Mock Fighter", "站名正確（英文）");
ok(Array.isArray(index.parts) && index.parts.length === 1, "有 1 份課題");
const meta = index.parts[0];
ok(meta && meta.id === "school-b-p1", "課題 id 是 school-b-p1");
ok(meta.stats && meta.stats.questions === 19 && meta.stats.marks === 105, "題數 19、分數 105");
ok(meta.answerInput === true, "開啟輸入答案核對");
ok(Array.isArray(meta.qids) && meta.qids.length === 19, "qids 有 19 題");

section("圖形（figures）");
["numline-q7", "graph-q5", "q8-triangle"].forEach((k) => {
  ok(figs && figs[k] && figs[k].svg, k + " 有 SVG");
});

const part = loadJs("data/school-b-p1.js").S5A_PART_SCHOOL_B_P1;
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

section("逐題檢查");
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

/* 指定數值答案的 input 對得上 */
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
