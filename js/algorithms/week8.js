/* ==========================================================================
   Frame generators for week 8:
   - doughnut distribution (8L6), drawn by GreedyView, on an added example;
   - decoding with the tree (8L22) and Huffman's algorithm (8L25, 8L30), drawn by TreeView
     (js/tree-view.js); treeLayout / treeScene below are its layout, shared with the exercises;
   - the blue/red rules (8L44, 8L45) on the example of 8L46–8L55 and Kruskal (8L72, 8R44),
     drawn by AlgoView.
   The code lines are the slides' own words. Pure logic, no DOM.
   ========================================================================== */
window.Algorithms = window.Algorithms || {};

(function () {
  const G = Exercises.graphs, L = GraphLogic;
  const sub = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');

  /* ------------------------------------------------------------------------
     Tree layout. nodes[id] = { left, right } (null for none); roots in order.
     The leaves are spread evenly in order; an inner vertex sits above the middle of its children.
     mode 'ground': every tree stands on one line, a vertex as high as its height (Huffman while
     it builds, as on 8L26–8L29); mode 'top': the roots on top, a vertex as low as its depth (8L30).
     ------------------------------------------------------------------------ */
  function treeLayout(nodes, roots, mode = 'top', o = {}) {
    const top = o.top ?? 26, level = o.level ?? 56;
    const kids = v => [nodes[v].left, nodes[v].right];
    const leaves = [];
    const walk = v => { const [l, r] = kids(v); if (l == null && r == null) { leaves.push(v); return; } if (l != null) walk(l); if (r != null) walk(r); };
    roots.forEach(walk);
    const slot = 1000 / Math.max(1, leaves.length), pos = {};
    const hgt = {}, h = v => (v in hgt ? hgt[v] : (hgt[v] = Math.max(-1, ...kids(v).filter(x => x != null).map(h)) + 1));
    const all = o.levels ?? Math.max(0, ...roots.map(h));
    const place = (v, depth) => {
      const [l, r] = kids(v);
      let x;
      if (l == null && r == null) x = slot * (leaves.indexOf(v) + 0.5);
      else {
        if (l != null) place(l, depth + 1);
        if (r != null) place(r, depth + 1);
        x = l != null && r != null ? (pos[l].x + pos[r].x) / 2 : l != null ? pos[l].x + slot * 0.35 : pos[r].x - slot * 0.35;
      }
      pos[v] = { x, y: mode === 'ground' ? top + (all - h(v)) * level : top + depth * level };
    };
    roots.forEach(r => place(r, 0));
    return { pos, height: top + all * level + 30 };
  }
  /* The scene of a forest (TreeView's format): edges labeled 0 (left) and 1 (right) when opts.labels */
  function treeScene(nodes, roots, mode, text, opts = {}) {
    const { pos, height } = treeLayout(nodes, roots, mode, opts);
    const list = [], edges = [];
    const visit = v => {
      const n = nodes[v], l = n.left, r = n.right;
      list.push({ id: v, x: pos[v].x, y: pos[v].y, text: text(v), kind: l == null && r == null ? 'leaf' : 'inner', state: (opts.states || {})[v] || '', aria: opts.aria ? opts.aria(v) : undefined });
      [[l, '0'], [r, '1']].forEach(([c, b]) => {
        if (c == null) return;
        edges.push({ id: `${v}>${c}`, from: v, to: c, label: opts.labels ? b : '', state: (opts.edgeStates || {})[`${v}>${c}`] || '' });
        visit(c);
      });
    };
    roots.forEach(visit);
    return { nodes: list, edges, height };
  }
  Algorithms.treeLayout = treeLayout;
  Algorithms.treeScene = treeScene;
  /* How a frequency is written: in hundredths for Fin22B (0.05), as is elsewhere */
  const fmtP = (g, p) => (g.scale ? String(+(p / g.scale).toFixed(4)) : String(p));
  Algorithms.fmtP = fmtP;

  function tracer() {
    const frames = [], counts = {};
    const snap = (line, msg, scene, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({ line, msg, counts: { ...counts }, vars: [] }, scene, extra));
    };
    return { frames, snap };
  }

  /* ------------------------------------------------------------------------
     Doughnut distribution (8L6), on an added example
     ------------------------------------------------------------------------ */
  function buildDoughnut(presetId) {
    const g = G[presetId], run = L.doughnutGreedy(g.w, g.g), best = L.doughnutBest(g.w, g.g);
    const code = [
      { n: 1, text: 'Sort the doughnuts: w1 ≥ w2 ≥ … ≥ wm.' },
      { n: 2, text: 'Sort the kids: g1 ≥ g2 ≥ … ≥ gn.' },
      { n: 3, text: 'Index the kids and the doughnuts according to the sorted order. A solution is given by a set of pairs (Bi,Dj) – the i-th kid gets the j-th.' },
      { n: 4, text: 'While there is at least one kid and one doughnut:' },
      { n: 5, text: '   If w1 ≥ g1 then pair (B1, D1), and continue with w2,...,wm, g2,...,gn.' },
      { n: 6, text: "   If w1 < g1 then don't give kid 1 any doughnut and continue with w1,...,wm, g2,...,gn." },
    ];
    const sections = [{ id: 'alg', title: 'Algorithm', slide: '8L6', from: 1, to: 6 }];
    const { frames, snap } = tracer();
    const n = g.g.length, m = g.w.length;
    const slot = (k, cnt) => 40 + k * (880 / Math.max(1, cnt - 1));
    /* where each kid / doughnut stands: its arrival position until sorted */
    const kidOrder = g.g.map((x, i) => i).sort((a, b) => g.g[b] - g.g[a] || a - b);
    const dOrder = g.w.map((x, j) => j).sort((a, b) => g.w[b] - g.w[a] || a - b);
    let kidsSorted = false, dSorted = false, indexed = false;
    const kidState = {}, dState = {}, pairedTo = {};
    let curK = null, curD = null;
    const kidX = i => slot(kidsSorted ? kidOrder.indexOf(i) : i, n);
    const scene = () => {
      const items = [];
      items.push({ id: 'lk', kind: 'label', x: 0, y: 0, w: 0, h: 0, text: '', sub: '' });
      g.g.forEach((x, i) => {
        const r = kidOrder.indexOf(i);
        items.push({ id: `k${i}`, kind: 'token', x: kidX(i), y: 22, text: `g = ${x}`, sub: indexed ? `B${sub(r + 1)}` : 'kid', state: curK === r ? 'cur' : kidState[r] || '' });
      });
      g.w.forEach((x, j) => {
        const r = dOrder.indexOf(j);
        const paired = pairedTo[r];
        const xx = paired != null ? slot(paired, n) : slot(dSorted ? r : j, Math.max(m, n));
        items.push({ id: `d${j}`, kind: 'token', x: xx, y: paired != null ? 86 : 168, text: `w = ${x}`, sub: indexed ? `D${sub(r + 1)}` : 'doughnut', state: curD === r ? 'cur' : dState[r] || '' });
      });
      const happy = Object.keys(pairedTo).length;
      return { items, marks: [], axis: null, vars: [`happy kids = ${happy}`] };
    };
    snap(null, `An added example: ${n} kids with greediness g = ${g.g.join(', ')} and ${m} doughnuts weighing w = ${g.w.join(', ')} grams, in the order they arrived. A kid is happy with a doughnut of weight at least g.`, scene());
    dSorted = true;
    snap(1, `Sort the doughnuts, the largest first: ${run.doughnuts.join(' ≥ ')}.`, scene());
    kidsSorted = true;
    snap(2, `Sort the kids, the greediest first: ${run.kids.join(' ≥ ')}.`, scene());
    indexed = true;
    snap(3, `Index them in the sorted order: B₁ is the greediest kid, D₁ the largest doughnut. A pair (Bᵢ, Dⱼ) means the i-th kid gets the j-th doughnut.`, scene());
    run.steps.forEach(s => {
      curK = s.kid; curD = s.doughnut;
      snap(4, `Kids left: B${sub(s.kid + 1)}…; doughnuts left: D${sub(s.doughnut + 1)}…. At least one of each, so go on. The first ones left are "kid 1" and "doughnut 1" now.`, scene());
      if (s.take) {
        pairedTo[s.doughnut] = s.kid; kidState[s.kid] = 'pick'; dState[s.doughnut] = 'pick';
        curK = curD = null;
        snap(5, `w = ${s.wk} ≥ g = ${s.gk}: pair (B${sub(s.kid + 1)}, D${sub(s.doughnut + 1)}). The kid is happy; both leave the lists.`, scene(), { pop: true });
      } else {
        snap(5, `w = ${s.wk} < g = ${s.gk}: the largest doughnut left is too small for this kid.`, scene());
        kidState[s.kid] = 'rej'; curK = null;
        snap(6, `So no doughnut makes B${sub(s.kid + 1)} happy: B${sub(s.kid + 1)} gets none and leaves the list. D${sub(s.doughnut + 1)} stays, for the next kid.`, scene());
      }
    });
    curK = curD = null;
    const lastK = run.steps.length, nextD = Object.keys(pairedTo).length;
    for (let r = nextD; r < m; r++) dState[r] = 'rej';
    for (let r = lastK; r < n; r++) kidState[r] = 'rej';
    snap(4, run.leftKids ? `No doughnut is left (${run.leftKids} kid${run.leftKids > 1 ? 's' : ''} still waiting): the loop ends.` : `No kid is left (${run.leftDoughnuts} doughnut${run.leftDoughnuts === 1 ? '' : 's'} left over): the loop ends.`, scene());
    snap(null, `${run.happy} happy kids: ${run.pairs.map(([k, d]) => `(B${sub(k + 1)}, D${sub(d + 1)})`).join(', ')}. Trying every way to hand out the doughnuts, no assignment makes more than ${best} kids happy.`,
      scene(), { result: { ok: run.happy === best, order: run.pairs } });
    return { frames, code, sections, height: 220 };
  }
  Algorithms.doughnut = { presets: { '8L5add': { title: G['8L5add'].title } }, defaultPreset: '8L5add', build: buildDoughnut };

  /* ------------------------------------------------------------------------
     Huffman(C) (8L25), and labeling the edges (8L30)
     ------------------------------------------------------------------------ */
  function huffmanNodes(run) {
    /* only the vertices that exist after `k` merges */
    return k => {
      const out = {};
      for (const id in run.nodes) {
        const n = run.nodes[id];
        if (!n.leaf && +id.slice(1) > k) continue;
        out[id] = { left: n.leaf ? null : n.left, right: n.leaf ? null : n.right };
      }
      return out;
    };
  }
  const leafText = (g, id, p) => `${id}:${fmtP(g, p)}`;
  function buildHuffman(presetId) {
    const p = Algorithms.huffman.presets[presetId], g = G[p.key];
    const run = L.huffmanRun(g.chars, g.merges), at = huffmanNodes(run);
    const code = [
      { n: 1, text: 'Huffman(C)' },
      { n: 2, text: 'Init: |C| isolated vertices. Each vertex is a root of a tree of size 1. Each vertex gets a value p(vi)= the frequency of the ith character.' },
      { n: 3, text: 'Repeat |C|-1 times:' },
      { n: 4, text: '   Add a new vertex v, whose children are the two tree-roots u1,u2 with minimal p value.' },
      { n: 5, text: '   Determine p(v)=p(u1)+p(u2)' },
      { n: 6, text: 'Label edges with 0 and 1 to create the code words.' },
    ];
    const sections = [{ id: 'huff', title: 'Huffman(C)', slide: '8L25', from: 1, to: 5 }, { id: 'label', title: 'The code words', slide: '8L30', from: 6, to: 6 }];
    const { frames, snap } = tracer();
    const C = g.chars.length, levels = Math.max(...Object.values(run.depth));
    const text = (v, shown = true) => (run.nodes[v].leaf ? leafText(g, v, run.nodes[v].p) : shown ? fmtP(g, run.nodes[v].p) : '?');
    const qOf = (roots, states = {}) => ({ name: 'Priority queue Q, keyed on p (smallest first)', tokens: roots.slice().sort((a, b) => run.nodes[a].p - run.nodes[b].p || roots.indexOf(a) - roots.indexOf(b)).map(v => ({ id: v, text: text(v), state: states[v] || '' })) });
    const scene = (k, roots, mode, opts = {}) => Object.assign(treeScene(at(k), roots, mode, v => text(v, !(opts.hide === v)), { levels, labels: opts.labels, states: opts.states, edgeStates: opts.edgeStates }),
      { strips: opts.noQ ? [] : [qOf(roots, opts.states)] });
    const empty = { nodes: [], edges: [], height: treeLayout(at(0), g.chars.map(c => c.id), 'ground', { levels }).height, strips: [] };
    snap(1, `Huffman(C), with C = {${g.chars.map(c => c.id).join(', ')}} and the frequencies of ${p.slide}. Q is a [[priority-queue|priority queue]] keyed on the frequencies (8L24 calls them f, 8L25 p): its objects are the trees.`, empty);
    let roots = g.chars.map(c => c.id);
    snap(2, `Init: ${C} isolated vertices, each the root of a tree of size 1, with p = its character's frequency: ${g.chars.map(c => `p(${c.id}) = ${fmtP(g, c.p)}`).join(', ')}.`, scene(0, roots, 'ground'));
    run.steps.forEach(s => {
      snap(3, `Merge ${s.k} of |C| − 1 = ${C - 1}.`, scene(s.k - 1, roots, 'ground'), { vars: [`iteration ${s.k} of ${C - 1}`] });
      const small = s.roots.map(r => run.nodes[r].p).sort((x, y) => x - y);
      const cand = s.roots.filter(r => run.nodes[r].p <= small[1]);
      const tieNote = cand.length > 2 ? ` Tie: ${cand.map(r => text(r)).join(", ")} all have p ≤ ${fmtP(g, small[1])}, so more than one pair is minimal; ${g.merges ? `the slides (${p.runSlides}) take` : "this run takes the two furthest left,"} ${text(s.left)} and ${text(s.right)}.` : "";
      const states = { [s.left]: 'cur', [s.right]: 'cur' };
      snap(4, `The two tree-roots with minimal p: u1 = ${text(s.left)} and u2 = ${text(s.right)}.${tieNote} Add a new vertex v whose children they are (u1 on the left).`,
        scene(s.k, s.after, 'ground', { hide: s.id, states: Object.assign({ [s.id]: 'cur' }, states) }), { vars: [`iteration ${s.k} of ${C - 1}`] });
      roots = s.after;
      snap(5, `p(v) = p(u1) + p(u2) = ${fmtP(g, run.nodes[s.left].p)} + ${fmtP(g, run.nodes[s.right].p)} = ${fmtP(g, s.p)}. In Q, the tree of v replaces u1 and u2.`,
        scene(s.k, roots, 'ground', { states: { [s.id]: 'pick' } }), { vars: [`iteration ${s.k} of ${C - 1}`] });
    });
    snap(3, `Done |C| − 1 = ${C - 1} times: all the characters are connected, in one tree with p = ${fmtP(g, run.nodes[run.root].p)}.`, scene(C - 1, roots, 'ground'));
    const rows = g.chars.map(c => [c.id, fmtP(g, c.p), run.codes[c.id], String(run.codes[c.id].length)]);
    const table = { head: ['char', 'p', 'code word', 'depth'], rows };
    snap(6, `Label edges with 0 (left) and 1 (right). The path from the root to a leaf spells its code word: ${g.chars.map(c => `${c.id} → ${run.codes[c.id]}`).join(', ')}.`,
      scene(C - 1, roots, 'top', { labels: true, noQ: true }), { table });
    const slideCodes = g.codes || (g.answer && g.answer.code);
    const same = slideCodes && Object.keys(slideCodes).every(a => slideCodes[a] === run.codes[a]);
    snap(null, `B(T) = Σ p(a)·d_T(a) = ${g.chars.map(c => `${fmtP(g, c.p)}·${run.codes[c.id].length}`).join(' + ')} = ${fmtP(g, run.cost)}${g.unit ? ` (thousands: ${run.cost * g.unit} bits)` : ''}.${slideCodes ? ` ${same ? `The same code words as ${p.codesSlide}.` : `Not the code words of ${p.codesSlide}.`}` : ''}`,
      scene(C - 1, roots, 'top', { labels: true, noQ: true }), { table, vars: [`B(T) = ${fmtP(g, run.cost)}`], result: { ok: run.legal && (!slideCodes || same), order: run.codes } });
    return { frames, code, sections, run };
  }
  Algorithms.huffman = {
    presets: {
      '8L26': { key: '8L16', title: 'a–f: 45, 13, 12, 16, 9, 5 (slides 26–30)', slide: '8L26', codesSlide: '8L30', runSlides: '8L26–8L29' },
      '8R6': { key: '8R5', title: 'A–E: 15, 15, 10, 50, 10 (recitation, slides 6–10)', slide: '8R5', codesSlide: '8R10', runSlides: '8R7–8R10' },
      '8R30': { key: '8R20', title: 'Fin22B: 0.6, 0.15, 0.1, 0.1, 0.03, 0.02 (recitation, slides 30–35)', slide: '8R29', codesSlide: '8R35', runSlides: '8R31–8R35' },
    },
    defaultPreset: '8L26', build: buildHuffman,
  };

  /* ------------------------------------------------------------------------
     Decoding with the tree (8L22)
     ------------------------------------------------------------------------ */
  function decodeTree(p) {
    const g = G[p.key];
    if (p.huffman) {
      const run = L.huffmanRun(g.chars, g.merges), nodes = {};
      for (const id in run.nodes) nodes[id] = { left: run.nodes[id].leaf ? null : run.nodes[id].left, right: run.nodes[id].leaf ? null : run.nodes[id].right };
      return { nodes, root: run.root, letter: v => (run.nodes[v].leaf ? v : null), text: v => (run.nodes[v].leaf ? leafText(g, v, run.nodes[v].p) : String(run.nodes[v].p)), codes: run.codes };
    }
    const ct = L.codeTree(g[p.codesField || 'codes']), nodes = {};
    for (const id in ct.nodes) nodes[id] = { left: ct.nodes[id].left, right: ct.nodes[id].right };
    const freq = p.sums ? Object.fromEntries(G[p.sums].chars.map(c => [c.id, c.p])) : null;
    const sum = v => (ct.nodes[v].letter ? freq[ct.nodes[v].letter] : [ct.nodes[v].left, ct.nodes[v].right].filter(x => x != null).reduce((s, x) => s + sum(x), 0));
    return { nodes, root: '', letter: v => ct.nodes[v].letter, text: v => (ct.nodes[v].letter ? (freq ? `${ct.nodes[v].letter}:${freq[ct.nodes[v].letter]}` : ct.nodes[v].letter) : freq ? String(sum(v)) : ''), codes: g[p.codesField || 'codes'] };
  }
  Algorithms.decodeTree = decodeTree;
  function buildDecode(presetId) {
    const p = Algorithms.decode.presets[presetId], t = decodeTree(p), bits = p.bits;
    const code = [
      { n: 1, text: 'repeat' },
      { n: 2, text: '   start at root of tree' },
      { n: 3, text: '   while current node is not a leaf' },
      { n: 4, text: '      if read bit = 1 then: go right' },
      { n: 5, text: '      else: go left' },
      { n: 6, text: '   report leaf' },
    ];
    const sections = [{ id: 'dec', title: 'Decoding', slide: '8L22', from: 1, to: 6 }];
    const { frames, snap } = tracer();
    let at = null, read = 0;
    const out = [], path = {};
    const isLeaf = v => t.nodes[v].left == null && t.nodes[v].right == null;
    const scene = (extra = {}) => Object.assign(treeScene(t.nodes, [t.root], 'top', t.text, { labels: true, states: at != null ? { [at]: 'ptr' } : {}, edgeStates: path }), {
      strips: [
        { name: 'Bits to read', tokens: [...bits].map((b, i) => ({ id: `b${i}`, text: b, state: i < read ? 'done' : i === read && extra.reading ? 'cur' : '' })) },
        { name: 'Decoded', tokens: out.map((c, i) => ({ id: `o${i}`, text: c, state: '' })) },
      ],
      vars: [`read ${read} of ${bits.length} bits`, `decoded: ${out.join('') || '—'}`],
    });
    snap(null, `Decode ${bits} with the tree of ${p.treeSlide}. Each left edge is 0, each right edge is 1, and each leaf is a character.`, scene());
    while (read < bits.length) {
      snap(1, 'repeat: decode the next character.', scene());
      at = t.root; for (const k in path) delete path[k];
      snap(2, 'Start at the root of the tree.', scene());
      while (!isLeaf(at)) {
        snap(3, 'The current node is not a leaf: read a bit.', scene({ reading: true }));
        const b = bits[read], next = b === '1' ? t.nodes[at].right : t.nodes[at].left;
        path[`${at}>${next}`] = 'path';
        if (b === '1') { at = next; read++; snap(4, 'The bit read is 1: go right.', scene()); }
        else { snap(4, 'The bit read is 0, not 1.', scene({ reading: true })); at = next; read++; snap(5, 'So go left.', scene()); }
      }
      snap(3, `The current node is a leaf: the loop ends.`, scene());
      out.push(t.letter(at));
      snap(6, `Report leaf: ${t.letter(at)}. Its code word was ${t.codes[t.letter(at)]}.`, scene());
    }
    at = null;
    const want = p.word;
    snap(null, `All ${bits.length} bits are read: ${bits} decodes to ${out.join('')}${want ? (out.join('') === want ? `, as ${p.wordSlide} says` : `, not ${want}`) : ''}. A prefix-free code needs no "end of character" sign (8L18). The slide's loop has no stop condition: the run stops when no bit is left (added).`,
      scene(), { result: { ok: !want || out.join('') === want, order: out } });
    return { frames, code, sections };
  }
  Algorithms.decode = {
    presets: {
      '8L22': { key: '8L22', title: 'c(x) = 00100111110100 with the tree of slide 22', bits: '00100111110100', word: 'aabddcaa', treeSlide: '8L22', wordSlide: '8L22' },
      '8L17': { key: '8L16', codesField: 'fixed', sums: '8L16', title: 'The fixed-length code: 000000001011011010000000 (slides 17, 21)', bits: '000000001011011010000000', word: 'aabddcaa', treeSlide: '8L21', wordSlide: '8L17' },
      '8R14': { key: '8R5', huffman: true, title: 'Recitation: 1010110100 (slides 14–19)', bits: '1010110100', word: 'BDCA', treeSlide: '8R10', wordSlide: '8R19' },
    },
    defaultPreset: '8L22', build: buildDecode,
  };

  /* ------------------------------------------------------------------------
     MST: the blue/red rules (8L44–8L55) and Kruskal (8L72, 8R44), on AlgoView
     ------------------------------------------------------------------------ */
  function mstPreset(key, title) {
    const g = G[key], ids = g.nodes.map(n => n[0]), order = Object.fromEntries(ids.map((v, i) => [v, i]));
    const adj = Object.fromEntries(ids.map(v => [v, []])), weights = {};
    g.edges.forEach(([a, b], i) => { adj[a].push(b); adj[b].push(a); weights[`${a}>${b}`] = weights[`${b}>${a}`] = g.weights[i]; });
    /* AlgoView names an undirected edge "u>v" with u first in the node list */
    const eid = k => { const [a, b] = g.edges[k]; return order[a] < order[b] ? `${a}>${b}` : `${b}>${a}`; };
    return { key, title: title || g.title, width: 500, height: 290, undirected: true, nodes: g.nodes, adj, weights, ids, eid,
      wedges: g.edges.map(([a, b], i) => [a, b, g.weights[i]]) };
  }
  Algorithms.mstPreset = mstPreset;
  /* The fields every AlgoView frame needs, with the arrays panel hidden */
  const blankFrame = ids => ({ D: ids.map(() => null), Q: [], out: [], holding: null, cur: null, target: null, gone: [], tree: [], outEdges: [], ready: [] });
  const compStates = (ids, comps) => {
    const out = {};
    comps.filter(c => c.length > 1).forEach((c, i) => c.forEach(v => { out[v] = `g${(i % 4) + 1}`; }));
    return out;
  };
  const edgeName = (w, k) => `(${w[k][0]},${w[k][1]})`;

  function buildBlueRed(presetId) {
    const p = Algorithms.blueRed.presets[presetId], g = G[p.key], ids = p.ids, w = p.wedges;
    const code = [
      { n: 1, text: 'Initially, all edges are black.' },
      { n: 2, text: 'We continue to color edges until we have n-1 blue edges.' },
      { n: 3, text: 'The blue rule: Find a cut with no crossing blue edge.' },
      { n: 4, text: '   Color blue the cheapest black edge in the cut.' },
      { n: 5, text: 'The red rule: Find a cycle with no red edge.' },
      { n: 6, text: '   Color red the most expensive black edge in the cycle.' },
    ];
    const sections = [{ id: 'tech', title: 'General technique', slide: '8L44', from: 1, to: 2 }, { id: 'rules', title: 'The blue/red rules', slide: '8L45', from: 3, to: 6 }];
    const frames = [], counts = {}, colors = w.map(() => 'black');
    const st = k => (colors[k] === 'blue' ? 'mst-blue' : colors[k] === 'red' ? 'mst-red' : '');
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      const edgeStates = {};
      w.forEach((e, k) => { edgeStates[p.eid(k)] = st(k); });
      Object.assign(edgeStates, extra.edgeStates || {});
      const blue = colors.filter(c => c === 'blue').length;
      frames.push(Object.assign(blankFrame(ids), { line, msg, counts: { ...counts }, vars: [`blue edges = ${blue} of n − 1 = ${ids.length - 1}`, `cost of the blue edges = ${w.reduce((s, e, k) => s + (colors[k] === 'blue' ? e[2] : 0), 0)}`] }, extra, { edgeStates }));
    };
    snap(1, 'Initially, all edges are black. A blue edge will belong to T, a red edge will not.');
    const idx = e => w.findIndex(([a, b]) => (a === e[0] && b === e[1]) || (a === e[1] && b === e[0]));
    g.script.forEach(s => {
      const k = idx(s.edge);
      snap(2, `${colors.filter(c => c === 'blue').length} blue edges, fewer than n − 1 = ${ids.length - 1}: color another edge (${s.slide}).`);
      if (s.rule === 'blue') {
        const r = L.blueRuleApplies(w, colors, s.U, k);
        const nodeStates = Object.fromEntries(s.U.map(v => [v, 'g1']));
        const cutStates = Object.fromEntries(r.cut.filter(x => colors[x] === 'black').map(x => [p.eid(x), 'mst-cut']));
        snap(3, `The cut induced by U = {${s.U.join(',')}} (shaded). Its cut-edges: ${r.cut.map(x => `${edgeName(w, x)} ${w[x][2]}${colors[x] !== 'black' ? ` (${colors[x]})` : ''}`).join(', ')}. None is blue.`, { nodeStates, edgeStates: cutStates });
        colors[k] = 'blue';
        snap(4, `The cheapest black edge in the cut is ${edgeName(w, k)}, cost ${w[k][2]}: color it blue.`, { nodeStates, edgeStates: { [p.eid(k)]: 'mst-blue' }, activeEdge: null });
      } else {
        const r = L.redRuleApplies(w, colors, s.cycle, k);
        const cyc = Object.fromEntries(r.ring.filter(x => colors[x] === 'black').map(x => [p.eid(x), 'mst-cyc']));
        snap(5, `The cycle (${s.cycle.join('-')}): ${r.ring.map(x => `${edgeName(w, x)} ${w[x][2]}${colors[x] !== 'black' ? ` (${colors[x]})` : ''}`).join(', ')}. No red edge on it.`, { edgeStates: cyc });
        const tie = r.black.filter(x => x !== k && w[x][2] === w[k][2]);
        colors[k] = 'red';
        snap(6, `The most expensive black edge in the cycle is ${edgeName(w, k)}, cost ${w[k][2]}: color it red.${tie.length ? ` (A tie: ${tie.map(x => edgeName(w, x)).join(', ')} also costs ${w[k][2]}; the slide picks ${edgeName(w, k)}.)` : ''}`, { edgeStates: Object.assign(cyc, { [p.eid(k)]: 'mst-red' }) });
      }
    });
    const blue = colors.filter(c => c === 'blue').length, cost = w.reduce((s, e, k) => s + (colors[k] === 'blue' ? e[2] : 0), 0), best = L.mstBrute(ids, w).cost;
    snap(2, `${blue} = n − 1 blue edges: stop.${colors.includes('black') ? ` ${colors.map((c, k) => k).filter(k => colors[k] === 'black').map(k => edgeName(w, k)).join(', ')} stays black.` : ''}`);
    snap(null, `Final MST (8L55): the blue edges, cost ${cost}. Trying every spanning tree, the cheapest costs ${best}.`, { result: { ok: cost === best, order: colors } });
    return { frames, code, sections, ids, adj: ids.map(() => []), panels: { arrays: false, queue: false, holder: false, output: false } };
  }
  Algorithms.blueRed = {
    presets: { '8L46': mstPreset('8L46', 'The example of slides 46–55') }, defaultPreset: '8L46', build: buildBlueRed,
    modes: [{ id: 'rules', label: 'Blue/red rules' }], noBadges: true,
  };

  function buildKruskal(presetId, modeId) {
    const p = Algorithms.kruskal.presets[presetId], ids = p.ids, w = p.wedges, run = L.kruskalRun(ids, w);
    const lecture = modeId !== 'recitation';
    const code = lecture ? [
      { n: 1, text: 'Sort the edges by increasing cost;' },
      { n: 2, text: 'Initialize T to be empty;' },
      { n: 3, text: 'For each edge e chosen in increasing order do' },
      { n: 4, text: '   if adding e does not form a cycle then' },
      { n: 5, text: '      add e to T' },
    ] : [
      { n: 1, text: 'A ← E sorted by w(e) in non-decreasing order' },
      { n: 2, text: 'T ← {}' },
      { n: 3, text: 'for each edge e ∈ A in increasing order do' },
      { n: 4, text: '   if adding e does not form a cycle in T then' },
      { n: 5, text: '      T = T ∪ {e}' },
    ];
    const sections = [{ id: 'k', title: lecture ? "Kruskal's Greedy Algorithm" : 'KRUSKAL(G, w)', slide: lecture ? '8L72' : '8R44', from: 1, to: 5 }];
    const frames = [], counts = {};
    const label = k => `{${w[k][0]},${w[k][1]}} ${w[k][2]}`;
    let Q = [], hold = null, T = [], rejected = [], comps = ids.map(v => [v]);
    const snap = (line, msg, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      const edgeStates = {};
      T.forEach(k => { edgeStates[p.eid(k)] = 'mst-blue'; });
      rejected.forEach(k => { edgeStates[p.eid(k)] = 'mst-red'; });
      Object.assign(edgeStates, extra.edgeStates || {});
      frames.push(Object.assign(blankFrame(ids), {
        line, msg, counts: { ...counts }, Q: Q.map(k => `k${k}`), holding: hold == null ? null : `k${hold}`, out: T.map(k => `k${k}`),
        nodeStates: compStates(ids, comps), vars: [`|T| = ${T.length}`, `cost of T = ${T.reduce((s, k) => s + w[k][2], 0)}`],
      }, extra, { edgeStates }));
    };
    snap(null, `${ids.length} vertices, ${w.length} edges with non-negative costs (8L38); the graph of ${p.slide}.${p.added ? ' The vertices have no names on the slide; the letters are added.' : ''}`);
    Q = run.sorted.slice();
    snap(1, `${lecture ? 'Sort the edges by increasing cost' : 'A ← E sorted by w(e) in non-decreasing order'}: ${run.sorted.map(label).join(', ')}.${run.sorted.some((k, i) => i && w[run.sorted[i - 1]][2] === w[k][2]) ? ' Equal costs keep the slide\'s order.' : ''}`);
    snap(2, `${lecture ? 'Initialize T to be empty' : 'T ← {}'}. Each vertex is a component of its own.`);
    run.steps.forEach(s => {
      Q = Q.filter(k => k !== s.k); hold = s.k;
      snap(3, `The next edge in increasing order: e = ${edgeName(w, s.k)}, cost ${w[s.k][2]}.`, { activeEdge: p.eid(s.k) });
      if (s.take) {
        snap(4, `${w[s.k][0]} and ${w[s.k][1]} are in different components: adding e does not form a cycle.`, { activeEdge: p.eid(s.k), nodeStates: Object.assign(compStates(ids, comps), { [w[s.k][0]]: 'cur', [w[s.k][1]]: 'cur' }) });
        T.push(s.k); hold = null; comps = s.comps;
        snap(5, `Add e to T: its two components join (${T.length} edge${T.length > 1 ? 's' : ''} in T). As the proof says, this is the blue rule: e is the cheapest edge leaving either component.`);
      } else {
        const cyc = Object.fromEntries(s.cycleEdges.map(x => [p.eid(x), 'mst-cyc']));
        snap(4, `Adding e forms a cycle: T already connects ${w[s.k][0]} and ${w[s.k][1]} by ${s.cyclePath.join('-')}. Skip e. (The red rule: by the sorting, e is the most expensive on this cycle.)`, { activeEdge: p.eid(s.k), edgeStates: cyc });
        rejected.push(s.k); hold = null;
      }
    });
    snap(3, 'No edge is left: the loop ends.');
    const best = L.mstBrute(ids, w).cost;
    snap(null, `T is a minimum spanning tree: ${T.length} = n − 1 edges, cost ${run.cost}. Trying every spanning tree, the cheapest costs ${best}.`, { result: { ok: run.cost === best, order: T } });
    return { frames, code, sections, ids, adj: ids.map(() => []), panels: { arrays: false }, qName: lecture ? 'The sorted edges (left to right)' : 'A: the sorted edges', holderName: 'e', outName: 'T', tokenLabel: v => label(+String(v).slice(1)) };
  }
  Algorithms.kruskal = {
    presets: {
      '8L73': Object.assign(mstPreset('8L46', 'The example of slides 73–82'), { slide: '8L73' }),
      '8L38': Object.assign(mstPreset('8L38', 'The MST example of slides 38–39'), { slide: '8L38' }),
      '8R44': Object.assign(mstPreset('8R44', 'The recitation graph (slides 44–53, letters added)'), { slide: '8R44', added: true }),
    },
    defaultPreset: '8L73', build: buildKruskal, noBadges: true,
    modes: [{ id: 'lecture', label: 'Code of 8L72' }, { id: 'recitation', label: 'Code of 8R44' }],
  };
})();
