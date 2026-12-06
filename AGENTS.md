## Agent skills

### Issue tracker

GitHub Issues (`math-lov/dse-mock-fighter`, via `gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

Default five canonical roles (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context (`GLOSSARY.md` and `docs/adr/` at repo root). See `docs/agents/domain.md`.

### Authoring, review & interactive figures

- Coding, pedagogy, and UI/UX standards: see `CODING_STANDARDS.md` (and `PRODUCT.md` for scope).
- 3D-to-2D plane-spotlight figures: see `assets/trig3d.js` (side-by-side 3D left, 2D right).
- Persistent 2D coordinate plane figures: see `assets/coord2d.js` — **all coordinate-geometry questions** (transformations, straight lines, loci, circles, parabolas, triangle centres) must include `coordAnim`.
- Verification and preview commands: see `package.json` (`check`, `test`, `figures`, `serve`).
