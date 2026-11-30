// Exam mid25 (Exams/MidTermExams/mid25sol.pdf): every official answer, compared with
// what the page's visualizations compute. `key` is the answer key in past-exams/mid25/mid25.js;
// the open questions (2.1–2.6, 3) have no key, so their official answers are copied here from the PDF.
module.exports = ({ eq, L, G, A, key }) => {
const ids = k => G[k].nodes.map(n => n[0]);
const we = k => G[k].edges.map(([a, b], i) => [a, b, G[k].weights[i]]);
const last = frames => frames[frames.length - 1];

// ---- 1.1: deg(v) = 2, v has one child in the DFS(v) tree → v is on a cycle
const g11 = G['2025E11'], d11 = L.dfsRun(g11.lists, 'v');
eq('1.1 the added graph: deg(v) = 2, v has 1 child in DFS(v)', [L.degrees(ids('2025E11'), g11.edges).v, d11.tree.filter(([a]) => a === 'v').length], [2, 1]);
eq('1.1 the lists match the edges', Object.entries(g11.lists).every(([v, l]) => l.length === L.degrees(ids('2025E11'), g11.edges)[v] && l.every(u => g11.edges.some(([a, b]) => (a === v && b === u) || (a === u && b === v)))), true);
eq('1.1 a path from a to b avoiding v (so v is on a cycle)', L.pathBetween(['a', 'b', 'c', 'd', 'e'], g11.edges.filter(e => !e.includes('v')), 'a', 'b') !== null, true);
eq('1.1 a cycle without v (option 2 fails): b–d–e', !!L.undirectedCycle(['b', 'd', 'e'], g11.edges.filter(e => !e.includes('v') && !e.includes('a') && !e.includes('c'))), true);
const f11 = last(A.dfs.build('x25a').frames);
const norm = es => es.map(e => e.slice().sort().join('-')).sort();
eq('1.1 the animation builds the same tree', norm(f11.result.order.map(x => x.split('>'))), norm(d11.tree));
eq('1.1 key = option 1 (on a cycle)', key['x25-11'], 0);

// ---- 1.2: complete bipartite K(a,b), 1 < a < b: BFS from either side has a + b − 2 leaves
const leaves = (a, b, side) => { const k = L.completeBipartite(a, b), r = L.bfsRun(k.lists, side === 1 ? k.V1[0] : k.V2[0]); return L.leavesOf(k.ids, r.tree).length; };
const sizes = [[2, 3], [2, 4], [3, 4], [3, 5], [4, 7]];
eq('1.2 L1 = L2 = a + b − 2 for K(2,3), K(2,4), K(3,4), K(3,5), K(4,7)', sizes.map(([a, b]) => [leaves(a, b, 1), leaves(a, b, 2)]), sizes.map(([a, b]) => [a + b - 2, a + b - 2]));
eq('1.2 the premise |V1| > 1 is needed: K(1,3) from v1 has 3 leaves, from v2 has 2', [leaves(1, 3, 1), leaves(1, 3, 2)], [3, 2]);
eq('1.2 key = option 3 (L1 = L2)', key['x25-12'], 2);

// ---- 1.3: DFS on G(2,4) from 011, lexicographic lists
const g13 = G['2025E13'], l13 = Object.fromEntries(ids('2025E13').map(v => [v, g13.edges.filter(([a]) => a === v).map(([, b]) => b).sort()]));
const d13 = L.dfsRun(l13, '011');
eq('1.3 G(2,4): 8 vertices, 16 edges, two self-loops', [ids('2025E13').length, g13.edges.length, g13.edges.filter(([a, b]) => a === b).length], [8, 16, 2]);
eq('1.3 marking order', d13.order.join(' '), '011 110 100 000 001 010 101 111');
eq('1.3 the root has two children: 110 and 111', d13.tree.filter(([a]) => a === '011').map(([, b]) => b), ['110', '111']);
eq('1.3 100 is marked after 110 (option 1 false)', d13.order.indexOf('100') > d13.order.indexOf('110'), true);
eq('1.3 the edges into 111: from 011 and the self-loop', g13.edges.filter(([, b]) => b === '111').map(([a]) => a).sort(), ['011', '111']);
const f13 = last(A.dfsDirected.build('x25a').frames);
eq('1.3 the animation: one tree, the same tree edges', f13.result.order, d13.tree.map(([a, b]) => `(${a},${b})`));
eq('1.3 key = option 2 (two children)', key['x25-13'], 1);

// ---- 1.4: Bellman-Ford, v.π = u, w, u
const r14 = L.bellmanFordRun(ids('2025E14'), we('2025E14'), 's', false);
const piSeq = []; { const d = {}, pi = {}; ids('2025E14').forEach(v => { d[v] = v === 's' ? 0 : Infinity; }); r14.sweeps.forEach(() => we('2025E14').forEach(([a, b, w]) => { if (d[a] + w < d[b]) { d[b] = d[a] + w; pi[b] = a; if (b === 'v') piSeq.push(a); } })); }
eq('1.4 the added graph: v.π goes u, w, u', piSeq, ['u', 'w', 'u']);
eq('1.4 no edge between u and w (option 1 false)', G['2025E14'].edges.some(([a, b]) => (a === 'u' && b === 'w') || (a === 'w' && b === 'u')), false);
eq('1.4 two paths from s to u: s-u and s-a-u', L.allShortestPaths(ids('2025E14'), we('2025E14'), 's', 'u').map(p => p.join('-')).concat(G['2025E14'].edges.some(([a, b]) => a === 's' && b === 'u') ? ['s-u'] : []).sort(), ['s-a-u', 's-u']);
eq('1.4 the animation counts 3 decreases of v.d', last(A.bellmanFord.build('x25a', 'full').frames).vars.find(x => /went down/.test(x)), 'v.d went down 3 times');
eq('1.4 key = option 2 (two paths to u)', key['x25-14'], 1);

// ---- 2.1: flip one edge
const g2 = G['2025E2'], i2 = ids('2025E2');
const flip = k => g2.edges.map(([a, b]) => (`${a}${b}` === k ? [b, a] : [a, b]));
const eulerFlips = g2.edges.map(([a, b]) => `${a}${b}`).filter(k => L.eulerStatus(i2, flip(k), true).kind !== 'none');
const topo3 = g2.edges.map(([a, b]) => `${a}${b}`).filter(k => L.topoOrders(i2, flip(k)).length === 3);
eq('2.1 the only flip that gives an Euler path: SA (official)', eulerFlips, ['SA']);
eq('2.1 the official path ASCDABEDB uses every edge once', L.eulerWalkCheck(flip('SA'), 'ASCDABEDB'.split(''), true).ok, true);
const paths = []; (function go(v, used, p) { if (used.length === 8) { paths.push(p); return; } flip('SA').forEach(([a, b], i) => { if (!used.includes(i) && a === v) go(b, [...used, i], p + b); }); })('A', [], 'A');
eq('2.1 there are 3 Euler paths, the official one among them', [paths.length, paths.includes('ASCDABEDB')], [3, true]);
eq('2.1 the only flip that gives 3 topological sorts: BE (official)', topo3, ['BE']);
eq('2.1 the three sorts are the official SECDAB, SCEDAB, ESCDAB', L.topoOrders(i2, flip('BE')).sort(), ['ESCDAB', 'SCEDAB', 'SECDAB']);

// ---- 2.2: DFS(D), then S, then lexicographic
const l2 = Object.fromEntries(i2.map(v => [v, g2.edges.filter(([a]) => a === v).map(([, b]) => b).sort()]));
const forest = L.dfsForest(['D', 'S', 'A', 'B', 'C', 'E'], l2);
eq('2.2 the forest equals the official drawing', forest.flatMap(t => t.edges.map(e => e.join('>'))).sort(), G['2025E22'].edges.map(e => e.join('>')).sort());
eq('2.2 two trees, rooted at D and S', forest.map(t => t.root), ['D', 'S']);
eq('2.2 the animation finds the same tree edges', last(A.dfsDirected.build('x25b').frames).result.order.sort(), forest.flatMap(t => t.edges.map(([a, b]) => `(${a},${b})`)).sort());

// ---- 2.3: the Dijkstra table
const r23 = L.dijkstraRun(ids('2025E23'), we('2025E23'), 'S');
const fmt = x => (x === Infinity ? '∞' : String(x));
eq('2.3 the order out of the queue: S C D A B E (official)', r23.order.join(' '), 'S C D A B E');
eq('2.3 every row of the official table', r23.steps.map(s => ['S', 'A', 'B', 'C', 'D', 'E'].map(v => fmt(s.d[v])).join(' ')), [
  '0 16 ∞ 8 ∞ ∞', '0 16 ∞ 8 10 ∞', '0 11 19 8 10 ∞', '0 11 14 8 10 ∞', '0 11 14 8 10 20', '0 11 14 8 10 20']);
eq('2.3 v.p: null D A S C B (official)', ['S', 'A', 'B', 'C', 'D', 'E'].map(v => r23.pi[v] || 'null').join(' '), 'null D A S C B');
eq('2.3 the animation ends with the same d', last(A.dijkstra.build('x25a', 'pq').frames).result.order, ids('2025E23').map(v => `${v}:${fmt(r23.d[v])}`));

// ---- 2.4: Floyd-Warshall blanks
const g24 = G['2025E24'], i24 = ids('2025E24');
eq('2.4 vertex order 1..5 in the matrix', i24.join(), '1,2,3,4,5');
const fwWith = (a, b) => { const w = g24.weights.slice(); w[g24.edges.findIndex(e => e.join('>') === '1>3')] = a; w[g24.edges.findIndex(e => e.join('>') === '5>4')] = b;
  const r = L.floydWarshall(i24, g24.edges.map(([x, y], i) => [x, y, w[i]])), d = k => r.steps[k][1][2];
  return { d1: d(1), d4: d(4), d5: d(5), neg: i24.some((_, x) => r.d[x][x] < 0) }; };
const ok24 = (a, b) => { const r = fwWith(a, b); return r.d5 < r.d4 && r.d4 < r.d1 && !r.neg; };
eq('2.4 the official answer 100, 1: δ¹, δ⁴, δ⁵ = 98, 8, 6, no negative cycle', fwWith(100, 1), { d1: 98, d4: 8, d5: 6, neg: false });
const good = []; for (let a = -20; a <= 200; a++) for (let b = -20; b <= 20; b++) if (ok24(a, b)) good.push([a, b]);
const aMin = Math.min(...good.map(x => x[0])), bMin = Math.min(...good.map(x => x[1])), bMax = Math.max(...good.map(x => x[1]));
eq('2.4 whole numbers that work: w(1,3) ≥ 11, −4 ≤ w(5,4) ≤ 2 (the page says so)', [aMin, bMin, bMax], [11, -4, 2]);
eq('2.4 they form a box: every such pair works', good.length, (200 - aMin + 1) * (bMax - bMin + 1));
eq('2.4 the solution\'s condition −2+1+w(5,4)+6 < 8 < −2+w(1,3), plus w(5,4) ≥ −4, is the same set', good.every(([a, b]) => -2 + 1 + b + 6 < 8 && 8 < -2 + a && b >= -4) && (() => { for (let a = -20; a <= 200; a++) for (let b = -20; b <= 20; b++) if (-2 + 1 + b + 6 < 8 && 8 < -2 + a && b >= -4 && !ok24(a, b)) return false; return true; })(), true);
eq('2.4 the cycle 1-5-4-3-2-1 has weight 4 + w(5,4)', 1 + 6 - 1 - 2, 4);

// ---- 2.5: the tournament
const t5 = G['2025E25a'], i5 = ids('2025E25a');
eq('2.5 the added graph is a tournament with the source v1', [i5.every((a, x) => i5.every((b, y) => x === y || (t5.edges.filter(([p, q]) => (p === a && q === b) || (p === b && q === a)).length === 1))), t5.edges.some(([, b]) => b === 'v1')], [true, false]);
eq('2.5 v1→v2→v3→v4→v5 is a Hamiltonian path of weight-1 edges', ['v1>v2', 'v2>v3', 'v3>v4', 'v4>v5'].every(k => t5.weights[t5.edges.findIndex(e => e.join('>') === k)] === 1), true);
eq('2.5 every other edge has weight W = 6 > n = 5', t5.weights.filter(w => w !== 1).every(w => w === 6) && t5.weights.filter(w => w === 6).length === 6, true);
const sweepFinal = k => { const r = L.bellmanFordRun(ids(k), we(k), 'v1', false), fin = r.d; return ids(k).map(v => 1 + r.sweeps.findIndex(s => s.d[v] === fin[v])); };
eq('2.5 the solution\'s order: v2..v5 final in sweeps 1, 2, 3, 4 = n − 1', sweepFinal('2025E25a'), [1, 1, 2, 3, 4]);
eq('2.5 along the path: all final in sweep 1', sweepFinal('2025E25b'), [1, 1, 1, 1, 1]);
const r5 = L.bellmanFordRun(i5, we('2025E25a'), 'v1', false);
eq('2.5 note: in sweep 1 not only v2 is updated (v3, v4, v5 get W = 6)', [r5.sweeps[0].changed.slice().sort(), r5.sweeps[0].d.v5], [['v2', 'v3', 'v4', 'v5'], 6]);
eq('2.5 the animation (stop mode): 4 sweeps, and 2 along the path', [last(A.bellmanFord.build('x25b', 'stop').frames).sweeps, last(A.bellmanFord.build('x25c', 'stop').frames).sweeps], [4, 2]);

// ---- 2.6: minimal graph with an Euler path and the BFS tree
const V6 = ['s', 'a', 'b', 'c', 'd'], all6 = V6.flatMap((x, i) => V6.slice(i + 1).map(y => [x, y])), tree6 = G['2025E26'].tree;
const okGraph = es => { const lists = Object.fromEntries(V6.map(v => [v, es.filter(e => e.includes(v)).map(e => (e[0] === v ? e[1] : e[0])).sort()]));
  const t = L.bfsRun(lists, 's').tree; return L.eulerStatus(V6, es, false).kind !== 'none' && L.sameTree(t, tree6); };
let min6 = Infinity, sols = [];
for (let m = 0; m < 1 << all6.length; m++) { const es = all6.filter((_, i) => m >> i & 1); if (!okGraph(es)) continue; if (es.length < min6) { min6 = es.length; sols = []; } if (es.length === min6) sols.push(es.filter(e => !tree6.some(t => t[0] === e[0] && t[1] === e[1])).map(e => e.join('')).join()); }
eq('2.6 the minimum is 5 edges, the tree plus one of bc, bd, cd (official note)', [min6, sols.sort()], [5, ['bc', 'bd', 'cd']]);
eq('2.6 the official graph: odd vertices s and d; Euler path s-b-c-s-a-d', [L.oddVertices(V6, G['2025E26'].edges).sort(), L.eulerWalkCheck(G['2025E26'].edges, 's-b-c-s-a-d'.split('-'), false).ok], [['d', 's'], true]);
eq('2.6 the tree alone has four odd vertices', L.oddVertices(V6, tree6).sort(), ['b', 'c', 'd', 's']);

// ---- 3: upgrade one edge of F
const g3 = G['2025E3'], i3 = ids('2025E3'), w3 = we('2025E3');
const brute = L.upgradeBrute(i3, w3, g3.F, 's', 't').map(x => [x.edge ? x.edge.join('') : 'none', x.d]);
eq('3 the example: no upgrade 7, (s,a) 6, (a,t) 5 (as the question says)', brute, [['none', 7], ['sa', 6], ['at', 5]]);
const cp = L.upgradeByCopies(i3, w3, g3.F, 's', 't');
eq('3 two copies: d(s1,t1) = 7, d(s1,t2) = 5, the edge (a,t)', [cp.d1, cp.d2, cp.edge], [7, 5, ['a', 't']]);
const vl = L.upgradeByValues(i3, w3, g3.F, 's', 't');
eq('3 the other algorithm: val(s,a) = 6, val(a,t) = 5, d(s,t) = 7, the edge (a,t)', [vl.vals.map(x => x.val), vl.dst, vl.edge], [[6, 5], 7, ['a', 't']]);
const gp = G['2025E3′'];
eq('3 G′: |V′| = 2|V|, |E′| = 2|E| + |F| (not ≤ 2|E|: see the note)', [gp.nodes.length, gp.edges.length], [2 * i3.length, 2 * w3.length + g3.F.length]);
eq('3 the animation on G′ ends with t1 = 7, t2 = 5', last(A.dijkstra.build('x25b', 'pq').frames).result.order.filter(x => /^t/.test(x)), ['t1:7', 't2:5']);
// random graphs: both algorithms agree with brute force
let agree = true;
for (let t = 0; t < 300; t++) {
  const n = 4 + (t % 4), v = Array.from({ length: n }, (_, i) => 'abcdefgh'[i]), es = [];
  v.forEach(x => v.forEach(y => { if (x !== y && Math.random() < 0.4) es.push([x, y, 1 + Math.floor(Math.random() * 9)]); }));
  const F = es.filter(() => Math.random() < 0.4).map(([x, y]) => [x, y]);
  const best = Math.min(...L.upgradeBrute(v, es, F, 'a', v[n - 1]).map(x => x.d));
  const c = L.upgradeByCopies(v, es, F, 'a', v[n - 1]), w = L.upgradeByValues(v, es, F, 'a', v[n - 1]);
  if (Math.min(c.d1, c.d2) !== best || Math.min(w.dst, ...w.vals.map(x => x.val)) !== best) agree = false;
}
eq('3 300 random graphs: both algorithms give the brute-force optimum', agree, true);
};
