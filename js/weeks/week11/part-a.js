/* Part A: Lecture 11 entries (order is set in week.js). Writing syntax: top of js/course.js. */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);
  const init = root => window.mountFlow(root);

  E.w11Review = {
    id: 'w11-review', title: 'Review of Lecture 10: flows, cuts and Ford-Fulkerson', recap: true, slides: range('11L', 2, 7),
    html: String.raw`
<p><strong>Max flow</strong> {{11L2}} (<a href="#e-w10-problem">week 10</a>). Input: a directed [[graph]] ([[flow-network|network]]) $G$, a [[capacity]] function $c: E \to \mathbb{R}^{\ge 0}$, a specified <span class="nt">source</span> node $s$ and target node $t$. Output: a flow function $f: E \to \mathbb{R}^{\ge 0}$, where $f(e)$ is the amount of flow on [[edge]] $e$.</p>
<ul>
  <li><strong>[[flow|Legal flow]]:</strong> the edge condition, ==$0 \le f(e) \le c(e)$ for all $e$==, and the [[vertex]] condition, ==for all $v$ !!except $s, t$!!, $\sum_{e \in in(v)} f(e) = \sum_{e \in out(v)} f(e)$== {{11L2}}.</li>
  <li><strong>[[flow-value|Flow value]]</strong> {{11L2}}: $F = \sum_{e \in out(s)} f(e)$. Week 10 also subtracts the flow that enters $s$, which is 0 in this example. {{added}}</li>
  <li><strong>[[st-cut|s-t cut]] $(S, V-S)$</strong> {{11L3}}: defined by a set $S$ with $s \in S$, $t \notin S$. [[cut-out-in|out(S)]] is the set of edges $(u,v)$ with $u \in S$, $v \notin S$; $in(S)$ is the set of edges $(u,v)$ with $v \in S$, $u \notin S$.</li>
  <li><strong>Claim</strong> {{11L4}}: for any cut $S$ and legal flow $f$, ==$F = \sum_{e \in out(S)} f(e) - \sum_{e \in in(S)} f(e)$==.</li>
  <li><strong>[[cut-capacity|Capacity of a cut]]</strong> {{11L4}} $= \sum_{e \in out(S)} c(e)$. For every legal flow and every cut, ==$F \le c(S)$== {{11L5}}.</li>
  <li><strong>The [[max-flow-min-cut|max-flow min-cut theorem]]</strong> {{11L5}}: the value of a maximum flow in a network is equal to the minimum capacity of an s-t cut.</li>
</ul>
<p><strong>The example</strong> {{11L4}}: $F = 13 = 16 - 3$ and $C(S) = 17$. $S$ is green, $out(S)$ is orange and $in(S)$ is purple. {{added}}</p>
<div class="fig-center" data-net></div>
<p><strong>Finding a max flow: the [[ford-fulkerson|F&amp;F method]]</strong> {{11L6}}. Initialize the flow on all edges to 0. While there is an [[augmenting-path|augmenting path]], improve the flow along it. In every iteration {{11L7}}:</p>
<ol>
  <li>Build the [[residual-graph|residual graph]] $R_f$: an edge $u \to v$ with $f/c$ becomes $u \to v$ with $c - f$ and $v \to u$ with $f$ {{11L6}}.</li>
  <li>Find a [[path]] $p$ from $s$ to $t$ in $R_f$.</li>
  <li>$\delta$ = minimum capacity along $p$ in $R_f$.</li>
  <li>Augment $\delta$ units of flow along $p$ and update $f$.</li>
</ol>
<p>Until there is no path from $s$ to $t$ in $R_f$ {{11L7}}.</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ Slide 3 adds a condition to the definition of a cut {{added}}</span>
  <p>{{11L3}} also asks that "$s$ is a [[root]] of the graph induced by $S$": from $s$ every vertex of $S$ can be reached inside $S$. The definition of {{10L15}} has no such condition, and neither the claims nor their proofs use it. This page keeps the week 10 definition.</p>
</aside>`,
    init(root) {
      const g = Exercises.graphs['11L2'], S = ['s', 'a', 'b', 'c', 'd'], c = GraphLogic.stCut(g.edges, g.weights, g.flow, S);
      FlowView.network(root.querySelector('[data-net]'), g).show(g.flow, Object.fromEntries([...c.out.map(k => [k, 'fl-out']), ...c.in.map(k => [k, 'fl-in'])]), Object.fromEntries(S.map(v => [v, 'g3'])));
    },
  };

  E.w11FF = {
    id: 'w11-ff', title: 'A full Ford-Fulkerson run', algo: true, exercise: true, slides: range('11L', 8, 20),
    html: String.raw`
<p>The [[ford-fulkerson|Ford-Fulkerson]] algorithm on the [[flow-network|network]] of {{11L8}}, with the slides' [[augmenting-path|augmenting paths]] in their order.</p>
<div class="algo-mount sv-mount" data-fv="fordFulkerson" data-presets="11L8" data-mode="lecture"></div>
<p class="fl-key"><b class="go">Green</b>: the path. <b class="in">Dashed purple</b> in the network: flow is taken back. <b class="rev">Blue</b> in $R_f$: backward [[edge|edges]].</p>
<div class="table-wrap"><table class="model">
<thead><tr><th>Iteration</th><th>[[path|Path]] in [[residual-graph|$R_f$]]</th><th>$\delta$</th><th>[[flow-value|Flow value]] after it</th></tr></thead>
<tbody>
<tr><td>1 {{11L9}}</td><td>$s \to 2 \to 5 \to t$</td><td>8</td><td>8 {{11L10}}</td></tr>
<tr><td>2 {{11L11}}</td><td>$s \to 2 \to 3 \to 5 \to t$</td><td>2</td><td>10 {{11L12}}</td></tr>
<tr><td>3 {{11L13}}</td><td>$s \to 3 \to 5 \to 4 \to t$</td><td>6</td><td>16 {{11L14}}</td></tr>
<tr><td>4 {{11L15}}</td><td>$s \to 3 \to 2 \to 4 \to t$</td><td>2</td><td>18 {{11L16}}</td></tr>
<tr><td>5 {{11L17}}</td><td>$s \to 3 \to 5 \to 2 \to 4 \to t$</td><td>1</td><td>19 {{11L18}}</td></tr>
<tr><td>6 {{11L19}}</td><td>==No s-t path in $R_f$==</td><td></td><td></td></tr>
</tbody></table></div>
<p><strong>The end of the run</strong> {{11L20}}: the cut $S = \{s, 3\}$ has [[cut-capacity|capacity]] 19, and the flow value is 19. ==They are equal, so the flow is maximum== (<a href="#e-w10-cut-capacity">every flow is at most every cut</a>). {{added}}</p>
<p>Iterations 4 and 5 use [[backward-edge|backward edges]]: iteration 4 takes 2 units back from $(2,3)$, and iteration 5 takes 1 unit back from $(2,5)$. {{added}}</p>
<h3>Now you</h3>
<p>Other paths, and even fewer iterations, reach the same value. {{added}}</p>
<div class="ex-mount" data-ex="ffByHandL11"></div>`,
    init,
  };

  E.w11Proof = {
    id: 'w11-proof', title: 'Proof of the Ford-Fulkerson method', recap: true, slides: range('11L', 21, 24),
    html: String.raw`
<p>These slides repeat {{10L41}}–{{10L44}}. The full proofs are in week 10: <a href="#e-w10-proof-legal">the flow stays legal</a> and <a href="#e-w10-proof-max">no augmenting path means maximum</a>.</p>
<div class="box theorem">
  <span class="box-label">Claim {{11L21}}</span>
  <p>In [[ford-fulkerson|Ford-Fulkerson]], the flow after each iteration is [[flow|legal]].</p>
</div>
<p>By induction on the number of iterations {{11L21}}. <strong>[[edge|Edge]] condition:</strong> preserved by the selection of $\delta$. <strong>[[vertex|Vertex]] condition</strong> {{11L22}}: if a [[forward-edge|forward edge]] enters $v$ and a forward edge <span class="nt">leaves</span> it, both grow by $\delta$. If a forward edge enters $v$ and a [[backward-edge|backward edge]] <span class="nt">leaves</span> it, both edges enter $v$ in $G$, so $\delta$ units ==change their entry edge== and the total entering flow remains the same. The other two cases are similar.</p>
<div class="box theorem">
  <span class="box-label">Theorem {{11L23}}</span>
  <p>==A flow $f$ is maximum iff it admits no [[augmenting-path|augmenting path]].==</p>
</div>
<ul>
  <li><strong>⇒</strong> If an augmenting [[path]] exists, the flow can be improved {{11L23}}.</li>
  <li><strong>⇐</strong> Let $S$ be the vertices $v$ with an augmenting path from $s$ to $v$ {{11L24}}. Every edge of $out(S)$ is full (the flow equals the [[capacity]], $f = c$), otherwise its end would join $S$. Every edge of $in(S)$ is empty ($f = 0$), otherwise its start would join $S$. So ==the [[flow-value|value of the flow]] is the [[cut-capacity|capacity of the cut]] $(S, V-S)$==, and by the [[max-flow-min-cut|min-cut theorem]] $f$ is maximum.</li>
</ul>`,
  };

  E.w11Time = {
    id: 'w11-time', title: 'Running time, Edmonds-Karp and the widest path', recap: true, slides: range('11L', 25, 28),
    html: String.raw`
<p>These slides repeat {{10L45}}–{{10L48}}. The entries with the animations are in week 10: <a href="#e-w10-time">running time</a>, <a href="#e-w10-ek">Edmonds-Karp</a>, <a href="#e-w10-widest">the widest path</a>.</p>
<ul>
  <li><strong>Each iteration</strong> of [[ford-fulkerson|Ford-Fulkerson]] (building $R_f$ and detecting an [[augmenting-path|augmenting path]]) takes $O(|E|)$ {{11L25}}.</li>
  <li><strong>If all [[capacity|capacities]] are !!integers!!</strong> {{11L25}}, then in every iteration $\delta \ge 1$. There are at most $f^*$ iterations, where $f^*$ is the value of the maximum flow, so FF takes ==$O(|E| f^*)$==. On the example with capacities $M$ and 1, FF may alternate between $s$-$a$-$b$-$t$ and $s$-$b$-$a$-$t$.</li>
  <li><strong>If the capacities are not integers</strong> {{11L26}}: there exists a [[flow-network|flow network]] with real capacities on which Ford-Fulkerson ==does not terminate==, and the value converges to a value arbitrarily far from the max flow. A wise selection of the augmenting path solves this.</li>
  <li><strong>[[edmonds-karp|Edmonds-Karp]]</strong> {{11L27}}: search for the augmenting path with [[bfs|breadth-first search]], so it is always a ==shortest [[path]] (minimal number of [[edge|edges]])== in the [[residual-graph|residual network]]. There are $O(|V||E|)$ augmentations (proof omitted), and the complexity is ==$O(|V||E|^2)$==.</li>
  <li><strong>Greedy selection</strong> {{11L28}}: in each iteration take an augmenting path with the maximal $\delta$. It is computed in $O(|E| \log |E|)$, there are at most $O(|E| \log f^*)$ iterations (proof omitted), and the total is ==$O(|E|^2 \log |E| \log f^*)$==.</li>
</ul>`,
  };

  E.w11Summary = {
    id: 'w11-summary', title: 'Summing up: which max-flow algorithm, at what cost', slides: ['11L29'],
    html: String.raw`
<div class="table-wrap"><table class="model">
<thead><tr><th>Algorithm {{11L29}}</th><th>Time</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>[[edmonds-karp|Edmonds-Karp]] (EK)</td><td>==$O(|E|^2 |V|)$==</td><td></td></tr>
<tr><td>Any application of [[ford-fulkerson|FF]], in particular EK</td><td>==$O(f^* |E|)$==</td><td>!!If the [[capacity|capacities]] are all integers!!</td></tr>
<tr><td>Push-Relabel (Goldberg–Tarjan)</td><td>$O(|V|^3)$</td><td></td></tr>
<tr><td>Dinic</td><td>$O(|V|^2 |E|)$</td><td></td></tr>
<tr><td>Capacity Scaling</td><td>$O(|E|^2 \log U)$</td><td>$U$ is the max capacity</td></tr>
</tbody></table></div>
<p>The slide lists the last three as ==better algorithms==, without explaining them {{11L29}}. In some cases there is a tighter [[worst-case]] analysis of these algorithms for specific classes of [[graph|graphs]] (planar, [[bipartite]], etc.).</p>
<aside class="callout intuition">
  <span class="callout-title">Two bounds for the same algorithm {{added}}</span>
  <p>With integer capacities, Edmonds-Karp satisfies both of the first two bounds, so use the smaller one. In the applications below $f^*$ is small, at most about $|V|$ or $|E|$, and the bound $O(f^*|E|)$ wins.</p>
</aside>`,
  };

  E.w11Applications = {
    id: 'w11-applications', title: 'Applications of max-flow and the min-cut theorem', slides: ['11L30'],
    html: String.raw`
<p>Some applications of max-flow and the [[max-flow-min-cut|max-flow min-cut theorem]] {{11L30}}:</p>
<ul>
  <li>Network routing, bandwidth allocation</li>
  <li>[[bipartite|Bipartite]] <span class="nt">matching</span></li>
  <li>Assignments with constraints</li>
  <li>Network connectivity</li>
  <li>Image segmentation and computer vision</li>
  <li>Sports elimination</li>
  <li>Social network analysis</li>
  <li>Many many more…</li>
</ul>
<aside class="callout intuition">
  <span class="callout-title">One pattern for the rest of the week {{added}}</span>
  <p>Each application is a [[reduction]]: ==(1) build a [[flow-network|flow network]] from the problem, (2) find a maximum flow, (3) read the answer from the flow or from the min cut==. The proof always has two directions: a solution of size $k$ gives a flow of value $k$, and a flow of value $k$ gives a solution of size $k$.</p>
</aside>`,
  };

  E.w11Matching = {
    id: 'w11-matching', title: 'Matching', exercise: true, slides: ['11L31'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Definition {{11L31}}</span>
  <p>A <dfn data-term="matching">matching</dfn> in a [[graph]] $G = (V, E)$ is a subset $M$ of $E$ such that ==the [[degree]] of each [[vertex]] in $G' = (V, M)$ is 0 or 1==.</p>
</div>
<p>In other words, no two [[edge|edges]] of $M$ touch the same vertex. {{added}}</p>
<p><strong>Example</strong> {{11L31}}: $M = \{(a,d), (b,e)\}$ is a matching. $S = \{(a,d), (c,d)\}$ is not a matching. The reason: $d$ has degree 2. {{added}}</p>
<div class="ex-mount" data-ex="matchPickG"></div>
<p>The words "maximal" and "maximum" in the exercise are defined in the next entry. {{added}}</p>`,
  };

  E.w11Bipartite = {
    id: 'w11-bipartite', title: 'Bipartite matching: maximal, maximum, perfect, full', exercise: true, slides: range('11L', 32, 35),
    html: String.raw`
<p><strong>Two problems</strong> {{11L32}}:</p>
<ol>
  <li><strong>A party</strong> of a heterosexual community with $n_1$ boys and $n_2$ girls. Each boy tells the DJ the girls he is ready to dance with, and each girl tells the DJ the boys she is ready to dance with. The DJ's goal: ==as many dancing pairs as possible==.</li>
  <li><strong>Production planning:</strong> $n_2$ identical servers need to serve $n_1$ clients. For each client we are given the subset of servers that can serve it. Goal: ==serve as many clients as possible==.</li>
</ol>
<p><strong>[[graph|Graph]] representation</strong> {{11L33}}: $G = (V, E)$ with $V = V_1 \cup V_2$, $|V_1| = n_1$ (boys, clients) and $|V_2| = n_2$ (girls, servers). In the first problem $(u,v) \in E$ if $u$ is ready to dance with $v$ !!and vice versa!!. In the second, $(u,v) \in E$ if $u$ can be served by $v$. This is a [[bipartite|bipartite graph]], and ==we are looking for the largest possible [[matching]]==.</p>
<div class="box definition">
  <span class="box-label">Definitions {{11L34}}</span>
  <p><strong>Input:</strong> a bipartite graph $G = (V_1 \cup V_2, E)$. <strong>Goal:</strong> a matching of maximal size.</p>
  <ul>
    <li>A <dfn data-term="maximal-matching">maxim<strong>al</strong> matching</dfn>: ==cannot be extended==.</li>
    <li>A <dfn data-term="maximum-matching">maxim<strong>um</strong> matching</dfn>: ==the largest size==. This is our goal.</li>
  </ul>
</div>
<div class="box definition">
  <span class="box-label">Special cases {{11L35}}</span>
  <ul>
    <li>A <dfn data-term="perfect-matching">perfect matching</dfn>: $|M| = |V_1| = |V_2|$.</li>
    <li>A <dfn data-term="full-matching">full matching for $V_1$</dfn>: $|M| = |V_1| \le |V_2|$.</li>
  </ul>
</div>
<p>Load the matchings that the slides draw, and decide what each one is. {{11L34}} draws three on the same graph, and {{11L35}} draws one. The names of the [[vertex|vertices]] are added. {{added}}</p>
<div class="ex-mount" data-ex="matchPickB"></div>
<aside class="callout caution">
  <span class="callout-title">Maximal is not maximum {{added}}</span>
  <p>The middle matching of {{11L34}} has 2 [[edge|edges]] and cannot be extended, yet the graph has a matching with 3. So adding edges greedily until nothing fits is not enough.</p>
</aside>
<p>==A maximum matching in a bipartite graph can be found using flow algorithms== {{11L35}}.</p>`,
  };

  E.w11MatchingFlow = {
    id: 'w11-matching-flow', title: 'Using flow for bipartite matching', algo: true, slides: ['11L36', '11L37'],
    html: String.raw`
<p><strong>Input:</strong> a [[bipartite|bipartite graph]] $G = (V_1 \cup V_2, E)$. <strong>Output:</strong> a [[maximum-matching|maximum matching]] $M \subseteq E$ {{11L36}}.</p>
<div class="box definition">
  <span class="box-label">Algorithm {{11L36}}</span>
  <ol>
    <li>Build a [[flow-network|network]] $N = (V', E')$ with
      $$V' = V_1 \cup V_2 \cup \{s, t\}$$ $$E' = E \cup \{(s \to u) \mid \forall u \in V_1\} \cup \{(v \to t) \mid \forall v \in V_2\}.$$
      The [[edge|edges]] of $E$ are ==directed from $V_1$ to $V_2$==. ==All $e \in E'$ have the [[capacity]] $c(e) = 1$.==</li>
    <li>Find a maximum flow in $N$.</li>
    <li>$M$ = the ==saturated edges in the cut defined by $\{s\} \cup V_1$==, meaning all saturated edges crossing from $V_1$ to $V_2$.</li>
  </ol>
</div>
<p>The example is the [[graph]] and the network of {{11L37}}. The slide draws no run, so the names of the [[vertex|vertices]] and the order of the [[path|paths]] are added. After two paths the flow is the [[maximal-matching|maximal matching]] of {{11L34}}, which cannot be extended. ==The third path uses a [[backward-edge|backward edge]]: it takes one edge out of the [[matching]] and puts two in.== {{added}}</p>
<div class="algo-mount sv-mount" data-fv="flowMatching"></div>
<p class="fl-key"><b class="rev">Blue</b>: just added to $N$. <b class="go">Green</b>: carries flow, or lies on the path. <b class="in">Dashed purple</b>: flow is taken back.</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ Step 3 needs a flow of whole numbers {{added}}</span>
  <p>A maximum flow may also split a unit, for example half on $(u_3,v_1)$ and half on $(u_3,v_3)$. Then step 3 misses that pair. The slides don't mention this. It is not a problem if the flow is found with [[ford-fulkerson|Ford-Fulkerson]]: with integer capacities $\delta$ is always an integer, so ==every edge ends with flow 0 or 1==.</p>
</aside>`,
    init,
  };

  E.w11MatchingProof = {
    id: 'w11-matching-proof', title: 'Bipartite matching: proof and running time', slides: ['11L38', '11L39', '11L40'],
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Theorem {{11L38}}</span>
  <p>==$G$ includes a [[matching]] of size $k$ $\iff$ $N$ has a flow with value $k$.==</p>
</div>
<details class="proof" open><summary>Proof {{11L38}} {{11L39}}</summary>
<p><strong>(⇒)</strong> {{11L38}} Given a matching $M$ of size $k$, define $f(u,v) = 1$ for all $(u,v)$ in $M$, and for all $(s,u)$ and $(v,t)$ such that $u$ or $v$ are matched. For all other [[edge|edges]], $f = 0$. The value of $f$ is $k$: consider the cut $\{s\} \cup V_1$. And $f$ is a [[flow|legal flow]] {{11L39}}:</p>
<ul>
  <li><strong>Edge condition:</strong> all the [[capacity|capacities]] were set to 1, and the flow on each edge is either 0 or 1.</li>
  <li><strong>[[vertex|Vertex]] condition:</strong> by the definition of matching, every vertex in $V_1$ and $V_2$ has [[degree]] 0 or 1 in $M$. If $u$ is matched, the flow entering $u$ is 1 and the flow leaving $u$ is 1. If $u$ is not matched, both are 0.</li>
</ul>
<p><strong>(⇐)</strong> Similar {{11L38}}: based on the capacities of the edges $(s,u)$, $(v,t)$, and the fact that $f$ is legal.</p>
</details>
<p><strong>The second direction, written out</strong> {{added}}: take a flow of value $k$ with 0 or 1 on every edge, and let $M$ be the edges from $V_1$ to $V_2$ with flow 1. At most 1 unit enters each $u \in V_1$, because $c(s,u) = 1$, so at most one edge of $M$ <span class="nt">leaves</span> $u$. At most 1 unit <span class="nt">leaves</span> each $v \in V_2$, because $c(v,t) = 1$, so at most one edge of $M$ enters $v$. So $M$ is a matching, and measuring the [[flow-value|flow value]] at the [[st-cut|cut]] $\{s\} \cup V_1$ gives $|M| = k$.</p>
<p><strong>Time complexity</strong> {{11L40}}: the value of the max-flow is at most $\min(|V_1|, |V_2|) = O(|V|)$. Since all capacities are integers, any application of the [[ford-fulkerson|F&amp;F algorithm]] takes ==$O(|E||V|)$==.</p>`,
  };

  E.w11Video = {
    id: 'w11-video', title: 'Video on demand', algo: true, slides: ['11L41', '11L42'],
    html: String.raw`
<p><strong>The problem</strong> {{11L41}}:</p>
<ul>
  <li>$m$ storage devices (e.g., disks). The $i$-th disk can support ==$b_i$ simultaneous streams==.</li>
  <li>$k$ movies, with one copy of each on some of the disks. This assignment is given as input.</li>
  <li>Given a set of $R$ movie requests (==$r_j$ requests to movie $j$==), how would you assign the requests to disks so that no disk is assigned more than $b_i$ requests and the ==maximum number of requests is served==?</li>
</ul>
<div class="box definition">
  <span class="box-label">The network {{11L42}}</span>
  <ul>
    <li>$s \to$ movie $j$, with [[capacity]] $c(e) = r_j$.</li>
    <li>movie $j \to$ disk $i$, if there is a copy of movie $j$ on disk $i$, with ==$c(e) = \infty$==.</li>
    <li>disk $i \to t$, with $c(e) = b_i$.</li>
  </ul>
</div>
<div class="box theorem">
  <span class="box-label">Claim {{11L42}}</span>
  <p>There is a flow of value $k$ if and only if there is an assignment that satisfies $k$ clients.</p>
</div>
<p>It generalizes <a href="#e-w11-matching-flow">matching</a> in a [[bipartite]] graph ([[matching]]): there every client asks once and every server serves once, so all the capacities were 1. {{added}}</p>
<p>The [[graph]] below is the one of {{11L42}}. The slide gives only the letters $r_j$ and $b_i$, so the numbers and the names $M_j$, $D_i$ are added: $r = (3,2,4,2)$ and $b = (2,3,3,2)$. The slide has no pseudo-code, so the code panel shows its <span class="nt">labels</span> and its claim. {{added}}</p>
<div class="algo-mount sv-mount" data-fv="flowVideo"></div>
<p class="fl-key"><b class="rev">Blue</b>: just added to $N$. <b class="go">Green</b>: carries flow, or lies on the [[path]]. <b class="in">Dashed purple</b>: flow is taken back. <b class="out">Orange</b>: a full disk.</p>
<p>A flow of value $k$ is again read with whole numbers: one unit is one request. {{added}}</p>`,
    init,
  };

  E.w11Others = {
    id: 'w11-others', title: 'Other network flow problems', slides: ['11L43', '11L44'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">1. <dfn data-term="min-cost-flow">Min-cost max-flow</dfn> {{11L43}}</span>
  <p><strong>Input:</strong> a [[flow-network|network]] $G$ where each [[edge]] has a [[capacity]] $c(e)$ and ==a cost $cost(e)$==. <strong>Goal:</strong> a maximum flow ==of minimum cost==. The cost of a flow is $$\sum_{f(e) > 0} cost(e) \cdot f(e).$$ Out of all the maximum flows, which has minimal cost?</p>
</div>
<div class="box definition">
  <span class="box-label">2. <dfn data-term="multi-commodity">Multi-commodity flow</dfn> {{11L43}}</span>
  <p>==Multiple commodities (flow demands)== between different <span class="nt">source</span> and sink [[vertex|nodes]]. The solvability depends on the ability to split the flow on an edge among different commodities.</p>
</div>
<div class="box definition">
  <span class="box-label">3. Max-flow with lower bounds on flow {{11L44}}</span>
  <p>For each $(v,w)$: ==$0 \le lb(v,w) \le f(v,w) \le c(v,w)$==. !!Not always possible!!.</p>
</div>
<p>The slide's example {{11L44}} is $s \to v \to t$ with the bounds $(5,10)$ on $(s,v)$ and $(2,4)$ on $(v,t)$. At least 5 units must enter $v$ and at most 4 can leave it, so no [[flow|legal flow]] exists. {{added}}</p>
<div class="box definition">
  <span class="box-label">4. Minimum flow {{11L44}}</span>
  <p>Send the ==minimum== amount of flow from <span class="nt">source</span> to sink, while satisfying certain lower and upper bounds on the flow on each edge.</p>
</div>`,
  };

  E.w11Value = {
    id: 'w11-value', title: 'Sample problem 1: a flow having a specific value', algo: true, slides: ['11L45', '11L46', '11L47'],
    html: String.raw`
<p>The lecture ends with three sample problems {{11L45}}: a flow having a specific value, network connectivity, and disjoint [[path|paths]].</p>
<p><strong>Problem</strong> {{11L46}}. Given a [[flow-network|flow network]] $G$ and a value $B \ge 0$, suggest an algorithm that returns a flow whose value is ==exactly $B$==, or announces that such a flow does not exist.</p>
<div class="box definition">
  <span class="box-label">Solution {{11L46}}</span>
  <ol>
    <li>Given $G$, build a flow network $G'$: $V' = V \cup \{t'\}$, $E' = E \cup \{(t, t')\}$. ==The new [[edge]] has [[capacity]] $B$.==</li>
    <li>Find a max-flow in $G'$ with $t'$ as target.</li>
    <li>If $F = B$, return the flow on $E$, else "no flow of value $B$ exists".</li>
  </ol>
</div>
<p>The slides have no example. The runs below use the network of {{11L8}}, whose maximum flow is 19, with $B = 12$ and $B = 25$. Everything that reaches $t'$ must pass through $(t,t')$, so no flow in $G'$ exceeds $B$. {{added}}</p>
<div class="algo-mount sv-mount" data-fv="flowOfValue"></div>
<div class="box theorem">
  <span class="box-label">Claim {{11L47}}</span>
  <p>The max flow in $G'$ is $B$ $\iff$ $G$ has a flow whose value is $B$.</p>
</div>
<details class="proof" open><summary>Proof {{11L47}}</summary>
<p><strong>⇒</strong> The edge $(t,t')$ is saturated, the flow in $G$ is [[flow|legal]], and by the [[vertex]] condition on node $t$ (in $G'$) its value is $B$.</p>
<p><strong>⇐</strong> Let $f$ be a valid flow in $G$ whose value is $B$. Set $f(t,t') = B$ in $G'$. The vertex condition on node $t$ is fulfilled. $f$ is a max-flow since ==the [[cut|cut induced by]] $V' - \{t'\}$ is saturated==.</p>
</details>
<p>In $G$ the vertex $t$ was the target, so no condition held there. In $G'$ it is an ordinary vertex. {{added}}</p>`,
    init,
  };

  E.w11Connectivity = {
    id: 'w11-connectivity', title: 'Sample problem 2: network connectivity', algo: true, exercise: true, slides: ['11L48', '11L49', '11L50'],
    html: String.raw`
<p><strong>Problem</strong> {{11L48}}. Let $G$ be a [[directed-graph|directed graph]] representing a communication network, and let $u, v$ be two [[vertex|vertices]] in $G$. You want to disable the communication from $u$ to $v$. Suggest an efficient algorithm for detecting a ==minimum size set of [[edge|edges]]== such that if these edges are removed, there is no [[path]] from $u$ to $v$.</p>
<p>The slides draw no [[graph]] for it. This is the graph of {{11L52}}, with $s$ and $t$ called $u$ and $v$. {{added}}</p>
<div class="ex-mount" data-ex="separateUV"></div>
<div class="box definition">
  <span class="box-label">Solution {{11L49}}</span>
  <p>Consider $G$ as a [[flow-network|flow network]]. For all $e$, set ==$c(e) = 1$==. Compute a max-flow from $u$ (<span class="nt">source</span>) to $v$ (target). ==Return the edges of a min-cut.==</p>
</div>
<div class="algo-mount sv-mount" data-fv="flowConnectivity"></div>
<p class="fl-key"><b class="go">Green</b>: the path. <b class="out">Orange</b>: the min-cut.</p>
<div class="box theorem">
  <span class="box-label">Claim {{11L50}}</span>
  <p>Let $S$ be a $u$-$v$ [[st-cut|cut]]. If we remove from the graph the edges of [[cut-out-in|out(S)]], then there is no path from $u$ to $v$.</p>
</div>
<details class="proof" open><summary>Proof {{11L50}}</summary>
<p>Since $u \in S$ and $v \notin S$, ==every $u$-$v$ path includes at least one edge in $out(S)$==. So at least one edge is removed from any $u$-$v$ path.</p>
<p>We must remove the edges of $out(S)$ for some $u$-$v$ cut $S$ in order to separate $v$ from $u$, and all edges have the same unit [[capacity]]. So a min-cut in the network corresponds to a set of edges of minimal size that should be removed.</p>
</details>
<p><strong>Why "must"?</strong> {{added}} After any removal that works, let $S$ be the vertices that $u$ still reaches. Then $u \in S$, $v \notin S$, and every edge of $out(S)$ was removed.</p>
<p><strong>Time complexity</strong> {{11L49}}: the [[flow-value|value of the flow]] is bounded by [[out-degree|out-degree(u)]], which is $O(|V|)$. Therefore [[edmonds-karp|Edmonds-Karp]] takes ==$O(|E||V|)$==.</p>`,
    init,
  };

  E.w11Disjoint = {
    id: 'w11-disjoint', title: 'Sample problem 3: vertex-disjoint paths', exercise: true, slides: ['11L51', '11L52'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Definition {{11L52}}</span>
  <p>Given a [[directed-graph|directed graph]], two [[path|paths]] $p_1, p_2$ from $s$ to $t$ are <dfn data-term="vertex-disjoint">vertex-disjoint</dfn> if ==they don't share any !!internal!! [[vertex]]==: they only share $s$ and $t$.</p>
</div>
<p><strong>Problem</strong> {{11L52}}. Let $G = (V,E)$ be a directed unweighted [[graph]], and let $s, t$ be two vertices in $V$. Suggest an algorithm that returns the ==maximal number of vertex-disjoint paths== between $s$ and $t$. {{11L51}} states the same in Hebrew.</p>
<p><strong>Example</strong> {{11L52}}: $s$-$a$-$c$-$t$ and $s$-$b$-$t$. Find them yourself, or another pair:</p>
<div class="ex-mount" data-ex="disjointPickL"></div>
<p>Starting with $s$-$b$-$a$-$t$ is a mistake: it uses both $a$ and $b$, and every [[edge]] that <span class="nt">leaves</span> $s$ goes to one of them, so no second path fits. {{added}}</p>`,
  };

  E.w11DisjointFlow = {
    id: 'w11-disjoint-flow', title: 'Vertex-disjoint paths: split every vertex', algo: true, slides: ['11L53'],
    html: String.raw`
<p>Flow with [[capacity]] 1 on the [[edge|edges]] would stop two [[path|paths]] from sharing an edge, but not from sharing a [[vertex]]. ==So put a capacity on the vertex: split $v$ into $v_{in}$ and $v_{out}$, joined by one edge of capacity 1.== {{added}}</p>
<div class="box definition">
  <span class="box-label">Solution {{11L53}}</span>
  <p>Given $G$:</p>
  <ol>
    <li>Build a [[flow-network|flow network]] $N = (V', E')$ with vertices $\{s, t\} \cup \{v_{in}, v_{out} \mid v \in V\}$ and edges
      <ul>
        <li>$(s, v_{in})$ for every $(s,v) \in E$,</li>
        <li>$(v_{out}, u_{in})$ for every $(v,u) \in E$,</li>
        <li>$(v_{out}, t)$ for every $(v,t) \in E$,</li>
        <li>==$(v_{in}, v_{out})$ for every $v \in V$.==</li>
      </ul>
      For every edge set $c(e) = 1$.</li>
    <li>Find a max-flow in $N$.</li>
    <li>Return $F$.</li>
  </ol>
</div>
<div class="algo-mount sv-mount" data-fv="flowDisjoint"></div>
<p class="fl-key"><b class="rev">Blue</b>: just added to $N$. <b class="go">Green</b>: carries flow, or lies on the path.</p>
<div class="box theorem">
  <span class="box-label">Claim {{11L53}}</span>
  <p>There is a flow of value $F$ in $N$ if and only if $G$ includes $F$ [[vertex-disjoint|vertex-disjoint]] paths.</p>
</div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Two gaps in the construction {{added}}</span>
  <ul>
    <li>{{11L53}} writes $v \in V$, but only the ==inner== vertices are split, $v \in V \setminus \{s,t\}$. The slide's own drawing has no $s_{in}$ or $t_{out}$. It also names the new sets $V$ and $E$ where it means $V'$ and $E'$.</li>
    <li>If $G$ has the edge $(s,t)$, the construction loses it. The path $s$-$t$ has no internal vertex, so it is disjoint from every other path. Add the edge $(s,t)$ to $N$ with capacity 1.</li>
  </ul>
</aside>`,
    init,
  };

  E.w11DisjointProof = {
    id: 'w11-disjoint-proof', title: 'Vertex-disjoint paths: proof and running time', slides: ['11L54', '11L55', '11L56'],
    html: String.raw`
<p>We prove the claim: there is a flow of value $F$ in $N$ iff $G$ includes $F$ [[vertex-disjoint|vertex-disjoint]] [[path|paths]].</p>
<details class="proof" open><summary>1. From paths to a flow {{11L54}}</summary>
<p>Given $F$ vertex-disjoint paths in $G$, route one unit of flow along every corresponding path in $N$. Let $s, v_1, v_2, \dots, v_k, t$ be a path. Set $f(e) = 1$ for every [[edge]] in the path $$s - v_1^{in} - v_1^{out} - v_2^{in} - v_2^{out} - \dots - v_k^{out} - t.$$ The construction of $N$ guarantees that all these edges exist. Since the paths are ==vertex-disjoint in $G$, they must be edge-disjoint in $N$==.</p>
<p><strong>The flow is [[flow|legal]].</strong> The edge condition holds because on every edge the flow is either 0 or 1. The [[vertex]] condition holds: if $v$ participates in a path, then the flow into $v$ = the flow out of $v$ = 1, and if it does not, both are 0.</p>
</details>
<details class="proof" open><summary>2. From a flow to paths {{11L55}}</summary>
<p>Given a flow $F$ in $N$, it is possible to ==disassemble the flow into disjoint $s$-$t$ paths==. The flow along every such path is 1, because this is the flow along all edges. ==The [[capacity]] of 1 on the edges $(v_{in}, v_{out})$ guarantees that $v$ participates in at most one path.== So the resulting paths correspond to disjoint paths in $G$.</p>
<p>Formally, for every path $s - v_1^{in} - v_1^{out} - \dots - v_k^{out} - t$ along which one flow unit is routed, add the path $s$-$v_1$, $v_2, \dots, v_k$-$t$ to the solution.</p>
<p>In particular, a max-flow corresponds to the maximal number of vertex-disjoint paths.</p>
</details>
<aside class="callout caution">
  <span class="callout-title">⚠️ "The flow along all edges is 1" {{added}}</span>
  <p>{{11L55}} assumes that every edge carries 0 or 1. As in <a href="#e-w11-matching-flow">matching</a> in a [[bipartite]] [[graph]] ([[matching]]), this is true for a flow found by [[ford-fulkerson|Ford-Fulkerson]], because the capacities are integers.</p>
</aside>
<p><strong>Time complexity</strong> {{11L56}}:</p>
<ul>
  <li>Constructing $N$: $O(|V| + |E|)$.</li>
  <li>$|V'| \le 2|V| = O(|V|)$ and $|E'| = |E| + |V| = O(|E|)$, assuming $G$ is [[connected]]. Otherwise, leave only the [[connected-component|connected component]] of $s, t$.</li>
  <li>The max-flow has value ==at most $|V|$==, since every path includes at least one unique vertex. Therefore the F&amp;F algorithm has at most $|V|$ iterations.</li>
  <li>Total: $O(|V||E'|) =$ ==$O(|V||E|)$==.</li>
</ul>`,
  };
})();
