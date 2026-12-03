// PROTOTYPE (throwaway): Three structurally different variants of the Q18 3D-to-2D Plane-Spotlight Interactive Figure, switchable via ?variant=A|B|C, mounted on quiz.html?c=school-b-p1&p=18.
(function (global) {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var VARIANTS = [
    { id: "A", zh: "全寬大 3D ＋ 下方 2D 抽出與解說", en: "Full-Width 3D + Bottom 2D & Steps" },
    { id: "B", zh: "全寬大 3D ＋ 浮動 2D 畫中畫對調", en: "Full-Width 3D + Swappable 2D PiP" },
    { id: "C", zh: "按 3 塊平面分頁導覽", en: "3-Plane Tab Navigator" }
  ];

  /* ── Exact Q18 3D Geometry (cm, ground z = 0) ─────────────────────────── */
  var Q18_SPEC = {
    defaultView: { az: -58, el: 22, zoom: 1.05 },
    points: {
      Q:  [0, 0, 0],
      P:  [-26, 0, 0],
      R:  [-51.6219, 66.9900, 30.7818],
      Rp: [-51.6219, 66.9900, 0],
      M:  [-38.81095, 33.4950, 15.3909],
      Mp: [-38.81095, 33.4950, 0]
    },
    labels: {
      Q: "Q", P: "P", R: "R", Rp: "R'", M: "M", Mp: "M'"
    },
    ground: [[-58, -6, 0], [8, -6, 0], [8, 74, 0], [-58, 74, 0]],
    baseEdges: [
      { a: "P", b: "Q" },
      { a: "Q", b: "R" },
      { a: "P", b: "R" }
    ],
    roadmap: [
      {
        step: 1,
        num: "①",
        name: "△PQR",
        zh: "斜紙卡平面：用餘弦／正弦定理求 PR、∠QPR、中線 QM",
        en: "Card plane: Cosine & Sine Rules for PR, ∠QPR, median QM"
      },
      {
        step: 5,
        num: "②",
        name: "△QRR' & △PRR'",
        zh: "鉛垂平面與相似三角形：求 R 及中點 M 的離地高度 MM'",
        en: "Vertical planes & similar △: find heights RR' and MM'"
      },
      {
        step: 7,
        num: "③",
        name: "△QMM'",
        zh: "垂直截面直角三角形：直接計 QM 與地面夾角 θ",
        en: "Vertical right △: compute inclination θ via sin θ"
      }
    ],
    planes: [
      { id: "all",   zh: "整體立體",             en: "Full 3D",           steps: [0] },
      { id: "pqr",   zh: "平面 ① △PQR",          en: "Plane 1: △PQR",     steps: [1, 2, 3, 4, 6] },
      { id: "vert",  zh: "平面 ② △QRR' & △PRR'", en: "Plane 2: Vertical", steps: [5] },
      { id: "cross", zh: "平面 ③ △QMM'",         en: "Plane 3: △QMM'",    steps: [7] }
    ],
    steps: [
      {
        planeId: "all",
        part: "",
        planeBadge: { zh: "立體全圖（地面 + 紙卡 △PQR）", en: "3D Overview (Ground + △PQR)" },
        title: { zh: "讀題：先認清邊喺地面、邊喺半空", en: "Overview: ground vs. tilted card" },
        zh: "PQ 貼在水平地面；R 點被托起，令 QR 與地面成 20°。點擊任何一塊平面路線卡，或按「下一步」逐塊平面拆解！",
        en: "PQ lies on the horizontal ground while R is lifted so QR makes 20° with the ground. Click any plane card below or press Next step to isolate one flat plane at a time.",
        math: "PQ = 26\\text{ cm},\\quad QR = 90\\text{ cm},\\quad \\angle PQR = 55^\\circ",
        activeTris: [["P", "Q", "R"]],
        visiblePts: ["P", "Q", "R"],
        knownEdges: [
          { a: "P", b: "Q", label: "26" },
          { a: "Q", b: "R", label: "90" }
        ],
        targetEdges: [],
        dashedEdges: [{ a: "R", b: "Rp", label: "" }, { a: "Q", b: "Rp", label: "" }],
        arcs: [
          { v: "Q", a: "P", b: "R", text: "55°", kind: "known" },
          { v: "Q", a: "R", b: "Rp", text: "20°", kind: "known" }
        ],
        rightAngles: [{ v: "Rp", a: "Q", b: "R" }],
        plane2D: { mode: "roadmap" }
      },
      {
        planeId: "pqr",
        part: "(a)(i)",
        planeBadge: { zh: "抽出平面 ①：△PQR", en: "Active Plane 1: △PQR" },
        title: { zh: "(a)(i) 鎖定紙卡平面 △PQR：準備餘弦定理", en: "(a)(i) Spotlight △PQR: Cosine Rule setup" },
        zh: "只望紙卡本身 △PQR：已知兩邊 PQ = 26、QR = 90 同夾角 55°（藍），待求對邊 PR（橙）。",
        en: "Focus solely on the flat card △PQR: two sides PQ = 26, QR = 90 and included angle 55° (blue) give the opposite side PR (orange).",
        math: "PR^2 = 90^2 + 26^2 - 2(90)(26)\\cos 55^\\circ",
        activeTris: [["P", "Q", "R"]],
        visiblePts: ["P", "Q", "R"],
        knownEdges: [
          { a: "P", b: "Q", label: "26" },
          { a: "Q", b: "R", label: "90" }
        ],
        targetEdges: [{ a: "P", b: "R", label: "PR = ?" }],
        dashedEdges: [],
        arcs: [{ v: "Q", a: "P", b: "R", text: "55°", kind: "known" }],
        rightAngles: [],
        plane2D: {
          mode: "tri",
          verts: ["P", "Q", "R"],
          knownEdges: [{ a: "P", b: "Q", label: "26" }, { a: "Q", b: "R", label: "90" }],
          targetEdges: [{ a: "P", b: "R", label: "PR = ?" }],
          arcs: [{ v: "Q", a: "P", b: "R", text: "55°", kind: "known" }]
        }
      },
      {
        planeId: "pqr",
        part: "(a)(i)",
        planeBadge: { zh: "抽出平面 ①：△PQR", en: "Active Plane 1: △PQR" },
        title: { zh: "(a)(i) 計出 PR ≈ 78.049 cm（保留精確值）", en: "(a)(i) PR ≈ 78.049 cm (keep unrounded)" },
        zh: "計出 PR = 78.0491… cm（答題寫 78.0 cm），並記住保留精確數值留待下一步再代。",
        en: "PR = 78.0491… cm (3 s.f.: 78.0 cm). Keep the unrounded value stored for subsequent parts.",
        math: "PR = 78.0491\\ldots\\text{ cm} \\approx 78.0\\text{ cm}",
        activeTris: [["P", "Q", "R"]],
        visiblePts: ["P", "Q", "R"],
        knownEdges: [
          { a: "P", b: "Q", label: "26" },
          { a: "Q", b: "R", label: "90" },
          { a: "P", b: "R", label: "78.05" }
        ],
        targetEdges: [],
        dashedEdges: [],
        arcs: [{ v: "Q", a: "P", b: "R", text: "55°", kind: "known" }],
        rightAngles: [],
        plane2D: {
          mode: "tri",
          verts: ["P", "Q", "R"],
          knownEdges: [
            { a: "P", b: "Q", label: "26" },
            { a: "Q", b: "R", label: "90" },
            { a: "P", b: "R", label: "78.05" }
          ],
          targetEdges: [],
          arcs: [{ v: "Q", a: "P", b: "R", text: "55°", kind: "known" }]
        }
      },
      {
        planeId: "pqr",
        part: "(a)(ii)",
        planeBadge: { zh: "抽出平面 ①：△PQR", en: "Active Plane 1: △PQR" },
        title: { zh: "(a)(ii) 仍在 △PQR：正弦定理求 ∠QPR", en: "(a)(ii) Still in △PQR: Sine Rule for ∠QPR" },
        zh: "同一塊平面內，已知邊對角 (PR, 55°) 與邊 QR = 90（藍），正弦定理直指對角 ∠QPR（橙）。",
        en: "In the same plane, pair (PR, 55°) with QR = 90 (blue) to solve for the opposite angle ∠QPR (orange).",
        math: "\\frac{90}{\\sin\\angle QPR} = \\frac{PR}{\\sin 55^\\circ}",
        activeTris: [["P", "Q", "R"]],
        visiblePts: ["P", "Q", "R"],
        knownEdges: [
          { a: "Q", b: "R", label: "90" },
          { a: "P", b: "R", label: "78.05" }
        ],
        targetEdges: [],
        dashedEdges: [],
        arcs: [
          { v: "Q", a: "P", b: "R", text: "55°", kind: "known" },
          { v: "P", a: "Q", b: "R", text: "?", kind: "target" }
        ],
        rightAngles: [],
        plane2D: {
          mode: "tri",
          verts: ["P", "Q", "R"],
          knownEdges: [{ a: "Q", b: "R", label: "90" }, { a: "P", b: "R", label: "78.05" }],
          targetEdges: [],
          arcs: [
            { v: "Q", a: "P", b: "R", text: "55°", kind: "known" },
            { v: "P", a: "Q", b: "R", text: "?", kind: "target" }
          ]
        }
      },
      {
        planeId: "pqr",
        part: "(a)(ii)",
        planeBadge: { zh: "抽出平面 ①：△PQR", en: "Active Plane 1: △PQR" },
        title: { zh: "(a)(ii) QR = 90 最長邊 ⇒ 取鈍角 109.16°", en: "(a)(ii) Longest side QR ⇒ obtuse 109.16°" },
        zh: "因 QR = 90 大於 PR ≈ 78.05 且另兩角之和大於 90°，對住最長邊的 ∠QPR 必為鈍角 109.164° ≈ 109°。",
        en: "Since QR = 90 is the longest side and the opposite angle can be obtuse, choose ∠QPR = 109.164° ≈ 109°.",
        math: "\\angle QPR = 109.164^\\circ \\approx 109^\\circ",
        activeTris: [["P", "Q", "R"]],
        visiblePts: ["P", "Q", "R"],
        knownEdges: [
          { a: "P", b: "Q", label: "26" },
          { a: "Q", b: "R", label: "90" },
          { a: "P", b: "R", label: "78.05" }
        ],
        targetEdges: [],
        dashedEdges: [],
        arcs: [
          { v: "Q", a: "P", b: "R", text: "55°", kind: "known" },
          { v: "P", a: "Q", b: "R", text: "109.2°", kind: "known" }
        ],
        rightAngles: [],
        plane2D: {
          mode: "tri",
          verts: ["P", "Q", "R"],
          knownEdges: [
            { a: "P", b: "Q", label: "26" },
            { a: "Q", b: "R", label: "90" },
            { a: "P", b: "R", label: "78.05" }
          ],
          targetEdges: [],
          arcs: [
            { v: "Q", a: "P", b: "R", text: "55°", kind: "known" },
            { v: "P", a: "Q", b: "R", text: "109.2°", kind: "known" }
          ]
        }
      },
      {
        planeId: "vert",
        part: "(b)",
        planeBadge: { zh: "抽出平面 ②：鉛垂面 △QRR' & △PRR'", en: "Active Plane 2: Vertical △QRR' & △PRR'" },
        title: { zh: "(b) 第 1 步 · 落垂線 RR'、相似三角形求中點高度 MM'", en: "(b) Step 1 · Vertical drops RR' & midpoint height MM'" },
        zh: "先睇鉛垂直角 △QRR'：RR' = 90 sin 20°。再睇鉛垂 △PRR'：P 在地面、M 是 PR 中點，相似三角形得出 MM' = ½ RR' = 45 sin 20°。",
        en: "In vertical △QRR', RR' = 90 sin 20°. Then in vertical △PRR', since M bisects PR and P is on the ground, similar triangles give MM' = ½ RR' = 45 sin 20°.",
        math: "MM' = \\frac{1}{2}RR' = 45\\sin 20^\\circ \\approx 15.391\\text{ cm}",
        activeTris: [["Q", "R", "Rp"], ["P", "R", "Rp"]],
        visiblePts: ["P", "Q", "R", "Rp", "M", "Mp"],
        knownEdges: [
          { a: "Q", b: "R", label: "90" },
          { a: "R", b: "Rp", label: "RR'" },
          { a: "Q", b: "Rp", label: "" },
          { a: "P", b: "Rp", label: "" }
        ],
        targetEdges: [{ a: "M", b: "Mp", label: "MM' = ?" }],
        dashedEdges: [],
        arcs: [{ v: "Q", a: "R", b: "Rp", text: "20°", kind: "known" }],
        rightAngles: [{ v: "Rp", a: "Q", b: "R" }, { v: "Mp", a: "P", b: "M" }],
        ticks: [{ a: "P", b: "M" }, { a: "M", b: "R" }],
        plane2D: { mode: "vertPair" }
      },
      {
        planeId: "pqr",
        part: "(b)",
        planeBadge: { zh: "抽出平面 ① 左半：△PQM", en: "Active Plane 1 (half): △PQM" },
        title: { zh: "(b) 第 2 步 · 返去紙卡左半 △PQM 用餘弦定理求中線 QM", en: "(b) Step 2 · Back to △PQM on the card for median QM" },
        zh: "只睇紙卡左半邊 △PQM：已知 PQ = 26、PM = ½ PR ≈ 39.02 同剛求得嘅夾角 109.164°（藍），立刻用餘弦定理求 QM（橙）。",
        en: "Focus on the half-card △PQM: PQ = 26, PM = ½ PR ≈ 39.02 and ∠QPM = 109.164° (blue) give median QM (orange) via Cosine Rule.",
        math: "QM^2 = 26^2 + \\left(\\tfrac{PR}{2}\\right)^2 - 2(26)\\left(\\tfrac{PR}{2}\\right)\\cos\\angle QPR",
        activeTris: [["P", "Q", "M"]],
        visiblePts: ["P", "Q", "R", "M"],
        knownEdges: [
          { a: "P", b: "Q", label: "26" },
          { a: "P", b: "M", label: "39.02" }
        ],
        targetEdges: [{ a: "Q", b: "M", label: "QM ≈ 53.53" }],
        dashedEdges: [{ a: "M", b: "Mp", label: "" }],
        arcs: [{ v: "P", a: "Q", b: "M", text: "109.2°", kind: "known" }],
        rightAngles: [],
        ticks: [{ a: "P", b: "M" }, { a: "M", b: "R" }],
        plane2D: {
          mode: "tri",
          verts: ["P", "Q", "M"],
          knownEdges: [{ a: "P", b: "Q", label: "26" }, { a: "P", b: "M", label: "39.02" }],
          targetEdges: [{ a: "Q", b: "M", label: "QM = ?" }],
          arcs: [{ v: "P", a: "Q", b: "M", text: "109.2°", kind: "known" }]
        }
      },
      {
        planeId: "cross",
        part: "(b)",
        planeBadge: { zh: "抽出平面 ③：垂直截面直角 △QMM'", en: "Active Plane 3: Right △QMM'" },
        title: { zh: "(b) 第 3 步 · 鎖定垂直直角 △QMM'，直接計夾角 θ", en: "(b) Step 3 · Right △QMM' yields inclination θ" },
        zh: "最後抽出由 QM、離地高 MM' 同地面投影 QM' 組成嘅直角三角形 △QMM'：對邊 MM'、斜邊 QM 齊備（藍），sin θ ⇒ θ ≈ 16.7° > 16°！",
        en: "Finally extract the vertical right triangle △QMM': with opposite MM' and hypotenuse QM known (blue), sin θ gives θ ≈ 16.7° > 16°!",
        math: "\\sin\\theta = \\frac{MM'}{QM} \\approx 0.2875 \\Rightarrow \\theta \\approx 16.7^\\circ > 16^\\circ",
        activeTris: [["Q", "M", "Mp"]],
        visiblePts: ["P", "Q", "R", "M", "Mp"],
        knownEdges: [
          { a: "M", b: "Mp", label: "15.39" },
          { a: "Q", b: "M", label: "53.53" },
          { a: "Q", b: "Mp", label: "" }
        ],
        targetEdges: [],
        dashedEdges: [{ a: "M", b: "Mp", label: "" }],
        arcs: [{ v: "Q", a: "M", b: "Mp", text: "θ ≈ 16.7°", kind: "target" }],
        rightAngles: [{ v: "Mp", a: "Q", b: "M" }],
        plane2D: {
          mode: "tri",
          verts: ["Q", "Mp", "M"],
          knownEdges: [
            { a: "M", b: "Mp", label: "15.39" },
            { a: "Q", b: "M", label: "53.53" },
            { a: "Q", b: "Mp", label: "ground" }
          ],
          targetEdges: [],
          arcs: [{ v: "Q", a: "M", b: "Mp", text: "θ ≈ 16.7°", kind: "target" }],
          rightAngles: [{ v: "Mp", a: "Q", b: "M" }]
        }
      }
    ]
  };

  /* ── Helpers ───────────────────────────────────────────────────────────── */
  function dom(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function svgEl(tag, attrs, text) {
    var n = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  function biSpan(zh, en) {
    var box = dom("span", "bi");
    box.appendChild(dom("span", "l-zh", zh));
    box.appendChild(dom("span", "l-en", en));
    return box;
  }
  function biDiv(zh, en, cls) {
    var box = dom("div", "bi" + (cls ? " " + cls : ""));
    box.appendChild(dom("div", "l-zh", zh));
    box.appendChild(dom("div", "l-en", en));
    return box;
  }
  function setBtnArrow(btn, zh, en, arrow, side) {
    btn.innerHTML = "";
    if (arrow && side === "start") {
      var a1 = dom("span", "arw", arrow);
      a1.setAttribute("aria-hidden", "true");
      btn.appendChild(a1);
    }
    btn.appendChild(biSpan(zh, en));
    if (arrow && side !== "start") {
      var a2 = dom("span", "arw", arrow);
      a2.setAttribute("aria-hidden", "true");
      btn.appendChild(a2);
    }
  }
  function renderTex(node, src) {
    if (!src) return;
    if (global.katex) {
      try {
        global.katex.render(src, node, { displayMode: true, throwOnError: false, strict: false });
        return;
      } catch (e) {}
    }
    node.textContent = src;
  }

  /* ── Interactive Clickable Step-0 Roadmap ─────────────────────────────── */
  function makeRoadmap(spec, onJump) {
    var wrap = dom("div", "t3d-roadmap");
    var hd = dom("div", "t3d-roadmap-hd");
    hd.appendChild(biSpan("3 塊平面拆解路線（按任意一塊直達）", "3 Flat Planes Roadmap (click to jump)"));
    wrap.appendChild(hd);
    spec.roadmap.forEach(function (item) {
      var btn = dom("button", "t3d-roadmap-btn");
      btn.type = "button";
      btn.setAttribute("data-jump-step", String(item.step));
      var main = dom("div", "t3d-roadmap-main");
      var top = dom("div", "t3d-roadmap-title");
      top.appendChild(dom("span", "t3d-roadmap-num", item.num));
      top.appendChild(dom("span", null, " " + item.name));
      main.appendChild(top);
      main.appendChild(biDiv(item.zh, item.en, "t3d-roadmap-sub"));
      btn.appendChild(main);
      var arw = dom("span", "arw t3d-roadmap-arw", "→");
      arw.setAttribute("aria-hidden", "true");
      btn.appendChild(arw);
      btn.onclick = function () { onJump(item.step); };
      wrap.appendChild(btn);
    });
    return wrap;
  }

  /* ── 3D Vector & Projection Math ──────────────────────────────────────── */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function scale(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function norm(a) {
    var d = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / d, a[1] / d, a[2] / d];
  }
  function makeCamera(azDeg, elDeg) {
    var az = azDeg * Math.PI / 180;
    var el = elDeg * Math.PI / 180;
    var u = [-Math.sin(az), Math.cos(az), 0];
    var v = [-Math.sin(el) * Math.cos(az), -Math.sin(el) * Math.sin(az), Math.cos(el)];
    var fwd = [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)];
    return { u: u, v: v, fwd: fwd };
  }

  function render3DSvg(svg, spec, stepIdx, camState, compact) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var W = compact ? 420 : 640;
    var H = compact ? 260 : 380;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var step = spec.steps[stepIdx];
    var cam = makeCamera(camState.az, camState.el);
    var zoom = camState.zoom || 1.05;

    function projRaw(pt3) {
      return { x: dot(pt3, cam.u), y: -dot(pt3, cam.v), z: dot(pt3, cam.fwd) };
    }
    var refCam = makeCamera(spec.defaultView.az, spec.defaultView.el);
    var ptsKeys = Object.keys(spec.points);
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    ptsKeys.concat(["__g0", "__g1", "__g2", "__g3"]).forEach(function (k, idx) {
      var p3 = k.indexOf("__g") === 0 ? spec.ground[idx - ptsKeys.length] : spec.points[k];
      var x = dot(p3, refCam.u), y = -dot(p3, refCam.v);
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    });
    var spanX = maxX - minX || 1, spanY = maxY - minY || 1;
    var sc = Math.min((W - 44) / spanX, (H - 42) / spanY) * zoom;
    var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    function to2D(pt3) {
      var r = projRaw(pt3);
      return { x: W / 2 + (r.x - cx) * sc, y: H / 2 + (r.y - cy) * sc, z: r.z };
    }

    var P2 = {};
    ptsKeys.forEach(function (k) { P2[k] = to2D(spec.points[k]); });

    /* 1. Ground plane */
    var gPts = spec.ground.map(to2D).map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ");
    svg.appendChild(svgEl("polygon", {
      points: gPts,
      fill: "var(--band)",
      "fill-opacity": "0.8",
      stroke: "var(--line)",
      "stroke-width": "1.4",
      "stroke-dasharray": "6 4"
    }));
    var gLabel = to2D([5, 68, 0]);
    svg.appendChild(svgEl("text", {
      x: gLabel.x.toFixed(1), y: gLabel.y.toFixed(1),
      "text-anchor": "end", fill: "var(--muted)", "font-size": compact ? "11" : "12.5", "font-style": "italic"
    }, "ground"));

    /* 2. Dim base card △PQR when another plane is active */
    var isOverview = stepIdx === 0;
    var cardDim = step.planeId !== "all" && step.planeId !== "pqr";
    var pqrPts = ["P", "Q", "R"].map(function (k) { return P2[k].x.toFixed(1) + "," + P2[k].y.toFixed(1); }).join(" ");
    if (cardDim) {
      svg.appendChild(svgEl("polygon", {
        points: pqrPts, fill: "var(--card)", "fill-opacity": "0.35", stroke: "none"
      }));
    }

    spec.baseEdges.forEach(function (e) {
      var a = P2[e.a], b = P2[e.b];
      svg.appendChild(svgEl("line", {
        x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1),
        stroke: cardDim ? "#c5beb4" : "var(--text)",
        "stroke-width": cardDim ? "1.5" : "2.1",
        "stroke-opacity": cardDim ? "0.65" : "0.45"
      }));
    });

    /* 3. Active shaded plane(s) */
    (step.activeTris || []).forEach(function (tri, idx) {
      var ptsStr = tri.map(function (k) { return P2[k].x.toFixed(1) + "," + P2[k].y.toFixed(1); }).join(" ");
      svg.appendChild(svgEl("polygon", {
        points: ptsStr,
        fill: idx === 0 ? "var(--primary)" : "var(--accent)",
        "fill-opacity": isOverview ? "0.09" : (idx === 0 ? "0.18" : "0.13"),
        stroke: isOverview ? "none" : (idx === 0 ? "var(--primary)" : "var(--accent)"),
        "stroke-width": isOverview ? "0" : "1.5",
        "stroke-opacity": "0.45"
      }));
    });

    /* 4. Dashed helper lines */
    (step.dashedEdges || []).forEach(function (e) {
      var a = P2[e.a], b = P2[e.b];
      svg.appendChild(svgEl("line", {
        x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1),
        stroke: "var(--muted)", "stroke-width": "1.8", "stroke-dasharray": "5 4"
      }));
    });

    /* 5. Right-angle markers projected in 3D */
    (step.rightAngles || []).forEach(function (ra) {
      var V = spec.points[ra.v], A = spec.points[ra.a], B = spec.points[ra.b];
      var u1 = norm(sub(A, V)), u2 = norm(sub(B, V));
      var sz = 6.8;
      var p1 = to2D(add(V, scale(u1, sz)));
      var p2 = to2D(add(V, add(scale(u1, sz), scale(u2, sz))));
      var p3 = to2D(add(V, scale(u2, sz)));
      svg.appendChild(svgEl("polyline", {
        points: [p1, p2, p3].map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" "),
        fill: "none", stroke: "var(--primary)", "stroke-width": "2"
      }));
    });

    /* 6. 3D Angle Arcs */
    (step.arcs || []).forEach(function (arc) {
      var V = spec.points[arc.v], A = spec.points[arc.a], B = spec.points[arc.b];
      var u1 = norm(sub(A, V));
      var d2 = sub(B, V);
      var perp = norm(sub(d2, scale(u1, dot(d2, u1))));
      var cosAng = Math.max(-1, Math.min(1, dot(u1, norm(d2))));
      var ang = Math.acos(cosAng);
      var rad = arc.v === "Q" && arc.b === "Mp" ? 20 : 14;
      var dPts = [];
      for (var i = 0; i <= 18; i++) {
        var t = ang * (i / 18);
        var pt3 = add(V, add(scale(u1, rad * Math.cos(t)), scale(perp, rad * Math.sin(t))));
        var p2 = to2D(pt3);
        dPts.push((i === 0 ? "M" : "L") + p2.x.toFixed(1) + " " + p2.y.toFixed(1));
      }
      var col = arc.kind === "target" ? "var(--accent)" : "var(--primary)";
      svg.appendChild(svgEl("path", {
        d: dPts.join(" "), fill: "none", stroke: col,
        "stroke-width": arc.kind === "target" ? "3.2" : "2.5"
      }));
      if (arc.text) {
        var midT = ang * 0.52;
        var l3 = add(V, add(scale(u1, (rad + 10) * Math.cos(midT)), scale(perp, (rad + 10) * Math.sin(midT))));
        var lp = to2D(l3);
        svg.appendChild(svgEl("text", {
          x: lp.x.toFixed(1), y: (lp.y + 4).toFixed(1),
          "text-anchor": "middle", fill: col, "font-size": compact ? "11.5" : "13.5", "font-weight": "800"
        }, arc.text));
      }
    });

    /* 7. Highlighted Known & Target Edges + labels */
    function drawEdge(e, col, width) {
      var a = P2[e.a], b = P2[e.b];
      svg.appendChild(svgEl("line", {
        x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1),
        stroke: col, "stroke-width": String(width), "stroke-linecap": "round"
      }));
      if (e.label) {
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
        var nx = -dy / len, ny = dx / len;
        if (ny > 0.3) { nx = -nx; ny = -ny; }
        var lx = mx + nx * 15, ly = my + ny * 15;
        var bw = Math.max(42, e.label.length * 8.5 + 10);
        svg.appendChild(svgEl("rect", {
          x: (lx - bw / 2).toFixed(1), y: (ly - 10).toFixed(1), width: bw.toFixed(1), height: "18",
          rx: "5", fill: "var(--card)", "fill-opacity": "0.9"
        }));
        svg.appendChild(svgEl("text", {
          x: lx.toFixed(1), y: (ly + 3.5).toFixed(1),
          "text-anchor": "middle", fill: col, "font-size": compact ? "11" : "13", "font-weight": "800"
        }, e.label));
      }
    }
    (step.knownEdges || []).forEach(function (e) { drawEdge(e, "var(--primary)", compact ? 2.6 : 3.2); });
    (step.targetEdges || []).forEach(function (e) { drawEdge(e, "var(--accent)", compact ? 3.2 : 3.8); });

    /* Midpoint ticks */
    (step.ticks || []).forEach(function (tk) {
      var a = P2[tk.a], b = P2[tk.b];
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      var nx = (-dy / len) * 6, ny = (dx / len) * 6;
      svg.appendChild(svgEl("line", {
        x1: (mx - nx).toFixed(1), y1: (my - ny).toFixed(1),
        x2: (mx + nx).toFixed(1), y2: (my + ny).toFixed(1),
        stroke: "var(--primary-dark)", "stroke-width": "2.2"
      }));
    });

    /* 8. Vertices & crisp labels */
    var offsets = {
      P: [-16, 7], Q: [16, 14], R: [0, -13], Rp: [16, 5], M: [-18, -7], Mp: [-17, 14]
    };
    (step.visiblePts || ["P", "Q", "R"]).forEach(function (k) {
      var p = P2[k];
      svg.appendChild(svgEl("circle", {
        cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: compact ? "3.8" : "4.6",
        fill: "var(--card)", stroke: "var(--text)", "stroke-width": "2.2"
      }));
      var off = offsets[k] || [0, -12];
      svg.appendChild(svgEl("text", {
        x: (p.x + off[0]).toFixed(1), y: (p.y + off[1]).toFixed(1),
        "text-anchor": "middle", fill: "var(--text)", "font-size": compact ? "12.5" : "15", "font-weight": "800"
      }, spec.labels[k]));
    });
  }

  /* ── True-Proportion 2D Extracted Plane Renderer ──────────────────────── */
  function projectTri2D(spec, verts) {
    var A = spec.points[verts[0]], B = spec.points[verts[1]], C = spec.points[verts[2]];
    var e1 = norm(sub(B, A));
    var cVec = sub(C, A);
    var e2 = norm(sub(cVec, scale(e1, dot(cVec, e1))));
    var map = {};
    Object.keys(spec.points).forEach(function (k) {
      var d = sub(spec.points[k], A);
      map[k] = { x: dot(d, e1), y: -dot(d, e2) };
    });
    return map;
  }

  function draw2DTriangleInto(svg, spec, cfg, box) {
    var map = projectTri2D(spec, cfg.verts);
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    cfg.verts.forEach(function (k) {
      var p = map[k];
      if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
    });
    var padX = 40, padTop = 32, padBot = 28;
    var sc = Math.min((box.w - padX * 2) / (maxX - minX || 1), (box.h - padTop - padBot) / (maxY - minY || 1));
    var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    var P = {};
    Object.keys(map).forEach(function (k) {
      P[k] = {
        x: box.x + box.w / 2 + (map[k].x - cx) * sc,
        y: box.y + padTop + (box.h - padTop - padBot) / 2 + (map[k].y - cy) * sc
      };
    });

    if (cfg.title) {
      svg.appendChild(svgEl("text", {
        x: (box.x + box.w / 2).toFixed(1), y: (box.y + 16).toFixed(1),
        "text-anchor": "middle", fill: "var(--primary-ink)", "font-size": "12", "font-weight": "800"
      }, cfg.title));
    }

    var triStr = cfg.verts.map(function (k) { return P[k].x.toFixed(1) + "," + P[k].y.toFixed(1); }).join(" ");
    svg.appendChild(svgEl("polygon", {
      points: triStr, fill: "var(--primary-soft)", stroke: "var(--line)", "stroke-width": "1.6"
    }));

    (cfg.extraLines || []).forEach(function (e) {
      var a = P[e.a], b = P[e.b];
      svg.appendChild(svgEl("line", {
        x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1),
        stroke: e.col || "var(--accent)", "stroke-width": "2.8", "stroke-dasharray": e.dash || ""
      }));
      if (e.label) {
        svg.appendChild(svgEl("text", {
          x: ((a.x + b.x) / 2 + (e.dx || 14)).toFixed(1),
          y: ((a.y + b.y) / 2 + (e.dy || 0)).toFixed(1),
          "text-anchor": "middle", fill: e.col || "var(--accent)", "font-size": "11.5", "font-weight": "800"
        }, e.label));
      }
    });

    (cfg.rightAngles || []).forEach(function (ra) {
      var v = P[ra.v], a = P[ra.a], b = P[ra.b];
      var d1 = Math.hypot(a.x - v.x, a.y - v.y) || 1, d2 = Math.hypot(b.x - v.x, b.y - v.y) || 1;
      var u1 = [(a.x - v.x) / d1, (a.y - v.y) / d1], u2 = [(b.x - v.x) / d2, (b.y - v.y) / d2];
      var s = 9;
      var p1 = [v.x + u1[0] * s, v.y + u1[1] * s];
      var p2 = [p1[0] + u2[0] * s, p1[1] + u2[1] * s];
      var p3 = [v.x + u2[0] * s, v.y + u2[1] * s];
      svg.appendChild(svgEl("polyline", {
        points: [p1, p2, p3].map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" "),
        fill: "none", stroke: "var(--primary)", "stroke-width": "1.7"
      }));
    });

    (cfg.arcs || []).forEach(function (arc) {
      var v = P[arc.v], a = P[arc.a], b = P[arc.b];
      var th1 = Math.atan2(a.y - v.y, a.x - v.x);
      var th2 = Math.atan2(b.y - v.y, b.x - v.x);
      var diff = th2 - th1;
      while (diff > Math.PI) diff -= 2 * Math.PI;
      while (diff < -Math.PI) diff += 2 * Math.PI;
      var r = 20;
      var pts = [];
      for (var i = 0; i <= 16; i++) {
        var t = th1 + diff * (i / 16);
        pts.push((i === 0 ? "M" : "L") + (v.x + r * Math.cos(t)).toFixed(1) + " " + (v.y + r * Math.sin(t)).toFixed(1));
      }
      var col = arc.kind === "target" ? "var(--accent)" : "var(--primary)";
      svg.appendChild(svgEl("path", { d: pts.join(" "), fill: "none", stroke: col, "stroke-width": "2.6" }));
      var mt = th1 + diff * 0.5;
      svg.appendChild(svgEl("text", {
        x: (v.x + (r + 17) * Math.cos(mt)).toFixed(1),
        y: (v.y + (r + 17) * Math.sin(mt) + 4).toFixed(1),
        "text-anchor": "middle", fill: col, "font-size": "12", "font-weight": "800"
      }, arc.text));
    });

    var centX = (P[cfg.verts[0]].x + P[cfg.verts[1]].x + P[cfg.verts[2]].x) / 3;
    var centY = (P[cfg.verts[0]].y + P[cfg.verts[1]].y + P[cfg.verts[2]].y) / 3;
    function draw2DEdge(e, col, w) {
      var a = P[e.a], b = P[e.b];
      svg.appendChild(svgEl("line", {
        x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1),
        stroke: col, "stroke-width": String(w), "stroke-linecap": "round"
      }));
      if (e.label) {
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
        var nx = -dy / len, ny = dx / len;
        if ((mx + nx - centX) * (mx + nx - centX) + (my + ny - centY) * (my + ny - centY) <
            (mx - nx - centX) * (mx - nx - centX) + (my - ny - centY) * (my - ny - centY)) {
          nx = -nx; ny = -ny;
        }
        var lx = mx + nx * 15, ly = my + ny * 15;
        svg.appendChild(svgEl("text", {
          x: lx.toFixed(1), y: (ly + 4).toFixed(1),
          "text-anchor": "middle", fill: col, "font-size": "12", "font-weight": "800"
        }, e.label));
      }
    }
    (cfg.knownEdges || []).forEach(function (e) { draw2DEdge(e, "var(--primary)", 3.0); });
    (cfg.targetEdges || []).forEach(function (e) { draw2DEdge(e, "var(--accent)", 3.6); });

    (cfg.showVerts || cfg.verts).forEach(function (k) {
      var p = P[k];
      var vx = p.x - centX, vy = p.y - centY, vd = Math.hypot(vx, vy) || 1;
      svg.appendChild(svgEl("circle", {
        cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: "4",
        fill: "var(--card)", stroke: "var(--text)", "stroke-width": "2"
      }));
      svg.appendChild(svgEl("text", {
        x: (p.x + (vx / vd) * 15).toFixed(1), y: (p.y + (vy / vd) * 15 + 4).toFixed(1),
        "text-anchor": "middle", fill: "var(--text)", "font-size": "13", "font-weight": "800"
      }, spec.labels[k]));
    });
  }

  function render2DSvg(svg, spec, stepIdx) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var W = 380, H = 250;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var step = spec.steps[stepIdx];
    var p2d = step.plane2D || { mode: "roadmap" };
    if (p2d.mode === "roadmap") return;

    if (p2d.mode === "vertPair") {
      draw2DTriangleInto(svg, spec, {
        title: "1) △QRR' (20°)",
        verts: ["Q", "Rp", "R"],
        knownEdges: [{ a: "Q", b: "R", label: "90" }, { a: "R", b: "Rp", label: "RR'" }, { a: "Q", b: "Rp", label: "" }],
        arcs: [{ v: "Q", a: "R", b: "Rp", text: "20°", kind: "known" }],
        rightAngles: [{ v: "Rp", a: "Q", b: "R" }]
      }, { x: 4, y: 6, w: 184, h: 238 });
      draw2DTriangleInto(svg, spec, {
        title: "2) △PRR' (1:2)",
        verts: ["P", "Rp", "R"],
        showVerts: ["P", "Rp", "R", "M", "Mp"],
        knownEdges: [{ a: "R", b: "Rp", label: "RR'" }, { a: "P", b: "R", label: "" }, { a: "P", b: "Rp", label: "" }],
        extraLines: [{ a: "M", b: "Mp", col: "var(--accent)", label: "½ RR'", dx: -22, dy: 0 }],
        rightAngles: [{ v: "Rp", a: "P", b: "R" }, { v: "Mp", a: "P", b: "M" }]
      }, { x: 192, y: 6, w: 184, h: 238 });
      return;
    }

    draw2DTriangleInto(svg, spec, p2d, { x: 10, y: 8, w: W - 20, h: H - 16 });
  }

  /* ── Interactive 3D Orbit + Zoom Toolbar ──────────────────────────────── */
  function attachOrbit(svg, spec, camState, onRedraw) {
    var drag = null;
    svg.style.touchAction = "none";
    svg.style.cursor = "grab";
    svg.addEventListener("pointerdown", function (e) {
      drag = { x: e.clientX, y: e.clientY, az: camState.az, el: camState.el };
      svg.style.cursor = "grabbing";
      if (svg.setPointerCapture) {
        try { svg.setPointerCapture(e.pointerId); } catch (err) {}
      }
    });
    svg.addEventListener("pointermove", function (e) {
      if (!drag) return;
      camState.az = drag.az + (e.clientX - drag.x) * 0.45;
      camState.el = Math.max(12, Math.min(68, drag.el + (e.clientY - drag.y) * 0.35));
      onRedraw();
    });
    function endDrag() { drag = null; svg.style.cursor = "grab"; }
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);
  }

  function makeOrbitBar(spec, camState, onRedraw) {
    var bar = dom("div", "t3d-orbit");
    var left = dom("button", "btn btn-sm btn-ghost");
    left.type = "button";
    setBtnArrow(left, "轉左", "Left", "⟲", "start");
    left.onclick = function () { camState.az -= 18; onRedraw(); };

    var right = dom("button", "btn btn-sm btn-ghost");
    right.type = "button";
    setBtnArrow(right, "轉右", "Right", "⟳", "end");
    right.onclick = function () { camState.az += 18; onRedraw(); };

    var zin = dom("button", "btn btn-sm btn-ghost", "＋");
    zin.type = "button";
    zin.setAttribute("aria-label", "放大 / Zoom in");
    zin.onclick = function () { camState.zoom = Math.min(1.4, (camState.zoom || 1.05) + 0.12); onRedraw(); };

    var zout = dom("button", "btn btn-sm btn-ghost", "－");
    zout.type = "button";
    zout.setAttribute("aria-label", "縮小 / Zoom out");
    zout.onclick = function () { camState.zoom = Math.max(0.8, (camState.zoom || 1.05) - 0.12); onRedraw(); };

    var reset = dom("button", "btn btn-sm btn-ghost");
    reset.type = "button";
    reset.appendChild(biSpan("重設視角", "Reset view"));
    reset.onclick = function () {
      camState.az = spec.defaultView.az;
      camState.el = spec.defaultView.el;
      camState.zoom = spec.defaultView.zoom;
      onRedraw();
    };
    bar.appendChild(left);
    bar.appendChild(right);
    bar.appendChild(zin);
    bar.appendChild(zout);
    bar.appendChild(reset);
    return bar;
  }

  /* ── Variant A: Full-Width Large 3D Hero + Bottom Dual (2D | Steps) ───── */
  function renderVariantA(host, spec) {
    var stepIdx = 0;
    var cam = { az: spec.defaultView.az, el: spec.defaultView.el, zoom: spec.defaultView.zoom };

    /* Top: Full-width large 3D stage */
    var hero = dom("div", "t3d-stage-card t3d-hero-card");
    var heroHead = dom("div", "t3d-stage-lbl");
    var lbl3 = dom("span");
    lbl3.appendChild(biSpan("3D 立體亮面（可拖動旋轉／縮放）", "3D Spotlight (drag to orbit / zoom)"));
    var badgeTop = dom("span", "t3d-badge");
    heroHead.appendChild(lbl3);
    heroHead.appendChild(badgeTop);
    var svg3 = svgEl("svg", { class: "t3d-svg t3d-svg-hero" });
    hero.appendChild(heroHead);
    hero.appendChild(svg3);
    hero.appendChild(makeOrbitBar(spec, cam, function () { render3DSvg(svg3, spec, stepIdx, cam, false); }));
    host.appendChild(hero);

    /* Bottom: 2 columns (Left: 2D Extracted Plane or Clickable Roadmap; Right: Steps & Readout) */
    var bottom = dom("div", "t3d-a-bottom");

    var leftCol = dom("div", "t3d-stage-card t3d-stage-2d");
    var lbl2 = dom("div", "t3d-stage-lbl");
    var badge2 = dom("span", "t3d-badge");
    lbl2.appendChild(badge2);
    var slot2D = dom("div", "t3d-2d-slot");
    leftCol.appendChild(lbl2);
    leftCol.appendChild(slot2D);

    var rightCol = dom("div", "t3d-readout t3d-a-panel");
    var strip = dom("div", "t3d-a-strip");
    var pills = spec.steps.map(function (st, idx) {
      var p = dom("button", "t3d-pill", String(idx));
      p.type = "button";
      p.onclick = function () { stepIdx = idx; paint(); };
      strip.appendChild(p);
      return p;
    });
    var titleEl = dom("div", "t3d-title");
    var capEl = dom("div", "t3d-cap");
    var mathEl = dom("div", "t3d-math");
    var foot = dom("div", "t3d-ctrl-row");
    var prev = dom("button", "btn btn-sm btn-ghost"); prev.type = "button";
    setBtnArrow(prev, "上一步", "Back", "←", "start");
    prev.onclick = function () { if (stepIdx > 0) { stepIdx--; paint(); } };
    var next = dom("button", "btn btn-sm btn-primary"); next.type = "button";
    setBtnArrow(next, "下一步", "Next step", "→", "end");
    next.onclick = function () { if (stepIdx < spec.steps.length - 1) { stepIdx++; paint(); } };
    foot.appendChild(prev);
    foot.appendChild(next);

    rightCol.appendChild(strip);
    rightCol.appendChild(titleEl);
    rightCol.appendChild(capEl);
    rightCol.appendChild(mathEl);
    rightCol.appendChild(foot);

    bottom.appendChild(leftCol);
    bottom.appendChild(rightCol);
    host.appendChild(bottom);

    attachOrbit(svg3, spec, cam, function () { render3DSvg(svg3, spec, stepIdx, cam, false); });

    function paint() {
      var st = spec.steps[stepIdx];
      render3DSvg(svg3, spec, stepIdx, cam, false);
      badgeTop.innerHTML = ""; badgeTop.appendChild(biSpan(st.planeBadge.zh, st.planeBadge.en));
      badge2.innerHTML = "";
      badge2.appendChild(stepIdx === 0
        ? biSpan("點選平面即刻拆解", "Pick a plane to jump")
        : biSpan("抽出 2D 真比例平面", "Extracted 2D Plane"));
      slot2D.innerHTML = "";
      if (stepIdx === 0) {
        slot2D.appendChild(makeRoadmap(spec, function (targetStep) { stepIdx = targetStep; paint(); }));
      } else {
        var svg2 = svgEl("svg", { class: "t3d-svg" });
        render2DSvg(svg2, spec, stepIdx);
        slot2D.appendChild(svg2);
      }
      titleEl.innerHTML = ""; titleEl.appendChild(biDiv(st.title.zh, st.title.en));
      capEl.innerHTML = ""; capEl.appendChild(biDiv(st.zh, st.en));
      mathEl.innerHTML = ""; renderTex(mathEl, st.math);
      pills.forEach(function (b, i) { b.classList.toggle("on", i === stepIdx); });
      prev.disabled = stepIdx === 0;
      next.disabled = stepIdx === spec.steps.length - 1;
    }
    paint();
  }

  /* ── Variant B: Full-Width Large 3D Hero + Floating Swappable 2D PiP ──── */
  function renderVariantB(host, spec) {
    var stepIdx = 0;
    var swapped = false;
    var cam = { az: spec.defaultView.az, el: spec.defaultView.el, zoom: spec.defaultView.zoom };

    var stageWrap = dom("div", "t3d-stage-card t3d-hero-card t3d-b-wrap");
    var heroHead = dom("div", "t3d-stage-lbl");
    var lbl = dom("span");
    lbl.appendChild(biSpan("3D 立體主舞台（可拖動旋轉／縮放）", "3D Main Stage (drag to orbit / zoom)"));
    var badge = dom("span", "t3d-badge");
    heroHead.appendChild(lbl);
    heroHead.appendChild(badge);

    var canvasBox = dom("div", "t3d-b-canvas");
    var mainSvg = svgEl("svg", { class: "t3d-svg t3d-svg-hero" });
    var pipBtn = dom("button", "t3d-b-pip");
    pipBtn.type = "button";
    var pipLbl = dom("div", "t3d-pip-lbl");
    var pipSvg = svgEl("svg", { class: "t3d-svg" });
    pipBtn.appendChild(pipLbl);
    pipBtn.appendChild(pipSvg);
    pipBtn.onclick = function () { swapped = !swapped; paintCanvases(); };

    canvasBox.appendChild(mainSvg);
    canvasBox.appendChild(pipBtn);

    stageWrap.appendChild(heroHead);
    stageWrap.appendChild(canvasBox);
    stageWrap.appendChild(makeOrbitBar(spec, cam, function () {
      if (!swapped) render3DSvg(mainSvg, spec, stepIdx, cam, false);
      else if (stepIdx > 0) render3DSvg(pipSvg, spec, stepIdx, cam, true);
    }));
    host.appendChild(stageWrap);

    var roadmapHost = dom("div", "t3d-b-roadmap");
    host.appendChild(roadmapHost);

    var panel = dom("div", "t3d-readout t3d-b-panel");
    var metaRow = dom("div", "t3d-b-meta");
    var counter = dom("div", "cg-count");
    var prog = dom("div", "cg-prog t3d-b-prog");
    var progFill = dom("div", "cg-prog-fill");
    prog.appendChild(progFill);
    metaRow.appendChild(counter);
    metaRow.appendChild(prog);

    var titleEl = dom("div", "t3d-title");
    var capEl = dom("div", "t3d-cap");
    var mathEl = dom("div", "t3d-math");
    var ctrl = dom("div", "t3d-b-ctrl");
    var backBtn = dom("button", "btn btn-sm btn-ghost cg-back"); backBtn.type = "button";
    setBtnArrow(backBtn, "上一步", "Back", "←", "start");
    var restartBtn = dom("button", "btn btn-sm btn-ghost cg-restart"); restartBtn.type = "button";
    setBtnArrow(restartBtn, "重設", "Restart", "↻", "start");
    var nextBtn = dom("button", "btn btn-sm btn-primary cg-next"); nextBtn.type = "button";
    ctrl.appendChild(backBtn);
    ctrl.appendChild(restartBtn);
    ctrl.appendChild(nextBtn);

    panel.appendChild(metaRow);
    panel.appendChild(titleEl);
    panel.appendChild(capEl);
    panel.appendChild(mathEl);
    panel.appendChild(ctrl);
    host.appendChild(panel);

    attachOrbit(mainSvg, spec, cam, function () {
      if (!swapped || stepIdx === 0) render3DSvg(mainSvg, spec, stepIdx, cam, false);
    });

    nextBtn.onclick = function () { if (stepIdx < spec.steps.length - 1) { stepIdx++; paint(); } };
    backBtn.onclick = function () { if (stepIdx > 0) { stepIdx--; paint(); } };
    restartBtn.onclick = function () { stepIdx = 0; swapped = false; paint(); };

    function paintCanvases() {
      if (stepIdx === 0) {
        swapped = false;
        pipBtn.style.display = "none";
        render3DSvg(mainSvg, spec, 0, cam, false);
        return;
      }
      pipBtn.style.display = "";
      if (!swapped) {
        render3DSvg(mainSvg, spec, stepIdx, cam, false);
        render2DSvg(pipSvg, spec, stepIdx);
        pipLbl.innerHTML = "";
        pipLbl.appendChild(biSpan("抽出 2D（點擊放大對調）", "2D Plane (click to swap)"));
      } else {
        render2DSvg(mainSvg, spec, stepIdx);
        render3DSvg(pipSvg, spec, stepIdx, cam, true);
        pipLbl.innerHTML = "";
        pipLbl.appendChild(biSpan("3D 原圖（點擊返回）", "3D View (click to swap)"));
      }
    }

    function paint() {
      var st = spec.steps[stepIdx];
      paintCanvases();
      roadmapHost.innerHTML = "";
      if (stepIdx === 0) {
        roadmapHost.appendChild(makeRoadmap(spec, function (targetStep) { stepIdx = targetStep; paint(); }));
      }
      badge.innerHTML = ""; badge.appendChild(biSpan(st.planeBadge.zh, st.planeBadge.en));
      counter.textContent = "Step " + stepIdx + " / " + (spec.steps.length - 1);
      progFill.style.width = Math.round((stepIdx / (spec.steps.length - 1)) * 100) + "%";
      titleEl.innerHTML = ""; titleEl.appendChild(biDiv(st.title.zh, st.title.en));
      capEl.innerHTML = ""; capEl.appendChild(biDiv(st.zh, st.en));
      mathEl.innerHTML = ""; renderTex(mathEl, st.math);
      setBtnArrow(nextBtn, stepIdx === spec.steps.length - 1 ? "已完成" : "下一步",
        stepIdx === spec.steps.length - 1 ? "Done" : "Next step", "→", "end");
      nextBtn.disabled = stepIdx === spec.steps.length - 1;
      backBtn.disabled = stepIdx === 0;
      restartBtn.disabled = stepIdx === 0;
    }
    paint();
  }

  /* ── Variant C: 3-Plane Tab Navigator (with full-width 3D + clickable roadmap) */
  function renderVariantC(host, spec) {
    var stepIdx = 0;
    var cam = { az: spec.defaultView.az, el: spec.defaultView.el, zoom: spec.defaultView.zoom };

    var tabs = dom("div", "t3d-c-tabs");
    var tabBtns = spec.planes.map(function (pl) {
      var b = dom("button", "t3d-c-tab");
      b.type = "button";
      b.appendChild(biSpan(pl.zh, pl.en));
      b.onclick = function () { stepIdx = pl.steps[0]; paint(); };
      tabs.appendChild(b);
      return { plane: pl, btn: b };
    });
    host.appendChild(tabs);

    var hero = dom("div", "t3d-stage-card t3d-hero-card");
    var svg3 = svgEl("svg", { class: "t3d-svg t3d-svg-hero" });
    hero.appendChild(svg3);
    hero.appendChild(makeOrbitBar(spec, cam, function () { render3DSvg(svg3, spec, stepIdx, cam, false); }));
    host.appendChild(hero);

    var bottom = dom("div", "t3d-a-bottom");
    var box2 = dom("div", "t3d-stage-card t3d-stage-2d");
    var slot2D = dom("div", "t3d-2d-slot");
    box2.appendChild(slot2D);

    var right = dom("div", "t3d-c-right");
    var subList = dom("div", "t3d-c-subs");
    var info = dom("div", "t3d-readout");
    var capEl = dom("div", "t3d-cap");
    var mathEl = dom("div", "t3d-math");
    info.appendChild(capEl);
    info.appendChild(mathEl);
    right.appendChild(subList);
    right.appendChild(info);

    bottom.appendChild(box2);
    bottom.appendChild(right);
    host.appendChild(bottom);

    attachOrbit(svg3, spec, cam, function () { render3DSvg(svg3, spec, stepIdx, cam, false); });

    function paint() {
      var st = spec.steps[stepIdx];
      var activePlane = spec.planes.filter(function (p) { return p.id === st.planeId; })[0] || spec.planes[0];
      tabBtns.forEach(function (t) {
        t.btn.classList.toggle("on", t.plane.id === activePlane.id);
      });

      subList.innerHTML = "";
      activePlane.steps.forEach(function (si) {
        var s = spec.steps[si];
        var sb = dom("button", "t3d-c-sub" + (si === stepIdx ? " on" : ""));
        sb.type = "button";
        sb.appendChild(biSpan(s.title.zh, s.title.en));
        sb.onclick = function () { stepIdx = si; paint(); };
        subList.appendChild(sb);
      });

      render3DSvg(svg3, spec, stepIdx, cam, false);
      slot2D.innerHTML = "";
      if (stepIdx === 0) {
        slot2D.appendChild(makeRoadmap(spec, function (targetStep) { stepIdx = targetStep; paint(); }));
      } else {
        var svg2 = svgEl("svg", { class: "t3d-svg" });
        render2DSvg(svg2, spec, stepIdx);
        slot2D.appendChild(svg2);
      }
      capEl.innerHTML = ""; capEl.appendChild(biDiv(st.zh, st.en));
      mathEl.innerHTML = ""; renderTex(mathEl, st.math);
    }
    paint();
  }

  /* ── Styles & Floating Switcher ────────────────────────────────────────── */
  function injectCss() {
    var old = document.getElementById("t3d-proto-css");
    if (old) old.remove();
    var s = document.createElement("style");
    s.id = "t3d-proto-css";
    s.textContent = [
      ".t3d-svg{width:100%;height:auto;display:block;user-select:none}",
      ".t3d-svg-hero{max-height:440px}",
      ".t3d-stage-card{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:12px}",
      ".t3d-hero-card{margin-bottom:12px}",
      ".t3d-stage-2d{background:var(--card)}",
      ".t3d-stage-lbl{font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}",
      ".t3d-badge{display:inline-block;padding:3px 10px;border-radius:999px;background:var(--primary-soft);color:var(--primary-ink);font-size:12px;font-weight:800}",
      ".t3d-orbit{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;align-items:center}",
      ".t3d-title{font-weight:800;font-size:15px;color:var(--text);margin:8px 0 4px}",
      ".t3d-cap{font-size:14px;line-height:1.55;color:var(--text)}",
      ".t3d-math{margin-top:8px;padding:6px 10px;border-radius:8px;background:var(--card);border:1px solid var(--line-soft);overflow-x:auto}",
      /* Clickable Roadmap */
      ".t3d-roadmap{display:flex;flex-direction:column;gap:8px}",
      ".t3d-roadmap-hd{font-size:12.5px;font-weight:800;color:var(--primary-ink);margin-bottom:2px}",
      ".t3d-roadmap-btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;padding:10px 12px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);cursor:pointer;transition:border-color .15s,background .15s,transform .1s}",
      ".t3d-roadmap-btn:hover{border-color:var(--primary);background:var(--primary-soft);transform:translateY(-1px)}",
      ".t3d-roadmap-main{min-width:0;flex:1}",
      ".t3d-roadmap-title{font-size:14px;font-weight:800;color:var(--primary-dark);margin-bottom:2px}",
      ".t3d-roadmap-num{color:var(--accent-dark)}",
      ".t3d-roadmap-sub{font-size:12.5px;color:var(--muted);line-height:1.4}",
      ".t3d-roadmap-arw{font-size:16px;font-weight:800;color:var(--primary);flex:none}",
      /* Variant A */
      ".t3d-a-bottom{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:stretch}",
      ".t3d-a-panel{display:flex;flex-direction:column;justify-content:space-between}",
      ".t3d-a-strip{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}",
      ".t3d-pill{min-width:34px;height:32px;border-radius:999px;border:1px solid var(--line);background:var(--card);font-weight:800;cursor:pointer;color:var(--text)}",
      ".t3d-pill.on{background:var(--primary);border-color:var(--primary);color:#fff}",
      ".t3d-readout{padding:12px 14px;border-radius:12px;background:var(--primary-soft);border:1px solid var(--primary-line)}",
      ".t3d-ctrl-row{display:flex;justify-content:space-between;gap:10px;margin-top:12px}",
      /* Variant B */
      ".t3d-b-canvas{position:relative}",
      ".t3d-b-pip{position:absolute;right:10px;bottom:10px;width:36%;max-width:250px;padding:7px;border-radius:11px;border:1.5px solid var(--primary-line);background:rgba(255,255,255,.96);cursor:pointer;text-align:left;box-shadow:0 6px 18px rgba(34,31,28,.12);transition:border-color .15s,transform .12s}",
      ".t3d-b-pip:hover{border-color:var(--primary);transform:translateY(-1px)}",
      ".t3d-pip-lbl{font-size:11px;font-weight:800;color:var(--primary-ink);margin-bottom:2px}",
      ".t3d-b-roadmap{margin-bottom:12px}",
      ".t3d-b-meta{display:flex;align-items:center;gap:10px;margin-bottom:6px}",
      ".t3d-b-prog{flex:1;margin:0}",
      ".t3d-b-ctrl{display:flex;gap:8px;margin-top:12px;align-items:center}",
      ".t3d-b-ctrl .cg-next{margin-left:auto;min-width:130px}",
      /* Variant C */
      ".t3d-c-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}",
      ".t3d-c-tab{padding:7px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);font-weight:700;font-size:13px;cursor:pointer;color:var(--text)}",
      ".t3d-c-tab.on{background:var(--primary);border-color:var(--primary);color:#fff}",
      ".t3d-c-right{display:flex;flex-direction:column;gap:8px}",
      ".t3d-c-subs{display:flex;flex-direction:column;gap:5px}",
      ".t3d-c-sub{text-align:left;padding:7px 10px;border-radius:8px;border:1px solid var(--line);background:var(--card);font-size:12.5px;font-weight:700;cursor:pointer;color:var(--text)}",
      ".t3d-c-sub.on{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}",
      /* Floating switcher pill */
      ".t3d-proto-bar{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:999;display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:999px;background:#1e1b18;color:#fff;box-shadow:0 8px 26px rgba(0,0,0,.28);font-size:12.5px;font-weight:700;white-space:nowrap}",
      ".t3d-proto-bar button{border:1px solid rgba(255,255,255,.25);background:transparent;color:#fff;border-radius:999px;width:28px;height:28px;cursor:pointer;font-weight:800}",
      ".t3d-proto-bar button:hover{background:rgba(255,255,255,.15)}",
      ".t3d-proto-tag{background:var(--accent);color:#fff;padding:2px 7px;border-radius:999px;font-size:10.5px;letter-spacing:.05em}",
      "@media(max-width:720px){.t3d-a-bottom{grid-template-columns:1fr}.t3d-b-pip{position:static;width:100%;max-width:none;margin-top:8px}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function currentVariant() {
    var v = new URLSearchParams(global.location.search).get("variant");
    v = v ? v.toUpperCase() : "A";
    return VARIANTS.some(function (x) { return x.id === v; }) ? v : "A";
  }

  function setVariant(v, rerender) {
    var url = new URL(global.location.href);
    url.searchParams.set("variant", v);
    if (global.history && global.history.replaceState) {
      global.history.replaceState(null, "", url.toString());
    }
    rerender(v);
  }

  function mountSwitcher(onPick) {
    var old = document.getElementById("t3d-proto-bar");
    if (old) old.remove();
    var bar = dom("div", "t3d-proto-bar");
    bar.id = "t3d-proto-bar";
    var prev = dom("button", null, "←");
    prev.type = "button";
    prev.title = "Previous variant";
    var tag = dom("span", "t3d-proto-tag", "PROTOTYPE");
    var lbl = dom("span");
    var next = dom("button", null, "→");
    next.type = "button";
    next.title = "Next variant";

    function updateLabel(v) {
      var meta = VARIANTS.filter(function (x) { return x.id === v; })[0] || VARIANTS[0];
      lbl.innerHTML = "";
      lbl.appendChild(dom("span", null, meta.id + " · "));
      lbl.appendChild(biSpan(meta.zh, meta.en));
    }

    function step(delta) {
      var cur = currentVariant();
      var idx = VARIANTS.map(function (x) { return x.id; }).indexOf(cur);
      var nxt = VARIANTS[(idx + delta + VARIANTS.length) % VARIANTS.length].id;
      setVariant(nxt, function (v) { updateLabel(v); onPick(v); });
    }

    prev.onclick = function () { step(-1); };
    next.onclick = function () { step(1); };

    if (!global.__DMF_PROTO_KEYBOUND) {
      global.__DMF_PROTO_KEYBOUND = true;
      document.addEventListener("keydown", function (e) {
        if (!document.getElementById("t3d-proto-bar")) return;
        var t = e.target;
        if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
        if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
        else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      });
    }

    updateLabel(currentVariant());
    bar.appendChild(prev);
    bar.appendChild(tag);
    bar.appendChild(lbl);
    bar.appendChild(next);
    document.body.appendChild(bar);
  }

  global.DMF_TRIG3D_PROTO = {
    mount: function (host) {
      injectCss();
      function renderVariant(v) {
        host.innerHTML = "";
        if (v === "B") renderVariantB(host, Q18_SPEC);
        else if (v === "C") renderVariantC(host, Q18_SPEC);
        else renderVariantA(host, Q18_SPEC);
      }
      renderVariant(currentVariant());
      mountSwitcher(renderVariant);
    }
  };
})(window);
