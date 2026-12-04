/* ==========================================================================
   DSE Mock Fighter · Interactive 2D Coordinate Plane Engine
   Pure SVG, zero external dependencies, 100% data-driven via q.coordAnim.
   Keeps a single rectangular coordinate plane persistently visible while
   each step adds and highlights the active curves, segments, circles,
   right angles, and points being calculated.
   ========================================================================== */
(function (global) {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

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
    box.appendChild(dom("span", "l-zh", zh || ""));
    box.appendChild(dom("span", "l-en", en || ""));
    return box;
  }

  function biDiv(zh, en, cls) {
    var box = dom("div", "bi" + (cls ? " " + cls : ""));
    box.appendChild(dom("div", "l-zh", zh || ""));
    box.appendChild(dom("div", "l-en", en || ""));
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
    node.innerHTML = "";
    if (!src) return;
    node.setAttribute("data-tex", src);
    node.setAttribute("data-display", "1");
    if (global.katex) {
      try {
        global.katex.render(src, node, { displayMode: true, throwOnError: false, strict: false });
        return;
      } catch (e) { /* fall back to raw LaTeX text */ }
    }
    node.textContent = src;
  }

  function kindColor(kind) {
    if (kind === "target") return "var(--accent)";
    if (kind === "known") return "var(--primary)";
    if (kind === "ok") return "var(--ok)";
    return "var(--muted)";
  }

  function resolvePt(pts, ref) {
    if (Array.isArray(ref) && ref.length >= 2) return [ref[0], ref[1]];
    if (typeof ref === "string" && pts[ref]) return pts[ref];
    return null;
  }

  /* ── Main SVG Renderer (Persistent 1:1 Coordinate Plane) ──────────────── */
  function renderPlaneSvg(svg, spec, stepIdx, view) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var W = 540, H = 440;
    var PAD = 28;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", (spec.ariaLabel && spec.ariaLabel.en) || "Coordinate plane");

    var xMin = view.x[0], xMax = view.x[1];
    var yMin = view.y[0], yMax = view.y[1];
    var spanX = (xMax - xMin) || 1;
    var spanY = (yMax - yMin) || 1;

    /* True 1:1 scale so circles stay circular and perpendiculars look 90 deg */
    var sc = Math.min((W - 2 * PAD) / spanX, (H - 2 * PAD) / spanY);
    var midX = (xMin + xMax) / 2;
    var midY = (yMin + yMax) / 2;

    function toS(pt) {
      return {
        x: W / 2 + (pt[0] - midX) * sc,
        y: H / 2 - (pt[1] - midY) * sc
      };
    }

    var visXMin = midX - (W / 2 - 6) / sc;
    var visXMax = midX + (W / 2 - 6) / sc;
    var visYMin = midY - (H / 2 - 6) / sc;
    var visYMax = midY + (H / 2 - 6) / sc;

    var clipId = "c2d-clip-" + (spec.id || "plane") + "-" + stepIdx;
    var defs = svgEl("defs");
    var clip = svgEl("clipPath", { id: clipId });
    clip.appendChild(svgEl("rect", { x: "6", y: "6", width: String(W - 12), height: String(H - 12), rx: "8" }));
    defs.appendChild(clip);

    /* Arrowhead markers for axes and transformation vectors */
    function addMarker(id, color, size) {
      var m = svgEl("marker", {
        id: id, viewBox: "0 0 10 10", refX: "8.2", refY: "5",
        markerWidth: String(size), markerHeight: String(size), orient: "auto"
      });
      m.appendChild(svgEl("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: color }));
      defs.appendChild(m);
    }
    addMarker("c2d-arw-axis", "var(--muted)", 6);
    addMarker("c2d-arw-target", "var(--accent)", 7);
    addMarker("c2d-arw-known", "var(--primary)", 7);
    svg.appendChild(defs);

    /* 1. Subtle coordinate grid */
    var gGrid = svgEl("g", { class: "c2d-grid", "clip-path": "url(#" + clipId + ")" });
    var gx0 = Math.ceil(visXMin), gx1 = Math.floor(visXMax);
    var gy0 = Math.ceil(visYMin), gy1 = Math.floor(visYMax);
    var spanXv = visXMax - visXMin;
    var gridStep = spanXv > 60 ? 10 : (spanXv > 24 ? 5 : (spanXv > 12 ? 2 : 1));
    var gx, gy, pA, pB;
    for (gx = gx0; gx <= gx1; gx++) {
      if (gx === 0 || gx % gridStep !== 0) continue;
      pA = toS([gx, visYMin]);
      pB = toS([gx, visYMax]);
      gGrid.appendChild(svgEl("line", {
        x1: pA.x.toFixed(1), y1: pA.y.toFixed(1),
        x2: pB.x.toFixed(1), y2: pB.y.toFixed(1),
        stroke: "var(--line)", "stroke-width": "1", "stroke-opacity": "0.65"
      }));
    }
    for (gy = gy0; gy <= gy1; gy++) {
      if (gy === 0 || gy % gridStep !== 0) continue;
      pA = toS([visXMin, gy]);
      pB = toS([visXMax, gy]);
      gGrid.appendChild(svgEl("line", {
        x1: pA.x.toFixed(1), y1: pA.y.toFixed(1),
        x2: pB.x.toFixed(1), y2: pB.y.toFixed(1),
        stroke: "var(--line)", "stroke-width": "1", "stroke-opacity": "0.65"
      }));
    }
    svg.appendChild(gGrid);

    /* 2. Axes with ticks and labels */
    var gAxes = svgEl("g", { class: "c2d-axes" });
    var oS = toS([0, 0]);
    if (oS.y >= 10 && oS.y <= H - 10) {
      gAxes.appendChild(svgEl("line", {
        x1: "12", y1: oS.y.toFixed(1), x2: String(W - 14), y2: oS.y.toFixed(1),
        stroke: "var(--muted)", "stroke-width": "1.5", "marker-end": "url(#c2d-arw-axis)"
      }));
      gAxes.appendChild(svgEl("text", {
        x: String(W - 14), y: (oS.y - 8).toFixed(1),
        "text-anchor": "end", fill: "var(--muted)",
        "font-size": "13", "font-style": "italic", "font-weight": "700"
      }, "x"));
      for (gx = gx0; gx <= gx1; gx++) {
        if (gx === 0 || gx % gridStep !== 0) continue;
        pA = toS([gx, 0]);
        if (pA.x < 24 || pA.x > W - 26) continue;
        gAxes.appendChild(svgEl("line", {
          x1: pA.x.toFixed(1), y1: (oS.y - 3).toFixed(1),
          x2: pA.x.toFixed(1), y2: (oS.y + 3).toFixed(1),
          stroke: "var(--muted)", "stroke-width": "1.2"
        }));
        gAxes.appendChild(svgEl("text", {
          x: pA.x.toFixed(1), y: (oS.y + 15).toFixed(1),
          "text-anchor": "middle", fill: "var(--muted)", "font-size": "10.5"
        }, String(gx)));
      }
    }
    if (oS.x >= 10 && oS.x <= W - 10) {
      gAxes.appendChild(svgEl("line", {
        x1: oS.x.toFixed(1), y1: String(H - 12), x2: oS.x.toFixed(1), y2: "14",
        stroke: "var(--muted)", "stroke-width": "1.5", "marker-end": "url(#c2d-arw-axis)"
      }));
      gAxes.appendChild(svgEl("text", {
        x: (oS.x + 9).toFixed(1), y: "22",
        "text-anchor": "start", fill: "var(--muted)",
        "font-size": "13", "font-style": "italic", "font-weight": "700"
      }, "y"));
      for (gy = gy0; gy <= gy1; gy++) {
        if (gy === 0 || gy % gridStep !== 0) continue;
        pA = toS([0, gy]);
        if (pA.y < 24 || pA.y > H - 20) continue;
        gAxes.appendChild(svgEl("line", {
          x1: (oS.x - 3).toFixed(1), y1: pA.y.toFixed(1),
          x2: (oS.x + 3).toFixed(1), y2: pA.y.toFixed(1),
          stroke: "var(--muted)", "stroke-width": "1.2"
        }));
        gAxes.appendChild(svgEl("text", {
          x: (oS.x - 7).toFixed(1), y: (pA.y + 3.5).toFixed(1),
          "text-anchor": "end", fill: "var(--muted)", "font-size": "10.5"
        }, String(gy)));
      }
    }
    svg.appendChild(gAxes);

    var pts = spec.points || {};
    var step = (spec.steps || [])[stepIdx] || {};
    var gWorld = svgEl("g", { class: "c2d-world", "clip-path": "url(#" + clipId + ")" });
    svg.appendChild(gWorld);

    function drawPillLabel(parent, x, y, text, color, fontSize) {
      if (!text) return;
      var fs = fontSize || 12;
      var bw = Math.max(28, text.length * (fs * 0.62) + 12);
      var bh = fs + 7;
      parent.appendChild(svgEl("rect", {
        x: (x - bw / 2).toFixed(1), y: (y - bh / 2 - 1).toFixed(1),
        width: bw.toFixed(1), height: bh.toFixed(1), rx: "5",
        fill: "var(--card)", "fill-opacity": "0.93",
        stroke: color, "stroke-width": "1", "stroke-opacity": "0.35"
      }));
      parent.appendChild(svgEl("text", {
        x: x.toFixed(1), y: (y + fs * 0.34).toFixed(1),
        "text-anchor": "middle", fill: color,
        "font-size": String(fs), "font-weight": "800"
      }, text));
    }

    /* 3. Shaded polygons (e.g. △QRO, square ODIE) */
    (step.polygons || []).forEach(function (poly) {
      var coords = (poly.verts || []).map(function (v) { return resolvePt(pts, v); }).filter(Boolean);
      if (coords.length < 3) return;
      var col = kindColor(poly.kind || "known");
      var ptStr = coords.map(function (c) {
        var s = toS(c);
        return s.x.toFixed(1) + "," + s.y.toFixed(1);
      }).join(" ");
      gWorld.appendChild(svgEl("polygon", {
        points: ptStr,
        fill: col,
        "fill-opacity": String(poly.fillOpacity != null ? poly.fillOpacity : 0.12),
        stroke: poly.stroke ? col : "none",
        "stroke-width": poly.stroke ? "1.6" : "0",
        "stroke-opacity": "0.5"
      }));
    });

    /* 4. Analytic curves (e.g., parabolas y = a(x - h)^2 + v) */
    (step.curves || []).forEach(function (cv) {
      var col = kindColor(cv.kind || "context");
      var dPts = [];
      if (cv.fn === "parabola") {
        var x0 = cv.xMin != null ? cv.xMin : visXMin;
        var x1 = cv.xMax != null ? cv.xMax : visXMax;
        var stepsN = 64;
        for (var i = 0; i <= stepsN; i++) {
          var x = x0 + (x1 - x0) * (i / stepsN);
          var y = cv.a * (x - cv.h) * (x - cv.h) + cv.v;
          if (y < visYMin - 4 || y > visYMax + 4) continue;
          var s = toS([x, y]);
          dPts.push((dPts.length === 0 ? "M" : "L") + s.x.toFixed(1) + " " + s.y.toFixed(1));
        }
      }
      if (!dPts.length) return;
      var attrs = {
        d: dPts.join(" "), fill: "none", stroke: col,
        "stroke-width": cv.kind === "target" ? "3" : (cv.kind === "known" ? "2.2" : "1.5"),
        "stroke-opacity": cv.kind === "context" ? "0.45" : "0.95"
      };
      if (cv.dashed) attrs["stroke-dasharray"] = "6 4";
      gWorld.appendChild(svgEl("path", attrs));
      if (cv.label && cv.labelPos) {
        var lp = toS(cv.labelPos);
        drawPillLabel(gWorld, lp.x, lp.y, cv.label, col, 11.5);
      }
    });

    /* 5. Circles (circumcircle & inscribed circle C) */
    (step.circles || []).forEach(function (ci) {
      var cPt = resolvePt(pts, ci.center);
      if (!cPt) return;
      var cs = toS(cPt);
      var col = kindColor(ci.kind || "known");
      var attrs = {
        cx: cs.x.toFixed(1), cy: cs.y.toFixed(1), r: (ci.r * sc).toFixed(1),
        fill: ci.fillOpacity ? col : "none",
        "fill-opacity": String(ci.fillOpacity || 0),
        stroke: col,
        "stroke-width": ci.kind === "target" || ci.kind === "ok" ? "3" : (ci.kind === "known" ? "2.1" : "1.4"),
        "stroke-opacity": ci.kind === "context" ? "0.4" : "0.95"
      };
      if (ci.dashed) attrs["stroke-dasharray"] = "6 4";
      gWorld.appendChild(svgEl("circle", attrs));
      if (ci.label && ci.labelPos) {
        var lp = toS(ci.labelPos);
        drawPillLabel(gWorld, lp.x, lp.y, ci.label, col, 11.5);
      }
    });

    /* 6. Extended straight lines */
    (step.lines || []).forEach(function (ln) {
      var a = resolvePt(pts, ln.a), b = resolvePt(pts, ln.b);
      if (!a || !b) return;
      var dx = b[0] - a[0], dy = b[1] - a[1];
      var t0 = ln.tMin != null ? ln.tMin : -3;
      var t1 = ln.tMax != null ? ln.tMax : 3;
      var p1 = toS([a[0] + dx * t0, a[1] + dy * t0]);
      var p2 = toS([a[0] + dx * t1, a[1] + dy * t1]);
      var col = kindColor(ln.kind || "known");
      var attrs = {
        x1: p1.x.toFixed(1), y1: p1.y.toFixed(1),
        x2: p2.x.toFixed(1), y2: p2.y.toFixed(1),
        stroke: col,
        "stroke-width": ln.kind === "target" ? "2.8" : "1.8",
        "stroke-opacity": ln.kind === "context" ? "0.45" : "0.9"
      };
      if (ln.dashed) attrs["stroke-dasharray"] = "6 4";
      gWorld.appendChild(svgEl("line", attrs));
      if (ln.label && ln.labelPos) {
        var lp = toS(ln.labelPos);
        drawPillLabel(gWorld, lp.x, lp.y, ln.label, col, 12);
      }
    });

    /* 7. Right-angle markers */
    (step.rightAngles || []).forEach(function (ra) {
      var V = resolvePt(pts, ra.v), A = resolvePt(pts, ra.a), B = resolvePt(pts, ra.b);
      if (!V || !A || !B) return;
      var v1x = A[0] - V[0], v1y = A[1] - V[1];
      var v2x = B[0] - V[0], v2y = B[1] - V[1];
      var d1 = Math.hypot(v1x, v1y) || 1, d2 = Math.hypot(v2x, v2y) || 1;
      var sz = ra.size || 0.36;
      var u1x = (v1x / d1) * sz, u1y = (v1y / d1) * sz;
      var u2x = (v2x / d2) * sz, u2y = (v2y / d2) * sz;
      var p1 = toS([V[0] + u1x, V[1] + u1y]);
      var p2 = toS([V[0] + u1x + u2x, V[1] + u1y + u2y]);
      var p3 = toS([V[0] + u2x, V[1] + u2y]);
      var col = kindColor(ra.kind || "target");
      gWorld.appendChild(svgEl("polyline", {
        points: [p1, p2, p3].map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" "),
        fill: "none", stroke: col, "stroke-width": "2.2"
      }));
    });

    /* 8. Line segments (context -> known -> target/ok) */
    var segOrder = { context: 0, known: 1, ok: 2, target: 3 };
    var segs = (step.segments || []).slice().sort(function (x, y) {
      return (segOrder[x.kind || "context"] || 0) - (segOrder[y.kind || "context"] || 0);
    });
    segs.forEach(function (sg) {
      var a = resolvePt(pts, sg.a), b = resolvePt(pts, sg.b);
      if (!a || !b) return;
      var p1 = toS(a), p2 = toS(b);
      var col = kindColor(sg.kind || "context");
      var w = sg.kind === "target" ? 3.8 : (sg.kind === "ok" ? 3.4 : (sg.kind === "known" ? 2.6 : 1.6));
      var attrs = {
        x1: p1.x.toFixed(1), y1: p1.y.toFixed(1),
        x2: p2.x.toFixed(1), y2: p2.y.toFixed(1),
        stroke: col, "stroke-width": String(w), "stroke-linecap": "round",
        "stroke-opacity": sg.kind === "context" ? "0.48" : "0.96"
      };
      if (sg.dashed) attrs["stroke-dasharray"] = "5 4";
      gWorld.appendChild(svgEl("line", attrs));

      /* Optional equal-length tick marks */
      if (sg.ticks) {
        var mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
        var sdx = p2.x - p1.x, sdy = p2.y - p1.y;
        var slen = Math.hypot(sdx, sdy) || 1;
        var ux = sdx / slen, uy = sdy / slen;
        var nx = -uy * 5.5, ny = ux * 5.5;
        var cnt = Math.max(1, Math.min(2, sg.ticks));
        for (var ti = 0; ti < cnt; ti++) {
          var sh = (ti - (cnt - 1) / 2) * 5;
          gWorld.appendChild(svgEl("line", {
            x1: (mx + ux * sh - nx).toFixed(1), y1: (my + uy * sh - ny).toFixed(1),
            x2: (mx + ux * sh + nx).toFixed(1), y2: (my + uy * sh + ny).toFixed(1),
            stroke: col, "stroke-width": "2.2"
          }));
        }
      }

      if (sg.label) {
        var lmx = (p1.x + p2.x) / 2 + (sg.dx || 0);
        var lmy = (p1.y + p2.y) / 2 + (sg.dy || 0);
        drawPillLabel(gWorld, lmx, lmy, sg.label, col, 11.5);
      }
    });

    /* 9. Transformation / guide arrows */
    (step.arrows || []).forEach(function (ar) {
      var a = resolvePt(pts, ar.from), b = resolvePt(pts, ar.to);
      if (!a || !b) return;
      var p1 = toS(a), p2 = toS(b);
      var col = kindColor(ar.kind || "target");
      var markerId = ar.kind === "known" ? "url(#c2d-arw-known)" : "url(#c2d-arw-target)";
      var attrs = {
        x1: p1.x.toFixed(1), y1: p1.y.toFixed(1),
        x2: p2.x.toFixed(1), y2: p2.y.toFixed(1),
        stroke: col, "stroke-width": "2.4", "marker-end": markerId
      };
      if (ar.dashed) attrs["stroke-dasharray"] = "5 4";
      gWorld.appendChild(svgEl("line", attrs));
      if (ar.label) {
        var mx = (p1.x + p2.x) / 2 + (ar.dx || 0);
        var my = (p1.y + p2.y) / 2 + (ar.dy || 0);
        drawPillLabel(gWorld, mx, my, ar.label, col, 11.5);
      }
    });

    /* 10. Vertices & crisp coordinate labels (rendered unclipped for readability) */
    var gPts = svgEl("g", { class: "c2d-points" });
    var defLabels = spec.labels || {};
    var defOffsets = spec.labelOffsets || {};
    var stepLabels = step.pointLabels || {};
    var stepOffsets = step.labelOffsets || {};
    var activeSet = {};
    (step.activePts || []).forEach(function (k) { activeSet[k] = true; });
    var knownSet = {};
    (step.knownPts || []).forEach(function (k) { knownSet[k] = true; });

    (step.visiblePts || Object.keys(pts)).forEach(function (k) {
      var pt = pts[k];
      if (!pt) return;
      var s = toS(pt);
      if (s.x < 4 || s.x > W - 4 || s.y < 4 || s.y > H - 4) return;
      var isAct = !!activeSet[k];
      var isKn = !!knownSet[k];
      var col = isAct ? "var(--accent)" : (isKn ? "var(--primary)" : "var(--text)");

      if (isAct) {
        gPts.appendChild(svgEl("circle", {
          cx: s.x.toFixed(1), cy: s.y.toFixed(1), r: "9.5",
          fill: "var(--accent)", "fill-opacity": "0.18", stroke: "none"
        }));
      }
      gPts.appendChild(svgEl("circle", {
        cx: s.x.toFixed(1), cy: s.y.toFixed(1), r: isAct ? "5.2" : "4.2",
        fill: isAct ? "var(--accent)" : (isKn ? "var(--primary)" : "var(--card)"),
        stroke: isAct ? "var(--card)" : col,
        "stroke-width": isAct ? "1.8" : "2.1"
      }));

      var txt = stepLabels[k] !== undefined ? stepLabels[k] : (defLabels[k] !== undefined ? defLabels[k] : k);
      if (!txt) return;
      var off = stepOffsets[k] || defOffsets[k] || [10, -10];
      var lx = s.x + off[0];
      var ly = s.y + off[1];
      var anchor = off[0] < -4 ? "end" : (off[0] > 4 ? "start" : "middle");
      /* Subtle white halo so point labels never collide visually with grid/lines */
      gPts.appendChild(svgEl("text", {
        x: lx.toFixed(1), y: ly.toFixed(1), "text-anchor": anchor,
        fill: "var(--card)", stroke: "var(--card)", "stroke-width": "4",
        "stroke-linejoin": "round", "font-size": isAct ? "13" : "12",
        "font-weight": isAct ? "800" : "700"
      }, txt));
      gPts.appendChild(svgEl("text", {
        x: lx.toFixed(1), y: ly.toFixed(1), "text-anchor": anchor,
        fill: col, "font-size": isAct ? "13" : "12",
        "font-weight": isAct ? "800" : "700"
      }, txt));
    });
    svg.appendChild(gPts);
  }

  /* ── Public Mount: Persistent Coordinate Plane (Left) + Steps (Right) ── */
  function mount(host, spec) {
    if (!host || !spec || !Array.isArray(spec.steps) || !spec.steps.length) return;
    host.innerHTML = "";

    var stepIdx = 0;
    var total = spec.steps.length - 1;
    var baseView = {
      x: (spec.bounds && spec.bounds.x) ? spec.bounds.x.slice() : [-2, 8],
      y: (spec.bounds && spec.bounds.y) ? spec.bounds.y.slice() : [-5, 6]
    };
    var curView = { x: baseView.x.slice(), y: baseView.y.slice() };
    var activePreset = "full";

    var root = dom("div", "c2d-split");

    /* Left Panel: Persistent Coordinate Plane */
    var pPlane = dom("div", "c2d-panel c2d-panel-plane");
    var hdPlane = dom("div", "c2d-panel-head");
    hdPlane.appendChild(biSpan("直角坐標平面（長期顯示・同步亮起計算部份）", "Coordinate Plane (persistent · live highlights)"));
    var svg = svgEl("svg", { class: "c2d-svg" });

    var legend = dom("div", "c2d-legend");
    var lgTarget = dom("span", "c2d-lg-item c2d-lg-target");
    lgTarget.appendChild(dom("span", "c2d-lg-swatch"));
    lgTarget.appendChild(biSpan("計算中 / 新增", "Calculating / new"));
    var lgKnown = dom("span", "c2d-lg-item c2d-lg-known");
    lgKnown.appendChild(dom("span", "c2d-lg-swatch"));
    lgKnown.appendChild(biSpan("已知 / 已求", "Known / found"));
    legend.appendChild(lgTarget);
    legend.appendChild(lgKnown);

    var viewBar = dom("div", "c2d-viewbar");
    var presetBtns = [];
    var presets = [{ id: "full", zh: "全圖", en: "Full view", x: baseView.x, y: baseView.y }]
      .concat(spec.presets || []);
    presets.forEach(function (pr) {
      var b = dom("button", "btn btn-sm btn-ghost c2d-vbtn");
      b.type = "button";
      b.setAttribute("data-c2d-view", pr.id);
      b.appendChild(biSpan(pr.zh, pr.en));
      b.onclick = function () {
        activePreset = pr.id;
        curView = { x: pr.x.slice(), y: pr.y.slice() };
        paintView();
      };
      viewBar.appendChild(b);
      presetBtns.push({ id: pr.id, btn: b });
    });

    pPlane.appendChild(hdPlane);
    pPlane.appendChild(svg);
    pPlane.appendChild(legend);
    if (presets.length > 1) pPlane.appendChild(viewBar);

    /* Right Panel: Step Selector + Explanation + Formula + Controls */
    var pRead = dom("div", "c2d-panel c2d-panel-read");
    var metaRow = dom("div", "c2d-meta");
    var partBadge = dom("span", "c2d-badge");
    var counter = dom("span", "c2d-counter");
    var prog = dom("div", "c2d-prog");
    var progFill = dom("div", "c2d-prog-fill");
    prog.appendChild(progFill);
    metaRow.appendChild(partBadge);
    metaRow.appendChild(counter);
    metaRow.appendChild(prog);

    var strip = dom("div", "c2d-strip");
    var pills = spec.steps.map(function (st, idx) {
      var pill = dom("button", "c2d-pill");
      pill.type = "button";
      pill.setAttribute("data-c2d-step", String(idx));
      if (st.pill && typeof st.pill === "object") pill.appendChild(biSpan(st.pill.zh, st.pill.en));
      else pill.textContent = st.pill || String(idx);
      pill.onclick = function () { stepIdx = idx; paint(); };
      strip.appendChild(pill);
      return pill;
    });

    var titleEl = dom("div", "c2d-title");
    var capEl = dom("div", "c2d-cap");
    var mathEl = dom("div", "c2d-math");

    var ctrl = dom("div", "c2d-ctrl");
    var backBtn = dom("button", "btn btn-sm btn-ghost");
    backBtn.type = "button";
    backBtn.setAttribute("data-c2d-back", "1");
    setBtnArrow(backBtn, "上一步", "Back", "←", "start");
    backBtn.onclick = function () { if (stepIdx > 0) { stepIdx--; paint(); } };

    var restartBtn = dom("button", "btn btn-sm btn-ghost");
    restartBtn.type = "button";
    restartBtn.setAttribute("data-c2d-restart", "1");
    setBtnArrow(restartBtn, "重設", "Restart", "↻", "start");
    restartBtn.onclick = function () { stepIdx = 0; paint(); };

    var nextBtn = dom("button", "btn btn-sm btn-primary c2d-next");
    nextBtn.type = "button";
    nextBtn.setAttribute("data-c2d-next", "1");
    nextBtn.onclick = function () { if (stepIdx < total) { stepIdx++; paint(); } };

    ctrl.appendChild(backBtn);
    ctrl.appendChild(restartBtn);
    ctrl.appendChild(nextBtn);

    pRead.appendChild(metaRow);
    pRead.appendChild(strip);
    pRead.appendChild(titleEl);
    pRead.appendChild(capEl);
    pRead.appendChild(mathEl);
    pRead.appendChild(ctrl);

    root.appendChild(pPlane);
    root.appendChild(pRead);
    host.appendChild(root);

    function paintView() {
      presetBtns.forEach(function (it) {
        it.btn.classList.toggle("on", it.id === activePreset);
      });
      renderPlaneSvg(svg, spec, stepIdx, curView);
    }

    function paint() {
      var st = spec.steps[stepIdx];
      paintView();

      partBadge.innerHTML = "";
      if (st.partBadge) partBadge.appendChild(biSpan(st.partBadge.zh, st.partBadge.en));
      counter.textContent = "Step " + stepIdx + " / " + total;
      progFill.style.width = (total ? Math.round((stepIdx / total) * 100) : 100) + "%";
      pills.forEach(function (b, i) { b.classList.toggle("on", i === stepIdx); });

      titleEl.innerHTML = "";
      if (st.title) titleEl.appendChild(biDiv(st.title.zh, st.title.en));
      capEl.innerHTML = "";
      capEl.appendChild(biDiv(st.zh, st.en));
      renderTex(mathEl, st.math);

      var done = stepIdx >= total;
      setBtnArrow(nextBtn, done ? "已完成" : "下一步", done ? "Done" : "Next step", done ? "" : "→", "end");
      nextBtn.disabled = done;
      backBtn.disabled = stepIdx === 0;
      restartBtn.disabled = stepIdx === 0;
    }

    paint();
  }

  global.DMF_COORD2D = { mount: mount };
})(window);
