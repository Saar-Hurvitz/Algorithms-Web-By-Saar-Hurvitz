// Week 7: what the slides state, compared with what the site computes.
module.exports = ({ eq, L, G, A }) => {
const ids = k => G[k].nodes.map(n => n[0]);
const we = (k, w = G[k].weights) => G[k].edges.map(([a, b], i) => [a, b, w[i]]);

// ---- 7L5: Floyd-Warshall negative-cycle test, "iff" (the 6L25 graphs of week 6)
eq('7L5 δᵏ(i,i) < 0 for some k, i on the added negative graph', L.floydWarshall(ids('6L25neg'), we('6L25neg')).negative, true);
eq('7L5 and never on 6L25, which has no negative cycle', L.floydWarshall(ids('6L25'), we('6L25')).negative, false);

// ---- 7L12: the two examples
for (const [k, every, some] of [['7L12a', true, true], ['7L12b', false, true], ['7L12add', false, false], ['7L16', false, true]]) {
  const g = G[k], [u, v] = g.uv;
  const brute = L.edgeOnPathsBrute(ids(k), we(k), g.start, g.target, u, v);
  const e = L.edgeOnEveryTest(ids(k), we(k), g.start, g.target, u, v), s = L.edgeOnSomeTest(ids(k), we(k), g.start, g.target, u, v);
  eq(`${k} (u,v) on every SP: ${every} (listing every SP)`, brute.every, every);
  eq(`${k} (u,v) on some SP: ${some} (listing every SP)`, brute.some, some);
  eq(`${k} 7L13 test d′(s,t) > d(s,t) agrees`, e.every, every);
  eq(`${k} 7L15 test d(s,t) = d(s,u)+w+d(v,t) agrees`, s.some, some);
  eq(`${k} 7L13 removing (u,v) gives the same answer as raising it`, L.edgeOnEveryTest(ids(k), we(k).filter(x => !(x[0] === u && x[1] === v)), g.start, g.target, u, v, 0).d2 > e.d, every);
}
eq('7L12 example 1: d(s,t) = 14 by two shortest paths, both through (u,v)', [L.shortestPaths(ids('7L12a'), we('7L12a'), 's').d.t, L.allShortestPathsST(ids('7L12a'), we('7L12a'), 's', 't').length], [14, 2]);
eq('7L12 example 2: d(s,t) = 13 by two shortest paths, one through (u,v)', [L.shortestPaths(ids('7L12b'), we('7L12b'), 's').d.t, L.allShortestPathsST(ids('7L12b'), we('7L12b'), 's', 't').length], [13, 2]);
eq('7L12 note: on every SP ⇒ on some SP (all four graphs)', ['7L12a', '7L12b', '7L12add', '7L16'].every(k => { const g = G[k], b = L.edgeOnPathsBrute(ids(k), we(k), g.start, g.target, ...g.uv); return !b.every || b.some; }), true);
eq('7L16 the cycle u→v→w→u weighs 6 − 8 + 2 = 0', 6 - 8 + 2, 0);
eq('7L16 d(s,t) = 106 = 50 + 6 + 50', L.shortestPaths(ids('7L16'), we('7L16'), 's').d.t, 106);
const dec = L.edgeDecreaseTest(ids('7L16'), we('7L16'), 's', 't', 'u', 'v');
eq('7L16 decreasing w(u,v) creates a negative cycle (BF prints the message)', dec.negative, true);
eq('7L16 but on 7L12 example 2 decreasing is harmless (no cycle at all)', L.edgeDecreaseTest(ids('7L12b'), we('7L12b'), 's', 't', 'u', 'v').negative, false);

// ---- 7L19-7L21: activity selection
const acts = G['7L19'].acts;
eq('7L19 f₁ ≤ f₂ ≤ … ≤ f₉, as the slide assumes', acts.every((a, i) => i === 0 || acts[i - 1].f <= a.f), true);
eq('7L19 the purple activities 1, 2, 6, 9 do not conflict', G['7L19'].purple.every((x, i, P) => P.slice(i + 1).every(y => L.compatible(acts[x - 1], acts[y - 1]))), true);
const best = L.activityBest(acts), greedy = L.activityGreedy(acts);
eq('7L19 the purple set is a max-size subset (4, by trying every subset)', [best.size, G['7L19'].purple.length], [4, 4]);
eq('7L21 greedy picks 1, 2, 4, 8 (computed)', greedy.chosen, [1, 2, 4, 8]);
eq('7L20 theorem: greedy\'s size = the maximum, and a₁ is in it', [greedy.chosen.length, greedy.chosen[0]], [best.size, 1]);

// ---- 7L26-7L30: supermarket sale
eq('7L27 pairs (7,15), (5,10) cost 15 + 3.5 + 10 + 2.5 = 31', L.pairCost(7, 15) + L.pairCost(5, 10), 31);
eq('7L27 pairs (15,10), (7,5) cost 15 + 5 + 7 + 2.5 = 29.5', L.pairCost(15, 10) + L.pairCost(7, 5), 29.5);
const sm = L.supermarketGreedy(G['7L27'].prices);
eq('7L28 greedy sorts 15, 10, 7, 5 and pairs (15,10), (7,5)', [sm.sorted, sm.pairs], [[15, 10, 7, 5], [[15, 10], [7, 5]]]);
eq('7L28 greedy = the cheapest of all 3 pairings (29.5)', [sm.total, Math.min(...L.allPairings(G['7L27'].prices).map(p => p.total)), L.allPairings(G['7L27'].prices).length], [29.5, 29.5, 3]);
eq('7L29 exchange: x + y/2 + max(z,w) + min(z,w)/2 ≤ x + z/2 + y + w/2 for w, z ≤ y ≤ x (all small cases)',
  [1, 2, 3, 4, 5, 6].every(x => [1, 2, 3, 4, 5, 6].every(y => [1, 2, 3, 4, 5, 6].every(z => [1, 2, 3, 4, 5, 6].every(w =>
    !(y <= x && z <= y && w <= y) || x + y / 2 + Math.max(z, w) + Math.min(z, w) / 2 <= x + z / 2 + y + w / 2)))), true);

// ---- 7L31-7L36: coin changing
const us = G['7L31'].coins, cnt = (a, x) => a.filter(c => c === x).length;
eq('7L31 34¢: a quarter, a nickel, 4 pennies (6 coins)', L.cashier(us, 34).taken, [25, 5, 1, 1, 1, 1]);
eq('7L31 $2.89: 2 dollars, 3 quarters, a dime, 4 pennies (10 coins)', L.cashier(us, 289).taken, [100, 100, 25, 25, 25, 10, 1, 1, 1, 1]);
eq('7L33 postal 140¢: greedy 100, 34, 1, 1, 1, 1, 1, 1', L.cashier(G['7L33'].coins, 140).taken, [100, 34, 1, 1, 1, 1, 1, 1]);
eq('7L33 postal 140¢: optimal 70, 70', L.fewestCoins(G['7L33'].coins, 140), [70, 70]);
eq('7L33 C = {7, 8, 9}, x = 15: greedy reports no solution', L.cashier(G['7L33b'].coins, 15).noSolution, true);
eq('7L33 but 15 = 7 + 8 can be paid', L.fewestCoins(G['7L33b'].coins, 15), [8, 7]);
eq('7L34 every optimal US solution has P<5, N<2, N+D<3, Q<4 (x = 1…500)', Array.from({ length: 500 }, (_, i) => L.fewestCoins(us, i + 1)).every(s => cnt(s, 1) < 5 && cnt(s, 5) < 2 && cnt(s, 5) + cnt(s, 10) < 3 && cnt(s, 25) < 4), true);
eq('7L36 theorem: greedy is optimal for US coins (x = 1…500)', Array.from({ length: 500 }, (_, i) => i + 1).every(x => L.cashier(us, x).taken.length === L.fewestCoins(us, x).length), true);
eq('7L35 the largest coin ≤ x is in every optimal US solution (x = 1…500)', Array.from({ length: 500 }, (_, i) => i + 1).every(x => L.fewestCoins(us, x).includes(us.filter(c => c <= x).pop())), true);

// ---- 7R5-7R8: job assignment
const job = id => G['7R6'].jobs.find(j => j.id === id), order = ids2 => L.completionTimes(ids2.map(job));
eq('7R6 a₁, a₂, a₃ → 1 + 3 + 6 = 10', order(['a₁', 'a₂', 'a₃']), { C: [1, 3, 6], total: 10 });
eq('7R6 a₃, a₂, a₁ → 3 + 5 + 6 = 14', order(['a₃', 'a₂', 'a₁']), { C: [3, 5, 6], total: 14 });
eq('7R6 a₂, a₃, a₁ → 2 + 5 + 6 = 13', order(['a₂', 'a₃', 'a₁']), { C: [2, 5, 6], total: 13 });
const spt = L.sptOrder(G['7R6'].jobs);
eq('7R6 shortest first is a₁, a₂, a₃, and it is the best of all 6 orders', [spt.map(j => j.id), L.completionTimes(spt).total === Math.min(...L.allOrders(G['7R6'].jobs).map(o => L.completionTimes(o).total))], [['a₁', 'a₂', 'a₃'], true]);

// ---- 7R9-7R15: vertex cover
for (const k of ['7R9a', '7R9b']) {
  const g = G[k], mvc = L.minVertexCover(ids(k), g.edges);
  eq(`${k} the top drawing is a vertex cover`, L.isVertexCover(g.edges, g.cover), true);
  eq(`${k} the bottom drawing is a vertex cover of minimal size (${g.min.length}, by trying every subset)`, [L.isVertexCover(g.edges, g.min), mvc.size], [true, g.min.length]);
}
const tvc = L.treeVertexCover(ids('7R10'), G['7R10'].edges);
eq('7R12 Min-Tree-Vertex-Cover on the 7R10 tree is a cover of minimal size (3)', [L.isVertexCover(G['7R10'].edges, tvc.S), tvc.S.length, L.minVertexCover(ids('7R10'), G['7R10'].edges).size], [true, 3, 3]);
eq('7R13 every edge is removed exactly once', tvc.steps.reduce((s, x) => s + x.removed.length, 0), G['7R10'].edges.length);

// ---- 7R16-7R18: filling gas (added example)
const gs = G['7R15add'], gg = L.gasGreedy(gs.d, gs.D, gs.m);
eq('7R16 added example: greedy stops at 9, 17, 25', gg.stops.map(i => gs.d[i]), [9, 17, 25]);
eq('7R17 that is the fewest stops (3, by trying every set)', L.gasFewest(gs.d, gs.D, gs.m).size, gg.stops.length);

// ---- 7R19-7R23: ant hill (added example)
const ant = G['7R18add'], ah = L.antHill(ids('7R18add'), we('7R18add'), 't', ant.ants);
eq('7R21 added example: d(t,v) in G′ = d(v,t) in G for every ant', Object.keys(ant.ants).every(v => ah.d[v] === L.shortestPaths(ids('7R18add'), we('7R18add'), v).d.t), true);
eq('7R21 added example: the ant from c arrives first (7/3 < 5 < 6)', [ah.best, ah.d.a, ah.d.c, ah.d.e], ['c', 5, 7, 12]);
eq('7R21 G′ is G with every edge reversed', G['7R21add'].edges.map(e => e.join('')).join(), G['7R18add'].edges.map(([a, b]) => b + a).join());

// ---- 7R24-7R29: general questions
const V = ids('7R25'), es = G['7R25'].edges;
eq('7R25 out-deg(D) = 1 in every DFS(D)', L.dfsRootChildCounts(V, es, 'D'), [1]);
eq('7R25 an Euler path that is not a cycle', L.eulerStatus(V, es, false).kind, 'path');
eq('7R25 label(D) = 3 in BFS(A)', L.bfsLayers(V, es, 'A').label.D, 3);
const lists = k => { const adj = Object.fromEntries(ids(k).map(v => [v, []])); G[k].edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); }); for (const v in adj) adj[v].sort(); return adj; };
const inTree = (tree, [a, b]) => tree.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
eq('7R27 with alphabetical lists, (A,B) is in all 5 BFS trees (computed)', ids('7R27').every(s => inTree(L.bfsRun(lists('7R27'), s).tree, ['A', 'B'])), true);
eq('7R27 and (A,B) lies on the cycle A-B-C-D-E-A of 5 edges: so "False"', ['A-B', 'B-C', 'C-D', 'D-E', 'E-A'].every(x => G['7R27'].edges.some(([a, b]) => [a, b].sort().join('-') === x.split('-').sort().join('-'))), true);
const bfsT = L.allBfsTrees(ids('7R29'), G['7R29'].edges, 's'), dfsT = L.allDfsTrees(ids('7R29'), G['7R29'].edges, 's');
eq('7R29 G has a cycle, and no BFS(s) tree equals a DFS(s) tree (every order)', bfsT.some(b => dfsT.some(d => L.sameTree(b, d))), false);

// ---- The animations end where the slides do
const end = (algo, preset, mode) => { const f = A[algo].build(preset, mode).frames; return f[f.length - 1].result; };
for (const k of ['7L12a', '7L12b', '7L12add', '7L16']) for (const m of ['every', 'some']) eq(`animation ${k} ${m}: the test agrees with listing every SP`, end('spEdge', k, m).ok, true);
eq('animation 7L16 lower: Bellman-Ford reports a negative cycle', end('spEdge', '7L16', 'lower').order, ['negative cycle']);
eq('animation 7L21: 1, 2, 4, 8', end('activity', '7L19').order, [1, 2, 4, 8]);
eq('animation 7L28: (15,10), (7,5)', end('supermarket', '7L27').order, ['15+10', '7+5']);
eq('animation 7L31 34¢ and $2.89', [end('cashier', 'us34').order.length, end('cashier', 'us289').order.length], [6, 10]);
eq('animation 7L33 postal 140¢: 8 coins, not optimal', [end('cashier', 'postal140').order.length, end('cashier', 'postal140').ok], [8, false]);
eq('animation 7L33 {7,8,9}, 15: no solution', end('cashier', 'c789').order, []);
eq('animation 7R6: a₁, a₂, a₃', end('jobs', '7R6').order, ['a₁', 'a₂', 'a₃']);
eq('animation 7R12: a cover of size 3 on 7R10, first pick as on 7R11 (leaf f, neighbor d)', [end('treeVC', '7R10', 'vc').order.length, end('treeVC', '7R10', 'vc').order[0]], [3, 'd']);
eq('animation 7R17 (added example): 9, 17, 25', end('gas', '7R15add').order, [9, 17, 25]);
};
