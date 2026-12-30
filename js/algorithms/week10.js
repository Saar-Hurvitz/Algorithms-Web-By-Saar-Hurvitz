/* ==========================================================================
   Frame generators for Week 10. For FlowView: improving a flow on the network alone
   (10L24–10L32) and Ford-Fulkerson on the network and its residual graph (10L35, 10L47,
   10L48, 10R40). For SetsView: is e in some MST (10R11) and the MST after adding edges
   (10R18). Pure logic, no DOM. See docs/ALGORITHM_ANIMATION.md.
   ========================================================================== */
window.Algorithms = window.Algorithms || {};

(function () {
  const G = Exercises.graphs, L = GraphLogic;
  const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const units = n => `${n} unit${n === 1 ? '' : 's'}`;
  const minOf = steps => (steps.length > 1 ? `min(${steps.map(x => x.cap).join(', ')})` : String(steps[0].cap));

  /* Everything both flow animations need about one network */
  function flowTools(g) {
    const ids = g.nodes.map(n => n[0]), edges = g.edges, cap = g.weights;
    const nm = v => (g.labels && g.labels[v] && g.labels[v].trim()) || v;
    const way = p => p.map(nm).join('-');
    const edge = k => `(${nm(edges[k][0])},${nm(edges[k][1])})`;
    const changes = s => s.on.map(x => `f${edge(x.k)}: ${s.f[x.k]} → ${s.next[x.k]}${x.dir < 0 ? ' (backward)' : ''}`).join(', ');
    const netStates = on => Object.fromEntries(on.map(x => [x.k, x.dir > 0 ? 'fl-path' : 'fl-back']));
    const resStates = on => Object.fromEntries(on.map(x => [`${x.k}${x.dir > 0 ? 'f' : 'b'}`, 'fl-path']));
    return { ids, edges, cap, nm, way, edge, changes, netStates, resStates };
  }

  /* ------------------------------------------------------------------------
     The proof that every cut measures F (10L19–10L21), on the flow of 10L18 and one cut S.
     Row v of the ledger is the equation of v: + for an edge leaving v, − for an edge entering it.
     ------------------------------------------------------------------------ */
  function buildFlowProof(presetId) {
    const { key, S } = Algorithms.flowProof.presets[presetId], g = G[key], T = flowTools(g), f = g.flow, F = L.flowValue(g.edges, f), cut = L.stCut(g.edges, g.weights, f, S);
    const inS = v => S.includes(v), all = g.edges.map((_, k) => k), list = ks => ks.map(T.edge).join(', '), set = `{${S.join(', ')}}`;
    const outOf = v => all.filter(k => g.edges[k][0] === v), into = v => all.filter(k => g.edges[k][1] === v), plus = ks => ks.map(k => f[k]).join(' + ');
    const none = all.filter(k => !inS(g.edges[k][0]) && !inS(g.edges[k][1])), both = all.filter(k => inS(g.edges[k][0]) && inS(g.edges[k][1]));
    const rows = S.map(v => ({ id: v, name: v, lhs: v === 's' ? 'F' : '0', terms: [...outOf(v).map(k => ({ id: `${k}+`, text: `+${f[k]}`, sub: T.edge(k) })), ...into(v).map(k => ({ id: `${k}-`, text: `−${f[k]}`, sub: T.edge(k) }))] }));
    const code = [
      { n: 1, text: 'By definition, for the source s, F = Σ[e∈out(s)] f(e) − Σ[e∈in(s)] f(e).' },
      { n: 2, text: 'Also, for every vertex v∈S-{s}, 0 = Σ[e∈out(v)] f(e) − Σ[e∈in(v)] f(e).' },
      { n: 3, text: 'Summing up, F = Σ[v∈S] ( Σ[e∈out(v)] f(e) − Σ[e∈in(v)] f(e) )' },
      { n: 4, text: 'There are four classes of edges.' },
      { n: 5, text: 'Consider an edge (x,y)' },
      { n: 6, text: '1. If x∉S and y∉S then f(e) does not appear on the r.h.s. at all.' },
      { n: 7, text: '2. If x∈S and y∈S, then f(e) appears on the r.h.s. once positively, in the equation for x, and once negatively, in the equation for y. Thus, in the summation it is canceled out.' },
      { n: 8, text: '3. If x∈S and y∉S, that is e∈out(S), then f(e) appears positively on the r.h.s. of the equation for x.' },
      { n: 9, text: '4. If x∉S and y∈S, that is e∈in(S), then f(e) appears negatively on the r.h.s. of the equation for y.' },
      { n: 10, text: 'Altogether, the r.h.s consists of the flow on edges in out(S) minus the flow on edges in in(S), as required.' },
      { n: 11, text: 'Formally, for every cut S, F = Σ[e∈out(S)] f(e) − Σ[e∈in(S)] f(e).' },
    ];
    const frames = [], counts = {}, shown = [], terms = {}, edges = {}, nodes = Object.fromEntries(S.map(v => [v, 'g4']));
    let total = '';
    const snap = (line, msg, { focus = {}, cur, pop = [], ...extra } = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push({ line, msg, counts: { ...counts }, f, netStates: { ...edges, ...focus }, nodeStates: { ...nodes, ...(cur ? { [cur]: 'cur' } : {}) }, ledger: { shown: [...shown], cur, terms: { ...terms }, total, pop }, vars: [`S = ${set}`, `F = ${F}`], ...extra });
    };
    const mark = (ks, state) => Object.fromEntries(ks.map(k => [k, state]));
    snap(null, `The flow of slide 18, with value F = ${F}. The vertices of S = ${set} are yellow. We show that this cut also measures ${F}.`);
    S.forEach(v => {
      const o = outOf(v), i = into(v);
      shown.push(v);
      snap(v === 's' ? 1 : 2, v === 's' ? `The equation of s: ${plus(o)} leaves s and ${i.length ? `${plus(i)} enters it` : 'nothing enters it'}, so F = ${F}.`
        : `The equation of ${v}: ${plus(o)} leaves and ${plus(i)} enters. By the vertex condition they are equal, so the difference is 0.`, { cur: v, focus: mark([...o, ...i], 'fl-path') });
    });
    total = `F = the sum of all ${S.length} rows`;
    snap(3, 'Add up the rows. On the left only F is left, because the other rows are 0. On the right are all the terms of the table.');
    snap(4, `Now go over the ${all.length} edges and see what each one adds to the right-hand side. There are four classes.`);
    snap(5, 'An edge (x,y) goes from x to y. Its class depends only on which of its two ends are in S.');
    Object.assign(edges, mark(none, 'fl-off'));
    snap(6, `Class 1, both ends outside S: ${list(none)}. ${none.length > 1 ? 'They are' : 'It is'} in no row, because only the vertices of S have a row.`);
    both.forEach(k => {
      const [x, y] = g.edges[k];
      edges[k] = 'fl-both'; terms[`${x}:${k}+`] = terms[`${y}:${k}-`] = 'cancel';
      snap(7, `Class 2, both ends in S: ${T.edge(k)} is +${f[k]} in the row of ${x} and −${f[k]} in the row of ${y}. Together they add 0.`, { pop: [`${x}:${k}+`, `${y}:${k}-`] });
    });
    const side = (ks, state, end, sign) => { Object.assign(edges, mark(ks, state)); return ks.map(k => { const id = `${g.edges[k][end]}:${k}${sign}`; terms[id] = state === 'fl-out' ? 'out' : 'in'; return id; }); };
    let ids = side(cut.out, 'fl-out', 0, '+');
    snap(8, `Class 3, out(S): ${list(cut.out)}. Each one appears once, with a plus, in the row of the vertex it leaves. Its other end is outside S and has no row, so nothing cancels it.`, { pop: ids });
    ids = side(cut.in, 'fl-in', 1, '-');
    snap(9, `Class 4, in(S): ${list(cut.in)}. ${cut.in.length > 1 ? 'Each one appears' : 'It appears'} once, with a minus, in the row of the vertex it enters.`, { pop: ids });
    total = `F = <b class="out">(${plus(cut.out)})</b> − <b class="in">(${plus(cut.in)})</b> = ${cut.flowOut} − ${cut.flowIn} = ${cut.net}`;
    const left = rows.flatMap(r => r.terms.map(t => `${r.id}:${t.id}`)).filter(id => terms[id] !== 'cancel').length;
    snap(10, `Only out(S) and in(S) are left: ${cut.flowOut} − ${cut.flowIn} = ${cut.net} = F.`);
    snap(11, `This cut measures F = ${cut.net}. The steps used only the vertex condition and the four classes, so they work for every flow and every s-t cut.`, { result: { ok: cut.net === F && left === cut.out.length + cut.in.length && none.length + both.length + left === all.length } });
    return { key, single: true, frames, code, list: [], ledger: { rows, name: 'One equation for every vertex of S' }, sections: [{ id: 'a', title: 'The equations', slide: '10L19', from: 1, to: 2 }, { id: 'b', title: 'Sum them up', slide: '10L19', from: 3, to: 4 }, { id: 'c', title: 'Four classes of edges', slide: '10L20', from: 5, to: 9 }, { id: 'd', title: 'What is left', slide: '10L21', from: 10, to: 11 }] };
  }
  Algorithms.flowProof = {
    presets: { sabd: { title: 'S = {s, a, b, d}', key: '10L18', S: ['s', 'a', 'b', 'd'] }, sacde: { title: 'S = {s, a, c, d, e}', key: '10L18', S: ['s', 'a', 'c', 'd', 'e'] } },
    defaultPreset: 'sabd', presetLabel: 'The cut (slide 18)', build: buildFlowProof,
  };

  /* ------------------------------------------------------------------------
     Improving a flow, on the network alone (10L24–10L32)
     ------------------------------------------------------------------------ */
  function buildFlowSteps(presetId) {
    const g = G[Algorithms.flowSteps.presets[presetId].key], T = flowTools(g);
    const frames = [], counts = {}, list = [], listStates = {};
    let f = g.flow ? g.flow.slice() : g.edges.map(() => 0);
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({ line, msg, counts: { ...counts }, f, netStates: {}, nodeStates: {}, listStates: { ...listStates }, vars: [`F = ${L.flowValue(g.edges, f)}`] }, extra));
    };
    const step = path => {
      const on = L.residualPath(L.residual(g.edges, g.weights, f), path), d = L.pathDelta(on);
      return { path, on, d, f, next: L.augmentFlow(f, on, d) };
    };
    const room = x => (x.dir > 0 ? `slack of ${T.edge(x.k)}: ${g.weights[x.k]} − ${f[x.k]} = ${x.cap}` : `flow on the backward edge ${T.edge(x.k)}: ${x.cap}`);
    const push = (line, s, lead) => {
      const states = T.netStates(s.on);
      f = s.next; list.push({ id: `p${list.length}`, text: T.way(s.path), sub: `δ = ${s.d}` }); listStates[`p${list.length - 1}`] = 'take';
      snap(line, `${lead} ${T.changes(s)}. The flow value is now ${L.flowValue(g.edges, f)}.`, { netStates: states, changed: s.on.map(x => x.k) });
    };
    const stuck = () => L.residualBfs(T.ids, L.residual(g.edges, g.weights, f).filter(x => x.dir > 0));
    let code, sections;
    if (presetId === '10L24') {
      code = [
        { n: 1, text: 'Is this a max-flow?' },
        { n: 2, text: 'No – we can increase the flow along the lower s-t path' },
        { n: 3, text: 'And now? Is this a max-flow?' },
        { n: 4, text: 'Right, no additional flow unit can be routed.' },
        { n: 5, text: 'But… we can also take back flow.' },
      ];
      sections = [{ id: 'a', title: 'First try', slide: '10L25', from: 1, to: 2 }, { id: 'b', title: 'And now?', slide: '10L26', from: 3, to: 3 }, { id: 'c', title: 'Take back flow', slide: '10L27', from: 4, to: 5 }];
      snap(1, `The flow of slide 14, with value ${L.flowValue(g.edges, f)}.`);
      const s = step(['s', 'e', 'f', 't']);
      snap(2, `Every edge of the lower path has room: ${s.on.map(room).join('; ')}. So ${units(s.d)} more can go through.`, { netStates: T.netStates(s.on) });
      push(2, s, `Add ${units(s.d)}:`);
      snap(3, 'Look for another s-t path with room on every edge.');
      const r = stuck(), S = r.reach, c = L.stCut(g.edges, g.weights, f, S);
      snap(4, `From s, edges with room lead only to ${S.filter(v => v !== 's').map(T.nm).join(' and ')}. Every edge that continues (orange) is full, so adding alone cannot help.`, { nodeStates: Object.fromEntries(S.map(v => [v, 'g3'])), netStates: Object.fromEntries(c.out.map(k => [k, 'fl-out'])) });
      snap(5, `The value is ${L.flowValue(g.edges, f)}, and slide 29 will bring it to 15 by taking back flow.`, { result: { ok: true } });
    } else {
      const pushText = 'Push flow forward on forward edges, deduct flow from backward edges.';
      const amountText = 'The amount of flow we can push (to be denoted δ): minimum of the slacks along the forward edges on the path and the flow along the backward edges on the path';
      const greedy = presetId === '10L30', at = greedy ? 6 : 2;
      code = greedy ? [
        { n: 1, text: 'Initial flow: f(e)=0 for all edges.' },
        { n: 2, text: 'Add 2 units along the path s-b-c-t' },
        { n: 3, text: 'Next, add 2 units along the path s-b-d-t' },
        { n: 4, text: 'There is no way to improve the flow greedily' },
        { n: 5, text: 'But- we can use an augmenting path that includes backward edges' },
        { n: 6, text: pushText }, { n: 7, text: amountText },
      ] : [{ n: 1, text: 'augmenting path s-w-u-v-t' }, { n: 2, text: pushText }, { n: 3, text: amountText }];
      sections = greedy ? [{ id: 'g', title: 'Improving greedily', slide: '10L30', from: 1, to: 2 }, { id: 's', title: 'Next step, then stuck', slide: '10L31', from: 3, to: 5 }, { id: 'p', title: 'Using an augmenting path', slide: '10L32', from: 6, to: 7 }]
        : [{ id: 'a', title: 'The path', slide: '10L29', from: 1, to: 1 }, { id: 'p', title: 'Using an augmenting path', slide: '10L32', from: 2, to: 3 }];
      const last = g.paths[g.paths.length - 1];
      if (greedy) {
        snap(1, 'The flow is 0 on every edge.');
        g.paths.slice(0, 2).forEach((p, i) => {
          const s = step(p);
          snap(2 + i, `The path ${T.way(p)}: ${s.on.map(room).join('; ')}. At most ${units(s.d)} fit.`, { netStates: T.netStates(s.on) });
          push(2 + i, s, `Add ${units(s.d)}:`);
        });
        const S = stuck().reach, c = L.stCut(g.edges, g.weights, f, S);
        snap(4, `Edges with room lead from s only to ${S.filter(v => v !== 's').map(T.nm).join(' and ')}. The edges that leave them (orange) are full.`, { nodeStates: Object.fromEntries(S.map(v => [v, 'g3'])), netStates: Object.fromEntries(c.out.map(k => [k, 'fl-out'])) });
      }
      const s = step(last), back = s.on.find(x => x.dir < 0);
      snap(greedy ? 5 : 1, `The path ${T.way(last)}. It crosses ${T.edge(back.k)} against its direction (purple): a backward edge, and f${T.edge(back.k)} = ${f[back.k]} > 0.`, { netStates: T.netStates(s.on) });
      snap(at + 1, `δ = min of: ${s.on.map(room).join('; ')}. So δ = ${s.d}.`, { netStates: T.netStates(s.on), vars: [`F = ${L.flowValue(g.edges, f)}`, `δ = ${s.d}`] });
      push(at, s, `Push ${units(s.d)}:`);
      const best = L.minCutBrute(T.ids, g.edges, g.weights).capacity, F = L.flowValue(g.edges, f);
      snap(null, `The flow is still legal, and its value is ${F}.`, { result: { ok: L.flowCheck(T.ids, g.edges, g.weights, f).ok && F === best } });
    }
    return { key: Algorithms.flowSteps.presets[presetId].key, single: true, frames, code, sections, list, listName: 'Paths used so far' };
  }
  Algorithms.flowSteps = {
    presets: { '10L24': { key: '10L14', title: 'Slides 24–27' }, '10L29': { key: '10L29', title: 'Slides 28–29' }, '10L30': { key: '10L30', title: 'Slides 30–32' } },
    defaultPreset: '10L30', build: buildFlowSteps,
  };

  /* ------------------------------------------------------------------------
     Ford-Fulkerson: network and residual graph
     modes: 'lecture' (10L35), 'recitation' (10R40), 'bfs' (10L47), 'widest' (10L48)
     ------------------------------------------------------------------------ */
  function buildFF(presetId, mode = 'lecture') {
    const key = Algorithms.fordFulkerson.presets[presetId].key, g = G[key], T = flowTools(g), rec = mode === 'recitation';
    const rule = mode === 'bfs' || mode === 'widest' ? mode : 'given';
    const run = L.fordFulkerson(T.ids, g.edges, g.weights, { rule, paths: g.paths });
    const code = rec ? [
      { n: 1, text: 'Initialize flow on all edges to 0' },
      { n: 2, text: 'while there is a path p from s to t in R do' },
      { n: 3, text: '   δ = min_{e∈p} c′(e)' },
      { n: 4, text: '   Flow δ along p and update forward and backward edges accordingly' },
      { n: 5, text: '   Update R along p' },
    ] : [
      { n: 1, text: 'Initialize flow: f(e)=0 for every e∈E.' },
      { n: 2, text: 'Repeat:' },
      { n: 3, text: '1. Build the residual network Rf with respect to the current flow f.' },
      { n: 4, text: '2. Find a path p from s to t in Rf.' },
      { n: 5, text: '3. Let δ = minimum capacity along p in Rf.' },
      { n: 6, text: '4. Augment δ units of flow along p and update f.' },
      { n: 7, text: 'Until there is no path from s to t in Rf.' },
    ];
    if (mode === 'bfs') code.push({ n: 8, text: 'Search for augmenting path using breadth-first search, i.e., the augmenting path is always a shortest path (minimal number of edges) from s to t in the residual network.' });
    if (mode === 'widest') code.push({ n: 8, text: 'In each iteration select an augmenting path with the maximal δ value.' });
    const sections = [{ id: 'f', title: rec ? 'FORD-FULKERSON(G, c)' : 'Ford-Fulkerson Method (G,s,t)', slide: rec ? '10R40' : '10L35', from: 1, to: rec ? 5 : 7 }];
    if (code.length === 8) sections.push({ id: 'r', title: mode === 'bfs' ? 'Step 2 in Edmonds-Karp' : 'Step 2, greedy selection', slide: mode === 'bfs' ? '10L47' : '10L48', from: 8, to: 8 });
    const find = code.length === 8 ? 8 : rec ? 2 : 4;

    const frames = [], counts = {}, listStates = {};
    let f = g.edges.map(() => 0), res = null, it = 0;
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({ line, msg, counts: { ...counts }, f, res, stale: !!res && res !== f, netStates: {}, resStates: {}, nodeStates: {}, listStates: { ...listStates },
        vars: [`F = ${L.flowValue(g.edges, f)}`, `iterations = ${it}`] }, extra));
    };
    const layers = lv => lv.map((l, i) => `${i}: ${l.map(T.nm).join(', ')}`).join(' | ');
    const tint = lv => Object.fromEntries(lv.flatMap((l, i) => l.map(v => [v, `g${(i % 4) + 1}`])));
    if (rec) res = f;
    snap(1, `The flow is 0 on every edge, so F = 0.${rec ? ' In R every edge has its full capacity, and there are no backward edges.' : ''}`);
    run.steps.forEach((s, i) => {
      if (!rec) {
        snap(2, `Iteration ${i + 1} begins.`);
        res = f;
        snap(3, i ? 'Build R_f: every edge gets c − f forward and f backward. Edges of capacity 0 are not drawn.' : 'Build R_f. With zero flow there is nothing to take back, so R_f = G.');
      }
      const net = T.netStates(s.on), on = T.resStates(s.on), vars = d => [`F = ${L.flowValue(g.edges, f)}`, `iterations = ${it}`, `p = ${T.way(s.path)}`, ...(d ? [`δ = ${s.d}`] : [])];
      const backs = s.on.filter(x => x.dir < 0).map(x => `(${T.nm(x.from)},${T.nm(x.to)})`);
      const backText = backs.length ? ` ${backs.join(', ')} ${backs.length > 1 ? 'are backward edges' : 'is a backward edge'}.` : '';
      if (mode === 'bfs') snap(8, `BFS from s, vertices by number of edges from s: ${layers(s.levels)}. A shortest path to t: ${T.way(s.path)}, ${s.path.length - 1} edges.${backText}`, { resStates: on, resNodes: tint(s.levels), vars: vars() });
      else if (mode === 'widest') {
        const all = L.residualPaths(s.res).map(p => L.pathDelta(L.residualPath(s.res, p)));
        snap(8, `R_f has ${all.length} simple s-t path${all.length === 1 ? '' : 's'}. The largest δ is ${Math.max(...all)}, on ${T.way(s.path)}.${backText}`, { resStates: on, vars: vars() });
      } else snap(find, `The path ${T.way(s.path)} goes from s to t in ${rec ? 'R' : 'R_f'}.${backText}`, { resStates: on, vars: vars() });
      snap(rec ? 3 : 5, `δ = ${minOf(s.on)} = ${s.d}, the smallest capacity on the path in ${rec ? 'R' : 'R_f'}.`, { resStates: on, vars: vars(true) });
      f = s.next; it++; listStates[i] = 'take';
      snap(rec ? 4 : 6, `${T.changes(s)}. The value grows by ${s.d}, to F = ${s.value}.`, { netStates: net, resStates: on, changed: s.on.map(x => x.k), vars: vars(true) });
      if (rec) { res = f; snap(5, `Update R: each edge of p loses ${s.d}, and the opposite edge gains ${s.d}.`, { resChanged: s.on.map(x => x.k), vars: vars(true) }); }
      else snap(7, 'This iteration did find a path, so go back to step 1 with the new flow.');
    });
    const S = run.S, c = L.stCut(g.edges, g.weights, run.f, S), setS = `{${S.map(T.nm).join(',')}}`, shade = Object.fromEntries(S.map(v => [v, 'g3']));
    if (!rec) { snap(2, `Iteration ${run.steps.length + 1} begins.`); res = f; snap(3, 'Build R_f for the last flow.'); }
    snap(find, `Search for a path from s: only ${setS} can be reached. There is no path to t.`, { resNodes: shade });
    if (!rec) snap(7, 'There is no path from s to t in R_f: stop.', { resNodes: shade });
    const best = L.minCutBrute(T.ids, g.edges, g.weights).capacity;
    snap(null, `Maximum flow: F = ${run.value}. S = ${setS} is a minimum cut: the edges leaving it (orange) are full, ${c.out.map(k => g.weights[k]).join(' + ')} = ${c.capacity}${c.in.length ? ', and the edges entering it (purple) carry 0' : ''}.`,
      { nodeStates: shade, resNodes: shade, netStates: { ...Object.fromEntries(c.out.map(k => [k, 'fl-out'])), ...Object.fromEntries(c.in.map(k => [k, 'fl-in'])) }, result: { ok: run.value === best && c.capacity === best } });
    return { key, frames, code, sections, list: run.steps.map((s, i) => ({ id: String(i), text: `p${sub(i + 1)} = ${T.way(s.path)}`, sub: `δ = ${s.d}` })), listName: 'Augmenting paths so far' };
  }
  const net = (key, title) => ({ key, title: title || G[key].title });
  Algorithms.fordFulkerson = {
    presets: { '10L36': net('10L36'), '10L45': net('10L45'), '10L30': net('10L30'), '10L12': net('10L12'), '10R22': net('10R22'), '10R42': net('10R42') },
    defaultPreset: '10L36', build: buildFF, modeIds: ['lecture', 'recitation', 'bfs', 'widest'],
  };

  /* ------------------------------------------------------------------------
     10R11: is e in some MST? (SetsView)
     ------------------------------------------------------------------------ */
  function buildInSome(presetId) {
    const p = Algorithms.inSomeMst.presets[presetId], ids = p.ids, w = p.wedges, k = w.findIndex(([a, b]) => p.e.includes(a) && p.e.includes(b));
    const [a, b, we] = w[k], r = L.inSomeMst(ids, w, k), nm = i => `(${w[i][0]},${w[i][1]})`, heavy = w.map((x, i) => i).filter(i => w[i][2] >= we);
    const code = [
      { n: 1, text: '1. Remove from the graph all the edges of weight at least w(e) (including e). Let G’ denote the resulting graph' },
      { n: 2, text: '2. Assume e = (a,b). Use DFS or BFS in order to determine whether a and b are connected in G’' },
      { n: 3, text: '   and return YES if and only if they are NOT.' },
    ];
    const frames = [], counts = {}, gone = Object.fromEntries(heavy.map(i => [i, 'gone'])), ends = { [a]: 'cur', [b]: 'cur' };
    const snap = (line, msg, extra) => { if (line != null) counts[line] = (counts[line] || 0) + 1; frames.push(Object.assign({ line, msg, counts: { ...counts }, sets: [], tint: {}, vars: [`e = ${nm(k)}`, `w(e) = ${we}`] }, extra)); };
    snap(null, `Does e = ${nm(k)}, of weight ${we}, appear in some MST?`, { edgeStates: { [k]: 'active' }, nodeStates: ends });
    snap(1, `Remove ${heavy.map(i => `${nm(i)} ${w[i][2]}`).join(', ')}: every edge of weight ${we} or more. G′ has only edges lighter than ${we}.`, { edgeStates: gone, nodeStates: ends });
    const comp = [a, ...r.comp.filter(v => v !== a)], set = [{ name: a, members: comp }], tint = { [a]: 2 }, paint = Object.fromEntries(comp.map(v => [v, 'g3']));
    snap(2, `Search G′ from ${a}: it reaches ${comp.length > 1 ? comp.slice(1).join(', ') : 'no other vertex'}.`, { edgeStates: gone, nodeStates: { ...paint, [b]: r.answer ? 'cur' : 'g3' }, sets: set, tint });
    const trees = L.mstBrute(ids, w).trees, uses = trees.filter(t => t.includes(k)), ok = r.answer === uses.length > 0, show = uses[0] || trees[0];
    const cheap = r.answer ? null : L.pathOver(ids, w, w.map((x, i) => i).filter(i => w[i][2] < we), a, b);
    snap(3, r.answer ? `${b} is not reached: ${a} and ${b} are not connected in G′. Return YES.` : `${b} is reached, along ${cheap.path.join('-')}: ${a} and ${b} are connected by cheaper edges. Return NO.`,
      { edgeStates: { ...gone, ...(cheap ? Object.fromEntries(cheap.edges.map(i => [i, 'mst-cyc'])) : {}) }, nodeStates: { ...paint, [b]: r.answer ? 'cur' : 'g3' }, sets: set, tint });
    snap(null, `Check: the graph has ${trees.length} MST${trees.length > 1 ? 's' : ''}, and ${uses.length ? `${uses.length} of them contain${uses.length === 1 ? 's' : ''}` : 'none contains'} ${nm(k)}. ${uses.length ? 'One that does' : 'An MST'} is drawn in blue.`,
      { edgeStates: { ...Object.fromEntries(show.map(i => [i, 'mst-blue'])), ...(uses.length ? {} : { [k]: 'mst-red' }) }, result: { ok } });
    return { kind: 'graph', noNames: true, frames, code, sections: [{ id: 's', title: 'Solution 2', slide: '10R11', from: 1, to: 3 }], setsName: 'Reached from a in G′' };
  }
  const some = (key, e, title) => Object.assign(Algorithms.mstPreset(key, title), { e: e.split('-') });
  Algorithms.inSomeMst = {
    presets: { '9R7ef': some('9R7', 'e-f', 'Week 9 recitation graph, e = (e,f)'), '9R7cd': some('9R7', 'd-c', 'Week 9 recitation graph, e = (d,c)'), '9L8': some('9L8', '2-7', 'Week 9 lecture graph, e = (2,7)') },
    defaultPreset: '9R7ef', pickLabel: 'Edge', build: buildInSome,
  };

  /* ------------------------------------------------------------------------
     10R18: an MST of G′ from T and the new edges (SetsView)
     ------------------------------------------------------------------------ */
  function buildAfterAdd() {
    const p = Algorithms.mstAfterAdd.presets['10R17'], g = G['10R17'], ids = p.ids, w = p.wedges, same = ([a, b], [c, d]) => (a === c && b === d) || (a === d && b === c);
    const at = list => list.map(e => w.findIndex(x => same(x, e))), T = at(g.tree), fresh = at(g.fresh), rest = w.map((x, i) => i).filter(i => !T.includes(i) && !fresh.includes(i));
    const code = [
      { n: 1, text: '1. Construct a new graph G’’=(V,E’’), where E’’=(E’\\E) ∪ E_T (namely, all the edges in T and the new edges in G’).' },
      { n: 2, text: '2. Run Prim (or Kruskal) on G’’ and return the resulting MST.' },
    ];
    const paint = (list, st) => Object.fromEntries(list.map(i => [i, st])), nm = i => `(${w[i][0]},${w[i][1]})`, frames = [], counts = {}, listStates = {};
    const snap = (line, msg, edgeStates, extra) => { if (line != null) counts[line] = (counts[line] || 0) + 1; frames.push(Object.assign({ line, msg, counts: { ...counts }, sets: [], edgeStates, listStates: { ...listStates }, vars: [`|E′| = ${w.length}`, `|E″| = ${T.length + fresh.length}`] }, extra)); };
    const cost = t => t.reduce((s, i) => s + w[i][2], 0), hidden = paint(fresh, 'removed');
    snap(null, `The graph G, with ${w.length - fresh.length} edges.`, hidden, { hideList: true, vars: [`|E| = ${w.length - fresh.length}`] });
    snap(null, `T, an MST of G, in blue. It is given. Its weight is ${cost(T)}.`, { ...hidden, ...paint(T, 'mst-blue') }, { hideList: true, vars: [`|E| = ${w.length - fresh.length}`] });
    snap(null, `G′ has one more edge, ${fresh.map(nm).join(', ')} (yellow), of weight ${w[fresh[0]][2]}.`, { ...paint(T, 'mst-blue'), ...paint(fresh, 'yel') }, { hideList: true, vars: [`|E′| = ${w.length}`] });
    const drop = paint(rest, 'removed');
    snap(1, `G″ keeps only the ${T.length} edges of T and the new edge. The other ${rest.length} edges of G are left out.`, { ...drop, ...paint(fresh, 'yel') });
    const sub2 = [...T, ...fresh].sort((x, y) => w[x][2] - w[y][2]), run = L.kruskalRun(ids, sub2.map(i => w[i])), edge = {};
    sub2.forEach((i, j) => {
      const before = sub2.slice(0, j).filter(x => edge[x] === 'mst-blue'), cyc = L.pathOver(ids, w, before, w[i][0], w[i][1]);
      edge[i] = cyc.path ? 'mst-red' : 'mst-blue'; listStates[i] = cyc.path ? 'skip' : 'take';
      snap(2, cyc.path ? `Kruskal on G″: ${nm(i)}, weight ${w[i][2]}, closes the cycle ${[...cyc.path, cyc.path[0]].join('-')}. Skip it.` : `Kruskal on G″: ${nm(i)}, weight ${w[i][2]}, closes no cycle. Add it.`, { ...drop, ...edge });
    });
    const mine = sub2.filter(i => edge[i] === 'mst-blue'), best = L.mstBrute(ids, w).cost;
    snap(null, `The result weighs ${cost(mine)}, and so does an MST of the whole G′. None of the ${rest.length} left-out edges was needed.`, { ...paint(rest, 'gone'), ...edge }, { result: { ok: cost(mine) === best && run.T.length === mine.length } });
    return { kind: 'graph', hideSets: true, frames, code, sections: [{ id: 's', title: 'Solution', slide: '10R18', from: 1, to: 2 }], list: sub2.map(i => ({ id: String(i), text: nm(i), sub: w[i][2] })), listName: 'E″, sorted' };
  }
  Algorithms.mstAfterAdd = { presets: { '10R17': Algorithms.mstPreset('10R17') }, defaultPreset: '10R17', build: buildAfterAdd };
})();
