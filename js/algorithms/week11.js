/* ==========================================================================
   Frame generators for Week 11, all for FlowView. Building a network N from a problem and reading
   the answer back from the maximum flow: bipartite matching (11L36), video on demand (11L42), a flow of
   value B (11L46), network connectivity (11L49), vertex-disjoint paths (11L53), several sources and
   targets (11R12), monkeys and bananas (11R23). On a network alone: raising one capacity at a time
   (11R16). On a network and its last residual graph: upward critical edges (11R17), where a new monkey
   can go (11R28). Pure logic, no DOM. See docs/ALGORITHM_ANIMATION.md.
   ========================================================================== */
window.Algorithms = window.Algorithms || {};

(function () {
  const G = Exercises.graphs, L = GraphLogic;
  const units = n => `${n} unit${n === 1 ? '' : 's'}`;
  const states = (list, st) => Object.fromEntries(list.map(x => [x, st]));
  const indices = list => list.map((_, k) => k);
  const idsOf = g => g.nodes.map(n => n[0]);
  const namer = g => v => (g.labels && g.labels[v]) || v;
  const and = list => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);
  const setOf = list => `{${list.join(', ')}}`;

  /* ------------------------------------------------------------------------
     A graph on the left, the network N built from it on the right.
     show(edges, vertices) puts parts of N on the drawing; pushAll(line) runs Ford-Fulkerson on N.
     ------------------------------------------------------------------------ */
  function builder(origKey, key) {
    const g0 = G[origKey], g = G[key], s = g.src || 's', t = g.dst || 't', ids = idsOf(g), nm = namer(g);
    const way = p => p.map(nm).join('-'), edge = k => `(${nm(g.edges[k][0])},${nm(g.edges[k][1])})`;
    const run = L.fordFulkerson(ids, g.edges, g.weights, { paths: g.paths, s, t });
    const frames = [], counts = {}, listStates = {}, seenE = new Set(), seenV = new Set();
    let f = null;
    const snap = (line, msg, { net = {}, nodes = {}, again, ...extra } = {}) => {
      if (line != null && !again) counts[line] = (counts[line] || 0) + 1;
      frames.push({ line, msg, counts: { ...counts }, f, listStates: { ...listStates }, vars: f ? [`F = ${L.flowValue(g.edges, f, s)}`] : [], ...extra,
        netStates: { ...net, ...states(indices(g.edges).filter(k => !seenE.has(k)), 'removed') },
        nodeStates: { ...nodes, ...states(ids.filter(v => !seenV.has(v)), 'removed') } });
    };
    const show = (edges, verts = []) => { edges.forEach(k => seenE.add(k)); verts.forEach(v => seenV.add(v)); };
    /* extra(f, on) may add what the left drawing shows for this flow */
    const pushAll = (line, first, extra = () => ({})) => {
      f = g.edges.map(() => 0);
      snap(line, first, extra(f, []));
      run.steps.forEach((x, i) => {
        const net = Object.fromEntries(x.on.map(e => [e.k, e.dir > 0 ? 'fl-path' : 'fl-back'])), back = x.on.filter(e => e.dir < 0);
        snap(line, `An augmenting path: ${way(x.path)}, δ = ${x.d}.${back.length ? ` It uses ${and(back.map(e => edge(e.k)))} backward: flow is taken back.` : ''}`, { net, again: true, ...extra(f, []) });
        f = x.next; listStates[i] = 'take';
        snap(line, `Push ${units(x.d)}. The value is now F = ${x.value}.`, { net, again: true, changed: x.on.map(e => e.k), ...extra(f, x.on) });
      });
      snap(line, `No augmenting path is left, so this flow is maximum: F = ${run.value}.`, { again: true, ...extra(f, []) });
    };
    const done = (o) => ({ orig: origKey, key, frames, list: run.steps.map((x, i) => ({ id: String(i), text: way(x.path), sub: `δ = ${x.d}` })), listName: 'Augmenting paths so far', ...o });
    return { g0, g, s, t, ids, nm, way, edge, run, snap, show, pushAll, done, best: L.minCutBrute(ids, g.edges, g.weights, s, t).capacity };
  }
  const config = (presets, build, more) => ({ presets, defaultPreset: Object.keys(presets)[0], build, ...more });

  /* ---------------- 11L36: bipartite matching ---------------- */
  Algorithms.flowMatching = config({ '11L37': { title: G['11L37'].title } }, () => {
    const b = builder('11L37', '11L37N'), { g, edge, snap, show } = b, E = [0, 1, 2, 3, 4, 5], su = [6, 7, 8, 9], vt = [10, 11, 12, 13], us = b.ids.filter(v => v[0] === 'u'), vs = b.ids.filter(v => v[0] === 'v');
    const chosen = f => E.filter(k => f[k] === 1), left = f => ({ origStates: states(chosen(f), 'fl-path') });
    const code = ['1. Build a network flow N = (V’,E’)', '   V’ = V₁ ∪ V₂ ∪ {s,t}', '   E’ = E ∪ {(s→u)| ∀u∈V₁} ∪ {(v→t)| ∀v∈V₂}', '   All e ∈ E’ have the capacity c(e)=1.', '2. Find a maximum flow in N.', '3. M = saturated edges in the cut defined by {s} ∪ V₁', '   (Meaning: all saturated edges crossing from V₁ to V₂)'].map((text, i) => ({ n: i + 1, text }));
    snap(1, 'On the left, the bipartite graph G. On the right we build the network N.');
    show([], b.ids);
    snap(2, 'The vertices of G, and two new ones: s and t.', { nodes: { s: 'cur', t: 'cur' } });
    show(E); snap(3, 'The edges of E, directed from V₁ to V₂.', { net: states(E, 'fl-new'), caps: false });
    show(su); snap(3, 'An edge from s to every vertex of V₁.', { net: states(su, 'fl-new'), caps: false, again: true });
    show(vt); snap(3, 'An edge from every vertex of V₂ to t.', { net: states(vt, 'fl-new'), caps: false, again: true });
    snap(4, 'Every edge gets capacity 1.', { changed: indices(g.edges) });
    b.pushAll(5, 'Start from the zero flow. An edge of G that carries 1 unit is green on the left.', left);
    const S = ['s', ...us], cut = L.stCut(g.edges, g.weights, b.run.f, S), M = cut.out.filter(k => b.run.f[k] === g.weights[k]);
    const shade = states(S, 'g3');
    snap(6, `The cut {s} ∪ V₁ (green vertices). The edges that cross it are the ${E.length} edges of E.`, { nodes: shade, net: states(cut.out, 'fl-out'), ...left(b.run.f) });
    snap(7, `The saturated ones: M = ${setOf(M.map(edge))}.`, { nodes: shade, net: states(M, 'fl-path'), origStates: states(M, 'fl-path') });
    const c = L.matchingCheck(idsOf(b.g0), b.g0.edges, M), max = L.maxMatchingBrute(idsOf(b.g0), b.g0.edges).length;
    const used = M.flatMap(k => b.g0.edges[k]);
    snap(null, `M is a matching of size ${M.length} = F, and no matching of G is larger.`, { net: states(M, 'fl-path'), origStates: states(M, 'fl-path'), origNodes: states(used, 'g3'), result: { ok: c.ok && M.length === max && b.run.value === max } });
    return b.done({ code, origName: 'G: V₁ on the left, V₂ on the right', netName: 'The network N', sections: [{ id: 'a', title: 'Build N', slide: '11L36', from: 1, to: 4 }, { id: 'b', title: 'Maximum flow', slide: '11L36', from: 5, to: 5 }, { id: 'c', title: 'Read off M', slide: '11L36', from: 6, to: 7 }] });
  });

  /* ---------------- 11L42: video on demand ---------------- */
  Algorithms.flowVideo = config({ '11L42': { title: G['11L42'].title } }, () => {
    const b = builder('11L42', '11L42N'), { g, g0, nm, snap, show } = b, copies = indices(g0.edges), n = copies.length, sm = [0, 1, 2, 3].map(i => n + i), dt = [4, 5, 6, 7].map(i => n + i), sum = l => l.reduce((x, y) => x + y, 0);
    const code = ['c(e) = rⱼ', 'A copy of movie j on disk i. c(e) = ∞', 'c(e) = bᵢ', 'Claim: There is a flow of value k if and only if there is an assignment that satisfies k clients.'].map((text, i) => ({ n: i + 1, text }));
    const left = f => ({ origStates: states(copies.filter(k => f[k] > 0), 'fl-path') });
    show([], b.ids);
    snap(null, `Movies on the left, disks on the right. An edge means that the disk has a copy of the movie. There are R = ${sum(g0.r)} requests.`);
    show(sm); snap(1, `An edge from s to each movie j, with capacity rⱼ, its number of requests: ${g0.r.join(', ')}.`, { net: states(sm, 'fl-new') });
    show(copies); snap(2, 'An edge from a movie to every disk that has a copy of it. Its capacity is ∞.', { net: states(copies, 'fl-new') });
    show(dt); snap(3, `An edge from each disk i to t, with capacity bᵢ, the streams it can support: ${g0.b.join(', ')}.`, { net: states(dt, 'fl-new') });
    b.pushAll(4, 'Find a maximum flow. One unit is one served request.', left);
    const f = b.run.f, full = dt.filter(k => f[k] === g.weights[k]);
    const plan = copies.filter(k => f[k] > 0).map(k => `${nm(g.edges[k][0])} from ${nm(g.edges[k][1])}: ${f[k]}`);
    snap(null, `The assignment: ${plan.join('; ')}. It serves ${b.run.value} of the ${sum(g0.r)} requests.${full.length === dt.length ? ` Every disk is full (${g0.b.join(' + ')} = ${sum(g0.b)}), so no assignment serves more.` : ''}`, { ...left(f), net: { ...states(copies.filter(k => f[k] > 0), 'fl-path'), ...states(full, 'fl-out') }, result: { ok: b.run.value === b.best } });
    return b.done({ code, origName: 'Movies (left) and disks (right)', netName: 'The network N', sections: [{ id: 'a', title: 'Build N', slide: '11L42', from: 1, to: 3 }, { id: 'b', title: 'Maximum flow = assignment', slide: '11L42', from: 4, to: 4 }] });
  });

  /* ---------------- 11L46: a flow of value exactly B ---------------- */
  Algorithms.flowOfValue = config({ '11L46a': { title: 'The network of slide 8, B = 12' }, '11L46b': { title: 'The network of slide 8, B = 25' } }, presetId => {
    const b = builder('11L8', presetId), { g, snap, show } = b, last = g.edges.length - 1, B = g.weights[last], E = indices(g.edges).slice(0, last), F = b.run.value, ok = F === B;
    const code = ['1. Given G, build a flow network G’ as follows:', '   V’ = V ∪ {t’}.', '   E’ = E ∪ {(t,t’)}. The new edge has capacity B.', '2. Find a max-flow in G’ with t\' as target.', '3. If F=B, return the flow on E,', '   else "no flow of value B exists".'].map((text, i) => ({ n: i + 1, text }));
    show(E, b.ids.filter(v => v !== b.t));
    snap(1, `We look for a flow of value exactly B = ${B} in G. Start with a copy of G.`);
    show([], [b.t]); snap(2, 'Add a new vertex t′.', { nodes: { [b.t]: 'cur' } });
    show([last]); snap(3, `Add the edge (t,t′) with capacity B = ${B}.`, { net: { [last]: 'fl-new' } });
    b.pushAll(4, 'Find a maximum flow from s to t′, starting from the zero flow.');
    snap(5, `F = ${F} and B = ${B}: ${ok ? 'equal. Return the flow on the edges of E.' : 'not equal.'}`, { net: { [last]: ok ? 'fl-path' : 'fl-out' }, ...(ok ? { origF: b.run.f.slice(0, last), origChanged: E } : {}) });
    const f0 = b.run.f.slice(0, last), g0 = b.g0, best = L.fordFulkerson(idsOf(g0), g0.edges, g0.weights, { rule: 'bfs' }).value;
    if (ok) snap(null, `On the left: a legal flow in G whose value is ${L.flowValue(g0.edges, f0)}. It is not a maximum flow of G, which has value ${best}.`, { origF: f0, net: { [last]: 'fl-path' }, result: { ok: L.flowCheck(idsOf(g0), g0.edges, g0.weights, f0).ok && L.flowValue(g0.edges, f0) === B } });
    else snap(6, `Announce: no flow of value ${B} exists. The maximum flow of G is only ${best}, and (t,t′) is not saturated.`, { net: { [last]: 'fl-out' }, result: { ok: false } });
    return b.done({ code, origName: ok ? 'G (at the end: the returned flow)' : 'G, with its capacities', netName: 'G′, f/c on every edge', sections: [{ id: 'a', title: 'Build G′', slide: '11L46', from: 1, to: 3 }, { id: 'b', title: 'Maximum flow', slide: '11L46', from: 4, to: 4 }, { id: 'c', title: 'Answer', slide: '11L46', from: 5, to: 6 }] });
  }, { presetLabel: 'Network and B' });

  /* ---------------- 11L49: network connectivity ---------------- */
  Algorithms.flowConnectivity = config({ '11L48': { title: G['11L48'].title } }, () => {
    const b = builder('11L48', '11L48N'), { g, nm, edge, snap, show } = b, all = indices(g.edges);
    const code = ['Consider G as a flow network. For all e, set c(e)=1.', 'Compute a max-flow from u (source) to v (target).', 'Return the edges of a min-cut.'].map((text, i) => ({ n: i + 1, text }));
    show(all, b.ids);
    snap(1, 'The same graph, as a network: every edge has capacity 1.', { changed: all });
    b.pushAll(2, 'Find a maximum flow from u to v, starting from the zero flow.');
    const S = b.run.S, cut = L.stCut(g.edges, g.weights, b.run.f, S);
    snap(3, `S = ${setOf(S.map(nm))}, the vertices that u reaches in the last residual graph. The edges leaving S are a min-cut: ${and(cut.out.map(edge))}.`, { nodes: states(S, 'g3'), net: states(cut.out, 'fl-out'), origStates: states(cut.out, 'fl-out') });
    const gone = L.pathWithout(g.edges, cut.out, ['s'], ['t']) === null;
    snap(null, `Without these ${cut.out.length} edges there is no path from u to v. Fewer edges are not enough: the min-cut is ${cut.capacity}.`, { nodes: states(S, 'g3'), net: states(cut.out, 'fl-out'), origStates: states(cut.out, 'gone'), result: { ok: gone && cut.out.length === L.separateBrute(g.edges, ['s'], ['t']).length } });
    return b.done({ code, origName: 'The communication network G', netName: 'G as a flow network, f/c', sections: [{ id: 'a', title: 'Solution', slide: '11L49', from: 1, to: 3 }] });
  });

  /* ---------------- 11L53: vertex-disjoint paths ---------------- */
  Algorithms.flowDisjoint = config({ '11L52': { title: G['11L52'].title } }, () => {
    const b = builder('11L52', '11L53N'), { g, g0, snap, show } = b, inner = [8, 9, 10], groups = [[0, 1], [2, 3, 4], [5, 6, 7]];
    const code = ['1. Build a flow network N=(V\', E\')', '   V= {s,t,} ∪ {vᵢₙ, vₒᵤₜ | v∈V}', '   E={{(s,vᵢₙ)|(s,v) ∈E} ∪ {(vₒᵤₜ,uᵢₙ|(v,u) ∈E} ∪', '   {(vₒᵤₜ,t)|(v,t) ∈E} ∪ {(vᵢₙ,vₒᵤₜ)| v∈V}}', '   ∀e∈E, set c(e)=1.', '2. Find a max-flow in N', '3. Return F'].map((text, i) => ({ n: i + 1, text }));
    /* Edge k of G for an edge of N (null for v_in → v_out) */
    const base = v => v.replace(/_.*/, ''), of = k => { const i = g0.edges.findIndex(([x, y]) => x === base(g.edges[k][0]) && y === base(g.edges[k][1])); return i < 0 ? null : i; };
    const lit = ks => states(ks.map(of).filter(k => k != null), 'fl-path'), left = f => ({ origStates: lit(indices(g.edges).filter(k => f[k] > 0)) });
    snap(1, 'On the left G, on the right we build N.');
    show([], b.ids); snap(2, 'N has s and t, and two copies of every inner vertex: vᵢₙ and vₒᵤₜ.', { nodes: { s: 'cur', t: 'cur' } });
    show(groups[0]); snap(3, 'An edge (s,v) of G enters the copy vᵢₙ.', { net: states(groups[0], 'fl-new'), origStates: lit(groups[0]), caps: false });
    show(groups[1]); snap(3, 'An edge (v,u) of G goes from vₒᵤₜ to uᵢₙ.', { net: states(groups[1], 'fl-new'), origStates: lit(groups[1]), caps: false, again: true });
    show(groups[2]); snap(4, 'An edge (v,t) of G starts at the copy vₒᵤₜ.', { net: states(groups[2], 'fl-new'), origStates: lit(groups[2]), caps: false });
    show(inner); snap(4, 'And one edge inside each vertex, from vᵢₙ to vₒᵤₜ. Whatever passes through v must use it.', { net: states(inner, 'fl-new'), origNodes: states(['a', 'b', 'c'], 'cur'), caps: false, again: true });
    snap(5, 'Every edge gets capacity 1. So at most one unit passes through each vertex.', { changed: indices(g.edges) });
    b.pushAll(6, 'Find a maximum flow in N, starting from the zero flow.', left);
    snap(7, `Return F = ${b.run.value}.`, left(b.run.f));
    const paths = b.run.steps.map(x => [...new Set(x.path.map(base))]), best = L.disjointBrute(g0.edges).length;
    snap(null, `The flow gives ${b.run.value} vertex-disjoint paths in G: ${and(paths.map(p => p.join('-')))}.`, { ...left(b.run.f), net: states(indices(g.edges).filter(k => b.run.f[k] > 0), 'fl-path'), result: { ok: b.run.value === best } });
    return b.done({ code, origName: 'G', netName: 'The network N', sections: [{ id: 'a', title: 'Build N', slide: '11L53', from: 1, to: 5 }, { id: 'b', title: 'Maximum flow', slide: '11L53', from: 6, to: 7 }] });
  });

  /* ---------------- 11R12: several sources and targets ---------------- */
  Algorithms.flowManySources = config({ '11R11': { title: G['11R11'].title } }, () => {
    const b = builder('11R11', '11R11N'), { g, g0, snap, show, s, t } = b, E = indices(g0.edges), src = [6, 7], dst = [8, 9];
    const code = ['1. Construct a new graph: G′ = (V′, E′), where:', '   V′ = V ∪ {s′, t′}', '   E′ = E ∪ {(s′, sᵢ), (tⱼ, t′) ∀1 ≤ i ≤ a, 1 ≤ j ≤ b}', '   New edges have capacity ∞.', '2. Find a max flow from s′ to t′ in G′.'].map((text, i) => ({ n: i + 1, text }));
    const left = (f, on) => ({ origF: f.slice(0, E.length), origStates: Object.fromEntries(on.filter(e => e.k < E.length).map(e => [e.k, e.dir > 0 ? 'fl-path' : 'fl-back'])), origChanged: on.filter(e => e.k < E.length).map(e => e.k) });
    show(E, b.ids.filter(v => v !== s && v !== t));
    snap(1, 'G has two sources, s₁ and s₂, and two targets, t₁ and t₂. Start with a copy of it.', { origNodes: { s1: 'g3', s2: 'g3', t1: 'g4', t2: 'g4' } });
    show([], [s, t]); snap(2, 'Add one new source s′ and one new target t′.', { nodes: { [s]: 'cur', [t]: 'cur' } });
    const plain = [...g0.weights, ...Array(4).fill('?')];
    show([...src, ...dst]); snap(3, 'Connect s′ to every source, and every target to t′.', { net: states([...src, ...dst], 'fl-new'), caps: plain });
    snap(4, 'The new edges have capacity ∞.', { net: states([...src, ...dst], 'fl-new'), changed: [...src, ...dst] });
    b.pushAll(5, 'Now it is an ordinary problem with one source and one target. Start from the zero flow.', left);
    const f = b.run.f, out = ['s1', 's2'].map(v => L.flowValue(g0.edges, f, v));
    snap(null, `On the left, the same numbers on the edges of G. The total flow out of the sources is ${out.join(' + ')} = ${out[0] + out[1]} = F.`, { origF: f.slice(0, E.length), origNodes: { s1: 'g3', s2: 'g3', t1: 'g4', t2: 'g4' }, result: { ok: out[0] + out[1] === b.run.value && b.run.value === b.best } });
    return b.done({ code, origName: 'G, with several sources and targets', netName: 'G′, f/c on every edge', sections: [{ id: 'a', title: 'Build G′', slide: '11R12', from: 1, to: 4 }, { id: 'b', title: 'Maximum flow', slide: '11R12', from: 5, to: 5 }] });
  });

  /* ---------------- 11R23: monkeys and bananas ---------------- */
  const beasts = { M1: 'g2', M2: 'g2', B1: 'g4', B2: 'g4', B3: 'g4' };
  Algorithms.flowMonkeys = config({ '11R21': { title: G['11R21'].title } }, () => {
    const b = builder('11R21', '11R22N'), { g, g0, edge, snap, show } = b, E = indices(g0.edges), fresh = [12, 13, 14, 15, 16];
    const code = ['1. Construct N = (V′, E′) such that:', '   V′ = V ∪ {s, t}', '   E′ = E ∪ {(s, v) | v ∈ M} ∪ {(v, t) | v ∈ B}', '   c(e) = 1 if e ∈ E', '   c(e) = ∞ if e ∈ E′ ∖ E', '2. Run FF (or EK) to find maximum flow from s to t in N.', '3. Return the value of the max flow/number of edges in the minimum cut (why are they the same?)'].map((text, i) => ({ n: i + 1, text }));
    const base = { origNodes: beasts }, left = () => base;
    show(E, b.ids.filter(v => v !== 's' && v !== 't'));
    snap(1, 'M₁ and M₂ hold monkeys, B₁, B₂ and B₃ hold bananas. Start with a copy of G.', { ...base, nodes: beasts, caps: false });
    show([], ['s', 't']); snap(2, 'Add a source s and a target t.', { ...base, nodes: { ...beasts, s: 'cur', t: 'cur' }, caps: false });
    show(fresh); snap(3, 'Connect s to every monkey, and every banana to t.', { ...base, nodes: beasts, net: states(fresh, 'fl-new'), caps: false });
    snap(4, 'An edge of G has capacity 1: removing it costs 1.', { ...base, nodes: beasts, caps: g.weights.map(c => (c === 1 ? 1 : '?')), changed: E });
    snap(5, 'The new edges have capacity ∞, so a minimum cut never contains them.', { ...base, nodes: beasts, net: states(fresh, 'fl-new'), changed: fresh });
    b.pushAll(6, 'Find a maximum flow from s to t, starting from the zero flow.', left);
    const S = b.run.S, cut = L.stCut(g.edges, g.weights, b.run.f, S);
    snap(7, `Return ${b.run.value}. The minimum cut has ${cut.out.length} edges (orange) of capacity 1 each: ${and(cut.out.map(edge))}. So its capacity is its number of edges.`, { nodes: states(S, 'g3'), net: states(cut.out, 'fl-out'), ...base, origStates: states(cut.out, 'fl-out') });
    snap(null, `Without these ${cut.out.length} edges no monkey reaches a banana. They are the red edges of slide 21.`, { nodes: states(S, 'g3'), net: states(cut.out, 'fl-out'), ...base, origStates: states(cut.out, 'gone'),
      result: { ok: !L.pathWithout(g0.edges, cut.out, g0.from, g0.to) && cut.out.length === L.separateBrute(g0.edges, g0.from, g0.to).length } });
    return b.done({ code, origName: 'G: monkeys (M) and bananas (B)', netName: 'The network N, f/c', sections: [{ id: 'a', title: 'Build N', slide: '11R23', from: 1, to: 5 }, { id: 'b', title: 'Maximum flow and cut', slide: '11R23', from: 6, to: 7 }] });
  });

  /* ---------------- 11R16: raise one capacity at a time ---------------- */
  const critPresets = { '11R18': { title: G['11R18'].title }, '11R15': { title: G['11R15'].title }, '11L8': { title: 'The lecture network (slide 8)' } };
  Algorithms.criticalNaive = config(critPresets, key => {
    const g = G[key], edge = k => `(${g.edges[k].join(',')})`, r = L.raiseEach(idsOf(g), g.edges, g.weights), frames = [], counts = {}, listStates = {}, found = [];
    const run = c => L.fordFulkerson(idsOf(g), g.edges, c, { rule: 'bfs' });
    const code = ['1. Perform max-flow algorithm on G and find f*(G).', '2. For every e ∈ E:', '2.1. let G′ₑ be a network produced from G by increasing c(e) by 1.', '2.2. Run max-flow algorithm and output e if f*(G′ₑ) > f*(G).'].map((text, i) => ({ n: i + 1, text }));
    const snap = (line, msg, x = {}) => { if (line != null) counts[line] = (counts[line] || 0) + 1; frames.push({ line, msg, counts: { ...counts }, f: null, nodeStates: {}, listStates: { ...listStates }, vars: [`f*(G) = ${r.base}`, `output: ${found.length ? found.map(edge).join(', ') : 'none yet'}`], ...x, netStates: { ...states(found, 'fl-out'), ...x.netStates } }); };
    const f0 = run(g.weights).f;
    snap(1, `A maximum flow of G has value f*(G) = ${r.base}.`, { f: f0, changed: indices(g.edges) });
    g.edges.forEach((e, k) => {
      const caps = g.weights.map((c, j) => c + (j === k ? 1 : 0)), up = r.after[k] > r.base;
      snap(2, `The next edge: e = ${edge(k)}, with capacity ${g.weights[k]}.`, { f: f0, netStates: { [k]: 'fl-new' } });
      snap(3, `Raise only c${edge(k)}, from ${g.weights[k]} to ${caps[k]}.`, { f: f0, caps, netStates: { [k]: 'fl-new' }, changed: [k] });
      if (up) found.push(k);
      listStates[k] = up ? 'take' : 'skip';
      snap(4, `Run a max-flow algorithm again: ${r.after[k]}${up ? ` > ${r.base}. Output ${edge(k)}: it is upward critical.` : `, not more than ${r.base}. ${edge(k)} is not upward critical.`}`, { f: run(caps).f, caps, changed: indices(g.edges), netStates: { [k]: up ? 'fl-out' : 'fl-new' } });
    });
    const fast = L.upwardCritical(idsOf(g), g.edges, g.weights).critical;
    snap(null, `${found.length ? `The upward critical edges: ${and(found.map(edge))}` : 'No edge is upward critical in this network'}. It took ${g.edges.length + 1} runs of a max-flow algorithm.`, { f: f0, result: { ok: JSON.stringify(found) === JSON.stringify(fast) } });
    return { key, single: true, frames, code, netName: 'The network, f/c', sections: [{ id: 'a', title: 'Naive solution', slide: '11R16', from: 1, to: 4 }], list: g.edges.map((e, k) => ({ id: String(k), text: edge(k), sub: `max flow ${r.after[k]}` })), listName: 'Max flow after raising each edge by 1' };
  });

  /* A run of Ford-Fulkerson on a network and its R_f, up to the last residual graph (11R17, 11R28) */
  function lastResidual(key, rule) {
    const g = G[key], ids = idsOf(g), nm = namer(g), run = L.fordFulkerson(ids, g.edges, g.weights, { rule, paths: g.paths }), frames = [], counts = {}, listStates = {};
    const way = p => p.map(nm).join('-'), edge = k => `(${nm(g.edges[k][0])},${nm(g.edges[k][1])})`;
    let f = g.edges.map(() => 0);
    const snap = (line, msg, { again, ...x } = {}) => { if (line != null && !again) counts[line] = (counts[line] || 0) + 1; frames.push({ line, msg, counts: { ...counts }, f, res: f, netStates: {}, nodeStates: {}, resStates: {}, resNodes: {}, listStates: { ...listStates }, vars: [`F = ${L.flowValue(g.edges, f)}`], ...x }); };
    const push = (line, first) => {
      snap(line, first);
      run.steps.forEach((s, i) => {
        const net = Object.fromEntries(s.on.map(e => [e.k, e.dir > 0 ? 'fl-path' : 'fl-back']));
        f = s.next; listStates[i] = 'take';
        snap(line, `Push ${units(s.d)} along ${way(s.path)}. F = ${s.value}.`, { again: true, netStates: net, changed: s.on.map(e => e.k), resChanged: s.on.map(e => e.k) });
      });
    };
    return { g, ids, nm, way, edge, run, snap, push, frames, list: run.steps.map((s, i) => ({ id: String(i), text: way(s.path), sub: `δ = ${s.d}` })), listName: 'Augmenting paths so far' };
  }
  const levelsText = (lv, nm) => lv.map((l, i) => `${i}: ${l.map(nm).join(', ')}`).join(' | ');

  /* ---------------- 11R17: S, T and the upward critical edges ---------------- */
  Algorithms.criticalFast = config(critPresets, key => {
    const r = lastResidual(key, 'bfs'), { g, ids, nm, edge, snap } = r, u = L.upwardCritical(ids, g.edges, g.weights), rest = ids.filter(v => !u.S.includes(v) && !u.T.includes(v));
    const code = ['1. Find the maximum flow f*.', '2. Let Rf be the last residual network. There is no path from s to t in Rf.', '3. Run BFS from s on Rf and find all the vertices reachable from s. Denote this set by S.', '4. Run BFS from t on Rf with reversed edges to find all vertices from which there’s a path to t. Denote this set by T.', '5. Every edge (u, v) ∈ E such that u ∈ S, v ∈ T is upward critical.'].map((text, i) => ({ n: i + 1, text }));
    const inS = states(u.S, 'g3'), inT = states(u.T, 'g4'), both = { ...inS, ...inT }, rev = r.run.res.map(x => ({ ...x, from: x.to, to: x.from }));
    r.push(1, 'Start from the zero flow and find a maximum flow. R_f is shown on the right.');
    snap(2, 'This is the last residual network R_f. No path leads from s to t.');
    snap(3, `BFS from s on R_f, by number of edges: ${levelsText(r.run.levels, nm)}. S = ${setOf(u.S.map(nm))}.`, { resNodes: inS, nodeStates: inS });
    snap(4, `BFS from t against the direction of the edges: ${levelsText(L.residualBfs(ids, rev, 't', null).levels, nm)}. T = ${setOf(u.T.map(nm))}.`, { resNodes: both, nodeStates: both });
    snap(5, u.critical.length ? `The edges of E from S (green) to T (yellow): ${and(u.critical.map(edge))}. They are upward critical.` : `No edge of E goes from S (green) to T (yellow), so no edge is upward critical.${rest.length ? ` ${and(rest.map(nm))} is in neither set.` : ''}`, { resNodes: both, nodeStates: both, netStates: states(u.critical, 'fl-out') });
    const slow = L.raiseEach(ids, g.edges, g.weights), want = g.edges.map((e, k) => k).filter(k => slow.after[k] > slow.base);
    snap(null, `Check with the naive solution: ${want.length ? `raising ${and(want.map(edge))}, each alone, raises the maximum flow from ${slow.base} to ${slow.base + 1}. No other edge does.` : 'raising any single edge leaves the maximum flow as it is.'}`, { resNodes: both, nodeStates: both, netStates: states(u.critical, 'fl-out'), result: { ok: JSON.stringify(want) === JSON.stringify(u.critical) } });
    return { key, frames: r.frames, code, list: r.list, listName: r.listName, sections: [{ id: 'a', title: 'Maximum flow', slide: '11R17', from: 1, to: 2 }, { id: 'b', title: 'S and T', slide: '11R17', from: 3, to: 4 }, { id: 'c', title: 'Critical edges', slide: '11R17', from: 5, to: 5 }] };
  });

  /* ---------------- 11R28: where a new monkey can go ---------------- */
  Algorithms.newMonkey = config({ '11R22N': { title: G['11R22N'].title } }, key => {
    const r = lastResidual(key, 'bfs'), { g, ids, nm, snap } = r, g0 = G['11R21'], ids0 = idsOf(g0), m = L.monkeySpots(ids0, g0.edges, g0.from, g0.to), T = ids.filter(v => v === 't' || m.T.includes(v));
    const code = ['1. Run the algorithm from the answer to question 1.', '2. Let Rf be the last residual network.', '3. Let T be the vertices in Rf from which there is a path to t (detect T by running BFS from t on Rf with reversed edges).', '4. Return V ∖ (M ∪ B ∪ T).'].map((text, i) => ({ n: i + 1, text }));
    const inT = states(T, 'g4'), spot = states(m.spots, 'g3'), rev = r.run.res.map(x => ({ ...x, from: x.to, to: x.from }));
    r.push(1, 'The network N of question 1. Find a maximum flow.');
    snap(1, `The answer to question 1 is ${m.value}.`, { again: true });
    snap(2, 'This is the last residual network R_f.');
    snap(3, `BFS from t against the direction of the edges: ${levelsText(L.residualBfs(ids, rev, 't', null).levels, nm)}. T = ${setOf(T.map(nm))} (yellow).`, { resNodes: inT, nodeStates: inT });
    snap(4, `Take V, without the monkeys, the bananas and T: ${setOf(m.spots.map(nm))} (green).`, { resNodes: { ...inT, ...spot }, nodeStates: { ...inT, ...spot } });
    const after = v => { const n = L.monkeyNetwork(ids0, g0.edges, [...g0.from, v], g0.to); return L.fordFulkerson(n.ids, n.edges, n.cap, { rule: 'bfs' }).value; };
    const free = ids0.filter(v => !g0.from.includes(v) && !g0.to.includes(v)), vals = free.map(after);
    snap(null, `Check: with a new monkey at ${free.map((v, i) => `${nm(v)} the answer is ${vals[i]}`).join(', at ')}.`, { resNodes: { ...inT, ...spot }, nodeStates: { ...inT, ...spot }, result: { ok: free.every((v, i) => (vals[i] === m.value) === m.spots.includes(v)) } });
    return { key, frames: r.frames, code, list: r.list, listName: r.listName, sections: [{ id: 'a', title: 'Question 1 again', slide: '11R28', from: 1, to: 2 }, { id: 'b', title: 'T and the answer', slide: '11R28', from: 3, to: 4 }] };
  });

  /* The lecture's full run (11L8–11L20) uses the week 10 generator */
  Algorithms.fordFulkerson.presets['11L8'] = { key: '11L8', title: G['11L8'].title };
})();
