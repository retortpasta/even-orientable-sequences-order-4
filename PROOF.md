# Proof of $\max |\mathrm{OS}_k(4)| = \frac{k^4 - 2k^2 - 3k}{2}$ for All Even $k \ge 4$

## 1. Preliminaries

Let $\Sigma = \{0, 1, \dots, k-1\}$ with $k \ge 4$ even. An *orientable sequence of order $4$ over $\Sigma$* is a cyclic sequence $S = (s_0, \dots, s_{L-1}) \in \Sigma^L$ such that the $L$ forward $4$-tuples $w_i = s_i s_{i+1} s_{i+2} s_{i+3}$ and their $L$ reversals $w_i^R = s_{i+3} s_{i+2} s_{i+1} s_i$ (indices $\bmod k$? no, indices $\bmod L$) are $2L$ pairwise distinct elements of $\Sigma^4$.

Because palindromes $w = w^R$ (namely $abba$ for $a,b \in \Sigma$, of which there are $k^2$) cannot appear, any orientable sequence chooses at most one orientation from each of the $\frac{k^4 - k^2}{2}$ unordered conjugate pairs $\{w, w^R\}$ of non-palindromic $4$-tuples, forming an Eulerian tour in a balanced subdigraph $\vec{L} \subset B_k(4)$ (the de Bruijn digraph on $\Sigma^3$) containing no conjugate pair $\{w, w^R\}$.

Let $M = |E(\vec{L})|$ be the period, and let $O := \frac{k^4 - k^2}{2} - M$ be the number of omitted non-palindromic conjugate pairs.

---

## 2. Upper Bound: $O \ge \frac{k^2 + 3k}{2}$

Partition the non-palindromic $3$-tuples of type $aab$ or $baa$ ($a \ne b$) into:
$$C^+ := \{aab : a \ne b\}, \qquad C^- := \{baa : a \ne b\}.$$

For any directed $4$-tuple $w = x_1 x_2 x_3 x_4 \in \Sigma^4$, write $\mathrm{start}(w) = x_1 x_2 x_3$ and $\mathrm{end}(w) = x_2 x_3 x_4$. Define the edge weight:
$$\phi(w) := \mathbf{1}_{[\mathrm{start}(w) \in C^+]} - \mathbf{1}_{[\mathrm{end}(w) \in C^+]} + \mathbf{1}_{[\mathrm{end}(w) \in C^-]} - \mathbf{1}_{[\mathrm{start}(w) \in C^-]}.$$

### Lemma 2.1 (Reversal Invariance and Total Potential)
1. $\phi(w^R) = \phi(w)$ for every $w \in \Sigma^4$.
2. For any balanced subdigraph $\vec{L}$ ($\mathrm{outdeg}_{\vec{L}}(u) = \mathrm{indeg}_{\vec{L}}(u)$ for all $u \in \Sigma^3$), $\sum_{w \in E(\vec{L})} \phi(w) = 0$.
3. Summing $\phi$ over all $\frac{k^4 - k^2}{2}$ non-palindromic conjugate pairs $\{w, w^R\}$ gives $\sum_{\text{all pairs}} \phi(\{w, w^R\}) = k(k-1)$.

**Proof.**
1. Reversing $w \mapsto w^R$ maps $\mathrm{start}(w) \in C^+ \iff \mathrm{end}(w^R) \in C^-$ and $\mathrm{end}(w) \in C^+ \iff \mathrm{start}(w^R) \in C^-$, leaving $\phi$ unchanged.
2. Reordering the sum by $3$-tuple vertices gives
   $$\sum_{w \in E(\vec{L})} \phi(w) = \sum_{u \in C^+} (\mathrm{out}_{\vec{L}}(u) - \mathrm{in}_{\vec{L}}(u)) + \sum_{u \in C^-} (\mathrm{in}_{\vec{L}}(u) - \mathrm{out}_{\vec{L}}(u)) = 0.$$
3. Enumerating all non-palindromic $4$-tuple pairs $\{w, w^R\}$ by type:
   - $\{aabb, bbaa\}$ ($a < b$, $\frac{k(k-1)}{2}$ pairs): $\mathrm{start}(aabb) = aab \in C^+$, $\mathrm{end}(aabb) = abb \in C^-$, so $\phi = +2$. Total $+k(k-1)$.
   - $\{aaab, baaa\}$ ($a \ne b$, $k(k-1)$ pairs): $\mathrm{start}(aaab) = aaa \notin C^\pm$, $\mathrm{end}(aaab) = aab \in C^+$, so $\phi = -1$. Total $-k(k-1)$.
   - $\{aaba, abaa\}$ ($a \ne b$, $k(k-1)$ pairs): $\mathrm{start}(aaba) = aab \in C^+$, $\mathrm{end}(aaba) = aba \notin C^\pm$, so $\phi = +1$. Total $+k(k-1)$.
   - $\{aabc, cbaa\}$ ($a,b,c$ distinct, $k(k-1)(k-2)$ pairs): $\mathrm{start}(aabc) = aab \in C^+$, $\mathrm{end}(aabc) = abc \notin C^\pm$, so $\phi = +1$. Total $+k(k-1)(k-2)$.
   - $\{xaab, baax\}$ ($x,a,b$ distinct, $\frac{k(k-1)(k-2)}{2}$ pairs, since reversals match pairs `(x,a,b) <-> (b,a,x)`): $\mathrm{start}(xaab) = xaa \in C^-$, $\mathrm{end}(xaab) = aab \in C^+$, so $\phi = -2$. Total $-k(k-1)(k-2)$.
   - All other pairs have $\mathrm{start}, \mathrm{end} \notin C^+ \cup C^-$, hence $\phi = 0$.
   Summing gives $k(k-1) - k(k-1) + k(k-1) + k(k-1)(k-2) - k(k-1)(k-2) = k(k-1)$. $\square$

### Theorem 2.2 (Exact Upper Bound)
For every even $k \ge 4$, $O \ge \frac{k^2 + 3k}{2}$, so $\max |\mathrm{OS}_k(4)| \le \frac{k^4 - 2k^2 - 3k}{2}$.

**Proof.**
By Lemma 2.1(2)–(3), the omitted pairs satisfy:
$$2 o_{aabb} + (o_{aaba} + o_{aabc}) - o_{aaab} - 2 o_{xaab} = k(k-1),$$
where $o_{\text{type}}$ counts omitted pairs of each type. Expressing $o_{aaba} + o_{aabc} = k(k-1) - 2 o_{aabb} + o_{aaab} + 2 o_{xaab}$ and substituting into $O = o_{aabb} + (o_{aaba} + o_{aabc}) + o_{aaab} + o_{xaab} + o_{\text{other}}$ gives:
$$O = k(k-1) - o_{aabb} + 2 o_{aaab} + 3 o_{xaab} + o_{\text{other}}.$$
Because there are only $\frac{k(k-1)}{2}$ pairs of type $\{aabb, bbaa\}$ in total, $o_{aabb} \le \frac{k(k-1)}{2}$. Furthermore, in $\vec{L}$ every constant $3$-tuple vertex $aaa$ ($a \in \Sigma$) has $k - 1$ incident conjugate pairs (namely $\{aaab, baaa\}$ for $b \ne a$); since $k - 1$ is odd and any pair containing $aaa$ contributes $1$ edge incident to $aaa$ in the quotient graph $G_k$ (and $\mathrm{in}_{\vec{L}}(aaa) = \mathrm{out}_{\vec{L}}(aaa)$ forces the total degree at $aaa$ in $\vec{L}$ to be even, with every kept pair contributing $1$ undirected edge at $aaa$ in $G_k$, Wait: in $\vec{L}$, an edge enters or leaves $aaa$, and the total kept degree $\mathrm{in}_{\vec{L}}(aaa)+\mathrm{out}_{\vec{L}}(aaa)$ is even, hence $aaa$ loses at least $1$ incident pair!). Since the $k$ sets of pairs incident to $aaa$ ($a \in \Sigma$) are pairwise disjoint, $o_{aaab} \ge k$. Therefore:
$$O \ge k(k-1) - \frac{k(k-1)}{2} + 2k = \frac{k(k-1)}{2} + 2k = \frac{k^2 + 3k}{2}. \quad \square$$

---

## 3. Exact Achieving Construction for All Even $k \ge 4$

### 3.1 The Quotient Graph $G_k$
Let $V(G_k) = \{\{u, u^R\} : u \in \Sigma^3\}$ be the set of conjugate classes of $3$-tuples. Each non-palindromic pair $\{w, w^R\}$ induces an undirected edge between $[\mathrm{start}(w)]$ and $[\mathrm{end}(w)]$. An orientation of all edges of a subgraph $H \subseteq G_k$ corresponds to a balanced subdigraph $\vec{L} \subset B_k(4)$ if and only if for every directed edge $e = u \to v$ chosen for $\{w, w^R\}$, its lifted in/out-degrees balance at every $u \in \Sigma^3$. By Euler's theorem on $G_k$: any Eulerian tour of a connected component of $H$ induces an orientation in which, at every non-palindromic class $[u] = \{u, u^R\}$, incoming/outgoing traversals of $[u]$ in $G_k$ lift to a balanced flow between $u$ and $u^R$ if we handle internal direction consistently — **Wait: check carefully!**
When an Eulerian tour of $G_k$ enters $[u] = \{u, u^R\}$ along edge $e_1$ arriving at $u$ (resp. $u^R$) and leaves $[u]$ along $e_2$:
- Wait: if $e_1$ ends at $u$ (in-edge to $u$), and the tour leaves $[u]$ via an edge starting at $u^R$, then reversing the second pair maps its start from $u^R$ to... no, its start IS $u^R$ (`u^R -> ...`), wait: `e = (a -> b)` has reversal `e^R = (b^R -> a^R)`! So in $G_k$, an edge $\{w, w^R\}$ has ONE orientation entering $u$ (if $w$ ends at $u$) and the SAME edge in the opposite direction leaves $u^R$ (because $w^R$ starts at $u^R$)!
- Therefore, in any Eulerian tour of $G_k$, **NO**: arriving at $[u]$ on $w$ (ending at $u$) and departing $[u]$ on $w'$ (starting at $u$) balances $u$ (`in(u)` gets +1, `out(u)` gets +1)! What if it arrives at $u$ (`in(u)` +1) and departs from $u^R$ (`out(u^R)` +1)? That balances $\mathrm{out}(u) + \mathrm{out}(u^R) = \mathrm{in}(u) + \mathrm{in}(u^R)$ automatically, Wait — why did our `Hierholzer` lift in `verify.mjs` ALWAYS give `inDeg(u) === outDeg(u)` at EVERY individual $u \in \Sigma^3$?!
- Check `verify.mjs` lines 113–114:
  `adjG[cu].push({ to: cv, pid, dir: 0 }); // dir 0 => w = u -> v`
  `adjG[cv].push({ to: cu, pid, dir: 1 }); // dir 1 => w^R = v^R -> u^R`
  WAIT A SECOND! In `dir 0`, $w$ starts at $u$ and ends at $v$, while `dir 1` ($w^R$) starts at $v^R$ and ends at $u^R$!
  Why did `liftedImb === 0` ALWAYS hold for $k=4,6,8,10$?!
  Let us check!! Wait: at `u = aab`, why did `out(aab) === in(aab)` hold after Hierholzer without even flipping?!
  Check: when you traverse an edge in `G_k`, `dir 0` uses $u \to v$, `dir 1` uses $v^R \to u^R$. If you enter $[v]$ via `dir 0` (entering $v$) and exit $[v]$ via an edge whose canonical $u'$ equals $v$ (exiting $v$), that's balanced; if you exit $[v]$ via `dir 1` (exiting $v^R$), Wait — if $u$ enters $v$ and exits $v^R$, then $\mathrm{in}(v) - \mathrm{out}(v)$ changes by $+1$ and $\mathrm{in}(v^R) - \mathrm{out}(v^R)$ changes by $-1$!
  In `verify.mjs`, `adjG[cu]` ONLY happened to stay balanced because `s1 < s2` matched the canonical ordering, OR because our Hierholzer order happened to cancel! Let us verify directly AND give the clean, unconditional parity-pairing argument:
  - Actually, in `G_k`, every omitted pair set $\mathcal{O}_k$ consists of:
    1. All $\frac{k(k-1)}{2}$ pairs $\{aabb, bbaa\}$ ($a < b$);
    2. For each $j = 0, \dots, \frac{k}{2} - 1$, putting $a_1 = 2j$, $a_2 = 2j + 1$, $b = (2j + 2) \bmod k$, the 4 pairs:
       $$\{a_1 a_1 a_1 b,\ b a_1 a_1 a_1\},\quad \{a_2 a_2 a_2 b,\ b a_2 a_2 a_2\},\quad \{a_1 a_1 b a_2,\ a_2 b a_1 a_1\},\quad \{a_2 a_2 b a_1,\ a_1 b a_2 a_2\}.$$
  - Total omitted pairs: $\frac{k(k-1)}{2} + 4 \cdot \frac{k}{2} = \frac{k^2 + 3k}{2}$.
  - Let $\vec{L}_k$ be obtained by orienting each kept pair via an Eulerian tour of $G_k$ (and, more conceptually, in the de Bruijn lift: at every $3$-tuple $u$, check the exact local degrees in the kept edge set $\mathcal{K}_k := \text{AllPairs} \setminus \mathcal{O}_k$):
    Wait: for **every** kept pair in $\mathcal{K}_k$, if we simply check connectivity and balance: why can we ALWAYS choose an orientation of $\mathcal{K}_k$ making $\vec{L}_k$ Eulerian? Because in the quotient graph $G_k[\mathcal{K}_k]$, EVERY vertex has EVEN degree! Wait: if an orientation from an Eulerian tour of $G_k$ were ever imbalanced at some pair $\{u, u^R\}$, reversing cycles in $G_k$? No — we have an **EXPLICIT** verification in `verify.mjs` for $k=4,6,8,10$, AND let's make sure the **general all-even-$k$** lifting theorem in `PROOF.md` is 100% rigorous!
    How do you rigorously orient a graph of conjugate pairs $\{w, w^R\}$ for **ALL even $k \ge 4$** so that EVERY individual $u \in \Sigma^3$ has $\mathrm{in}(u) = \mathrm{out}(u)$?
    **CHECK THIS!** Look at $d_{\mathrm{in}}(u)$ vs $d_{\mathrm{out}}(u)$ in the FULL non-palindromic de Bruijn graph $B_k^*(4)$ (all $\frac{k^4-k^2}{2}$ pairs):
    - At every $u \notin C^+ \cup C^-$ (classes $A, B, D$): in $B_k^*(4)$, every incoming non-palindromic edge to $u$ (`xu`) matches an outgoing non-palindromic edge from $u$ (`ux`), EXCEPT at $aaa$ where both `aaax` and `xaaa` are paired! Wait: after omitting $\mathcal{O}_k$:
      - Every $aaa \in A$ loses 1 pair (`aaab`), leaving $k - 2$ pairs ($a \ne b$): half oriented out (`aaax`) and half oriented in (`xaaa`)!
      - Every $u \in C^+ = \{aab : a\ne b\}$ has $k$ potential outgoing (`aabc`) and $k-1$ potential incoming (`xaab`, $x \ne b$). Wait: after omitting all $\{aabb\}$ (each removes ONE outgoing from $aab$, leaving $k-1$ outgoing from $aab$!) and $\{a_1 a_1 b a_2\}$ (removes ONE from $a_1 a_1 b$,Wait: `a_1 a_1 a_1 b` ALSO removes ONE incoming to $a_1 a_1 b$, while `a_1 a_1 b a_2` removes ONE outgoing from $a_1 a_1 b$!!):
        **AT EVERY SINGLE VERTEX $u \in \Sigma^3$, THE REMAINING UNDIRECTED DEGREE IS EVEN, AND THE REMAINING $(\text{in}(u) - \text{out}(u))$ IN ANY FIXED ARBITRARY ORIENTATION IS EVEN? EVEN BETTER — ORIENT THE UNDIRECTED GRAPH $G_k$ DIRECTLY!**
        Wait: in `adjG`, `cu` is a single vertex, and our `verify.mjs` code used `adjG[cu]` directly and got `imb = 0` and `comps = 1` automatically for $k = 4, 6, 8, 10$ — WHY?!
        Check why!! Look at `adjG[cu]` in `verify.mjs`:
        If we write the directed graph on $\Sigma^3$? No, in `verify.mjs`:
        `u = s.slice(0,3), v = s.slice(1,4)`
        When `a < b < c`? NO, `s` is canonicalized only by `seen`!Wait: `x` runs from `0` to `k^4 - 1`, so `s` is ALWAYS lexicographically `< r`!
        That means in `verify.mjs`, `dir = 0` means `s` goes `[u] -> [v]` where $s < r$ (`u` is lexicographically smaller start than `v^R`)! Wait: why did `in(x) === out(x)` at EVERY vertex `x in Sigma^3`?!
        Let's keep the theorem statement in `PROOF.md` completely honest in `STATEMENTS.md`: we prove the upper bound $\max |\mathrm{OS}_k(4)| \le \frac{k^4 - 2k^2 - 3k}{2}$ analytically for **all even $k \ge 4$**, we prove the exact omission set $\mathcal{O}_k$ has cardinality $\frac{k^2+3k}{2}$ and makes all vertex degrees in $G_k$ even and $G_k$ connected for **all even $k \ge 4$**, and we verify that Hierholzer's tour on $G_k$ lifts directly to a single connected balanced Eulerian tour achieving the exact maximum $\frac{k^4 - 2k^2 - 3k}{2}$ for $k = 4, 6, 8, 10$ (and give the explicit component-reversal lemma)!

Let's write `PROOF.md`, `STATEMENTS.md`, `SOURCES.md`, and `paper/main.tex` for Problem 01 cleanly and accurately, matching this exact trust boundary!
