# Use cumulative Progressive Reveal and separate Interactive Figure cards

We revert the ad-hoc single-step split player added in commits `3616e29`..`fe40e8d` and align with `s5a-maths`'s two-layer model: **Progressive Reveal** uncovers **Worked Solution** steps cumulatively (`1..k`) with peek-answer, expand-all, step titles, highlights, and per-step Ask AI controls, while **Interactive Figure** cards ("Figure, step by step") are rendered separately only for **Questions** with structured geometry or inequality animation data.

## Considered Options

- **Keep and patch the single-step split player in `sol-gate`**: Rejected because showing only one step at a time breaks multi-step mathematical cross-referencing, forces non-diagram algebra steps under a misleading "Figure, step by step" heading, and diverges from `s5a-maths` maintenance parity.
- **Hybrid split player for diagram steps only**: Rejected as unnecessary UI inconsistency when cumulative steps already support inline per-step figures.
