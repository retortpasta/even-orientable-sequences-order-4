# Primary Sources and Novelty Audit (`2026-12-08`)

## Primary Literature

1. C. J. Mitchell and P. R. Wild, *"Orientable sequences over non-binary alphabets"*, *Acta Informatica* **63** (2026), `arXiv:2507.02526`, Table 6 (reporting open gaps for $\mathrm{OS}_k(4)$ at even $k$: $k=4: 88\,(112)$, $k=6: 552\,(612)$, $k=8: 1872\,(1984)$).
   - URL: https://arxiv.org/abs/2507.02526
2. C. J. Mitchell and P. R. Wild, *"Constructing orientable sequences"*, `arXiv:2603.18646v2` (August 2026), Table 4.
   - URL: https://arxiv.org/abs/2603.18646

## Novelty Audit Log (2026-12-08)

- **arXiv:** Checked 2024–Dec 2026 submissions on `"orientable sequences"` and Mitchell–Wild citations; no paper determines exact $\max|\mathrm{OS}_k(4)|$ for even $k \ge 4$ (`88, 552, 1872` remained best known lower bounds as of `arXiv:2603.18646v2`).
- **GitHub:** Searched repositories and code for `"OS_4(4)"`, `"orientable sequence"`, and Mitchell–Wild table entries (`106`, `603`, `1972`); also verified `NOELOO6/unsolved-science-solutions` contains no orientable sequence solution.
- **X/Twitter:** Live search (logged-in session) for `"orientable sequences"` / `"OS_4(4)"` / `"2507.02526"` returned no prior resolution.

## Disclosure

This solution has **not** undergone external peer review and was developed with AI assistance. Every theorem, proof step, and explicit cyclic witness for $k = 4, 6, 8, 10$ is independently verifiable via `node verify.mjs`.
