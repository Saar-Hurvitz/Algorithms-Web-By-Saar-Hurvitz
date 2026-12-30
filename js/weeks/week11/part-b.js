/* Part B: Recitation 11 entries (order is set in week.js). Writing syntax: top of js/course.js. */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);
  const init = root => window.mountFlow(root);

  E.w11RFlow = {
    id: 'w11-r-flow', title: 'Reminder: max flow and Ford-Fulkerson', recap: true, slides: ['11R4', '11R5'],
    html: String.raw`
<p>Recap of <a href="#e-w11-review">the lecture's review</a> {{11R4}}:</p>
<ul>
  <li>A [[flow|flow function]] $f: E \to \mathbb{R}$, with the [[edge]] condition and the [[vertex]] condition, and the [[flow-value|flow value]] $F$.</li>
  <li>An [[st-cut|s-t cut]] $(S, V \setminus S)$. The flow on a cut is $\sum_{e \in out(S)} f(e) - \sum_{e \in in(S)} f(e)$, and the [[cut-capacity|capacity of a cut]] is $\sum_{e \in out(S)} c(e)$.</li>
  <li>The [[residual-graph|residual network]], written $N_f$ here, and the [[max-flow-min-cut|max-flow min-cut theorem]].</li>
</ul>
<p>The [[ford-fulkerson|Ford-Fulkerson]] algorithm, with [[backward-edge|backward edges]] in $R$, is the one of {{10R40}} {{11R5}} (<a href="#e-w10-r-ff">week 10</a>):</p>
<pre class="code-block">Algorithm 1 FORD-FULKERSON(G, c)
1: Initialize flow on all edges to 0
2: while there is a path p from s to t in R do
3:    δ = min_{e∈p} c′(e)
4:    Flow δ along p and update forward and backward edges accordingly
5:    Update R along p</pre>
<p><strong>Time complexity</strong> {{11R5}}: bound 1 is ==$O(m f^*)$==. Bound 2, for the [[edmonds-karp|EK algorithm]] (find the [[path]] $p$ using [[bfs|BFS]]), is ==$O(m^2 n)$==. Bound 1 needs integer [[capacity|capacities]] {{11L25}}.</p>`,
  };

  E.w11REx1 = {
    id: 'w11-r-ex1', title: 'Exercise 1: capacities rounded up to a multiple of k', exercise: true, slides: range('11R', 6, 10),
    html: String.raw`
<p><strong>The setting</strong> {{11R6}}. Let $k > 1$ be an integer. Given a [[flow-network|flow network]] with positive [[capacity|capacities]] $c: E \to \mathbb{R}^+$, every [[edge]] capacity is !!rounded up!! to the closest multiple of $k$. Formally, $$c'(e) = kz \iff k(z-1) < c(e) \le kz, \text{ where } z \in \mathbb{Z}.$$ For example, a capacity of 20 becomes 20 for $k = 2$, 21 for $k = 3$, 24 for $k = 6$ and 27 for $k = 9$ {{11R6}}.</p>
<p>Let $F$ be the max-flow value in the original network, and $F'$ the max-flow value after the change {{11R6}}. <strong>Prove or disprove</strong> {{11R7}}:</p>
<ol>
  <li>$F'$ is a multiple of $k$.</li>
  <li>If $F = F'$, then all capacities in the network before the change are multiples of $k$.</li>
</ol>
<p>Try some values of $k$ before you read on:</p>
<div class="ex-mount" data-ex="roundCapsR"></div>
<div class="box theorem">
  <span class="box-label">Claim 1 is true {{11R8}}</span>
  <p>Let $S'$ be a minimal cut. By the [[max-flow-min-cut|min-cut max-flow theorem]], $F' = C'(S')$. The capacity of every edge is a multiple of $k$, therefore $$F' = \sum_{e_i \in out(S')} c'(e_i) = \sum_{e_i \in out(S')} k \cdot z_i = k \cdot \sum_{e_i \in out(S')} z_i.$$</p>
</div>
<p>==The argument goes through a cut, not through a flow==: a maximum flow may put any amounts on single edges, but its value equals the [[cut-capacity|capacity of a cut]], a sum of multiples of $k$. {{added}}</p>
<div class="box theorem">
  <span class="box-label">Claim 2 is false {{11R10}}</span>
  <p>For $k = 3$, take $s \to a \to t$ with capacities 3 and 5. After the change they are 3 and 6. ==$F = F'$, while the capacities before the change are not all multiples of $k$.==</p>
</div>
<p>Here $F = F' = 3$: the edge $(s,a)$ is the minimum cut in both networks, and it did not change. {{added}}</p>`,
  };

  E.w11REx2 = {
    id: 'w11-r-ex2', title: 'Exercise 2: several sources and several targets', algo: true, slides: ['11R11', '11R12', '11R13'],
    html: String.raw`
<p><strong>The exercise</strong> {{11R11}}. Let $G = (V,E)$ be a [[flow-network|flow network]] with $a \ge 1$ <span class="nt">source</span> [[vertex|vertices]] $\{s_1 \dots s_a\}$ and $b \ge 1$ target vertices $\{t_1 \dots t_b\}$. Flow can be routed ==from every <span class="nt">source</span> to every target==. The value of a given flow is the total flow out of all <span class="nt">sources</span>. Suggest an algorithm that finds a maximum flow in $G$.</p>
<div class="box definition">
  <span class="box-label">Algorithm {{11R12}}</span>
  <ol>
    <li>Construct a new [[graph]] $G' = (V', E')$, where $V' = V \cup \{s', t'\}$ and $$E' = E \cup \{(s', s_i), (t_j, t') \;\; \forall 1 \le i \le a, 1 \le j \le b\}.$$ ==The new [[edge|edges]] have [[capacity]] $\infty$.==</li>
    <li>Find a max flow from $s'$ to $t'$ in $G'$.</li>
  </ol>
</div>
<p>The slides draw only the new edges, so this small network is added. {{added}}</p>
<div class="algo-mount sv-mount" data-fv="flowManySources"></div>
<p class="fl-key"><b class="rev">Blue</b>: just added to $G'$. <b class="go">Green</b>: the [[path]].</p>
<div class="box theorem">
  <span class="box-label">Main claim {{11R13}}</span>
  <p>There is a flow of value $k$ in $G'$ $\iff$ there is a flow of value $k$ in $G$ with multiple <span class="nt">sources</span>.</p>
</div>
<p><strong>Correctness</strong> {{11R13}}: only the new edges have infinite capacity, so ==every cut that includes all <span class="nt">sources</span> on one side and all targets on the other has finite capacity==. Thus the [[flow-value|value of the flow]] is bounded by the value of the min cut that separates all <span class="nt">sources</span> from all targets, as required.</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ The main claim is stated without a proof {{added}}</span>
  <p>{{11R13}} explains only why the flow is bounded. A proof of the claim:</p>
  <ul>
    <li><strong>⇒</strong> Take a flow of value $k$ in $G'$ and delete the new edges. The other vertices keep their balance. All $k$ units that leave $s'$ enter the <span class="nt">sources</span>, so the total flow out of the <span class="nt">sources</span> is $k$.</li>
    <li><strong>⇐</strong> Take a flow of value $k$ in $G$. Put on $(s', s_i)$ the net flow out of $s_i$, and on $(t_j, t')$ the net flow into $t_j$. The capacity $\infty$ always allows it, and now the vertex condition holds at every $s_i$ and $t_j$.</li>
  </ul>
</aside>`,
    init,
  };

  E.w11REx3Naive = {
    id: 'w11-r-ex3-naive', title: 'Exercise 3: upward critical edges, the naive solution', algo: true, slides: ['11R14', '11R15', '11R16'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Definition {{11R14}}</span>
  <p>An [[edge]] is <dfn data-term="upward-critical">upward critical</dfn> if ==increasing the [[capacity]] of this edge increases the maximum [[flow-value|flow value]]==.</p>
</div>
<p><strong>The questions</strong> {{11R14}}: does every [[flow-network|flow network]] contain an upward critical edge? Suggest an algorithm that finds all upward critical edges in a given [[graph]].</p>
<p>==Not every flow network has one== {{11R15}}. For example, a simple [[path]] network with 2 edges having equal capacities: $s \to a \to t$ with 3 and 3. Raising one of them does not help, because the other still blocks. {{added}}</p>
<div class="box definition">
  <span class="box-label">Naive solution {{11R16}}</span>
  <ol>
    <li>Perform a max-flow algorithm on $G$ and find $f^*(G)$.</li>
    <li>For every $e \in E$: let $G'_e$ be the network produced from $G$ by increasing $c(e)$ by 1. Run a max-flow algorithm and output $e$ if $f^*(G'_e) > f^*(G)$.</li>
  </ol>
  <p><strong>Time:</strong> ==$|E|$ many max-flow algorithm runs==.</p>
</div>
<div class="algo-mount sv-mount" data-fv="criticalNaive"></div>
<p class="fl-key"><b class="rev">Blue</b>: the edge being tried. <b class="out">Orange</b>: upward critical.</p>
<p>With the first run on $G$ itself it is $|E| + 1$ runs. {{added}}</p>`,
    init,
  };

  E.w11REx3 = {
    id: 'w11-r-ex3', title: 'Exercise 3: upward critical edges with one max flow', algo: true, exercise: true, slides: range('11R', 17, 20),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Algorithm {{11R17}}</span>
  <ol>
    <li>Find the maximum flow $f^*$.</li>
    <li>Let $R_f$ be the last [[residual-graph|residual network]]. There is no [[path]] from $s$ to $t$ in $R_f$.</li>
    <li>Run [[bfs|BFS]] from $s$ on $R_f$ and find all the [[vertex|vertices]] reachable from $s$. Denote this set by $S$.</li>
    <li>Run BFS from $t$ on $R_f$ !!with reversed edges!! to find all vertices from which there's a path to $t$. Denote this set by $T$.</li>
    <li>==Every [[edge]] $(u,v) \in E$ such that $u \in S$, $v \in T$ is [[upward-critical|upward critical]].==</li>
  </ol>
</div>
<div class="algo-mount sv-mount" data-fv="criticalFast"></div>
<p><strong>Example</strong> {{11R18}}: $S = \{s, c\}$ and $T = \{b, t\}$, so $(s,b)$ and $(c,t)$ are upward critical.</p>
<div class="ex-mount" data-ex="criticalPickR"></div>
<p><strong>Correctness</strong> {{11R19}}:</p>
<ul>
  <li>Increasing the [[capacity]] of any edge $(u,v)$ such that $u \in S$, $v \in T$ ==results in an [[augmenting-path|augmenting path]]==, so it is upward critical.</li>
  <li>Furthermore, every upward critical edge has this property, so the algorithm finds exactly the set of upward critical edges.</li>
  <li>Note: an edge is upward critical if it ==belongs to all min-cuts==.</li>
</ul>
<aside class="callout intuition">
  <span class="callout-title">Why the last two are true {{added}}</span>
  <ul>
    <li>Suppose raising $c(u,v)$ alone raises the maximum flow. Then $R_f$ with the extra room on $(u,v)$ has a path from $s$ to $t$, and without it there was none. So the path uses $(u,v)$: before it, $s$ reaches $u$, and after it, $v$ reaches $t$.</li>
    <li>If some min-cut does not contain $e$, its capacity stays the same when $c(e)$ grows, and it still bounds the flow. If $e$ is in all the min-cuts, all of them grow, and so does the maximum flow. So the note works in both directions.</li>
  </ul>
</aside>
<aside class="callout caution">
  <span class="callout-title">A vertex can be in neither set {{added}}</span>
  <p>On the path of {{11R15}}, $S = \{s\}$ and $T = \{t\}$, and $a$ is in neither. This is why ==$S$ alone is not enough==: the edge $(s,a)$ <span class="nt">leaves</span> $S$ and is full, but it is not upward critical.</p>
</aside>
<p><strong>Complexity</strong> {{11R20}}: the running time is dominated by the calculation of the maximum flow. Finding max flow is $O(m^2 n)$ using [[edmonds-karp|EK]], calculating the sets $S$ and $T$ is $O(m + n)$, and finding the upward critical edges is $O(m)$. All together: ==$O(m^2 n)$==.</p>`,
    init,
  };

  E.w11REx4a = {
    id: 'w11-r-ex4-remove', title: 'Exercise 4.1: monkeys and bananas', algo: true, exercise: true, slides: range('11R', 21, 26),
    html: String.raw`
<p><strong>The exercise</strong> {{11R21}}. Let $G = (V,E)$ be a [[directed-graph|directed graph]], and let $B, M \subset V$ be two ==disjoint, non-empty== sets of [[vertex|vertices]]. In every $v \in M$ there is a single monkey and in every $v \in B$ there is a single banana. Suggest a flow-based algorithm to find the ==minimal number of [[edge|edges]] we need to remove== from the [[graph]] such that no monkey can reach a banana.</p>
<p>The slide gives no names to four vertices; $p, q, r, w$ are added. {{added}}</p>
<div class="ex-mount" data-ex="separateMB"></div>
<p><strong>General idea</strong> {{11R22}}: add a <span class="nt">source</span> and a target to $G$, and connect the <span class="nt">source</span> to all monkeys and all the bananas to the target with ==infinite [[capacity|capacities]]==. Let all other edges in the network have ==capacity 1==.</p>
<div class="box definition">
  <span class="box-label">Algorithm {{11R23}}</span>
  <ol>
    <li>Construct $N = (V', E')$ such that $V' = V \cup \{s,t\}$ and $$E' = E \cup \{(s,v) \mid v \in M\} \cup \{(v,t) \mid v \in B\},$$ with $c(e) = 1$ if $e \in E$, and $c(e) = \infty$ if $e \in E' \setminus E$.</li>
    <li>Run [[ford-fulkerson|FF]] (or [[edmonds-karp|EK]]) to find a maximum flow from $s$ to $t$ in $N$.</li>
    <li>Return the value of the max flow / the number of edges in the minimum cut (why are they the same?).</li>
  </ol>
</div>
<div class="algo-mount sv-mount" data-fv="flowMonkeys"></div>
<p class="fl-key"><b class="rev">Blue</b>: just added to $N$. <b class="go">Green</b>: the path. <b class="out">Orange</b>: the minimum cut.</p>
<p><strong>Correctness</strong> {{11R24}} {{11R25}}. Let $D$ be the set of edges in the min-cut.</p>
<ul>
  <li>Since $B \cap M = \emptyset$, ==there is a finite cut in $N$==. So $D$ only contains edges from the original graph: $D \subseteq E$ {{11R24}}.</li>
  <li>In the graph $G' = (V, E \setminus D)$ there is no [[path]] from a monkey to a banana. This holds since there is no [[augmenting-path|augmenting path]] in the [[residual-graph|residual network]] {{11R25}}.</li>
  <li>By the [[max-flow-min-cut|max-flow min-cut theorem]], $D$ is a minimum set of edges having this property {{11R25}}.</li>
  <li>Because $c(e) = 1$ for all $e \in E$, ==$c(D) = |D|$== {{11R25}}. This answers the "why" of step 3. {{added}}</li>
</ul>
<p><strong>Time complexity</strong> {{11R26}}: all capacities are integers, thus EK takes $O(\min(m^2 n, m f^*))$. Since $f^* \le m$, the algorithm runs in ==$O(m^2)$==.</p>
<p>This is <a href="#e-w11-connectivity">network connectivity</a> with several <span class="nt">sources</span> and targets, joined with the trick of <a href="#e-w11-r-ex2">exercise 2</a>. {{added}}</p>`,
    init,
  };

  E.w11REx4b = {
    id: 'w11-r-ex4-place', title: 'Exercise 4.2: where can a new monkey go?', algo: true, exercise: true, slides: ['11R27', '11R28', '11R29'],
    html: String.raw`
<p><strong>The exercise</strong> {{11R27}}. Suggest an algorithm that detects all [[vertex|vertices]] in the [[graph]] in which a new monkey can be placed such that ==the answer to question 1 does not change==.</p>
<div class="ex-mount" data-ex="monkeyPlace"></div>
<div class="box definition">
  <span class="box-label">Algorithm {{11R28}}</span>
  <ol>
    <li>Run the algorithm from the answer to question 1.</li>
    <li>Let $R_f$ be the last [[residual-graph|residual network]].</li>
    <li>Let $T$ be the vertices in $R_f$ from which there is a [[path]] to $t$ (detect $T$ by running [[bfs|BFS]] from $t$ on $R_f$ with reversed [[edge|edges]]).</li>
    <li>Return ==$V \setminus (M \cup B \cup T)$==.</li>
  </ol>
</div>
<div class="algo-mount sv-mount" data-fv="newMonkey"></div>
<p><strong>Correctness</strong> {{11R29}}: in step 3 we find ==the min-cut closest to $t$==. Adding a monkey to a vertex $x \in V \setminus (M \cup B)$ does not change the value of the solution</p>
<ul>
  <li>$\iff$ there exists a min-cut $C$ of $N$ such that $x$ and $t$ are in different [[connected-component|connected components]] of $E \setminus C$</li>
  <li>$\iff$ $t$ is not reachable from $x$ in $R_f$.</li>
</ul>
<p>Directly: a new monkey at $x$ adds the edge $(s,x)$ with [[capacity]] $\infty$. The flow can grow iff $R_f$ now has a path from $s$ to $t$, that is, iff $x$ reaches $t$ in $R_f$. {{added}}</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ Slide 27 draws only two of the three vertices {{added}}</span>
  <p>{{11R27}} draws new monkeys at $q$ and $w$. The algorithm of {{11R28}} returns $p$ too (top left). With a monkey at $p$, removing $(p,B_2)$ instead of $(M_1,p)$ still separates everything, with 3 edges. The drawing probably keeps the red cut of {{11R21}}, which does not separate $p$ from $B_2$. But ==the answer may use a different minimum cut==, the one closest to $t$.</p>
</aside>
<aside class="callout caution">
  <span class="callout-title">⚠️ "A vertex from which it cannot reach a banana" {{added}}</span>
  <p>{{11R28}} opens with this sentence. It is not about $G$ itself: $p$ reaches $B_2$ in $G$, and so do $q$ and $w$, through $M_2$. It is true after the edges of the min-cut closest to $t$ are removed.</p>
</aside>`,
    init,
  };
})();
