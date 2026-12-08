// Week 8: what the slides state, compared with what the site computes.
module.exports = ({ eq, L, G, A }) => {
const ids = k => G[k].nodes.map(n => n[0]);
const we = k => G[k].edges.map(([a, b], i) => [a, b, G[k].weights[i]]);
const eIdx = (k, [a, b]) => G[k].edges.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
const set = list => list.slice().sort((a, b) => a - b);

// ---- 8L5–8L11: doughnuts (no example on the slides; the added one is checked against brute force)
const dn = G['8L5add'], dg = L.doughnutGreedy(dn.w, dn.g);
eq('8L6 added example: greedy makes as many kids happy as the best assignment', dg.happy, L.doughnutBest(dn.w, dn.g));
eq('8L11: an optimal solution agrees with the greedy assignment of 8L6; checked on every input with ≤ 3 kids and ≤ 3 doughnuts of weight 1–4', (() => {
  const vals = [1, 2, 3, 4], lists = n => (n === 0 ? [[]] : lists(n - 1).flatMap(l => vals.map(v => [...l, v])));
  for (let a = 1; a <= 3; a++) for (let b = 1; b <= 3; b++) for (const w of lists(a)) for (const g of lists(b)) if (L.doughnutGreedy(w, g).happy !== L.doughnutBest(w, g)) return false;
  return true;
})(), true);

// ---- 8L16–8L20: fixed- and variable-length codes
const h = G['8L16'];
eq('8L16 fixed length: 3 bits × 100000 = 300000 bits', L.codeCost(h.chars, h.fixed) * h.unit, 300000);
eq('8L17 c(aabddcaa) = 000000001011011010000000', L.encodeWord(h.fixed, h.word), '000000001011011010000000');
const ft = L.codeTree(h.fixed);
eq('8L17 decoding the triplets gives aabddcaa back', L.decodeBits(ft.nodes, '', '000000001011011010000000', n => [n.left, n.right], n => n.letter != null).letters.map(v => ft.nodes[v].letter).join(''), 'aabddcaa');
eq('8L18 C(a)=0, C(b)=01, C(c)=10 is not prefix-free (0 is a prefix of 01)', [L.codeTree({ a: '0', b: '01', c: '10' }).prefixFree, L.encodeWord({ a: '0', b: '01', c: '10' }, 'ac'), L.encodeWord({ a: '0', b: '01', c: '10' }, 'ba')], [false, '010', '010']);
eq('8L20 variable length: 45000·1 + 13000·3 + 12000·3 + 16000·3 + 9000·4 + 5000·4 = 224000', L.codeCost(h.chars, h.variable) * h.unit, 224000);
eq('8L20 the variable code is prefix-free', L.codeTree(h.variable).prefixFree, true);
eq('8L20 improving by ~25%: 1 − 224000/300000 ≈ 0.25', Math.round((1 - 224 / 300) * 100), 25);

// ---- 8L21: the fixed-length tree, its internal vertices marked with the sums 100, 86, 14, 58, 28, 14
const sumOf = (nodes, v) => (nodes[v].letter ? h.chars.find(c => c.id === nodes[v].letter).p : [nodes[v].left, nodes[v].right].filter(x => x != null).reduce((s, x) => s + sumOf(nodes, x), 0));
eq('8L21 sums: root 100, 0 → 86, 1 → 14, 00 → 58, 01 → 28, 10 → 14', ['', '0', '1', '00', '01', '10'].map(v => sumOf(ft.nodes, v)), [100, 86, 14, 58, 28, 14]);
eq('8L21 the fixed-length tree is not full (vertex 1 has one child)', [ft.full, ft.unary], [false, ['1']]);

// ---- 8L22: encoding and decoding with the tree
const t22 = G['8L22'], tr22 = L.codeTree(t22.codes);
eq('8L22 c(aabddcaa) = 00100111110100', L.encodeWord(t22.codes, t22.word), t22.bits);
eq('8L22 decoding 00100111110100 gives aabddcaa', L.decodeBits(tr22.nodes, '', t22.bits, n => [n.left, n.right], n => n.letter != null).letters.map(v => tr22.nodes[v].letter).join(''), t22.word);

// ---- 8L23: the optimal tree of Example 2 has cost 224 (thousands), the same as 8L20
eq('8L23 B(T) of the tree drawn on 8L23 (= the code of 8L20) = 224', L.codeCost(h.chars, h.variable), 224);

// ---- 8L26–8L30: Huffman on a–f
const run = L.huffmanRun(h.chars);
eq('8L26–8L29 merges: e+f = 14, b+c = 25, d+14 = 30, 25+30 = 55, a+55 = 100', run.steps.map(s => `${s.left}+${s.right}=${s.p}`), ['e+f=14', 'b+c=25', 'd+n1=30', 'n2+n3=55', 'a+n4=100']);
eq('8L26–8L29 every merge takes two roots of minimal p', run.legal, true);
eq('8L30 code words a 0, b 100, c 101, d 110, e 1110, f 1111', run.codes, h.codes);
eq('8L30 Huffman\'s tree costs 224, the same as the code of 8L20 (both optimal)', run.cost, 224);
eq('8L24 |C| − 1 = 5 merging operations', run.steps.length, h.chars.length - 1);

// ---- 8L31–8L36: optimality (checked on small inputs: Huffman's cost = the cheapest full tree)
eq('8L36 Huffman is optimal: its cost equals the best prefix-free code on every frequency vector of 4 letters, 1–6',
  (() => {
    const shapes = [['00', '01', '10', '11'], ['0', '10', '110', '111']];
    const perms = a => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) for (let d = 1; d <= 6; d++) {
      const cs = [{ id: 'a', p: a }, { id: 'b', p: b }, { id: 'c', p: c }, { id: 'd', p: d }];
      let best = Infinity;
      shapes.forEach(s => perms(s).forEach(p => { best = Math.min(best, cs.reduce((t, x, i) => t + x.p * p[i].length, 0)); }));
      if (L.huffmanRun(cs).cost !== best) return false;
    }
    return true;
  })(), true);
eq('8L31 Huffman\'s trees are full', [h, G['8R5'], G['8R20']].every(g => L.codeTree(L.huffmanRun(g.chars, g.merges).codes).full), true);

// ---- 8R5–8R19: recitation exercise 1
const r5 = G['8R5'], run5 = L.huffmanRun(r5.chars, r5.merges);
eq('8R7–8R10 merges: C+E = 20, A+B = 30, 30+20 = 50, D+50 = 100', run5.steps.map(s => s.p), [20, 30, 50, 100]);
eq('8R7–8R10 the slide\'s merges are legal minimal pairs', run5.legal, true);
eq('8R10 code words D 0, A 100, B 101, C 110, E 111', Object.entries(run5.codes).sort(), Object.entries(r5.codes).sort());
eq('8R13 the encoding of dba is 0101100', L.encodeWord(run5.codes, r5.word), r5.encoded);
eq('8R19 the decoding of 1010110100 is bdca', L.decodeBits(run5.nodes, run5.root, r5.bits).letters.join(''), r5.decoded);
eq('8R10 the default tie-break gives the same cost as the slide\'s tree', L.huffmanRun(r5.chars).cost, run5.cost);

// ---- 8R20–8R35: Fin22B
const f = G['8R20'], fa = f.answer, fchars = f.letters.map(a => ({ id: a, p: fa.p[a] }));
eq('8R29 the answer keeps the given cells', Object.entries(f.given.p).every(([a, p]) => fa.p[a] === p) && Object.entries(f.given.code).every(([a, c]) => fa.code[a] === c), true);
eq('8R29 frequencies sum to 1 (in hundredths, 100)', Object.values(fa.p).reduce((s, x) => s + x, 0), 100);
eq('8R29 p(a) ≥ p(b) ≥ p(c) ≥ p(d) ≥ p(e)', ['a', 'b', 'c', 'd', 'e'].every((a, i, l) => i === 0 || fa.p[l[i - 1]] >= fa.p[a]), true);
const frun = L.huffmanRun(f.chars, f.merges);
eq('8R31–8R35 the verifying run: 0.05, 0.15, 0.25, 0.4, 1.0', frun.steps.map(s => s.p), [5, 15, 25, 40, 100]);
eq('8R31–8R35 its merges are legal (ties: d joins 0.05, b joins c)', frun.legal, true);
eq('8R35 it produces the code words of the table', frun.codes, fa.code);
eq('8R29 Huffman can produce the table (searching every tie-break)', !!L.huffmanCanProduce(fchars, fa.code), true);
eq('8R21 a appears the majority of the time: a 1-letter code', fa.code.a.length, 1);

// ---- 8R36–8R40: which codes can Huffman produce
G['8R36'].candidates.forEach(c => {
  const t = L.codeTree(c.codes);
  const verdict = !t.prefixFree ? 'prefix' : !t.full ? 'full' : L.huffmanCanProduce(L.dyadicFrequencies(c.codes), c.codes) ? 'yes' : 'no';
  eq(`${c.slide} ${c.name} verdict: ${c.answer}`, verdict, c.answer);
  if (c.freqs) {
    const cs = Object.keys(c.codes).map((a, i) => ({ id: a, p: c.freqs[i] }));
    eq(`${c.slide} ${c.name} the slide's frequencies ${c.freqs.join(', ')} produce it`, !!L.huffmanCanProduce(cs, c.codes), true);
  }
});
const ii = L.huffmanRun(Object.keys(G['8R36'].candidates[1].codes).map((a, i) => ({ id: a, p: G['8R36'].candidates[1].freqs[i] })));
eq('8R38 ⚠️ the vertex over C and (D,E) is 25 + 25 = 50, not the 40 drawn', ii.steps.map(s => s.p), [25, 50, 50, 100]);
eq('8R39 (iii): A = 0 is a prefix of B = 01', L.codeTree(G['8R36'].candidates[2].codes).prefixPair, ['A', 'B']);
eq('8R40 (iv): vertex 10 has a single child, so B could be 10', L.codeTree(G['8R36'].candidates[3].codes).unary, ['10']);

// ---- 8L38–8L40: the MST example
const mb = L.mstBrute(ids('8L38'), we('8L38'));
eq('8L39 the cheapest spanning tree costs 18+19+4+10+17+64 = 132', mb.cost, 18 + 19 + 4 + 10 + 17 + 64);
eq('8L39 and it is the tree drawn (the only cheapest one)', mb.trees.map(set), [set(G['8L38'].mst.map(e => eIdx('8L38', e)))]);
eq('8L72 Kruskal on 8L38 finds the same tree', set(L.kruskalRun(ids('8L38'), we('8L38')).T), set(G['8L38'].mst.map(e => eIdx('8L38', e))));

// ---- 8L46–8L55: the blue/red example, step by step
const g46 = G['8L46'], w46 = we('8L46'), colors = w46.map(() => 'black');
g46.script.forEach(s => {
  const k = eIdx('8L46', s.edge);
  const r = s.rule === 'blue' ? L.blueRuleApplies(w46, colors, s.U, k) : L.redRuleApplies(w46, colors, s.cycle, k);
  eq(`${s.slide} the ${s.rule} rule applies: ${s.rule === 'blue' ? `cut {${s.U}}` : `cycle (${s.cycle.join('-')})`} → (${s.edge}) ${s.rule}`, r.ok, true);
  eq(`${s.slide} and the site's own test agrees`, (s.rule === 'blue' ? L.canColorBlue : L.canColorRed)(ids('8L46'), w46, colors, k).ok, true);
  colors[k] = s.rule;
});
const fin = g46.final;
eq('8L55 final: blue, red and black edges as drawn', [set(fin.blue.map(e => eIdx('8L46', e))), set(fin.red.map(e => eIdx('8L46', e))), set(fin.black.map(e => eIdx('8L46', e)))],
  [set(colors.map((c, k) => k).filter(k => colors[k] === 'blue')), set(colors.map((c, k) => k).filter(k => colors[k] === 'red')), set(colors.map((c, k) => k).filter(k => colors[k] === 'black'))]);
eq('8L44 we stop at n − 1 = 6 blue edges', colors.filter(c => c === 'blue').length, ids('8L46').length - 1);
eq('8L55 the blue edges form an MST (cost 10)', [colors.reduce((s, c, k) => s + (c === 'blue' ? w46[k][2] : 0), 0), L.mstBrute(ids('8L46'), w46).cost], [10, 10]);
{ const c50 = w46.map(() => "black"); g46.script.slice(0, 4).forEach(s => { c50[eIdx("8L46", s.edge)] = s.rule; });
  eq("8L50 tie: (1,6) also costs 3, so the red rule could color it instead of (2,7)", L.canColorRed(ids("8L46"), w46, c50, eIdx("8L46", ["1", "6"])).ok, true); }

// ---- 8L72–8L82: Kruskal
const kr = L.kruskalRun(ids('8L46'), w46);
eq('8L73 the sorted list {7,4} {2,1} {7,5} {5,6} {5,4} {1,6} {2,7} {2,3} {3,4} {1,5}', kr.sorted.map(k => w46[k].slice(0, 2).join(',')), ['7,4', '2,1', '7,5', '5,6', '5,4', '1,6', '2,7', '2,3', '3,4', '1,5']);
eq('8L74–8L82 taken / rejected, edge by edge', kr.steps.map(s => s.take), g46.kruskal);
eq('8L82 Kruskal ends with the MST of 8L55', set(kr.T), set(fin.blue.map(e => eIdx('8L46', e))));
eq('8L72 proof: a rejected edge is the most expensive on the cycle it closes (red rule)', kr.steps.filter(s => !s.take).every(s => s.cycleEdges.every(x => w46[x][2] <= w46[s.k][2])), true);
const k44 = L.kruskalRun(ids('8R44'), we('8R44'));
eq('8R45 sorted: 1, 3, 4, 5, 7, 9, 11, 12, 15', k44.sorted.map(k => we('8R44')[k][2]), G['8R44'].kruskalWeights);
eq('8R45–8R53 taken / rejected (11 and 12 red)', k44.steps.map(s => s.take), G['8R44'].kruskal);
eq('8R53 the MST costs 44, the cheapest (trying every spanning tree)', [k44.cost, L.mstBrute(ids('8R44'), we('8R44')).cost], [44, 44]);
};
