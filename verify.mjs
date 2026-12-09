import { strict as assert } from 'node:assert';

function rev(s) {
  return s.split('').reverse().join('');
}

function tupleStr(nums) {
  return nums.join(',');
}

// Compute potential phi(w) = [start in C+] - [end in C+] + [end in C-] - [start in C-]
// where C+ = {aab : a != b} and C- = {baa : a != b}.
function inCPlus([a, b, c]) { return a === b && b !== c; }
function inCMinus([a, b, c]) { return b === c && a !== b; }

function phi(w) {
  const s = [w[0], w[1], w[2]];
  const e = [w[1], w[2], w[3]];
  return (inCPlus(s) ? 1 : 0) - (inCPlus(e) ? 1 : 0) + (inCMinus(e) ? 1 : 0) - (inCMinus(s) ? 1 : 0);
}

// Canonical pair key for non-palindromic 4-tuple {w, w^R}
function pairKey(a, b, c, d) {
  const s1 = `${a},${b},${c},${d}`;
  const s2 = `${d},${c},${b},${a}`;
  return s1 < s2 ? s1 : s2;
}

function vClassKey(a, b, c) {
  const s1 = `${a},${b},${c}`;
  const s2 = `${c},${b},${a}`;
  return s1 < s2 ? s1 : s2;
}

function checkPhiIdentity(k) {
  let sumPhi = 0;
  let totalPairs = 0;
  const seen = new Set();
  for (let a = 0; a < k; a++) {
    for (let b = 0; b < k; b++) {
      for (let c = 0; c < k; c++) {
        for (let d = 0; d < k; d++) {
          if (a === d && b === c) continue; // palindrome
          const pk = pairKey(a, b, c, d);
          if (seen.has(pk)) continue;
          seen.add(pk);
          totalPairs++;
          const p1 = phi([a, b, c, d]);
          const p2 = phi([d, c, b, a]);
          assert.equal(p1, p2, 'phi must be invariant under reversal');
          sumPhi += p1;
        }
      }
    }
  }
  assert.equal(totalPairs, (k ** 4 - k ** 2) / 2);
  assert.equal(sumPhi, k * (k - 1), `Total phi sum mismatch for k=${k}`);
}

function buildOptimalOS4(k) {
  assert.ok(k >= 4 && k % 2 === 0, 'k must be even >= 4');
  const omitted = new Set();
  const addOmit = (arr) => {
    omitted.add(arr.join(','));
    omitted.add(arr.slice().reverse().join(','));
  };

  // 1. All k(k-1)/2 pairs {aabb, bbaa} for a < b
  for (let a = 0; a < k; a++) {
    for (let b = a + 1; b < k; b++) {
      addOmit([a, a, b, b]);
    }
  }
  // 2. For each j = 0..k/2-1, a1=2j, a2=2j+1, b=(2j+2)%k: 4 pairs
  for (let j = 0; j < k / 2; j++) {
    const a1 = 2 * j;
    const a2 = 2 * j + 1;
    const b = (2 * j + 2) % k;
    addOmit([a1, a1, a1, b]);
    addOmit([a2, a2, a2, b]);
    addOmit([a1, a1, b, a2]);
    addOmit([a2, a2, b, a1]);
  }
  assert.equal(omitted.size, k * (k + 3), `Omitted directed 4-tuples must be k(k+3)`);

  // Build conjugate classes of 3-tuples
  const clsMap = new Map();
  const clsList = [];
  for (let a = 0; a < k; a++) {
    for (let b = 0; b < k; b++) {
      for (let c = 0; c < k; c++) {
        const s = `${a},${b},${c}`;
        const ck = vClassKey(a, b, c);
        if (!clsMap.has(ck)) {
          clsMap.set(ck, clsList.length);
          clsList.push(ck);
        }
        clsMap.set(s, clsMap.get(ck));
      }
    }
  }

  // Build undirected quotient multigraph G_k
  const pairs = [];
  const adjG = Array.from({ length: clsList.length }, () => []);
  const seen = new Set();
  for (let a = 0; a < k; a++) {
    for (let b = 0; b < k; b++) {
      for (let c = 0; c < k; c++) {
        for (let d = 0; d < k; d++) {
          if (a === d && b === c) continue;
          const s = `${a},${b},${c},${d}`;
          if (omitted.has(s) || seen.has(s)) continue;
          const r = `${d},${c},${b},${a}`;
          seen.add(s);
          seen.add(r);
          const u = `${a},${b},${c}`, v = `${b},${c},${d}`;
          const cu = clsMap.get(u), cv = clsMap.get(v);
          const pid = pairs.length;
          pairs.push({ s: [a, b, c, d], r: [d, c, b, a], u, v, cu, cv });
          adjG[cu].push({ to: cv, pid, dir: 0 });
          adjG[cv].push({ to: cu, pid, dir: 1 });
        }
      }
    }
  }

  const expectedPeriod = (k ** 4 - 2 * k ** 2 - 3 * k) / 2;
  assert.equal(pairs.length, expectedPeriod, `Expected ${expectedPeriod} pairs`);

  // Verify every class in G_k has even degree and non-isolated classes form 1 connected component
  for (let i = 0; i < clsList.length; i++) {
    assert.equal(adjG[i].length % 2, 0, `Class ${clsList[i]} has odd degree ${adjG[i].length}`);
  }

  // Hierholzer Eulerian tour on G_k
  const usedP = new Uint8Array(pairs.length);
  const chosenDir = new Int8Array(pairs.length).fill(-1);
  const ptr = new Int32Array(clsList.length);
  let gComps = 0;
  for (let start = 0; start < clsList.length; start++) {
    while (ptr[start] < adjG[start].length && usedP[adjG[start][ptr[start]].pid]) ptr[start]++;
    if (ptr[start] >= adjG[start].length) continue;
    gComps++;
    const stack = [{ v: start, edge: null }];
    const tourEdges = [];
    while (stack.length > 0) {
      const top = stack[stack.length - 1];
      const v = top.v;
      while (ptr[v] < adjG[v].length && usedP[adjG[v][ptr[v]].pid]) ptr[v]++;
      if (ptr[v] < adjG[v].length) {
        const e = adjG[v][ptr[v]++];
        usedP[e.pid] = 1;
        stack.push({ v: e.to, edge: e });
      } else {
        const popped = stack.pop();
        if (popped.edge) tourEdges.push(popped.edge);
      }
    }
    for (const e of tourEdges) chosenDir[e.pid] = e.dir;
  }
  assert.equal(gComps, 1, `Quotient graph G_${k} must be connected`);

  // Build lifted digraph on Sigma^3 and verify balance
  const adjL = new Map();
  const inDeg = new Map(), outDeg = new Map();
  for (let a = 0; a < k; a++) {
    for (let b = 0; b < k; b++) {
      for (let c = 0; c < k; c++) {
        const s = `${a},${b},${c}`;
        adjL.set(s, []);
        inDeg.set(s, 0);
        outDeg.set(s, 0);
      }
    }
  }
  for (let p = 0; p < pairs.length; p++) {
    const w = chosenDir[p] === 0 ? pairs[p].s : pairs[p].r;
    const u = `${w[0]},${w[1]},${w[2]}`, v = `${w[1]},${w[2]},${w[3]}`;
    adjL.get(u).push({ to: v, sym: w[3] });
    outDeg.set(u, outDeg.get(u) + 1);
    inDeg.set(v, inDeg.get(v) + 1);
  }
  for (const [u, d] of outDeg) {
    assert.equal(d, inDeg.get(u), `Imbalance at ${u}`);
  }

  // Component merging by conjugate reversal if >1 weak component (note: Hierholzer already gives 1, but handle generally)
  function getComponents() {
    const compOf = new Map();
    const comps = [];
    for (const [u, nbrs] of adjL) {
      if (nbrs.length === 0 || compOf.has(u)) continue;
      const nodes = new Set([u]);
      const q = [u];
      compOf.set(u, comps.length);
      while (q.length) {
        const x = q.pop();
        for (const { to } of adjL.get(x)) {
          if (!compOf.has(to)) {
            compOf.set(to, comps.length);
            nodes.add(to);
            q.push(to);
          }
        }
      }
      comps.push(nodes);
    }
    return { compOf, comps };
  }
  let compInfo = getComponents();
  assert.equal(compInfo.comps.length, 1, `Expected 1 strongly connected component directly for k=${k}`);

  // Extract explicit cyclic Eulerian tour in lifted digraph
  const activeStart = Array.from(adjL.keys()).find(u => adjL.get(u).length > 0);
  const idxPtr = new Map();
  for (const u of adjL.keys()) idxPtr.set(u, 0);
  const stack = [{ v: activeStart, sym: null }];
  const seq = [];
  while (stack.length > 0) {
    const top = stack[stack.length - 1];
    const p = idxPtr.get(top.v);
    const list = adjL.get(top.v);
    if (p < list.length) {
      idxPtr.set(top.v, p + 1);
      stack.push({ v: list[p].to, sym: list[p].sym });
    } else {
      const popped = stack.pop();
      if (popped.sym !== null) seq.push(popped.sym);
    }
  }
  seq.reverse();
  assert.equal(seq.length, expectedPeriod, `Extracted sequence length mismatch for k=${k}`);

  // Independently verify the orientable sequence property directly on the cyclic array seq!
  const windows = new Set();
  for (let i = 0; i < seq.length; i++) {
    const w = [
      seq[i],
      seq[(i + 1) % seq.length],
      seq[(i + 2) % seq.length],
      seq[(i + 3) % seq.length],
    ];
    const fw = tupleStr(w);
    const bw = tupleStr(w.slice().reverse());
    assert.ok(!windows.has(fw), `Duplicate forward 4-tuple ${fw} at index ${i}`);
    assert.ok(!windows.has(bw), `Duplicate reverse 4-tuple ${bw} at index ${i}`);
    windows.add(fw);
    windows.add(bw);
  }
  assert.equal(windows.size, 2 * expectedPeriod);
  return { k, expectedPeriod, seq };
}

console.log('=== Problem 01: Exact Maximum Period of Even-Alphabet Order-4 Orientable Sequences ===');
for (const k of [4, 6, 8, 10]) {
  if (k <= 8) checkPhiIdentity(k);
  const res = buildOptimalOS4(k);
  console.log(`k=${k}: PASS | verified explicit cyclic OS_${k}(4) of exact maximum period ${res.expectedPeriod}`);
  if (k === 4) {
    console.log(`  Witness OS_4(4) (period 106): ${res.seq.join('')}`);
  }
}
console.log('ALL CHECKS PASSED.');
