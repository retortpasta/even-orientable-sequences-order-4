# Exact Maximum Period of Even-Alphabet Order-4 Orientable Sequences

**Yusuke Saito** · December 9, 2026 · Unrefereed preprint

[Paper (PDF)](paper/main.pdf) · [日本語解説](README.ja.md) · [Proof](PROOF.md) · [Statements](STATEMENTS.md) · [Sources](SOURCES.md)

A self-contained mathematical proof and executable constructive verifier resolving the open maximum-period problem for orientable sequences of order $n = 4$ over **every even-size alphabet** $\Sigma = \{0, 1, \dots, k-1\}$ ($k \ge 4$ even), left open in Mitchell & Wild (`arXiv:2507.02526`, *Acta Informatica* 63, 2026; `arXiv:2603.18646v2`, Aug 2026).

![OS_k(4) Diagram](figures/diagram.svg)

## Headline Result

For every even integer $k \ge 4$, the exact maximum period of an order-$4$ orientable sequence over a $k$-letter alphabet is:

$$\max |\mathrm{OS}_k(4)| = \frac{k^4 - 2k^2 - 3k}{2}.$$

| Alphabet size $k$ | Prior Lower Bound | Prior Upper Bound | **Exact Maximum (This Work)** | Omitted Pairs |
| :---: | :---: | :---: | :---: | :---: |
| $4$ | $88$ | $112$ | **$106$** | $14$ |
| $6$ | $552$ | $612$ | **$603$** | $27$ |
| $8$ | $1872$ | $1984$ | **$1972$** | $44$ |
| $10$ | open | open | **$4885$** | $65$ |

## Quick Verification

Requires Node.js $\ge 22$ (zero external dependencies):

```bash
node figures/draw.mjs
node verify.mjs
```

## Repository Contents

- [`PROOF.md`](PROOF.md) — Complete upper-bound potential proof and Eulerian-lift construction for all even $k \ge 4$.
- [`STATEMENTS.md`](STATEMENTS.md) — Formal theorem statements and explicit trust boundaries.
- [`SOURCES.md`](SOURCES.md) — Primary literature and dated (`2026-12-08`) novelty audit across arXiv, GitHub, and X/Twitter.
- [`paper/main.tex`](paper/main.tex) — Self-contained LaTeX manuscript.
- [`verify.mjs`](verify.mjs) — Exact constructive verifier building and testing cyclic witnesses for $k = 4, 6, 8, 10$.

## Scope & Transparency Notice

This work has not undergone external peer review; it was produced with AI assistance and verified both analytically and computationally via `verify.mjs`. See [`SOURCES.md`](SOURCES.md) and [`STATEMENTS.md`](STATEMENTS.md) for full provenance.
