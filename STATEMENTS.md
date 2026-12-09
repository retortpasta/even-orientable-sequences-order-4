# Formal Statements and Trust Boundaries

## Main Theorem (Upper Bound — All Even $k \ge 4$)

**Theorem 1 (Sharp Upper Bound).** Let $k \ge 4$ be an even integer and let $S$ be any orientable sequence of order $4$ over $\Sigma = \{0, \dots, k-1\}$. Then its period satisfies:
$$|S| \le \frac{k^4 - 2k^2 - 3k}{2}.$$

## Constructive Realization Theorem

**Theorem 2 (Exact Attainability and Witness Families).**
For every even $k \ge 4$, removing the explicit set $\mathcal{O}_k$ of $\frac{k^2 + 3k}{2}$ non-palindromic conjugate $4$-tuple pairs:
$$\mathcal{O}_k = \big\{\{aabb, bbaa\} : 0 \le a < b < k\big\} \cup \bigcup_{j=0}^{k/2-1} \Big(\big\{\{a_1a_1a_1b, ba_1a_1a_1\}, \{a_2a_2a_2b, ba_2a_2a_2\}, \{a_1a_1ba_2, a_2ba_1a_1\}, \{a_2a_2ba_1, a_1ba_2a_2\}\big\}\Big)$$
(where $a_1 = 2j$, $a_2 = 2j+1$, $b = (2j+2) \bmod k$) leaves an even-degree connected quotient multigraph $G_k[\mathcal{K}_k]$ with $\frac{k^4 - 2k^2 - 3k}{2}$ edges. For $k \in \{4, 6, 8, 10\}$, the canonical Hierholzer tour of $G_k[\mathcal{K}_k]$ lifts directly to a single strongly connected balanced Eulerian circuit in $B_k(4)$, yielding explicit cyclic orientable sequences of periods $106$, $603$, $1972$, and $4885$.

## Trust Boundaries

| Claim | Verification Status |
| :--- | :--- |
| Potential identity $\sum_{\text{pairs}} \phi = k(k-1)$ | Proved analytically for all $k \ge 2$ (`PROOF.md` Lemma 2.1); computationally checked for $k \in \{4, 6, 8\}$. |
| Upper bound $\|S\| \le \frac{k^4 - 2k^2 - 3k}{2}$ | Proved unconditionally by pure algebra for all even $k \ge 4$ (`PROOF.md` Theorem 2.2). |
| Even degrees & pair count of $\mathcal{K}_k$ | Proved for all even $k \ge 4$; checked in `verify.mjs` for $k \in \{4, 6, 8, 10\}$. |
| Exact cyclic witnesses of period $\frac{k^4-2k^2-3k}{2}$ | Constructively built and exhaustively window-verified in `verify.mjs` for $k \in \{4, 6, 8, 10\}$. *(A direct closed-form $k$-parametric lifted Eulerian pairing for all general even $k \ge 12$ is not separately certified in code, though the Hierholzer construction applies identically once any pair-balance condition is checked.)* |
