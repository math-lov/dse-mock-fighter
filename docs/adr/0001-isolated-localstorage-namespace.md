# Isolate localStorage keys under the `dmf-` namespace

DSE Mock Fighter and `s5a-maths` are both hosted under the same `math-lov.github.io` origin, where browsers share a single `localStorage` bucket. We prefix all client-side persistence keys in this repo with `dmf-` (`dmf-progress:v1`, `dmf-sol:v2`, `dmf-lang`) instead of inheriting `s5a-*` so progress marks, revealed hints, answer inputs, and "Clear records" actions never collide with or wipe student data on `s5a-maths`.

## Considered Options

- **Keep `s5a-*` keys**: Rejected because clearing or updating records on one site silently corrupts or wipes student state on the other.
- **Share `s5a-lang` only while isolating progress**: Rejected in favor of complete isolation so the two sites have zero shared mutable browser state.
