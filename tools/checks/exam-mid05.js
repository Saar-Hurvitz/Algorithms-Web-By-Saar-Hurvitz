// Exam mid05 (Exams/MidTermExams/mid05sol.pdf): every official answer, compared with
// what the page's visualizations compute. `key` is the answer key in past-exams/mid05/mid05.js
// (open questions have none; their stated results are checked instead).
module.exports = ({ eq, L, G, A, key }) => {
const ids = k => G[k].nodes.map(n => n[0]);
const we = k => G[k].edges.map(([a, b], i) => [a, b, G[k].weights[i]]);
const last = frames => frames[frames.length - 1];
const edgesTo = (pi, s, v) => L.pathByPi(pi, s, v).length - 1;

// ---- A1: bipartite with an Euler cycle → the two degree sums are equal
const sides = k => { const b = L.bipartition(ids(k), G[k].edges), first = b.color[ids(k)[0]]; return [ids(k).filter(v => b.color[v] === first), ids(k).filter(v => b.color[v] !== first)]; };
const sums = k => { const d = L.degrees(ids(k), G[k].edges); return sides(k).map(S => S.reduce((s, v) => s + d[v], 0)); };
eq('A1 both graphs: bipartite, with an Euler cycle', ['2005E1a', '2005E1b'].map(k => [L.bipartition(ids(k), G[k].edges).ok, L.eulerStatus(ids(k), G[k].edges, false).kind]), [[true, 'cycle'], [true, 'cycle']]);
eq('A1 C₆: |V1| = |V2| = 3, odd (option 1 fails)', sides('2005E1a').map(S => S.length), [3, 3]);
eq('A1 K₂,₄: |V1| = 2 ≠ |V2| = 4 (option 2 fails)', sides('2005E1b').map(S => S.length), [2, 4]);
eq('A1 degree sums equal |E| on both sides', [sums('2005E1a'), sums('2005E1b')], [[6, 6], [8, 8]]);
let unequal = 0;
for (let t = 0; t < 300; t++) {
  const a = 1 + Math.floor(Math.random() * 5), b = 1 + Math.floor(Math.random() * 5);
  const V1 = Array.from({ length: a }, (_, i) => `a${i}`), V2 = Array.from({ length: b }, (_, i) => `b${i}`);
  const e = V1.flatMap(x => V2.filter(() => Math.random() < 0.5).map(y => [x, y])), d = L.degrees([...V1, ...V2], e);
  if (V1.reduce((s, v) => s + d[v], 0) !== V2.reduce((s, v) => s + d[v], 0)) unequal++;
}
eq('A1 300 random bipartite graphs: the sums are always equal', unequal, 0);
eq('A1 key = option 3', key['x05-a1'], 2);

// ---- A2: Bellman-Ford, v final in sweep 1 → the path can have up to n − 1 edges
const finalSweep = k => { const r = L.bellmanFordRun(ids(k), we(k), 's', false); return 1 + r.sweeps.map(x => x.changed.includes('v')).lastIndexOf(true); };
const bf = L.bellmanFordRun(ids('2005E2a'), we('2005E2a'), 's', false);
eq('A2 edges along the path: v final in sweep 1, path of n − 1 = 4 edges, d = 4', [finalSweep('2005E2a'), edgesTo(bf.pi, 's', 'v'), ids('2005E2a').length - 1, bf.d.v], [1, 4, 4, 4]);
eq('A2 deg(s) = 1 and v is not a neighbor of s (options 2 and 3 fail)', [G['2005E2a'].edges.filter(e => e.includes('s')).length, G['2005E2a'].edges.some(([a, b]) => a === 's' && b === 'v')], [1, false]);
eq('A2 edges listed in reverse: v final only in sweep 4', finalSweep('2005E2b'), 4);
const dropsAnim = p => last(A.bellmanFord.build(p, 'full').frames).vars.find(x => /went down/.test(x));
eq('A2 the animation counts v.d going down 1 and 2 times', [dropsAnim('x05a'), dropsAnim('x05b')], ['v.d went down 1 time', 'v.d went down 2 times']);
eq('A2 key = option 1', key['x05-a2'], 0);

// ---- A3: Floyd-Warshall, δ(i,j) goes down at δ⁶ and never changes after it
const fwSeq = k => { const r = L.floydWarshall(ids(k), we(k)), i = ids(k).indexOf(G[k].i), j = ids(k).indexOf(G[k].j); return r.steps.map(M => M[i][j]); };
const sp3 = k => L.allShortestPaths(ids(k), we(k), G[k].i, G[k].j).map(p => p.join('-'));
eq('A3 vertex order 1..8 in both matrices', [ids('2005E3a').join(), ids('2005E3b').join()], ['1,2,3,4,5,6,7,8', '1,2,3,4,5,6,7,8']);
eq('A3 example 1: δᵏ(7,8) = 10 up to δ⁵, 7 from δ⁶ on', fwSeq('2005E3a'), [10, 10, 10, 10, 10, 10, 7, 7, 7]);
eq('A3 example 1: the only shortest path, 7 edges through 1..6 (option 1 fails)', sp3('2005E3a'), ['7-1-2-3-4-5-6-8']);
eq('A3 example 2: δᵏ(7,8) = 10 up to δ⁵, 2 from δ⁶ on', fwSeq('2005E3b'), [10, 10, 10, 10, 10, 10, 2, 2, 2]);
eq('A3 example 2: the only shortest path is 7-6-8 (option 3 fails, option 2 holds)', sp3('2005E3b'), ['7-6-8']);
eq('A3 key = option 2', key['x05-a3'], 1);

// ---- A4: BFS(s) with v marking u; DFS(s) can mark either first
const bfsTree = last(A.bfs.build('x05').frames).result.order;
eq('A4 BFS(s), s lists v first: the tree has (s,v), (s,a), (v,u)', bfsTree, ["(s,v)", "(s,a)", "(v,u)"]);
const marks = p => { const r = A.dfs.build(p); return r.frames.filter(f => f.line === 2).map(f => r.ids[f.changed]).join(''); };
eq('A4 DFS(s): s selects a first → s,a,u,v; v first → s,v,u,a', [marks('x05a'), marks('x05b')], ['sauv', 'svua']);
eq('A4 the logic agrees', [L.dfsRun(A.dfs.presets.x05a.adj, 's').order.join(''), L.dfsRun(A.dfs.presets.x05b.adj, 's').order.join('')], ['sauv', 'svua']);
eq('A4 key = option 2', key['x05-a4'], 1);

// ---- A5: yzxw is a topological sort, from the queue, never from the stack
const topo = (mode, lists) => last(A.toposort.build('x05', mode, { lists }).frames).result.order.join('');
eq('A5 yzxw is a topological sort of the exam graph', L.topoOrders(ids('2005E5'), G['2005E5'].edges).includes('yzxw'), true);
eq('A5 lists y: z, x → queue yzxw, stack yxzw', [topo('queue', 'slide'), topo('stack', 'slide')], ['yzxw', 'yxzw']);
eq('A5 reversed lists → queue yxzw, stack yzwx (the stack never gives yzxw)', [topo('queue', 'reversed'), topo('stack', 'reversed')], ['yxzw', 'yzwx']);
eq('A5 key = option 3 (queue)', key['x05-a5'], 2);

// ---- B1: a directed tree on {a..f} with exactly two topological sorts
eq('B1 the solution\'s tree is a directed tree rooted at a', [L.directedTreeStatus(ids('2005E6'), G['2005E6'].edges).tree, L.directedTreeStatus(ids('2005E6'), G['2005E6'].edges).roots], [true, ['a']]);
eq('B1 a 2-cycle a→b, b→a is not a directed tree', L.directedTreeStatus(ids('2005E6'), [['b', 'a'], ...G['2005E6'].edges]).tree, false);
eq('B1 its sorts: a-b-c-d-e-f and a-b-c-d-f-e', L.topoOrders(ids('2005E6'), G['2005E6'].edges), ['abcdef', 'abcdfe']);
eq('B1 open question', key['x05-b1'], undefined);

// ---- B2: the tree of the word 4234 (Prüfer decoding, added)
const v6 = ['1', '2', '3', '4', '5', '6'], dec = L.pruferDecode(v6, '4234');
eq('B2 the decoded tree: 1–4, 5–2, 2–3, 3–4, 4–6', dec.edges.map(e => e.join('-')), ['1-4', '5-2', '2-3', '3-4', '4-6']);
eq('B2 it is a spanning tree, and its word is 4234 again', [L.treeStatus(v6, dec.edges).tree, L.pruferCode(v6, dec.edges)], [true, '4234']);
const k6 = v6.flatMap((a, i) => v6.slice(i + 1).map(b => [a, b]));
eq('B2 decode ∘ encode = identity on all 6⁴ = 1296 trees', L.spanningTrees(v6, k6).every(t => { const e = t.map(i => k6[i]); return L.sameTree(L.pruferDecode(v6, L.pruferCode(v6, e)).edges, e); }), true);
eq('B2 open question', key['x05-b2'], undefined);

// ---- B3: Dijkstra, d(s,u) = d(s,v) = 80
const dj = k => L.dijkstraRun(ids(k), we(k), 's');
const ra = dj('2005E8a');
eq('B3 example: d = 30, 60, 80, 80, 95; only u and v at 80', ['a', 'b', 'u', 'v', 'c'].map(v => ra.d[v]), [30, 60, 80, 80, 95]);
eq('B3א u and v leave Q one after the other', Math.abs(ra.order.indexOf('u') - ra.order.indexOf('v')), 1);
const outOrder = p => { const r = A.dijkstra.build(p, 'pq'); return last(r.frames).out.map(i => r.ids[i]).join(''); };
eq('B3א the animation\'s Output order', outOrder('x05a'), ra.order.join(''));
eq('B3א key = true', key['x05-b3a'], true);
const rb = dj('2005E8b');
eq('B3ב the solution\'s graph: d(z) = 123, z processed after u and v', [rb.d.z, rb.order.indexOf('z') > Math.max(rb.order.indexOf('u'), rb.order.indexOf('v'))], [123, true]);
eq('B3ב the only shortest path to z is s→z (not through u or v)', L.allShortestPaths(ids('2005E8b'), we('2005E8b'), 's', 'z').map(p => p.join('')), ['sz']);
eq('B3ב the animation\'s Output order', outOrder('x05b'), rb.order.join(''));
eq('B3ב key = false', key['x05-b3b'], false);

// ---- B4: Mystery(v)
const c9 = G['2005E9'], m9 = L.mysteryRun(c9.lists, 's');
eq('B4.1 4-cycle: 5 stars = 2|E| − |V| + 1', [m9.stars, 2 * 4 - 4 + 1], [5, 5]);
const lec = A.dfs.presets.lecture, mL = L.mysteryRun(lec.adj, lec.start), mEdges = Object.values(lec.adj).reduce((s, l) => s + l.length, 0) / 2, mN = Object.keys(lec.adj).length;
eq('B4.1 lecture graph (3L31): |V| = 8, |E| = 11, 15 stars', [mN, mEdges, mL.stars, 2 * mEdges - mN + 1], [8, 11, 15, 15]);
let badStars = 0;
for (let t = 0; t < 300; t++) {
  const n = 3 + Math.floor(Math.random() * 7), vs = Array.from({ length: n }, (_, i) => String(i)), lists = Object.fromEntries(vs.map(v => [v, []]));
  let m = 0;
  const add = (a, b) => { lists[a].push(b); lists[b].push(a); m++; };
  for (let i = 1; i < n; i++) add(String(i), String(Math.floor(Math.random() * i)));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!lists[i].includes(String(j)) && Math.random() < 0.3) add(String(i), String(j));
  vs.forEach(v => lists[v].sort(() => Math.random() - 0.5));
  if (L.mysteryRun(lists, '0').stars !== 2 * m - n + 1) badStars++;
}
eq('B4.1 300 random connected graphs: stars = 2|E| − |V| + 1', badStars, 0);
const anim = p => last(A.mystery.build(p).frames);
eq('B4.1 the animation prints the same number of stars', [anim('x05a').stars, anim('x05b').stars, anim('x05a').result.ok, anim('x05b').result.ok], [5, 15, true, true]);
eq('B4.1 open question', key['x05-b4a'], undefined);
eq('B4.2 "For each neighbor" runs Σdeg = 2|E| times; depth ≤ |V|', [mL.neighborChecks, anim('x05b').counts[7], mL.maxDepth <= mN, anim('x05b').maxDepth], [22, 22, true, mL.maxDepth]);
eq('B4.2 open question', key['x05-b4b'], undefined);
eq('B4.3 4-cycle: after b turns Black, c is Red with Black neighbors b and s, not adjacent', m9.gaps.map(g => `${g.at}:${g.red}:${g.black.join('')}`), ['b:c:bs']);
const gapFrame = A.mystery.build('x05a').frames.find(f => f.line === 6 && /c is Red/.test(f.msg));
eq('B4.3 the animation points it out when b is colored', !!gapFrame && /Color b Black/.test(gapFrame.msg), true);
eq('B4.3 key = false', key['x05-b4c'], false);
};
