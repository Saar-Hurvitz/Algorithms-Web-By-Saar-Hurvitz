// Exam mid22 (Exams/MidTermExams/mid22sol.pdf, 12.12.22): every official answer, compared with
// what the page's visualizations compute. `key` is the answer key of the multiple-choice items
// (2.5a and question 4) in past-exams/mid22/mid22.js; the open answers are copied here from the PDF.
module.exports = ({ eq, L, G, A, key }) => {
const ids = k => G[k].nodes.map(n => n[0]);
const we = k => G[k].edges.map(([a, b], i) => [a, b, G[k].weights[i]]);
const last = frames => frames[frames.length - 1];
const perms = a => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));
const fmt = x => (x === Infinity ? '∞' : String(x));
const V = ['a', 'b', 'c', 'd', 'e'];
const pairs5 = V.flatMap((x, i) => V.slice(i + 1).map(y => [x, y]));
/* a deterministic random number generator, so a failure can be reproduced */
let seed = 22; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const ri = n => Math.floor(rnd() * n);

// ---- 1.1: every BFS(b) tree has 3 leaves; an Euler path from b; no Hamiltonian path from b
const e11 = G['2022E11'].edges;
eq('1.1 the official graph: b-c, b-d, b-a, c-e, e-d', e11.map(e => e.join('-')).sort(), ['b-a', 'b-c', 'b-d', 'c-e', 'e-d']);
eq('1.1 connected and simple', [L.components(V, e11, false).length, new Set(e11.map(e => e.slice().sort().join())).size], [1, 5]);
eq('1.1 BFS(b) leaves over every list order: always 3 (all orders, brute force)', [...new Set(L.allListOrders(V, e11).map(l => L.leavesOf(V, L.bfsRun(l, 'b').tree).length))], [3]);
eq('1.1 the same from the widget\'s method', L.bfsLeafCounts(V, e11, 'b'), [3]);
eq('1.1 official: a, e and one of c, d are the leaves', L.bfsAllRunTrees(V, e11, 'b').map(t => L.leavesOf(V, t).sort().join('')).sort(), ['ace', 'ade']);
eq('1.1 official: b and a are the only odd vertices; an Euler path from b', [L.oddVertices(V, e11).sort(), L.eulerPathFrom(V, e11, 'b')], [['a', 'b'], true]);
eq('1.1 no Hamiltonian path from b (exhaustive search)', L.hamiltonianPathFrom(V, e11, 'b'), null);
const ham11 = perms(V).filter(p => p.every((v, i) => i === 0 || e11.some(e => e.includes(v) && e.includes(p[i - 1])))).map(p => p.join('')).sort();
eq('1.1 note: the Hamiltonian paths are abced, abdec and their reverses', ham11, ['abced', 'abdec', 'cedba', 'decba']);
const bfsAnim = last(A.bfs.build('x22').frames).result.order.map(x => x.replace(/[(){}]/g, '').split(/[,>]/).join('')).sort();
eq('1.1 the animation builds the alphabetical-lists tree', bfsAnim, L.bfsRun({ a: ['b'], b: ['a', 'c', 'd'], c: ['b', 'e'], d: ['b', 'e'], e: ['c', 'd'] }, 'b').tree.map(e => e.join('')).sort());
let ok11 = 0;
for (let m = 0; m < 1 << pairs5.length; m++) {
  const E = pairs5.filter((_, i) => m >> i & 1);
  if (L.components(V, E, false).length !== 1) continue;
  const c = L.bfsLeafCounts(V, E, 'b');
  if (c.length === 1 && c[0] === 3 && L.eulerPathFrom(V, E, 'b') && !L.hamiltonianPathFrom(V, E, 'b')) ok11++;
}
eq('1.1 all 1024 graphs on 5 vertices: 52 satisfy (a)–(c), the official one among them', ok11, 52);
eq('1.1 bfsAllRunTrees gives the same trees as every list order (official graph and K5 minus two edges)',
  [e11, pairs5.slice(2)].map(E => L.bfsAllRunTrees(V, E, 'b').length === L.allBfsTrees(V, E, 'b').length), [true, true]);

// ---- 1.2: 5 edges, out-degree(a) = 2 in every DFS(a), out-degree(b) = 2 in every DFS(b)
const e12 = G['2022E12'].edges;
eq('1.2 the official graph: a-b, b-c, a-d, a-e, e-d (5 edges)', [e12.map(e => e.join('-')).sort(), e12.length], [['a-b', 'a-d', 'a-e', 'b-c', 'e-d'], 5]);
const kidsAll = r => [...new Set(L.allListOrders(V, e12).map(l => L.dfsRun(l, r).tree.filter(([x]) => x === r).length))];
eq('1.2 out-degree of the root over every list order: a 2, b 2 (brute force)', [kidsAll('a'), kidsAll('b')], [[2], [2]]);
eq('1.2 the same from the widget\'s method', [L.dfsRootChildCounts(V, e12, 'a'), L.dfsRootChildCounts(V, e12, 'b')], [[2], [2]]);
eq('1.2 official: removing a or b leaves two components', ['a', 'b'].map(v => L.components(V.filter(x => x !== v), e12.filter(e => !e.includes(v)), false).length), [2, 2]);
/* the frames name an undirected tree edge by its stored orientation, so count the edges at the root */
const kidsAnim = p => last(A.dfs.build(p).frames).result.order.map(x => x.split('>')).filter(e => e.includes(A.dfs.presets[p].start)).length;
eq('1.2 the two animations: the root has 2 children in both', [kidsAnim('x22a'), kidsAnim('x22b')], [2, 2]);
/* the ⚠️ note: the number of children of the root = the number of components of G − root */
let rootRule = true;
for (let m = 0; m < 1 << pairs5.length; m++) {
  const E = pairs5.filter((_, i) => m >> i & 1);
  if (L.components(V, E, false).length !== 1) continue;
  const comps = L.components(['b', 'c', 'd', 'e'], E.filter(e => !e.includes('a')), false).length;
  if (L.dfsRootChildCounts(V, E, 'a').join() !== String(comps)) rootRule = false;
}
eq('1.2 note: on every connected graph on 5 vertices, DFS(a) gives a as many children as G − a has components', rootRule, true);

// ---- 1.3: no such graph
const g13 = G['2022E13'], i13 = ids('2022E13'), w13 = we('2022E13');
const sp13 = L.allShortestPaths(i13, w13, 'a', 'e'), r13 = L.dijkstraRun(i13, w13, 'a');
eq('1.3 the added example: (b) holds, two shortest paths a-b-e, a-c-e of weight 8', [sp13.map(p => p.join('')).sort(), r13.d.e, g13.weights[g13.edges.findIndex(e => e.join('') === 'be')], g13.weights[g13.edges.findIndex(e => e.join('') === 'ce')]], [['abe', 'ace'], 8, 5, 8]);
eq('1.3 Dijkstra(a): c leaves Q before b, and e.π = c', [r13.order.indexOf('c') < r13.order.indexOf('b'), r13.pi.e], [true, 'c']);
eq('1.3 the animation ends with e.π = c (the tree edge c>e)', last(A.dijkstra.build('x22a', 'pq').frames).tree.includes('c>e'), true);
let found13 = 0, bad13 = 0;
for (let t = 0; t < 60000; t++) {
  const E = []; for (const u of V) for (const v of V) if (u !== v && rnd() < 0.35) E.push([u, v, ri(9)]);
  const be = E.find(e => e[0] === 'b' && e[1] === 'e'), ce = E.find(e => e[0] === 'c' && e[1] === 'e');
  if (!be || !ce) continue; be[2] = 5; ce[2] = 8;
  const ps = L.allShortestPaths(V, E, 'a', 'e');
  if (ps.length !== 2 || ps.map(p => p[p.length - 2]).sort().join() !== 'b,c') continue;
  found13++; if (L.dijkstraRun(V, E, 'a').pi.e === 'b') bad13++;
}
eq('1.3 random graphs with (a) and (b): e.π is never b', [found13 > 50, bad13], [true, 0]);
/* the widget: every w(a,b), w(a,c) in 0..8 */
const piSet = new Set();
for (let x = 0; x <= 8; x++) for (let y = 0; y <= 8; y++) {
  const w = w13.map(e => (e[0] + e[1] === 'ab' ? [e[0], e[1], x] : e[0] + e[1] === 'ac' ? [e[0], e[1], y] : e));
  const ps = L.allShortestPaths(i13, w, 'a', 'e');
  if (ps.length === 2 && ps.map(p => p[p.length - 2]).sort().join() === 'b,c') piSet.add(L.dijkstraRun(i13, w, 'a').pi.e);
}
eq('1.3 the widget: over every slider setting where (b) holds, e.π is c', [...piSet], ['c']);

// ---- Question 2: the exam's graph
const i2 = ids('2022E2'), w2 = we('2022E2');
eq('2 the exam\'s graph, edges in the sweep order SC, CD, CA, AB, BD, SA, BC', w2.map(([a, b, w]) => `${a}${b}:${w}`).join(' '), 'SC:3 CD:2 CA:2 AB:2 BD:10 SA:-6 BC:5');
// 2.1: the table of updating relaxes
const rows21 = [];
{ const d = Object.fromEntries(i2.map(v => [v, v === 'S' ? 0 : Infinity]));
  for (let k = 1; k < i2.length; k++) w2.forEach(([u, v, w]) => { if (d[u] + w < d[v]) { d[v] = d[u] + w; rows21.push(`${u}${v} ${v} ${d[v]} ${k}`); } }); }
eq('2.1 the official table, row by row', rows21, ['SC C 3 1', 'CD D 5 1', 'CA A 5 1', 'AB B 7 1', 'SA A -6 1', 'AB B -4 2', 'BC C 1 2', 'CD D 3 3']);
const bf = L.bellmanFordRun(i2, w2, 'S');
eq('2.1 Bellman-Ford: S 0, A −6, B −4, C 1, D 3; sweep 4 makes no update', [['S', 'A', 'B', 'C', 'D'].map(v => `${v}:${bf.d[v]}`), bf.sweeps.length, bf.sweeps[3].changed.length], [['S:0', 'A:-6', 'B:-4', 'C:1', 'D:3'], 4, 0]);
eq('2.1 the animation ends with the same d', last(A.bellmanFord.build('x22a', 'stop').frames).result.order, i2.map(v => `${v}:${fmt(bf.d[v])}`));
// 2.2: an order correct after one sweep
const named = names => names.map(n => w2.find(([a, b]) => a + b === n));
const off22 = named(['SA', 'AB', 'BC', 'CD', 'SC', 'CA', 'BD']);
eq('2.2 the official order (the free edges last): every d right after sweep 1', i2.every(v => L.bellmanFordRun(i2, off22, 'S').sweeps[0].d[v] === bf.d[v]), true);
let good = 0, chain = 0, both = 0;
perms(w2).forEach(o => {
  const r = L.bellmanFordRun(i2, o, 'S'), okk = i2.every(v => r.sweeps[0].d[v] === bf.d[v]);
  const at = n => o.findIndex(([a, b]) => a + b === n), ch = at('SA') < at('AB') && at('AB') < at('BC') && at('BC') < at('CD');
  if (okk) good++; if (ch) chain++; if (okk && ch) both++;
});
eq('2.2 all 5040 orders: right after sweep 1 exactly when SA < AB < BC < CD (210 orders)', [good, chain, both], [210, 210, 210]);
eq('2.2 the widget\'s fewest updating sweeps is 1', L.bellmanFordBestOrder(i2, w2, 'S').updating, 1);
// 2.3: the edges whose removal leaves a DAG
const e2 = G['2022E2'].edges;
eq('2.3 official: AB, BC, CA', e2.filter((_, i) => !L.findCycle(i2, e2.filter((__, j) => j !== i))).map(e => e.join('')).sort(), ['AB', 'BC', 'CA']);
eq('2.3 the only cycle is C → A → B → C', L.findCycle(i2, e2).join(''), 'CABC');
// 2.4: the fewest added edges for a directed Euler cycle, keeping G simple
const cand = i2.flatMap(a => i2.filter(b => b !== a).map(b => [a, b])).filter(([a, b]) => !e2.some(([x, y]) => x === a && y === b));
const sets = k => { const out = []; (function ch(i, s) { if (s.length === k) { if (L.eulerStatus(i2, [...e2, ...s], true).kind === 'cycle') out.push(s.map(e => e.join('')).sort().join(',')); return; } for (let j = i; j < cand.length; j++) ch(j + 1, [...s, cand[j]]); })(0, []); return out; };
eq('2.4 no set of 0, 1 or 2 edges works; the only set of 3 is AS, DB, DS', [sets(0).length, sets(1).length, sets(2).length, sets(3)], [0, 0, 0, ['AS,DB,DS']]);
eq('2.4 the lower bound Σ max(0, in − out) = 3 (official x = 3)', L.eulerSurplus(i2, e2), 3);
eq('2.4 official DS, DB, AS: simple, and a directed Euler cycle', [L.eulerStatus(i2, [...e2, ['D', 'S'], ['D', 'B'], ['A', 'S']], true).kind, !!L.eulerTour(i2, [...e2, ['D', 'S'], ['D', 'B'], ['A', 'S']], true)], ['cycle', true]);
// 2.5a: Dijkstra on the exam's graph is right
const dj = L.dijkstraRun(i2, w2, 'S');
eq('2.5a Dijkstra = Bellman-Ford on the exam\'s graph', i2.map(v => dj.d[v]), i2.map(v => bf.d[v]));
eq('2.5a the animation ends with the same d, marked right', [last(A.dijkstra.build('x22b', 'pq').frames).result.order, last(A.dijkstra.build('x22b', 'pq').frames).result.ok], [i2.map(v => `${v}:${fmt(bf.d[v])}`), true]);
eq('2.5a key = כן', key['x22-25a'], 0);
// 2.5b: one negative edge out of s: Dijkstra is right
let okS = 0, totS = 0, badO = 0, totO = 0;
const I5 = ['s', 'x', 'y', 'z', 'w'];
for (let t = 0; t < 40000; t++) {
  const E = []; for (const u of I5) for (const v of I5) if (u !== v && rnd() < 0.4) E.push([u, v, ri(10)]);
  const fromS = E.filter(e => e[0] === 's'), other = E.filter(e => e[0] !== 's');
  const pick = t % 2 ? fromS : other;
  if (!pick.length) continue;
  pick[ri(pick.length)][2] = -1 - ri(10);
  const sp = L.shortestPaths(I5, E, 's'); if (!sp) continue;
  const right = I5.every(v => L.dijkstraRun(I5, E, 's').d[v] === sp.d[v]);
  if (t % 2) { totS++; if (right) okS++; } else { totO++; if (!right) badO++; }
}
eq('2.5b random graphs (quoted on the page): out of s, right / all; elsewhere, wrong / all', [okS, totS, badO, totO], [11863, 11863, 230, 15467]);
const g25 = G['2022E25'], i25 = ids('2022E25');
const v25 = g25.variants.map(vr => { const w = we('2022E25').map(e => (vr.neg && e[0] + '>' + e[1] === vr.neg ? [e[0], e[1], vr.w] : e)); const d = L.dijkstraRun(i25, w, 's').d, t = L.shortestPaths(i25, w, 's').d; return i25.filter(v => d[v] !== t[v]).join(''); });
eq('2.5b the widget\'s graph: wrong vertices per choice (none, s>x, y>x, x>z)', v25, ['', '', 'z', '']);

// ---- 3: the sinkhole, two copies and Dijkstra
const i3 = ids('2022E3'), w3 = we('2022E3'), cp = L.sinkholeByCopies(i3, w3, 's', 'b'), br = L.sinkholeBrute(i3, w3, 's', 'b');
eq('3 the added example: G′ = Dijkstra on two copies equals brute force over every path', ['s', 'a', 'c', 't'].map(v => [cp.d[v], br.d[v]]), [[0, 0], [4, 4], [15, 15], [15, 15]]);
eq('3 the example: c is fastest through b (1 + 10 + 2·2 = 15 < 16), t and a avoid b', [cp.d0.c, cp.d1.c, cp.d0.t, cp.d1.t, cp.d0.a, cp.d1.a], [16, 15, 15, 17, 4, 21]);
eq('3 G′: |V′| = 2|V|, |E′| ≤ 2|E| + 1, and only (b0,b1) leaves b0', [cp.gp.ids.length, cp.gp.wedges.length <= 2 * w3.length + 1, cp.gp.wedges.filter(([a]) => a === 'b0').map(e => e.join(' '))], [10, true, ['b0 b1 10']]);
eq('3 the drawn G′ is built from the same edges', G['2022E3′'].edges.length, cp.gp.wedges.length);
const anim3 = last(A.dijkstra.build('x22c', 'pq').frames).result.order;
eq('3 the animation on G′ ends with d(s0,·) = Dijkstra on G′', anim3, cp.gp.ids.map(v => `${v}:${fmt(cp.run.d[v])}`));
let agree3 = 0;
const I3 = ['s', 'b', 'p', 'q', 'r', 't'];
for (let t = 0; t < 4000; t++) {
  const E = []; for (const u of I3) for (const v of I3) if (u !== v && rnd() < 0.35) E.push([u, v, ri(12)]);
  const a = L.sinkholeByCopies(I3, E, 's', 'b').d, c = L.sinkholeBrute(I3, E, 's', 'b').d;
  if (Object.keys(a).every(v => a[v] === c[v])) agree3++;
}
eq('3 4000 random graphs (quoted on the page): the official algorithm equals brute force', agree3, 4000);

// ---- 4.1: G(2,n): the most edges to remove and stay strongly connected
const most = n => {
  const g = L.deBruijnGraph(2, n), vs = g.vertices || [...new Set(g.edges.flatMap(e => [e.from, e.to]))], es = g.edges.map(e => [e.from, e.to]);
  let best = -1;
  for (let m = 0; m < 1 << es.length; m++) { const k = es.filter((_, i) => m >> i & 1); if (es.length - k.length > best && L.stronglyConnected(vs, k)) best = es.length - k.length; }
  return best;
};
eq('4.1 brute force: n = 2, 3, 4 give 2, 4, 8 = 2^(n−1)', [most(2), most(3), most(4)], [2, 4, 8]);
const hc = n => { const g = G[n === 3 ? '2L29' : '2025E13'], vs = ids(n === 3 ? '2L29' : '2025E13'), c = L.hamiltonianCycle(vs, g.edges, true); return [c.length - 1, L.stronglyConnected(vs, c.slice(1).map((v, i) => [c[i], v])), g.edges.length - (c.length - 1)]; };
eq('4.1 the widget\'s graphs: a Hamiltonian cycle of 2^(n−1) edges, strongly connected, 2^(n−1) removed', [hc(3), hc(4)], [[4, true, 4], [8, true, 8]]);
eq('4.1 key = 2^(n−1)', key['x22-41'], 2);

// ---- 4.2: Floyd-Warshall on a topologically numbered DAG: a drop at c means a < c < b
let drops = 0, viol = 0;
for (let t = 0; t < 600; t++) {
  const n = 7, I = Array.from({ length: n }, (_, i) => String(i + 1)), E = [];
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (rnd() < 0.45) E.push([String(i), String(j), ri(11) - 3]);
  const st = L.floydWarshall(I, E).steps;
  for (let c = 1; c <= n; c++) for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) {
    if (a === b || a === c || b === c) continue;
    if (st[c][a - 1][b - 1] < st[c - 1][a - 1][b - 1]) { drops++; if (!(a < c && c < b)) viol++; }
  }
}
eq('4.2 600 random DAGs on 1..7 (quoted on the page): drops, and drops without a < c < b', [drops, viol], [3324, 0]);
const i42 = ids('2022E42'), fw42 = L.floydWarshall(i42, we('2022E42')).steps.map(m => m[1][5]);
eq('4.2 the added DAG: topological order 1..7, δᵏ(2,6) = 9 9 9 4 4 3 3 3 (drops at k = 3, 5)', [!!L.topoOrder(i42, G['2022E42'].edges) && G['2022E42'].edges.every(([a, b]) => +a < +b), fw42.map(fmt).join(' ')], [true, '9 9 9 4 4 3 3 3']);
eq('4.2 the Floyd-Warshall animation runs to the end on the added DAG', !!last(A.floydWarshall.build('x22').frames), true);
eq('4.2 key = a < c < b', key['x22-42'], 1);

// ---- 4.3: Bellman-Ford, two shortest paths with k1 = 1 and k2 = 3 edges: right after 1 sweep
['2022E43a', '2022E43b'].forEach(k => {
  const r = L.bellmanFordRun(ids(k), we(k), 's'), sp = L.allShortestPaths(ids(k), we(k), 's', 'v');
  eq(`4.3 ${k}: shortest paths with 1 and 3 edges, both 4; v.d = 4 after sweep 1`, [sp.map(p => p.length - 1).sort(), r.d.v, r.sweeps[0].d.v], [[1, 3], 4, 4]);
});
eq('4.3 the animations: v.d goes down once in both orders', ['x22b', 'x22c'].map(p => last(A.bellmanFord.build(p, 'stop').frames).vars.find(x => /went down/.test(x))), ['v.d went down 1 time', 'v.d went down 1 time']);
let n43 = 0, v43 = 0;
const I4 = ['s', 'p', 'q', 'r', 'v'];
for (let t = 0; t < 8000; t++) {
  const E = []; for (const u of I4) for (const x of I4) if (u !== x && rnd() < 0.4) E.push([u, x, ri(8) - 2]);
  const sp = L.shortestPaths(I4, E, 's'); if (!sp || sp.d.v === Infinity) continue;
  const ps = L.allShortestPaths(I4, E, 's', 'v'); if (ps.length < 2) continue;
  const k = Math.min(...ps.map(p => p.length - 1)), ord = E.slice().sort(() => rnd() - 0.5), r = L.bellmanFordRun(I4, ord, 's', false);
  n43++; if (r.sweeps[k - 1].d.v !== sp.d.v) v43++;
}
eq('4.3 random graphs and edge orders: v.d = d(s,v) after min(k1,k2) sweeps', [n43 > 100, v43], [true, 0]);
eq('4.3 key = after min(k1,k2) sweeps', key['x22-43'], 0);
};
