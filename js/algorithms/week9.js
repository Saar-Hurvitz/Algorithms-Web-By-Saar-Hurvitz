/* ==========================================================================
   Frame generators for Week 9. For SetsView: the maze (9L22), Kruskal with DU/F
   (9L31 and 9R6), the most yellow MST (9R21), the maximum spanning tree and E′
   (9R55, 9R58), and sample problem 2 (9L54). For AlgoView: Prim (9L34–9L37,
   9L47 and 9R41). Pure logic, no DOM. See docs/ALGORITHM_ANIMATION.md.
   ========================================================================== */
window.Algorithms = window.Algorithms || {};

(function () {
  const G = Exercises.graphs, L = GraphLogic, preset = Algorithms.mstPreset;
  const same = (e, f) => (e[0] === f[0] && e[1] === f[1]) || (e[0] === f[1] && e[1] === f[0]);
  const idxOf = (w, e) => w.findIndex(x => same(x, e));
  const setText = m => `{${m.slice().sort((a, b) => a - b || (a < b ? -1 : 1)).join(',')}}`;

  /* ------------------------------------------------------------------------
     The maze construction algorithm (9L22)
     ------------------------------------------------------------------------ */
  function buildMaze(presetId) {
    const g = G[presetId], run = L.mazeRun(g.rows, g.cols, g.order, g.open, g.names);
    const code = [
      { n: 1, text: "E' ← a random shuffle of E" },
      { n: 2, text: 'While there is more than one set in S:' },
      { n: 3, text: "   (x,y) ← pick next wall in E'" },
      { n: 4, text: '   u ← Find(x); v ← Find(y);' },
      { n: 5, text: '   if u ≠ v then:' },
      { n: 6, text: '      Remove (x,y) from E' },
      { n: 7, text: '      Union(u,v) // knock down the wall between' },
      { n: 8, text: '           // the cells (cells in the same' },
      { n: 9, text: '           // set are connected)' },
    ];
    const frames = [], counts = {}, listStates = {};
    let sets = run.start, tint = L.dufTints(null, sets), removed = g.open.slice();
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({ line, msg, counts: { ...counts }, sets, tint, listStates: { ...listStates }, vars: [`sets in S = ${sets.length}`, `walls in E = ${60 - removed.length}`] }, extra,
        { maze: Object.assign({ removed: removed.slice() }, extra.maze) }));
    };
    const nm = w => `(${w})`;
    snap(null, g.open.length
      ? `The state of 9L23: ${g.open.length} walls are already down, and S has ${sets.length} sets. The slide hides some sets behind dots; by its drawing, they are the single cells 18, 25, 28 and 31.`
      : 'S starts with one set per cell, and E has all 60 walls (9L21).', { hideList: true });
    snap(1, g.open.length ? "E' is already shuffled. The slides show two of its next walls, (8,14) and (19,20); the order of the others is added." : "E' is a random order of the walls. The slides don't give theirs; this one is added, and it passes through the maze of 9L23.");
    for (const s of run.steps) {
      snap(2, `S has ${sets.length} sets, more than one: continue.`);
      listStates[s.wall] = 'cur';
      snap(3, `Pick the next wall: (x,y) = ${nm(s.wall)}, the wall between the cells ${s.x} and ${s.y}.`, { maze: { cur: s.wall } });
      snap(4, `u ← Find(${s.x}) = ${s.u} and v ← Find(${s.y}) = ${s.v}.`, { maze: { cur: s.wall }, find: [s.x, s.y], names: [s.u, s.v] });
      if (!s.take) {
        listStates[s.wall] = 'skip';
        snap(5, `${s.u} = ${s.v}: there is already a path between ${s.x} and ${s.y}. The wall stays, since removing it would make a cycle.`, { maze: { cur: s.wall, curState: 'keep' }, find: [s.x, s.y], names: [s.u] });
        continue;
      }
      snap(5, `${s.u} ≠ ${s.v}: no path between ${s.x} and ${s.y} yet.`, { maze: { cur: s.wall }, find: [s.x, s.y], names: [s.u, s.v] });
      removed = s.removed; listStates[s.wall] = 'take';
      snap(6, `Remove ${nm(s.wall)} from E: the wall comes down.`, { find: [s.x, s.y] });
      sets = s.sets; tint = L.dufTints(tint, sets);
      snap(7, `Union(${s.u},${s.v}): the two sets become one, named ${s.union.keep}. Its ${sets.find(t => t.name === s.union.keep).members.length} cells are connected.`, { names: [s.union.keep] });
    }
    snap(2, 'S has one set: every cell is reachable from every other cell. The loop ends.');
    const doors = removed.map(w => w.split(',')), cells = Array.from({ length: g.rows * g.cols }, (_, i) => String(i + 1));
    const ok = L.components(cells, doors, false).length === 1 && doors.length === cells.length - 1;
    snap(null, `All remaining members of E form the maze: ${run.left.length} walls (green, as on 9L26). ${doors.length} = 36 − 1 walls came down, so the open cells form a tree: connected, with no cycle.`, { maze: { left: run.left }, result: { ok } });
    return { kind: 'maze', rows: g.rows, cols: g.cols, frames, code, sections: [{ id: 'm', title: 'Maze construction', slide: '9L22', from: 1, to: 9 }],
      list: g.order.map(w => ({ id: w, text: nm(w) })), listName: "E' (the shuffled walls, left to right)", setsName: 'S: the sets of connected cells (names underlined)' };
  }
  Algorithms.maze = { presets: { '9L23': { title: G['9L23'].title }, '9L21': { title: G['9L21'].title } }, defaultPreset: '9L23', pickLabel: 'Start', build: buildMaze };

  /* ------------------------------------------------------------------------
     Kruskal on a SetsView graph: with DU/F (9L31, 9R6), and the two variants that only
     change the order or the weights (9R21, 9R55)
     ------------------------------------------------------------------------ */
  const KRUSKAL_R = first => [
    { n: first, text: 'A ← E sorted by w(e) in non-decreasing order' },
    { n: first + 1, text: 'T ← {}' },
    { n: first + 2, text: 'for each edge e ∈ A in increasing order do' },
    { n: first + 3, text: '   if adding e does not form a cycle in T then' },
    { n: first + 4, text: '      T = T ∪ {e}' },
  ];
  const nodeTints = (sets, tint) => Object.fromEntries(sets.flatMap(s => (tint[s.name] == null ? [] : s.members.map(x => [x, `g${(tint[s.name] % 4) + 1}`]))));

  function buildKruskalDuf(presetId, mode) {
    const p = Algorithms.kruskalDuf.presets[presetId], g = G[p.key], ids = p.ids, w = p.wedges, run = L.kruskalDuf(ids, w, null, g.prefer);
    const lecture = mode !== 'recitation';
    const code = lecture ? [
      { n: 1, text: 'Sort the edges by increasing cost;' },
      { n: 2, text: 'Initialize T to be empty;' },
      { n: 3, text: 'for each edge {i,j} chosen in increasing order do' },
      { n: 4, text: '   u := Find(i);' },
      { n: 5, text: '   v := Find(j);' },
      { n: 6, text: '   if (u ≠ v) then' },
      { n: 7, text: '      add {i,j} to T;' },
      { n: 8, text: '      Union(u,v);' },
    ] : KRUSKAL_R(1);
    const frames = [], counts = {}, listStates = {}, edge = {};
    let sets = L.dufMake(ids), tint = {}, T = [], finds = 0, unions = 0;
    const nm = k => `{${w[k][0]},${w[k][1]}}`;
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({ line, msg, counts: { ...counts }, sets, tint, listStates: { ...listStates },
        vars: [`|T| = ${T.length}`, `cost of T = ${T.reduce((s, k) => s + w[k][2], 0)}`, `Finds = ${finds}`, `Unions = ${unions}`] }, extra,
      { nodeStates: Object.assign(nodeTints(sets, tint), extra.nodeStates), edgeStates: Object.assign({ ...edge }, extra.edgeStates) }));
    };
    snap(null, `Initially there are no edges in T, and each vertex is a connected component (9L28): ${ids.length} sets, each named after its only member.`, { hideList: true });
    const sorted = run.sorted.map(k => `${nm(k)} ${w[k][2]}`).join(', ');
    snap(1, `${lecture ? 'Sort the edges by increasing cost' : 'A ← E sorted by w(e) in non-decreasing order'}: ${sorted}.`);
    snap(2, lecture ? 'T is empty.' : 'T ← {}.');
    run.steps.forEach(s => {
      const on = { edgeStates: { [s.k]: 'active' } };
      listStates[s.k] = 'cur';
      snap(3, `The next edge: ${nm(s.k)}, cost ${w[s.k][2]}.`, on);
      if (lecture) {
        finds++; snap(4, `u := Find(${s.i}) = ${s.u}: ${s.i} is in the set named ${s.u}.`, { ...on, find: [s.i], names: [s.u] });
        finds++; snap(5, `v := Find(${s.j}) = ${s.v}: ${s.j} is in the set named ${s.v}.`, { ...on, find: [s.i, s.j], names: [s.u, s.v] });
      } else finds += 2;
      const cyc = s.take ? null : L.pathOver(ids, w, T, s.i, s.j);
      const test = lecture ? '' : `Two Finds: Find(${s.i}) = ${s.u}, Find(${s.j}) = ${s.v}. `;
      const line = lecture ? 6 : 4;
      if (!s.take) {
        listStates[s.k] = 'skip';
        snap(line, `${test}${s.u} = ${s.v}: ${s.i} and ${s.j} are in the same set, so ${nm(s.k)} would close the cycle ${[...cyc.path, cyc.path[0]].join('-')}. It is not added to T.`,
          { find: [s.i, s.j], names: [s.u], edgeStates: Object.assign(Object.fromEntries(cyc.edges.map(x => [x, 'mst-cyc'])), { [s.k]: 'active' }) });
        edge[s.k] = 'mst-red';
        return;
      }
      snap(line, `${test}${s.u} ≠ ${s.v}: different sets, so ${nm(s.k)} closes no cycle.`, { ...on, find: [s.i, s.j], names: [s.u, s.v] });
      T = s.T; edge[s.k] = 'mst-blue'; listStates[s.k] = 'take';
      if (lecture) snap(7, `Add ${nm(s.k)} to T.`, { find: [s.i, s.j], names: [s.u, s.v] });
      unions++; sets = s.sets; tint = L.dufTints(tint, sets);
      snap(lecture ? 8 : 5, `${lecture ? '' : `Add ${nm(s.k)} to T, and `}Union(${s.u},${s.v}): one set ${setText(sets.find(t => t.name === s.union.keep).members)}, named ${s.union.keep}.`, { names: [s.union.keep] });
    });
    snap(3, 'No edge is left: the loop ends.');
    const best = L.mstBrute(ids, w).cost;
    snap(null, `One set is left, and T is a minimum spanning tree: ${T.length} = n − 1 edges, cost ${run.cost} (the cheapest of all spanning trees costs ${best}). It took ${finds} Finds and ${unions} Unions.`, { result: { ok: run.cost === best && sets.length === 1 } });
    return { kind: 'graph', frames, code, sections: [{ id: 'k', title: lecture ? "Kruskal's Algorithm with DU/F" : 'KRUSKAL(G, w)', slide: lecture ? '9L31' : '9R6', from: 1, to: code.length }],
      list: run.sorted.map(k => ({ id: String(k), text: nm(k), sub: w[k][2] })), listName: lecture ? 'The sorted edge list' : 'A: the sorted edges' };
  }
  Algorithms.kruskalDuf = { presets: { '9L27': preset('9L8', 'The lecture graph (slides 27–30)'), '9R7': preset('9R7', 'The recitation graph (slides 7–18)') }, defaultPreset: '9L27', build: buildKruskalDuf };

  /* 9R21: Kruskal, ties in favor of yellow edges */
  function buildYellow(presetId) {
    const p = Algorithms.yellowMst.presets[presetId], g = G[p.key], ids = p.ids, w = p.wedges, yellow = g.yellow.map(e => idxOf(w, e));
    const run = L.kruskalRun(ids, w, L.yellowOrder(w, yellow)), isY = k => yellow.includes(k);
    const code = [
      { n: 1, text: 'Run Kruskal algorithm, where in the sorting stage' },
      { n: 2, text: '   break ties in favor of yellow edges.' },
      ...KRUSKAL_R(3),
    ];
    const frames = [], counts = {}, listStates = {}, T = [];
    const edge = Object.fromEntries(yellow.map(k => [k, 'yel']));
    const nm = k => `(${w[k][0]},${w[k][1]})`, kind = k => (isY(k) ? 'yellow' : 'black');
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({ line, msg, counts: { ...counts }, listStates: { ...listStates }, vars: [`|T| = ${T.length}`, `yellow edges in T = ${T.filter(isY).length}`, `weight of T = ${T.reduce((s, k) => s + w[k][2], 0)}`] }, extra,
        { edgeStates: Object.assign({ ...edge }, extra.edgeStates) }));
    };
    snap(null, `${yellow.map(nm).join(', ')} ${yellow.length > 1 ? 'are' : 'is'} yellow${presetId === '9L8y' ? ' (this coloring is added)' : ', as on 9R20'}; the other edges are black. Find an MST with as many yellow edges as possible.`, { hideList: true });
    snap(1, 'Run Kruskal, with one change in the sorting stage.', { hideList: true });
    const tie = run.sorted.filter((k, i) => isY(k) && run.sorted.slice(i + 1).some(x => !isY(x) && w[x][2] === w[k][2]));
    snap(2, `Among edges of equal weight, the yellow ones come first${tie.length ? `: here ${tie.map(k => `${nm(k)} (${w[k][2]})`).join(', ')} go before the black edges of the same weight` : ''}.`);
    snap(3, `A: ${run.sorted.map(k => `${nm(k)} ${w[k][2]}`).join(', ')}.`);
    snap(4, 'T ← {}.');
    run.steps.forEach(s => {
      listStates[s.k] = 'cur';
      snap(5, `The next edge: e = ${nm(s.k)}, weight ${w[s.k][2]}, ${kind(s.k)}.`, { edgeStates: { [s.k]: 'active' } });
      if (s.take) {
        snap(6, 'Adding e does not form a cycle in T.', { edgeStates: { [s.k]: 'active' } });
        T.push(s.k); edge[s.k] = isY(s.k) ? 'yel-in' : 'mst-blue'; listStates[s.k] = 'take';
        snap(7, `Add ${nm(s.k)} to T.`);
      } else {
        listStates[s.k] = 'skip';
        snap(6, `Adding e forms the cycle ${[...s.cyclePath, s.cyclePath[0]].join('-')}: skip it.`, { edgeStates: Object.assign(Object.fromEntries(s.cycleEdges.map(x => [x, 'mst-cyc'])), { [s.k]: 'active' }) });
        edge[s.k] = isY(s.k) ? 'yel-out' : 'mst-red';
      }
    });
    snap(5, 'No edge is left: the loop ends.');
    const all = L.mstBrute(ids, w), n = t => t.filter(isY).length, most = Math.max(...all.trees.map(n));
    snap(null, `T is an MST of weight ${run.cost} with ${n(T)} yellow edge${n(T) === 1 ? '' : 's'}. This graph has ${all.trees.length} MSTs, with ${all.trees.map(n).sort((a, b) => a - b).join(' and ').replace(/ and (?=.* and )/g, ', ')} yellow edges: T is the most yellow.`, { result: { ok: run.cost === all.cost && n(T) === most } });
    return { kind: 'graph', hideSets: true, frames, code, sections: [{ id: 'y', title: 'The solution', slide: '9R21', from: 1, to: 2 }, { id: 'k', title: 'KRUSKAL(G, w)', slide: '9R6', from: 3, to: 7 }],
      list: run.sorted.map(k => ({ id: String(k), text: nm(k), sub: w[k][2], yellow: isY(k) })), listName: 'A: the sorted edges (yellow ones have a yellow bar)' };
  }
  Algorithms.yellowMst = { presets: { '9L8y': preset('9L8y'), '9R20': preset('9R20') }, defaultPreset: '9L8y', build: buildYellow };

  /* 9R55: maximum spanning tree through w′ = C − w; mode 'ex6' continues with E′ = E∖E_T (9R58) */
  function buildMaxST(presetId, mode) {
    const p = Algorithms.maxST.presets[presetId], ids = p.ids, w = p.wedges, ex6 = mode === 'ex6';
    const max = Math.max(...w.map(e => e[2])), C = max + 1, w1 = w.map(([a, b, x]) => [a, b, C - x]);
    const run = L.kruskalRun(ids, w1), nm = k => `(${w[k][0]},${w[k][1]})`, labels = w1.map(e => e[2]);
    const code = [
      { n: 1, text: 'Let C > max w(e).' },
      { n: 2, text: 'Define a new weight function: w′(e) = C − w(e).' },
      { n: 3, text: 'Find an MST of G w.r.t. w′.' },
      { n: 4, text: 'Return the resulting tree.' },
      ...(ex6 ? [{ n: 5, text: 'Run the maximum ST algorithm on G and obtain T. Denote the edges of T by E_T.' }, { n: 6, text: 'Return E′ = E∖E_T.' }] : []),
    ];
    const frames = [], counts = {}, listStates = {}, edge = {}, T = [];
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({ line, msg, counts: { ...counts }, listStates: { ...listStates }, vars: [`w(T) = ${T.reduce((s, k) => s + w[k][2], 0)}`, `w′(T) = ${T.reduce((s, k) => s + w1[k][2], 0)}`] }, extra, { edgeStates: Object.assign({ ...edge }, extra.edgeStates) }));
    };
    snap(null, ex6 ? 'Find E′ such that E∖E′ is a spanning tree and E′ is as light as possible. First find a maximum spanning tree, as in Exercise 5.' : `We want the heaviest spanning tree. The edges show the weights w.`, { hideList: true });
    snap(1, `The largest weight is ${max}. Take C = ${C}.`, { hideList: true });
    snap(2, `Every edge now shows w′(e) = ${C} − w(e). The heaviest edge became the lightest, and every w′ is positive because C > max w(e).`, { edgeLabels: labels });
    run.steps.forEach((s, i) => {
      listStates[s.k] = s.take ? 'take' : 'skip';
      if (s.take) { T.push(s.k); edge[s.k] = 'mst-blue'; } else edge[s.k] = 'mst-red';
      snap(3, `${i ? '' : "Kruskal on w′ (any MST algorithm will do). "}${nm(s.k)}, w′ = ${w1[s.k][2]}: ${s.take ? 'no cycle, so it joins T' : `it closes the cycle ${[...s.cyclePath, s.cyclePath[0]].join('-')}; skip it`}.`, { edgeLabels: labels, edgeStates: s.take ? {} : Object.fromEntries(s.cycleEdges.map(x => [x, 'mst-cyc'])) });
    });
    const wT = T.reduce((s, k) => s + w[k][2], 0), best = L.maxSpanningBrute(ids, w).cost, ok = wT === best, total = w.reduce((s, e) => s + e[2], 0);
    const eq = `w′(T) = (n − 1)·C − w(T) = ${ids.length - 1}·${C} − ${wT} = ${(ids.length - 1) * C - wT}`;
    snap(4, `The edges show w again. T weighs w(T) = ${wT}; of all spanning trees, the heaviest weighs ${best}. ${eq}: the smallest w′(T) means the largest w(T).`, ex6 ? {} : { result: { ok } });
    if (ex6) {
      snap(5, `E_T is the blue tree, with w(E_T) = ${wT}.`);
      const rest = w.map((e, k) => k).filter(k => !T.includes(k));
      snap(6, `E′ = E∖E_T = {${rest.map(nm).join(', ')}} (orange). w(E′) = w(G) − w(E_T) = ${total} − ${wT} = ${total - wT}. Since w(E_T) is maximal, w(E′) is minimal.`, { edgeStates: Object.fromEntries(rest.map(k => [k, 'mst-cyc'])), vars: [`w(E_T) = ${wT}`, `w(E′) = ${total - wT}`], result: { ok } });
    }
    return { kind: 'graph', hideSets: true, frames, code, sections: [{ id: 'a', title: 'Exercise 5: the algorithm', slide: '9R55', from: 1, to: 4 }, ...(ex6 ? [{ id: 'b', title: 'Exercise 6', slide: '9R58', from: 5, to: 6 }] : [])],
      list: run.sorted.map(k => ({ id: String(k), text: nm(k), sub: `w′ ${w1[k][2]}` })), listName: 'The edges sorted by w′' };
  }
  Algorithms.maxST = { presets: { '9R7': preset('9R7'), '9L8': preset('9L8') }, defaultPreset: '9R7', build: buildMaxST };

  /* 9L54: the number of edges of maximal weight in every MST */
  function buildMaxEdges(presetId) {
    const p = Algorithms.maxEdges.presets[presetId], ids = p.ids, w = p.wedges, r = L.maxWeightCount(ids, w);
    const code = [
      { n: 1, text: '1. Remove from the graph edges having weight α.' },
      { n: 2, text: '2. Use DFS or BFS to count the number, x, of connected components in the resulting graph.' },
      { n: 3, text: 'Loop through the vertices,' },
      { n: 4, text: 'starting a new BFS or DFS whenever the loop reaches a vertex that has not been included in a previously found connected component (not marked by BFS or DFS).' },
      { n: 5, text: 'Increase x by 1 with every new BFS/DFS (new component).' },
      { n: 6, text: '3. Return x-1' },
    ];
    const frames = [], counts = {}, edge = {}, marked = {};
    let x = 0, sets = [];
    const nm = k => `(${w[k][0]},${w[k][1]})`, heavy = w.map((e, k) => k).filter(k => w[k][2] === r.alpha);
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({ line, msg, counts: { ...counts }, sets, tint: Object.fromEntries(sets.map((s, i) => [s.name, i])), vars: [`α = ${r.alpha}`, `x = ${x}`] }, extra, { nodeStates: Object.assign({ ...marked }, extra.nodeStates), edgeStates: Object.assign({ ...edge }, extra.edgeStates) }));
    };
    snap(null, `The maximal weight is α = ${r.alpha}, on ${heavy.map(nm).join(', ')}.`, { edgeStates: Object.fromEntries(heavy.map(k => [k, 'active'])) });
    heavy.forEach(k => { edge[k] = 'gone'; });
    snap(1, `Remove the ${heavy.length} edge${heavy.length > 1 ? 's' : ''} of weight ${r.alpha}.`);
    snap(2, 'Count the connected components of what is left. x starts at 0.');
    ids.forEach(v => {
      if (marked[v]) { snap(3, `The loop reaches ${v}. It is already marked: skip it.`, { nodeStates: { [v]: 'target' } }); return; }
      snap(3, `The loop reaches ${v}. It is not marked yet.`, { nodeStates: { [v]: 'cur' } });
      const comp = r.comps.find(c => c.includes(v)), m = [v, ...comp.filter(y => y !== v)];
      m.forEach(y => { marked[y] = `g${(x % 4) + 1}`; }); sets = [...sets, { name: v, members: m }];
      snap(4, `A new BFS or DFS from ${v} marks ${setText(m)}.`);
      x++;
      snap(5, `A new component: x = ${x}.`);
    });
    snap(3, 'Every vertex is marked: the loop ends.');
    const trees = L.mstBrute(ids, w).trees, per = trees.map(t => t.filter(k => w[k][2] === r.alpha).length);
    const ok = per.every(c => c === r.answer);
    snap(6, `Return x − 1 = ${r.answer}: x components need x − 1 edges of weight ${r.alpha} to become one. Check: the graph has ${trees.length} MST${trees.length > 1 ? 's' : ''}, with ${per.join(', ')} edge${per.length === 1 && per[0] === 1 ? '' : 's'} of weight ${r.alpha}.`, { result: { ok } });
    return { kind: 'graph', noNames: true, frames, code, sections: [{ id: 's', title: 'The algorithm', slide: '9L54', from: 1, to: 2 }, { id: 'd', title: 'Details of step 2', slide: '9L54', from: 3, to: 5 }, { id: 'r', title: 'Step 3', slide: '9L54', from: 6, to: 6 }],
      setsName: 'The components found so far' };
  }
  Algorithms.maxEdges = { presets: { '9R7': preset('9R7'), '9L8': preset('9L8'), '9R20': preset('9R20') }, defaultPreset: '9R7', build: buildMaxEdges };

  /* ------------------------------------------------------------------------
     Prim on AlgoView: the steps of 9L34–9L41, the code of 9L47, the code of 9R41
     ------------------------------------------------------------------------ */
  const fmt = x => (x === Infinity ? '∞' : String(x));
  function buildPrim(presetId, modeId) {
    return modeId === 'code' ? buildPrimCode(presetId) : buildPrimCut(presetId, modeId);
  }
  function buildPrimCut(presetId, modeId) {
    const p = Algorithms.prim.presets[presetId], g = G[p.key], ids = p.ids, w = p.wedges, rec = modeId === 'recitation';
    const run = L.primRun(ids, w, g.start, g.primEdge ? [idxOf(w, g.primEdge)] : []);
    const code = rec ? [
      { n: 1, text: 'v ← a random vertex' },
      { n: 2, text: 'U ← {v}' },
      { n: 3, text: 'While U does not span G:' },
      { n: 4, text: '   C ← cut induced by U' },
      { n: 5, text: '   e ← minimum-weight edge ∈ C' },
      { n: 6, text: '   U ← U ∪ {endpoint of e in V − U}' },
    ] : [
      { n: 1, text: 'Initially, the blue tree consists of one vertex and no edges.' },
      { n: 2, text: 'In every iteration we apply the blue rule. The cut is defined by the vertices of the blue tree.' },
      { n: 3, text: 'For each vertex not in the tree maintain the cheapest edge to a vertex in the tree (if exists).' },
      { n: 4, text: 'In every iteration we add to T the cheapest edge in the cut induced by the vertices that are already in T.' },
    ];
    const sections = rec ? [{ id: 'p', title: 'PRIM(G,w)', slide: '9R41', from: 1, to: 6 }]
      : [{ id: 'a', title: "Prim's algorithm", slide: '9L34', from: 1, to: 2 }, { id: 'b', title: 'Best edges', slide: '9L37', from: 3, to: 3 }, { id: 'c', title: 'In general', slide: '9L36', from: 4, to: 4 }];
    const frames = [], counts = {}, T = [];
    let U = [g.start], Q = [];
    const nm = k => `(${w[k][0]},${w[k][1]})`, lab = k => `${nm(k)} ${w[k][2]}`, set = s => `{${s.join(',')}}`;
    /* again = a second frame of the same execution of the line: it is not counted twice */
    const snap = (line, msg, extra = {}, again) => {
      if (line != null && !again) counts[line] = (counts[line] || 0) + 1;
      const edgeStates = {};
      T.forEach(k => { edgeStates[p.eid(k)] = 'mst-blue'; });
      Object.assign(edgeStates, extra.edgeStates);
      frames.push(Object.assign({ D: ids.map(() => null), Q: Q.map(k => `k${k}`), out: T.map(k => `k${k}`), holding: null, cur: null, target: null, gone: [], tree: [], outEdges: [], ready: [],
        line, msg, counts: { ...counts }, nodeStates: Object.fromEntries(U.map(v => [v, 'g2'])), vars: [`${rec ? 'U' : 'in T'} = ${set(U)}`, `cost of T = ${T.reduce((s, k) => s + w[k][2], 0)}`] }, extra, { edgeStates }));
    };
    const paint = (ks, st) => Object.fromEntries(ks.map(k => [p.eid(k), st]));
    if (rec) {
      U = [];
      snap(1, `v ← a random vertex: the slides start at the vertex called ${g.start} on 9R7.`, { nodeStates: { [g.start]: 'cur' } });
      U = [g.start];
      snap(2, `U ← {${g.start}}.`);
    } else snap(1, `Start with vertex ${g.start}: the blue tree is {${g.start}}, with no edges.`);
    run.steps.forEach((s, i) => {
      if (rec) snap(3, `U has ${U.length} of the ${ids.length} vertices: it does not span G yet.`);
      Q = s.cut.slice().sort((a, b) => w[a][2] - w[b][2]);
      snap(rec ? 4 : 2, `${rec ? 'C ← the cut induced by' : 'The cut induced by'} ${set(U)}: ${Q.map(lab).join(', ')}.${i ? '' : ' These are all the edges with exactly one endpoint in the tree.'}`, { edgeStates: paint(s.cut, 'mst-cut') });
      if (!rec) {
        const best = L.bestEdges(ids, w, U), ks = Object.values(best).filter(Boolean).map(b => b.k), none = Object.keys(best).filter(v => !best[v]);
        const drop = s.cut.filter(k => !ks.includes(k));
        snap(3, `The cheapest edge of each vertex outside the tree (orange): ${Object.keys(best).filter(v => best[v]).map(v => `${v}: ${lab(best[v].k)}`).join('; ')}.${none.length ? ` No edge reaches the tree from ${none.join(', ')} yet.` : ''}${drop.length ? ` ${drop.map(nm).join(', ')} ${drop.length > 1 ? 'are' : 'is'} in the cut but not the best for ${drop.length > 1 ? 'their vertices' : 'its vertex'}.` : ''}`, { edgeStates: paint(ks, 'mst-cyc') });
      }
      const tie = s.tied.length > 1 ? ` (A tie: ${s.tied.filter(k => k !== s.k).map(nm).join(', ')} also cost${s.tied.length === 2 ? 's' : ''} ${w[s.k][2]}; the slide takes ${nm(s.k)}.)` : '';
      const rest = paint(s.cut, 'mst-cut');
      if (rec) snap(5, `e ← ${nm(s.k)}, weight ${w[s.k][2]}: the minimum-weight edge in C.${tie}`, { activeEdge: p.eid(s.k), edgeStates: rest });
      else snap(4, `The cheapest edge in the cut is ${nm(s.k)}, cost ${w[s.k][2]}.${tie}`, { activeEdge: p.eid(s.k), edgeStates: rest });
      T.push(s.k); U = [...U, s.joins]; Q = [];
      snap(rec ? 6 : 4, rec ? `U ← U ∪ {${s.joins}}. The edge ${nm(s.k)} is blue.` : `Add ${nm(s.k)} to T: ${s.joins} joins the blue tree.`, { cur: ids.indexOf(s.joins) }, !rec);
    });
    const best = L.mstBrute(ids, w).cost, out = w.map((e, k) => k).filter(k => !T.includes(k));
    if (rec) snap(3, 'U spans G: the loop ends.');
    snap(null, `T has ${T.length} = n − 1 edges and costs ${run.cost}, the cheapest of all spanning trees (${best}).${rec ? ` The red edges ${out.map(lab).join(', ')} are left out, as on 9R50.` : ''}`, { edgeStates: rec ? paint(out, 'mst-red') : {}, result: { ok: run.cost === best } });
    return { frames, code, sections, ids, adj: ids.map(() => []), wrapCode: true, panels: { arrays: false, holder: false }, qName: 'The cut, cheapest first', outName: 'T', tokenLabel: v => lab(+String(v).slice(1)) };
  }

  function buildPrimCode(presetId) {
    const p = Algorithms.prim.presets[presetId], g = G[p.key], ids = p.ids.slice().sort(), w = p.wedges, r = g.start, at = Object.fromEntries(ids.map((v, i) => [v, i]));
    const run = L.primPQ(ids, w, r, g.primEdge ? [g.primEdge[1]] : []);
    const code = [
      { n: 1, text: 'for each u ∈ V:' },
      { n: 2, text: '   u.cost ← ∞' },
      { n: 3, text: '   u.parent ← null' },
      { n: 4, text: 'r.cost ← 0' },
      { n: 5, text: 'Q ← V' },
      { n: 6, text: 'while Q is not empty:' },
      { n: 7, text: '   u ← extract-min(Q)' },
      { n: 8, text: '   for each v adjacent to u:' },
      { n: 9, text: '      if v in Q and c(u,v) < v.cost:' },
      { n: 10, text: '         v.parent ← u' },
      { n: 11, text: '         v.cost ← c(u,v)' },
      { n: 12, text: 'T = {(v, v.parent) | v ∈ V\\{r} }' },
    ];
    const frames = [], counts = {}, cost = {}, parent = {};
    let Q = [], done = [], u = null;
    const show = v => (cost[v] === undefined ? null : fmt(cost[v])), eidOf = (a, b) => p.eid(idxOf(w, [a, b]));
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      const edgeStates = {};
      ids.forEach(v => { if (parent[v]) edgeStates[eidOf(v, parent[v])] = done.includes(v) || v === u ? 'mst-blue' : 'mst-cyc'; });
      Object.assign(edgeStates, extra.edgeStates);
      const inT = u ? [...done, u] : done;
      frames.push(Object.assign({ D: ids.map(show), side: ids.map(v => (parent[v] === undefined ? '' : parent[v] === null ? 'null' : parent[v])), badges: ids.map(v => show(v) || ''),
        Q: Q.map(v => at[v]), out: done.map(v => at[v]), holding: u == null ? null : at[u], cur: null, target: null, gone: [], tree: [], outEdges: [], ready: [],
        tokenText: Object.fromEntries(ids.map((v, i) => [i, cost[v] === undefined ? v : `${v} · ${fmt(cost[v])}`])),
        line, msg, counts: { ...counts }, nodeStates: Object.fromEntries(inT.map(v => [v, 'g2'])), vars: [u ? `u = ${u}` : `r = ${r}`, `|Q| = ${Q.length}`] }, extra, { edgeStates }));
    };
    ids.forEach(v => {
      snap(1, `Next vertex: u = ${v}.`, { target: at[v], vars: [`u = ${v}`] });
      cost[v] = Infinity;
      snap(2, `${v}.cost ← ∞: no edge from ${v} to the tree is known.`, { target: at[v], changed: at[v], vars: [`u = ${v}`] });
      parent[v] = null;
      snap(3, `${v}.parent ← null.`, { target: at[v], sideChanged: at[v], vars: [`u = ${v}`] });
    });
    snap(1, 'Every vertex is set: the for loop ends.');
    cost[r] = 0;
    snap(4, `r = ${r} is the arbitrarily selected first node. ${r}.cost ← 0, so it leaves Q first.`, { changed: at[r] });
    const sortQ = list => list.slice().sort((a, b) => cost[a] - cost[b] || at[a] - at[b]);
    Q = sortQ(ids);
    snap(5, 'Q ← V: a min priority queue of all the vertices, by cost.');
    run.steps.forEach(s => {
      snap(6, `Q has ${Q.length} ${Q.length === 1 ? 'vertex' : 'vertices'}: continue.`);
      u = s.u; Q = Q.filter(v => v !== u);
      const tie = s.tied.length > 1 ? ` (A tie with ${s.tied.filter(v => v !== u).join(', ')}; this choice follows the slides.)` : '';
      snap(7, `u ← extract-min(Q) = ${u}, cost ${cost[u]}.${parent[u] ? ` The edge (${u},${parent[u]}) joins the tree.` : ' It is the first vertex of the tree.'}${tie}`, { cur: at[u] });
      s.scans.forEach(c => {
        const on = { cur: at[u], target: at[c.v], activeEdge: p.eid(c.k), vars: [`u = ${u}`, `v = ${c.v}`, `c(u,v) = ${c.w}`] };
        snap(8, `Next neighbor of ${u}: v = ${c.v}.`, on);
        if (!c.inQ) { snap(9, `${c.v} is not in Q: it is already in the tree. Nothing changes.`, on); return; }
        if (!c.update) { snap(9, `${c.v} is in Q, but c(${u},${c.v}) = ${c.w} is not less than ${c.v}.cost = ${fmt(c.old)}. Nothing changes.`, on); return; }
        snap(9, `${c.v} is in Q, and c(${u},${c.v}) = ${c.w} < ${c.v}.cost = ${fmt(c.old)}: a better edge for ${c.v}.`, on);
        parent[c.v] = u;
        snap(10, `${c.v}.parent ← ${u}.`, Object.assign({}, on, { sideChanged: at[c.v] }));
        cost[c.v] = c.w; Q = sortQ(Q);
        snap(11, `${c.v}.cost ← ${c.w}${c.old === Infinity ? '' : ` (it was ${c.old})`}. In Q this is a decrease-key: ${c.v} moves to its place by cost.`, Object.assign({}, on, { changed: at[c.v] }));
      });
      snap(8, `Every neighbor of ${u} was checked.`, { cur: at[u] });
      done = [...done, u]; u = null;
    });
    snap(6, 'Q is empty: the loop ends.');
    const total = ids.reduce((s, v) => s + cost[v], 0), best = L.mstBrute(ids, w).cost;
    snap(12, `T = {${ids.filter(v => v !== r).map(v => `(${v},${parent[v]})`).join(', ')}}: ${ids.length - 1} = n − 1 edges, cost ${total}, the cheapest of all spanning trees (${best}).`, { result: { ok: total === best } });
    return { frames, code, sections: [{ id: 'i', title: 'Initialization', slide: '9L47', from: 1, to: 5 }, { id: 'w', title: 'Iterations', slide: '9L47', from: 6, to: 12 }], ids, names: ids, adj: ids.map(() => []), sideCol: true, arrNames: { D: 'cost', A: 'parent' },
      qName: 'Q: min priority queue, v · v.cost', holderName: 'u', outName: 'Vertices of the tree, in the order they left Q' };
  }
  Algorithms.prim = {
    presets: { '9L35': preset('9L8', 'The lecture graph, from vertex 1 (slides 35–41)'), '9R41': preset('9R7', 'The recitation graph, from e (slides 41–50)') },
    defaultPreset: '9L35', build: buildPrim,
    modes: [{ id: 'steps', label: 'Steps of 9L34–9L41' }, { id: 'code', label: 'Code of 9L47' }, { id: 'recitation', label: 'Code of 9R41' }],
  };
})();
