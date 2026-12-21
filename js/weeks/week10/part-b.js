/* Part B: Recitation 10 entries (order is set in week.js). Writing syntax: top of js/course.js. */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);
  const mountSets = root => root.querySelectorAll('[data-sv]').forEach(m => SetsView.mount(m, Algorithms[m.dataset.sv], {}));

  E.w10RMst = {
    id: 'w10-r-mst', title: 'Reminder: the MST rules, Kruskal and Prim', recap: true, slides: ['10R4', '10R5'],
    html: String.raw`
<p>Recap of <a href="#e-w8-rules">the generic MST algorithm</a> {{10R4}}:</p>
<ol>
  <li><strong>[[blue-rule|Blue Rule]]:</strong> let $U$ be a [[cut]] with ==no blue edges==. Select an ==uncolored== [[edge]] in $U$ of ==minimum weight== and color it blue.</li>
  <li><strong>[[red-rule|Red Rule]]:</strong> let $C$ be a [[cycle]] with ==no red edges==. Select an ==uncolored== edge of $C$ of ==maximum weight== and color it red.</li>
</ol>
<p>Both algorithms on {{10R5}} apply these rules to find an [[mst|MST]]. {{added}}</p>
<ul>
  <li><strong>KRUSKAL(G, w)</strong> ([[kruskal|definition]], <a href="#e-w9-r-kruskal">animation</a>): $A \leftarrow E$ sorted by $w(e)$ in non-decreasing order; $T \leftarrow \{\}$; for each edge $e \in A$ in increasing order, if adding $e$ does not form a cycle in $T$ then $T = T \cup \{e\}$.</li>
  <li><strong>PRIM(G, w)</strong> ([[prim|definition]], <a href="#e-w9-r-prim">animation</a>): $v \leftarrow$ a random [[vertex]]; $U \leftarrow \{v\}$; while $U$ does not span $G$: $C \leftarrow$ [[cut|cut induced by]] $U$; $e \leftarrow$ minimum-weight edge $\in C$; $U \leftarrow U \cup \{$endpoint of $e$ in $V - U\}$.</li>
</ul>`,
  };

  E.w10REx1a = {
    id: 'w10-r-ex1-yellow', title: 'Exercise 1: is e in some MST? Solution 1, with a yellow edge', slides: range('10R', 6, 9),
    html: String.raw`
<p><strong>The exercise</strong> {{10R6}}. Let $G = (V, E)$ be an [[undirected-graph|undirected]], [[connected]] weighted [[graph|graph]]. Suggest an algorithm that determines whether an [[edge]] $e = (a,b) \in E$ appears in ==!!some!! [[mst|MST]]== of $G$.</p>
<div class="box definition">
  <span class="box-label">Solution 1 {{10R7}}</span>
  <ul>
    <li>==Color $e$ yellow== and run the algorithm to find the [[most-yellow-mst|most yellow MST]] (that is, in the sorted list of edges, $e$ is ==first among edges having cost $c(e)$==).</li>
    <li>If $e \in T$, return "$e$ is in some MST".</li>
    <li>Else, return "$e$ is not in any MST".</li>
  </ul>
</div>
<p><strong>Correctness</strong> {{10R8}}: if an MST that contains $e$ exists, then $e$ is part of a most-yellow MST.</p>
<p>With a single yellow edge, a [[tree]] has either 0 or 1 yellow edges. If some MST contains $e$, the maximum is 1, so every most yellow MST contains $e$, whichever one the algorithm returns. {{added}}</p>
<p><strong>Time complexity</strong> {{10R9}}: the complexity of running [[kruskal|Kruskal's algorithm]], $O(m \log n)$. The slide adds: "We can do better. We must do better."</p>`,
  };

  E.w10REx1b = {
    id: 'w10-r-ex1-search', title: 'Exercise 1, solution 2: one BFS or DFS, in O(m)', algo: true, exercise: true, slides: range('10R', 10, 15),
    html: String.raw`
<p>We use a property shown in the lecture (<a href="#e-w10-property">the important property of MST</a>) {{10R10}}. Let $G$ be a [[connected]] [[undirected-graph|undirected graph]] with positive [[edge]] weights. For any two [[vertex|vertices]] $a, b \in V$: if ==there exists a [[path]] connecting $a$ and $b$== consisting of edges having weight ==!!less than!! $c$==, then in ==every [[mst|MST]]== of $G$ the (only) path connecting $a$ and $b$ consists of edges having weight less than $c$.</p>
<div class="box definition">
  <span class="box-label">Solution 2 {{10R11}}</span>
  <ol>
    <li>Remove from the [[graph]] all the edges of weight ==!!at least!! $w(e)$== (including $e$). Let $G'$ denote the resulting graph. $G'$ contains only edges with weights $< w(e)$.</li>
    <li>Assume $e = (a,b)$. Use [[dfs|DFS]] or [[bfs|BFS]] to determine whether $a$ and $b$ are connected in $G'$, and return ==YES if and only if they are !!NOT!!==.</li>
  </ol>
</div>
<div class="algo-mount sv-mount" data-sv="inSomeMst"></div>
<p>The recitation gives no example with weights, so the animation uses the graphs of {{9R7}} and {{9L8}}. {{added}}</p>
<details class="proof" open><summary>Correctness {{10R12}} {{10R13}} {{10R14}}</summary>
<p>By BFS/DFS, $a$ and $b$ are in different components of $G'$ if and only if there is no path of edges having weight less than $w(e)$ connecting them {{10R12}}.</p>
<p>Assume that [[kruskal|Kruskal's algorithm]] is performed on the graph, and consider the time after all edges with weight less than $w(e)$ were considered {{10R13}}.</p>
<ul>
  <li><strong>Case 1: $a$ and $b$ are connected by cheaper edges</strong> {{10R13}}. By the property, ==independent of the order== in which Kruskal processes the edges, $a$ and $b$ are in the same component of the constructed [[tree]]. So the edge $(a,b)$ ==closes a [[cycle]] and is not part of the MST==.</li>
  <li><strong>Case 2: $a$ and $b$ are not connected by cheaper edges</strong> {{10R14}}. If Kruskal considers $(a,b)$ as the ==first edge of cost $w(e)$==, the edge does not close a cycle and ==is included in some MST==.</li>
</ul>
</details>
<p>Case 1 speaks about every MST, since <a href="#e-w9-r-ex2">every MST is the result of some run of Kruskal</a>. {{added}}</p>
<p><strong>Time complexity</strong> {{10R15}}, with [[adjacency-list|adjacency lists]]: step 1 takes $O(m)$, since a connected graph has $m \ge n - 1$; step 2, DFS or BFS, takes $O(m)$. All together: ==$O(m)$==.</p>
<div class="ex-mount" data-ex="edgeInSomeMstR"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ "Less than c" here, "at most C" in the lecture {{added}}</span>
  <p>{{10R10}} states the property with "less than $c$", while {{10L6}} states it with "at most $C$". Both are true. This solution needs the strict version: an edge of weight exactly $w(e)$ must not disqualify $e$.</p>
</aside>`,
    init: mountSets,
  };

  E.w10REx2 = {
    id: 'w10-r-ex2', title: 'Exercise 2: the MST after adding at most 2|V| edges', algo: true, slides: range('10R', 16, 21),
    html: String.raw`
<p><strong>The exercise</strong> {{10R16}}. Let $G = (V, E)$ be an [[undirected-graph|undirected]] [[connected|connected graph]] with positive weights on the [[edge|edges]], and let $T = (V, E_T)$ be ==some [[mst|MST]] of $G$==. Let $G' = (V, E')$ such that $E \subseteq E'$ and $|E'| \le |E| + 2|V|$: $G'$ is produced from $G$ by ==adding at most $2|V|$ edges==. Suggest an algorithm that finds an MST in $G'$ and runs in ==$O(|V| \log |V|)$==.</p>
<div class="box definition">
  <span class="box-label">Solution {{10R18}}</span>
  <ol>
    <li>Construct a new [[graph]] $G'' = (V, E'')$, where ==$E'' = (E' \setminus E) \cup E_T$==: all the edges in $T$ and the new edges in $G'$.</li>
    <li>Run [[prim|Prim]] (or [[kruskal|Kruskal]]) on $G''$ and return the resulting MST.</li>
  </ol>
</div>
<div class="algo-mount sv-mount" data-sv="mstAfterAdd"></div>
<p>The graphs are those of {{10R17}} and {{10R18}}. The slides give them no weights and no [[vertex]] names, so both were added here, with weights that make the slide's $T$ an MST of $G$. {{added}}</p>
<p><strong>Time complexity</strong> {{10R19}}: bound the number of edges in $G''$. $T$ is a [[tree]], so $|E_T| = |V| - 1$, and we know that $|E'| \le |E| + 2|V|$. So $$|E''| \le |E'| - |E| + |E_T| \le |E| + 2|V| - |E| + |V| - 1 = 3|V| - 1 = O(|V|).$$ Since $|E''| = O(|V|)$, running Prim (or Kruskal) takes ==$O(|V| \log |V|)$==, as requested.</p>
<details class="proof" open><summary>Correctness {{10R20}} {{10R21}}</summary>
<p><strong>The crucial point</strong> {{10R20}}: $G''$ includes only the new edges and the edges of the MST of $G$. We need to show that $E''$ includes an MST of $G'$, i.e. ==there exists an MST in $G'$ that doesn't include any edge from $E \setminus E_T$==.</p>
<p>Assume that Kruskal's algorithm is performed on $G'$, ==breaking ties in favor of edges in $E''$== (that is, edges in $E \setminus E_T$ are last among edges with their weight) {{10R21}}.</p>
<p>Consider an edge $e = (u,v) \in E \setminus E_T$. Since $T$ is connected, it includes a [[path]] connecting $u$ and $v$. Moreover, ==all the edges in this path appear before $e$ in the sorting==. Thus, when Kruskal considers $e$, the nodes $u$ and $v$ are already connected (see <a href="#e-w10-property">the problem solved in class</a> regarding a path of "cheap" edges), so $e$ is not added to the MST.</p>
<p>We conclude that this run of Kruskal produces an MST with edges only in $E''$. $\blacksquare$</p>
</details>
<aside class="callout intuition">
  <span class="callout-title">Why the path's edges come before e {{added}}</span>
  <p>If an edge of the path were heavier than $e$, replacing it by $e$ would give a cheaper spanning tree of $G$, and $T$ would not be an MST. So every edge of the path weighs at most $w(e)$, and ties go to the edges of $E''$. (See [[spanning-tree|spanning tree]].)</p>
</aside>
<aside class="callout caution">
  <span class="callout-title">⚠️ What the time bound assumes {{added}}</span>
  <p>{{10R19}} counts the run on $G''$, not step 1. The total is $O(|V| \log |V|)$ only if $T$ and the new edges $E' \setminus E$ are given separately. Finding them by scanning all of $E'$ would already cost $O(|E'|)$, which can be more.</p>
</aside>`,
    init: mountSets,
  };

  E.w10RFlow = {
    id: 'w10-r-flow', title: 'Flow: the input, the flow function, the value', recap: true, slides: ['10R22', '10R23', '10R24'],
    html: String.raw`
<p>Recap of <a href="#e-w10-problem">the problem</a>, <a href="#e-w10-legal">legal flows</a> and <a href="#e-w10-value">the value</a>.</p>
<p><strong>The input to a flow problem</strong> {{10R22}}: a [[directed-graph|directed graph]] ([[flow-network|network]]) $G = (V, E)$; a [[capacity]] function on the edges $c: E \to \mathbb{R}$; <span class="nt">source</span> and target vertices $s, t \in V$.</p>
<div class="box definition">
  <span class="box-label">Definition 1 {{10R23}}</span>
  <p>A [[flow|flow function]] $f: E \to \mathbb{R}$ is a function on the edges such that:</p>
  <ul>
    <li><strong>[[edge|Edge]] condition:</strong> for all $(u,v) \in E$, $0 \le f(u,v) \le c(u,v)$.</li>
    <li><strong>[[vertex|Vertex]] condition:</strong> for any $v \in V - \{s,t\}$, $\sum_{(u,v) \in E} f(u,v) = \sum_{(v,w) \in E} f(v,w)$.</li>
  </ul>
</div>
<div class="box definition">
  <span class="box-label">Definition 2 {{10R24}}</span>
  <p>The [[flow-value|flow value]] is $$F = \sum_{(s,v) \in E} f(s,v) - \sum_{(u,s) \in E} f(u,s).$$</p>
</div>
<p>The flow of {{10R23}} sends 8 units along $s$-$a$-$d$-$t$, so $F = 8$. The other flow of {{10R24}} is 0 on every edge, so $F = 0$. {{added}}</p>`,
  };

  E.w10RCut = {
    id: 'w10-r-cut', title: 's-t cuts and the claim about F', recap: true, slides: ['10R25', '10R26'],
    html: String.raw`
<p>Recap of <a href="#e-w10-cut">s-t cuts</a> and <a href="#e-w10-value">the claim</a>.</p>
<div class="box definition">
  <span class="box-label">Definition 3 {{10R25}}</span>
  <p>An [[st-cut|s-t cut]] $(S, V \setminus S)$ is a partition of the [[vertex|vertices]] where the <span class="nt">source</span> $s \in S$ and the sink $t \notin S$ are ==not in the same side== of the partition.</p>
</div>
<p>The "sink" is the target $t$ of the lecture. The slide draws two examples: the marked vertices are $S = \{s,a,b,c\}$ on the left, and $V \setminus S = \{b,d,t\}$ on the right. {{added}}</p>
<div class="box theorem">
  <span class="box-label">Claim {{10R26}}</span>
  <p>For any cut $S$, $F = \sum_{e \in out(S)} f(e) - \sum_{e \in in(S)} f(e)$ ([[cut-out-in|out(S), in(S)]]).</p>
</div>
<p><strong>Example</strong> {{10R26}}, with the marked $S = \{s,a,b,c\}$:</p>
<ul>
  <li>$f_{out}(S) = 7 + 2 + 9 = 18$ and $f_{in}(S) = 3$.</li>
  <li>$F = 8 + 7 = 15$ (out of $s$), and $F = 18 - 3 = 15$ (in the s-t cut).</li>
  <li>The [[cut-capacity|capacity of a cut]] is the total [[capacity]] of the [[edge|edges]] in $out(S)$: $C(S) = 23 + 12 + 20$. That is 55. {{added}}</li>
</ul>`,
  };

  E.w10RMinCut = {
    id: 'w10-r-mincut', title: 'The MinCut theorem and computing cut capacities', exercise: true, slides: range('10R', 27, 36),
    html: String.raw`
<div class="box theorem">
  <span class="box-label">[[flow-network|Flow Network]] – [[max-flow-min-cut|MinCut Theorem]] {{10R27}}</span>
  <p>The ==maximum flow== in the network is equal to the ==minimum [[capacity]] of an [[st-cut|s-t cut]]==.</p>
</div>
<p>Compute the [[cut-capacity|capacity]] of each cut before you read the table:</p>
<div class="ex-mount" data-ex="cutPickR"></div>
<div class="table-wrap"><table class="model">
<thead><tr><th>Cut</th><th>Capacity</th></tr></thead>
<tbody>
<tr><td>$\{s,a,b\}$ {{10R29}}</td><td>$10 + 2 + 8 + 10 = 30$</td></tr>
<tr><td>$\{s,a,c\}$ {{10R31}}</td><td>$4 + 8 + 9 = 21$</td></tr>
<tr><td>the drawn set $\{a,b,c\}$, written $C(\{s,b,c\})$ {{10R33}}</td><td>Not a legal s-t cut! (see the note)</td></tr>
<tr><td>$\{s,a,d\}$ {{10R35}}</td><td>$10 + 2 + 4 + 6 + 10 = 32$</td></tr>
<tr><td>$\{s,c\}$ {{10R36}}</td><td>==$19$==</td></tr>
</tbody></table></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Slides 32–35: the text and the drawing do not match {{added}}</span>
  <p>{{10R32}} asks for $C(\{s,b,c\})$, but the drawing marks $a$, $b$ and $c$. "Not a legal s-t cut" {{10R33}} is true for the ==drawn== set $\{a,b,c\}$, because $s$ is not in it. The ==written== set $\{s,b,c\}$ contains $s$ and not $t$, so it is a legal cut. Its capacity is $10 + 10 + 9 = 29$, from $(s,a)$, $(b,t)$ and $(c,d)$.</p>
</aside>
<p><strong>The minimum cut</strong> {{10R36}}: the flow has [[flow-value|value]] $F = 19$, and $C(\{s,c\}) = 19$, the capacity on $out(\{s,c\})$. ==They are equal, so this flow is maximum and this cut is minimum.== The [[edge]] $(a,c)$ enters $S$, so its capacity 2 is not counted. {{added}}</p>`,
  };

  E.w10RResidual = {
    id: 'w10-r-residual', title: 'The residual graph: two examples', recap: true, exercise: true, slides: ['10R37', '10R38', '10R39'],
    html: String.raw`
<p>Recap of <a href="#e-w10-residual">the residual graph</a> {{10R37}}. The [[residual-graph|residual graph]] with respect to a given [[flow]] $f$ is $R_f = (V, E')$, where $$E' = \{(u,v) \in E : f(u,v) < c(u,v)\} \cup \{(v,u) : (u,v) \in E,\ f(u,v) > 0\}.$$</p>
<ul>
  <li>The [[capacity]] of a [[forward-edge|forward edge]] $(u,v)$ in $R_f$ is $c'(u,v) = c(u,v) - f(u,v)$.</li>
  <li>The capacity of a [[backward-edge|backward edge]] is $c'(v,u) = f(u,v)$.</li>
</ul>
<div class="box theorem">
  <span class="box-label">Claim {{10R39}}</span>
  <p>$f$ is a max flow $\iff$ ==there is no [[path]] from $s$ to $t$ ([[augmenting-path|augmenting path]]) in the residual [[graph]] $R_f$==. (<a href="#e-w10-proof-max">Proved in the lecture.</a>)</p>
</div>
<p>Build both residual graphs of the slides yourself, {{10R38}} and {{10R39}}:</p>
<div class="ex-mount" data-ex="residualBuildR"></div>
<p>The flow of {{10R38}} is not maximum: its residual graph still has a path from $s$ to $t$. The flow of {{10R39}} is maximum: from $s$ only $C$ can be reached. That $\{s, C\}$ is the minimum cut of {{10R36}}. {{added}}</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ A stray 8 on slide 39 {{added}}</span>
  <p>In the residual graph of {{10R39}}, the [[edge]] $A \to C$ has the number 2 on its right and an 8 on its left. The 8 belongs to no edge: $(A,C)$ has $f/c = 0/2$, so its forward capacity is 2 and it has no backward edge.</p>
</aside>`,
  };

  E.w10RFF = {
    id: 'w10-r-ff', title: 'Ford-Fulkerson: the recitation code and the time', recap: true, slides: ['10R40', '10R41'],
    html: String.raw`
<p>Recap of <a href="#e-w10-ff">the method</a>. The recitation's code of [[ford-fulkerson|Ford-Fulkerson]] {{10R40}}, which the animation of the next entry follows:</p>
<pre class="code-block">Algorithm 1 FORD-FULKERSON(G, c)
1: Initialize flow on all edges to 0
2: while there is a path p from s to t in R do
3:    δ = min_{e∈p} c′(e)
4:    Flow δ along p and update forward and backward edges accordingly
5:    Update R along p</pre>
<p>Unlike the lecture's version, ==it does not rebuild the [[residual-graph|residual graph]]: line 5 updates it only along the [[path]] $p$==. Every [[edge]] of $p$ in $R$ changes together with its opposite edge, so [[forward-edge|forward]] and [[backward-edge|backward edges]] stay in step. {{added}}</p>
<p><strong>Time complexity</strong> {{10R41}}:</p>
<ul>
  <li>Each iteration takes $O(m)$.</li>
  <li>If we assume the [[capacity]] values are ==!!integers!!==, then there are at most $f^*$ iterations, where $f^*$ is the value of the max flow. Total complexity: ==$O(m \cdot f^*)$==.</li>
  <li>If in every iteration ==$p$ is a shortest $s$-$t$ path== ([[edmonds-karp|Edmonds-Karp]]), then there are at most $O(mn)$ iterations, implying total time complexity ==$O(m^2 n)$==.</li>
</ul>
<p>The slide says "Next Week – In Class", but Lecture 10 covers these bounds too: <a href="#e-w10-time">running time</a> and <a href="#e-w10-ek">Edmonds-Karp</a>. {{added}}</p>`,
  };

  E.w10REx3 = {
    id: 'w10-r-ex3', title: 'Exercise 3: a full Ford-Fulkerson run', algo: true, exercise: true, slides: range('10R', 42, 52),
    html: String.raw`
<p><strong>The exercise</strong> {{10R42}}. Find a maximum [[flow]] in the following [[graph]] using [[ford-fulkerson|FF]]. Try it first, with any [[path|paths]] you like:</p>
<div class="ex-mount" data-ex="ffByHandR"></div>
<h3>The solution of the slides</h3>
<div class="algo-mount sv-mount" data-fv="fordFulkerson" data-presets="10R42" data-mode="recitation"></div>
<div class="table-wrap"><table class="model">
<thead><tr><th>Path in [[residual-graph|$R_f$]]</th><th>$\delta$</th><th>$F$ after it</th></tr></thead>
<tbody>
<tr><td>$s \to a \to d \to t$ {{10R46}}</td><td>12</td><td>12</td></tr>
<tr><td>$s \to c \to d \to a \to b \to t$ {{10R48}}</td><td>9</td><td>21</td></tr>
<tr><td>$s \to c \to d \to b \to t$ {{10R50}}</td><td>3</td><td>24</td></tr>
</tbody></table></div>
<p>The second path uses $d \to a$, a [[backward-edge|backward edge]]: the flow on $(a,d)$ drops from 12 to 3. {{added}}</p>
<p>Then ==there is no path from $s$ to $t$== {{10R51}}. The result {{10R52}}: ==$F = f^* = 24$==, and the min cut is ==$S = \{s, a, c, d\}$==. All [[edge|edges]] in $out(S)$ are saturated: $(a,b)$, $(d,b)$ and $(d,t)$, with $9 + 3 + 12 = 24$ (their [[capacity|capacities]]). {{added}}</p>`,
    init: root => window.mountFlow(root),
  };
})();
