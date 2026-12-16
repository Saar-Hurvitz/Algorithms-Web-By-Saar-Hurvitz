/* Part B: Recitation 9 entries (order is set in week.js). Writing syntax: top of js/course.js. */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);

  E.w9RMst = {
    id: 'w9-r-mst', title: 'The MST problem and the blue and red rules', recap: true, slides: ['9R4', '9R5'],
    html: String.raw`
<p>Recap of <a href="#e-w8-mst">the MST problem</a> {{9R4}}: <strong>input</strong>, an [[undirected-graph|undirected]] [[connected|connected graph]] $G = (V, E)$ and a cost function $c: E \to \mathbb{R}^+$, where $c(e)$ is the cost of [[edge|edge]] $e$. <strong>Output</strong>, a [[spanning-tree|spanning tree]] $T$ with minimum total cost, that is, $T$ that minimizes $c(T) = \sum_{e \in T} c(e)$: an [[mst|MST]].</p>
<p>And of <a href="#e-w8-rules">the generic algorithm</a> {{9R5}}:</p>
<ol>
  <li><strong>[[blue-rule|Blue Rule]]:</strong> let $U$ be a [[cut]] with ==no blue edges==. Select an ==uncolored== edge in $U$ of ==minimum weight== and color it blue.</li>
  <li><strong>[[red-rule|Red Rule]]:</strong> let $C$ be a [[cycle]] with ==no red edges==. Select an ==uncolored== edge of $C$ of ==maximum weight== and color it red.</li>
</ol>`,
  };

  E.w9RKruskal = {
    id: 'w9-r-kruskal', title: 'Kruskal with a disjoint-set, on the recitation graph', algo: true, exercise: true, slides: range('9R', 6, 18),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Algorithm 1 Kruskal(G, w) {{9R6}}</span>
<pre class="code-block">1: A ← E sorted by w(e) in non-decreasing order
2: T ← {}
3: for each edge e ∈ A in increasing order do
4:    if adding e does not form a cycle in T then
5:       T = T ∪ {e}</pre>
  <p><strong>Data structure:</strong> a [[duf|disjoint-set]], which supports [[duf-find|Find(a)]] and [[duf-union|Union(a,b)]].</p>
</div>
<p>Step 4 can be done with ==at most 2 find operations and one Union==. Why? ==Because $T$ is a forest== {{9R6}}.</p>
<p>The reason in full: a set holds the [[vertex|vertices]] of one [[tree]] of the forest $T$. Two vertices of the same tree are already joined by a [[path]] in $T$, so an [[edge|edge]] between them closes a [[cycle]]; an edge between two different trees closes none. So comparing two Finds answers the question of line 4. {{added}}</p>
<p><strong>The run</strong> of [[kruskal|Kruskal]] on the [[graph|graph]] of {{9R7}}. The sorted edges are 1, 3, 4, 5, 7, 9, 11, 12, 15 {{9R8}}, and the sets are:</p>
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col">Edge</th><th scope="col">Sets after it</th><th scope="col">Slide</th></tr></thead><tbody>
<tr><td>(start)</td><td>{a}, {b}, {c}, {d}, {e}, {f}, {g}, {h}</td><td>{{9R9}}</td></tr>
<tr><td>1 (a,f)</td><td>{a,f}, {b}, {c}, {d}, {e}, {g}, {h}</td><td>{{9R10}}</td></tr>
<tr><td>3 (c,b)</td><td>{a,f}, {b,c}, {d}, {e}, {g}, {h}</td><td>{{9R11}}</td></tr>
<tr><td>4 (g,h)</td><td>{a,f}, {b,c}, {g,h}, {d}, {e}</td><td>{{9R12}}</td></tr>
<tr><td>5 (a,b)</td><td>{a,b,c,f}, {g,h}, {d}, {e}</td><td>{{9R13}}</td></tr>
<tr><td>7 (e,d)</td><td>{a,b,c,f}, {g,h}, {d,e}</td><td>{{9R14}}</td></tr>
<tr><td>9 (e,f)</td><td>{a,b,c,d,e,f}, {g,h}</td><td>{{9R15}}</td></tr>
<tr><td>11 (d,c), 12 (d,b)</td><td>both endpoints in the same set: not added</td><td>{{9R16}} {{9R17}}</td></tr>
<tr><td>15 (f,g)</td><td>{a,b,c,d,e,f,g,h}</td><td>{{9R18}}</td></tr>
</tbody></table></div>
<div class="algo-mount sv-mount" data-sv="kruskal"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{9R6}}: the Union belongs to line 5</span>
  <p>Line 4 itself needs only the two Finds. The Union is done when the edge is added, in line 5. The slide counts them together. {{added}}</p>
</aside>
<p>This is the graph of <a href="#e-w8-r-kruskal">week 8</a> ({{8R44}}). Its vertices had no names there, so the letters A–H of week 8 were added by the site, and they differ from the official a–h of {{9R7}}. The [[mst|MST]] is the same, cost 44. {{added}}</p>
<h3>Try it</h3>
<div class="ex-mount" data-ex="kruskalFindR"></div>`,
    init(root) { SetsView.mount(root.querySelector('[data-sv]'), Algorithms.kruskalDuf, { presets: '9R7', mode: 'recitation' }); },
  };

  E.w9RKruskalTime = {
    id: 'w9-r-kruskal-time', title: "Kruskal's time complexity", recap: true, slides: ['9R19'],
    html: String.raw`
<p>Recap of <a href="#e-w9-kruskal-time">the lecture's evaluation</a> of [[kruskal|Kruskal]] {{9R19}}:</p>
<ul>
  <li>Sorting the [[edge|edges]] takes $O(m \log m)$.</li>
  <li>For each edge $e$, check if adding $e$ to $T$ forms a [[cycle]]. Over all edges: ==$O(m) \cdot (2\,find + union)$==.
    <ul>
      <li>Naïve [[duf|disjoint-set]] implementation: $O(m \log n)$.</li>
      <li>Possible: $O(\alpha(m) \cdot m)$.</li>
    </ul></li>
  <li>Total time: ==$O(m \log m)$==.</li>
</ul>
<p>So ==even the naïve implementation gives the same total==, because the sorting already costs $O(m \log m)$. The recitation writes the [[inverse-ackermann|inverse Ackermann function]] with one argument, $\alpha(m)$; the lecture writes $\alpha(m, n)$ ({{9L32}}). {{added}}</p>`,
  };

  E.w9REx1 = {
    id: 'w9-r-ex1', title: 'Exercise 1: the most yellow MST', algo: true, exercise: true, slides: ['9R20', '9R21', '9R33'],
    html: String.raw`
<p><strong>The exercise</strong> {{9R20}}. Let $G = (V, E)$ be an [[undirected-graph|undirected]] weighted [[graph|graph]], and assume some [[edge|edges]] are yellow. Suggest an algorithm to find the <dfn data-term="most-yellow-mst">most yellow MST</dfn>: an [[mst|MST]] with the ==maximal number of yellow edges among all MSTs==.</p>
<p>The slide's example is a triangle with all weights 1 and two yellow edges. It has 3 MSTs, and the algorithm should return the most yellow one, the two yellow edges.</p>
<div class="box definition">
  <span class="box-label">Solution {{9R21}} {{9R33}}</span>
  <p>Run [[kruskal|Kruskal algorithm]], where in the sorting stage ==break ties in favor of yellow edges==.</p>
  <p><strong>Time complexity</strong> {{9R33}}: the complexity of running Kruskal, $O(m \log n)$.</p>
</div>
<div class="algo-mount sv-mount" data-sv="yellow"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Easy to miss</span>
  <p>Yellow only decides ==!!between edges of equal weight!!==. A yellow edge never goes before a lighter black edge: the result must first of all be an MST. {{added}}</p>
</aside>
<p>{{9R20}} doesn't say that $G$ is [[connected]], but it must be, or it has no [[spanning-tree|spanning tree]]. The second graph of the animation is the lecture's ({{9L8}}) with a yellow coloring we added: its two MSTs have 2 and 1 yellow edges. {{added}}</p>
<h3>Try it</h3>
<div class="ex-mount" data-ex="yellowPick"></div>`,
    init(root) { SetsView.mount(root.querySelector('[data-sv]'), Algorithms.yellowMst, { presets: '9R20,9L8y', preset: '9L8y' }); },
  };

  E.w9REx1Proof = {
    id: 'w9-r-ex1-proof', title: 'Exercise 1: why the algorithm is correct', slides: range('9R', 22, 32),
    html: String.raw`
<p>Denote by $T^{ALG} = (V, E^{ALG} \subseteq E)$ the [[tree|tree]] returned by the algorithm. From the correctness of [[kruskal|Kruskal]], $T^{ALG}$ is an [[mst|MST]]. Need to prove: this is the [[most-yellow-mst|most yellow MST]] {{9R22}}.</p>
<p>Assume towards contradiction that a more yellow MST exists, and let $T^{yel} = (V, E^{yel} \subseteq E)$ be a more yellow MST ==which is closest to $T^{ALG}$==, meaning $|E^{ALG} \cap E^{yel}|$ is maximal {{9R22}}.</p>
<p><strong>The two edges</strong> {{9R23}}:</p>
<ul>
  <li>Let $e^{yel} = (a, b) \in E^{yel} \setminus E^{ALG}$ be ==a yellow [[edge|edge]] in $T^{yel}$ that does not appear in $T^{ALG}$== (there is such an edge since $T^{yel}$ is more yellow).</li>
  <li>Denote by $A$, $B = V \setminus A$ the two [[connected-component|connected components]] resulting from the removal of $e^{yel}$ from $T^{yel}$.</li>
  <li>Consider the [[path]] $p$ joining the endpoints of $e^{yel}$ in $T^{ALG}$. Since $e^{yel}$ connects $A$ and $B$, so does $p$, and therefore ==there exists an edge $e^{ALG}$ in $p$ that connects $A$ and $B$==.</li>
</ul>
<p><strong>Consider the [[cut]] $(A, B)$</strong> {{9R24}}–{{9R26}}. Solid edges are in the tree, dashed ones are not. Swap the two edges to see that both results are again trees, as Claim 1 says {{9R27}}:</p>
<div class="fig-mount" data-fig="swap"></div>
<details class="proof" open><summary>Claim 1. The edges $e^{yel}$ and $e^{ALG}$ have the same weight {{9R27}} {{9R28}}</summary>
<p>Note that $E^{ALG} \setminus \{e^{ALG}\} \cup \{e^{yel}\}$ forms a ST, and also $E^{yel} \setminus \{e^{yel}\} \cup \{e^{ALG}\}$ forms a ST. Therefore:</p>
<ul>
  <li>$w(e^{yel}) > w(e^{ALG})$ contradicts the fact that $T^{yel}$ is an MST.</li>
  <li>$w(e^{yel}) < w(e^{ALG})$ contradicts the fact that $T^{ALG}$ is an MST.</li>
</ul>
</details>
<details class="proof" open><summary>Claim 2. $e^{ALG}$ is yellow {{9R29}}</summary>
<p>By Claim 1, $e^{ALG}$ and $e^{yel}$ have the same weight. In our algorithm ==$e^{ALG}$ was chosen before $e^{yel}$==. Since yellow edges have high priority, $e^{ALG}$ must be yellow.</p>
</details>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{9R29}} doesn't say why $e^{ALG}$ came first</span>
  <p>$e^{yel}$ is not in $T^{ALG}$, so Kruskal rejected it, because it closed a [[cycle]] with edges that were ==already in $T$==. In $T^{ALG}$ the only path between $a$ and $b$ is $p$, so all of $p$, including $e^{ALG}$, was chosen before $e^{yel}$ was considered. {{added}}</p>
</aside>
<p><strong>Define a new tree</strong> {{9R30}} $T' = (V, E' = E^{yel} \setminus \{e^{yel}\} \cup \{e^{ALG}\})$: the tree formed by removing $e^{yel}$ and adding $e^{ALG}$. Since both $e^{ALG}$ and $e^{yel}$ are yellow, ==$T'$ and $T^{yel}$ have the same number of yellow edges==.</p>
<details class="proof" open><summary>Claim 3. $T'$ is an MST {{9R31}} {{9R32}}</summary>
<p>$T'$ was produced by connecting two [[spanning-tree|spanning trees]] (of $A$ and $B$). Therefore, it spans the entire [[graph|graph]] and has no cycles, and $w(e^{ALG}) = w(e^{yel})$.</p>
</details>
<p><strong>The contradiction</strong> {{9R31}} {{9R32}}: since both edges are yellow and have the same weight, we have $|E^{ALG} \cap E^{yel}| < |E^{ALG} \cap E'|$. We get that $T'$ is an MST ==closer to $T^{ALG}$ than $T^{yel}$==, which is a contradiction to the choice of $T^{yel}$ as the most yellow MST closest to $T^{ALG}$. ∎</p>
<aside class="callout intuition">
  <span class="callout-title">Two details {{added}}</span>
  <p><strong>Why the intersection grows:</strong> we removed $e^{yel} \notin E^{ALG}$ and added $e^{ALG} \in E^{ALG}$. And $e^{ALG}$ was not in $E^{yel}$ before: the only edge of $T^{yel}$ between $A$ and $B$ is $e^{yel}$.</p>
  <p><strong>"A more yellow" and "the most yellow":</strong> {{9R22}} chooses a more yellow MST, and {{9R31}} calls it the most yellow one. Both work: $T'$ has as many yellow edges as $T^{yel}$, so it is also more yellow than $T^{ALG}$, and closer to it.</p>
</aside>
<p>This is an [[exchange-argument|exchange argument]]: among the better solutions take the one closest to ours, then bring it one edge closer. {{added}}</p>`,
    init(root) {
      const host = root.querySelector('[data-fig]');
      const N = [['L', 60, 130], ['a', 150, 40], ['m1', 150, 130], ['l1', 150, 220], ['b', 350, 40], ['m2', 350, 130], ['l2', 350, 220], ['R', 440, 130]];
      const EDGES = [['L', 'a'], ['L', 'm1'], ['L', 'l1'], ['a', 'b'], ['a', 'm2'], ['m1', 'm2'], ['m1', 'l2'], ['l1', 'l2'], ['b', 'R'], ['m2', 'R'], ['l2', 'R']];
      const ids = N.map(n => n[0]), YEL = 3, ALG = 4;
      const trees = { yel: [0, 1, 2, 3, 8, 9, 10], alg: [0, 4, 5, 6, 7, 8, 10] };
      host.innerHTML = '<div class="ex-controls"><button type="button" class="ex-btn primary" aria-pressed="false">Swap the two edges</button></div><div class="mz-figs"></div><p class="ex-msg" aria-live="polite"></p>';
      const btn = host.querySelector('button'), box = host.querySelector('.mz-figs'), msg = host.querySelector('.ex-msg');
      const make = () => {
        const f = document.createElement('figure'); f.innerHTML = '<div></div><figcaption></figcaption>'; box.appendChild(f);
        return { cap: f.lastChild, gv: GraphView.create(f.firstChild, { nodes: N.map(([id, x, y]) => ({ id, x, y, label: id === 'a' || id === 'b' ? id : '' })), edges: EDGES.map(([from, to], i) => ({ id: `e${i}`, from, to, label: i === YEL ? 'e_yel' : i === ALG ? 'e_ALG' : '' })), width: 500, height: 260, r: 17, directed: false, edgeLabels: true, ariaLabel: 'A tree and the cut (A, B), slide 24' }) };
      };
      const views = { yel: make(), alg: make() };
      let swapped = false;
      const draw = () => {
        for (const key of ['yel', 'alg']) {
          const [out, into] = key === 'yel' ? [YEL, ALG] : [ALG, YEL], t = swapped ? [...trees[key].filter(k => k !== out), into] : trees[key], { gv, cap } = views[key];
          EDGES.forEach((e, k) => gv.setEdgeState(`e${k}`, k === YEL ? (t.includes(k) ? 'yel-in' : 'yel-out') : t.includes(k) ? (k === ALG ? 'mst-blue' : 'out') : 'gone'));
          ids.forEach(v => gv.setNodeState(v, ['L', 'a', 'm1', 'l1'].includes(v) ? 'g1' : 'g3'));
          const ok = GraphLogic.treeStatus(ids, t.map(k => EDGES[k]));
          cap.innerHTML = `${key === 'yel' ? (swapped ? "T′: T<sup>yel</sup> with e<sub>ALG</sub> in place of e<sub>yel</sub>" : 'T<sup>yel</sup>') : swapped ? 'T<sup>ALG</sup> with e<sub>yel</sub> in place of e<sub>ALG</sub>' : 'T<sup>ALG</sup>'}: ${t.length} edges, ${ok.connected && ok.acyclic ? 'a spanning tree' : 'not a tree'}`;
        }
        btn.setAttribute('aria-pressed', String(swapped)); btn.textContent = swapped ? 'Swap back' : 'Swap the two edges';
        msg.textContent = swapped ? 'Each tree lost its only marked edge between A and B and got the other one. Both are spanning trees again, so if one of the two edges were lighter, one of the MSTs could be improved.' : 'Side A is one color and side B the other. Both marked edges cross the cut (A, B).';
      };
      btn.addEventListener('click', () => { swapped = !swapped; draw(); });
      draw();
    },
  };

  E.w9REx2 = {
    id: 'w9-r-ex2', title: 'Exercise 2: every MST is the result of some run of Kruskal', exercise: true, slides: ['9R34', '9R35'],
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Claim {{9R34}}</span>
  <p>For ==!!any!! [[mst|MST]] of $G$, there exists a run of [[kruskal|Kruskal]] that finds it==.</p>
</div>
<p><strong>Intuition</strong> {{9R35}}: let $T$ be some MST. According to the previous exercise, if we color the [[edge|edges]] of $T$ in yellow, and compute the [[most-yellow-mst|most yellow MST]], we will get $T$.</p>
<details class="proof" open><summary>Proof {{9R35}}</summary>
<p>Let $T$ be some MST. Define a coloring of the edges in the following way: ==if $e \in T$ color $e$ yellow, if $e \notin T$ color $e$ black==. Next, run the algorithm for the most yellow MST. From <a href="#e-w9-r-ex1">Exercise 1</a>, we will get $T$.</p>
</details>
<p>Why exactly $T$: $T$ has $n - 1$ yellow edges, and those are all the yellow edges. Any other [[spanning-tree|spanning tree]] also has $n - 1$ edges but misses one of them, so it has fewer yellow edges. So $T$ is the only most yellow MST. And the algorithm of Exercise 1 is a legal run of Kruskal: it only chooses the order of the ties. {{added}}</p>
<p>The lecture uses this claim in <a href="#e-w9-sample1">sample problem 1</a> ({{9L51}}) and <a href="#e-w9-sample2">sample problem 2</a>.</p>
<h3>Try it</h3>
<p>The [[graph|graph]] of {{9L8}} has two MSTs: Kruskal found one, [[prim|Prim]] the other. Pick either, and order the ties so that Kruskal finds it. {{added}}</p>
<div class="ex-mount" data-ex="orderForTree"></div>`,
  };

  E.w9REx3 = {
    id: 'w9-r-ex3', title: 'Exercise 3: the same order of weights gives the same MSTs', exercise: true, slides: ['9R36', '9R37'],
    html: String.raw`
<p><strong>The exercise</strong> {{9R36}}. Let $G = (V, E)$ be an [[undirected-graph|undirected]] [[connected|connected graph]] and let $w, w': E \to \mathbb{R}^+$ be two weight functions such that</p>
<p>$$\forall e_1, e_2 \in E: \quad w(e_1) \le w(e_2) \iff w'(e_1) \le w'(e_2).$$</p>
<p>Show that ==$T$ is an [[mst|MST]] w.r.t. $w$ iff $T$ is an MST w.r.t. $w'$==.</p>
<p><strong>The example</strong> {{9R36}}: $w(ab) = 3$, $w(ac) = 5$, $w(bc) = 8$ and $w'(ab) = 1$, $w'(ac) = 9$, $w'(bc) = 10$. In both weight functions $ab \le ac \le bc$.</p>
<details class="proof" open><summary>Solution {{9R37}}</summary>
<p>$\Rightarrow$ Let $T$ be some MST w.r.t. $w$. We know that there is ==some run of [[kruskal|Kruskal]] that returns $T$== (<a href="#e-w9-r-ex2">Exercise 2</a>). Assume the [[edge|edge]] order that returns $T$ is given by $e_1, \dots, e_m$ and that $w(e_1) \le \dots \le w(e_m)$. This implies $w'(e_1) \le \dots \le w'(e_m)$. Thus, ==running Kruskal with the weight function $w'$ using this edge order will yield $T$==. Hence, $T$ is an MST w.r.t. $w'$.</p>
<p>$\Leftarrow$ Same (replace $w$ with $w'$ and vice versa).</p>
</details>
<aside class="callout intuition">
  <span class="callout-title">The idea to remember</span>
  <p>Kruskal only ==compares== weights; it never adds them. So only the order of the weights matters, not their values. This is not true for shortest [[path|paths]], where sums of weights are compared. {{added}}</p>
</aside>
<aside class="callout caution">
  <span class="callout-title">⚠️ Easy to miss</span>
  <p>The condition is an ==!!iff!!==, so it also preserves ties: $w(e_1) = w(e_2)$ exactly when $w'(e_1) = w'(e_2)$. {{added}}</p>
</aside>
<h3>Try it</h3>
<div class="ex-mount" data-ex="weightOrder"></div>`,
  };

  E.w9REx4 = {
    id: 'w9-r-ex4', title: 'Exercise 4: the same number of edges of every weight', slides: range('9R', 38, 40),
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Claim {{9R38}}</span>
  <p>Let $G = (V, E)$ be an [[undirected-graph|undirected]], weighted and [[connected]] [[graph|graph]]. For ==!!every weight $x$!!==, every [[mst|MST]] of $G$ includes the same number of [[edge|edges]] of weight $x$.</p>
</div>
<details class="proof" open><summary>Solution {{9R39}} {{9R40}}</summary>
<p>Let $T_1, T_2$ be MSTs of $G$. Since both are MSTs, $w(T_1) = w(T_2)$. Denote by $n_1, n_2$ the number of edges with weight $x$ in $T_1, T_2$ respectively, and assume towards contradiction that $n_1 > n_2$.</p>
<p>Define a new weight function as follows {{9R39}}:</p>
<p>$$w'(e) = \begin{cases} x + \epsilon, & w(e) = x \\ w(e), & \text{else} \end{cases}$$</p>
<p>(where $\epsilon$ is chosen such that ==the sorted order of the weights doesn't change==).</p>
<p>Since $w, w'$ hold the conditions of <a href="#e-w9-r-ex3">Exercise 3</a>, we can use its result: both $T_1, T_2$ are MSTs of $G$ w.r.t. $w'$, so ==$w'(T_1) = w'(T_2)$== {{9R40}}.</p>
<p>However: $w'(T_1) = w(T_1) + n_1 \epsilon > w(T_2) + n_2 \epsilon = w'(T_2)$, since $w(T_1) = w(T_2)$ and $n_1 > n_2$.</p>
<p>We got both $w'(T_1) = w'(T_2)$ and $w'(T_1) > w'(T_2)$. This is a contradiction.</p>
</details>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{9R39}} doesn't say $\epsilon > 0$</span>
  <p>The ">" of {{9R40}} needs ==$\epsilon > 0$==. And for the order not to change, $\epsilon$ must be smaller than the gap between $x$ and the next larger weight (if there is one). {{added}}</p>
</aside>
<aside class="callout example">
  <span class="callout-title">On the lecture graph {{added}}</span>
  <p>The two MSTs of {{9L8}} differ in one edge, {1,6} against {2,7}, both of weight 3. Each has one edge of weight 0, two of weight 1, one of weight 2 and two of weight 3 (computed).</p>
</aside>
<p>This generalizes <a href="#e-w9-sample2">sample problem 2</a>, which is the case $x = \alpha$. {{added}}</p>`,
  };

  E.w9RPrim = {
    id: 'w9-r-prim', title: 'Prim on the recitation graph', algo: true, exercise: true, slides: range('9R', 41, 50),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Algorithm 1 PRIM(G,w) {{9R41}}</span>
<pre class="code-block">v ← a random vertex
U ← {v}
While U does not span G:
   C ← cut induced by U
   e ← minimum-weight edge ∈ C
   U ← U ∪ {endpoint of e in V − U}</pre>
</div>
<p>This is the lecture's [[prim|Prim]] ({{9L34}}), written with the set $U$ of the [[vertex|vertices]] that are already in the [[tree]]. On the slides, green [[edge|edges]] are the [[cut]] $C$ and blue edges the tree {{9R44}}.</p>
<p><strong>The run</strong> {{9R42}}–{{9R50}} starts at the vertex marked $v$, which is called e on {{9R7}}. The edges join in the order ==7, 9, 1, 5, 3, 15, 4==:</p>
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col">The cut C</th><th scope="col">Minimum-weight edge</th><th scope="col">Joins U</th></tr></thead><tbody>
<tr><td>7, 9</td><td>7 (e,d)</td><td>d</td></tr><tr><td>9, 11, 12</td><td>9 (e,f)</td><td>f</td></tr><tr><td>1, 11, 12, 15</td><td>1 (a,f)</td><td>a</td></tr><tr><td>5, 11, 12, 15</td><td>5 (a,b)</td><td>b</td></tr><tr><td>3, 11, 15</td><td>3 (c,b)</td><td>c</td></tr><tr><td>15</td><td>15 (f,g)</td><td>g</td></tr><tr><td>4</td><td>4 (g,h)</td><td>h</td></tr>
</tbody></table></div>
<div class="algo-mount" data-algo="prim" data-presets="9R41" data-modes="recitation"></div>
<p>The result has the same 7 edges as [[kruskal|Kruskal's]] ({{9R18}}), and 11 and 12 are left out. All weights here are different, so the [[graph|graph]] has only one [[mst|MST]]. Only the order differs: Kruskal starts with 1, Prim with 7. {{added}}</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{9R41}} never records the edges</span>
  <p>The code only grows $U$. To return the tree, start with $T \leftarrow \{\}$ and add $T \leftarrow T \cup \{e\}$ in the loop. The slides do this in the drawing, by coloring $e$ blue. The slides also don't name the vertices here; the letters are those of {{9R7}}. {{added}}</p>
</aside>
<h3>Try it</h3>
<div class="ex-mount" data-ex="primPickR"></div>`,
  };

  E.w9RPrimTime = {
    id: 'w9-r-prim-time', title: 'Prim: correctness, data structures and time', recap: true, slides: range('9R', 51, 53),
    html: String.raw`
<p>Recap of <a href="#e-w9-prim">the correctness</a>, <a href="#e-w9-prim-data">the data structures</a> and <a href="#e-w9-prim-time">the evaluation</a> of [[prim|Prim]].</p>
<p><strong>Correctness</strong> {{9R51}}: the algorithm repeatedly executes the [[blue-rule|blue rule]] $n - 1$ times. In each step we consider ==the [[cut]] defined by the vertices that are already in the [[tree|tree]]==.</p>
<p><strong>Data structures in use</strong> {{9R52}}:</p>
<ul>
  <li>The [[graph|graph]] is implemented with [[adjacency-list|adjacency lists]].</li>
  <li>A [[best-edge-array|best-edge array]] that keeps, for each [[vertex|vertex]] !!not in the tree!!, the cheapest [[edge|edge]] that connects the vertex with the tree (if such exists), or infinity otherwise.</li>
  <li>A [[priority-queue|priority queue]] whose keys are the costs of edges in the best-edge array.</li>
</ul>
<p><strong>Time complexity</strong> {{9R53}}:</p>
<ul>
  <li>Initiating a (priority) queue with all vertices of $G$ takes $O(n)$.</li>
  <li>A vertex is dequeued when it joins the tree (a single dequeue is $O(\log n)$). Since every vertex joins the tree once, there are ==$n$ dequeue operations==. In total: $O(n \log n)$.</li>
  <li>Every edge $e = (u, v)$ is ==considered twice==, when its endpoints join the tree. Each time an edge is considered, ==at most one decrease-key== operation is performed. In total: $O(m \log n)$.</li>
  <li>Total time is $O(m \log n + n \log n) = $ ==$O(m \log n)$==.</li>
  <li>Actually $O(m + n \log n)$ if using a [[fibonacci-heap|Fibonacci heap]].</li>
</ul>`,
  };

  E.w9REx5 = {
    id: 'w9-r-ex5', title: 'Exercise 5: a maximum spanning tree', algo: true, exercise: true, slides: range('9R', 54, 56),
    html: String.raw`
<p><strong>The exercise</strong> {{9R54}}. Let $G = (V, E)$ be an [[undirected-graph|undirected]], [[connected]] and weighted [[graph|graph]]. Suggest an algorithm that finds a <dfn data-term="max-spanning-tree">maximum spanning tree</dfn> in $G$.</p>
<p><strong>Intuition</strong> {{9R55}}: we have an algorithm to find a [[mst|minimum spanning tree]]. Can we use it?</p>
<div class="box definition">
  <span class="box-label">Algorithm {{9R55}}</span>
  <ol>
    <li>Let $C > \max_e w(e)$.</li>
    <li>Define a new weight function: ==$w'(e) = C - w(e)$==.</li>
    <li>Find an MST of $G$ w.r.t. $w'$.</li>
    <li>Return the resulting [[tree]].</li>
  </ol>
</div>
<div class="algo-mount sv-mount" data-sv="maxST"></div>
<details class="proof" open><summary>Correctness {{9R56}}</summary>
<p>Let $T = (V, E_T)$ be the output of the algorithm. Then $T$ is an MST w.r.t. $w'$. Assume towards contradiction that $T$ is not the maximal ST w.r.t. $w$. Let $T' = (V, E_{T'})$ be some maximum ST, such that $w(T) < w(T')$.</p>
<p>By the weight function $w'$ (note that ==every ST contains $n - 1$ [[edge|edges]]==):</p>
<ul>
  <li>$w'(T) = (n-1)C - \sum_{e \in E_T} w(e) = (n-1)C - w(T)$</li>
  <li>$w'(T') = (n-1)C - \sum_{e \in E_{T'}} w(e) = (n-1)C - w(T')$</li>
</ul>
<p>It follows that $w'(T') < w'(T)$, in contradiction to the fact that $T$ is minimum w.r.t. $w'$.</p>
</details>
<aside class="callout intuition">
  <span class="callout-title">Where each choice is used {{added}}</span>
  <p>The proof rests on the fact that ==all [[spanning-tree|spanning trees]] have the same number of edges==, so every tree pays exactly $(n-1)C$. That is why this [[reduction]] works here but not for longest [[path|paths]], where paths differ in their number of edges. The condition $C > \max_e w(e)$ only keeps the new weights positive; the proof doesn't need it.</p>
</aside>
<h3>Try it</h3>
<div class="ex-mount" data-ex="maxTree"></div>`,
    init(root) { SetsView.mount(root.querySelector('[data-sv]'), Algorithms.maxST, { presets: '9R7,9L8', mode: 'ex5' }); },
  };

  E.w9REx6 = {
    id: 'w9-r-ex6', title: "Exercise 6: the lightest set E′ whose removal leaves a tree", algo: true, slides: ['9R57', '9R58'],
    html: String.raw`
<p><strong>The exercise</strong> {{9R57}}. Let $G = (V, E)$ be an [[undirected-graph|undirected]], [[connected]] and weighted [[graph|graph]]. Find a subset of the [[edge|edges]] $E' \subseteq E$ such that ==$E \setminus E'$ is a ST of $G$== and ==$E'$ has minimal weight==.</p>
<div class="box definition">
  <span class="box-label">Solution {{9R58}}</span>
  <ol>
    <li>Run the [[max-spanning-tree|maximum ST]] algorithm on $G$ and obtain $T$. Denote the edges of $T$ by $E_T$.</li>
    <li>Return ==$E' = E \setminus E_T$==.</li>
  </ol>
  <p><strong>Time complexity:</strong> dominated by the [[mst|MST]] algorithm, $O(m + n \log n)$.</p>
</div>
<div class="algo-mount sv-mount" data-sv="maxST"></div>
<details class="proof" open><summary>Correctness {{9R58}}</summary>
<ul>
  <li>$E \setminus E' = E_T$, the resulting ST.</li>
  <li>==$w(G) = w(E_T) + w(E')$==. Since $w(E_T)$ is maximal, $w(E')$ is minimal.</li>
</ul>
</details>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{9R57}} notes that "$E'$ is not a ST"</span>
  <p>Read it as: $E'$ ==!!need not be!!== a [[spanning-tree|spanning tree]], so it is wrong to just return an MST. Sometimes $E'$ is one: in the [[clique|complete graph]] on a, b, c, d, remove the [[path|path]] a-b-c-d, and the three edges left are the path c-a-d-b. {{added}}</p>
</aside>
<p>The bound $O(m + n \log n)$ is [[prim|Prim]] with a [[fibonacci-heap|Fibonacci heap]] ({{9R53}}). This is the "another formulation" of the MST problem ({{8L40}}) turned around: there the removed edges are as heavy as possible, and here as light as possible. {{added}}</p>
<p>To practice, use "Try it" under <a href="#e-w9-r-ex5">Exercise 5</a>: after you click every edge, it shows this $E'$ for your maximum spanning [[tree|tree]]. {{added}}</p>`,
    init(root) { SetsView.mount(root.querySelector('[data-sv]'), Algorithms.maxST, { presets: '9R7,9L8', mode: 'ex6' }); },
  };
})();
