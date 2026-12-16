/* Part A: Lecture 9 entries (order is set in week.js). Writing syntax: top of js/course.js. */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);

  E.w9Review = {
    id: 'w9-review', title: 'Review of lecture 8: Huffman, MST and Kruskal', recap: true, slides: range('9L', 2, 8),
    html: String.raw`
<p><strong>[[huffman-coding|Huffman code]]</strong> {{9L2}} (<a href="#e-w8-huffman-alg">week 8</a>). Input: a text over an alphabet $C$. Output: a [[prefix-free-code|prefix-free]] binary code. Goal: ==minimal total length of the encoded text==.</p>
<ul>
  <li>Prefix-free codes have unique linear-time encoding and decoding.</li>
  <li>A prefix-free code is represented by a [[code-tree|binary tree]], in which the [[leaf|leaves]] correspond to characters of $C$. The [[tree-cost|cost of a tree]] is $\sum_{a \in C} p(a) d_T(a)$.</li>
  <li><strong>Algorithm</strong> {{9L3}}: build the [[tree|tree]] from bottom to top. Start with $|C|$ leaves labeled by the characters' frequencies $p(a)$. In each iteration, add one [[vertex|node]] $v$ as the parent of ==the two [[root|roots]] with the lowest [[label|labels]]==, $u_1, u_2$, and set $p(v) = p(u_1) + p(u_2)$.</li>
  <li><strong>Proof idea</strong> {{9L3}}: (1) every optimal prefix-free code is represented by a [[full-binary-tree|full tree]]; (2) GCP, the [[greedy-choice-property|greedy choice property]]: there is an optimal prefix-free code in which the lowest frequencies are siblings in maximal depth; (3) induction on $|C|$.</li>
</ul>
<p><strong>Example</strong> {{9L4}}: $p(a) = 0.4$, $p(b) = 0.1$, $p(c) = 0.2$, $p(d) = 0.3$. Merge b and c into 0.3, then that and d into 0.6, then that and a. $cost(T) = 0.4 \cdot 1 + 0.1 \cdot 3 + 0.2 \cdot 3 + 0.3 \cdot 2 = 1.9$.</p>
<p><strong>[[mst|Minimum spanning tree]]</strong> {{9L5}} (<a href="#e-w8-mst">week 8</a>). Input: an [[undirected-graph|undirected]] [[connected|connected graph]] $G = (V, E)$ and a cost function $c: E \to \mathbb{R}^+$. Output: a [[spanning-tree|spanning tree]] $T$ with minimum total cost $\sum_{e \in T} c(e)$.</p>
<ul>
  <li><strong>The [[blue-rule|blue rule]]:</strong> find a [[cut]] with ==no blue edge==. Color blue the ==cheapest black edge== in the cut.</li>
  <li><strong>The [[red-rule|red rule]]:</strong> find a [[cycle]] with ==no red edge==. Color red the ==most expensive black edge== in the cycle.</li>
  <li><strong>General method:</strong> color edges by applying the rules, until $n - 1$ edges are blue.</li>
</ul>
<div class="box theorem">
  <span class="box-label">Theorem {{9L6}}</span>
  <p>For any $k \ge 0$, after we color $k$ edges, ==there exists an MST that includes all the blue edges and none of the red edges==.</p>
  <p><strong>Proof method:</strong> induction. The induction step is based on an [[exchange-argument|exchange argument]]: if $e_k$ is colored blue, it can be added to a tree that does not include it; if it is colored red, it can be removed from a tree that includes it, and another edge $e'$ replaces it. The full proof is <a href="#e-w8-rules-proof">in week 8</a>.</p>
</div>
<p><strong>[[kruskal|Kruskal's algorithm]]</strong> {{9L7}} (<a href="#e-w8-kruskal">week 8</a>): sort the edges by increasing cost; $T = \emptyset$; consider the edges according to the sorted order, and if $e$ does not close a cycle with edges already in $T$, add it to $T$. Correctness: this is a possible application of the blue/red rules.</p>
<p>The example of {{9L8}} is the [[graph|graph]] of week 8 ({{8L46}}), with the sorted list {7,4} 0, {2,1} 1, {7,5} 1, {5,6} 2, {5,4} 2, {1,6} 3, {2,7} 3, {2,3} 3, {3,4} 4, {1,5} 4. ==This lecture uses it throughout.==</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{9L5}} writes $c: E \to \mathbb{R}^+$, but an edge of {{9L8}} costs 0</span>
  <p>The [[edge|edge]] {7,4} costs 0, so "positive" must include 0 here. Nothing in the algorithms or proofs needs positive costs. {{added}}</p>
</aside>`,
  };

  E.w9Duf = {
    id: 'w9-duf', title: 'Disjoint Union / Find: names, Union and Find', exercise: true, slides: range('9L', 10, 13),
    html: String.raw`
<p><strong>What an implementation of [[kruskal|Kruskal]] needs</strong> {{9L10}}:</p>
<ul>
  <li>a sorted [[edge|edge]] list;</li>
  <li>a way to check ==whether an edge closes a [[cycle]]==.</li>
</ul>
<p>For the second we use the <dfn data-term="duf">Disjoint Union / Find (DU/F)</dfn> ADT.</p>
<div class="box definition">
  <span class="box-label">Disjoint Union / Find {{9L11}}</span>
  <p>Maintain a set of ==disjoint sets==. Each set has a ==unique name, one of its members==.</p>
  <ul>
    <li><dfn data-term="duf-union">Union(x,y)</dfn>: take the union of the two sets !!named!! $x$ and $y$ {{9L12}}.</li>
    <li><dfn data-term="duf-find">Find(x)</dfn>: return ==the name of the set containing $x$== {{9L13}}.</li>
  </ul>
</div>
<p><strong>The example.</strong> The names are underlined, as on the slides:</p>
<ol>
  <li>{3,<u>5</u>,7}, {4,2,<u>8</u>}, {<u>9</u>}, {<u>1</u>,6} {{9L11}}.</li>
  <li>Union(5,1) gives {3,<u>5</u>,7,1,6}, {4,2,<u>8</u>}, {<u>9</u>} {{9L12}}.</li>
  <li>Now Find(1) = 5 and Find(4) = 8 {{9L13}}.</li>
</ol>
<aside class="callout caution">
  <span class="callout-title">⚠️ Easy to miss</span>
  <p>Union takes ==!!names!!==, not any two elements: Union(7,6) is not allowed on the sets of {{9L11}}, since 7 and 6 are not names. Find works on ==any== element. So two elements are in the same set exactly when their Finds are equal. {{added}}</p>
</aside>
<p>The slides don't say which name the united set gets. In all three of their Unions ({{9L12}}, {{9L24}}, {{9L30}}) it is the name of the larger set, so the site uses that rule. {{added}}</p>
<h3>Try it</h3>
<div class="ex-mount" data-ex="dufByHand"></div>`,
  };

  E.w9Maze = {
    id: 'w9-maze', title: 'Warm up: maze construction, and what a good maze is', slides: range('9L', 14, 20),
    html: String.raw`
<p><strong>The problem</strong> {{9L14}}: build a ==random maze by erasing edges==. Pick Start and End {{9L15}}, then repeatedly pick random edges to delete {{9L16}}. The "edges" here are the walls of the grid {{9L21}}.</p>
<div class="box definition">
  <span class="box-label">Desired properties {{9L17}}</span>
  <ul>
    <li>None of the boundary is deleted.</li>
    <li>==Every cell is reachable from every other cell.==</li>
    <li>==There are no [[cycle|cycles]]==: no cell can reach itself by a [[path|path]] !!unless it retraces!! some part of the path.</li>
  </ul>
</div>
<p>{{9L18}} shows a maze with a cycle ("we don't want that"), and {{9L19}} a good solution:</p>
<div class="fig-mount mz-figs" data-fig="mazes"></div>
<p>The slides call the good solution ==a hidden [[tree|tree]]== {{9L20}}. Take the cells as [[vertex|vertices]], and an [[edge|edge]] between two neighbors with no wall between them. Then "every cell is reachable" means [[connected]], and "no cycles" means [[acyclic]]: together, a [[spanning-tree|spanning tree]] of the 36 cells. {{added}}</p>
<aside class="callout intuition">
  <span class="callout-title">Why this is a warm up</span>
  <p>Deleting a wall is adding an edge to the tree. The question "are these two cells already connected?" is the question [[kruskal|Kruskal]] asks about every edge. {{added}}</p>
</aside>`,
    init(root) {
      const G = Exercises.graphs, host = root.querySelector('[data-fig]');
      const fig = (caption, key, tree) => {
        const f = document.createElement('figure'); f.innerHTML = `<div></div><figcaption>${caption}</figcaption>`; host.appendChild(f);
        const g = G[key], mz = SetsView.maze(f.firstChild, { rows: g.rows, cols: g.cols, title: g.title, numbers: false });
        mz.setOpen(g.open);
        const cells = Array.from({ length: g.rows * g.cols }, (_, i) => String(i + 1)), cyc = GraphLogic.undirectedCycle(cells, g.open.map(x => x.split(',')));
        if (cyc) mz.setCells(Object.fromEntries(cyc.map(c => [c, 'var(--g4)'])));
        if (tree) mz.setTree(g.open);
      };
      fig('A cycle (we don\'t want that): the colored cells go around. Slide 18', '9L18');
      fig('A good solution. Slide 19', '9L19');
      fig('The same maze: a hidden tree. Slide 20', '9L19', true);
    },
  };

  E.w9MazeAlg = {
    id: 'w9-maze-alg', title: 'The maze construction algorithm', algo: true, exercise: true, slides: range('9L', 21, 26),
    html: String.raw`
<p><strong>Number the cells</strong> {{9L21}}. Start with [[duf|disjoint sets]] $S = \{\{1\}, \{2\}, \{3\}, \{4\}, \dots, \{36\}\}$, ==one set per cell==. We have all possible walls $E = \{(1,2), (1,7), (2,8), (2,3), \dots\}$, ==60 walls total==.</p>
<div class="box definition">
  <span class="box-label">Maze construction algorithm {{9L22}}</span>
  <p>$S$ = set of sets of connected cells. $E$ = set of walls.</p>
<pre class="code-block">E' ← a random shuffle of E
While there is more than one set in S:
   (x,y) ← pick next wall in E'
   u ← Find(x); v ← Find(y);
   if u ≠ v then:
      Remove (x,y) from E
      Union(u,v) // knock down the wall between
                 // the cells (cells in the same
                 // set are connected)</pre>
  <ul>
    <li>If ==$u = v$ there is already a [[path|path]]== between $x$ and $y$.</li>
    <li>All remaining members of $E$ form the maze.</li>
  </ul>
</div>
<p><strong>The example steps</strong>, on a maze with some walls already down:</p>
<ul>
  <li><strong>Removing a wall</strong> {{9L23}} {{9L24}}: pick (8,14). [[duf-find|Find]](8) = 7 and Find(14) = 20. $7 \ne 20$, so the wall comes down and [[duf-union|Union]](7,20) gives {1,2,<u>7</u>,8,9,13,19,14,20,26,27}.</li>
  <li><strong>No removing</strong> {{9L25}}: pick (19,20). Now both cells are in that set, so the wall stays.</li>
  <li><strong>At the end</strong> {{9L26}}: $S$ has one set, $\{1, 2, 3, \dots, 36\}$, and the walls still in $E$ are the maze.</li>
</ul>
<div class="algo-mount sv-mount" data-sv="maze"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ The last set on {{9L24}} and {{9L25}} lists 39</span>
  <p>There is no cell 39. {{9L23}} has the right set, {22,23,24,29,30,32,33,<u>34</u>,35,36}, with 30 in that place. The site uses 30. {{added}}</p>
</aside>
<p><strong>How many walls come down?</strong> $S$ starts with 36 sets, and every [[duf-union|Union]] removes one set. So exactly 35 walls come down, whatever the shuffle, and $60 - 35 = 25$ remain. The slides show only the two picks above; the rest of the wall order in the animation is added. {{added}}</p>
<h3>Try it</h3>
<div class="ex-mount" data-ex="mazeByHand"></div>`,
    init(root) { SetsView.mount(root.querySelector('[data-sv]'), Algorithms.maze, {}); },
  };

  E.w9KruskalDuf = {
    id: 'w9-kruskal-duf', title: 'Kruskal with Disjoint Union / Find', algo: true, exercise: true, slides: range('9L', 27, 31),
    html: String.raw`
<p><strong>Back to [[kruskal|Kruskal]]</strong> {{9L28}}:</p>
<ul>
  <li>The [[duf|sets]] correspond to ==components of the graph that are connected by <span class="nt">tree edges</span>==.</li>
  <li>Initially, there are no edges and each [[vertex|vertex]] forms a [[connected-component|connected component]].</li>
  <li>Each time an [[edge|edge]] $e = (v, u)$ is considered, the algorithm checks the components of $u$ and $v$. If they are ==in the same set, then adding $e$ will close a [[cycle]]==. Otherwise, $e$ can be added to the [[spanning-tree|spanning tree]].</li>
</ul>
<div class="box definition">
  <span class="box-label">Kruskal's Algorithm with DU/F {{9L31}}</span>
<pre class="code-block">Sort the edges by increasing cost;
Initialize T to be empty;
for each edge {i,j} chosen in increasing order do
   u := Find(i);
   v := Find(j);
   if (u ≠ v) then
      add {i,j} to T;
      Union(u,v);</pre>
</div>
<p><strong>The slides' three steps</strong>, on the [[graph|graph]] of {{9L8}}. After {7,4}, {2,1}, {7,5}, {5,6} the sets are named 7, 1 and 3 {{9L27}}.</p>
<ul>
  <li>{{9L27}} {5,4}: [[duf-find|Find]](5) = 7 and Find(4) = 7. Same set, so {5,4} is ==not added== to $T$.</li>
  <li>{{9L29}} {1,6}: Find(1) = 1 and Find(6) = 7. Different sets, so ==add {1,6} to $T$, and unite the sets==.</li>
  <li>{{9L30}} [[duf-union|Union]](1,7) gives two sets, named 7 and 3.</li>
</ul>
<div class="algo-mount sv-mount" data-sv="kruskal"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{9L30}}: Union(1,7) keeps the name 7</span>
  <p>In {{9L12}} and {{9L24}} the united set keeps the ==first== name of the Union, and here the ==second==. Both are fine: the name can be any member. In all three it is the name of the larger set. {{added}}</p>
</aside>
<aside class="callout caution">
  <span class="callout-title">⚠️ Easy to miss</span>
  <p>Union gets ==!!$u$ and $v$!!==, the names that Find returned, not the endpoints $i$ and $j$. {{added}}</p>
</aside>
<h3>Try it</h3>
<div class="ex-mount" data-ex="kruskalFindL"></div>`,
    init(root) { SetsView.mount(root.querySelector('[data-sv]'), Algorithms.kruskalDuf, { presets: '9L27', mode: 'lecture' }); },
  };

  E.w9KruskalTime = {
    id: 'w9-kruskal-time', title: "Amortized complexity and Kruskal's running time", slides: ['9L32', '9L33'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Amortized complexity {{9L32}}</span>
  <p><span class="nt">Disjoint union</span>/find can be implemented such that ==the average time per operation is essentially a constant==. An individual operation can be costly, but ==over time the average cost per operation is not==. This is its <dfn data-term="amortized">amortized complexity</dfn>.</p>
  <p>On average, each [[duf|Union/Find]] operation takes $O(\alpha(m,n))$ time, where $\alpha$ is the <dfn data-term="inverse-ackermann">inverse Ackermann function</dfn>. ==Practically, this is a constant.==</p>
</div>
<p><strong>Evaluation of [[kruskal|Kruskal]]</strong> {{9L33}}. $G$ has $n$ [[vertex|vertices]] and $m$ [[edge|edges]].</p>
<ol>
  <li>Sort the edges: $O(m \log m)$.</li>
  <li>Traverse the sorted edge list using efficient UF: $O(m\,\alpha(m,n))$.</li>
</ol>
<div class="box theorem">
  <span class="box-label">Total {{9L33}}</span>
  <p>Kruskal's total time is ==$O(m \log m)$==.</p>
</div>
<p>The sorting dominates. Where $O(m\,\alpha(m,n))$ comes from: each edge takes 2 [[duf-find|Finds]], and $T$ gets $n - 1$ edges, so there are $2m$ Finds and $n - 1$ [[duf-union|Unions]]. $G$ is [[connected]], so $n - 1 \le m$, and that is $O(m)$ operations. {{added}}</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ Easy to miss</span>
  <p>$O(\alpha(m,n))$ is !!an average over the operations!!. A single Find may take longer, so the bound is for the whole run of Kruskal, not for each edge. {{added}}</p>
</aside>`,
  };

  E.w9Prim = {
    id: 'w9-prim', title: "Prim's algorithm: the blue rule on one growing tree", algo: true, exercise: true, slides: range('9L', 34, 42),
    html: String.raw`
<p><dfn data-term="prim">Prim's algorithm</dfn> is another algorithm that follows the [[blue-rule|blue]]/[[red-rule|red rules]] {{9L34}}.</p>
<div class="box definition">
  <span class="box-label">Prim's Algorithm {{9L34}}</span>
  <ul>
    <li>During the algorithm, the blue [[edge|edges]] form ==a single [[tree]] $T$==.</li>
    <li>Every [[vertex|vertex]] is either "already in the blue tree" or "isolated" (none of its <span class="nt">adjacent</span> edges is blue).</li>
    <li>Initially, the blue tree consists of ==one vertex and no edges==.</li>
    <li>In every iteration we apply the blue rule. ==The [[cut]] is defined by the vertices of the blue tree.==</li>
  </ul>
  <p><strong>In general</strong> {{9L36}}: in every iteration we add to $T$ the ==cheapest edge in the cut induced by the vertices that are already in $T$==.</p>
</div>
<p>Note: in [[kruskal|Kruskal's algorithm]] we may have a forest of many blue trees {{9L34}}.</p>
<p><strong>The example</strong>, on the [[graph|graph]] of {{9L8}}, beginning with node 1:</p>
<ol>
  <li>Apply the blue rule on the cut induced by 1 {{9L35}}: (1,2), cost 1.</li>
  <li>Apply it on the cut induced by {1,2} {{9L36}}: (2,7), cost 3.</li>
  <li>For each vertex not in the tree, maintain ==the cheapest edge to a vertex in the tree (if exists)== {{9L37}}; these are the orange edges. The cheapest of them is (7,4), cost 0.</li>
  <li>Then (7,5), cost 1 {{9L38}}; (5,6), cost 2 {{9L39}}; (2,3), cost 3 {{9L40}}. The tree is complete {{9L41}}.</li>
</ol>
<div class="algo-mount" data-algo="prim" data-presets="9L35" data-modes="steps"></div>
<p>Dotted edges are the cut, solid orange edges are the best edge of each outside vertex, blue edges are $T$.</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ Prim and Kruskal found different trees</span>
  <p>In step 2, (2,7), (1,6) and (2,3) all cost 3, and the slides take (2,7). Kruskal took {1,6} instead ({{9L29}}). Both trees cost 10, and they are the only two [[mst|MSTs]] of this graph (computed). {{added}}</p>
</aside>
<div class="box theorem">
  <span class="box-label">Correctness proof for Prim {{9L42}}</span>
  <p>Prim repeatedly executes the blue rule ($n - 1$ times). In each step we consider the cut defined by the vertices that are already in $T$.</p>
</div>
<p>The blue rule needs a cut ==with no blue edge==. Every blue edge has both endpoints in $T$, so none crosses this cut. And as $G$ is [[connected]], some edge does cross it until $T$ has all the vertices. So each step is a legal blue rule, and by the theorem of {{9L6}} the $n - 1$ blue edges are an MST. {{added}}</p>
<h3>Try it</h3>
<div class="ex-mount" data-ex="primPickL"></div>`,
  };

  E.w9PrimData = {
    id: 'w9-prim-data', title: 'Data structures for Prim: the best-edge array and a priority queue', exercise: true, slides: ['9L43', '9L44'],
    html: String.raw`
<p>In order to implement [[prim|Prim's algorithm]]:</p>
<ol>
  <li>The [[graph|graph]] is given by [[adjacency-list|adjacency lists]]: when a node joins $T$, we need to look at all the [[edge|edges]] <span class="nt">adjacent</span> to it {{9L43}}.</li>
  <li>A <dfn data-term="best-edge-array">best-edge array</dfn> of size $|V|$, with ==two fields per node==, to and cost {{9L43}}.</li>
  <li>A [[priority-queue|priority queue]] (e.g. a binary heap) for the edges in the best-edge array, that is, the orange edges from isolated nodes to the [[tree|tree]]. It should support ==extract-min and decrease-key== {{9L44}}.</li>
</ol>
<p><strong>The array when $T = \{1, 2\}$</strong> {{9L43}}. For example, (1,5) is the cheapest edge <span class="nt">adjacent</span> to 5 in the [[cut]] induced by {1,2}, and its cost is 4:</p>
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col"></th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th><th scope="col">7</th></tr></thead>
<tbody><tr><th scope="row">to</th><td></td><td></td><td>2</td><td>-</td><td>1</td><td>1</td><td>2</td></tr><tr><th scope="row">cost</th><td></td><td></td><td>3</td><td>∞</td><td>4</td><td>3</td><td>3</td></tr></tbody></table></div>
<p><strong>After 7 joins $T$</strong> {{9L44}}, ==only the neighbors of 7 can change==: 4 gets (7, 0) and 5 gets (7, 1).</p>
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col"></th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th><th scope="col">7</th></tr></thead>
<tbody><tr><th scope="row">to</th><td></td><td></td><td>2</td><td>7</td><td>7</td><td>1</td><td></td></tr><tr><th scope="row">cost</th><td></td><td></td><td>3</td><td>0</td><td>1</td><td>3</td><td></td></tr></tbody></table></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Easy to miss</span>
  <p>The array keeps ==!!one!! edge per outside [[vertex|vertex]]==, not the whole cut. With $T = \{1, 2, 7\}$ the edge (1,5) still crosses the cut, but (7,5) is cheaper, so (1,5) is forgotten. It will not be needed again: once 7 is in the tree, (7,5) crosses the cut whenever (1,5) does, and it is cheaper. {{added}}</p>
</aside>
<h3>Try it</h3>
<div class="ex-mount" data-ex="bestEdgeArrayL"></div>`,
  };

  E.w9PrimTime = {
    id: 'w9-prim-time', title: 'Evaluation of Prim', slides: ['9L46'],
    html: String.raw`
<p>The running time of [[prim|Prim's algorithm]], with the data structures above:</p>
<ul>
  <li>[[priority-queue|Priority queue]]: $O(\log n)$ per operation, using a binary heap {{9L46}}.</li>
  <li>==$O(m + n)$ priority queue operations== {{9L46}}:
    <ul>
      <li>An [[edge|edge]] is considered when a [[vertex|vertex]] [[incident]] to it joins the [[tree]].</li>
      <li>Every node is added to the tree once.</li>
    </ul></li>
</ul>
<div class="box theorem">
  <span class="box-label">Prim's running time {{9L46}}</span>
  <p>Time complexity is $O((m + n) \log n)$ [ ==$= O(m \log n)$==, we assume $G$ is [[connected]] ].</p>
  <p>Can be reduced to ==$O(m + n \log n)$== when using [[fibonacci-heap|Fibonacci heaps]].</p>
</div>
<p>Each edge is considered twice, once from each endpoint, and causes at most one decrease-key each time; each vertex causes one extract-min. "Connected" is what gives $n - 1 \le m$, so that $n$ disappears into $m$. The recitation counts the same way ({{9R53}}). {{added}}</p>
<aside class="callout intuition">
  <span class="callout-title">You have seen this count before</span>
  <p>[[dijkstra|Dijkstra's algorithm]] has the same structure, one extract-min per vertex and at most one decrease-key per look at an edge, so it has the same bounds. {{added}}</p>
</aside>`,
  };

  E.w9PrimCode = {
    id: 'w9-prim-code', title: "Prim's algorithm: the pseudo-code", algo: true, slides: ['9L47'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Prim's Algorithm {{9L47}}</span>
<pre class="code-block"> 1. for each u ∈ V:
 2.    u.cost ← ∞
 3.    u.parent ← null
 4. r.cost ← 0
 5. Q ← V
 6. while Q is not empty:
 7.    u ← extract-min(Q)
 8.    for each v adjacent to u:
 9.       if v in Q and c(u,v) < v.cost:
10.          v.parent ← u
11.          v.cost ← c(u,v)
12. T = {(v, v.parent) | v ∈ V\{r} }</pre>
  <p>$r$ is the (arbitrarily selected) first node. $Q$ is a min [[priority-queue|priority queue]]. Lines 1–5 are the initialization, and the slide marks the rest as the iterations. (Line 12 is outside the loop: it runs once, at the end. {{added}})</p>
</div>
<p>This is [[prim|Prim]] with its data structures. Line 8 goes over the vertices [[adjacent]] to $u$. The two fields of the [[best-edge-array|best-edge array]], to and cost, are $v.parent$ and $v.cost$ here. {{added}}</p>
<div class="algo-mount" data-algo="prim" data-presets="9L35" data-modes="code"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Easy to miss</span>
  <ul>
    <li>Line 9 checks ==!!$v$ in $Q$!!==: without it, a cheap edge would change the parent of a [[vertex|vertex]] that is already in the [[tree|tree]]. {{added}}</li>
    <li>Line 9 compares ==!!$c(u,v)$ alone!!==, the cost of one [[edge|edge]]. [[dijkstra|Dijkstra]] compares $u.d + w(u,v)$, the length of a whole [[path|path]]. That is the only real difference between the two codes, and the trees they build are usually different. {{added}}</li>
    <li>Line 12 omits $r$, the only vertex with no parent at the end. So $T$ has $n - 1$ edges. {{added}}</li>
  </ul>
</aside>
<p>The animation starts from $r = 1$ and follows {{9L35}}–{{9L41}}. After 2 and after 7 leave $Q$, cost and parent are exactly the arrays of {{9L43}} and {{9L44}}. {{added}}</p>`,
  };

  E.w9Compare = {
    id: 'w9-compare', title: 'Kruskal vs Prim', slides: ['9L48'],
    html: String.raw`
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col">[[kruskal|Kruskal]] {{9L48}}</th><th scope="col">[[prim|Prim]] {{9L48}}</th></tr></thead>
<tbody><tr><td>Simple</td><td>More complicated</td></tr><tr><td>Good with [[sparse-graph|sparse graphs]]: $O(m \log m)$</td><td>Better for [[dense-graph|dense graphs]]: $O(m \log n)$</td></tr></tbody></table></div>
<p><strong>Note</strong> {{9L48}}: ==$O(\log n) = O(\log m)$==, since $n - 1 \le m < n^2$ implies $\log m < \log n^2 = 2 \log n$.</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ Then why is Prim better for dense graphs?</span>
  <p>By the note, $O(m \log m)$ and $O(m \log n)$ are the same bound. The gain comes from the [[fibonacci-heap|Fibonacci heap]] version of {{9L46}}, $O(m + n \log n)$. On a dense [[graph|graph]], with $m$ about $n^2$, that is $O(n^2)$, against Kruskal's $O(n^2 \log n)$. {{added}}</p>
</aside>
<p><strong>The slide's two demos</strong> {{9L48}} (they open in a new tab):</p>
<ul>
  <li><a href="https://mist.mazurok.com/" target="_blank" rel="noopener noreferrer">demo1</a>: Prim and Kruskal side by side. {{added}}</li>
  <li><a href="https://www.algostructure.com/specials/maze.php" target="_blank" rel="noopener noreferrer">demo2</a>: building a maze with Prim and with Kruskal. {{added}}</li>
</ul>`,
  };

  E.w9Sample1 = {
    id: 'w9-sample1', title: 'Sample problem 1: is the path in every MST cheap?', exercise: true, slides: range('9L', 50, 52),
    html: String.raw`
<p><strong>The problem</strong> {{9L50}}. Let $G$ be a [[connected]] [[undirected-graph|undirected graph]] with positive edge weights. An [[edge|edge]] is considered ==cheap if its weight is less than 10==. It is known that for two [[vertex|vertices]] $a, b \in V$, there exists a [[path]] connecting $a$ and $b$ consisting of cheap edges.</p>
<p>Prove or give a counter example: ==in !!every!! [[mst|MST]] of $G$, the (only) path connecting $a$ and $b$ consists of cheap edges==.</p>
<h3>Try it first</h3>
<div class="ex-mount" data-ex="cheapPathL"></div>
<details class="proof" open><summary>Proof: it is true {{9L51}} {{9L52}}</summary>
<p>Let $T$ be an MST of $G$. Consider the run of [[kruskal|Kruskal]] that produces $T$ (<a href="#e-w9-r-ex2">such a run exists for any MST</a>: the recitation proves it).</p>
<p>Consider the time-point ==after all cheap edges were considered==: $c(e_1) \le c(e_2) \le \dots \le c(e_m)$, where $e_1, \dots, e_k$ are the cheap edges, already considered, and $e_{k+1}, \dots, e_m$ are the non-cheap edges, not considered yet. We show that ==$a$ and $b$ are already connected at this time-point==, implying that the path connecting them is as required.</p>
<p>Assume by contradiction that $a$ and $b$ are not in the same [[connected-component|connected component]]. Let $p$ be a path connecting $a$ and $b$ consisting of cheap edges. Since $a$ and $b$ are not in the same component, ==there must be an edge in $p$ whose endpoints are in different components==. This edge was considered already (weight < 10) and was supposed to be included in the MST: a contradiction to Kruskal's operation.</p>
</details>
<aside class="callout intuition">
  <span class="callout-title">Two steps the proof leaves to you {{added}}</span>
  <p><strong>Why "already connected" is enough:</strong> the edges Kruskal has at that time are all cheap, and they connect $a$ and $b$. Kruskal never removes an edge, and $T$ has only one $a$–$b$ path, so that cheap path is it.</p>
  <p><strong>Why the skipped edge is a contradiction:</strong> its endpoints are in different components now, so they were in different components when it was considered (components only merge). It closed no [[cycle]] then, so Kruskal had to add it.</p>
</aside>
<p>Nothing in the proof uses the number 10: it works for any threshold. Sample problem 2 uses it with $\alpha$. {{added}}</p>`,
  };

  E.w9Sample2 = {
    id: 'w9-sample2', title: 'Sample problem 2: edges of maximal weight in an MST', algo: true, exercise: true, slides: range('9L', 53, 56),
    html: String.raw`
<p><strong>The problem</strong> {{9L53}}. Given is an [[undirected-graph|undirected]] [[connected|connected graph]] $G = (V, E)$ with positive edge weights. Let $\alpha$ be the ==maximal cost of an edge==, that is, $\forall e \in E, w(e) \le \alpha$, and for at least one [[edge|edge]] $w(e) = \alpha$. Is it true that every [[mst|MST]] of $G$ includes ==the same number of edges of weight $\alpha$==? If YES, describe an algorithm, as efficient as you can, that returns this number. If NO, give a counter example.</p>
<div class="box definition">
  <span class="box-label">Yes. Algorithm {{9L54}}</span>
  <ol>
    <li>Remove from the [[graph|graph]] edges having weight $\alpha$.</li>
    <li>Use [[dfs|DFS]] or [[bfs|BFS]] to count the number, $x$, of [[connected-component|connected components]] in the resulting graph.</li>
    <li>==Return $x - 1$==.</li>
  </ol>
  <p><strong>Details of step 2:</strong> loop through the vertices, starting a new BFS or DFS whenever the loop reaches a [[vertex|vertex]] that has ==not been included in a previously found connected component== (not marked by BFS or DFS). Increase $x$ by 1 with every new BFS/DFS (new component).</p>
</div>
<div class="algo-mount sv-mount" data-sv="maxEdges"></div>
<details class="proof" open><summary>Correctness {{9L55}}</summary>
<p>Assume that [[kruskal|Kruskal's algorithm]] is performed on the graph. Consider the time after all edges having weight less than $\alpha$ were considered. The number of [[duf|Union/Find]] sets at this time point ==equals $x$==, because any two vertices that are connected by edges having weight less than $\alpha$ are in the same component (by <a href="#e-w9-sample1">sample problem 1</a>).</p>
<p>Note also that these components are the same for ==any run of Kruskal, and therefore for any MST==. In the MST itself (after Kruskal terminates), there is a single component. Therefore, ==$x - 1$ edges of weight $\alpha$ should be added== in order to merge the $x$ components into a single one.</p>
</details>
<p>"Any run, and therefore any MST" uses <a href="#e-w9-r-ex2">Exercise 2 of the recitation</a>: every MST is the result of some run. {{added}}</p>
<p><strong>Complexity</strong> {{9L56}}. Assume the graph is given by [[adjacency-list|adjacency lists]]:</p>
<ul>
  <li>Step 1: scan the lists to produce the graph of edges with cost less than $\alpha$: $O(|E|)$.</li>
  <li>Step 2: DFS or BFS + marking: $O(|E|)$.</li>
  <li>Step 3: $O(1)$.</li>
</ul>
<p>All together: ==$O(|E|)$==. (In general DFS costs $O(|V| + |E|)$; here $G$ is connected, so $|V| - 1 \le |E|$. {{added}})</p>
<aside class="callout example">
  <span class="callout-title">The answer can be 0 {{added}}</span>
  <p>If the graph stays connected without its heaviest edges, $x = 1$ and no MST uses them. On the graph of {{9L8}}, $\alpha = 4$ and the answer is 0.</p>
</aside>
<h3>Try it</h3>
<div class="ex-mount" data-ex="maxEdgeCountL"></div>`,
    init(root) { SetsView.mount(root.querySelector('[data-sv]'), Algorithms.maxEdges, { presets: '9L8,9R7', preset: '9R7' }); },
  };
})();
