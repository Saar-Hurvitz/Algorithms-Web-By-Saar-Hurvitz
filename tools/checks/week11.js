// Week 11: what the slides state, compared with what the site computes.
module.exports = ({ eq, L, G, A }) => {
const ids = k => G[k].nodes.map(n => n[0]), E = k => G[k].edges, C = k => G[k].weights;
const nm = (k, list) => list.map(i => E(k)[i].join('')).sort();
const srt = s => s.split(' ').sort();
const run = (k, o = {}) => L.fordFulkerson(ids(k), E(k), C(k), { paths: G[k].paths, s: G[k].src || 's', t: G[k].dst || 't', ...o });
const res = (k, f) => L.residual(E(k), C(k), f).map(x => `${x.from}${x.to}${x.cap}`).sort();
const all = k => E(k).map((_, i) => i);
const last = r => r.frames[r.frames.length - 1];

// ---- 11L2–11L4: the review example
eq('11L2 the flow is legal', L.flowCheck(ids('11L2'), E('11L2'), C('11L2'), G['11L2'].flow).ok, true);
eq('11L4 F = 13 = 16 − 3, C(S) = 17', (c => [L.flowValue(E('11L2'), G['11L2'].flow), c.flowOut, c.flowIn, c.net, c.capacity])(L.stCut(E('11L2'), C('11L2'), G['11L2'].flow, [...'sabcd'])), [13, 16, 3, 13, 17]);

// ---- 11L8–11L20: the full Ford-Fulkerson run
const r8 = run('11L8');
eq('11L9–11L17 δ = 8, 2, 6, 2, 1', r8.steps.map(s => s.d), [8, 2, 6, 2, 1]);
eq('11L10–11L18 the flow values 8, 10, 16, 18, 19', r8.steps.map(s => s.value), [8, 10, 16, 18, 19]);
eq('11L10–11L18 the five drawn flows', r8.steps.map(s => s.next), G['11L8'].flows);
eq('11L11 R_f of iteration 2', res('11L8', G['11L8'].flows[0]), srt('s22 2s8 s310 232 244 528 359 546 4t10 5t2 t58'));
eq('11L13 R_f of iteration 3', res('11L8', G['11L8'].flows[1]), srt('2s10 s310 322 244 528 357 532 546 4t10 t510'));
eq('11L15 R_f of iteration 4', res('11L8', G['11L8'].flows[2]), srt('2s10 s34 3s6 322 244 528 351 538 456 4t4 t46 t510'));
eq('11L17 R_f of iteration 5', res('11L8', G['11L8'].flows[3]), srt('2s10 s32 3s8 232 242 422 528 351 538 456 4t2 t48 t510'));
eq('11L19 R_f of iteration 6: no s-t path', [res('11L8', G['11L8'].flows[4]), L.residualBfs(ids('11L8'), L.residual(E('11L8'), C('11L8'), r8.f)).path], [srt('2s10 s31 3s9 232 241 423 251 527 539 456 4t1 t49 t510'), null]);
eq('11L20 S = {s,3}, cut capacity 19 = flow value', [r8.S, L.stCut(E('11L8'), C('11L8'), r8.f, r8.S).capacity, r8.value], [['s', '3'], 19, 19]);
eq('11L8 the animation ends ok', last(A.fordFulkerson.build('11L8', 'lecture')).result, { ok: true });

// ---- 11L31–11L35: matchings
const mc = (k, M) => L.matchingCheck(ids(k), E(k), M);
const at = (k, list) => list.split(' ').map(p => E(k).findIndex(([a, b]) => a + b === p));
eq('11L31 {(a,d),(b,e)} is a matching, {(a,d),(c,d)} is not', [mc('11L31', at('11L31', 'ad be')).ok, mc('11L31', at('11L31', 'ad cd')).ok], [true, false]);
const [m1, m2, m3] = G['11L34'].slideM, max34 = L.maxMatchingBrute(ids('11L34'), E('11L34')).length;
eq('11L34 left: a matching; middle: maximal; right: maximum', [[mc('11L34', m1).ok, mc('11L34', m1).maximal], [mc('11L34', m2).ok, mc('11L34', m2).maximal, m2.length < max34], [mc('11L34', m3).ok, m3.length === max34]], [[true, false], [true, true, true], [true, true]]);
eq('11L35 the drawn matching is full for V1: |M| = |V1| = 4 ≤ |V2| = 5', [mc('11L35', G['11L35'].slideM[0]).ok, G['11L35'].slideM[0].length, ids('11L35').filter(v => v[0] === 'u').length, ids('11L35').filter(v => v[0] === 'v').length], [true, 4, 4, 5]);

// ---- 11L36–11L40: N is the construction of the slide, and |M| = F
const nOf = (k, extra) => [...E(k).map(e => e.join('>')), ...extra].sort();
const netEdges = k => E(k).map(e => e.join('>')).sort();
const U = [1, 2, 3, 4].map(i => `s>u${i}`), V = [1, 2, 3, 4].map(i => `v${i}>t`);
eq('11L37 N = E and (s,u), (v,t), all of capacity 1', [netEdges('11L37N'), C('11L37N').every(c => c === 1)], [nOf('11L37', [...U, ...V]), true]);
eq('11L38 the maximum matching has the size of the maximum flow (computed: 3)', [run('11L37N').value, L.maxMatchingBrute(ids('11L37'), E('11L37')).length], [3, 3]);
eq('the second flow of the animation is the maximal matching of 11L34', all('11L37').filter(i => run('11L37N').steps[1].next[i]), m2);

// ---- 11L42: capacities r_j, ∞, b_i
eq('11L42 N: r_j on (s,movie), ∞ on the copies, b_i on (disk,t)', [netEdges('11L42N'), JSON.stringify(C('11L42N').map(String)) === JSON.stringify([...E('11L42').map(() => 'Infinity'), ...G['11L42'].r, ...G['11L42'].b].map(String))], [nOf('11L42', [1, 2, 3, 4].flatMap(i => [`s>m${i}`, `d${i}>t`])), true]);
eq('11L42 with the added numbers: 10 of 11 requests, a legal flow (computed)', (r => [r.value, L.flowCheck(ids('11L42N'), E('11L42N'), C('11L42N'), r.f).ok])(run('11L42N')), [10, true]);

// ---- 11L46: B = 12 exists, B = 25 does not (computed: the maximum is 19)
eq('11L46 the max flow in G′ is min(B, 19)', [run('11L46a').value, run('11L46b').value], [12, 19]);
eq('11L46 the two answers', [last(A.flowOfValue.build('11L46a')).result.ok, last(A.flowOfValue.build('11L46b')).result.ok], [true, false]);

// ---- 11L48–11L56: connectivity and disjoint paths on the graph of 11L52
eq('11L49 max flow with unit capacities = fewest edges to remove (computed: 2)', [run('11L48N').value, L.separateBrute(E('11L48'), ['s'], ['t']).length], [2, 2]);
eq('11L52 s-a-c-t and s-b-t are paths of G and vertex-disjoint; no larger set exists', [['s>a', 'a>c', 'c>t', 's>b', 'b>t'].every(e => netEdges('11L52').includes(e)), L.disjointBrute(E('11L52')).length], [true, 2]);
const split = E('11L52').map(([a, b]) => `${a === 's' ? 's' : a + '_out'}>${b === 't' ? 't' : b + '_in'}`);
eq('11L53 N: the 8 edges of G and the 3 inner edges, all of capacity 1', [netEdges('11L53N'), C('11L53N').every(c => c === 1)], [[...split, 'a_in>a_out', 'b_in>b_out', 'c_in>c_out'].sort(), true]);
eq('11L53 F = 2, along the two paths of 11L52 (computed)', [run('11L53N').value, run('11L53N').steps.map(s => [...new Set(s.path.map(v => v.replace(/_.*/, '')))].join('-'))], [2, ['s-a-c-t', 's-b-t']]);

// ---- 11R6–11R10: rounding up
eq('11R6 20 → 20, 21, 24, 27 for k = 2, 3, 6, 9', [2, 3, 6, 9].map(k => L.roundUpTo(20, k)), [20, 21, 24, 27]);
const rounded = (k, m) => L.fordFulkerson(ids(k), E(k), C(k).map(c => L.roundUpTo(c, m)), { rule: 'bfs' }).value;
eq('11R10 k = 3: capacities 3, 5 → 3, 6 and F = F′ (the value 3 is computed)', [C('11R10').map(c => L.roundUpTo(c, 3)), run('11R10').value, rounded('11R10', 3)], [[3, 6], 3, 3]);
eq('11R8 F′ is a multiple of k: tried on 11L8 and 11R10 for k = 2…9 (computed)', ['11L8', '11R10'].every(g => [2, 3, 4, 5, 6, 7, 8, 9].every(k => rounded(g, k) % k === 0)), true);

// ---- 11R12: several sources
eq('11R12 G′ adds (s′,s_i) and (t_j,t′) with capacity ∞', [netEdges('11R11N'), C('11R11N').slice(6).every(c => c === Infinity)], [nOf('11R11', ['s′>s1', 's′>s2', 't1>t′', 't2>t′']), true]);
eq('11R13 the flow of G′ is a flow of the same value in G (computed)', last(A.flowManySources.build('11R11')).result, { ok: true });

// ---- 11R14–11R20: upward critical edges
const crit = k => L.upwardCritical(ids(k), E(k), C(k));
eq('11R15 no upward critical edge', crit('11R15').critical, []);
eq('11R18 the drawn flow is the maximum flow', run('11R18', { rule: 'bfs' }).f, G['11R18'].flow);
eq('11R18 the drawn R_f', res('11R18', G['11R18'].flow), srt('bs2 bt1 tb2 sc2 cs1 tc1'));
eq('11R18 S = {s,c}, T = {b,t}, critical: (s,b), (c,t)', (u => [u.S, u.T, nm('11R18', u.critical)])(crit('11R18')), [['s', 'c'], ['b', 't'], ['ct', 'sb']]);
for (const k of ['11R18', '11R15', '11L8']) {
  const r = L.raiseEach(ids(k), E(k), C(k)), cuts = L.minCutBrute(ids(k), E(k), C(k)).cuts;
  eq(`11R19 ${k}: solution 2 finds the same edges as the naive solution`, crit(k).critical, all(k).filter(i => r.after[i] > r.base));
  eq(`11R19 ${k}: upward critical = in every min-cut`, crit(k).critical, all(k).filter(i => cuts.every(S => S.includes(E(k)[i][0]) && !S.includes(E(k)[i][1]))));
  eq(`11R16, 11R17 ${k}: both animations end ok`, [last(A.criticalNaive.build(k)).result.ok, last(A.criticalFast.build(k)).result.ok], [true, true]);
}

// ---- 11R21–11R29: monkeys and bananas
const J = G['11R21'];
eq('11R22 N as constructed on 11R23', (n => [n.edges.map(e => e.join('>')).sort(), JSON.stringify(n.cap.map(String)) === JSON.stringify(C('11R22N').map(String))])(L.monkeyNetwork(ids('11R21'), J.edges, J.from, J.to)), [netEdges('11R22N'), true]);
eq('11R21 the three red edges separate the monkeys from the bananas; no fewer do (computed)', [nm('11R21', J.slideCut), L.pathWithout(J.edges, J.slideCut, J.from, J.to), L.separateBrute(J.edges, J.from, J.to).length], [['M1B1', 'M1p', 'M2B2'], null, 3]);
eq('11R23 the cut of the animation is the red edges of 11R21', (r => [r.value, nm('11R22N', L.stCut(E('11R22N'), C('11R22N'), r.f, r.S).out)])(run('11R22N', { rule: 'bfs' })), [3, ['M1B1', 'M1p', 'M2B2']]);
const spots = L.monkeySpots(ids('11R21'), J.edges, J.from, J.to);
eq('11R27 the two drawn new monkeys, q and w, are in the answer; so is p, which the slide does not draw (computed)', spots.spots, ['p', 'q', 'w']);
eq('11R28 checked one vertex at a time with a new monkey: 3, 3, 4, 3 (computed)', ids('11R21').filter(v => !J.from.includes(v) && !J.to.includes(v)).map(v => L.separateBrute(J.edges, [...J.from, v], J.to).length), [3, 3, 4, 3]);

// ---- every animation of the week ends as it should
for (const n of ['flowMatching', 'flowVideo', 'flowConnectivity', 'flowDisjoint', 'flowMonkeys', 'newMonkey']) for (const p in A[n].presets) eq(`${n} ${p}: ends ok`, last(A[n].build(p)).result, { ok: true });
};
