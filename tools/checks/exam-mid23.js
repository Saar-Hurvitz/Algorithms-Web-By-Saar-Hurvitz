// Exam mid23 (Exams/MidTermExams/mid23sol.pdf, 19.1.24): every official answer, compared with
// what the page's visualizations compute. Every question is open (no `key`), so the official
// answers are copied here from the PDF.
module.exports = ({ eq, L, G, A }) => {
const ids = k => G[k].nodes.map(n => n[0]);
const we = k => G[k].edges.map(([a, b], i) => [a, b, G[k].weights[i]]);
const last = frames => frames[frames.length - 1];
const perms = a => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));
const fmt = x => (x === Infinity ? '∞' : String(x));
/* a deterministic random number generator, so a failure can be reproduced */
let seed = 23; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

// ---- 1.1: a simple digraph on {a..e}, every vertex a root, no Hamiltonian cycle
const V = ['a', 'b', 'c', 'd', 'e'], e11 = G['2023E11'].edges;
eq('1.1 the official graph: e→a, a→d, d→e, a→c, c→b, b→a', e11.map(e => e.join('>')).sort(), ['a>c', 'a>d', 'b>a', 'c>b', 'd>e', 'e>a']);
eq('1.1 simple: no self-loop, no parallel edges', e11.every(([a, b]) => a !== b) && new Set(e11.map(e => e.join('>'))).size === e11.length, true);
const walk11 = 'e-a-c-b-a-d-e'.split('-');
eq('1.1 the official cycle e-a-c-b-a-d-e follows the arrows and uses every edge once', walk11.slice(1).map((v, i) => `${walk11[i]}>${v}`).sort(), e11.map(e => e.join('>')).sort());
eq('1.1 every vertex is a root (computed)', L.rootsOf(V, e11), V);
eq('1.1 no Hamiltonian cycle (exhaustive search)', L.hamiltonianCycle(V, e11, true), null);
const hamPaths = perms(V).filter(p => p.every((v, i) => i === 0 || e11.some(([x, y]) => x === p[i - 1] && y === v))).map(p => p.join(''));
eq('1.1 note: Hamiltonian paths exist and pass a once: cbade, deacb', hamPaths.sort(), ['cbade', 'deacb']);

// ---- 1.2: undirected, 6 edges, out-degree(a) = 2 in every DFS(a), an Euler path that is not a cycle
const e12 = G['2023E12'].edges;
eq('1.2 the official graph: a-b, a-e, a-d, a-c, b-e, e-d (6 edges)', [e12.map(e => e.join('-')).sort(), e12.length], [['a-b', 'a-c', 'a-d', 'a-e', 'b-e', 'e-d'], 6]);
eq('1.2 out-degree(a) over every list order (all orders, brute force)', [...new Set(L.allListOrders(V, e12).map(l => L.dfsRun(l, 'a').tree.filter(([x]) => x === 'a').length))], [2]);
eq('1.2 the same from the orders of a\'s list only (the widget\'s method)', L.dfsRootChildCounts(V, e12, 'a'), [2]);
eq('1.2 Euler path, not cycle; odd vertices c and e (official)', [L.eulerStatus(V, e12, false).kind, L.oddVertices(V, e12).sort()], ['path', ['c', 'e']]);
eq('1.2 b, d, e are connected without a; c is not', L.components(['b', 'c', 'd', 'e'], e12.filter(e => !e.includes('a')), false).map(c => c.slice().sort().join('')).sort(), ['bde', 'c']);
const kids = k => last(A.dfs.build(k).frames).result.order.map(x => x.split('>')).filter(([x]) => x === 'a').length;
eq('1.2 the two animations: a has 2 children in both', [kids('x23a'), kids('x23b')], [2, 2]);

// ---- 1.3: connected, deg(b) = 2, a BFS(b) tree with two leaves, no Hamiltonian path → no such graph
const pairs5 = V.flatMap((x, i) => V.slice(i + 1).map(y => [x, y]));
let abc = 0, abcNoHam = 0;
for (let m = 0; m < 1 << pairs5.length; m++) {
  const E = pairs5.filter((_, i) => m >> i & 1);
  if (L.components(V, E, false).length !== 1) continue;
  if (L.degrees(V, E).b === 2 && L.bfsTwoLeafTrees(V, E, 'b').length) { abc++; if (!L.hamiltonianPath(V, E)) abcNoHam++; }
}
eq('1.3 all 1024 graphs on 5 vertices: 216 satisfy (a)–(c), none of them without a Hamiltonian path', [abc, abcNoHam], [216, 0]);
const yEx = [['b', 'c'], ['c', 'd'], ['c', 'e'], ['d', 'a']], yLists = Object.fromEntries(V.map(v => [v, yEx.filter(e => e.includes(v)).map(e => (e[0] === v ? e[1] : e[0]))]));
const yT = L.bfsRun(yLists, 'b').tree;
eq('1.3 note: the tree b–c, c–d, c–e, d–a: BFS(b) leaves a and e, c has degree 3', [L.leavesOf(V, yT).sort(), L.degrees(V, yT).c], [['a', 'e'], 3]);
const g13 = G['2023E13'], t13 = L.bfsRun(g13.lists, 'b').tree, deg13 = L.degrees(V, g13.edges);
eq('1.3 the added graph: connected, deg(b) = 2', [L.components(V, g13.edges, false).length, deg13.b], [1, 2]);
eq('1.3 the lists match the edges', Object.entries(g13.lists).every(([v, l]) => l.length === deg13[v] && l.every(u => g13.edges.some(e => e.includes(v) && e.includes(u)))), true);
eq('1.3 its BFS(b) tree has two leaves, c and e, and is the path c-a-b-d-e', [L.leavesOf(V, t13).sort(), Object.values(L.degrees(V, t13)).every(x => x <= 2)], [['c', 'e'], true]);
eq('1.3 the animation builds the same tree', last(A.bfs.build('x23').frames).result.order.map(x => x.replace(/[(){}]/g, '').split(/[,>]/).join('')).sort(), t13.map(e => e.join('')).sort());

// ---- 2.1: the Dijkstra table
const i2 = ids('2023E2'), r21 = L.dijkstraRun(i2, we('2023E2'), 'S');
eq('2.1 the order out of the queue: S A B D C (official)', r21.order.join(' '), 'S A B D C');
eq('2.1 every row of the official table (S A B C D)', r21.steps.map(s => ['S', 'A', 'B', 'C', 'D'].map(v => fmt(s.d[v])).join(' ')), [
  '0 4 8 ∞ ∞', '0 4 6 12 ∞', '0 4 6 12 8', '0 4 6 10 8', '0 4 6 10 8']);
eq('2.1 v.π: null S A D B (official)', ['S', 'A', 'B', 'C', 'D'].map(v => r21.pi[v] || 'null').join(' '), 'null S A D B');
eq('2.1 the animation ends with the same d', last(A.dijkstra.build('x23a', 'pq').frames).result.order, i2.map(v => `${v}:${fmt(r21.d[v])}`));

// ---- 2.2: DFS(D), then the rest in lexicographic order (A, B, C, D, S); lists lexicographic
const l22 = Object.fromEntries(i2.map(v => [v, G['2023E2'].edges.filter(([a]) => a === v).map(([, b]) => b).sort()]));
const forest = L.dfsForest(['D', 'A', 'B', 'C', 'S'], l22);
eq('2.2 the forest equals the official drawing', forest.flatMap(t => t.edges.map(e => e.join('>'))).sort(), G['2023E22'].edges.map(e => e.join('>')).sort());
eq('2.2 two trees: D (with A, B, C) and S alone', forest.map(t => `${t.root}:${t.vertices.join('')}`), ['D:DABC', 'S:S']);
eq('2.2 the animation finds the same tree edges', last(A.dfsDirected.build('x23').frames).result.order.slice().sort(), forest.flatMap(t => t.edges.map(([a, b]) => `(${a},${b})`)).sort());

// ---- 2.3: 5 vertices of degree |V|/3, the rest ≤ 10 → |E| = O(|V|), adjacency lists
[1002, 3000, 30000].forEach(n => {
  const s = L.sparseExample(n), deg = L.degrees(s.ids, s.edges);
  const others = s.ids.filter(v => !s.hubs.includes(v)), bound = 5 * n / 3 + 10 * (n - 5);
  eq(`2.3 n = ${n}: the example satisfies the premise (5 hubs of degree n/3, the others < 10)`, [s.ids.length, s.hubs.map(h => deg[h]), Math.max(...others.map(v => deg[v])) < 10], [n, Array(5).fill(n / 3), true]);
  eq(`2.3 n = ${n}: simple, and |E| ≤ the official bound 5|V|/3 + 10(|V|−5), even ≤ half of it`, [new Set(s.edges.map(e => e.slice().sort().join('-'))).size === s.edges.length, s.edges.length <= bound / 2], [true, true]);
});
eq('2.3 the bound is linear: (5n/3 + 10(n−5)) / n < 12 for every n > 1000', [1001, 5000, 1e6].every(n => (5 * n / 3 + 10 * (n - 5)) / n < 12), true);

// ---- 2.4: Floyd-Warshall on a DAG numbered in topological order: the first k with δᵏ(7,13) < δᵏ⁻¹(7,13)
const dk = key => { const r = L.floydWarshall(ids(key), we(key)); return r.steps.map(m => m[6][12]); };
const firstDrop = row => row.findIndex((x, k) => k > 0 && x < row[k - 1]);
eq('2.4 the added DAGs are numbered 1..14 in topological order', ['2023E24a', '2023E24b', '2023E24c'].map(k => ids(k).join() === Array.from({ length: 14 }, (_, i) => String(i + 1)).join() && G[k].edges.every(([a, b]) => +a < +b)), [true, true, true]);
eq('2.4 with (7,13) and 7-8-13: δᵏ(7,13) for k = 0..14', dk('2023E24a').map(fmt).join(' '), '10 10 10 10 10 10 10 10 5 5 3 3 3 3 3');
eq('2.4 first drop at k = 8 (official), k = 8 without the edge (7,13), k = 9 without (8,13)', ['2023E24a', '2023E24b', '2023E24c'].map(k => firstDrop(dk(k))), [8, 8, 9]);
eq('2.4 the widget\'s paths weigh δᵏ(7,13), every k, all three graphs', ['2023E24a', '2023E24b', '2023E24c'].every(key => dk(key).every((x, k) => L.restrictedPath(ids(key), we(key), '7', '13', k).d === x)), true);
let minDrop = Infinity, hit8 = false;
for (let t = 0; t < 400; t++) {
  const n = 14 + (t % 4), v = Array.from({ length: n }, (_, i) => String(i + 1)), es = [];
  v.forEach((a, i) => v.forEach((b, j) => { if (i < j && rnd() < 0.3) es.push([a, b, 1 + Math.floor(rnd() * 20)]); }));
  const k = firstDrop(L.floydWarshall(v, es).steps.map(m => m[6][12]));
  if (k > 0) { minDrop = Math.min(minDrop, k); if (k === 8) hit8 = true; }
}
eq('2.4 400 random topologically numbered DAGs: the first drop is never before 8, and 8 happens', [minDrop, hit8], [8, true]);

// ---- 3: the last edge rounded up to a multiple of 8
const i3 = ids('2023E3'), w3 = we('2023E3');
eq('3 the example: d(s,s)=0, d(s,a)=16, d(s,b)=8, d(s,t)=25 (the question)', L.roundLastByCopies(i3, w3, 's').d, { s: 0, a: 16, b: 8, t: 25 });
eq('3 the question\'s path costs: s-a 16, s-b 8, s-a-t 9+16 = 25, s-b-t 2+24 = 26', [L.roundUp8(9), L.roundUp8(2), 9 + L.roundUp8(15), 2 + L.roundUp8(18)], [16, 8, 25, 26]);
eq('3 the same from the last edge (independent of G′)', L.roundLastByEdges(i3, w3, 's').d, { s: 0, a: 16, b: 8, t: 25 });
const gp = G['2023E3′'];
eq('3 G′: |V′| = 2|V|, |E′| = 2|E|, and no edge leaves V1', [gp.nodes.length, gp.edges.length, gp.edges.some(([a]) => a.endsWith('1'))], [2 * i3.length, 2 * w3.length, false]);
eq('3 the animation on G′: a1 = 16, b1 = 8, t1 = 25', last(A.dijkstra.build('x23b', 'pq').frames).result.order.filter(x => /^[abt]1:/.test(x)), ['a1:16', 'b1:8', 't1:25']);
let agree = true;
for (let t = 0; t < 300; t++) {
  const n = 4 + (t % 4), v = Array.from({ length: n }, (_, i) => 'abcdefgh'[i]), es = [];
  v.forEach(x => v.forEach(y => { if (x !== y && rnd() < 0.4) es.push([x, y, 1 + Math.floor(rnd() * 30)]); }));
  const c = L.roundLastByCopies(v, es, 'a').d, e = L.roundLastByEdges(v, es, 'a').d;
  if (JSON.stringify(c) !== JSON.stringify(e)) agree = false;
}
eq('3 300 random graphs: G′ and Dijkstra give the same as the last-edge formula', agree, true);

// ---- 4: a happy graph has a root
const i4 = ids('2023E4'), e4 = G['2023E4'].edges;
eq('4 the added graph is happy, and its only root is v6', [L.isHappy(i4, e4), L.rootsOf(i4, e4)], [true, ['v6']]);
eq('4 the induction with the first choice each time ends at v6', L.happyInduction(i4, e4).root, 'v6');
const ends = new Set();
(function go(k, v) {
  if (k > i4.length) { ends.add(v); return; }
  L.commonSources(i4, e4, k === 2 ? i4[0] : v, i4[k - 1]).forEach(u => go(k + 1, u));
})(2, null);
eq('4 every choice of u at every step ends at a root', [...ends], ['v6']);
};
