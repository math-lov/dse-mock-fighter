# Product

<!-- dse-mock-fighter:product 1 -->

## Platform

Web (static HTML/CSS/JS hosted on GitHub Pages, offline-capable with self-hosted KaTeX and STIX Two Text fonts).

## Users

F.6 candidates preparing for the HKDSE Mathematics Compulsory Part examination who are reviewing completed school **Mock Papers** one **Question** at a time.

## Product Purpose

**DSE Mock Fighter** (`文憑試模擬卷精研站`) presents every **Question** from school **Mock Papers** on its own page, keeping the English stem verbatim from the examination paper alongside a bilingual, step-by-step **Worked Solution**. Success means a candidate can attempt each **Question** independently, check numerical answers before uncovering steps, read the reasoning in standard HKDSE Compulsory Part methods, identify pitfalls, and track personal mastery privately without a teacher present.

## Positioning

Exam-faithful per-question review. Unlike generic answer banks or central grading dashboards, the site preserves official English wording and section structure (Section A(1), Section A(2), Section B), enforces attempt before explanation, and pairs **Worked Solutions** with mark allocations `(1M)`/`(1A)`, **Common Traps**, take-away tips, **Sentence Breakdown**, and optional **Alternative Approaches**.

## Core Learning Principles

1. **Keep the paper intact.** Every **Question** reproduces the paper's English stem, notation, and mark breakdown; verified source scheme mistakes are documented via an explicit **Marking Erratum** while keeping the mathematics accurate.
2. **Attempt before explanation.** **Worked Solutions** start hidden by default. Candidates submit MC choices or numerical answers per part via `answerInput` (accepting exact fractions `a/b` or 3 s.f. decimals where appropriate) before checking, then use cumulative **Progressive Reveal** (`1..k` steps, answer peek, or full expand) as needed.
3. **Explain the reasoning, not just the result.** Primary **Worked Solutions** use accessible HKDSE Compulsory Part methods with single-move clarity and exact intermediate values; out-of-syllabus shortcuts stay collapsed inside **Alternative Approach** (`solution.alt`). Multi-sentence stems include a collapsible **Sentence Breakdown** (`parse`), and structured inequality or geometry **Questions** mount a separate **Interactive Figure** card.
4. **Treat the data as the product.** Hand-edit only `data/src/*.json`; `tools/build.py` generates `data/*.js` and updates HTML cache stamps (`window.__V`). Never hand-edit generated files.
5. **Respect the student.** There are no uploaded scores or rankings. Mastery, hints, answers, and language preference (`zh` / `en` / `both`) stay local under isolated `dmf-*` `localStorage` keys (`dmf-progress:v1`, `dmf-sol:v2`, `dmf-lang`), never colliding with `s5a-maths` on the same `math-lov.github.io` origin. Ability-labeling phrasing is never used.

## Architecture & Scope

- **Static, zero-framework web**: `index.html`, `quiz.html`, `assets/app.js`, `assets/style.css`, `assets/circle.js`, `assets/inequalities.js`, and self-hosted `vendor/katex/` + `vendor/fonts/`.
- **AI tutor handoff**: `llmPrompt: true` enables whole-question prompt copying and per-step "Ask AI" modals driven by `data/src/prompt-templates.json`.
- **Current & planned papers**: School B 2025–26 Paper 1 (`school-b-p1`, 19 **Questions**, 105 marks) is live; additional school **Mock Papers** (Schools A, C, E, I) and Paper 2 MC sets are out of scope for the initial baseline and will be added in future papers.
- **Sibling revision sites**: Linked from the home page alongside `s5a-maths`, `dse-pass`, and `endeavour`.

## Release Gates

Every change to content, styling, or scripts must pass all gates before commit:

1. `python3 tools/build.py` — compiles `data/*.js` and refreshes cache stamps.
2. `python3 tools/build.py --check` — exits `0` with **0 errors and 0 warnings** (S1–S22 schema, LaTeX/control-char safety, mark sums, **Sentence Breakdown** verbatim join, **keywords**, **Common Traps**, and `answerInput` checks).
3. `python3 tools/preview_figures.py` — exports 2x PNG previews to `tools/_preview/` whenever `data/src/figures.json` or `tools/make_figures.py` changes.
4. `NODE_PATH=/home/t073/CodeBuddy/mock/node_modules node --max-old-space-size=8192 tools/smoke_test.js` — passes green across the home page, overview, all **Questions** in `zh` / `en` / `both` modes (real `jsdom` + KaTeX + `assets/style.css`), **Progressive Reveal**, **Interactive Figures**, `dmf-*` storage isolation, and `build.py` S4 gate tests.

## Key References

- [GLOSSARY.md](GLOSSARY.md) — canonical domain terms and banned synonyms
- [CODING_STANDARDS.md](CODING_STANDARDS.md) — pedagogical, content, UI, and batch-authoring standards
- [docs/adr/0001-isolated-localstorage-namespace.md](docs/adr/0001-isolated-localstorage-namespace.md) — `dmf-*` storage isolation
- [docs/adr/0002-progressive-reveal-over-single-step-player.md](docs/adr/0002-progressive-reveal-over-single-step-player.md) — two-layer reveal UX
- [docs/adr/0003-hkdse-compulsory-primary-solutions.md](docs/adr/0003-hkdse-compulsory-primary-solutions.md) — Compulsory Part primary methods
- [data/src/site.json](data/src/site.json) & [data/raw/school-b-p1-source.md](data/raw/school-b-p1-source.md) — paper metadata and verified source transcript
