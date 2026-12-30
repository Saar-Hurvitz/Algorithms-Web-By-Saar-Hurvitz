/* Part A: Lecture 10 entries (order is set in week.js). Writing syntax: top of js/course.js. */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);
  /* The flow animations use FlowView; the entry says which generator, network and mode */
  const mountFlow = root => root.querySelectorAll('[data-fv]').forEach(m => FlowView.mount(m, Algorithms[m.dataset.fv], { presets: m.dataset.presets, preset: m.dataset.preset, mode: m.dataset.mode }));
  window.mountFlow = mountFlow;

  E.w10Review = {
    id: 'w10-review', title: 'Review of Lecture 9: MST, Kruskal and Prim', recap: true, slides: range('10L', 2, 5),
    html: String.raw`
<p><strong>[[mst|Minimum spanning tree]]</strong> {{10L2}} (<a href="#e-w8-mst">week 8</a>). Input: an [[undirected-graph|undirected]] [[connected|connected graph]] $G = (V, E)$ and a cost function $C: E \to \mathbb{R}^+$. Output: a [[spanning-tree|spanning tree]] $T$ with minimum total cost, $\sum_{e \in T} c(e)$.</p>
<ul>
  <li><strong>The [[blue-rule|blue rule]]:</strong> find a [[cut]] with ==no blue [[edge]]==. Color blue the ==cheapest black edge== in the cut.</li>
  <li><strong>The [[red-rule|red rule]]:</strong> find a [[cycle]] with ==no red edge==. Color red the ==most expensive black edge== in the cycle.</li>
  <li><strong>General method:</strong> color edges by applying the rules, until $n - 1$ edges are blue.</li>
</ul>
<p><strong>[[kruskal|Kruskal's algorithm]]</strong> {{10L3}} (<a href="#e-w9-kruskal-duf">week 9</a>): sort the edges by increasing cost, start with $T = \emptyset$, consider the edges in the sorted order, and add $e$ to $T$ if it does not close a cycle. Implementation with [[duf|Disjoint Union/Find]]: every [[connected-component|connected component]] in $T$ is a set, and ==an edge closes a cycle iff its endpoints belong to the same set==. Time complexity: $O(m \log m)$.</p>
<p><strong>[[prim|Prim's algorithm]]</strong> {{10L4}} (<a href="#e-w9-prim">week 9</a>):</p>
<ul>
  <li>$n - 1$ applications of the blue rule. The [[tree]] is built by ==growing one component==.</li>
  <li>In each iteration, the set $U$ defining the cut is the set of [[vertex|vertices]] already in the tree.</li>
  <li>To identify the cheapest edge in the cut, every node in $V - U$ keeps its [[best-edge-array|best edge]] to the tree (if it exists). The costs of these edges are kept in a [[priority-queue|priority queue]].</li>
  <li>Time complexity: $O(m \log n)$, or $O(m + n \log n)$ using [[fibonacci-heap|Fibonacci heaps]].</li>
</ul>
<p>For every $v$ in $V - U$ there may be several edges in the [[cut|cut induced by]] $U$; ==only the cheapest among them is kept in the priority queue== {{10L5}}. In the drawing, $v_1$ has edges of cost 5, 8 and 6 and keeps 5; $v_2$ has 12 and 15 and keeps 12.</p>`,
  };

  E.w10Property = {
    id: 'w10-property', title: 'An important property of MST (sample problem 1)', recap: true, slides: ['10L6'],
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Property {{10L6}}</span>
  <p>For ==!!any!! value $C$==, and any two [[vertex|vertices]] $a, b$: if the [[undirected-graph|graph]] includes a [[path]] connecting $a$ and $b$ whose [[edge|edges]] are all of cost ==at most $C$==, then in ==!!every!! [[mst|MST]]==, $a$ and $b$ are connected by a path whose edges are all of cost at most $C$.</p>
</div>
<p><strong>Proof idea</strong> {{10L6}}: we showed that $a$ and $b$ belong to the same [[connected-component|connected component]] after [[kruskal|Kruskal]] considers all edges of cost at most $C$.</p>
<h3>An example {{added}}</h3>
<p>The [[graph]] of week 9 {{9L8}} has exactly two MSTs. Take $a = 2$, $b = 4$ and $C = 4$. In the graph, 2-3-4 costs 3 and 4, so it is a path within $C$. ==The edge (3,4) is in neither MST, and still both MSTs join 2 and 4 within $C$==, each by its own path. {{added}}</p>
<div class="ex-mount" data-ex="mstProperty"></div>
<p>This is <a href="#e-w9-sample1">sample problem 1 of week 9</a>, which has the full proof and an exercise. There "cheap" meant less than 10; here the bound is any $C$. The same proof works for "at most $C$" and for "less than $C$". {{added}}</p>`,
  };

  E.w10Sample2 = {
    id: 'w10-sample2', title: 'Sample problem 2: the number of edges of weight α', recap: true, slides: range('10L', 7, 10),
    html: String.raw`
<p>The same problem and solution as <a href="#e-w9-sample2">week 9, sample problem 2</a>, which has the animation and an exercise.</p>
<p><strong>The problem</strong> {{10L7}}. Given is an undirected [[connected|connected graph]] $G = (V, E)$ with positive [[edge]] weights. $\alpha$ is the ==maximal cost of an edge==: $w(e) \le \alpha$ for every $e \in E$, and $w(e) = \alpha$ for at least one edge. Does every [[mst|MST]] of $G$ include the same number of edges of weight $\alpha$? If yes, give an algorithm, as efficient as you can, that returns this number. If no, give a counter example.</p>
<p><strong>Yes.</strong> Algorithm {{10L8}}:</p>
<ol>
  <li>Remove from the [[graph]] the edges of weight $\alpha$.</li>
  <li>Use [[dfs|DFS]] or [[bfs|BFS]] to count the number, $x$, of [[connected-component|connected components]] in the resulting graph: loop through the vertices, start a new search at every [[vertex]] that is not marked yet, and increase $x$ by 1 each time.</li>
  <li>==Return $x - 1$==.</li>
</ol>
<p><strong>Correctness</strong> {{10L9}}: run [[kruskal|Kruskal]] and stop after all edges of weight less than $\alpha$ were considered. The number of [[duf|Union/Find]] sets is $x$, because any two vertices connected by edges lighter than $\alpha$ are in the same component (by <a href="#e-w10-property">sample problem 1</a>). These components are the same for any run of Kruskal, and therefore for any MST. At the end there is a single component, so ==$x - 1$ edges of weight $\alpha$ must be added==.</p>
<p><strong>Complexity</strong> {{10L10}}, with [[adjacency-list|adjacency lists]]: step 1 scans the lists, $O(|E|)$; step 2 is a DFS or BFS with marking, $O(|E|)$; step 3 is $O(1)$. All together ==$O(|E|)$==.</p>
<h3>An example {{added}}</h3>
<p>This [[graph]] has $\alpha = 9$, on five edges. Without them there are $x = 3$ components, so every MST takes $x - 1 = 2$ edges of weight 9. There are five MSTs. ==They take different edges of weight 9, but always exactly two of them.== {{added}}</p>
<div class="ex-mount" data-ex="sameAlphaCount"></div>`,
  };

  E.w10Problem = {
    id: 'w10-problem', title: 'The maximum flow problem', slides: ['10L12', '10L13'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Maximum flow {{10L12}}</span>
  <p><strong>Input:</strong></p>
  <ol>
    <li>A [[directed-graph|directed graph]] (<dfn data-term="flow-network">network</dfn>) $G = (V, E)$.</li>
    <li>A function $c: E \to \mathbb{R}^{\ge 0}$. $c(e)$ is the <dfn data-term="capacity">capacity</dfn> of [[edge]] $e$.</li>
    <li>A specified <span class="nt">source</span> node $s$ and target node $t$.</li>
  </ol>
  <p><strong>Output:</strong> a flow function $f: E \to \mathbb{R}^{\ge 0}$, where $f(e)$ is the amount of flow on edge $e$.</p>
  <p><strong>Goal:</strong> ==maximize the flow routed from $s$ to $t$==.</p>
</div>
<aside class="callout intuition">
  <span class="callout-title">Think of pipes {{added}}</span>
  <p>Each edge is a one-way pipe, and its capacity is how much water per second fits. Water enters the system at $s$ and <span class="nt">leaves</span> it at $t$. How much can go through?</p>
</aside>
<p>Here "source" only means the given vertex $s$. In the [[topo-sort|topological sort]] of week 1, a [[source]] was a vertex with [[in-degree]] 0. {{added}}</p>
<div class="box definition">
  <span class="box-label">in(v) and out(v) {{10L13}}</span>
  <p>For a [[vertex]] $v$, let <dfn data-term="in-out">$in(v)$</dfn> be the ==set of edges entering $v$==, and let $out(v)$ be the ==set of edges leaving $v$==.</p>
</div>
<div class="fig-center" data-net="10L12"></div>
<p>On the [[graph]] of {{10L13}} (the network above):</p>
<ul>
  <li>$in(a) = \{(s,a)\}$, $out(a) = \{(a,b),(a,d)\}$</li>
  <li>$in(d) = \{(a,d),(c,d),(f,d)\}$, $out(d) = \{(d,t)\}$</li>
  <li>$in(s) = \emptyset$, $out(s) = \{(s,a),(s,c),(s,e)\}$</li>
</ul>
<p>The numbers are the capacities of {{10L12}}. That slide does not name the inner vertices, so the names are those of {{10L13}}, which draws the same graph. The entries below use them too. {{added}}</p>`,
    init(root) { FlowView.network(root.querySelector('[data-net]'), Exercises.graphs['10L12']).show(null); },
  };

  E.w10Legal = {
    id: 'w10-legal', title: 'A legal flow: the edge and vertex conditions', exercise: true, slides: ['10L14'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">A <dfn data-term="flow">legal flow</dfn> function {{10L14}}</span>
  <ul>
    <li><strong>Edge condition:</strong> ==$0 \le f(u,v) \le c(u,v)$==. The flow through an [[edge]] cannot exceed the [[capacity]] of the edge.</li>
    <li><strong>Vertex condition:</strong> for all $v$ !!except $s, t$!!, $$\sum_{e \in in(v)} f(e) = \sum_{e \in out(v)} f(e).$$ ==The total flow entering a [[vertex]] is equal to the total flow exiting it== (see [[in-out|in(v), out(v)]]).</li>
  </ul>
</div>
<p><strong>Notation on edges:</strong> $f(e)/c(e)$ {{10L14}}. So 3/7 means that 3 units flow on an edge with capacity 7.</p>
<p>In the legal flow of {{10L14}}, 7 units enter $d$ (2 + 2 + 3) and 7 leave it. {{added}}</p>
<div class="ex-mount" data-ex="flowLegalL"></div>`,
  };

  E.w10Cut = {
    id: 'w10-cut', title: 's-t cuts, out(S) and in(S)', slides: ['10L15', '10L16'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">s-t cut in a directed network {{10L15}}</span>
  <p>An <dfn data-term="st-cut">s-t cut</dfn> $(S, V \setminus S)$ is a partition of the [[vertex|vertices]], such that: (i) !!the <span class="nt">source</span> $s$ is in $S$!!, (ii) !!the target $t$ is not in $S$!!.</p>
  <p>The [[cut-edges]] are the edges $(u,v)$ such that $u \in S$ and $v \notin S$, or $v \in S$ and $u \notin S$. We say that these edges ==cross the cut==.</p>
  <ul>
    <li><dfn data-term="cut-out-in">$out(S)$</dfn>: edges crossing the cut ==from $S$ to $V \setminus S$==.</li>
    <li>$in(S)$: edges crossing the cut ==from $V \setminus S$ to $S$==.</li>
  </ul>
</div>
<p>In the [[cut|cuts]] of week 8 the [[graph]] was undirected, so an [[edge]] just crossed or did not. Here the direction matters. {{added}}</p>
<p><strong>Example</strong> {{10L16}}. $S$ is the set of the marked vertices, $\{s, c, d, e\}$. The edges of $out(S)$ are orange and those of $in(S)$ are purple, as on the slide.</p>
<div class="fig-center" data-net="10L12"></div>
<p>The total [[capacity]] of the edges in $out(S)$ is ==18== {{10L16}}: $5 + 7 + 1 + 5$, on $(s,a)$, $(d,t)$, $(c,f)$, $(e,f)$. The purple edges $(a,d)$ and $(f,d)$ are not counted. {{added}}</p>`,
    init(root) {
      const g = Exercises.graphs['10L12'], S = ['s', 'c', 'd', 'e'], c = GraphLogic.stCut(g.edges, g.weights, null, S);
      FlowView.network(root.querySelector('[data-net]'), g).show(null, Object.fromEntries([...c.out.map(k => [k, 'fl-out']), ...c.in.map(k => [k, 'fl-in'])]), Object.fromEntries(S.map(v => [v, 'g3'])));
    },
  };

  E.w10Value = {
    id: 'w10-value', title: 'The value of a flow, measured at any cut', exercise: true, slides: ['10L17', '10L18'],
    html: String.raw`
<p>A [[flow|flow function]] $f$ is an assignment of a real number $f(e)$ to each [[edge]] $e$ such that the edge and [[vertex]] conditions hold for all the vertices/edges {{10L17}}.</p>
<div class="box definition">
  <span class="box-label">Definition {{10L17}}</span>
  <p>The <dfn data-term="flow-value">value of the flow</dfn> is $$F = \sum_{e \in out(s)} f(e) - \sum_{e \in in(s)} f(e).$$</p>
</div>
<div class="box theorem">
  <span class="box-label">Claim {{10L17}}</span>
  <p>For ==!!any!! [[st-cut|s-t cut]] $(S, V \setminus S)$==: $$F = \sum_{e \in out(S)} f(e) - \sum_{e \in in(S)} f(e).$$</p>
  <p>In particular, for $S = V \setminus \{t\}$: $$F = \sum_{e \in in(t)} f(e) - \sum_{e \in out(t)} f(e),$$ so ==the flow leaving $s$ = the flow entering $t$==.</p>
</div>
<p>The flow entering $s$ or leaving $t$ is usually 0 {{10L17}}. The proof is in the next entry.</p>
<p><strong>Example of the claim</strong> {{10L18}}. $F = 5 + 3 + 5 = 13$. Two cuts of the same flow, with [[cut-out-in|out(S) and in(S)]]:</p>
<div class="table-wrap"><table class="model">
<thead><tr><th>$S$ {{added}}</th><th>Flow on $out(S)$</th><th>Flow on $in(S)$</th><th>Difference</th></tr></thead>
<tbody>
<tr><td>$\{s, a, c, d, e\}$</td><td>$3 + 5 + 1 + 7 = 16$</td><td>$3$</td><td>==$16 - 3 = 13$==</td></tr>
<tr><td>$\{s, a, b, d\}$</td><td>$3 + 5 + 3 + 7 = 18$</td><td>$2 + 3 = 5$</td><td>==$18 - 5 = 13$==</td></tr>
</tbody></table></div>
<p>Try both in the exercise: the capacity it also asks for, $c(S)$, is the sum of the [[capacity|capacities]] on $out(S)$, as in the example of the previous entry. Its definition comes <a href="#e-w10-cut-capacity">two entries below</a>.</p>
<div class="ex-mount" data-ex="cutPickL"></div>`,
  };

  E.w10ValueProof = {
    id: 'w10-value-proof', title: 'Proof: every cut measures the same value', algo: true, slides: ['10L18', '10L19', '10L20', '10L21'],
    html: String.raw`
<p>We prove the claim $F = \sum_{e \in out(S)} f(e) - \sum_{e \in in(S)} f(e)$ for every [[st-cut|s-t cut]] $(S, V \setminus S)$.</p>
<details class="proof" open><summary>Proof {{10L19}} {{10L20}} {{10L21}}</summary>
<p><strong>Step 1: one equation per vertex of $S$</strong> {{10L19}}. By definition of the [[flow-value|value]], for the <span class="nt">source</span> $s$: $$F = \sum_{e \in out(s)} f(e) - \sum_{e \in in(s)} f(e).$$ Also, for every [[vertex]] $v \in S - \{s\}$, by the vertex condition of a [[flow|legal flow]]: $$0 = \sum_{e \in out(v)} f(e) - \sum_{e \in in(v)} f(e).$$</p>
<p><strong>Step 2: sum up</strong> {{10L19}}. $$F = \sum_{v \in S} \Big( \sum_{e \in out(v)} f(e) - \sum_{e \in in(v)} f(e) \Big).$$</p>
<p><strong>Step 3: what does each [[edge]] contribute to the right-hand side?</strong> There are ==four classes of edges== {{10L19}}. Consider an edge $e = (x,y)$ {{10L20}}:</p>
<ol>
  <li>$x \notin S$ and $y \notin S$: $f(e)$ ==does not appear at all==.</li>
  <li>$x \in S$ and $y \in S$: $f(e)$ appears once positively, in the equation for $x$, and once negatively, in the equation for $y$. In the summation ==it is canceled out==.</li>
  <li>$x \in S$ and $y \notin S$, that is, $e \in out(S)$: $f(e)$ appears ==positively==, in the equation for $x$.</li>
  <li>$x \notin S$ and $y \in S$, that is, $e \in in(S)$: $f(e)$ appears ==negatively==, in the equation for $y$.</li>
</ol>
<p><strong>Altogether</strong> {{10L21}}, the right-hand side consists of the flow on the edges in $out(S)$ minus the flow on the edges in $in(S)$ ([[cut-out-in|definitions]]), as required. $\blacksquare$</p>
</details>
<h3>The proof on an example, step by step {{added}}</h3>
<p>The same proof with numbers, on the flow of {{10L18}} and the two cuts drawn there. Each row of the table is the equation of one [[vertex]] of $S$, with one term for every [[edge]] that touches it: plus if the edge goes out of it, minus if the edge enters it. ==Watch which terms cancel, and which have nothing to cancel them.== {{added}}</p>
<p class="fl-key">The colors are those of {{10L19}}: <b class="off">both ends outside S</b>, <b class="rev">both ends in S</b>, <b class="out">out(S)</b>, <b class="in">in(S)</b>.</p>
<div class="algo-mount sv-mount" data-fv="flowProof"></div>
<aside class="callout caution">
  <span class="callout-title">Where s ∈ S and t ∉ S are used {{added}}</span>
  <p>$F$ appears in the sum only because $s \in S$. And the vertex condition was used for every other vertex of $S$, which is allowed because $t$, the other exception, is not in $S$.</p>
</aside>`,
    init: mountFlow,
  };

  E.w10CutCap = {
    id: 'w10-cut-capacity', title: 'The capacity of a cut bounds every flow', slides: ['10L22'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Definition {{10L22}}</span>
  <p>For an [[st-cut|s-t cut]] $(S, V \setminus S)$, the <dfn data-term="cut-capacity">capacity of the cut</dfn> is $$c(S) = \sum_{e \in out(S)} c(e).$$</p>
</div>
<p>!!Only the edges of $out(S)$ count!!. An [[edge]] of $in(S)$ adds nothing, whatever its [[capacity]] is (see [[cut-out-in|out(S), in(S)]]). {{added}}</p>
<div class="box theorem">
  <span class="box-label">Claim {{10L22}}</span>
  <p>For ==!!every!! [[flow|flow function]] $f$ with total flow $F$, and !!every!! s-t cut== $(S, V \setminus S)$: ==$F \le c(S)$==.</p>
</div>
<details class="proof" open><summary>Proof {{10L22}}</summary>
<p>We know that the [[flow-value|value]] is $F = \sum_{e \in out(S)} f(e) - \sum_{e \in in(S)} f(e)$. By the edge condition, $0 \le f(e) \le c(e)$ for every $e \in E$. Thus $$F \le \sum_{e \in out(S)} c(e) - 0 = c(S). \quad \blacksquare$$</p>
</details>
<aside class="callout intuition">
  <span class="callout-title">When is it an equality? {{added}}</span>
  <p>Exactly when every edge of $out(S)$ is full ($f = c$) and every edge of $in(S)$ is empty ($f = 0$). This is how we will recognize a maximum flow.</p>
</aside>`,
  };

  E.w10Mfmc = {
    id: 'w10-mfmc', title: 'The max-flow min-cut theorem', slides: ['10L23'],
    html: String.raw`
<div class="box theorem">
  <span class="box-label"><dfn data-term="max-flow-min-cut">Max-flow min-cut theorem</dfn> {{10L23}}</span>
  <p>==The value of a maximum flow in a [[flow-network|network]] is equal to the minimum [[capacity]] of an [[st-cut|s-t cut]].==</p>
</div>
<details class="proof" open><summary>Proof {{10L23}}</summary>
<ul>
  <li><strong>max flow ≤ min cut:</strong> follows from the previous lemma: every [[flow-value|flow value]] is at most every [[cut-capacity|cut capacity]].</li>
  <li><strong>max flow ≥ min cut:</strong> we will see an algorithm that produces a flow in which ==some cut is saturated==.</li>
</ul>
</details>
<p>The second half is completed in <a href="#e-w10-proof-max">the proof of Ford-Fulkerson</a>. {{added}}</p>`,
  };

  E.w10Discussion = {
    id: 'w10-discussion', title: 'Discussion: is this a max flow?', algo: true, slides: range('10L', 24, 27),
    html: String.raw`
<ol>
  <li>Is the [[flow]] of {{10L24}} a max flow? ==No: we can increase the flow along the lower $s$-$t$ [[path]]== {{10L25}}.</li>
  <li>And now? It seems that no additional flow unit can be routed {{10L26}}.</li>
  <li>Right, no additional flow unit can be routed. ==But… we can also take back flow== {{10L27}}.</li>
</ol>
<div class="algo-mount sv-mount" data-fv="flowSteps" data-presets="10L24"></div>
<p class="fl-key">Green: the path that gets more flow. Orange: full [[edge|edges]] that block the way. Green [[vertex|vertices]]: reachable from $s$ over edges with room.</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ Slide 25 already shows the new flow {{added}}</span>
  <p>{{10L25}} asks "Is this a max-flow?" about the flow of {{10L24}}, but its drawing already has the extra unit on the lower path: 5/6, 5/5 and 3/6 instead of 4/6, 4/5 and 2/6.</p>
</aside>`,
    init: mountFlow,
  };

  E.w10Augment = {
    id: 'w10-augment', title: 'Augmenting paths: forward and backward edges', algo: true, slides: ['10L28', '10L29'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">An <dfn data-term="augmenting-path">augmenting path</dfn> with respect to a given flow f {{10L28}}</span>
  <p>A directed [[path]] from $s$ to $t$ which consists of edges from $G$, but ==!!not necessarily in the original direction!!==. Each [[edge]] on the path is either:</p>
  <ul>
    <li>a <dfn data-term="forward-edge">forward edge</dfn>: $(w,u)$ in the same direction as in $G$, and ==$f(w,u) < c(w,u)$==. It ==has room for more flow==. $c(w,u) - f(w,u)$ is called <dfn data-term="slack">slack</dfn>.</li>
    <li>a <dfn data-term="backward-edge">backward edge</dfn>: $(u,v)$ in the opposite direction, i.e., $(v,u) \in E$, and ==$f(v,u) > 0$==. We ==can "take back" flow== from such an edge.</li>
  </ul>
</div>
<p><strong>Example</strong> {{10L29}}. The [[flow-value|flow value]] is 13, and the augmenting path is $s$-$w$-$u$-$v$-$t$. The new flow has value ==15==.</p>
<p>This one is a maximum flow: the [[st-cut|s-t cut]] whose $S$ is $s$, $w$ and the unnamed vertex below $w$ has capacity 15 (computed). {{added}}</p>
<div class="algo-mount sv-mount" data-fv="flowSteps" data-presets="10L29"></div>
<p class="fl-key"><b class="go">Green</b>: forward edges, flow is added. <b class="in">Dashed purple</b>: a backward edge, flow is taken back.</p>
<aside class="callout intuition">
  <span class="callout-title">What "taking back" means at u and v {{added}}</span>
  <p>Before, $v$ sent 3 units to $u$. Now 2 new units reach $u$ from $w$, so $u$ needs 2 fewer from $v$. Those 2 units stay at $v$ and go directly to $t$. Every [[vertex]] still has equal flow in and out, and no [[capacity]] is exceeded.</p>
</aside>
<p>Not to be confused with the [[back-edge|back edges]] of [[dfs|DFS]]: a backward edge here is an edge of $G$ used against its direction. {{added}}</p>`,
    init: mountFlow,
  };

  E.w10Greedy = {
    id: 'w10-greedy', title: 'Improving greedily gets stuck; an augmenting path fixes it', algo: true, slides: ['10L30', '10L31', '10L32'],
    html: String.raw`
<p><strong>Let's try improving the flow greedily</strong> {{10L30}}:</p>
<ol>
  <li>Initial [[flow]]: $f(e) = 0$ for all edges.</li>
  <li>Add 2 units along the [[path]] $s$-$b$-$c$-$t$ {{10L30}}.</li>
  <li>Next, add 2 units along the path $s$-$b$-$d$-$t$ {{10L31}}.</li>
  <li>==There is no way to improve the flow greedily.== But we can use an [[augmenting-path|augmenting path]] that includes [[backward-edge|backward edges]] {{10L31}}.</li>
</ol>
<div class="box definition">
  <span class="box-label">Using an augmenting path to increase flow {{10L32}}</span>
  <ul>
    <li>==Push flow forward on [[forward-edge|forward edges]], deduct flow from backward edges.==</li>
    <li>The amount of flow we can push, denoted $\delta$, is the minimum of
      <ul><li>the [[slack|slacks]] along the ==forward== edges on the path,</li><li>the ==flow== along the ==backward== edges on the path.</li></ul></li>
  </ul>
</div>
<p>In the example, $p = s$-$a$-$c$-$b$-$d$-$t$ and $\delta = 2$ {{10L32}}. The [[flow-value|value]] grows from 4 to 6, which is the maximum: the edges leaving $\{s,a,c\}$ have total [[capacity]] 6. {{added}}</p>
<div class="algo-mount sv-mount" data-fv="flowSteps" data-presets="10L30"></div>
<p class="fl-key"><b class="go">Green</b>: forward edges on the path. <b class="in">Dashed purple</b>: the backward [[edge]]. <b class="out">Orange</b>: full edges.</p>`,
    init: mountFlow,
  };

  E.w10Residual = {
    id: 'w10-residual', title: 'The Ford-Fulkerson idea and the residual graph', exercise: true, slides: ['10L33', '10L34'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">The <dfn data-term="ford-fulkerson">Ford-Fulkerson method</dfn> (1956) {{10L33}}</span>
  <ul>
    <li>Initialize flow on all edges to 0.</li>
    <li>==While there is an [[augmenting-path|augmenting path]], improve the flow along this path.==</li>
  </ul>
</div>
<p>To implement FF, we need a way to detect augmenting paths. We build a <strong>residual [[graph]]</strong> with respect to the current [[flow]] {{10L33}}.</p>
<div class="box definition">
  <span class="box-label"><dfn data-term="residual-graph">Residual graph</dfn> w.r.t. flow f {{10L34}}</span>
  <p>Given $f$, we build the residual graph, a [[flow-network|network]] $R_f = (V, E')$. An [[edge]] $(v,w) \in E'$ if either</p>
  <ul>
    <li>$(v,w)$ is a [[forward-edge|forward edge]], and then its [[capacity]] in $R_f$ is ==$c(v,w) - f(v,w)$==;</li>
    <li>or $(v,w)$ is a [[backward-edge|backward edge]] (that is, $(w,v)$ is an edge with positive flow in $G$), and then its capacity in $R_f$ is ==$f(w,v)$==.</li>
  </ul>
  <p>==An augmenting path is a regular directed [[path]] from $s$ to $t$ in $R_f$.==</p>
</div>
<p>So one edge $u \to v$ with $f/c$ written on it in $G$ becomes up to two edges in $R_f$: $u \to v$ with $c - f$, and $v \to u$ with $f$ {{10L34}}. !!An edge whose capacity in $R_f$ would be 0 is not there!!: a full edge has no forward edge, and an empty edge has no backward edge. {{added}}</p>
<div class="ex-mount" data-ex="residualBuildL"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Two residual graphs are blank on the slides {{added}}</span>
  <p>{{10L38}} and {{10L39}} leave the residual network empty ("complete in class"). The exercise above and the animation in the next entry fill them in. They are computed from the flows on the slides, not copied from them.</p>
</aside>`,
  };

  E.w10FF = {
    id: 'w10-ff', title: 'The Ford-Fulkerson method, step by step', algo: true, slides: range('10L', 35, 40),
    html: String.raw`
<p>The [[ford-fulkerson|Ford-Fulkerson method]] $(G, s, t)$ {{10L35}}. Each iteration finds an [[augmenting-path|augmenting path]] as a [[path]] from $s$ to $t$ in the [[residual-graph|residual graph]], and ==$\delta$ is the smallest [[capacity]] along it in $R_f$==.</p>
<div class="algo-mount sv-mount" data-fv="fordFulkerson" data-presets="10L36" data-mode="lecture"></div>
<p class="fl-key"><b class="go">Green</b>: the path. <b class="in">Dashed purple</b> in the network: flow is taken back. <b class="rev">Blue</b> in $R_f$: backward [[edge|edges]]. At the end, green [[vertex|vertices]] are $S$ and <b class="out">orange</b> edges leave it.</p>
<p><strong>The run on the slides:</strong></p>
<div class="table-wrap"><table class="model">
<thead><tr><th>Iteration</th><th>Augmenting path</th><th>$\delta$</th></tr></thead>
<tbody>
<tr><td>1 {{10L36}}</td><td>$s \to b \to c \to t$</td><td>2</td></tr>
<tr><td>2 {{10L37}}</td><td>$s \to b \to d \to t$</td><td>3</td></tr>
<tr><td>3 {{10L38}}</td><td>$s \to a \to c \to b \to d \to t$</td><td>2</td></tr>
</tbody></table></div>
<ul>
  <li>In the first iteration, $R = G$ {{10L36}}.</li>
  <li>After three iterations there are ==no paths connecting $s$ and $t$ in the residual network== {{10L39}}.</li>
  <li>Final flow {{10L40}}: the [[flow-value|flow value]] is ==7==, and $S = \{s, a, c\}$ is a ==saturated min-cut==. All edges leaving $\{s,a,c\}$ are saturated, and all edges entering $\{s,a,c\}$ have flow 0.</li>
</ul>
<p>The third path uses $(c,b)$, a [[backward-edge|backward edge]]: the 2 units that the first path sent on $(b,c)$ are taken back. {{added}}</p>`,
    init: mountFlow,
  };

  E.w10FFTry = {
    id: 'w10-ff-try', title: 'Run Ford-Fulkerson yourself', exercise: true, slides: range('10L', 36, 40),
    html: String.raw`
<p>[[ford-fulkerson|Ford-Fulkerson]] does not say which [[path]] to take when the [[residual-graph|residual graph]] has several. Try paths other than those of the slides: the number of iterations may change, but the final [[flow-value|value]] will not. {{added}}</p>
<div class="ex-mount" data-ex="ffByHandL"></div>`,
  };

  E.w10ProofLegal = {
    id: 'w10-proof-legal', title: 'Proof: the flow after each iteration is legal', slides: ['10L41', '10L42'],
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Claim {{10L41}}</span>
  <p>In [[ford-fulkerson|Ford-Fulkerson]], ==the flow after each iteration is [[flow|legal]]==.</p>
</div>
<details class="proof" open><summary>Proof: induction on the number of iterations {{10L41}} {{10L42}}</summary>
<p>The initial assignment ($f(e) = 0$ for all $e$) is clearly legal. Let $p$ be an [[augmenting-path|augmenting path]], and let $\delta$ be the minimum [[capacity]] along $p$ in [[residual-graph|$R_f$]]. We show that the flow is legal after applying $p$.</p>
<p><strong>[[edge|Edge]] condition</strong> {{10L41}}: ==preserved by the selection of $\delta$==. On a [[forward-edge|forward edge]], $\delta \le c - f$, so the new flow is at most $c$. On a [[backward-edge|backward edge]], $\delta \le f$, so the new flow is at least 0. {{added}}</p>
<p><strong>[[vertex|Vertex]] condition</strong> {{10L42}}: for each $v \notin p$, the flow passing through $v$ does not change. For each $v \in p$, $v \ne s, t$, look at the edge of $p$ that enters $v$ and the edge of $p$ that <span class="nt">leaves</span> it:</p>
<ul>
  <li><strong>Forward enters, forward <span class="nt">leaves</span>:</strong> the flow on these two edges is increased by $\delta$. The value of $in_f(v) - out_f(v)$ remains 0.</li>
  <li><strong>Forward enters, backward <span class="nt">leaves</span>:</strong> ==both edges enter $v$ in $G$==. $\delta$ flow units change their entry edge to $v$, but the total entering flow remains the same.</li>
  <li><strong>The other two cases</strong> (backward-backward, backward-forward) are similar.</li>
</ul>
</details>
<p>The two similar cases, written out {{added}}:</p>
<ul>
  <li>Backward enters, backward <span class="nt">leaves</span>: in $G$ one edge <span class="nt">leaves</span> $v$ and the other enters it. Both lose $\delta$, so in and out drop equally.</li>
  <li>Backward enters, forward <span class="nt">leaves</span>: both edges leave $v$ in $G$. One loses $\delta$ and the other gains $\delta$, so the total leaving flow stays the same.</li>
</ul>`,
  };

  E.w10ProofMax = {
    id: 'w10-proof-max', title: 'Proof: a flow is maximum iff it has no augmenting path', slides: ['10L43', '10L44'],
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Theorem {{10L43}}</span>
  <p>==A [[flow]] $f$ is maximum iff it admits no [[augmenting-path|augmenting path]].==</p>
</div>
<details class="proof" open><summary>Proof {{10L43}} {{10L44}}</summary>
<p><strong>⇒</strong> If an augmenting [[path]] exists, then the flow can be improved and is clearly not maximum.</p>
<p><strong>⇐</strong> Suppose $f$ admits no augmenting path. We need to show that $f$ is maximum. We will see that ==when no augmenting path exists, some cut is saturated==, and we already know $F \le c(S)$ for all cuts {{10L43}}.</p>
<p>Let $S$ be the set of [[vertex|vertices]] such that ==$v \in S$ iff there is an augmenting path from $s$ to $v$== {{10L44}}. The set $S$ defines a cut.</p>
<ul>
  <li><strong>Claim 1:</strong> for every [[edge]] $(v,w)$ in $out(S)$: ==$f(v,w) = c(v,w)$==. Proof: if $f(v,w) < c(v,w)$, then $w$ should join $S$.</li>
  <li><strong>Claim 2:</strong> for all edges $(v,w)$ in $in(S)$: ==$f(v,w) = 0$==. Proof: if $f(v,w) > 0$, then $v$ should join $S$ ([[backward-edge|backward edge]]).</li>
</ul>
<p>Therefore the [[flow-value|value of the flow]] is the [[cut-capacity|capacity of the cut]] $(S, V - S)$, and by the [[max-flow-min-cut|min-cut theorem]], $f$ is maximum. $\blacksquare$</p>
</details>
<aside class="callout intuition">
  <span class="callout-title">Details worth saying out loud {{added}}</span>
  <ul>
    <li>$S$ is an [[st-cut|s-t cut]] because $s \in S$, and $t \notin S$: an augmenting path from $s$ to $t$ does not exist.</li>
    <li>In other words, $S$ is everything $s$ can reach in the [[residual-graph|residual graph]]. So ==at the end of [[ford-fulkerson|Ford-Fulkerson]], one BFS from $s$ also gives a minimum cut== (see [[bfs|BFS]]).</li>
    <li>The last step only needs $F \le c(S')$ for every cut $S'$: a flow whose value equals some cut's [[capacity]] cannot be beaten. This also completes the ≥ half of the max-flow min-cut theorem, whenever a maximum flow exists.</li>
  </ul>
</aside>`,
  };

  E.w10Time = {
    id: 'w10-time', title: 'The running time of Ford-Fulkerson', algo: true, slides: ['10L45', '10L46'],
    html: String.raw`
<p>Each iteration of [[ford-fulkerson|Ford-Fulkerson]], building [[residual-graph|$R_f$]] and detecting an [[augmenting-path|augmenting path]], takes ==$O(|E|)$== {{10L45}}. How? $R_f$ has at most $2|E|$ edges, and a [[bfs|BFS]] or [[dfs|DFS]] from $s$ finds the path. {{added}}</p>
<p><strong>How many iterations are there?</strong></p>
<div class="box theorem">
  <span class="box-label">If all capacities are integers {{10L45}}</span>
  <p>In every iteration, $\delta \ge 1$. The number of iterations is at most $f^*$, where $f^*$ is the value of the maximum flow. So the time complexity of FF is ==$O(|E| f^*)$==.</p>
</div>
<p>The bound can be reached {{10L45}}: the middle [[edge]] has [[capacity]] 1 and the others have capacity $M$. ==FF may alternate between $s$-$a$-$b$-$t$ and $s$-$b$-$a$-$t$==, and every iteration adds one unit. Here with $M = 3$, so $f^* = 6$. {{added}}</p>
<div class="algo-mount sv-mount" data-fv="fordFulkerson" data-presets="10L45" data-mode="lecture"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Which path comes first {{added}}</span>
  <p>On {{10L45}} the middle edge goes from $b$ to $a$. With zero flow, $s$-$a$-$b$-$t$ is not a [[path]] in $R_f$, so the alternation has to start with $s$-$b$-$a$-$t$. Only then does $s$-$a$-$b$-$t$ exist, using $(a,b)$ as a [[backward-edge|backward edge]].</p>
</aside>
<p><strong>Can we bound the number of iterations if the capacities are !!not integers!!?</strong> {{10L46}}</p>
<ul>
  <li>Unfortunately, no. There exists a [[flow-network|flow network]] with real capacities such that Ford-Fulkerson ==does not terminate==.</li>
  <li>Moreover, the [[flow-value|value of the flow]] converges to a value ==arbitrarily far from the max flow==.</li>
  <li>On the other hand, this issue can be solved by ==a wise selection of the augmenting path==.</li>
</ul>`,
    init: mountFlow,
  };

  E.w10EK = {
    id: 'w10-ek', title: 'The Edmonds-Karp algorithm', algo: true, slides: ['10L47'],
    html: String.raw`
<div class="box definition">
  <span class="box-label"><dfn data-term="edmonds-karp">Edmonds-Karp algorithm</dfn> {{10L47}}</span>
  <p>Use the [[ford-fulkerson|FF method]]. Search for the [[augmenting-path|augmenting path]] using [[bfs|breadth-first search]], i.e., the augmenting path is always a ==shortest path (minimal number of [[edge|edges]])== from $s$ to $t$ in the [[residual-graph|residual network]].</p>
</div>
<div class="box theorem">
  <span class="box-label">Theorem (proof omitted) {{10L47}}</span>
  <p>This way, the number of augmentations is $O(|V||E|)$. The resulting complexity is ==$O(|V||E|^2)$==, as each iteration takes $O(|E|)$.</p>
</div>
<p>The bound !!does not depend on the capacities!!, so it also holds when they are not integers (see [[capacity]]). {{added}}</p>
<div class="algo-mount sv-mount" data-fv="fordFulkerson" data-presets="10L45,10L36,10L12" data-preset="10L45" data-mode="bfs"></div>
<p>On the bad example of {{10L45}}, BFS never takes the 3-edge [[path|paths]], and two iterations are enough. {{added}}</p>
<p>"Shortest" counts edges. The capacities play no part in choosing the path. {{added}}</p>`,
    init: mountFlow,
  };

  E.w10Widest = {
    id: 'w10-widest', title: 'Greedy selection: the widest augmenting path', algo: true, slides: ['10L48'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Greedy augmenting path selection {{10L48}}</span>
  <p>Use the [[ford-fulkerson|FF method]]. In each iteration select an [[augmenting-path|augmenting path]] with ==the maximal $\delta$ value==.</p>
</div>
<p>The time complexity of this algorithm is ==$O(|E|^2 \log |E| \log f^*)$== {{10L48}}. Explanation (proof omitted): the widest augmenting path can be computed in time $O(|E| \log |E|)$, and there will be at most $O(|E| \log f^*)$ iterations.</p>
<div class="algo-mount sv-mount" data-fv="fordFulkerson" data-presets="10L36,10L45,10L12" data-preset="10L36" data-mode="widest"></div>
<p>The slide does not say how the widest [[path]] is found. The animation compares all the simple $s$-$t$ paths of the small [[residual-graph|residual graph]]; a real implementation would not. {{added}}</p>
<div class="table-wrap"><table class="model">
<thead><tr><th>Which augmenting path?</th><th>Iterations</th><th>Total time</th></tr></thead>
<tbody>
<tr><td>Any (integer [[capacity|capacities]]) {{10L45}}</td><td>$\le f^*$</td><td>$O(|E| f^*)$</td></tr>
<tr><td>Fewest [[edge|edges]]: [[edmonds-karp|Edmonds-Karp]] {{10L47}}</td><td>$O(|V||E|)$</td><td>$O(|V||E|^2)$</td></tr>
<tr><td>Maximal $\delta$ {{10L48}}</td><td>$O(|E| \log f^*)$</td><td>$O(|E|^2 \log |E| \log f^*)$</td></tr>
</tbody></table></div>`,
    init: mountFlow,
  };
})();
