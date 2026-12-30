// Week 10: what the slides state, compared with what the site computes.
module.exports = ({ eq, L, G, A }) => {
const ids = k => G[k].nodes.map(n => n[0]);
const E = k => G[k].edges, C = k => G[k].weights;
const nm = (k, list) => list.map(i => E(k)[i].join('')).sort();
const cut = (k, S, f = G[k].flow) => L.stCut(E(k), C(k), f, S.split(''));
const legal = (k, f) => L.flowCheck(ids(k), E(k), C(k), f).ok;
const val = (k, f) => L.flowValue(E(k), f);
const res = (k, f) => L.residual(E(k), C(k), f).map(x => `${x.from}${x.to}${x.cap}`).sort();
const srt = s => s.split(' ').sort();
const run = (k, o = {}) => L.fordFulkerson(ids(k), E(k), C(k), { paths: G[k].paths, ...o });

// ---- 10L13: in(v), out(v)
const inn = v => nm('10L12', E('10L12').map((e, i) => i).filter(i => E('10L12')[i][1] === v)), out = v => nm('10L12', E('10L12').map((e, i) => i).filter(i => E('10L12')[i][0] === v));
eq('10L13 in(a), out(a), in(d), out(d), in(s), out(s)', [inn('a'), out('a'), inn('d'), out('d'), inn('s'), out('s')], [['sa'], ['ab', 'ad'], ['ad', 'cd', 'fd'], ['dt'], [], ['sa', 'sc', 'se']]);

// ---- 10L14–10L18: legal flows, cuts, value
eq('10L14 the flow is legal', legal('10L14', G['10L14'].flow), true);
eq('10L16 out(S) = the 4 orange edges, in(S) = the 2 purple ones, capacity 18', (c => [nm('10L12', c.out), nm('10L12', c.in), c.capacity])(cut('10L12', 'sced')), [['cf', 'dt', 'ef', 'sa'], ['ad', 'fd'], 18]);
eq('10L18 the flow is legal and F = 5+3+5 = 13', [legal('10L18', G['10L18'].flow), val('10L18', G['10L18'].flow)], [true, 13]);
eq('10L18 first cut: 16 − 3 = 13', (c => [c.flowOut, c.flowIn, c.net])(cut('10L18', 'saced')), [16, 3, 13]);
eq('10L18 first cut: out(S) = a-b 3, e-f 5, c-f 1, d-t 7', nm('10L18', cut('10L18', 'saced').out), ['ab', 'cf', 'dt', 'ef']);
eq('10L18 second cut: 18 − 5 = 13', (c => [c.flowOut, c.flowIn, c.net])(cut('10L18', 'sabd')), [18, 5, 13]);
eq('10L25 one more unit along the lower path turns slide 24 into slide 25', L.augmentFlow(G['10L14'].flow, L.residualPath(L.residual(E('10L14'), C('10L14'), G['10L14'].flow), ['s', 'e', 'f', 't']), 1), G['10L18'].flow);
eq('10L26 no s-t path of G has room on every edge', L.residualBfs(ids('10L18'), L.residual(E('10L18'), C('10L18'), G['10L18'].flow).filter(x => x.dir === 1)).path, null);

// ---- 10L19–10L21: the proof, run on the two cuts of 10L18
for (const [p, S, o, i, none, both] of [['sabd', 'sabd', 18, 5, ['cf', 'ef', 'ft'], ['ab', 'ad', 'sa']], ['sacde', 'saced', 16, 3, ['bt', 'ft'], ['ad', 'cd', 'sa', 'sc', 'se']]]) {
  const r = A.flowProof.build(p), last = r.frames[r.frames.length - 1], c = cut('10L18', S), rowsOf = r.ledger.rows.map(x => [x.lhs, x.terms.reduce((s, t) => s + +t.text.replace('−', '-'), 0)]);
  eq(`10L19 ${p}: the row of s sums to F = 13, every other row to 0`, rowsOf, rowsOf.map((x, j) => (j ? ['0', 0] : ['F', 13])));
  const kept = r.ledger.rows.flatMap(x => x.terms.map(t => `${x.id}:${t.id}`)).filter(t => last.ledger.terms[t] !== 'cancel');
  eq(`10L20 ${p}: the terms left are + for each edge of out(S) and − for each edge of in(S)`, kept.map(t => t.split(':')[1]).sort(), [...c.out.map(k => `${k}+`), ...c.in.map(k => `${k}-`)].sort());
  eq(`10L21 ${p}: ends with ${o} − ${i} = 13`, [last.result.ok, last.ledger.total.replace(/<[^>]+>/g, '').endsWith(`= ${o} − ${i} = 13`)], [true, true]);
  const ofState = st => nm('10L18', Object.keys(last.netStates).filter(k => last.netStates[k] === st).map(Number));
  eq(`10L20 ${p}: the class of each of the 12 edges: outside, inside, out(S), in(S)`, ['fl-off', 'fl-both', 'fl-out', 'fl-in'].map(ofState), [none, both, nm('10L18', c.out), nm('10L18', c.in)]);
}

// ---- 10L29–10L32: augmenting
const g29 = run('10L29', { start: G['10L29'].flow });
eq('10L29 s-w-u-v-t: from 13 to the new flow of value 15', [g29.steps[0].d, g29.steps[0].next, g29.steps[0].value], [2, G['10L29'].after, 15]);
const r30 = run('10L30');
eq('10L30–10L32 δ = 2, 2, 2 and the three drawn flows', [r30.steps.map(s => s.d), r30.steps.map(s => s.next)], [[2, 2, 2], G['10L30'].flows]);
eq('10L31 after two steps, no path of forward edges only', L.residualBfs(ids('10L30'), L.residual(E('10L30'), C('10L30'), G['10L30'].flows[1]).filter(x => x.dir === 1)).path, null);

// ---- 10L36–10L40: Ford-Fulkerson
const r36 = run('10L36');
eq('10L36–10L39 δ = 2, 3, 2 and the three drawn flows', [r36.steps.map(s => s.d), r36.steps.map(s => s.next)], [[2, 3, 2], G['10L36'].flows]);
eq('10L36 in the first iteration R = G', res('10L36', E('10L36').map(() => 0)), srt('sb5 sa3 bd9 bc3 ac5 dt6 ct2'));
eq('10L37 the residual network', res('10L36', G['10L36'].flows[0]), srt('sb3 bs2 bd9 bc1 cb2 dt6 tc2 sa3 ac5'));
eq('10L40 F = 7, S = {s,a,c}', [r36.value, r36.S.slice().sort().join('')], [7, 'acs']);
eq('10L40 edges leaving S are saturated, edges entering have flow 0', (c => [c.capacity, c.flowOut, c.flowIn])(cut('10L36', 'sac', r36.f)), [7, 7, 0]);
eq('10L45 alternating s-b-a-t and s-a-b-t: 2M iterations of 1 unit (computed, M = 3 added)', (r => [r.steps.map(s => s.d), r.value])(run('10L45')), [[1, 1, 1, 1, 1, 1], 6]);
eq('10L45 with zero flow, s-a-b-t is not a path (the edge goes from b to a)', L.residualPath(L.residual(E('10L45'), C('10L45'), [0, 0, 0, 0, 0]), ['s', 'a', 'b', 't']), null);
eq('Edmonds-Karp (10L47) on the graph of 10L45 takes 2 iterations (computed)', run('10L45', { rule: 'bfs' }).steps.map(s => s.path.join('')), ['sat', 'sbt']);

// ---- 10R23–10R36
eq('10R23 legal; F = 8 (computed)', [legal('10R23', G['10R23'].flow), val('10R23', G['10R23'].flow)], [true, 8]);
eq('10R26 F = 15 = 18 − 3, C(S) = 23+12+20', (c => [legal('10R26', G['10R26'].flow), val('10R26', G['10R26'].flow), c.flowOut, c.flowIn, c.capacity])(cut('10R26', 'sabc')), [true, 15, 18, 3, 23 + 12 + 20]);
eq('10R29, 10R31, 10R35 capacities 30, 21, 32', ['sab', 'sac', 'sad'].map(S => cut('10R27', S).capacity), [30, 21, 32]);
eq('10R33 the drawn set {a,b,c} is not a legal cut; the written {s,b,c} is, with capacity 29 (computed)', [cut('10R27', 'abc').legal, cut('10R27', 'sbc').legal, cut('10R27', 'sbc').capacity], [false, true, 29]);
eq('10R36 F = 19 = C({s,c}), the minimum', [legal('10R27', G['10R27'].flow), val('10R27', G['10R27'].flow), cut('10R27', 'sc').capacity, L.minCutBrute(ids('10R27'), E('10R27'), C('10R27')).capacity], [true, 19, 19, 19]);

// ---- 10R38, 10R39: residual graphs
eq('10R38 the residual graph', res('10R38', G['10R38'].flow), srt('su5 us15 sv5 vs5 uv15 vu15 ut10 tv20'));
eq('10R39 the residual graph', res('10R27', G['10R27'].flow), srt('ab1 ba3 as10 ac2 ad1 da7 sc1 cs9 dc9 bd6 bt1 tb9 td10'));

// ---- 10R42–10R52: Exercise 3
const r42 = run('10R42');
eq('10R46, 10R48, 10R50 δ = 12, 9, 3 and F = 12, 21, 24', [r42.steps.map(s => s.d), r42.steps.map(s => s.value)], [[12, 9, 3], [12, 21, 24]]);
eq('10R46, 10R48, 10R50 the drawn flows', r42.steps.map(s => s.next), G['10R42'].flows);
eq('10R47 the residual graph', res('10R42', G['10R42'].flows[0]), srt('as12 ab9 ac3 da12 sc19 cd20 db3 bt23 td12'));
eq('10R49 the residual graph', res('10R42', G['10R42'].flows[1]), srt('as12 ba9 ac3 da3 ad9 sc10 cs9 cd11 dc9 db3 bt14 tb9 td12'));
eq('10R51 the residual graph', res('10R42', G['10R42'].flows[2]), srt('as12 ba9 ac3 da3 ad9 sc7 cs12 cd8 dc12 bd3 bt11 tb12 td12'));
eq('10R52 min cut S = {s,a,c,d}, all of out(S) saturated', (c => [r42.S.slice().sort().join(''), c.capacity, c.flowOut, c.flowIn])(cut('10R42', r42.S.join(''), r42.f)), ['acds', 24, 24, 0]);

// ---- every run: legal after each step, and the value equals the brute-force minimum cut
for (const k of ['10L12', '10L30', '10L36', '10L45', '10R27', '10R38', '10R42']) for (const rule of ['given', 'bfs', 'widest']) {
  const r = run(k, { rule });
  eq(`${k} ${rule}: legal at every step, value = min cut (all cuts tried)`, [r.steps.every(s => legal(k, s.next)), r.value], [true, L.minCutBrute(ids(k), E(k), C(k)).capacity]);
}

// ---- Exercise 1 and 2 of the recitation
const we = k => E(k).map(([a, b], i) => [a, b, C(k)[i]]);
// ---- 10L6: the property, and the added example on the graph of 9L8 (a = 2, b = 4)
const bound = c => (p => p && [p.path.join('-'), p.edges.map(i => we('9L8')[i][2])])(L.boundedPath(ids('9L8'), we('9L8'), '2', '4', c));
const trees6 = L.mstBrute(ids('9L8'), we('9L8')).trees;
eq('10L6 example: the path in G for C = 4, 3, 2 (computed)', [4, 3, 2].map(bound), [['2-3-4', [3, 4]], ['2-7-4', [3, 0]], null]);
eq('10L6 example: the 2-4 paths of the two MSTs, most expensive edge 3 (computed)', trees6.map(t => (p => [p.path.join('-'), Math.max(...p.edges.map(i => we('9L8')[i][2]))])(L.pathOver(ids('9L8'), we('9L8'), t, '2', '4'))), [['2-1-6-5-7-4', 3], ['2-7-4', 3]]);
eq('10L6 example: (3,4) is in no MST (computed)', trees6.some(t => t.some(i => we('9L8')[i].slice(0, 2).sort().join() === '3,4')), false);
// ---- 10L7–10L9: the added example: x - 1 edges of weight alpha in every MST
const g7 = L.maxWeightCount(ids('10L7add'), we('10L7add')), t7 = L.mstBrute(ids('10L7add'), we('10L7add')).trees, isMax = i => we('10L7add')[i][2] === 9;
eq('10L7 example: α, its edges, x, x − 1 (computed)', [g7.alpha, we('10L7add').filter(e => e[2] === 9).length, g7.comps.map(c => c.slice().sort().join('')).sort(), g7.answer], [9, 5, ['123', '45', '67'], 2]);
eq('10L7 example: five MSTs, two edges of weight 9 in each, five different pairs (computed)', [t7.map(t => t.filter(isMax).length), new Set(t7.map(t => t.filter(isMax).join())).size], [[2, 2, 2, 2, 2], 5]);
eq('10L7 example: (2,3) is in no MST (computed)', t7.some(t => t.some(i => we('10L7add')[i].slice(0, 2).join('') === '23')), false);
for (const k of ['9L8', '9R7']) {
  const n = ids(k), e = we(k), all = L.mstBrute(n, e).trees, cs = [...new Set(e.map(x => x[2]))];
  eq(`10L6 on ${k}: a path within C in G <=> one in every MST, for every pair and every edge cost C (computed)`, n.every((a, i) => n.slice(i + 1).every(b => cs.every(c => all.every(t => !!L.boundedPath(n, e, a, b, c) === L.pathOver(n, e, t, a, b).edges.every(x => e[x][2] <= c))))), true);
}
for (const k of ['9R7', '9L8']) eq(`10R11 on ${k}: agrees with a search over all MSTs, for every edge`, we(k).map((e, i) => L.inSomeMst(ids(k), we(k), i).answer), we(k).map((e, i) => L.mstBrute(ids(k), we(k)).trees.some(t => t.includes(i))));
const w17 = we('10R17'), n17 = ids('10R17'), at = e => w17.findIndex(([a, b]) => a === e[0] && b === e[1]), old = w17.slice(0, 9), T = G['10R17'].tree.map(at).sort((a, b) => a - b), fresh = G['10R17'].fresh.map(at);
eq('10R17 G has 9 edges, T is an MST of it (weights added), G′ has one more edge', [old.length, L.mstBrute(n17, old).trees.some(t => t.slice().sort((a, b) => a - b).join() === T.join()), fresh], [9, true, [9]]);
const two = [...T, ...fresh].map(i => w17[i]);
eq('10R18 an MST of G″ costs the same as an MST of G′', L.mstBrute(n17, two).cost, L.mstBrute(n17, w17).cost);

// ---- the animations end in success and show the slides' numbers
for (const [name, cfg] of Object.entries({ flowSteps: A.flowSteps, fordFulkerson: A.fordFulkerson, inSomeMst: A.inSomeMst, mstAfterAdd: A.mstAfterAdd, flowProof: A.flowProof }))
  for (const p of Object.keys(cfg.presets)) for (const m of cfg.modeIds || [undefined]) {
    const r = cfg.build(p, m), last = r.frames[r.frames.length - 1];
    eq(`animation ${name} ${p} ${m || ''}: ends ok, every line exists`, [!!(last.result && last.result.ok), r.frames.every(x => x.line == null || r.code.some(c => c.n === x.line))], [true, true]);
  }
};
