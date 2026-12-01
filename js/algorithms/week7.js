/* ==========================================================================
   Frame generators for week 7 drawn by AlgoView (the graph view):
   - is (u,v) on every / some s-t shortest path (7L13, 7L15), and the wrong
     idea of 7L16 (lower w(u,v)), each Bellman-Ford run shown sweep by sweep;
   - Min-Tree-Vertex-Cover (7R12) on the tree of 7R10;
   - Dijkstra on the reversed ant hill G′ (7R21), an added preset.
   Pure logic, no DOM. See docs/ALGORITHM_ANIMATION.md.
   ========================================================================== */
window.Algorithms = window.Algorithms || {};

(function () {
  const G = Exercises.graphs, L = GraphLogic;
  const fmt = x => (x === undefined ? '' : x === Infinity ? '∞' : String(x));

  /* ------------------------------------------------------------------------
     Every / some shortest path (7L13, 7L15, 7L16)
     ------------------------------------------------------------------------ */
  function spPreset(key) {
    return Object.assign(Algorithms.ssspPreset(key), { target: G[key].target, uv: G[key].uv });
  }

  function buildSpEdge(presetId, modeId) {
    const p = Algorithms.spEdge.presets[presetId], ids = p.nodes.map(n => n[0]), index = Object.fromEntries(ids.map((v, i) => [v, i]));
    const s = p.start, t = p.target, [u, v] = p.uv, uv = `${u}>${v}`, w = p.wedges.find(e => e[0] === u && e[1] === v)[2];
    const frames = [], counts = {};
    let colD = {}, colSide = {}, labels = {}, printed = [];
    const blank = () => Object.fromEntries(ids.map(x => [x, undefined]));
    colD = blank(); colSide = blank();
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({
        line, msg, counts: { ...counts }, D: ids.map(x => fmt(colD[x]) || null), side: ids.map(x => fmt(colSide[x])),
        Q: [], out: [], holding: null, ready: [], cur: null, target: index[t], gone: [], tree: [], outEdges: printed.slice(), nodeStates: { [s]: 'c1' }, edgeStates: { [uv]: 'blocked' },
        edgeLabels: { ...labels }, vars: [`(u,v) = (${u},${v})`, `w(u,v) = ${labels[uv] != null ? labels[uv] : w}`],
      }, extra));
    };
    /* The edges of every shortest path from `from` to `to`, drawn thick */
    const spEdges = (wedges, from, to) => {
      const out = {};
      L.allShortestPathsST(ids, wedges, from, to).forEach(path => path.slice(1).forEach((x, i) => { out[`${path[i]}>${x}`] = 'out'; }));
      return out;
    };
    /* One Bellman-Ford run, one frame per sweep (5L47: stop after a sweep with no update) */
    function bfFrames(line, wedges, from, col, what) {
      const run = L.bellmanFordRun(ids, wedges, from);
      Object.keys(col).forEach(x => { col[x] = x === from ? 0 : Infinity; });
      snap(line, `${what}: run [[bellman-ford|Bellman-Ford]] with ${from} as the source. Init: ${from}.d = 0, every other d = ∞.`, { cur: index[from], badges: ids.map(x => fmt(col[x])) });
      run.sweeps.forEach((sw, k) => {
        Object.assign(col, sw.d);
        snap(line, sw.changed.length
          ? `Sweep ${k + 1}: ${[...new Set(sw.changed)].map(x => `${x}.d = ${fmt(sw.d[x])}`).join(', ')}.`
          : `Sweep ${k + 1} changes nothing, so the run stops: every d is final.`, { cur: index[from], badges: ids.map(x => fmt(col[x])), changed: sw.changed.length && col === colD ? index[sw.changed[sw.changed.length - 1]] : undefined, sideChanged: sw.changed.length && col === colSide ? index[sw.changed[sw.changed.length - 1]] : undefined });
      });
      return run;
    }

    const brute = L.edgeOnPathsBrute(ids, p.wedges, s, t, u, v);
    let code, sections, arrNames, panels = { queue: false, holder: false, output: false };
    if (modeId === 'every') {
      code = [
        { n: 1, text: '1. Run Bellman-Ford on G, calculate d(s,t).' },
        { n: 2, text: "2. Let G' be a graph produced from G by increasing the weight of (u,v)" },
        { n: 3, text: "3. Run Bellman-Ford on G', calculate d'(s,t)." },
        { n: 4, text: "4. (u,v) belongs to every shortest path from s to t iff d'(s,t) > d(s,t)." },
      ];
      sections = [{ id: 'every', title: 'Is (u,v) on every s-t SP?', slide: '7L13', from: 1, to: 4 }];
      arrNames = { D: 'd (in G)', A: "d′ (in G′)" };
      const r1 = bfFrames(1, p.wedges, s, colD, 'Step 1');
      snap(1, `d(${s},${t}) = ${fmt(r1.d[t])}. The thick edges are on shortest paths from ${s} to ${t}.`, { edgeStates: Object.assign(spEdges(p.wedges, s, t), { [uv]: 'blocked' }) });
      labels[uv] = `${w}+1`;
      const raised = p.wedges.map(e => (e[0] === u && e[1] === v ? [u, v, w + 1] : e));
      snap(2, `G′: the same graph with w(${u},${v}) raised from ${w} to ${w + 1}. Any constant works; removing (${u},${v}) is also OK.`, { activeEdge: uv });
      const r2 = bfFrames(3, raised, s, colSide, 'Step 3');
      snap(3, `d′(${s},${t}) = ${fmt(r2.d[t])}.`, { edgeStates: Object.assign(spEdges(raised, s, t), { [uv]: 'blocked' }) });
      const every = r2.d[t] > r1.d[t];
      snap(4, every
        ? `d′(${s},${t}) = ${fmt(r2.d[t])} > d(${s},${t}) = ${fmt(r1.d[t])}: the shortest path is hurt, so there is no way to reach ${fmt(r1.d[t])} without (${u},${v}). (${u},${v}) is on every shortest path from ${s} to ${t}.`
        : `d′(${s},${t}) = d(${s},${t}) = ${fmt(r1.d[t])}: some shortest path avoids (${u},${v}) (thick), so (${u},${v}) is not on every shortest path.`,
      { edgeStates: Object.assign(spEdges(raised, s, t), { [uv]: 'blocked' }), result: { ok: every === brute.every, order: [String(every)] } });
    } else if (modeId === 'some') {
      code = [
        { n: 1, text: '1. Run Bellman-Ford on G with s as source, calculate d(s,t), d(s,u).' },
        { n: 2, text: '2. Run Bellman-Ford on G with v as source, calculate d(v,t).' },
        { n: 3, text: '3. (u,v) belongs to some shortest path from s to t iff d(s,t) = d(s,u) + w(u,v) + d(v,t).' },
      ];
      sections = [{ id: 'some', title: 'Is (u,v) on some s-t SP?', slide: '7L15', from: 1, to: 3 }];
      arrNames = { D: `d(${s},·)`, A: `d(${v},·)` };
      const r1 = bfFrames(1, p.wedges, s, colD, 'Step 1');
      snap(1, `d(${s},${t}) = ${fmt(r1.d[t])} and d(${s},${u}) = ${fmt(r1.d[u])}.`, { cur: index[u] });
      const r2 = bfFrames(2, p.wedges, v, colSide, 'Step 2');
      snap(2, `d(${v},${t}) = ${fmt(r2.d[t])}.`, { cur: index[v] });
      const through = r1.d[u] + w + r2.d[t], some = through === r1.d[t];
      /* the forced path: a shortest s~u, the edge (u,v), a shortest v~t */
      const forced = Object.assign({}, spEdges(p.wedges, s, u), spEdges(p.wedges, v, t), { [uv]: 'active' });
      snap(3, `d(${s},${u}) + w(${u},${v}) + d(${v},${t}) = ${fmt(r1.d[u])} + ${w} + ${fmt(r2.d[t])} = ${fmt(through)}, ${some ? '=' : '>'} d(${s},${t}) = ${fmt(r1.d[t])}. ${some
        ? `Forcing the path through (${u},${v}) does not hurt it (the thick path), so (${u},${v}) is on some shortest path.`
        : `The best path forced through (${u},${v}) (thick) is longer, so (${u},${v}) is on no shortest path.`}`,
      { edgeStates: forced, result: { ok: some === brute.some, order: [String(some)] } });
    } else {
      code = [
        { n: 1, text: "decreasing (u,v)'s weight" },
        { n: 2, text: 'and checking whether d(s,t) decreases' },
      ];
      sections = [{ id: 'wrong', title: 'The wrong alternative', slide: '7L16', from: 1, to: 2 }];
      arrNames = { D: 'd (in G)', A: 'd (lowered)' };
      panels.output = true;
      const before = L.bellmanFordRun(ids, p.wedges, s).d;
      Object.assign(colD, before);
      labels[uv] = `${w}−1`;
      const lowered = p.wedges.map(e => (e[0] === u && e[1] === v ? [u, v, w - 1] : e));
      snap(1, `d(${s},${t}) = ${fmt(before[t])} in G (by Bellman-Ford). Now lower w(${u},${v}) from ${w} to ${w - 1}.`, { activeEdge: uv });
      const det = L.bellmanFordDetect(ids, lowered, s);
      Object.keys(colSide).forEach(x => { colSide[x] = x === s ? 0 : Infinity; });
      det.sweeps.forEach((sw, k) => {
        Object.assign(colSide, sw.d);
        snap(2, `Bellman-Ford on the lowered graph, sweep ${k + 1} of n − 1 = ${ids.length - 1}${sw.changed.length ? `: ${[...new Set(sw.changed)].map(x => `${x}.d = ${fmt(sw.d[x])}`).join(', ')}` : ': no change'}.`, { cur: index[s] });
      });
      if (det.flagged.length) {
        printed = [{ label: 'A negative cycle exists', edge: `${det.flagged[0][0]}>${det.flagged[0][1]}` }];
        snap(2, `The check of 6L13 after n − 1 sweeps: ${det.flagged[0][1]}.d can still go down, so it prints “A negative cycle exists”. Lowering (${u},${v}) made the cycle through it negative: d(${s},${t}) is not defined, and the test says nothing. Wrong.`,
          { edgeStates: { [uv]: 'blocked' }, result: { ok: false, order: ['negative cycle'] } });
      } else {
        const dropped = det.d[t] < before[t];
        snap(2, `No negative cycle here. d(${s},${t}) ${dropped ? `went down, from ${fmt(before[t])} to ${fmt(det.d[t])}` : `stayed ${fmt(before[t])}`}, so the test says (${u},${v}) is ${dropped ? '' : 'not '}on some shortest path${dropped === brute.some ? ', which is right for this graph' : ', which is wrong'}. It is the negative cycle that can break it (try the graph of 7L16).`,
          { result: { ok: dropped === brute.some, order: [String(dropped)] } });
      }
    }
    return { frames, code, sections, ids, adj: ids.map(x => p.adj[x].map(y => index[y])), sideCol: true, arrNames, panels, outName: 'Printed' };
  }

  Algorithms.spEdge = {
    presets: { '7L12a': spPreset('7L12a'), '7L12b': spPreset('7L12b'), '7L12add': spPreset('7L12add'), '7L16': spPreset('7L16') },
    defaultPreset: '7L12a',
    modes: [{ id: 'every', label: 'On every SP? (7L13)' }, { id: 'some', label: 'On some SP? (7L15)' }, { id: 'lower', label: 'Lower w(u,v): wrong (7L16)' }],
    build: buildSpEdge,
  };

  /* ------------------------------------------------------------------------
     Min-Tree-Vertex-Cover (7R12)
     ------------------------------------------------------------------------ */
  function treePreset(key) {
    const g = G[key], order = g.nodes.map(n => n[0]);
    const adj = Object.fromEntries(order.map(x => [x, []]));
    g.edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    for (const x in adj) adj[x].sort((p, q) => order.indexOf(p) - order.indexOf(q));
    return { title: g.title, width: 500, height: 290, undirected: true, nodes: g.nodes, adj, root: g.nodes[0][0] };
  }
  /* The slide leaves open which leaf is picked. This run takes the deepest leaf (the
     rightmost on ties): its first pick is the leaf 7R11 marks. */
  function deepestLeaf(p) {
    const depth = { [p.root]: 0 }, Q = [p.root];
    while (Q.length) { const x = Q.shift(); p.adj[x].forEach(y => { if (!(y in depth)) { depth[y] = depth[x] + 1; Q.push(y); } }); }
    const xOf = Object.fromEntries(p.nodes.map(([id, x]) => [id, x]));
    return leaves => leaves.slice().sort((a, b) => depth[b] - depth[a] || xOf[b] - xOf[a])[0];
  }
  function buildTreeVC(presetId) {
    const p = Algorithms.treeVC.presets[presetId], ids = p.nodes.map(n => n[0]), index = Object.fromEntries(ids.map((x, i) => [x, i]));
    const edges = []; ids.forEach(a => p.adj[a].forEach(b => { if (index[a] < index[b]) edges.push([a, b]); }));
    const eid = ([a, b]) => (index[a] < index[b] ? `${a}>${b}` : `${b}>${a}`);
    const code = [
      { n: 1, text: 'Set S = ∅' },
      { n: 2, text: 'while E is not empty do' },
      { n: 3, text: '    Pick a leaf u' },
      { n: 4, text: '    Let v be the neighbor of u. Add v to S and remove all adjacent edges of v from G.' },
      { n: 5, text: 'Return S' },
    ];
    const sections = [{ id: 'vc', title: 'Min-Tree-Vertex-Cover', slide: '7R12', from: 1, to: 5 }];
    const run = L.treeVertexCover(ids, edges, deepestLeaf(p));
    const frames = [], counts = {}, gone = [], S = [];
    const degOf = () => { const d = Object.fromEntries(ids.map(x => [x, 0])); edges.forEach(e => { if (!gone.includes(eid(e))) { d[e[0]]++; d[e[1]]++; } }); return d; };
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      const d = degOf(), nodeStates = {};
      ids.forEach(x => { if (S.includes(x)) nodeStates[x] = 'c1'; else if (!d[x]) nodeStates[x] = 'gone'; });
      frames.push(Object.assign({
        line, msg, counts: { ...counts }, D: ids.map(x => String(d[x])), side: ids.map(x => (S.includes(x) ? 'in S' : d[x] === 1 ? 'leaf' : '')),
        Q: [], out: S.map(x => index[x]), holding: null, ready: ids.filter(x => d[x] === 1).map(x => index[x]), cur: null, target: null,
        gone: gone.slice(), tree: [], outEdges: [], nodeStates, vars: [`S = {${S.join(', ')}}`, `|E| = ${edges.length - gone.length}`],
        badges: ids.map(() => ''),
      }, extra));
    };
    snap(1, `S = ∅. The tree has ${ids.length} vertices and ${edges.length} edges. Its [[leaf|leaves]] (degree 1) are lit.`);
    run.steps.forEach(st => {
      snap(2, `E is not empty: ${edges.length - gone.length} edges left.`);
      snap(3, `Pick a leaf: u = ${st.u}. Its only edge must be covered, by ${st.u} or by its neighbor.`, { target: index[st.u] });
      S.push(st.v); st.removed.forEach(e => gone.push(eid(e)));
      snap(4, `v = ${st.v}, the neighbor of ${st.u}. Add ${st.v} to S: it covers (${st.u},${st.v}) and ${st.removed.length - 1 ? `${st.removed.length - 1} more ${st.removed.length - 1 === 1 ? 'edge' : 'edges'}` : 'nothing else'}. Remove ${st.removed.map(e => `(${e[0]},${e[1]})`).join(', ')}.`,
        { cur: index[st.v], target: index[st.u], changed: index[st.v] });
    });
    snap(2, 'E is empty: every edge is covered, so the loop ends.');
    const min = L.minVertexCover(ids, edges);
    snap(5, `Return S = {${S.join(', ')}}: ${S.length} vertices. Trying every subset, the smallest vertex cover of this tree also has ${min.size}.`,
      { result: { ok: S.length === min.size && L.isVertexCover(edges, S), order: S.slice() } });
    return { frames, code, sections, ids, adj: ids.map(x => p.adj[x].map(y => index[y])), sideCol: true, arrNames: { D: 'degree', A: 'status' },
      panels: { queue: false, holder: false }, outName: 'S (the cover)' };
  }
  Algorithms.treeVC = { presets: { '7R10': treePreset('7R10') }, defaultPreset: '7R10', modes: [{ id: 'vc', label: 'Min-Tree-Vertex-Cover' }], build: buildTreeVC, noBadges: true };

  /* Ant hill (7R21): Dijkstra on the reversed graph, from t */
  Algorithms.dijkstra.presets.g7R21 = Algorithms.ssspPreset('7R21add');
})();
