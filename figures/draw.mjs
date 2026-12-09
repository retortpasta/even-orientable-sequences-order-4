import { writeFileSync } from 'node:fs';

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="470" viewBox="0 0 960 470" font-family="Inter, Segoe UI, Arial, sans-serif">
  <rect width="960" height="470" fill="#0f172a"/>
  <text x="480" y="34" fill="#f8fafc" font-size="20" font-weight="700" text-anchor="middle">
    Exact Maximum Period of Even-Alphabet Order-4 Orientable Sequences: max |OS_k(4)| = (k^4 - 2k^2 - 3k) / 2
  </text>
  <text x="480" y="56" fill="#94a3b8" font-size="13" text-anchor="middle">
    Exact potential-balance obstruction O >= k(k+3)/2 and matching Eulerian lift construction (Mitchell &amp; Wild gaps closed for all even k >= 4)
  </text>

  <!-- Left panel: Potential function & omitted trail j -->
  <rect x="24" y="76" width="446" height="368" rx="12" fill="#1e293b" stroke="#334155"/>
  <text x="44" y="102" fill="#e2e8f0" font-size="15" font-weight="700">1. Vertex-Class Balance Potential &amp; Omitted Trail j</text>
  <text x="44" y="124" fill="#cbd5e1" font-size="12">Invariant phi(w) = [start in C+] - [end in C+] + [end in C-] - [start in C-] = phi(w^R)</text>
  <text x="44" y="142" fill="#38bdf8" font-size="12">Total over all non-palindromic pairs: sum phi = k(k - 1)  =&gt;  O >= k(k + 3)/2</text>

  <!-- Nodes of omitted trail -->
  <circle cx="88" cy="218" r="28" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/>
  <text x="88" y="215" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">a1a1a1</text>
  <text x="88" y="231" fill="#fecaca" font-size="10" text-anchor="middle">class A (odd)</text>

  <circle cx="196" cy="218" r="28" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
  <text x="196" y="215" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">{a1a1b}</text>
  <text x="196" y="231" fill="#bae6fd" font-size="10" text-anchor="middle">class C</text>

  <circle cx="314" cy="218" r="28" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
  <text x="314" y="215" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">{a1ba2}</text>
  <text x="314" y="231" fill="#e2e8f0" font-size="10" text-anchor="middle">class D/B</text>

  <circle cx="412" cy="218" r="28" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
  <text x="412" y="215" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">{a2a2b}</text>
  <text x="412" y="231" fill="#bae6fd" font-size="10" text-anchor="middle">class C</text>

  <circle cx="250" cy="306" r="28" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/>
  <text x="250" y="303" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">a2a2a2</text>
  <text x="250" y="319" fill="#fecaca" font-size="10" text-anchor="middle">class A (odd)</text>

  <!-- Edges -->
  <line x1="116" y1="218" x2="168" y2="218" stroke="#f87171" stroke-width="3"/>
  <text x="142" y="206" fill="#fca5a5" font-size="11" text-anchor="middle">phi=-1</text>

  <line x1="224" y1="218" x2="286" y2="218" stroke="#4ade80" stroke-width="3"/>
  <text x="255" y="206" fill="#86efac" font-size="11" text-anchor="middle">phi=+1</text>

  <line x1="342" y1="218" x2="384" y2="218" stroke="#4ade80" stroke-width="3"/>
  <text x="363" y="206" fill="#86efac" font-size="11" text-anchor="middle">phi=+1</text>

  <line x1="392" y1="238" x2="274" y2="294" stroke="#f87171" stroke-width="3"/>
  <text x="352" y="280" fill="#fca5a5" font-size="11" text-anchor="middle">phi=-1</text>

  <!-- Direct {aabb} omitted edges -->
  <rect x="44" y="352" width="406" height="76" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="58" y="374" fill="#fde047" font-size="12" font-weight="700">Exact Omission Budget for each j in {0, ..., k/2 - 1}:</text>
  <text x="58" y="394" fill="#cbd5e1" font-size="11.5">- Omit ALL k(k-1)/2 pairs {aabb, bbaa}  (phi = +2 each, total +k(k-1))</text>
  <text x="58" y="412" fill="#cbd5e1" font-size="11.5">- Omit trail {a1a1a1b, a1a1ba2, a2a2ba1, a2a2a2b}  (4 pairs per j, cost +2k)</text>

  <!-- Right panel: Closed gaps table -->
  <rect x="490" y="76" width="446" height="368" rx="12" fill="#1e293b" stroke="#334155"/>
  <text x="510" y="102" fill="#e2e8f0" font-size="15" font-weight="700">2. Closed Open Gaps (Mitchell &amp; Wild 2026 Tables)</text>
  <text x="510" y="124" fill="#94a3b8" font-size="12">arXiv:2507.02526 (Table 6) &amp; arXiv:2603.18646v2 (Table 4)</text>

  <!-- Table header -->
  <rect x="510" y="142" width="406" height="32" rx="6" fill="#334155"/>
  <text x="545" y="163" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">k</text>
  <text x="645" y="163" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">Prior Bounds</text>
  <text x="765" y="163" fill="#4ade80" font-size="12" font-weight="700" text-anchor="middle">Exact Max</text>
  <text x="868" y="163" fill="#38bdf8" font-size="12" font-weight="700" text-anchor="middle">Omitted</text>

  <!-- Rows -->
  <g font-size="13" fill="#e2e8f0">
    <rect x="510" y="180" width="406" height="36" rx="4" fill="#0f172a"/>
    <text x="545" y="203" text-anchor="middle" font-weight="700">4</text>
    <text x="645" y="203" text-anchor="middle" fill="#94a3b8">88 .. (112)</text>
    <text x="765" y="203" text-anchor="middle" fill="#4ade80" font-weight="700">106</text>
    <text x="868" y="203" text-anchor="middle" fill="#38bdf8">14</text>

    <rect x="510" y="222" width="406" height="36" rx="4" fill="#172554" opacity="0.45"/>
    <text x="545" y="245" text-anchor="middle" font-weight="700">6</text>
    <text x="645" y="245" text-anchor="middle" fill="#94a3b8">552 .. (612)</text>
    <text x="765" y="245" text-anchor="middle" fill="#4ade80" font-weight="700">603</text>
    <text x="868" y="245" text-anchor="middle" fill="#38bdf8">27</text>

    <rect x="510" y="264" width="406" height="36" rx="4" fill="#0f172a"/>
    <text x="545" y="287" text-anchor="middle" font-weight="700">8</text>
    <text x="645" y="287" text-anchor="middle" fill="#94a3b8">1872 .. (1984)</text>
    <text x="765" y="287" text-anchor="middle" fill="#4ade80" font-weight="700">1972</text>
    <text x="868" y="287" text-anchor="middle" fill="#38bdf8">44</text>

    <rect x="510" y="306" width="406" height="36" rx="4" fill="#172554" opacity="0.45"/>
    <text x="545" y="329" text-anchor="middle" font-weight="700">10</text>
    <text x="645" y="329" text-anchor="middle" fill="#94a3b8">open</text>
    <text x="765" y="329" text-anchor="middle" fill="#4ade80" font-weight="700">4885</text>
    <text x="868" y="329" text-anchor="middle" fill="#38bdf8">65</text>
  </g>

  <rect x="510" y="352" width="406" height="76" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="524" y="375" fill="#4ade80" font-size="12" font-weight="700">Verified Exact Period-106 Quaternary Witness (k = 4):</text>
  <text x="524" y="395" fill="#cbd5e1" font-size="10.5" font-family="monospace">0000333322221111020203031313212101012323...</text>
  <text x="524" y="413" fill="#94a3b8" font-size="11">All 106 4-tuples + 106 reversals are 212 distinct strings (verify.mjs PASS)</text>
</svg>
`;

writeFileSync(new URL('./diagram.svg', import.meta.url), svg, 'utf8');
console.log('Generated 01 figures/diagram.svg');
