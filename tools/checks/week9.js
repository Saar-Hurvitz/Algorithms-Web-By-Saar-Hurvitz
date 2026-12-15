// Week 9: what the slides state, compared with what the site computes.
module.exports = ({ eq, L, G, A }) => {
const ids = k => G[k].nodes.map(n => n[0]);
const we = k => G[k].edges.map(([a, b], i) => [a, b, G[k].weights[i]]);
const idx = (k, [a, b]) => G[k].edges.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
const num = list => list.slice().sort((a, b) => a - b);
const named = sets => Object.fromEntries(sets.map(s => [s.name, s.members.slice().sort((a, b) => a - b || (a < b ? -1 : 1)).join(',')]));
const big = sets => named(sets.filter(s => s.members.length > 1));
const cheapest = (k, w = we(k)) => L.mstBrute(ids(k), w);

// ---- 9L4: the Huffman review example
const h4 = L.huffmanRun([{ id: 'a', p: 4 }, { id: 'b', p: 1 }, { id: 'c', p: 2 }, { id: 'd', p: 3 }]);
eq('9L4 merges: b+c = 0.3, then 0.6 (tenths); the tree costs 1.9', [h4.steps.map(s => s.p), h4.cost], [[3, 6, 10], 19]);
eq('9L4 the drawn code a=0, b=100, c=101, d=11 costs 0.4·1 + 0.1·3 + 0.2·3 + 0.3·2 = 1.9', L.codeCost([{ id: 'a', p: 4 }, { id: 'b', p: 1 }, { id: 'c', p: 2 }, { id: 'd', p: 3 }], { a: '0', b: '100', c: '101', d: '11' }), 19);

// ---- 9L8, 9L10: the sorted edge list
eq('9L8 = the graph of 8L46', [G['9L8'].edges, G['9L8'].weights], [G['8L46'].edges, G['8L46'].weights]);
eq('9L10 the sorted list {7,4} {2,1} {7,5} {5,6} {5,4} {1,6} {2,7} {2,3} {3,4} {1,5}', L.kruskalDuf(ids('9L8'), we('9L8')).sorted.map(k => we('9L8')[k].slice(0, 2).join('')), ['74', '21', '75', '56', '54', '16', '27', '23', '34', '15']);

// ---- 9L11–9L13: Union and Find
const s0 = G['9L11'].sets, un = L.dufUnion(s0, '5', '1');
eq('9L12 Union(5,1) = {3,5,7,1,6} named 5, and {4,2,8}, {9} stay', [un.sets.map(s => `${s.name}:${s.members}`)], [['5:3,5,7,1,6', '8:4,2,8', '9:9']]);
eq('9L13 Find(1) = 5 and Find(4) = 8 after it', [L.dufFind(un.sets, '1'), L.dufFind(un.sets, '4')], ['5', '8']);
eq('Union takes names: Union(7,1) is refused (7 is not a name)', L.dufUnion(s0, '7', '1').ok, false);

// ---- 9L21–9L26: the maze
const M = G['9L23'], run = L.mazeRun(6, 6, M.order, M.open, M.names);
eq('9L21 60 walls in total', L.mazeWalls(6, 6).length, 60);
eq('9L21 E has the walls the slide names: (1,2), (1,7), (2,8), (2,3)', ['1,2', '1,7', '2,8', '2,3'].every(x => L.mazeWalls(6, 6).includes(x)), true);
const s23 = { 7: '1,2,7,8,9,13,19', 17: '11,17', 20: '14,20,26,27', 16: '15,16,21', 34: '22,23,24,29,30,32,33,34,35,36' };
eq('9L23 the sets of more than one cell, with their names', big(run.start), s23);
eq('9L23 single cells: 3, 4, 5, 6, 10, 12 as listed, and 18, 25, 28, 31 behind the dots', run.start.filter(s => s.members.length === 1).map(s => s.name), ['3', '4', '5', '6', '10', '12', '18', '25', '28', '31']);
const [a, b] = run.steps;
eq('9L24 (8,14): Find(8) = 7, Find(14) = 20, 7 ≠ 20, so Union(7,20)', [a.wall, a.u, a.v, a.take], ['8,14', '7', '20', true]);
eq('9L24 Union(7,20) is named 7', named(a.sets)['7'], '1,2,7,8,9,13,14,19,20,26,27');
eq('9L25 (19,20): both in the set 7, no removing', [b.wall, b.u, b.v, b.take], ['19,20', '7', '7', false]);
eq('9L26 one set, named 7, with all 36 cells', [run.sets.length, run.sets[0].name, run.sets[0].members.length], [1, '7', 36]);
eq('9L26 the walls left are exactly the green E of the slide (25 walls)', [run.left, run.left.length], [L.mazeWalls(6, 6).filter(x => !M.end.includes(x)), 25]);
eq('9L25 the drawing of slide 25 = slide 23 without (8,14)', a.removed.length, M.open.length + 1);
eq('the whole order is used: the last wall joins the last two sets', run.steps.length, M.order.length);
const all = L.mazeRun(6, 6, G['9L21'].order, [], G['9L21'].names), at = all.steps.findIndex(s => s.wall === '8,14');
eq('the run from 9L21 passes through the sets of 9L23', big(all.steps[at].before), s23);
eq('the run from 9L21 passes through the walls of 9L23', all.steps[at - 1].removed.slice().sort(), M.open.slice().sort());
eq('the run from 9L21 ends at 9L26', all.left, run.left);
eq('both orders are shuffles without a repeated wall, all of them real walls', ['9L21', '9L23'].every(k => { const o = [...G[k].order, ...G[k].open]; return new Set(o).size === o.length && o.every(x => L.mazeWalls(6, 6).includes(x)); }), true);
// 9L18 has a cycle; 9L19 is a tree
const cells = Array.from({ length: 36 }, (_, i) => String(i + 1)), doors = k => G[k].open.map(x => x.split(','));
const cyc = L.undirectedCycle(cells, doors('9L18'));
eq('9L18 the open cells contain a cycle', !!cyc, true);
eq('9L19 / 9L20 the good solution is a tree on the 36 cells', [L.components(cells, doors('9L19'), false).length, G['9L19'].open.length], [1, 35]);
eq('9L26 the result is a tree on the 36 cells', [L.components(cells, M.end.map(x => x.split(',')), false).length, M.end.length], [1, 35]);

// ---- 9L27–9L31: Kruskal with DU/F
const kd = L.kruskalDuf(ids('9L8'), we('9L8'), null, G['9L8'].prefer), st = i => kd.steps[i];
eq('9L27 the sets before {5,4}: 1 = {1,2}, 7 = {4,5,6,7}, 3 = {3}', named(st(4).before), { 1: '1,2', 3: '3', 7: '4,5,6,7' });
eq('9L27 Find(5) = 7, Find(4) = 7: not added', [st(4).u, st(4).v, st(4).take], ['7', '7', false]);
eq('9L29 Find(1) = 1, Find(6) = 7: add {1,6}', [st(5).i, st(5).j, st(5).u, st(5).v, st(5).take], ['1', '6', '1', '7', true]);
eq('9L30 Union(1,7) is named 7; the sets are 7 and 3', named(st(5).sets), { 3: '3', 7: '1,2,4,5,6,7' });
eq('9L31 gives the same tree as Kruskal without DU/F', num(kd.T), num(L.kruskalRun(ids('9L8'), we('9L8')).T));
eq('9L31 its tree costs 10, the cheapest', [kd.cost, cheapest('9L8').cost], [10, 10]);

// ---- 9L35–9L41: Prim from vertex 1
const pe = idx('9L8', G['9L8'].primEdge), pr = L.primRun(ids('9L8'), we('9L8'), '1', [pe]);
eq('9L35 the cut induced by {1} has the edges 1-2, 1-6, 1-5', num(pr.steps[0].cut), num([['1', '2'], ['1', '6'], ['1', '5']].map(e => idx('9L8', e))));
eq('9L36–9L41 the edges added: 1-2, 2-7, 7-4, 7-5, 5-6, 2-3', pr.steps.map(s => s.from + s.joins), ['12', '27', '74', '75', '56', '23']);
eq('9L37 a tie: 1-6, 2-7 and 2-3 all cost 3', num(pr.steps[1].tied), num([['1', '6'], ['2', '7'], ['2', '3']].map(e => idx('9L8', e))));
const best = U => Object.values(L.bestEdges(ids('9L8'), we('9L8'), U)).filter(Boolean).map(x => x.k);
const orange = list => num(list.map(e => idx('9L8', e.split(''))));
eq('9L37 orange edges (cheapest edge per vertex outside T)', num(best(['1', '2', '7'])), orange(['16', '23', '75', '74']));
eq('9L38 orange edges', num(best(['1', '2', '7', '4'])), orange(['16', '23', '75']));
eq('9L39 orange edges', num(best(['1', '2', '7', '4', '5'])), orange(['56', '23']));
eq('9L40 orange edges', num(best(['1', '2', '7', '4', '5', '6'])), orange(['23']));
eq('9L41 the tree costs 10, an MST', [pr.cost, cheapest('9L8').cost], [10, 10]);
eq('9L41 vs 9L30: the graph has exactly 2 MSTs, Prim\'s with (2,7) and Kruskal\'s with (1,6)', cheapest('9L8').trees.map(num).map(t => t.join()).sort(), [num(pr.T).join(), num(kd.T).join()].sort());

// ---- 9L43–9L44: the best-edge array
const arr = U => { const r = L.bestEdges(ids('9L8'), we('9L8'), U); return ['1', '2', '3', '4', '5', '6', '7'].map(v => (U.includes(v) ? '' : r[v] ? `${r[v].to}/${r[v].cost}` : '-/∞')); };
eq('9L43 to = 2 - 1 1 2, cost = 3 ∞ 4 3 3 for vertices 3–7', arr(['1', '2']), ['', '', '2/3', '-/∞', '1/4', '1/3', '2/3']);
eq('9L44 after 7 joins: to = 2 7 7 1, cost = 3 0 1 3 for vertices 3–6', arr(['1', '2', '7']), ['', '', '2/3', '7/0', '7/1', '1/3', '']);

// ---- 9L47: the pseudo-code gives the same tree
const pq = L.primPQ(ids('9L8'), we('9L8'), '1', ['7']);
eq('9L47 the order out of Q is the order of 9L35–9L41', pq.order, pr.order);
eq('9L47 the parents give the tree of 9L41', num(Object.entries(pq.parent).filter(([, p]) => p).map(([v, p]) => idx('9L8', [v, p]))), num(pr.T));
eq('9L44 cost and parent after 7 leaves Q are the best-edge array', ['3', '4', '5', '6'].map(v => `${pq.steps[2].parent[v]}/${pq.steps[2].cost[v]}`), ['2/3', '7/0', '7/1', '1/3']);

// ---- 9L50–9L52: sample problem 1, checked on every MST of the site's graphs
eq('9L50: in every MST the a–b path is cheap whenever a cheap a–b path exists (every pair, every threshold, 4 graphs)', ['9L8', '9R7', '9R20', '8L38'].every(k => [...new Set(G[k].weights)].concat(99).every(t => {
  const comps = L.lightComponents(ids(k), we(k), t);
  return cheapest(k).trees.every(T => comps.every(c => c.every(x => c.every(y => x === y || L.pathOver(ids(k), we(k), T, x, y).edges.every(e => we(k)[e][2] < t)))));
})), true);

// ---- 9L53–9L56: sample problem 2
['9R7', '9L8', '9R20', '8L38'].forEach(k => {
  const r = L.maxWeightCount(ids(k), we(k));
  eq(`9L54 on ${k}: every MST has x − 1 = ${r.answer} edges of the maximal weight ${r.alpha}`, cheapest(k).trees.every(T => T.filter(e => we(k)[e][2] === r.alpha).length === r.answer), true);
});

// ---- 9R6–9R19: Kruskal on the recitation graph
const same = (p, q) => { const f = k => G[k].edges.map((e, i) => { const at = v => G[k].nodes.find(n => n[0] === v).slice(1).join(); return [at(e[0]), at(e[1])].sort().join('|') + '=' + G[k].weights[i]; }).sort(); return JSON.stringify(f(p)) === JSON.stringify(f(q)); };
eq('9R7 is the graph of 8R44 with its official letters', same('9R7', '8R44'), true);
const kr = L.kruskalDuf(ids('9R7'), we('9R7'), null, G['9R7'].prefer);
eq('9R8 sorted: 1, 3, 4, 5, 7, 9, 11, 12, 15', kr.sorted.map(k => we('9R7')[k][2]), [1, 3, 4, 5, 7, 9, 11, 12, 15]);
eq('9R10–9R18 the sets after each edge', kr.steps.map(s => s.sets.map(x => x.members.slice().sort().join('')).sort().join(' ')), G['9R7'].slideSets.map(x => x.split(' ').sort().join(' ')));
eq('9R16, 9R17: 11 and 12 are rejected (red), 15 is added', kr.steps.map(s => s.take), [true, true, true, true, true, true, false, false, true]);

// ---- 9R20–9R33: the most yellow MST
const yellowOf = k => G[k].yellow.map(e => idx(k, e));
['9R20', '9L8y'].forEach(k => {
  const y = yellowOf(k), T = L.kruskalRun(ids(k), we(k), L.yellowOrder(we(k), y)).T, n = t => t.filter(e => y.includes(e)).length;
  eq(`9R21 on ${k}: the tree is an MST with the most yellow edges`, [T.reduce((s, e) => s + we(k)[e][2], 0), n(T)], [cheapest(k).cost, Math.max(...cheapest(k).trees.map(n))]);
});
eq('9R20 this graph has 3 MSTs', cheapest('9R20').trees.length, 3);
eq('9R20 the most yellow one has the two yellow edges', num(L.kruskalRun(ids('9R20'), we('9R20'), L.yellowOrder(we('9R20'), yellowOf('9R20'))).T), num(yellowOf('9R20')));
eq('9L8y: plain list order gives a less yellow MST than 9R21', L.kruskalRun(ids('9L8y'), we('9L8y')).T.filter(e => yellowOf('9L8y').includes(e)).length < L.kruskalRun(ids('9L8y'), we('9L8y'), L.yellowOrder(we('9L8y'), yellowOf('9L8y'))).T.filter(e => yellowOf('9L8y').includes(e)).length, true);

// ---- 9R34–9R35: every MST has a run of Kruskal that finds it (its edges yellow)
eq('9R35 coloring T yellow makes Kruskal return T, for every MST of 4 graphs', ['9L8', '9R7', '9R20', '8L38'].every(k => cheapest(k).trees.every(T => num(L.kruskalRun(ids(k), we(k), L.yellowOrder(we(k), T)).T).join() === num(T).join())), true);

// ---- 9R36–9R37: the same weight order
const w2 = G['9R36'].edges.map(([x, y], i) => [x, y, G['9R36'].weights2[i]]);
eq('9R36 w(ab) ≤ w(ac) ≤ w(bc) and w′(ab) ≤ w′(ac) ≤ w′(bc): the condition holds', L.sameWeightOrder(G['9R36'].weights, G['9R36'].weights2).ok, true);
eq('9R36 (computed; the slide draws no MST) w and w′ have the same MST {ab, ac}', [cheapest('9R36').trees.map(num), L.mstBrute(ids('9R36'), w2).trees.map(num)], [[[0, 1]], [[0, 1]]]);

// ---- 9R38–9R40: the same number of edges of every weight
eq('9R38 every two MSTs have the same number of edges of every weight (4 graphs)', ['9L8', '9R7', '9R20', '8L38'].every(k => new Set(cheapest(k).trees.map(T => T.map(e => we(k)[e][2]).sort((x, y) => x - y).join())).size === 1), true);

// ---- 9R41–9R50: Prim on the recitation graph
const pR = L.primRun(ids('9R7'), we('9R7'), 'e');
eq('9R43–9R50 the edges added: 7, 9, 1, 5, 3, 15, 4', pR.steps.map(s => we('9R7')[s.k][2]), [7, 9, 1, 5, 3, 15, 4]);
eq('9R43–9R49 the cut edges (green)', pR.steps.map(s => s.cut.map(k => we('9R7')[k][2]).sort((x, y) => x - y)), [[7, 9], [9, 11, 12], [1, 11, 12, 15], [5, 11, 12, 15], [3, 11, 15], [15], [4]]);
eq('9R50 the same tree as Kruskal (9R18); 11 and 12 are left out', num(pR.T), num(kr.T));

// ---- 9R54–9R58: maximum spanning tree and E′
['9R7', '9L8'].forEach(k => {
  const C = Math.max(...G[k].weights) + 1, w1 = we(k).map(([x, y, w]) => [x, y, C - w]);
  const T = L.kruskalRun(ids(k), w1).T, cost = T.reduce((s, e) => s + we(k)[e][2], 0), total = G[k].weights.reduce((s, x) => s + x, 0);
  eq(`9R55 on ${k}: an MST of w′ = C − w is a maximum spanning tree of w`, cost, L.maxSpanningBrute(ids(k), we(k)).cost);
  eq(`9R56 on ${k}: w′(T) = (n−1)C − w(T)`, T.reduce((s, e) => s + w1[e][2], 0), (ids(k).length - 1) * C - cost);
  const all = L.spanningTrees(ids(k), we(k).map(e => e.slice(0, 2)));
  eq(`9R58 on ${k}: E′ = E∖E_T is the lightest set whose removal leaves a spanning tree`, total - cost, Math.min(...all.map(t => total - t.reduce((s, e) => s + we(k)[e][2], 0))));
});
// 9R57: E′ need not fail to be a spanning tree. K₄ splits into two.
const k4 = [['1', '2'], ['2', '3'], ['3', '4'], ['1', '3'], ['2', '4'], ['1', '4']];
eq('⚠️ 9R57: in K₄, E∖E′ and E′ can both be spanning trees', [L.spanningTrees(['1', '2', '3', '4'], k4).some(t => { const rest = k4.map((e, i) => i).filter(i => !t.includes(i)); return L.spanningTrees(['1', '2', '3', '4'], k4).some(u => num(u).join() === rest.join()); })], [true]);

// ---- the animations end on the same results (every preset and mode)
const endOf = (a, p, m) => { const r = A[a].build(p, m), f = r.frames[r.frames.length - 1]; return [f.result && f.result.ok, r.frames.every(x => x.line == null || r.code.some(c => c.n === x.line))]; };
[['maze', '9L23'], ['maze', '9L21'], ['kruskalDuf', '9L27', 'lecture'], ['kruskalDuf', '9R7', 'lecture'], ['kruskalDuf', '9R7', 'recitation'], ['yellowMst', '9L8y'], ['yellowMst', '9R20'],
  ['maxST', '9R7', 'ex5'], ['maxST', '9L8', 'ex5'], ['maxST', '9R7', 'ex6'], ['maxST', '9L8', 'ex6'], ['maxEdges', '9R7'], ['maxEdges', '9L8'], ['maxEdges', '9R20'],
  ['prim', '9L35', 'steps'], ['prim', '9L35', 'code'], ['prim', '9L35', 'recitation'], ['prim', '9R41', 'steps'], ['prim', '9R41', 'code'], ['prim', '9R41', 'recitation'],
].forEach(([a, p, m]) => eq(`animation ${a} ${p} ${m || ''} ends ok, every frame on a real code line`, endOf(a, p, m), [true, true]));
// 9L43, 9L44: the same arrays appear in the animation of the code of 9L47
{ const fr = A.prim.build('9L35', 'code').frames, last = v => fr.filter(f => f.line === 8 && f.msg === `Every neighbor of ${v} was checked.`)[0], order = ids('9L8').slice().sort();
  const read = (f, vs) => vs.map(v => `${f.side[order.indexOf(v)]}/${f.D[order.indexOf(v)]}`);
  eq('9L43 the animation after vertex 2', read(last('2'), ['3', '4', '5', '6', '7']), ['2/3', 'null/∞', '1/4', '1/3', '2/3']);
  eq('9L44 the animation after vertex 7', read(last('7'), ['3', '4', '5', '6']), ['2/3', '7/0', '7/1', '1/3']); }
};
