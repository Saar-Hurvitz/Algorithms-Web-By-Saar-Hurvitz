/* ==========================================================================
   GraphLogic: pure graph computations (no DOM) behind every exercise.
   Answers are always computed from a graph's edges, never typed in by hand.
   Graph format: ids = ['A','B',…], edges = [['A','B'], …]
   ========================================================================== */
window.GraphLogic = (function () {
  /* Edges that point left in a proposed order (empty list = valid topo-sort, slides 57-58) */
  function leftEdges(order, edges) {
    const pos = Object.fromEntries(order.map((v, i) => [v, i]));
    return edges.filter(([u, v]) => pos[u] >= pos[v]);
  }

  /* Number of valid topological orders (0 when the graph has a cycle) */
  function countTopoOrders(ids, edges) {
    const D = Object.fromEntries(ids.map(v => [v, 0]));
    edges.forEach(([, v]) => { D[v] += 1; });
    const used = new Set();
    let count = 0;
    (function rec() {
      if (used.size === ids.length) { count += 1; return; }
      for (const v of ids) {
        if (used.has(v) || D[v] !== 0) continue;
        used.add(v);
        edges.forEach(([a, b]) => { if (a === v) D[b] -= 1; });
        rec();
        edges.forEach(([a, b]) => { if (a === v) D[b] += 1; });
        used.delete(v);
      }
    })();
    return count;
  }

  /* Vertices of `remaining` with no incoming edge from `remaining` */
  function sources(remaining, edges) {
    const set = new Set(remaining);
    const blocked = new Set(edges.filter(([u, v]) => set.has(u) && set.has(v)).map(([, v]) => v));
    return remaining.filter(v => !blocked.has(v));
  }

  /* A directed cycle inside `remaining`, as a vertex list [v1, …, vk, v1]; null if none */
  function findCycle(remaining, edges) {
    const set = new Set(remaining);
    const out = v => edges.filter(([a, b]) => a === v && set.has(b)).map(e => e[1]);
    const state = {};
    const stack = [];
    let found = null;
    function dfs(v) {
      state[v] = 1; stack.push(v);
      for (const w of out(v)) {
        if (found) return;
        if (state[w] === 1) { found = stack.slice(stack.indexOf(w)).concat(w); return; }
        if (!state[w]) dfs(w);
      }
      stack.pop(); state[v] = 2;
    }
    for (const v of remaining) { if (!state[v] && !found) dfs(v); }
    return found;
  }

  /* reach[u][v] = is there a path from u to v (every vertex reaches itself) */
  function reachability(ids, edges, directed) {
    const reach = {};
    ids.forEach(u => {
      reach[u] = { [u]: true };
      const stack = [u];
      while (stack.length) {
        const x = stack.pop();
        edges.forEach(([a, b]) => {
          const nexts = [];
          if (a === x) nexts.push(b);
          if (!directed && b === x) nexts.push(a);
          nexts.forEach(y => { if (!reach[u][y]) { reach[u][y] = true; stack.push(y); } });
        });
      }
    });
    return reach;
  }

  /* Connected components (undirected) or strongly connected components (directed) */
  function components(ids, edges, directed) {
    const reach = reachability(ids, edges, directed);
    const seen = new Set();
    const out = [];
    ids.forEach(u => {
      if (seen.has(u)) return;
      const comp = ids.filter(v => reach[u][v] && reach[v][u]);
      comp.forEach(v => seen.add(v));
      out.push(comp);
    });
    return out;
  }

  /* 2-coloring. Returns { ok:true, color } or { ok:false, oddCycle:[v1,…,v1] } */
  function bipartition(ids, edges) {
    const adj = Object.fromEntries(ids.map(v => [v, []]));
    edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    const color = {}, parent = {};
    for (const s of ids) {
      if (s in color) continue;
      color[s] = 0; parent[s] = null;
      const queue = [s];
      while (queue.length) {
        const x = queue.shift();
        for (const y of adj[x]) {
          if (!(y in color)) { color[y] = 1 - color[x]; parent[y] = x; queue.push(y); }
          else if (color[y] === color[x]) {
            const up = v => { const p = []; for (let c = v; c != null; c = parent[c]) p.push(c); return p; };
            const px = up(x), py = up(y);
            const meet = px.find(v => py.includes(v));
            const a = px.slice(0, px.indexOf(meet) + 1);
            const b = py.slice(0, py.indexOf(meet)).reverse();
            return { ok: false, oddCycle: a.concat(b, x) };
          }
        }
      }
    }
    return { ok: true, color };
  }

  /* ---------- Week 2: Euler, De Bruijn, Hamilton ---------- */

  /* deg(v) in an undirected graph. A self-loop counts twice (slide 2L19). */
  function degrees(ids, edges) {
    const d = Object.fromEntries(ids.map(v => [v, 0]));
    edges.forEach(([a, b]) => { d[a] += 1; d[b] += 1; });
    return d;
  }

  function inOutDegrees(ids, edges) {
    const inD = Object.fromEntries(ids.map(v => [v, 0]));
    const outD = Object.fromEntries(ids.map(v => [v, 0]));
    edges.forEach(([a, b]) => { outD[a] += 1; inD[b] += 1; });
    return { inD, outD };
  }

  function oddVertices(ids, edges) {
    const d = degrees(ids, edges);
    return ids.filter(v => d[v] % 2 === 1);
  }

  /* Connected, ignoring direction and isolated vertices (remarks on 2L15, 2L16, 2L26) */
  function connectedExceptIsolated(ids, edges) {
    const touched = ids.filter(v => edges.some(([a, b]) => a === v || b === v));
    if (touched.length < 2) return true;
    const reach = reachability(ids, edges, false);
    return touched.every(v => reach[touched[0]][v]);
  }

  /* What 2L15, 2L16 and 2L26 say about a graph.
     kind: 'cycle' | 'path' | 'none'. reason: 'disconnected' | 'odd' | 'balance' | null.
     Undirected: odd = odd-degree vertices. Directed: bad = vertices with dout ≠ din;
     for a path, a has dout = din + 1 and b has dout + 1 = din. */
  function eulerStatus(ids, edges, directed) {
    const connected = connectedExceptIsolated(ids, edges);
    if (directed) {
      const { inD, outD } = inOutDegrees(ids, edges);
      const bad = ids.filter(v => inD[v] !== outD[v]);
      const a = bad.filter(v => outD[v] === inD[v] + 1);
      const b = bad.filter(v => outD[v] + 1 === inD[v]);
      if (!connected) return { kind: 'none', reason: 'disconnected', connected, bad, inD, outD };
      if (!bad.length) return { kind: 'cycle', reason: null, connected, bad, inD, outD };
      if (bad.length === 2 && a.length === 1 && b.length === 1) return { kind: 'path', reason: null, connected, bad, a: a[0], b: b[0], inD, outD };
      return { kind: 'none', reason: 'balance', connected, bad, inD, outD };
    }
    const odd = oddVertices(ids, edges);
    if (!connected) return { kind: 'none', reason: 'disconnected', connected, odd };
    if (!odd.length) return { kind: 'cycle', reason: null, connected, odd };
    if (odd.length === 2) return { kind: 'path', reason: null, connected, odd };
    return { kind: 'none', reason: 'odd', connected, odd };
  }

  /* An Euler tour of the edges, by merging cycles.
     Returns { vertices: [v0, …, vk], edges: [edge indices, in order] } or null. */
  function eulerTour(ids, edges, directed) {
    const st = eulerStatus(ids, edges, directed);
    if (st.kind === 'none' || !edges.length) return null;
    const list = edges.slice();
    let start = ids.find(v => edges.some(([a, b]) => a === v || b === v));
    let extra = -1;
    if (st.kind === 'path') {
      const [from, to] = directed ? [st.b, st.a] : st.odd;   // the added edge (a,b) of 2L16
      list.push([from, to]);
      extra = list.length - 1;
      start = to;
    }
    const inc = Object.fromEntries(ids.map(v => [v, []]));
    list.forEach(([a, b], i) => { inc[a].push(i); if (!directed && a !== b) inc[b].push(i); });
    const used = list.map(() => false);
    const seqV = [], seqE = [];
    (function visit(v, viaEdge) {
      for (const i of inc[v]) {
        if (used[i]) continue;
        used[i] = true;
        const [a, b] = list[i];
        visit(a === v ? b : a, i);
      }
      seqV.push(v);
      if (viaEdge != null) seqE.push(viaEdge);
    })(start, null);
    seqV.reverse(); seqE.reverse();
    if (extra < 0) return { vertices: seqV, edges: seqE };
    const j = seqE.indexOf(extra);    // delete the added edge: the walk starts just after it
    return {
      vertices: seqV.slice(j + 1).concat(seqV.slice(1, j + 1)),
      edges: seqE.slice(j + 1).concat(seqE.slice(0, j)),
    };
  }

  /* Exhaustive search, the only method 2L37 offers. Returns [v1, …, vn, v1] or null. */
  function hamiltonianCycle(ids, edges, directed) {
    if (ids.length < 3 && !directed) return null;
    const has = (a, b) => a !== b && edges.some(([x, y]) => (x === a && y === b) || (!directed && x === b && y === a));
    const path = [ids[0]], seen = new Set(path);
    const extend = () => {
      const last = path[path.length - 1];
      if (path.length === ids.length) return has(last, path[0]);
      for (const w of ids) {
        if (seen.has(w) || !has(last, w)) continue;
        path.push(w); seen.add(w);
        if (extend()) return true;
        path.pop(); seen.delete(w);
      }
      return false;
    };
    return extend() ? path.concat(path[0]) : null;
  }

  /* G(σ,n) as defined on 2L28: vertices are the words of length n-1, edges the words of length n */
  function deBruijnGraph(sigma, n) {
    const words = len => {
      let out = [''];
      for (let i = 0; i < len; i++) out = out.flatMap(w => Array.from({ length: sigma }, (_, c) => w + c));
      return out;
    };
    const ids = words(n - 1);
    const edges = words(n).map(word => ({ word, from: word.slice(0, n - 1), to: word.slice(1) }));
    return { ids, edges };
  }

  /* All words of length n read around the circular sequence (indices modulo L, 2L27) */
  function cyclicWindows(seq, n) {
    const twice = seq + seq;
    return Array.from({ length: seq.length }, (_, i) => twice.slice(i, i + n));
  }

  /* Does every word of length n over {0,…,σ-1} occur exactly once? */
  function isDeBruijn(seq, sigma, n) {
    if (seq.length !== Math.pow(sigma, n)) return false;
    if ([...seq].some(c => !(+c >= 0 && +c < sigma && /\d/.test(c)))) return false;
    return new Set(cyclicWindows(seq, n)).size === seq.length;
  }

  /* ---------- Week 3: trees, roots, DFS ---------- */

  const neighbors = (ids, edges) => {
    const adj = Object.fromEntries(ids.map(v => [v, []]));
    edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    return adj;
  };

  /* A simple path from a to b in an undirected graph, as vertices; null if none */
  function pathBetween(ids, edges, a, b) {
    const adj = neighbors(ids, edges);
    const parent = { [a]: null };
    const queue = [a];
    while (queue.length) {
      const x = queue.shift();
      if (x === b) break;
      adj[x].forEach(y => { if (!(y in parent)) { parent[y] = x; queue.push(y); } });
    }
    if (!(b in parent)) return null;
    const out = [];
    for (let c = b; c != null; c = parent[c]) out.unshift(c);
    return out;
  }

  /* An undirected cycle as [v1, …, vk, v1]; null if the graph has none */
  function undirectedCycle(ids, edges) {
    const adj = neighbors(ids, edges);
    const seen = new Set();
    let found = null;
    const stack = [];
    (function outer() {
      for (const s of ids) {
        if (seen.has(s) || found) continue;
        (function visit(v, from) {
          seen.add(v); stack.push(v);
          for (const w of adj[v]) {
            if (found || w === from) continue;
            if (seen.has(w)) {
              const at = stack.indexOf(w);
              if (at >= 0) { found = stack.slice(at).concat(w); return; }
              continue;
            }
            visit(w, v);
            if (found) return;
          }
          stack.pop();
        })(s, null);
      }
    })();
    return found;
  }

  /* What makes G a tree or not (3L13). */
  function treeStatus(ids, edges) {
    const comps = components(ids, edges, false);
    const connected = comps.length === 1;
    const cycle = undirectedCycle(ids, edges);
    return { tree: connected && !cycle, connected, acyclic: !cycle, cycle, components: comps };
  }

  /* Vertices from which every vertex is reachable, along the arrows (3L24) */
  function rootsOf(ids, edges) {
    const reach = reachability(ids, edges, true);
    return ids.filter(r => ids.every(v => reach[r][v]));
  }

  /* Every spanning tree: the sets of n-1 edge indices that form a tree (3R27) */
  function spanningTrees(ids, edges) {
    const n = ids.length, out = [];
    (function pick(i, chosen) {
      if (chosen.length === n - 1) {
        if (treeStatus(ids, chosen.map(k => edges[k])).tree) out.push(chosen);
        return;
      }
      if (edges.length - i < n - 1 - chosen.length) return;
      pick(i + 1, [...chosen, i]);
      pick(i + 1, chosen);
    })(0, []);
    return out;
  }

  /* One DFS run. `lists` gives each vertex's neighbors in order (3L30).
     Returns the visit order, the finish order and the tree edges in discovery order. */
  function dfsRun(lists, start) {
    const marked = new Set(), order = [], finish = [], tree = [];
    (function dfs(i) {
      marked.add(i); order.push(i);
      for (const j of lists[i]) {
        if (!marked.has(j)) { tree.push([i, j]); dfs(j); }
      }
      finish.push(i);
    })(start);
    return { order, finish, tree };
  }

  /* Every tree DFS can produce from `start`, one per choice of neighbor order
     (`for each j adjacent to i` fixes no order). Returns [[parent, child], …] lists. */
  function allDfsTrees(ids, edges, start) {
    const adj = neighbors(ids, edges), seen = new Set(), out = [];
    (function go(stack, marked, tree) {
      if (!stack.length) {
        const key = tree.map(e => e.join('-')).sort().join(' ');
        if (!seen.has(key)) { seen.add(key); out.push(tree); }
        return;
      }
      const top = stack[stack.length - 1];
      const open = adj[top].filter(x => !marked.has(x));
      if (!open.length) { go(stack.slice(0, -1), marked, tree); return; }
      open.forEach(x => go([...stack, x], new Set([...marked, x]), [...tree, [top, x]]));
    })([start], new Set([start]), []);
    return out;
  }

  /* Rooted-tree helper: is one of x, y an ancestor of the other in the tree? */
  function related(treeEdges, root) {
    const parent = { [root]: null };
    let grew = true;
    while (grew) {
      grew = false;
      treeEdges.forEach(([a, b]) => {
        if (a in parent && !(b in parent)) { parent[b] = a; grew = true; }
        else if (b in parent && !(a in parent)) { parent[a] = b; grew = true; }
      });
    }
    const up = v => { const p = []; for (let c = v; c != null; c = parent[c]) p.push(c); return p; };
    return (x, y) => up(x).includes(y) || up(y).includes(x);
  }

  /* Can one graph produce tree T1 from r1 and tree T2 from r2?
     A DFS tree leaves no edge between two different branches, so every edge of each
     tree must join an ancestor and a descendant in the other. The smallest graph
     that could work is T1 together with T2. Returns { ok, cross, extra }. */
  function dfsTreesCompatible(T1, r1, T2, r2) {
    const rel1 = related(T1, r1), rel2 = related(T2, r2);
    const same = ([a, b], [x, y]) => (a === x && b === y) || (a === y && b === x);
    const cross = [...T2.filter(([a, b]) => !rel1(a, b)).map(e => ({ edge: e, tree: 1 })),
      ...T1.filter(([a, b]) => !rel2(a, b)).map(e => ({ edge: e, tree: 2 }))];
    return { ok: !cross.length, cross, extra: T2.filter(e => !T1.some(f => same(e, f))) };
  }

  /* A Hamiltonian path, by exhaustive search; null if none. */
  function hamiltonianPath(ids, edges) {
    const adj = neighbors(ids, edges);
    for (const s of ids) {
      const path = [s], seen = new Set(path);
      const extend = () => {
        if (path.length === ids.length) return true;
        for (const w of adj[path[path.length - 1]]) {
          if (seen.has(w)) continue;
          path.push(w); seen.add(w);
          if (extend()) return true;
          path.pop(); seen.delete(w);
        }
        return false;
      };
      if (extend()) return path;
    }
    return null;
  }

  /* ---------------------------------------------------------------- Week 4 */

  /* One BFS run (4L10). `lists` gives each vertex's neighbors in order.
     Returns the dequeue order, the queue after each vertex is handled, each
     vertex's label (distance in edges, 4L31) and parent p(v) (4L38), and the
     tree edges [p(v), v] in discovery order. Unreached vertices get no label. */
  function bfsRun(lists, start) {
    const label = { [start]: 0 }, parent = { [start]: null }, order = [], queues = [], tree = [];
    const Q = [start];
    while (Q.length) {
      const i = Q.shift();
      order.push(i);
      for (const j of lists[i]) {
        if (j in label) continue;
        label[j] = label[i] + 1; parent[j] = i; tree.push([i, j]); Q.push(j);
      }
      queues.push(Q.slice());
    }
    return { order, queues, label, parent, tree };
  }

  /* The 'centralized' version (4L26): the set found in step 3 for i = 0, 1, …
     The last set is empty, which is where the algorithm stops. */
  function bfsLayers(ids, edges, s, directed = false) {
    const adj = Object.fromEntries(ids.map(v => [v, []]));
    edges.forEach(([a, b]) => { adj[a].push(b); if (!directed) adj[b].push(a); });
    const label = { [s]: 0 }, found = [];
    for (let i = 0; ; i++) {
      const layer = ids.filter(v => !(v in label) && ids.some(u => label[u] === i && adj[u].includes(v)));
      found.push(layer);
      if (!layer.length) break;
      layer.forEach(v => { label[v] = i + 1; });
    }
    return { label, found };
  }

  /* d(s,v) and a predecessor for every vertex of a weighted directed graph,
     edges [[u, v, w]]. Used only to check answers: it repeats relax(u,v) (4L44)
     over all edges until nothing changes, so it also accepts the -2 of 4L41. */
  function shortestPaths(ids, wedges, s) {
    const d = Object.fromEntries(ids.map(v => [v, Infinity])), pi = Object.fromEntries(ids.map(v => [v, null]));
    d[s] = 0;
    for (let round = 0; round < ids.length; round++) {
      let changed = false;
      for (const [u, v, w] of wedges) if (d[u] + w < d[v]) { d[v] = d[u] + w; pi[v] = u; changed = true; }
      if (!changed) return { d, pi };
    }
    return null;   // a negative cycle: no solution (4L42)
  }

  /* The vertices path(v) prints (4L46), following v.π back to s */
  function pathByPi(pi, s, v) {
    const out = [];
    for (let x = v; x != null; x = x === s ? null : pi[x]) out.unshift(x);
    return out[0] === s ? out : null;
  }

  /* DFS(G) on a directed graph (4R4): the outer loop goes over `order`, and every
     unmarked vertex starts a new tree. Returns the trees as { root, vertices, edges }. */
  function dfsForest(order, lists) {
    const marked = new Set(), trees = [];
    for (const r of order) {
      if (marked.has(r)) continue;
      const t = { root: r, vertices: [], edges: [] };
      (function visit(v) {
        marked.add(v); t.vertices.push(v);
        for (const u of lists[v]) if (!marked.has(u)) { t.edges.push([v, u]); visit(u); }
      })(r);
      trees.push(t);
    }
    return trees;
  }

  /* Exercise 1 of Recitation 4 (4R34): DFS from v; if that is not one tree, DFS
     from r, the root of the last tree. Returns what each step found. */
  function findRootAlgorithm(order, lists, v) {
    const ids = order.slice();
    const first = dfsForest([v, ...ids.filter(x => x !== v)], lists);
    if (first.length === 1) return { first, r: null, second: null, answer: v };
    const r = first[first.length - 1].root;
    const second = dfsForest([r], lists)[0];
    return { first, r, second, answer: second.vertices.length === ids.length ? r : null };
  }

  /* Exercise 2 of Recitation 4 (4R75): two copies v0, v1 of every vertex and,
     for every edge (u,v), the edges (u0,v1) and (u1,v0). */
  function evenGraph(ids, edges) {
    const vIds = ids.flatMap(v => [v + '0', v + '1']);
    const vEdges = edges.flatMap(([u, v]) => [[u + '0', v + '1'], [u + '1', v + '0']]);
    return { ids: vIds, edges: vEdges };
  }

  /* For every v, the label of v0 after BFS(G', s0): the length of a shortest
     path from s to v with an even number of edges, or null if there is none. */
  function evenDistances(ids, edges, s) {
    const g = evenGraph(ids, edges), adj = Object.fromEntries(g.ids.map(v => [v, []]));
    g.edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    const run = bfsRun(adj, s + '0');
    const dist = {}, walk = {};
    ids.forEach(v => {
      const x = v + '0';
      dist[v] = x in run.label ? run.label[x] : null;
      if (dist[v] != null) {
        const p = [];
        for (let y = x; y != null; y = run.parent[y]) p.unshift(y.slice(0, -1));
        walk[v] = p;
      }
    });
    return { dist, walk, graph: g };
  }

  /* ---------------- Week 5 ---------------- */

  /* A topological order by the queue algorithm (sources in `ids` order), or null on a cycle */
  function topoOrder(ids, edges) {
    const indeg = Object.fromEntries(ids.map(v => [v, 0]));
    edges.forEach(([, b]) => { indeg[b]++; });
    const q = ids.filter(v => indeg[v] === 0), out = [];
    while (q.length) {
      const u = q.shift(); out.push(u);
      edges.filter(([a]) => a === u).forEach(([, b]) => { if (--indeg[b] === 0) q.push(b); });
    }
    return out.length === ids.length ? out : null;
  }

  const initSP = (ids, s) => {
    const d = Object.fromEntries(ids.map(v => [v, Infinity])), pi = Object.fromEntries(ids.map(v => [v, null]));
    d[s] = 0;
    return { d, pi };
  };
  /* relax(u,v) of 5L8 / 5R6. Returns true if v.d went down. */
  const relaxEdge = (d, pi, [u, v, w]) => {
    if (d[v] > d[u] + w) { d[v] = d[u] + w; pi[v] = u; return true; }
    return false;
  };

  /* Shortest paths in a DAG (5L10): every vertex in topological order relaxes its
     outgoing edges. `steps[i]` = the vertex and d after it was processed. */
  function dagShortestPaths(ids, wedges, s) {
    const order = topoOrder(ids, wedges.map(([a, b]) => [a, b]));
    if (!order) return null;
    const { d, pi } = initSP(ids, s), steps = [];
    let relaxes = 0;
    for (const u of order) {
      wedges.filter(([a]) => a === u).forEach(e => { relaxes++; relaxEdge(d, pi, e); });
      steps.push({ u, d: { ...d } });
    }
    return { order, d, pi, steps, relaxes };
  }

  /* Dijkstra (5L22): Q = V, repeatedly take a vertex with minimal d (ties: `ids` order)
     and relax its outgoing edges. */
  function dijkstraRun(ids, wedges, s) {
    const { d, pi } = initSP(ids, s), Q = ids.slice(), order = [], steps = [];
    let relaxes = 0;
    while (Q.length) {
      const u = Q.reduce((m, v) => (d[v] < d[m] ? v : m), Q[0]);
      Q.splice(Q.indexOf(u), 1); order.push(u);
      wedges.filter(([a]) => a === u).forEach(e => { relaxes++; relaxEdge(d, pi, e); });
      steps.push({ u, d: { ...d } });
    }
    return { order, d, pi, steps, relaxes };
  }

  /* Bellman-Ford (5L46-5L47): sweeps over the edges in the given order, at most n-1
     of them. With stopEarly, stop after a sweep that changes nothing (5L47).
     `sweeps[i]` = { changed: [vertices whose d went down], d } */
  function bellmanFordRun(ids, wedges, s, stopEarly = true) {
    const { d, pi } = initSP(ids, s), sweeps = [];
    for (let k = 0; k < ids.length - 1; k++) {
      const changed = [];
      wedges.forEach(e => { if (relaxEdge(d, pi, e)) changed.push(e[1]); });
      sweeps.push({ changed, d: { ...d } });
      if (stopEarly && !changed.length) break;
    }
    const updating = sweeps.filter(x => x.changed.length).length;
    return { d, pi, sweeps, updating, relaxes: sweeps.length * wedges.length };
  }

  /* The fewest updating sweeps over every order of the edges (small graphs only) */
  function bellmanFordBestOrder(ids, wedges, s) {
    let best = null;
    (function perm(rest, chosen) {
      if (!rest.length) {
        const r = bellmanFordRun(ids, chosen, s);
        if (!best || r.updating < best.updating) best = { updating: r.updating, order: chosen.slice() };
        return;
      }
      rest.forEach((e, i) => perm(rest.filter((_, j) => j !== i), [...chosen, e]));
    })(wedges, []);
    return best;
  }

  /* The "fix" of 5L44: with Δ < 0 the minimal weight, w'(e) = w(e) − Δ */
  function shiftWeights(weights) {
    const delta = Math.min(...weights);
    return { delta, weights: delta < 0 ? weights.map(w => w - delta) : weights.slice() };
  }

  /* All shortest s→t paths, as vertex lists (small graphs; no negative cycles) */
  function allShortestPaths(ids, wedges, s, t) {
    const sp = shortestPaths(ids, wedges, s);
    if (!sp || sp.d[t] === Infinity) return [];
    const out = [];
    (function back(v, tail) {
      if (v === s) { out.push([s, ...tail]); return; }
      wedges.filter(([a, b, w]) => b === v && sp.d[a] + w === sp.d[v] && !tail.includes(a) && a !== v).forEach(([a]) => back(a, [v, ...tail]));
    })(t, []);
    return out;
  }

  /* Exercise 3 of Recitation 5 (5R16): copies v0, v1 of every vertex; every edge (u,v)
     gives (u0,v0), (u1,v1) and (v0,u1), all with weight w(u,v). */
  function almostValidGraph(ids, wedges) {
    return {
      ids: [...ids.map(v => v + '0'), ...ids.map(v => v + '1')],
      wedges: wedges.flatMap(([u, v, w]) => [[u + '0', v + '0', w], [u + '1', v + '1', w], [v + '0', u + '1', w]]),
    };
  }
  /* 5R16 step 3: min(d(s0,v0), d(s0,v1)) for every v */
  function almostValidDistances(ids, wedges, s) {
    const g = almostValidGraph(ids, wedges), r = dijkstraRun(g.ids, g.wedges, s + '0');
    return Object.fromEntries(ids.map(v => [v, Math.min(r.d[v + '0'], r.d[v + '1'])]));
  }

  /* Exercise 4 of Recitation 5 (5R20): one negative edge (a,b). Dijkstra on G without
     (a,b) from s and from b, then min(d'(s,v), d'(s,a) + w(a,b) + d'(b,v)). */
  function oneNegativeEdge(ids, wedges, s) {
    const neg = wedges.find(e => e[2] < 0), [a, b, w] = neg;
    const rest = wedges.filter(e => e !== neg);
    const fromS = dijkstraRun(ids, rest, s).d, fromB = dijkstraRun(ids, rest, b).d;
    return Object.fromEntries(ids.map(v => [v, Math.min(fromS[v], fromS[a] + w + fromB[v])]));
  }

  /* ---------------------------------------------------------------- Week 6 */

  /* Bellman-Ford with the negative-cycle check of 6L13: exactly n-1 sweeps, then one
     more pass over the edges that only tests v.d > u.d + w(u,v). `flagged` = the edges
     that would print "A negative cycle exists" (an empty list = no message). */
  function bellmanFordDetect(ids, wedges, s) {
    const run = bellmanFordRun(ids, wedges, s, false);
    const flagged = wedges.filter(([u, v, w]) => run.d[v] > run.d[u] + w).map(([u, v]) => [u, v]);
    return Object.assign(run, { flagged });
  }

  /* An edge order whose first sweep already finds every distance: the edges of a
     shortest-path tree in BFS order from s, then the other edges. So the fewest
     sweeps with updates is 1 whenever some vertex other than s is reachable (the
     first sweep must update something, so no order does better). For graphs with
     too many edges to try every order (6R8 has 11). */
  function bellmanFordTreeOrder(ids, wedges, s) {
    const sp = shortestPaths(ids, wedges, s);
    if (!sp) return null;
    const order = [], seen = new Set([s]), Q = [s];
    while (Q.length) {
      const u = Q.shift();
      wedges.filter(([a, b]) => a === u && sp.pi[b] === u && !seen.has(b)).forEach(e => { order.push(e); seen.add(e[1]); Q.push(e[1]); });
    }
    const rest = wedges.filter(e => !order.includes(e));
    const all = [...order, ...rest];
    return { order: all, updating: bellmanFordRun(ids, all, s).updating };
  }

  /* Floyd-Warshall (6L22, 6L23). δ⁰(i,j) = w(i,j) if (i,j) ∈ E, ∞ if not, and 0 if
     i = j (the 0 case wins, 6L22). steps[k] is the matrix δᵏ, rows and columns in
     `ids` order (the vertices 1..n of 6L22). Step 3: δᵏ(i,j) = min{δᵏ⁻¹(i,j),
     δᵏ⁻¹(i,k) + δᵏ⁻¹(k,j)}. */
  function floydWarshall(ids, wedges) {
    const n = ids.length, at = Object.fromEntries(ids.map((v, i) => [v, i]));
    const D0 = ids.map((_, i) => ids.map((__, j) => (i === j ? 0 : Infinity)));
    wedges.forEach(([a, b, w]) => { if (a !== b) D0[at[a]][at[b]] = w; });
    const steps = [D0];
    for (let k = 0; k < n; k++) {
      const P = steps[k];
      steps.push(P.map((row, i) => row.map((x, j) => Math.min(x, P[i][k] + P[k][j]))));
    }
    const last = steps[n];
    return { steps, d: last, negative: ids.some((_, i) => last[i][i] < 0) };
  }

  /* Gas stations (6L41): two copies; (u0,v0) and (u1,v1) for every edge, and (u0,u1)
     of weight 0 for every u ∈ U. */
  function gasStationsGraph(ids, wedges, U) {
    return {
      ids: [...ids.map(v => v + '0'), ...ids.map(v => v + '1')],
      wedges: [...wedges.map(([u, v, w]) => [u + '0', v + '0', w]), ...wedges.map(([u, v, w]) => [u + '1', v + '1', w]), ...U.map(u => [u + '0', u + '1', 0])],
    };
  }
  /* 6L41 step 3: d_U(s,v) = d(s0, v1) */
  function gasStationsDistances(ids, wedges, U, s) {
    const g = gasStationsGraph(ids, wedges, U), r = dijkstraRun(g.ids, g.wedges, s + '0');
    return Object.fromEntries(ids.map(v => [v, r.d[v + '1']]));
  }

  /* Dijkstra Pizza (6L52): a new vertex `s` with 0-weight edges to every w ∈ W, and
     every edge of G reversed. The new vertex goes first. */
  function pizzaGraph(ids, wedges, W, s = 's') {
    return { ids: [s, ...ids], wedges: [...W.map(w => [s, w, 0]), ...wedges.map(([u, v, w]) => [v, u, w])] };
  }
  /* 6L52 step 3: the distance from v to the closest branch is d(s,v) in G′ */
  function pizzaDistances(ids, wedges, W, s = 's') {
    const g = pizzaGraph(ids, wedges, W, s), r = dijkstraRun(g.ids, g.wedges, s);
    return Object.fromEntries(ids.map(v => [v, r.d[v]]));
  }

  /* The tax of Exercise 3 (6R35): the last edge of a path with an odd number of
     edges costs double. `ws` = the weights of the path's edges, in order. */
  const taxedCost = ws => ws.reduce((a, b) => a + b, 0) + (ws.length % 2 ? ws[ws.length - 1] : 0);
  /* 6R38: three copies. (v0,u1) and (v1,u0) of weight w(v,u), and (v0,u2) of weight
     2·w(v,u), for every edge (v,u). */
  function taxGraph(ids, wedges) {
    return {
      ids: [...ids.map(v => v + '1'), ...ids.map(v => v + '0'), ...ids.map(v => v + '2')],
      wedges: wedges.flatMap(([v, u, w]) => [[v + '0', u + '1', w], [v + '1', u + '0', w], [v + '0', u + '2', 2 * w]]),
    };
  }
  /* 6R40 step 3: min{d(s0,v0), d(s0,v2)} */
  function taxDistances(ids, wedges, s) {
    const g = taxGraph(ids, wedges), r = dijkstraRun(g.ids, g.wedges, s + '0');
    return Object.fromEntries(ids.map(v => [v, Math.min(r.d[v + '0'], r.d[v + '2'])]));
  }
  /* The WRONG solution of 6R37: a shortest path in G (Dijkstra), then, if it has an
     odd number of edges (found by backtracking with π), add its last edge again. */
  function taxNaive(ids, wedges, s) {
    const r = dijkstraRun(ids, wedges, s);
    return Object.fromEntries(ids.map(v => {
      const p = pathByPi(r.pi, s, v);
      if (!p) return [v, Infinity];
      const ws = p.slice(1).map((x, i) => wedges.find(([a, b]) => a === p[i] && b === x)[2]);
      return [v, taxedCost(ws)];
    }));
  }
  /* The cheapest taxed cost over every simple path (small graphs only; used only to check
     answers). A walk that repeats a vertex can be cheaper, even with non-negative weights:
     an odd cycle flips the parity of the edge count. taxDistances covers walks, so the two
     agree only on graphs where no such walk wins, as on 6R36. */
  function taxBrute(ids, wedges, s) {
    const best = Object.fromEntries(ids.map(v => [v, v === s ? 0 : Infinity]));
    (function walk(v, seen, ws) {
      if (ws.length) best[v] = Math.min(best[v], taxedCost(ws));
      wedges.filter(([a, b]) => a === v && !seen.has(b)).forEach(([, b, w]) => walk(b, new Set([...seen, b]), [...ws, w]));
    })(s, new Set([s]), []);
    return best;
  }

  /* ---------------- Past exams ---------------- */

  /* Every neighbor-list order of an undirected graph: one { v: [neighbors] } per choice */
  function allListOrders(ids, edges) {
    const adj = neighbors(ids, edges);
    const perms = a => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));
    let out = [{}];
    ids.forEach(v => { out = out.flatMap(lists => perms(adj[v]).map(p => Object.assign({}, lists, { [v]: p }))); });
    return out;
  }
  const treeKey = tree => tree.map(e => e.slice().sort().join('-')).sort().join(' ');
  const leavesOf = (ids, tree) => ids.filter(v => !tree.some(([a]) => a === v));

  /* Every tree BFS can build from `start`, one per choice of neighbor order. [[parent, child], …] lists. */
  function allBfsTrees(ids, edges, start) {
    const seen = new Set(), out = [];
    allListOrders(ids, edges).forEach(lists => {
      const t = bfsRun(lists, start).tree, k = treeKey(t);
      if (!seen.has(k)) { seen.add(k); out.push(t); }
    });
    return out;
  }
  const sameTree = (t1, t2) => treeKey(t1) === treeKey(t2);

  /* A vertex that is a leaf of some DFS(start) tree but not of some BFS(start) tree.
     sameLists: both runs read the same neighbor lists (the recitation's "same data structure", 6R47).
     Returns { u, dfs, bfs, lists? } or null. */
  function leafGap(ids, edges, start, sameLists) {
    if (sameLists) {
      for (const lists of allListOrders(ids, edges)) {
        const dfs = dfsRun(lists, start).tree, bfs = bfsRun(lists, start).tree, bl = leavesOf(ids, bfs);
        const u = leavesOf(ids, dfs).find(v => !bl.includes(v));
        if (u) return { u, dfs, bfs, lists };
      }
      return null;
    }
    const bfsTrees = allBfsTrees(ids, edges, start);
    for (const dfs of allDfsTrees(ids, edges, start)) {
      for (const bfs of bfsTrees) {
        const bl = leavesOf(ids, bfs), u = leavesOf(ids, dfs).find(v => !bl.includes(v));
        if (u) return { u, dfs, bfs };
      }
    }
    return null;
  }

  /* The word of a tree on the vertices 1..n (Prüfer): remove the smallest leaf and
     write down its neighbor, n − 2 times. Not taught in the course: used by an exam solution. */
  function pruferCode(ids, edges) {
    const adj = neighbors(ids, edges), left = new Set(ids), out = [];
    for (let k = 0; k < ids.length - 2; k++) {
      const leaf = [...left].filter(v => adj[v].filter(w => left.has(w)).length === 1).sort((a, b) => +a - +b)[0];
      out.push(adj[leaf].find(w => left.has(w)));
      left.delete(leaf);
    }
    return out.join('');
  }

  /* The tree of a word over {1..n} of length n − 2 (Prüfer decoding, the inverse of pruferCode):
     at each letter, the smallest vertex that is not yet used and does not appear in the rest of
     the word is joined to that letter; the last two unused vertices are joined at the end.
     Returns { steps: [{ leaf, to, rest }], edges }. Not taught in the course: used by an exam question. */
  function pruferDecode(ids, word) {
    const letters = [...word], used = new Set(), steps = [];
    letters.forEach((x, k) => {
      const rest = letters.slice(k);
      const leaf = ids.filter(v => !used.has(v) && !rest.includes(v)).sort((a, b) => +a - +b)[0];
      steps.push({ leaf, to: x, rest: rest.join('') });
      used.add(leaf);
    });
    const last = ids.filter(v => !used.has(v));
    steps.push({ leaf: last[0], to: last[1], rest: '' });
    return { steps, edges: steps.map(s => [s.leaf, s.to]) };
  }

  /* Every topological order of a small directed graph, as strings of vertex ids (countTopoOrders lists none) */
  function topoOrders(ids, edges) {
    const out = [];
    (function rec(done) {
      if (done.length === ids.length) { out.push(done.join('')); return; }
      ids.filter(v => !done.includes(v) && edges.every(([a, b]) => b !== v || done.includes(a))).forEach(v => rec([...done, v]));
    })([]);
    return out;
  }

  /* Is the directed graph a directed tree (3L24): it has a root, and its underlying graph is a tree.
     Two opposite edges a→b, b→a are a cycle of the underlying graph, which treeStatus (simple
     graphs) does not see, so a tree also needs exactly n − 1 edges (3L13). */
  function directedTreeStatus(ids, edges) {
    const roots = rootsOf(ids, edges), t = treeStatus(ids, edges), count = edges.length === ids.length - 1;
    return { tree: roots.length > 0 && t.tree && count, roots, underlying: Object.assign({}, t, { cycle: t.cycle || (t.connected && !count) }) };
  }

  /* Mystery(v) of the 2005 midterm, B4: DFS that prints '*' for every neighbor that is already Black.
     lists: { v: [neighbors in order] }. Returns the order colored Black, the tree edges, the number of
     stars, how often the "for each neighbor" line ran, the deepest recursion, and every moment a Red
     vertex has two Black neighbors that are not adjacent: { at (the vertex just colored), red, black: [x, y] }. */
  function mysteryRun(lists, start) {
    const black = new Set(), order = [], tree = [], gaps = [];
    let stars = 0, neighborChecks = 0, depth = 0, maxDepth = 0;
    const adjacent = (x, y) => lists[x].includes(y);
    (function M(v) {
      depth++; maxDepth = Math.max(maxDepth, depth);
      black.add(v); order.push(v);
      Object.keys(lists).filter(r => !black.has(r)).forEach(r => {
        const nb = lists[r].filter(x => black.has(x));
        nb.forEach((x, i) => nb.slice(i + 1).forEach(y => { if (!adjacent(x, y)) gaps.push({ at: v, red: r, black: [x, y] }); }));
      });
      lists[v].forEach(u => {
        neighborChecks++;
        if (black.has(u)) stars++;
        else { tree.push([v, u]); M(u); }
      });
      depth--;
    })(start);
    return { order, tree, stars, neighborChecks, maxDepth, gaps };
  }

  /* A De Bruijn sequence over {0,…,σ−1}: the first letter of each edge word along an Euler cycle of G(σ,n) (2L31) */
  function deBruijnSequence(sigma, n) {
    const g = deBruijnGraph(sigma, n);
    const tour = eulerTour(g.ids, g.edges.map(e => [e.from, e.to]), true);
    return tour.edges.map(i => g.edges[i].word[0]).join('');
  }

  /* The complete bipartite graph K(a,b) of the 2025 midterm, 1.2: V1 = u1…ua, V2 = w1…wb, E = V1 × V2.
     Each vertex lists the other side in index order. */
  function completeBipartite(a, b) {
    const V1 = Array.from({ length: a }, (_, i) => `u${i + 1}`), V2 = Array.from({ length: b }, (_, i) => `w${i + 1}`);
    const lists = Object.fromEntries([...V1.map(v => [v, V2.slice()]), ...V2.map(v => [v, V1.slice()])]);
    return { V1, V2, ids: [...V1, ...V2], edges: V1.flatMap(x => V2.map(y => [x, y])), lists };
  }

  /* Does the walk (a list of vertices) use every edge exactly once (an Euler path, 2L14)?
     Returns { ok, why, at } with why one of 'short', 'noEdge', 'twice', 'missing'. */
  function eulerWalkCheck(edges, walk, directed) {
    const used = edges.map(() => false);
    for (let k = 1; k < walk.length; k++) {
      const a = walk[k - 1], b = walk[k];
      const fits = ([x, y]) => (x === a && y === b) || (!directed && x === b && y === a);
      const i = edges.findIndex((e, j) => !used[j] && fits(e));
      if (i < 0) return { ok: false, why: edges.some(fits) ? 'twice' : 'noEdge', at: k };
      used[i] = true;
    }
    if (walk.length < 2) return { ok: false, why: 'short', at: 0 };
    const left = edges.filter((_, j) => !used[j]);
    return left.length ? { ok: false, why: 'missing', left } : { ok: true };
  }

  /* The 2025 midterm, question 3: upgrade at most one edge of F, halving its weight.
     G′ (the official solution): two copies, v1 and v2, of every vertex; every edge in both copies;
     an edge (v1,u2) of weight w(v,u)/2 for every (v,u) ∈ F. F: [[v, u], …]. */
  function upgradeGraph(ids, wedges, F) {
    const inF = (v, u) => F.some(([a, b]) => a === v && b === u);
    return {
      ids: [...ids.map(v => v + '1'), ...ids.map(v => v + '2')],
      wedges: [...wedges.map(([v, u, w]) => [v + '1', u + '1', w]), ...wedges.map(([v, u, w]) => [v + '2', u + '2', w]),
        ...wedges.filter(([v, u]) => inF(v, u)).map(([v, u, w]) => [v + '1', u + '2', w / 2])],
    };
  }
  /* Steps 2–3: Dijkstra on G′ from s1; if d(s1,t1) > d(s1,t2), backtrack from t2 with π to the edge from V1 to V2 */
  function upgradeByCopies(ids, wedges, F, s, t) {
    const g = upgradeGraph(ids, wedges, F), r = dijkstraRun(g.ids, g.wedges, s + '1');
    const d1 = r.d[t + '1'], d2 = r.d[t + '2'];
    const path = pathByPi(r.pi, s + '1', t + '2') || [];
    const k = path.findIndex((v, i) => i > 0 && path[i - 1].endsWith('1') && v.endsWith('2'));
    const cross = k > 0 ? [path[k - 1].slice(0, -1), path[k].slice(0, -1)] : null;
    return { d1, d2, path, edge: d1 > d2 ? cross : null, run: r };
  }
  /* The other algorithm: Dijkstra from s in G and from t in G with every edge reversed;
     val(v,u) = d(s,v) + w(v,u)/2 + d′(t,u) for every (v,u) ∈ F; upgrade the minimum if it beats d(s,t) */
  function upgradeByValues(ids, wedges, F, s, t) {
    const fromS = dijkstraRun(ids, wedges, s).d, toT = dijkstraRun(ids, wedges.map(([v, u, w]) => [u, v, w]), t).d;
    const vals = F.map(([v, u]) => { const w = wedges.find(([a, b]) => a === v && b === u)[2]; return { edge: [v, u], w, dsv: fromS[v], dtu: toT[u], val: fromS[v] + w / 2 + toT[u] }; });
    const best = vals.reduce((m, x) => (!m || x.val < m.val ? x : m), null);
    return { dst: fromS[t], vals, edge: best && best.val < fromS[t] ? best.edge : null, fromS, toT };
  }
  /* By brute force: d(s,t) with each edge of F halved in turn (null = no upgrade) */
  function upgradeBrute(ids, wedges, F, s, t) {
    return [null, ...F].map(e => ({ edge: e, d: dijkstraRun(ids, wedges.map(([v, u, w]) => [v, u, e && e[0] === v && e[1] === u ? w / 2 : w]), s).d[t] }));
  }

  /* ---- The 2023/24 midterm (mid23) ---- */

  /* 1.2: the out-degree of a in the trees of DFS(a), over every run. A child of a takes into its
     subtree everything it reaches without passing a, so a has one child per component of G − a
     next to a, whatever the lists' order. As a check, every order of a's list is run (the other
     lists sorted). Returns the sorted distinct counts: always one value. */
  function dfsRootChildCounts(ids, edges, a) {
    const adj = neighbors(ids, edges);
    const perms = x => (x.length <= 1 ? [x] : x.flatMap((y, i) => perms([...x.slice(0, i), ...x.slice(i + 1)]).map(p => [y, ...p])));
    const counts = new Set();
    perms(adj[a]).forEach(p => {
      const lists = Object.assign({}, ...ids.map(v => ({ [v]: adj[v].slice().sort() })), { [a]: p });
      counts.add(dfsRun(lists, a).tree.filter(([x]) => x === a).length);
    });
    return [...counts].sort((x, y) => x - y);
  }
  /* 1.3: the trees BFS(s) can output (over every list order) that have exactly two leaves */
  const bfsTwoLeafTrees = (ids, edges, s) => allBfsTrees(ids, edges, s).filter(t => leavesOf(ids, t).length === 2);

  /* 2.3: an example graph that satisfies the question's premise: n > 1000 vertices (n divisible
     by 3), five hubs h1..h5 of degree n/3, and every other vertex of degree at most 10.
     The n − 5 others o0, o1, … sit on a ring and are joined to the next 3 on it (degree 6);
     hub i is joined to n/3 consecutive others starting at i·n/3, so each other gets at most 2 hubs. */
  function sparseExample(n) {
    const m = n - 5, third = n / 3, others = Array.from({ length: m }, (_, j) => `o${j}`), hubs = [1, 2, 3, 4, 5].map(i => `h${i}`);
    const edges = [];
    others.forEach((v, j) => [1, 2, 3].forEach(k => edges.push([v, others[(j + k) % m]])));
    hubs.forEach((h, i) => { for (let j = 0; j < third; j++) edges.push([h, others[(i * third + j) % m]]); });
    return { ids: [...hubs, ...others], edges, hubs };
  }

  /* 2.4: a shortest path from i to j whose internal vertices are all among the first k of ids
     (δᵏ(i,j) of 6L22, with the vertices numbered by their place in ids). Positive weights:
     Dijkstra on the allowed vertices, with no edge leaving j. Returns { d, path } (path null if none). */
  function restrictedPath(ids, wedges, i, j, k) {
    const ok = new Set([...ids.slice(0, k), i, j]), sub = ids.filter(v => ok.has(v));
    const r = dijkstraRun(sub, wedges.filter(([a, b]) => ok.has(a) && ok.has(b) && a !== j), i);
    return { d: r.d[j], path: r.d[j] < Infinity ? pathByPi(r.pi, i, j) : null };
  }

  /* Question 3: the last edge of a path costs 8·⌈w/8⌉ */
  const roundUp8 = w => 8 * Math.ceil(w / 8);
  /* G′ of the official solution: copies v0 and v1 of every vertex; for every edge (u,v) of G, the
     edge (u0,v0) of weight w(u,v) and the edge (u0,v1) of weight 8·⌈w(u,v)/8⌉. No edges leave V1. */
  function roundLastGraph(ids, wedges) {
    return {
      ids: [...ids.map(v => v + '0'), ...ids.map(v => v + '1')],
      wedges: [...wedges.map(([u, v, w]) => [u + '0', v + '0', w]), ...wedges.map(([u, v, w]) => [u + '0', v + '1', roundUp8(w)])],
    };
  }
  /* Steps 2–3: Dijkstra on G′ from s0; s gets 0, every other v gets d(s0,v1) */
  function roundLastByCopies(ids, wedges, s) {
    const gp = roundLastGraph(ids, wedges), r = dijkstraRun(gp.ids, gp.wedges, s + '0');
    return { d: Object.fromEntries(ids.map(v => [v, v === s ? 0 : r.d[v + '1']])), gp, run: r };
  }
  /* Independently of G′: the cheapest such path to v ends with some edge (u,v), and before it
     goes along a shortest path to u. So the cost is the least d(s,u) + 8·⌈w(u,v)/8⌉. */
  function roundLastByEdges(ids, wedges, s) {
    const d = dijkstraRun(ids, wedges, s).d, out = {}, via = {};
    ids.forEach(v => {
      const cands = wedges.filter(([, b]) => b === v).map(([u, , w]) => ({ u, w, cost: d[u] + roundUp8(w) }));
      via[v] = cands;
      out[v] = v === s ? 0 : Math.min(Infinity, ...cands.map(c => c.cost));
    });
    return { d: out, via, plain: d };
  }

  /* Question 4: u is a common source of x and y if both are reachable from u (u = x or u = y allowed) */
  function commonSources(ids, edges, x, y) {
    const reach = reachability(ids, edges, true);
    return ids.filter(u => reach[u][x] && reach[u][y]);
  }
  const isHappy = (ids, edges) => ids.every((x, i) => ids.slice(i + 1).every(y => commonSources(ids, edges, x, y).length > 0));
  /* The induction of the official proof on ids = v1..vn: for k = 2 a common source of v1 and v2;
     for k = 3..n a common source u of v (the step before's) and vk. choose(sources, k) picks u
     (default: the first). The last u is a root. */
  function happyInduction(ids, edges, choose = s => s[0]) {
    const steps = [];
    let v = null;
    for (let k = 2; k <= ids.length; k++) {
      const a = k === 2 ? ids[0] : v, sources = commonSources(ids, edges, a, ids[k - 1]);
      v = choose(sources, k);
      steps.push({ k, a, b: ids[k - 1], sources, u: v });
    }
    return { steps, root: v };
  }

  /* ---- The 2022/23 midterm (mid22) ---- */

  /* 1.1: every tree BFS(s) can build. Only the order in which each dequeued vertex marks its
     still-unmarked neighbors matters, so the runs branch over those orders alone (faster than
     every order of every list, and the same trees). Returns [[parent, child], …] lists. */
  function bfsAllRunTrees(ids, edges, s) {
    const adj = neighbors(ids, edges), out = [], seen = new Set();
    const perms = x => (x.length <= 1 ? [x] : x.flatMap((y, i) => perms([...x.slice(0, i), ...x.slice(i + 1)]).map(p => [y, ...p])));
    (function step(queue, marked, tree) {
      if (!queue.length) { const k = treeKey(tree); if (!seen.has(k)) { seen.add(k); out.push(tree); } return; }
      const [u, ...rest] = queue, fresh = adj[u].filter(w => !marked.has(w));
      perms(fresh).forEach(p => step([...rest, ...p], new Set([...marked, ...p]), [...tree, ...p.map(w => [u, w])]));
    })([s], new Set([s]), []);
    return out;
  }
  /* The distinct numbers of leaves (out-degree 0) over every BFS(s) tree, sorted */
  const bfsLeafCounts = (ids, edges, s) => [...new Set(bfsAllRunTrees(ids, edges, s).map(t => leavesOf(ids, t).length))].sort((x, y) => x - y);
  /* An undirected Hamiltonian path that starts at s, or null (exhaustive search) */
  function hamiltonianPathFrom(ids, edges, s) {
    const adj = neighbors(ids, edges), path = [s], seen = new Set(path);
    const extend = () => {
      if (path.length === ids.length) return true;
      for (const w of adj[path[path.length - 1]]) {
        if (seen.has(w)) continue;
        path.push(w); seen.add(w);
        if (extend()) return true;
        path.pop(); seen.delete(w);
      }
      return false;
    };
    return extend() ? path : null;
  }
  /* An undirected Euler path that starts at s: an Euler cycle through s, or an Euler path whose
     two odd vertices include s (2L15–2L17) */
  function eulerPathFrom(ids, edges, s) {
    const st = eulerStatus(ids, edges, false), touches = edges.some(e => e.includes(s));
    return touches && (st.kind === 'cycle' || (st.kind === 'path' && st.odd.includes(s)));
  }

  /* 2.4: the fewest edges to add for a directed Euler cycle is at least Σ max(0, din − dout):
     each added edge raises one vertex's out-degree by 1 */
  function eulerSurplus(ids, edges) {
    const { inD, outD } = inOutDegrees(ids, edges);
    return ids.reduce((t, v) => t + Math.max(0, inD[v] - outD[v]), 0);
  }
  /* Strongly connected: every vertex reaches every vertex */
  const stronglyConnected = (ids, edges) => components(ids, edges, true).length === 1;

  /* Question 3: a sinkhole at b. G′ of the official solution: copies v0, v1 of every vertex. Every
     edge (u,v) with u ≠ b gives (u0,v0) of weight w and (u1,v1) of weight 2w; every edge (b,v) gives
     (b1,v1) of weight 2w; and (b0,b1) weighs 10. So no edge leaves b0 but (b0,b1). */
  function sinkholeGraph(ids, wedges, b) {
    const out = [];
    wedges.forEach(([u, v, w]) => {
      if (u !== b) out.push([u + '0', v + '0', w], [u + '1', v + '1', 2 * w]);
      else out.push([b + '1', v + '1', 2 * w]);
    });
    out.push([b + '0', b + '1', 10]);
    return { ids: [...ids.map(v => v + '0'), ...ids.map(v => v + '1')], wedges: out };
  }
  /* Steps 2–3: Dijkstra on G′ from s0; for every v ≠ b, min(d(s0,v0), d(s0,v1)) */
  function sinkholeByCopies(ids, wedges, s, b) {
    const gp = sinkholeGraph(ids, wedges, b), run = dijkstraRun(gp.ids, gp.wedges, s + '0');
    const d0 = {}, d1 = {}, d = {};
    ids.filter(v => v !== b).forEach(v => { d0[v] = run.d[v + '0']; d1[v] = run.d[v + '1']; d[v] = Math.min(d0[v], d1[v]); });
    return { d, d0, d1, gp, run };
  }
  /* Independently of G′: every simple path from s, with the question's rule. Reaching b adds
     10 minutes, and every edge after b takes 2·w(e). Returns { d, path } for every v ≠ b. */
  function sinkholeBrute(ids, wedges, s, b) {
    const d = Object.fromEntries(ids.map(v => [v, Infinity])), path = {};
    (function go(v, walk, cost, passed) {
      if (cost < d[v]) { d[v] = cost; path[v] = walk.slice(); }
      wedges.forEach(([u, x, w]) => {
        if (u !== v || walk.includes(x)) return;
        go(x, [...walk, x], cost + (passed ? 2 * w : w) + (x === b ? 10 : 0), passed || x === b);
      });
    })(s, [s], 0, s === b);
    delete d[b]; delete path[b];
    return { d, path };
  }

  /* ---------------------------------------------------------------- Week 7 */

  /* Every shortest path from s to t, as vertex lists (small graphs, no negative cycle) */
  function allShortestPathsST(ids, wedges, s, t) {
    const sp = shortestPaths(ids, wedges, s);
    if (!sp || sp.d[t] === Infinity) return [];
    const out = [];
    (function go(v, walk, cost) {
      if (v === t) { out.push(walk.slice()); return; }
      /* only tight edges (d(a) + w = d(b)) lie on shortest paths; simple paths only */
      wedges.forEach(([a, b, w]) => { if (a === v && !walk.includes(b) && cost + w === sp.d[b]) go(b, [...walk, b], cost + w); });
    })(s, [s], 0);
    return out;
  }
  const onPath = (walk, u, v) => walk.some((x, i) => x === u && walk[i + 1] === v);

  /* 7L13: is (u,v) on every s-t shortest path? Bellman-Ford on G, then on G′ with w(u,v)
     raised by `by`; the answer is d′(s,t) > d(s,t). */
  function edgeOnEveryTest(ids, wedges, s, t, u, v, by = 1) {
    const r1 = bellmanFordRun(ids, wedges, s);
    const raised = wedges.map(e => (e[0] === u && e[1] === v ? [u, v, e[2] + by] : e));
    const r2 = bellmanFordRun(ids, raised, s);
    return { d: r1.d[t], d2: r2.d[t], every: r2.d[t] > r1.d[t], run1: r1, run2: r2, raised };
  }
  /* 7L15: is (u,v) on some s-t shortest path? Bellman-Ford from s and from v;
     the answer is d(s,t) = d(s,u) + w(u,v) + d(v,t). */
  function edgeOnSomeTest(ids, wedges, s, t, u, v) {
    const fromS = bellmanFordRun(ids, wedges, s), fromV = bellmanFordRun(ids, wedges, v);
    const w = wedges.find(e => e[0] === u && e[1] === v)[2];
    const through = fromS.d[u] + w + fromV.d[t];
    return { dst: fromS.d[t], dsu: fromS.d[u], w, dvt: fromV.d[t], through, some: through === fromS.d[t], runS: fromS, runV: fromV };
  }
  /* The same two questions answered by listing every shortest path (the check) */
  function edgeOnPathsBrute(ids, wedges, s, t, u, v) {
    const paths = allShortestPathsST(ids, wedges, s, t);
    return { paths, every: paths.length > 0 && paths.every(p => onPath(p, u, v)), some: paths.some(p => onPath(p, u, v)) };
  }
  /* 7L16's remark: lower w(u,v) by `by` and run Bellman-Ford with the check of 6L13 */
  function edgeDecreaseTest(ids, wedges, s, t, u, v, by = 1) {
    const lowered = wedges.map(e => (e[0] === u && e[1] === v ? [u, v, e[2] - by] : e));
    const before = bellmanFordRun(ids, wedges, s).d[t], det = bellmanFordDetect(ids, lowered, s);
    return { lowered, before, after: det.d[t], negative: det.flagged.length > 0, flagged: det.flagged };
  }

  /* Activities: [{ id, s, f }]. Two activities conflict when their times overlap. */
  const compatible = (a, b) => a.f <= b.s || b.f <= a.s;
  /* 7L21: sort by finish time, take the first, then every activity that starts after the
     last chosen one finishes. `steps` = one record per activity looked at. */
  function activityGreedy(acts) {
    const sorted = acts.slice().sort((a, b) => a.f - b.f), chosen = [], steps = [];
    let last = -Infinity;
    sorted.forEach(a => {
      const take = a.s >= last;
      steps.push({ id: a.id, take, last });
      if (take) { chosen.push(a.id); last = a.f; }
    });
    return { sorted: sorted.map(a => a.id), chosen, steps };
  }
  /* The largest set of non-conflicting activities, by trying every subset (the check) */
  function activityBest(acts) {
    let best = [];
    for (let m = 0; m < 1 << acts.length; m++) {
      const set = acts.filter((_, i) => m >> i & 1);
      if (set.length > best.length && set.every((a, i) => set.slice(i + 1).every(b => compatible(a, b)))) best = set;
    }
    return { size: best.length, one: best.map(a => a.id) };
  }

  /* Supermarket sale (7L26): a pair costs its higher price plus half the lower one */
  const pairCost = (x, y) => Math.max(x, y) + Math.min(x, y) / 2;
  /* 7L28: sort non-increasing, pair neighbors */
  function supermarketGreedy(prices) {
    const sorted = prices.slice().sort((a, b) => b - a), pairs = [];
    for (let i = 0; i < sorted.length; i += 2) pairs.push([sorted[i], sorted[i + 1]]);
    return { sorted, pairs, total: pairs.reduce((s, [x, y]) => s + pairCost(x, y), 0) };
  }
  /* Every way to split the items into pairs, with its cost (the check) */
  function allPairings(prices) {
    const out = [];
    (function go(rest, pairs) {
      if (!rest.length) { out.push({ pairs, total: pairs.reduce((s, [x, y]) => s + pairCost(x, y), 0) }); return; }
      const [a, ...others] = rest;
      others.forEach((b, i) => go([...others.slice(0, i), ...others.slice(i + 1)], [...pairs, [a, b]]));
    })(prices.slice(), []);
    return out;
  }

  /* Cashier's algorithm (7L32). coins in any order; returns the coins taken (values,
     with repeats) and the remaining x at each step, or noSolution with what was left. */
  function cashier(coins, x) {
    const c = coins.slice().sort((a, b) => a - b), taken = [], left = [x];
    while (x > 0) {
      if (c[0] > x) return { coins: c, taken, left, noSolution: true, rest: x };
      const k = c.filter(ck => ck <= x).pop();
      x -= k; taken.push(k); left.push(x);
    }
    return { coins: c, taken, left, noSolution: false };
  }
  /* The fewest coins that pay x exactly (dynamic programming; the check), or null */
  function fewestCoins(coins, x) {
    const best = [[]];
    for (let v = 1; v <= x; v++) {
      best[v] = null;
      coins.forEach(c => { if (c <= v && best[v - c] && (!best[v] || best[v - c].length + 1 < best[v].length)) best[v] = [...best[v - c], c]; });
    }
    return best[x] ? best[x].slice().sort((a, b) => b - a) : null;
  }

  /* Job assignment (7R5): completion times of an order of jobs [{ id, t }] */
  function completionTimes(jobs) {
    let clock = 0;
    const C = jobs.map(j => (clock += j.t));
    return { C, total: C.reduce((s, x) => s + x, 0) };
  }
  const sptOrder = jobs => jobs.slice().sort((a, b) => a.t - b.t);
  function allOrders(list) {
    if (list.length <= 1) return [list];
    return list.flatMap((x, i) => allOrders([...list.slice(0, i), ...list.slice(i + 1)]).map(p => [x, ...p]));
  }

  /* Vertex cover (7R9) */
  const isVertexCover = (edges, S) => edges.every(([a, b]) => S.includes(a) || S.includes(b));
  /* The smallest vertex covers, by trying every subset (the check) */
  function minVertexCover(ids, edges) {
    for (let k = 0; k <= ids.length; k++) {
      const found = [];
      for (let m = 0; m < 1 << ids.length; m++) {
        const S = ids.filter((_, i) => m >> i & 1);
        if (S.length === k && isVertexCover(edges, S)) found.push(S);
      }
      if (found.length) return { size: k, covers: found };
    }
    return null;
  }
  /* Min-Tree-Vertex-Cover (7R12) on an undirected tree. Which leaf is picked is left open by
     the slide; `pickLeaf(leaves, edges)` chooses (default: the first in `ids` order).
     steps = [{ u, v, removed: [edges] }]. */
  function treeVertexCover(ids, edges, pickLeaf) {
    let E = edges.map(e => e.slice());
    const S = [], steps = [];
    const deg = () => { const d = Object.fromEntries(ids.map(v => [v, 0])); E.forEach(([a, b]) => { d[a]++; d[b]++; }); return d; };
    while (E.length) {
      const d = deg(), leaves = ids.filter(v => d[v] === 1);
      const u = pickLeaf ? pickLeaf(leaves, E) : leaves[0];
      const [a, b] = E.find(e => e.includes(u)), v = a === u ? b : a;
      const removed = E.filter(e => e.includes(v));
      S.push(v); E = E.filter(e => !e.includes(v));
      steps.push({ u, v, removed, leaves });
    }
    return { S, steps };
  }

  /* Filling gas (7R17): stations at d[0..n-1] (sorted), destination D, a full tank drives m.
     The greedy stops at the farthest station within m of the current location. */
  function gasGreedy(d, D, m) {
    let loc = 0;
    const stops = [];
    while (D - loc > m) {
      const k = d.reduce((best, x, i) => (x - loc <= m && x > loc ? i : best), -1);
      if (k < 0) return { stops, stuck: loc };
      stops.push(k); loc = d[k];
    }
    return { stops };
  }
  /* The fewest stops, by trying every set of stations (the check) */
  function gasFewest(d, D, m) {
    for (let k = 0; k <= d.length; k++) {
      for (let mask = 0; mask < 1 << d.length; mask++) {
        const S = d.filter((_, i) => mask >> i & 1);
        if (S.length !== k) continue;
        const legs = [0, ...S, D];
        if (legs.every((x, i) => i === 0 || x - legs[i - 1] <= m)) return { size: k, stops: d.map((_, i) => i).filter(i => mask >> i & 1) };
      }
    }
    return null;
  }

  /* Ant hill (7R21): G′ = G with every edge reversed, same weights */
  const reverseGraph = wedges => wedges.map(([a, b, w]) => [b, a, w]);
  /* Steps 2-3: Dijkstra on G′ from t, then the ant with the least d(t,v)/r(v) */
  function antHill(ids, wedges, t, r) {
    const run = dijkstraRun(ids, reverseGraph(wedges), t);
    const times = Object.fromEntries(Object.keys(r).map(v => [v, run.d[v] / r[v]]));
    const best = Object.keys(r).reduce((b, v) => (times[v] < times[b] ? v : b));
    return { d: run.d, times, best, run };
  }


  /* ---------- Week 8: doughnuts, Huffman coding, MST (blue/red rules, Kruskal) ---------- */

  /* Doughnut distribution (8L6). w = doughnut weights, g = greediness of the kids.
     Both are sorted from the largest down; kid 1 is the greediest, doughnut 1 the largest.
     Returns every step: { kid, doughnut, take } (doughnut = the largest left) and the pairs. */
  function doughnutGreedy(w, g) {
    const W = w.map((x, j) => ({ j, x })).sort((a, b) => b.x - a.x || a.j - b.j);
    const K = g.map((x, i) => ({ i, x })).sort((a, b) => b.x - a.x || a.i - b.i);
    const steps = [], pairs = [];
    let d = 0, k = 0;
    while (k < K.length && d < W.length) {
      const take = W[d].x >= K[k].x;
      steps.push({ kid: k, doughnut: d, take, wk: W[d].x, gk: K[k].x });
      if (take) { pairs.push([k, d]); d++; }
      k++;
    }
    return { kids: K.map(o => o.x), doughnuts: W.map(o => o.x), steps, pairs, happy: pairs.length, leftKids: K.length - k, leftDoughnuts: W.length - d };
  }
  /* The most happy kids, by trying every assignment (the check) */
  function doughnutBest(w, g) {
    let best = 0;
    (function go(k, used, happy) {
      if (happy + (g.length - k) <= best) return;
      if (k === g.length) { best = Math.max(best, happy); return; }
      go(k + 1, used, happy);
      w.forEach((x, j) => { if (!used.has(j) && x >= g[k]) { used.add(j); go(k + 1, used, happy + 1); used.delete(j); } });
    })(0, new Set(), 0);
    return best;
  }

  /* Huffman (8L25). chars = [{ id, p }] in the drawing's order. The forest is a list of roots;
     each step merges the two roots with minimal p into a new vertex n1, n2, …, placed where the
     earlier of the two stood, with the earlier one as its left child (0). `script` ([[left, right]…])
     replaces the choice where the slide breaks a tie or a left/right differently; every scripted
     step is checked to be a legal minimal pair (`legal`). */
  function huffmanRun(chars, script) {
    const nodes = {};
    chars.forEach(c => { nodes[c.id] = { id: c.id, p: c.p, leaf: true }; });
    let roots = chars.map(c => c.id);
    const steps = [];
    const twoSmallest = list => list.map(r => nodes[r].p).sort((a, b) => a - b).slice(0, 2);
    for (let k = 1; roots.length > 1; k++) {
      const before = roots.slice();
      const order = roots.slice().sort((a, b) => nodes[a].p - nodes[b].p || roots.indexOf(a) - roots.indexOf(b));
      let pair = script && script[k - 1] ? script[k - 1].slice() : order.slice(0, 2).sort((a, b) => roots.indexOf(a) - roots.indexOf(b));
      const legal = pairIsMinimal(roots.map(r => nodes[r].p), nodes[pair[0]].p, nodes[pair[1]].p) && pair.every(x => roots.includes(x)) && pair[0] !== pair[1];
      const id = `n${k}`, p = nodes[pair[0]].p + nodes[pair[1]].p;
      nodes[id] = { id, p, left: pair[0], right: pair[1] };
      const at = Math.min(roots.indexOf(pair[0]), roots.indexOf(pair[1]));
      roots = roots.filter(r => r !== pair[0] && r !== pair[1]);
      roots.splice(at, 0, id);
      steps.push({ k, left: pair[0], right: pair[1], id, p, roots: before, after: roots.slice(), legal, smallest: twoSmallest(before) });
    }
    const root = roots[0];
    const codes = {}, depth = {};
    (function walk(v, code) {
      const n = nodes[v];
      depth[v] = code.length;
      if (n.leaf) { codes[v] = code; return; }
      walk(n.left, code + '0'); walk(n.right, code + '1');
    })(root, '');
    const cost = chars.reduce((s, c) => s + c.p * codes[c.id].length, 0);
    return { nodes, root, steps, codes, depth, cost, legal: steps.every(s => s.legal) };
  }
  /* Is {a, b} the two smallest values of the list (ties allowed)? */
  function pairIsMinimal(values, a, b) {
    const [x, y] = values.slice().sort((m, n) => m - n);
    return Math.min(a, b) === x && Math.max(a, b) === y;
  }
  /* Total length of the encoding, Σ p(a)·|code(a)| (8L20, 8L23) */
  const codeCost = (chars, codes) => chars.reduce((s, c) => s + c.p * codes[c.id].length, 0);
  const encodeWord = (codes, word) => [...word].map(ch => codes[ch]).join('');

  /* The binary tree of a code (8L21): one vertex per prefix of a code word ('' is the root).
     prefixFree is false when a code word is a prefix of another (the pair is reported);
     full is false when some vertex has one child (8L31). */
  function codeTree(codes) {
    const letters = Object.keys(codes);
    const prefixes = new Set(['']);
    letters.forEach(a => { for (let i = 1; i <= codes[a].length; i++) prefixes.add(codes[a].slice(0, i)); });
    const nodes = {};
    [...prefixes].sort((a, b) => a.length - b.length || (a < b ? -1 : 1)).forEach(pre => {
      nodes[pre] = { id: pre, letter: letters.find(a => codes[a] === pre) || null, left: prefixes.has(pre + '0') ? pre + '0' : null, right: prefixes.has(pre + '1') ? pre + '1' : null };
    });
    let prefixPair = null;
    letters.forEach(a => letters.forEach(b => { if (!prefixPair && a !== b && codes[b].startsWith(codes[a])) prefixPair = [a, b]; }));
    const unary = Object.values(nodes).filter(n => (n.left == null) !== (n.right == null)).map(n => n.id);
    const dup = letters.find((a, i) => letters.some((b, j) => j > i && codes[a] === codes[b]));
    return { nodes, root: '', prefixFree: !prefixPair && !dup, prefixPair, full: unary.length === 0, unary };
  }
  /* A canonical string for an unordered binary tree whose leaves are letters */
  function treeShape(nodes, v, kids) {
    const n = nodes[v], [l, r] = kids(n);
    if (l == null && r == null) return n.letter != null ? n.letter : n.id;
    const parts = [l, r].filter(x => x != null).map(x => treeShape(nodes, x, kids)).sort();
    return `(${parts.join(',')})`;
  }
  /* Can Huffman's algorithm, breaking ties every possible way, build the tree of `codes`
     (up to swapping 0 and 1 below a vertex) from the frequencies `chars`? Returns the script
     of one run that does, or null. */
  function huffmanCanProduce(chars, codes) {
    const ct = codeTree(codes);
    if (!ct.prefixFree || !ct.full) return null;
    const want = treeShape(ct.nodes, '', n => [n.left, n.right]);
    let found = null;
    (function go(roots, made, script) {
      if (found) return;
      if (roots.length === 1) {
        const run = huffmanRun(chars, script);
        if (treeShape(run.nodes, run.root, n => [n.left, n.right]) === want) found = script;
        return;
      }
      const ps = roots.map(r => r.p);
      const seen = new Set();
      for (let i = 0; i < roots.length; i++) for (let j = i + 1; j < roots.length; j++) {
        if (!pairIsMinimal(ps, roots[i].p, roots[j].p)) continue;
        const key = [roots[i].shape, roots[j].shape].sort().join('|');
        if (seen.has(key)) continue;
        seen.add(key);
        const id = `n${made + 1}`;
        const merged = { id, p: roots[i].p + roots[j].p, shape: `(${[roots[i].shape, roots[j].shape].sort().join(',')})` };
        const at = i;
        const next = roots.filter((_, x) => x !== i && x !== j);
        next.splice(at, 0, merged);
        go(next, made + 1, [...script, [roots[i].id, roots[j].id]]);
        if (found) return;
      }
    })(chars.map(c => ({ id: c.id, p: c.p, shape: c.id })), 0, []);
    return found;
  }
  /* Frequencies for which Huffman can build a given full tree: p = 2^(maxDepth − depth) */
  function dyadicFrequencies(codes) {
    const max = Math.max(...Object.values(codes).map(c => c.length));
    return Object.keys(codes).map(a => ({ id: a, p: 2 ** (max - codes[a].length) }));
  }
  /* Decode a bit string with the tree (8L22): every step reads one bit from `node` */
  function decodeBits(nodes, root, bits, kids = n => [n.left, n.right], isLeaf = n => kids(n).every(x => x == null)) {
    const steps = [], letters = [];
    let v = root, i = 0;
    while (i < bits.length) {
      const b = bits[i], next = kids(nodes[v])[b === '1' ? 1 : 0];
      if (next == null) return { letters, steps, error: { at: i, node: v } };
      steps.push({ i, bit: b, from: v, to: next });
      v = next; i++;
      if (isLeaf(nodes[v])) { letters.push(v); steps[steps.length - 1].leaf = v; v = root; }
    }
    return { letters, steps, rest: v === root ? '' : 'unfinished' };
  }

  /* MST. wedges = [[u, v, w]], undirected. */
  /* Every spanning tree's cost, the cheapest first (the check of 8L39) */
  function mstBrute(ids, wedges) {
    const all = spanningTrees(ids, wedges.map(([a, b]) => [a, b])).map(t => ({ edges: t, cost: t.reduce((s, k) => s + wedges[k][2], 0) }));
    all.sort((a, b) => a.cost - b.cost);
    return { cost: all[0].cost, trees: all.filter(t => t.cost === all[0].cost).map(t => t.edges), count: all.length };
  }
  /* The vertices reachable from a along the given edge indices, and the path to b if any */
  function pathOver(ids, wedges, allowed, a, b) {
    const adj = Object.fromEntries(ids.map(v => [v, []]));
    allowed.forEach(k => { const [x, y] = wedges[k]; adj[x].push([y, k]); adj[y].push([x, k]); });
    const prev = { [a]: null }, queue = [a];
    while (queue.length) {
      const x = queue.shift();
      adj[x].forEach(([y, k]) => { if (!(y in prev)) { prev[y] = [x, k]; queue.push(y); } });
    }
    const reach = Object.keys(prev);
    if (!(b in prev)) return { reach, path: null, edges: null };
    const path = [b], edges = [];
    for (let c = b; prev[c]; c = prev[c][0]) { path.unshift(prev[c][0]); edges.unshift(prev[c][1]); }
    return { reach, path, edges };
  }
  /* A path from a to b whose edges all cost at most C (10L6), or null. Of all such simple paths, it is
     one whose most expensive edge costs the most, and of those one with the fewest edges.
     For a = b it is the path with no edges. */
  function boundedPath(ids, wedges, a, b, C) {
    let best = null;
    const top = edges => Math.max(...edges.map(k => wedges[k][2]));
    (function go(path, edges) {
      const v = path[path.length - 1];
      if (v === b) {
        if (!best || top(edges) > top(best.edges) || (top(edges) === top(best.edges) && edges.length < best.edges.length)) best = { path, edges };
        return;
      }
      wedges.forEach(([x, y, w], k) => {
        const u = x === v ? y : y === v ? x : null;
        if (u != null && w <= C && !path.includes(u)) go([...path, u], [...edges, k]);
      });
    })([a], []);
    return best;
  }
  /* The cut-edges of the cut induced by U (8L43): indices of edges with one end in U */
  const cutEdges = (wedges, U) => wedges.map((e, k) => k).filter(k => U.includes(wedges[k][0]) !== U.includes(wedges[k][1]));
  /* The blue rule (8L45) applied as on a slide: the cut induced by U has no blue edge, and
     edge k is the cheapest black edge in the cut. colors[k] ∈ 'black' | 'blue' | 'red'. */
  function blueRuleApplies(wedges, colors, U, k) {
    const cut = cutEdges(wedges, U), black = cut.filter(x => colors[x] === 'black');
    const blueIn = cut.filter(x => colors[x] === 'blue');
    const ok = !blueIn.length && cut.includes(k) && colors[k] === 'black' && black.every(x => wedges[x][2] >= wedges[k][2]);
    return { ok, cut, black, blueIn };
  }
  /* The red rule (8L45) applied as on a slide: the cycle (vertices in order) has no red edge,
     and edge k is the most expensive black edge on it */
  function redRuleApplies(wedges, colors, cycle, k) {
    const find = (a, b) => wedges.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
    const ring = cycle.map((v, i) => find(v, cycle[(i + 1) % cycle.length]));
    if (ring.includes(-1)) return { ok: false, ring, notCycle: true };
    const redIn = ring.filter(x => colors[x] === 'red'), black = ring.filter(x => colors[x] === 'black');
    const ok = !redIn.length && ring.includes(k) && colors[k] === 'black' && black.every(x => wedges[x][2] <= wedges[k][2]);
    return { ok, ring, black, redIn };
  }
  /* Can edge k be colored blue now? Yes iff its ends are not joined by a path of blue edges and
     black edges cheaper than it. Then the cut U = what that path reaches from u works; otherwise
     the path crosses every cut that separates u and v, with a blue edge or a cheaper black one. */
  function canColorBlue(ids, wedges, colors, k) {
    if (colors[k] !== 'black') return { ok: false, colored: colors[k] };
    const [u, v, w] = wedges[k];
    const H = wedges.map((e, x) => x).filter(x => x !== k && (colors[x] === 'blue' || (colors[x] === 'black' && wedges[x][2] < w)));
    const r = pathOver(ids, wedges, H, u, v);
    return r.path ? { ok: false, path: r.path, edges: r.edges } : { ok: true, U: ids.filter(x => r.reach.includes(x)) };
  }
  /* Can edge k be colored red now? Yes iff its ends are joined by a path of blue edges and
     black edges not more expensive than it: with k, that path is a cycle with no red edge on
     which k is the most expensive black edge. */
  function canColorRed(ids, wedges, colors, k) {
    if (colors[k] !== 'black') return { ok: false, colored: colors[k] };
    const [u, v, w] = wedges[k];
    const H = wedges.map((e, x) => x).filter(x => x !== k && (colors[x] === 'blue' || (colors[x] === 'black' && wedges[x][2] <= w)));
    const r = pathOver(ids, wedges, H, u, v);
    if (r.path) return { ok: true, cycle: r.path, edges: r.edges };
    /* Why not: no such path. Say what the cheapest other route needs (a red edge or a dearer black one). */
    const any = pathOver(ids, wedges, wedges.map((e, x) => x).filter(x => x !== k), u, v);
    return { ok: false, reach: r.reach, anyPath: any.path, anyEdges: any.edges };
  }
  /* Kruskal (8L72): `order` = the sorted edge indices (default: by cost, ties in list order).
     Each step says whether e closes a cycle, and with which path of T. */
  function kruskalRun(ids, wedges, order) {
    const sorted = order || wedges.map((e, k) => k).sort((a, b) => wedges[a][2] - wedges[b][2] || a - b);
    const T = [], steps = [];
    const comp = Object.fromEntries(ids.map(v => [v, v]));
    const find = x => (comp[x] === x ? x : (comp[x] = find(comp[x])));
    sorted.forEach(k => {
      const [u, v] = wedges[k];
      const cycle = find(u) === find(v) ? pathOver(ids, wedges, T, u, v) : null;
      if (!cycle) { T.push(k); comp[find(u)] = find(v); }
      steps.push({ k, take: !cycle, cyclePath: cycle && cycle.path, cycleEdges: cycle && cycle.edges, T: T.slice(),
        comps: components(ids, T.map(x => [wedges[x][0], wedges[x][1]]), false) });
    });
    return { sorted, steps, T, cost: T.reduce((s, k) => s + wedges[k][2], 0), sortedOk: sorted.every((k, i) => i === 0 || wedges[sorted[i - 1]][2] <= wedges[k][2]) };
  }

  /* ---------- Week 9: disjoint union-find, mazes, Prim, ties ---------- */
  /* Disjoint sets (9L11): [{ name, members }]. The name is one of the members. */
  const dufMake = ids => ids.map(v => ({ name: v, members: [v] }));
  const dufFind = (sets, x) => { const s = sets.find(t => t.members.includes(x)); return s ? s.name : null; };
  /* Union(u, v) (9L12): u and v are set NAMES. The larger set keeps its name, which fits every
     Union on the slides (9L12, 9L24, 9L30); no slide states a rule. On a tie, a name listed in
     `prefer` wins (the earlier in the list the stronger), otherwise u. Returns new sets. */
  function dufUnion(sets, u, v, prefer = []) {
    const a = sets.find(s => s.name === u), b = sets.find(s => s.name === v);
    if (!a || !b || a === b) return { ok: false, sets };
    const rank = x => (prefer.includes(x) ? prefer.indexOf(x) : Infinity);
    const tie = a.members.length === b.members.length;
    const keep = tie ? (rank(v) < rank(u) ? b : a) : a.members.length > b.members.length ? a : b;
    const gone = keep === a ? b : a;
    const merged = { name: keep.name, members: [...keep.members, ...gone.members] };
    return { ok: true, tie, keep: keep.name, gone: gone.name, moved: gone.members.slice(), sets: sets.filter(s => s !== gone).map(s => (s === keep ? merged : s)) };
  }
  /* A color index for every set of more than one element, stable as sets merge: a set keeps the
     index its name had; a new set gets the lowest index not in use. */
  function dufTints(prev, sets) {
    const out = {}, multi = sets.filter(s => s.members.length > 1);
    multi.forEach(s => { if (prev && s.name in prev) out[s.name] = prev[s.name]; });
    multi.forEach(s => { if (!(s.name in out)) { let i = 0; while (Object.values(out).includes(i)) i++; out[s.name] = i; } });
    return out;
  }
  /* Kruskal with DU/F (9L31): per edge {i,j}, the two Finds, the decision and the sets after it */
  function kruskalDuf(ids, wedges, order, prefer) {
    const sorted = order || wedges.map((e, k) => k).sort((a, b) => wedges[a][2] - wedges[b][2] || a - b);
    let sets = dufMake(ids);
    const T = [], steps = [];
    sorted.forEach(k => {
      const [i, j] = wedges[k], u = dufFind(sets, i), v = dufFind(sets, j), take = u !== v, before = sets;
      let un = null;
      if (take) { un = dufUnion(sets, u, v, prefer); sets = un.sets; T.push(k); }
      steps.push({ k, i, j, u, v, take, union: un, before, sets, T: T.slice() });
    });
    return { sorted, steps, T, sets, cost: T.reduce((s, k) => s + wedges[k][2], 0) };
  }
  /* The inner walls of a rows × cols maze (9L21), cells numbered 1.. row by row: ['1,2', '1,7', …] */
  function mazeWalls(rows, cols) {
    const out = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const a = r * cols + c + 1;
      if (c < cols - 1) out.push(`${a},${a + 1}`);
      if (r < rows - 1) out.push(`${a},${a + cols}`);
    }
    return out;
  }
  /* The maze algorithm (9L22): goes through `order` (the shuffled walls) while there is more than
     one set. `open` = walls already removed before the run starts. */
  function mazeRun(rows, cols, order, open = [], prefer = []) {
    let sets = dufMake(Array.from({ length: rows * cols }, (_, i) => String(i + 1)));
    const join = w => { const [x, y] = w.split(','), r = dufUnion(sets, dufFind(sets, x), dufFind(sets, y), prefer); if (r.ok) sets = r.sets; return r; };
    open.forEach(join);
    const start = sets, removed = open.slice(), steps = [];
    for (const w of order) {
      if (sets.length === 1) break;
      const [x, y] = w.split(','), u = dufFind(sets, x), v = dufFind(sets, y), take = u !== v, before = sets;
      let un = null;
      if (take) { un = join(w); removed.push(w); }
      steps.push({ wall: w, x, y, u, v, take, union: un, before, sets, removed: removed.slice() });
    }
    return { start, steps, sets, removed, left: mazeWalls(rows, cols).filter(w => !removed.includes(w)) };
  }
  /* For every vertex outside the set `inT`: its cheapest edge to a vertex of inT (9L37, 9L43),
     as { to, cost, k }, or null when no edge reaches inT. The first such edge in the list wins a tie. */
  function bestEdges(ids, wedges, inT) {
    const out = {};
    ids.forEach(x => {
      if (inT.includes(x)) return;
      out[x] = null;
      wedges.forEach(([a, b, w], k) => {
        const to = a === x ? b : b === x ? a : null;
        if (to != null && inT.includes(to) && (!out[x] || w < out[x].cost)) out[x] = { to, cost: w, k };
      });
    });
    return out;
  }
  /* Prim (9L36): the cheapest edge of the cut induced by the vertices already in T, n − 1 times.
     On a tie, an edge index listed in `prefer` is taken, otherwise the first in the list. */
  function primRun(ids, wedges, start, prefer = []) {
    const inT = [start], T = [], steps = [];
    while (inT.length < ids.length) {
      const cut = cutEdges(wedges, inT);
      if (!cut.length) break;
      const min = Math.min(...cut.map(k => wedges[k][2])), tied = cut.filter(k => wedges[k][2] === min);
      const k = prefer.find(x => tied.includes(x)) ?? tied[0];
      const [a, b] = wedges[k], u = inT.includes(a) ? a : b, v = u === a ? b : a;
      steps.push({ k, from: u, joins: v, cut, tied, U: inT.slice() });
      inT.push(v); T.push(k);
    }
    return { start, steps, T, order: inT, cost: T.reduce((s, k) => s + wedges[k][2], 0) };
  }
  /* Prim's pseudo-code (9L47), as written: keys in a min priority queue. `prefer` lists vertices
     that win a tie in extract-min. Returns parent, cost and the order in which vertices leave Q. */
  function primPQ(ids, wedges, r, prefer = []) {
    const cost = Object.fromEntries(ids.map(v => [v, Infinity])), parent = Object.fromEntries(ids.map(v => [v, null]));
    cost[r] = 0;
    let Q = ids.slice();
    const order = [], steps = [];
    while (Q.length) {
      const min = Math.min(...Q.map(v => cost[v])), tied = Q.filter(v => cost[v] === min);
      const u = prefer.find(v => tied.includes(v)) ?? tied[0];
      Q = Q.filter(v => v !== u); order.push(u);
      const scans = [];
      wedges.forEach(([a, b, w], k) => {
        const v = a === u ? b : b === u ? a : null;
        if (v == null) return;
        const inQ = Q.includes(v), update = inQ && w < cost[v], old = cost[v];
        if (update) { parent[v] = u; cost[v] = w; }
        scans.push({ v, k, w, inQ, update, old });
      });
      steps.push({ u, tied, scans, Q: Q.slice(), cost: { ...cost }, parent: { ...parent } });
    }
    return { order, steps, cost, parent, total: ids.reduce((s, v) => s + cost[v], 0) };
  }
  /* The components left when only the edges of weight < limit are kept (9L51, 9L54) */
  const lightComponents = (ids, wedges, limit) => components(ids, wedges.filter(e => e[2] < limit).map(([a, b]) => [a, b]), false);
  /* Sample problem 2 (9L54): x − 1, where x = the components without the edges of maximal weight */
  function maxWeightCount(ids, wedges) {
    const alpha = Math.max(...wedges.map(e => e[2])), comps = lightComponents(ids, wedges, alpha);
    return { alpha, comps, x: comps.length, answer: comps.length - 1 };
  }
  /* Most yellow MST (9R21): sort by weight, ties in favor of yellow edges (then list order) */
  const yellowOrder = (wedges, yellow) => wedges.map((e, k) => k).sort((a, b) => wedges[a][2] - wedges[b][2] || yellow.includes(b) - yellow.includes(a) || a - b);
  /* 9R36: do w and w′ order every two edges the same way? Returns the first pair that breaks it. */
  function sameWeightOrder(w1, w2) {
    for (let a = 0; a < w1.length; a++) for (let b = 0; b < w1.length; b++) if ((w1[a] <= w1[b]) !== (w2[a] <= w2[b])) return { ok: false, a, b };
    return { ok: true };
  }
  /* Every spanning tree of maximum weight (the check of 9R55) */
  function maxSpanningBrute(ids, wedges) {
    const all = spanningTrees(ids, wedges.map(([a, b]) => [a, b])).map(t => ({ edges: t, cost: t.reduce((s, k) => s + wedges[k][2], 0) }));
    const best = Math.max(...all.map(t => t.cost));
    return { cost: best, trees: all.filter(t => t.cost === best).map(t => t.edges) };
  }

  /* ------------------------------------------------------------------------
     Week 10: flows. edges = [[u,v],…] with cap[k] and f[k] for edge k; no two edges are opposite.
     A residual step is { k, dir: 1 (forward) | -1 (backward), from, to, cap }.
     ------------------------------------------------------------------------ */
  const sumOf = list => list.reduce((s, x) => s + x, 0);
  const inEdges = (edges, v) => edges.map((e, k) => k).filter(k => edges[k][1] === v);
  const outEdges = (edges, v) => edges.map((e, k) => k).filter(k => edges[k][0] === v);
  /* 10L14: every edge and every vertex (except s, t) that breaks its condition */
  function flowCheck(ids, edges, cap, f, s = 's', t = 't') {
    const badEdges = edges.map((e, k) => k).filter(k => f[k] < 0 || f[k] > cap[k]);
    const badVerts = ids.filter(v => v !== s && v !== t).map(v => ({ v, in: sumOf(inEdges(edges, v).map(k => f[k])), out: sumOf(outEdges(edges, v).map(k => f[k])) })).filter(x => x.in !== x.out);
    return { ok: !badEdges.length && !badVerts.length, badEdges, badVerts };
  }
  /* 10L17: flow leaving s minus flow entering s */
  const flowValue = (edges, f, s = 's') => sumOf(outEdges(edges, s).map(k => f[k])) - sumOf(inEdges(edges, s).map(k => f[k]));
  /* 10L15, 10L17, 10L22: out(S), in(S), the capacity and the net flow of a cut. legal = s in S, t not in S */
  function stCut(edges, cap, f, S, s = 's', t = 't') {
    const out = [], into = [];
    edges.forEach(([a, b], k) => { if (S.includes(a) && !S.includes(b)) out.push(k); else if (!S.includes(a) && S.includes(b)) into.push(k); });
    const flowOut = f ? sumOf(out.map(k => f[k])) : null, flowIn = f ? sumOf(into.map(k => f[k])) : null;
    return { legal: S.includes(s) && !S.includes(t), out, in: into, capacity: sumOf(out.map(k => cap[k])), flowOut, flowIn, net: f ? flowOut - flowIn : null };
  }
  /* Every s-t cut, tried one by one: the minimum capacity and all the cuts that reach it */
  function minCutBrute(ids, edges, cap, s = 's', t = 't') {
    const rest = ids.filter(v => v !== s && v !== t), all = [];
    for (let m = 0; m < 1 << rest.length; m++) { const S = [s, ...rest.filter((v, i) => m >> i & 1)]; all.push({ S, capacity: stCut(edges, cap, null, S, s, t).capacity }); }
    const best = Math.min(...all.map(c => c.capacity));
    return { capacity: best, cuts: all.filter(c => c.capacity === best).map(c => c.S), count: all.length };
  }
  /* 10L34: the residual graph R_f. Edges of capacity 0 are not in it */
  function residual(edges, cap, f) {
    return edges.flatMap(([u, v], k) => [{ k, dir: 1, from: u, to: v, cap: cap[k] - f[k] }, { k, dir: -1, from: v, to: u, cap: f[k] }]).filter(x => x.cap > 0);
  }
  /* The steps of a vertex path in R_f, or null if one of them is not an edge of R_f */
  function residualPath(res, path) {
    const steps = path.slice(1).map((v, i) => res.find(x => x.from === path[i] && x.to === v));
    return steps.every(Boolean) ? steps : null;
  }
  const pathDelta = steps => Math.min(...steps.map(x => x.cap));
  /* 10L32: forward edges gain δ, backward edges lose δ */
  const augmentFlow = (f, steps, d) => { const g = f.slice(); steps.forEach(x => { g[x.k] += x.dir * d; }); return g; };
  /* BFS in R_f from s (10L47): the levels, and a shortest path to t if there is one */
  function residualBfs(ids, res, s = 's', t = 't') {
    const from = { [s]: null }, levels = [[s]];
    for (let cur = [s]; cur.length;) {
      const next = [];
      cur.forEach(u => ids.forEach(v => { if (!(v in from) && res.some(x => x.from === u && x.to === v)) { from[v] = u; next.push(v); } }));
      if (next.length) levels.push(next);
      cur = next;
    }
    const reach = levels.flat();
    if (!(t in from)) return { levels, reach, path: null };
    const path = [t]; while (from[path[0]] != null) path.unshift(from[path[0]]);
    return { levels, reach, path };
  }
  /* Every simple s-t path of R_f (the graphs here are small) */
  function residualPaths(res, s = 's', t = 't') {
    const out = [];
    (function go(p) { const u = p[p.length - 1]; if (u === t) { out.push(p); return; } res.filter(x => x.from === u && !p.includes(x.to)).forEach(x => go([...p, x.to])); })([s]);
    return out;
  }
  /* 10L48: a path with the largest δ (ties: fewer edges, then the first one found) */
  function widestPath(res, s = 's', t = 't') {
    return residualPaths(res, s, t).map(path => ({ path, d: pathDelta(residualPath(res, path)) })).sort((a, b) => b.d - a.d || a.path.length - b.path.length)[0] || null;
  }
  /* 10L35: Ford-Fulkerson. rule: 'given' (the slides' paths, in order), 'bfs' (10L47), 'widest' (10L48).
     When the given paths run out, it goes on with BFS paths. */
  function fordFulkerson(ids, edges, cap, { rule = 'given', paths = [], start, s = 's', t = 't' } = {}) {
    let f = start ? start.slice() : edges.map(() => 0);
    const steps = [];
    for (;;) {
      const res = residual(edges, cap, f), bfs = residualBfs(ids, res, s, t);
      if (!bfs.path) return { steps, f, res, S: ids.filter(v => bfs.reach.includes(v)), levels: bfs.levels, value: flowValue(edges, f, s) };
      const given = rule === 'given' && paths[steps.length];
      const path = given || (rule === 'widest' ? widestPath(res, s, t).path : bfs.path), on = residualPath(res, path);
      if (!on) throw new Error(`${path.join('-')} is not a path of the residual graph`);
      const d = pathDelta(on), next = augmentFlow(f, on, d);
      steps.push({ f, res, path, on, d, next, levels: bfs.levels, value: flowValue(edges, next, s) });
      f = next;
    }
  }
  /* 10R11: is edge e in some MST? Keep only the edges lighter than w(e); YES iff its ends are not connected */
  function inSomeMst(ids, wedges, k) {
    const [a, b, w] = wedges[k], comps = lightComponents(ids, wedges, w), comp = comps.find(c => c.includes(a));
    return { comps, comp, answer: !comp.includes(b) };
  }

  /* ------------------------------------------------------------------------
     Week 11: flow applications. Capacities may be Infinity (11L42, 11R12, 11R23).
     ------------------------------------------------------------------------ */
  /* 11L31: M (edge indices) is a matching iff every vertex has degree 0 or 1 in (V,M).
     over = the vertices with a larger degree; free = the edges that could still be added */
  function matchingCheck(ids, edges, M) {
    const deg = Object.fromEntries(ids.map(v => [v, 0]));
    M.forEach(k => edges[k].forEach(v => { deg[v]++; }));
    const over = ids.filter(v => deg[v] > 1), free = edges.map((e, k) => k).filter(k => !M.includes(k) && edges[k].every(v => deg[v] === 0));
    return { ok: !over.length, over, free, maximal: !over.length && !free.length };
  }
  /* 11L34: the largest matching, by trying every subset of the edges */
  function maxMatchingBrute(ids, edges) {
    let best = [];
    for (let m = 0; m < 1 << edges.length; m++) {
      const M = edges.map((e, k) => k).filter(k => m >> k & 1);
      if (M.length > best.length && matchingCheck(ids, edges, M).ok) best = M;
    }
    return best;
  }
  /* 11R17, 11R28: BFS from t on R_f with reversed edges: the vertices with a path to t */
  function residualToT(ids, res, t = 't') {
    return residualBfs(ids, res.map(x => ({ ...x, from: x.to, to: x.from })), t, null).reach;
  }
  /* 11R17: S = reachable from s, T = reaches t in the last R_f; the edges from S to T are upward critical */
  function upwardCritical(ids, edges, cap, s = 's', t = 't') {
    const run = fordFulkerson(ids, edges, cap, { rule: 'bfs', s, t }), T = residualToT(ids, run.res, t);
    return { run, S: run.S, T: ids.filter(v => T.includes(v)), critical: edges.map((e, k) => k).filter(k => run.S.includes(edges[k][0]) && T.includes(edges[k][1])) };
  }
  /* 11R16: the naive way. The max flow after adding 1 to the capacity of each edge alone */
  function raiseEach(ids, edges, cap, s = 's', t = 't') {
    const best = c => fordFulkerson(ids, edges, c, { rule: 'bfs', s, t }).value, base = best(cap);
    return { base, after: edges.map((e, k) => best(cap.map((c, j) => c + (j === k ? 1 : 0)))) };
  }
  /* 11L50, 11R21: a path from a vertex of `from` to a vertex of `to` without the removed edges, or null */
  function pathWithout(edges, removed, from, to) {
    const prev = Object.fromEntries(from.map(v => [v, null])), q = from.slice();
    while (q.length) {
      const u = q.shift();
      if (to.includes(u)) { const path = [u]; while (prev[path[0]] != null) path.unshift(prev[path[0]]); return path; }
      edges.forEach(([a, b], k) => { if (a === u && !removed.includes(k) && !(b in prev)) { prev[b] = u; q.push(b); } });
    }
    return null;
  }
  /* The fewest edges whose removal leaves no such path, by trying every subset (small graphs) */
  function separateBrute(edges, from, to) {
    let best = null;
    for (let m = 0; m < 1 << edges.length; m++) {
      const R = edges.map((e, k) => k).filter(k => m >> k & 1);
      if ((!best || R.length < best.length) && !pathWithout(edges, R, from, to)) best = R;
    }
    return best;
  }
  /* 11R23: N for the monkeys M and the bananas B; the new edges come after those of G */
  function monkeyNetwork(ids, edges, M, B) {
    return { ids: ['s', ...ids, 't'], edges: [...edges, ...M.map(v => ['s', v]), ...B.map(v => [v, 't'])], cap: [...edges.map(() => 1), ...[...M, ...B].map(() => Infinity)] };
  }
  /* 11R28: V \ (M ∪ B ∪ T), where a new monkey does not change the answer */
  function monkeySpots(ids, edges, M, B) {
    const n = monkeyNetwork(ids, edges, M, B), run = fordFulkerson(n.ids, n.edges, n.cap, { rule: 'bfs' }), T = residualToT(n.ids, run.res);
    return { value: run.value, T: ids.filter(v => T.includes(v)), spots: ids.filter(v => !M.includes(v) && !B.includes(v) && !T.includes(v)) };
  }
  /* 11L52: the most s-t paths that share no internal vertex, by trying every set of simple paths */
  function disjointBrute(edges, s = 's', t = 't') {
    const all = residualPaths(edges.map(([a, b], k) => ({ k, dir: 1, from: a, to: b, cap: 1 })), s, t);
    const go = (i, used) => (i === all.length ? [] : [go(i + 1, used), ...(all[i].slice(1, -1).some(v => used.includes(v)) ? [] : [[all[i], ...go(i + 1, [...used, ...all[i].slice(1, -1)])]])].sort((a, b) => b.length - a.length)[0]);
    return go(0, []);
  }
  /* 11R6: the capacity rounded up to a multiple of k */
  const roundUpTo = (c, k) => Math.ceil(c / k) * k;

  return {
    matchingCheck, maxMatchingBrute, residualToT, upwardCritical, raiseEach, pathWithout, separateBrute, monkeyNetwork, monkeySpots, disjointBrute, roundUpTo,
    flowCheck, flowValue, stCut, minCutBrute, residual, residualPath, pathDelta, augmentFlow, residualBfs, residualPaths, widestPath, fordFulkerson, inSomeMst,
    dufMake, dufFind, dufUnion, dufTints, kruskalDuf, mazeWalls, mazeRun, bestEdges, primRun, primPQ, lightComponents, maxWeightCount, yellowOrder, sameWeightOrder, maxSpanningBrute,
    doughnutGreedy, doughnutBest, huffmanRun, pairIsMinimal, codeCost, encodeWord, codeTree, treeShape, huffmanCanProduce, dyadicFrequencies, decodeBits,
    mstBrute, pathOver, boundedPath, cutEdges, blueRuleApplies, redRuleApplies, canColorBlue, canColorRed, kruskalRun,
    allShortestPathsST, edgeOnEveryTest, edgeOnSomeTest, edgeOnPathsBrute, edgeDecreaseTest,
    compatible, activityGreedy, activityBest, pairCost, supermarketGreedy, allPairings, cashier, fewestCoins,
    completionTimes, sptOrder, allOrders, isVertexCover, minVertexCover, treeVertexCover, gasGreedy, gasFewest,
    reverseGraph, antHill,
    bfsAllRunTrees, bfsLeafCounts, hamiltonianPathFrom, eulerPathFrom, eulerSurplus, stronglyConnected,
    sinkholeGraph, sinkholeByCopies, sinkholeBrute,
    dfsRootChildCounts, bfsTwoLeafTrees, sparseExample, restrictedPath, roundUp8, roundLastGraph, roundLastByCopies, roundLastByEdges,
    commonSources, isHappy, happyInduction,
    completeBipartite, eulerWalkCheck, upgradeGraph, upgradeByCopies, upgradeByValues, upgradeBrute,
    allListOrders, allBfsTrees, sameTree, leafGap, leavesOf, pruferCode, deBruijnSequence,
    pruferDecode, topoOrders, directedTreeStatus, mysteryRun,
    topoOrder, dagShortestPaths, dijkstraRun, bellmanFordRun, bellmanFordBestOrder, shiftWeights, allShortestPaths,
    almostValidGraph, almostValidDistances, oneNegativeEdge,
    bellmanFordDetect, bellmanFordTreeOrder, floydWarshall, gasStationsGraph, gasStationsDistances, pizzaGraph, pizzaDistances,
    taxedCost, taxGraph, taxDistances, taxNaive, taxBrute,
    bfsRun, bfsLayers, shortestPaths, pathByPi, dfsForest, findRootAlgorithm, evenGraph, evenDistances,
    leftEdges, countTopoOrders, sources, findCycle, reachability, components, bipartition,
    degrees, inOutDegrees, oddVertices, connectedExceptIsolated, eulerStatus, eulerTour,
    hamiltonianCycle, deBruijnGraph, cyclicWindows, isDeBruijn,
    pathBetween, undirectedCycle, treeStatus, rootsOf, spanningTrees, dfsRun, allDfsTrees,
    dfsTreesCompatible, hamiltonianPath,
  };
})();
