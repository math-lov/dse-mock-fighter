# Coding & Content Standards

Judgement-call standards for `/code-review` and future **Mock Paper** authoring (including faster-model batches). Mechanical checks already enforced by `tools/build.py` and `tools/smoke_test.js` are referenced rather than duplicated here.

## 1. Domain Vocabulary & ADR Compliance

- **Use `GLOSSARY.md` terms consistently** in code comments, docs, and reviews: **Mock Paper**, **Question**, **Worked Solution**, **Alternative Approach**, **Progressive Reveal**, **Interactive Figure**, **Sentence Breakdown**, **Common Trap**, and **Marking Erratum**. Avoid banned synonyms (`quiz`, `classwork`, `chapter`, `item`, `answer key`, `step player`, `translation`, `shortcut`).
- **ADR-0001 (`dmf-*` storage isolation)**: Every browser persistence key must use the `dmf-` prefix (`dmf-progress:v1`, `dmf-sol:v2`, `dmf-lang`). Never introduce or fall back to `s5a-*` keys.
- **ADR-0002 (Two-layer solution UX)**: Keep `.sol-gate` cumulative (`1..k` steps rendered with titles, marks, highlights, sign-flip notes, inline step figures, and per-step Ask AI, plus hint-step, peek-answer, and expand-all controls). Keep **Interactive Figure** (`.anim-card`) separate and mounted only when `q.anim` or `q.inequalityAnim` is defined.
- **ADR-0003 (Compulsory Part primary methods)**: Never promote non-syllabus shortcuts to primary **Worked Solution** steps.
- **Single source of truth**: Edit `data/src/*.json`, never generated `data/*.js`.

## 2. HKDSE Compulsory Part Pedagogy & Exactness

- **Single-move step granularity**: Write each step for an average-to-struggling F.6 candidate—one clear mathematical move per step with plain-language *why* in both `zh` and `en`. Do not skip polynomial expansions, coordinate midpoints/distances, stem-and-leaf row sums, or sign justifications (e.g., state why $|2c+4| = 2c+4$ using $c > 0$).
- **Exact intermediate values**: Retain exact surds, fractions, or calculator memory values through all intermediate steps; round to 3 s.f. only at the final displayed answer of a part. Never substitute a rounded 3 s.f. value (such as `78.0`) into a later formula, and verify every intermediate digit against the exact expression.
- **Out-of-syllabus shortcuts go in `solution.alt`**: Standard HKDSE Compulsory Part methods (Cosine/Sine Rule, right-angle/tangent geometry, completing the square, graph transformations) belong in `solution.steps`. Theorems outside the Compulsory Part (e.g., Apollonius's median formula, weighted-average incenter formula) may only appear in collapsed `solution.alt` blocks.
- **Match prompt intent & marks**: Respect 1-mark `"Write down"` prompts with direct 1-step reasoning (e.g., graph transformation rather than full quadratic re-expansion).
- **Marking Erratum**: When a source school's official marking scheme contains a verified error, keep the **Worked Solution** and `answers[]` mathematically correct and document the discrepancy explicitly in `solution` / `tip` / **Common Traps**.

## 3. Content Writing Rules (9 Rules from `s5a-maths`)

> Mechanical gates live in `tools/build.py` (see `S1`–`S22` header) and `tools/smoke_test.js`. Review these human-judgement rules carefully:

1. **Formulas in pure English**: `math`, `highlight[]`, and `$...$` segments must contain zero Chinese characters (write `\text{or}`, never `或`); Chinese belongs only in prose.
2. **Line length & line breaking**: Keep each formula line `<= ~44` display characters. Separate distinct sub-parts on new lines or with `;`; break long equations **before** `=` or `\Rightarrow` / `\implies` so the operator starts the continuation line.
3. **No student-labeling language**: Never use ability labels (`補底`, `落後`, `後進生`, `基礎較弱`, "weak students"); describe the reasoning or common misconception instead (e.g., `"常見直覺：…"` / `"Most reliable approach"`).
4. **No Markdown `**`**: Plain HTML/text only (`build.py` S6 rejects `**`).
5. **Order-of-operations `[ ]` grouping**: When mixing operations (add-then-subtract, multiply-then-add, complement subtraction, reverse-solving), bracket the first group with `[ ... ]` and show the intermediate value where line length permits (e.g., `[20 + 30] - 3 = 50 - 3 = 47`). Pure products need no brackets. `highlight[]` must be pure math without Chinese or `$`.
6. **`{{math:N}}` placement**: On any concept card using `{{math:N}}`, place the placeholder at the end of its point (`：{{math:0}}` + newline) so rendered lines never leave orphan punctuation.
7. **`alt` vs `tip` separation**: Keep `tip` for transferable exam habits/strategies; put calculator checks and secondary methods in `solution.alt` (never name an `alt` as "backup/remedial").
8. **Trap ordering**: Order **Common Traps** `(a)→(b)→(c)` for long **Questions** and `A→B→C→D` for MC, with whole-question traps last (`build.py` S18 enforces this).
9. **Natural English prose**: Write natural, connected English using subordinate clauses (`if`/`when`/`because`/`so`), pronouns, and varied sentence openings—never mechanical ASD-STE100 / Simplified Technical English. Write parallel lines as `//`.

## 4. UI/UX & Bilingual Discipline

- **CSS design tokens only**: Use `:root` variables in `assets/style.css` (1 primary `#4f46e5`, 1 accent `#f97316`, semantic status `--ok`/`--err`/`--warn`, neutral `--bg`/`--card`/`--line`, 8px scale `--sp-1..--sp-7`). Never hardcode raw hex colors or leave unbalanced braces (`tools/smoke_test.js` validates brace balance and computed styles).
- **Role color bars vs status strips**: Keep `.part-btn::before` for paper completion status only; keep left borders on `.step`, `.trap`, `.tip`/`.answer-box`, and `.alt-box` strictly semantic.
- **Side-by-side 3D + 2D split**: Multi-plane 3D geometry **Interactive Figures** must use the side-by-side layout (`assets/trig3d.js`: 3D stage left, 2D plane right), avoiding small PIP overlays.
- **Persistent 2D coordinate plane (`assets/coord2d.js`)**: Every rectangular-coordinate **Question** (transformations, straight lines, loci, circles, parabolas/vertices, triangle centres) must include a `coordAnim` **Interactive Figure** using `assets/coord2d.js` (1:1 persistent coordinate plane on the left, step explanation + math on the right, highlighting active calculations in `--accent` and known/found geometry in `--primary`). Do not spoil unsolved parameter values in earlier step `pointLabels`.
- **Bilingual helper selection (`assets/app.js`)**:
  - `setPair(node, obj)`: inline short labels (buttons, chips, question numbers).
  - `setPairLines(node, obj)`: block-level sentences, legends, and section titles (`.bi` wrapper prevents Chinese and English running together in `both` mode).
  - `setPairArrow(node, obj, arrow, side)` (or `<span class="arw" aria-hidden="true">` in HTML): place `←`, `→`, `✓`, `✗` outside bilingual spans so `both` mode never prints doubled symbols.
  - Use plain elements for language-neutral metadata (dates, paper codes).

## 5. Golden Examples & Flash-Model Batching Workflow

### Golden Examples (`data/src/school-b-p1.json`)

- **Q7 (`sb-p1-q7`)**: `inequalityAnim` **Interactive Figure** with two-lane `or` union, sign-flip highlight, and `least integer` boundary check.
- **Q14 (`sb-p1-q14`)**: Section A(2) coordinate proof with single-move step clarity (`OB = 4\sqrt{2}`, line `y = x`, explicit `c > 0` sign justification), `keywords`, and verbatim **Sentence Breakdown** (`parse`).
- **Q18 (`sb-p1-q18`)**: 3D trigonometry preserving exact intermediate values (no premature `78.0` / `53.6` substitution), HKDSE Cosine Rule in $\triangle PQM$ as primary **Worked Solution**, Apollonius's theorem in collapsed `solution.alt`, and inline `step.figure` (`"q18b-cross"`).
- **Q19 (`sb-p1-q19`)**: 1-mark `"Write down"` solved in 1 graph-transformation step, HKDSE Compulsory right-angle/tangent geometry for the incircle of $\triangle QRO$ (weighted-average formula isolated in `solution.alt`), and inline `step.figure` (`"graph-q19"`).

### Batch Authoring & Review Workflow

1. Transcribe and verify the source paper + marking scheme into `data/raw/<paper>-source.md` first.
2. Author or upgrade **3–5 Questions per batch** in `data/src/<paper>.json` (plus any new figure specs in `data/src/figures.json`).
3. Before requesting `/code-review`, run `npm run check`, `npm run figures` (when figures changed; inspect `tools/_preview/*.png`), and `npm test` (commands defined in `package.json`) until completely green.
4. During `/code-review`, focus reviewer attention on mathematical accuracy, HKDSE Compulsory syllabus alignment, exact intermediate values, **Sentence Breakdown** usefulness, and the 9 writing rules above.

## 6. Figure Placement & Geometry Fidelity

> `tools/build.py` S8 only checks that a referenced figure **exists**; it cannot judge *where* a figure belongs or whether its *geometry* matches the source. These are review-time judgement calls.

### 6.1 Question vs solution placement

- Put a figure in the question (`q.figures[]`) **only** when the source paper shows it in the question itself (signalled by "In the figure", "below", "Figure (a) shows", a table/leaf diagram embedded in the stem) **and** it does not reveal the answer.
- Attach via `step.figure` (inside `solution.steps[]`) instead when:
  - the figure is a computed result and would spoil the answer (e.g. transformed/reflected points, derived locus lines), or
  - the source paper has **no** figure in the question and the figure is an author-added aid.
- Check the source PDF first; never guess placement from the topic alone.

### 6.2 Geometry must be transcribed, not reconstructed

- Every geometry figure in `data/src/figures.json` must be **copied from the source paper's actual diagram**: same vertex positions/topology, same solid vs dashed edges, same labels, same angle marks. Do **not** rebuild the shape from the algebra (slope/length/angle computations), which produced wrong-topology figures (e.g. a triangle drawn with the wrong orientation, an intersection point off its lines).
- Prefer exact user-specified coordinates when given.
- Verify against the source by rendering `npm run figures` and eyeballing `tools/_preview/*.png` before finishing a batch.
- Keep figures minimal and exam-style: plain white background, no grid/axes/angle markers/shading unless the source shows them.
- For a table figure, check columns do not overlap (header labels, cell text); for a graph figure, check point labels do not overlap the points.
