/* ==========================================================================
   DSE Mock Fighter · 3D Trigonometry Plane-Spotlight Engine
   Pure SVG, zero external dependencies, 100% data-driven via q.trig3dAnim.
   Each step spotlights the active 2D plane(s) inside the rotatable 3D figure
   on the left while extracting the true-proportion 2D plane(s) on the right.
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

  function autoInline(node) {
    if (!node) return node;
    node.setAttribute("data-tex-inline", "1");
    if (global.renderMathInElement) {
      try {
        global.renderMathInElement(node, {
          delimiters: [{ left: "$", right: "$", display: false }],
          ignoredClasses: ["cur"],
          throwOnError: false,
          strict: false
        });
      } catch (e) { /* fall back to text */ }
    }
    return node;
  }

  function biSpan(zh, en) {
    var box = dom("span", "bi");
    box.appendChild(dom("span", "l-zh", zh || ""));
    box.appendChild(dom("span", "l-en", en || ""));
    return autoInline(box);
  }

  function biDiv(zh, en, cls) {
    var box = dom("div", "bi" + (cls ? " " + cls : ""));
    box.appendChild(dom("div", "l-zh", zh || ""));
    box.appendChild(dom("div", "l-en", en || ""));
    return autoInline(box);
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

  /* ── 3D Vector & Orthographic Projection Helpers ──────────────────────── */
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
    return {
      u: [-Math.sin(az), Math.cos(az), 0],
      v: [-Math.sin(el) * Math.cos(az), -Math.sin(el) * Math.sin(az), Math.cos(el)],
      fwd: [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)]
    };
  }

  /* ── Left Panel: Rotatable 3D Plane-Spotlight SVG ─────────────────────── */
  function render3DSvg(svg, spec, stepIdx, camState) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var W = 580, H = 335;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    var steps = spec.steps || [];
    var step = steps[stepIdx] || {};
    var def = spec.defaultView || { az: -58, el: 22, zoom: 1.05 };
    var cam = makeCamera(camState.az, camState.el);
    var refCam = makeCamera(def.az, def.el);
    var zoom = camState.zoom || def.zoom || 1.05;

    var ptsKeys = Object.keys(spec.points || {});
    var boundsPts = ptsKeys.map(function (k) { return spec.points[k]; })
      .concat(spec.ground || []);
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    boundsPts.forEach(function (p3) {
      var x = dot(p3, refCam.u), y = -dot(p3, refCam.v);
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    });
    var spanX = (maxX - minX) || 1;
    var spanY = (maxY - minY) || 1;
    var sc = Math.min((W - 52) / spanX, (H - 68) / spanY) * zoom;
    var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;

    function to2D(pt3) {
      var rx = dot(pt3, cam.u);
      var ry = -dot(pt3, cam.v);
      return {
        x: W / 2 + (rx - cx) * sc,
        y: H / 2 + (ry - cy) * sc
      };
    }

    var P2 = {};
    ptsKeys.forEach(function (k) { P2[k] = to2D(spec.points[k]); });

    /* 1. Optional horizontal ground plane */
    if (Array.isArray(spec.ground) && spec.ground.length >= 3) {
      var gPts = spec.ground.map(to2D).map(function (p) {
        return p.x.toFixed(1) + "," + p.y.toFixed(1);
      }).join(" ");
      svg.appendChild(svgEl("polygon", {
        points: gPts,
        fill: "var(--band)",
        "fill-opacity": "0.82",
        stroke: "var(--line)",
        "stroke-width": "1.4",
        "stroke-dasharray": "6 4"
      }));
      if (spec.groundLabelPos) {
        var gl = to2D(spec.groundLabelPos);
        svg.appendChild(svgEl("text", {
          x: gl.x.toFixed(1), y: gl.y.toFixed(1),
          "text-anchor": "end", fill: "var(--muted)",
          "font-size": "12", "font-style": "italic"
        }, spec.groundLabel || "ground"));
      }
    }

    /* 2. Base solid wireframe edges (dimmed when step spotlights another plane) */
    var dimBase = !!step.dimBase;
    if (dimBase && Array.isArray(spec.basePoly) && spec.basePoly.length >= 3) {
      var bp = spec.basePoly.map(function (k) {
        return P2[k].x.toFixed(1) + "," + P2[k].y.toFixed(1);
      }).join(" ");
      svg.appendChild(svgEl("polygon", {
        points: bp, fill: "var(--card)", "fill-opacity": "0.35", stroke: "none"
      }));
    }

    (spec.baseEdges || []).forEach(function (e) {
      var a = P2[e.a], b = P2[e.b];
      if (!a || !b) return;
      svg.appendChild(svgEl("line", {
        x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1),
        stroke: dimBase ? "var(--line)" : "var(--text)",
        "stroke-width": dimBase ? "1.6" : "2.1",
        "stroke-opacity": dimBase ? "0.95" : "0.48"
      }));
    });

    /* 3. Active spotlighted plane(s) */
    (step.activeTris || []).forEach(function (tri, idx) {
      var ptsStr = tri.map(function (k) {
        return P2[k].x.toFixed(1) + "," + P2[k].y.toFixed(1);
      }).join(" ");
      svg.appendChild(svgEl("polygon", {
        points: ptsStr,
        fill: idx === 0 ? "var(--primary)" : "var(--accent)",
        "fill-opacity": stepIdx === 0 ? "0.09" : (idx === 0 ? "0.18" : "0.13"),
        stroke: stepIdx === 0 ? "none" : (idx === 0 ? "var(--primary)" : "var(--accent)"),
        "stroke-width": stepIdx === 0 ? "0" : "1.5",
        "stroke-opacity": "0.45"
      }));
    });

    /* 4. Dashed auxiliary edges */
    (step.dashedEdges || []).forEach(function (e) {
      var a = P2[e.a], b = P2[e.b];
      if (!a || !b) return;
      svg.appendChild(svgEl("line", {
        x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1),
        stroke: "var(--muted)", "stroke-width": "1.8", "stroke-dasharray": "5 4"
      }));
    });

    /* 5. Projected 3D right-angle squares */
    (step.rightAngles || []).forEach(function (ra) {
      var V = spec.points[ra.v], A = spec.points[ra.a], B = spec.points[ra.b];
      if (!V || !A || !B) return;
      var u1 = norm(sub(A, V)), u2 = norm(sub(B, V));
      var sz = ra.size || 6.5;
      var p1 = to2D(add(V, scale(u1, sz)));
      var p2 = to2D(add(V, add(scale(u1, sz), scale(u2, sz))));
      var p3 = to2D(add(V, scale(u2, sz)));
      svg.appendChild(svgEl("polyline", {
        points: [p1, p2, p3].map(function (p) {
          return p.x.toFixed(1) + "," + p.y.toFixed(1);
        }).join(" "),
        fill: "none", stroke: "var(--primary)", "stroke-width": "2"
      }));
    });

    /* 6. Projected 3D angle arcs (sampled inside true 3D plane) */
    (step.arcs || []).forEach(function (arc) {
      var V = spec.points[arc.v], A = spec.points[arc.a], B = spec.points[arc.b];
      if (!V || !A || !B) return;
      var u1 = norm(sub(A, V));
      var d2 = sub(B, V);
      var perp = norm(sub(d2, scale(u1, dot(d2, u1))));
      var cosAng = Math.max(-1, Math.min(1, dot(u1, norm(d2))));
      var ang = Math.acos(cosAng);
      var rad = arc.r || 14;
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
          "text-anchor": "middle", fill: col, "font-size": "13.5", "font-weight": "800"
        }, arc.text));
      }
    });

    /* 7. Highlighted known & target edges */
    function drawEdge(e, col, width) {
      var a = P2[e.a], b = P2[e.b];
      if (!a || !b) return;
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
        var bw = Math.max(40, e.label.length * 8.5 + 10);
        svg.appendChild(svgEl("rect", {
          x: (lx - bw / 2).toFixed(1), y: (ly - 10).toFixed(1),
          width: bw.toFixed(1), height: "18", rx: "5",
          fill: "var(--card)", "fill-opacity": "0.92"
        }));
        svg.appendChild(svgEl("text", {
          x: lx.toFixed(1), y: (ly + 3.5).toFixed(1),
          "text-anchor": "middle", fill: col, "font-size": "13", "font-weight": "800"
        }, e.label));
      }
    }
    (step.knownEdges || []).forEach(function (e) { drawEdge(e, "var(--primary)", 3.2); });
    (step.targetEdges || []).forEach(function (e) { drawEdge(e, "var(--accent)", 3.8); });

    /* Midpoint ticks */
    (step.ticks || []).forEach(function (tk) {
      var a = P2[tk.a], b = P2[tk.b];
      if (!a || !b) return;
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
    var offsets = spec.labelOffsets || {};
    var labels = spec.labels || {};
    var vis = step.visiblePts || ptsKeys;
    vis.forEach(function (k) {
      var p = P2[k];
      if (!p) return;
      svg.appendChild(svgEl("circle", {
        cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: "4.6",
        fill: "var(--card)", stroke: "var(--text)", "stroke-width": "2.2"
      }));
      var off = offsets[k] || [0, -12];
      svg.appendChild(svgEl("text", {
        x: (p.x + off[0]).toFixed(1), y: (p.y + off[1]).toFixed(1),
        "text-anchor": "middle", fill: "var(--text)", "font-size": "14.5", "font-weight": "800"
      }, labels[k] || k));
    });
  }

  /* ── Right Panel: True-Proportion 2D Extracted Plane Renderer ─────────── */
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
    var verts = cfg.verts || [];
    if (verts.length < 3) return;
    var map = projectTri2D(spec, verts);
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    verts.forEach(function (k) {
      var p = map[k];
      if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
    });
    var padX = 44, padTop = cfg.title ? 34 : 24, padBot = 30;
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
        x: (box.x + box.w / 2).toFixed(1), y: (box.y + 18).toFixed(1),
        "text-anchor": "middle", fill: "var(--primary-ink)", "font-size": "12.5", "font-weight": "800"
      }, cfg.title));
    }

    var triStr = verts.map(function (k) { return P[k].x.toFixed(1) + "," + P[k].y.toFixed(1); }).join(" ");
    svg.appendChild(svgEl("polygon", {
      points: triStr, fill: "var(--primary-soft)", stroke: "var(--line)", "stroke-width": "1.6"
    }));

    (cfg.extraLines || []).forEach(function (e) {
      var a = P[e.a], b = P[e.b];
      if (!a || !b) return;
      var col = e.kind === "known" ? "var(--primary)" : "var(--accent)";
      svg.appendChild(svgEl("line", {
        x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1),
        stroke: col, "stroke-width": "2.8", "stroke-dasharray": e.dash || ""
      }));
      if (e.label) {
        svg.appendChild(svgEl("text", {
          x: ((a.x + b.x) / 2 + (e.dx || 14)).toFixed(1),
          y: ((a.y + b.y) / 2 + (e.dy || 0)).toFixed(1),
          "text-anchor": "middle", fill: col, "font-size": "12", "font-weight": "800"
        }, e.label));
      }
    });

    (cfg.rightAngles || []).forEach(function (ra) {
      var v = P[ra.v], a = P[ra.a], b = P[ra.b];
      if (!v || !a || !b) return;
      var d1 = Math.hypot(a.x - v.x, a.y - v.y) || 1, d2 = Math.hypot(b.x - v.x, b.y - v.y) || 1;
      var u1 = [(a.x - v.x) / d1, (a.y - v.y) / d1], u2 = [(b.x - v.x) / d2, (b.y - v.y) / d2];
      var s = 9.5;
      var p1 = [v.x + u1[0] * s, v.y + u1[1] * s];
      var p2 = [p1[0] + u2[0] * s, p1[1] + u2[1] * s];
      var p3 = [v.x + u2[0] * s, v.y + u2[1] * s];
      svg.appendChild(svgEl("polyline", {
        points: [p1, p2, p3].map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" "),
        fill: "none", stroke: "var(--primary)", "stroke-width": "1.8"
      }));
    });

    (cfg.arcs || []).forEach(function (arc) {
      var v = P[arc.v], a = P[arc.a], b = P[arc.b];
      if (!v || !a || !b) return;
      var th1 = Math.atan2(a.y - v.y, a.x - v.x);
      var th2 = Math.atan2(b.y - v.y, b.x - v.x);
      var diff = th2 - th1;
      while (diff > Math.PI) diff -= 2 * Math.PI;
      while (diff < -Math.PI) diff += 2 * Math.PI;
      var r = 22;
      var pts = [];
      for (var i = 0; i <= 16; i++) {
        var t = th1 + diff * (i / 16);
        pts.push((i === 0 ? "M" : "L") + (v.x + r * Math.cos(t)).toFixed(1) + " " + (v.y + r * Math.sin(t)).toFixed(1));
      }
      var col = arc.kind === "target" ? "var(--accent)" : "var(--primary)";
      svg.appendChild(svgEl("path", { d: pts.join(" "), fill: "none", stroke: col, "stroke-width": "2.6" }));
      if (arc.text) {
        var mt = th1 + diff * 0.5;
        svg.appendChild(svgEl("text", {
          x: (v.x + (r + 18) * Math.cos(mt)).toFixed(1),
          y: (v.y + (r + 18) * Math.sin(mt) + 4).toFixed(1),
          "text-anchor": "middle", fill: col, "font-size": "12.5", "font-weight": "800"
        }, arc.text));
      }
    });

    var centX = (P[verts[0]].x + P[verts[1]].x + P[verts[2]].x) / 3;
    var centY = (P[verts[0]].y + P[verts[1]].y + P[verts[2]].y) / 3;
    function draw2DEdge(e, col, w) {
      var a = P[e.a], b = P[e.b];
      if (!a || !b) return;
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
        svg.appendChild(svgEl("text", {
          x: (mx + nx * 16).toFixed(1), y: (my + ny * 16 + 4).toFixed(1),
          "text-anchor": "middle", fill: col, "font-size": "12.5", "font-weight": "800"
        }, e.label));
      }
    }
    (cfg.knownEdges || []).forEach(function (e) { draw2DEdge(e, "var(--primary)", 3.0); });
    (cfg.targetEdges || []).forEach(function (e) { draw2DEdge(e, "var(--accent)", 3.6); });

    var labels = spec.labels || {};
    (cfg.showVerts || verts).forEach(function (k) {
      var p = P[k];
      if (!p) return;
      var vx = p.x - centX, vy = p.y - centY, vd = Math.hypot(vx, vy) || 1;
      svg.appendChild(svgEl("circle", {
        cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: "4",
        fill: "var(--card)", stroke: "var(--text)", "stroke-width": "2"
      }));
      svg.appendChild(svgEl("text", {
        x: (p.x + (vx / vd) * 16).toFixed(1), y: (p.y + (vy / vd) * 16 + 4).toFixed(1),
        "text-anchor": "middle", fill: "var(--text)", "font-size": "13.5", "font-weight": "800"
      }, labels[k] || k));
    });
  }

  function render2DSvg(svg, spec, p2d) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var W = 420, H = 245;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    if (p2d.mode === "pair" && Array.isArray(p2d.tris) && p2d.tris.length >= 2) {
      draw2DTriangleInto(svg, spec, p2d.tris[0], { x: 4, y: 6, w: 204, h: H - 12 });
      draw2DTriangleInto(svg, spec, p2d.tris[1], { x: 212, y: 6, w: 204, h: H - 12 });
      return;
    }
    draw2DTriangleInto(svg, spec, p2d, { x: 10, y: 8, w: W - 20, h: H - 16 });
  }

  function makeRoadmap(spec, onJump) {
    var wrap = dom("div", "t3d-roadmap");
    (spec.roadmap || []).forEach(function (item) {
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

  /* ── Pointer Orbit + Toolbar ──────────────────────────────────────────── */
  function attachOrbit(svg, camState, onRedraw) {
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
    var def = spec.defaultView || { az: -58, el: 22, zoom: 1.05 };
    var bar = dom("div", "t3d-orbit");

    var left = dom("button", "btn btn-sm btn-ghost");
    left.type = "button";
    left.setAttribute("data-t3d-rot", "left");
    setBtnArrow(left, "轉左", "Left", "⟲", "start");
    left.onclick = function () { camState.az -= 18; onRedraw(); };

    var right = dom("button", "btn btn-sm btn-ghost");
    right.type = "button";
    right.setAttribute("data-t3d-rot", "right");
    setBtnArrow(right, "轉右", "Right", "⟳", "end");
    right.onclick = function () { camState.az += 18; onRedraw(); };

    var zin = dom("button", "btn btn-sm btn-ghost", "＋");
    zin.type = "button";
    zin.setAttribute("data-t3d-zoom", "in");
    zin.setAttribute("aria-label", "放大 / Zoom in");
    zin.onclick = function () {
      camState.zoom = Math.min(1.4, (camState.zoom || def.zoom || 1.05) + 0.12);
      onRedraw();
    };

    var zout = dom("button", "btn btn-sm btn-ghost", "－");
    zout.type = "button";
    zout.setAttribute("data-t3d-zoom", "out");
    zout.setAttribute("aria-label", "縮小 / Zoom out");
    zout.onclick = function () {
      camState.zoom = Math.max(0.8, (camState.zoom || def.zoom || 1.05) - 0.12);
      onRedraw();
    };

    var reset = dom("button", "btn btn-sm btn-ghost");
    reset.type = "button";
    reset.setAttribute("data-t3d-reset-view", "1");
    reset.appendChild(biSpan("重設視角", "Reset view"));
    reset.onclick = function () {
      camState.az = def.az;
      camState.el = def.el;
      camState.zoom = def.zoom || 1.05;
      onRedraw();
    };

    bar.appendChild(left);
    bar.appendChild(right);
    bar.appendChild(zin);
    bar.appendChild(zout);
    bar.appendChild(reset);
    return bar;
  }

  /* ── Public Mount: Side-by-Side 3D + 2D + Bottom Reading Panel ────────── */
  function mount(host, spec) {
    if (!host || !spec || !Array.isArray(spec.steps) || !spec.steps.length) return;
    host.innerHTML = "";

    var def = spec.defaultView || { az: -58, el: 22, zoom: 1.05 };
    var stepIdx = 0;
    var cam = { az: def.az, el: def.el, zoom: def.zoom || 1.05 };
    var total = spec.steps.length - 1;

    var root = dom("div", "t3d-split");
    root.setAttribute("tabindex", "0");

    /* Top Dual Visual Stage: Left = 3D Spotlight, Right = Extracted 2D Plane */
    var visuals = dom("div", "t3d-visuals");

    var p3d = dom("div", "t3d-panel t3d-panel-3d");
    var hd3 = dom("div", "t3d-panel-head");
    hd3.appendChild(biSpan("3D 立體亮面（可拖動旋轉）", "3D Spotlight (drag to orbit)"));
    hd3.appendChild(makeOrbitBar(spec, cam, function () { render3DSvg(svg3, spec, stepIdx, cam); }));
    var svg3 = svgEl("svg", { class: "t3d-svg t3d-svg-3d" });
    p3d.appendChild(hd3);
    p3d.appendChild(svg3);

    var p2d = dom("div", "t3d-panel t3d-panel-2d");
    var hd2 = dom("div", "t3d-panel-head");
    var badge2 = dom("span", "t3d-badge");
    hd2.appendChild(badge2);
    var slot2D = dom("div", "t3d-2d-slot");
    p2d.appendChild(hd2);
    p2d.appendChild(slot2D);

    visuals.appendChild(p3d);
    visuals.appendChild(p2d);
    root.appendChild(visuals);

    /* Docked Action Toolbar + Reading Panel right beneath the two figures */
    var read = dom("div", "t3d-panel-read");
    var dock = dom("div", "t3d-dock");
    var metaRow = dom("div", "t3d-meta");
    var planeBadge = dom("span", "t3d-badge");
    var counter = dom("span", "t3d-counter");
    var strip = dom("div", "t3d-strip");
    var pills = spec.steps.map(function (st, idx) {
      var pill = dom("button", "t3d-pill", String(idx));
      pill.type = "button";
      pill.setAttribute("data-t3d-step", String(idx));
      pill.onclick = function () { stepIdx = idx; paint(); };
      strip.appendChild(pill);
      return pill;
    });
    metaRow.appendChild(planeBadge);
    metaRow.appendChild(counter);
    metaRow.appendChild(strip);

    var ctrl = dom("div", "t3d-ctrl");
    var backBtn = dom("button", "btn btn-sm btn-ghost");
    backBtn.type = "button";
    backBtn.setAttribute("data-t3d-back", "1");
    setBtnArrow(backBtn, "上一步", "Back", "←", "start");
    backBtn.onclick = function () { if (stepIdx > 0) { stepIdx--; paint(); } };

    var restartBtn = dom("button", "btn btn-sm btn-ghost");
    restartBtn.type = "button";
    restartBtn.setAttribute("data-t3d-restart", "1");
    setBtnArrow(restartBtn, "重設", "Restart", "↻", "start");
    restartBtn.onclick = function () { stepIdx = 0; paint(); };

    var nextBtn = dom("button", "btn btn-sm btn-primary t3d-next");
    nextBtn.type = "button";
    nextBtn.setAttribute("data-t3d-next", "1");
    nextBtn.onclick = function () { if (stepIdx < total) { stepIdx++; paint(); } };

    ctrl.appendChild(backBtn);
    ctrl.appendChild(restartBtn);
    ctrl.appendChild(nextBtn);

    var prog = dom("div", "t3d-prog");
    var progFill = dom("div", "t3d-prog-fill");
    prog.appendChild(progFill);

    var dockRow = dom("div", "t3d-dock-row");
    dockRow.appendChild(metaRow);
    dockRow.appendChild(ctrl);
    dock.appendChild(dockRow);
    dock.appendChild(prog);

    var readBody = dom("div", "t3d-read-body");
    var titleEl = dom("div", "t3d-title");
    var capEl = dom("div", "t3d-cap");
    var mathEl = dom("div", "t3d-math");
    readBody.appendChild(titleEl);
    readBody.appendChild(capEl);
    readBody.appendChild(mathEl);

    read.appendChild(dock);
    read.appendChild(readBody);
    root.appendChild(read);
    host.appendChild(root);

    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" && stepIdx < total) {
        e.preventDefault();
        stepIdx++;
        paint();
      } else if (e.key === "ArrowLeft" && stepIdx > 0) {
        e.preventDefault();
        stepIdx--;
        paint();
      }
    });

    attachOrbit(svg3, cam, function () { render3DSvg(svg3, spec, stepIdx, cam); });

    function paint() {
      var st = spec.steps[stepIdx];
      render3DSvg(svg3, spec, stepIdx, cam);

      var p2Cfg = st.plane2D || { mode: "roadmap" };
      badge2.innerHTML = "";
      badge2.appendChild(p2Cfg.mode === "roadmap"
        ? biSpan("3 塊平面拆解路線（按任意一塊直達）", "3 Flat Planes Roadmap (click to jump)")
        : biSpan("抽出 2D 真比例平面", "Extracted 2D Plane (True Scale)"));

      slot2D.innerHTML = "";
      if (p2Cfg.mode === "roadmap") {
        slot2D.appendChild(makeRoadmap(spec, function (targetStep) {
          stepIdx = targetStep;
          paint();
        }));
      } else {
        var svg2 = svgEl("svg", { class: "t3d-svg t3d-svg-2d" });
        render2DSvg(svg2, spec, p2Cfg);
        slot2D.appendChild(svg2);
      }

      planeBadge.innerHTML = "";
      if (st.planeBadge) planeBadge.appendChild(biSpan(st.planeBadge.zh, st.planeBadge.en));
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

  global.DMF_TRIG3D = { mount: mount };
})(window);
