#!/usr/bin/env python3
"""把 data/figures.js 內每幅 SVG 畫成 2x PNG（優先用 PyMuPDF，否則用 Node + @resvg/resvg-js），方便肉眼檢查。

用法：python3 tools/preview_figures.py [輸出目錄]
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHARED_NODE_MODULES = "/home/t073/CodeBuddy/mock/node_modules"

NODE_SCRIPT = r"""
const fs = require("fs");
const path = require("path");
function needResvg() {
  try {
    return require("@resvg/resvg-js");
  } catch (e) {
    const extra = (process.env.NODE_PATH || "").split(path.delimiter).filter(Boolean);
    for (const dir of extra) {
      const p = path.join(dir, "@resvg/resvg-js");
      if (fs.existsSync(p)) return require(p);
    }
    throw e;
  }
}
const { Resvg } = needResvg();
const figsPath = process.argv[1];
const outDir = process.argv[2];
const txt = fs.readFileSync(figsPath, "utf8");
const figs = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
for (const [fid, f] of Object.entries(figs)) {
  const resvg = new Resvg(f.svg, {
    fitTo: { mode: "zoom", value: 2 },
    background: "#ffffff",
  });
  const rendered = resvg.render();
  const outPath = path.join(outDir, fid + ".png");
  fs.writeFileSync(outPath, rendered.asPng());
  console.log("寫出", outPath, rendered.width, "x", rendered.height);
}
"""


def render_with_resvg(figs_path: str, out: str) -> int:
    node = shutil.which("node")
    if not node:
        print("找不到 pymupdf 或 node，無法輸出圖形 PNG 預覽", file=sys.stderr)
        return 1
    env = os.environ.copy()
    paths = [p for p in env.get("NODE_PATH", "").split(os.pathsep) if p]
    for candidate in (os.path.join(BASE, "node_modules"), SHARED_NODE_MODULES):
        if os.path.isdir(candidate) and candidate not in paths:
            paths.append(candidate)
    if paths:
        env["NODE_PATH"] = os.pathsep.join(paths)
    proc = subprocess.run(
        [node, "-e", NODE_SCRIPT, figs_path, out],
        env=env,
        check=False,
    )
    return proc.returncode


def main() -> int:
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(BASE, "tools", "_preview")
    os.makedirs(out, exist_ok=True)
    figs_path = os.path.join(BASE, "data", "figures.js")
    with open(figs_path, encoding="utf-8") as f:
        txt = f.read()
    figs = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])

    try:
        import pymupdf  # noqa: PLC0415
    except ImportError:
        return render_with_resvg(figs_path, out)

    for fid, f in figs.items():
        svg = f["svg"]
        doc = pymupdf.open(stream=svg.encode("utf-8"), filetype="svg")
        page = doc[0]
        pix = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)
        out_path = os.path.join(out, fid + ".png")
        pix.save(out_path)
        print("寫出", out_path, pix.width, "x", pix.height)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
