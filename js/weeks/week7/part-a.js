/* Part A: Lecture 7 entries (order is set in week.js). */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);

  E.w7Review = {
    id: 'w7-review', title: 'Review of Lecture 6: negative cycles, all pairs, Floyd-Warshall', recap: true, slides: range('7L', 2, 5),
    html: String.raw`
<p>Lecture 7 opens by reviewing Lecture 6 ({{7L2}} and {{7L3}} are titled "Review – Lecture 6"; {{7L4}} and {{7L5}} repeat {{6L22}} and {{6L23}}). Everything here was taught in <a href="#e-w6-neg-detect">Week 6</a>.</p>
<ul>
  <li><strong>[[nc-detection|Detecting negative cycles by Bellman-Ford]]</strong> {{7L2}}. Goal: given a [[directed-graph|directed graph]], identify whether a [[negative-cycle|negative cycle]] exists. Idea: a negative cycle exists ==iff some shortest [[path]] is not [[simple-path|simple]]==. Theorem: the [[graph]] includes a negative cycle if and only if for some [[vertex]] $v$, $v.d$ is reduced in [[sweep]] number $|V|$. Practically: after $|V| - 1$ sweeps, for each $(u,v) \in E$: if $v.d > u.d + w(u,v)$ then print "A negative cycle exists".</li>
  <li><strong>[[apsp|All-pair shortest path]]</strong> {{7L3}}. Input: a directed graph $G = (V,E)$ and a weight function $w: E \to R$, where $w(u,v)$ may be negative; $V = \{1, 2, \dots, n\}$. Output: for any two vertices $v, u$ in $V$, the shortest path from $v$ to $u$.</li>
  <li><strong>[[delta-k|$\delta^0(i,j)$ and $\delta^k(i,j)$]]</strong> {{7L4}}: $\delta^0(i,j)$ is $w(e)$ if $(i,j) \in E$, $\infty$ if $(i,j) \notin E$, $0$ if $i = j$; $\delta^k(i,j)$ is the length of a shortest path from $i$ to $j$ among all paths which may pass through vertices $1, \dots, k$ but not through $k+1, \dots, n$.</li>
  <li><strong>[[floyd-warshall|Floyd-Warshall]]</strong> {{7L5}}: init $\delta^0$; $k \leftarrow 1$; for every $1 \le i, j \le n$ compute $\delta^k(i,j) \leftarrow \min\{\delta^{k-1}(i,j),\ \delta^{k-1}(i,k) + \delta^{k-1}(k,j)\}$; if $k = n$ stop, otherwise increment $k$ and repeat. Time complexity ==$O(n^3)$==.</li>
</ul>
<div class="box theorem">
  <span class="box-label">Negative cycles in Floyd-Warshall {{7L5}}</span>
  <p>A negative [[cycle]] exists ==iff $\delta^k(i,i) < 0$ for some $k, i$==.</p>
</div>
<p>{{6L32}} stated one direction ("if a negative cycle exists, then … $\delta^k(i,i) < 0$"); {{7L5}} states both, as the recitation did ({{6R26}}). The animation with a negative cycle is <a href="#e-w6-fw">in Week 6</a>. {{added}}</p>`,
  };

  E.w7TechRecap = {
    id: 'w7-tech-recap', title: 'Review: techniques for "suggest an algorithm", and solutions based on copies of the graph', recap: true, slides: range('7L', 6, 10),
    html: String.raw`
<p>These slides repeat Lecture 6: the full entries are <a href="#e-w6-techniques">the techniques</a> and <a href="#e-w6-copies">the general structure</a>, in Week 6.</p>
<div class="box definition">
  <span class="box-label">Common techniques in "Suggest an algorithm" problems for shortest path variants {{7L7}}</span>
  <ol>
    <li>[[graph-replication|Graph replication]], each copy corresponds to some property of the [[path|paths]] reaching the copy.</li>
    <li>Nodes addition, [[edge]] reversing: changes in the [[graph]].</li>
    <li>==Partition a path into subpaths fulfilling some properties.== (Technique #3, used next.)</li>
  </ol>
</div>
<p>{{7L6}} is the same slide in Hebrew.</p>
<p><strong>General structure of a solution based on copies of the graph:</strong></p>
<ul>
  <li><strong>Algorithm</strong> {{7L8}}: given $G = (V,E)$, build $G' = (V',E')$ and define $w: E' \to R$ ($V'$ and $E'$ are some functions of $V, E$); run some algorithm on $G'$ (refer to $G'$ when describing the run: for example, the <span class="nt">source</span> should be a [[vertex|node]] in $V'$); conclude something about $G$ from the run on $G'$.</li>
  <li><strong>Correctness</strong> {{7L9}}: there is a path with property $X$ in $G$ ==iff== there is a path with property $Y$ in $G'$. In particular, a shortest path with property $X$ corresponds to a shortest path with property $Y$ in $G'$ (be careful here, sometimes the properties are involved). What should be included in "property"? The <span class="nt">source</span> and target of the path, and its weight; and the characterization we want to keep track of.</li>
  <li><strong>Time complexity</strong> {{7L10}}: how much does it cost to build $G'$, and what are $|V'|$ and $|E'|$? How much time does the run on $G'$ take, as a function of $|V'|$ and $|E'|$ and only then of $|V|$ and $|E|$? How much time does it take to conclude the output? The time complexity should be given as a function of the input size ($|V|$ and $|E|$).</li>
</ul>
<p>{{7L7}}, {{7L8}} and {{7L10}} have the same text as {{6L38}}, {{6L44}} and {{6L47}}; {{7L9}} is {{6L45}} without its example. {{added}}</p>`,
  };

  E.w7EverySome = {
    id: 'w7-every-some', title: 'Technique #3: is the edge (u,v) on every shortest path, or on some?', slides: ['7L11', '7L12'],
    html: String.raw`
<p>Technique #3: ==partition a [[path]] into subpaths fulfilling some properties== {{7L11}}.</p>
<div class="box definition">
  <span class="box-label">3. All or some Shortest Path {{7L11}}</span>
  <p>Let $G$ be a [[directed-graph|directed graph]] with ==arbitrary edge weights, but no [[negative-cycle|negative cycles]]==. Given two [[vertex|vertices]] $s, t \in V$ and an [[edge]] $(u,v) \in E$, suggest (two different) algorithms to determine whether:</p>
  <ol>
    <li>$(u,v)$ belongs to ==every== shortest path from $s$ to $t$.</li>
    <li>$(u,v)$ belongs to ==some== shortest path from $s$ to $t$.</li>
  </ol>
  <p>Explain shortly the correctness of your algorithms and analyze their time complexity.</p>
</div>
<p><strong>Examples</strong> {{7L12}}:</p>
<ul>
  <li>Top: $s \xrightarrow{1} u \xrightarrow{4} v$, then $v \xrightarrow{8} b \xrightarrow{1} t$ or $v \xrightarrow{3} a \xrightarrow{6} t$. The edge $(u,v)$ is ==on every== SP from $s$ to $t$. (Both shortest paths weigh $1 + 4 + 9 = 14$, and both use $(u,v)$. {{added}})</li>
  <li>Bottom: $s \xrightarrow{4} u$, then $u \xrightarrow{8} v \xrightarrow{1} t$ or $u \xrightarrow{3} a \xrightarrow{6} t$. The edge $(u,v)$ is ==on some== SP from $s$ to $t$. (Both paths weigh $13$; only one uses $(u,v)$. {{added}})</li>
</ul>
<p><strong>Note</strong> {{7L12}}: if an edge is on every SP from $s$ to $t$, then clearly, it is also on some SP from $s$ to $t$.</p>
<aside class="callout intuition">
  <span class="callout-title">Why "partition a path"</span>
  <p>The second algorithm (next entries) splits a path through $(u,v)$ into three parts: $s \leadsto u$, the edge $(u,v)$, and $v \leadsto t$ ({{7L15}}). That is technique #3 at work. {{added}}</p>
</aside>`,
  };

  E.w7Every = {
    id: 'w7-every', title: 'Is (u,v) on every s-t shortest path? Run Bellman-Ford twice', algo: true, slides: ['7L13'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Solution: is (u,v) on every s-t SP? {{7L13}}</span>
  <ol>
    <li>Run [[bellman-ford|Bellman-Ford]] on $G$, calculate $d(s,t)$.</li>
    <li>Let $G'$ be a [[graph]] produced from $G$ by ==increasing the weight of $(u,v)$== [by any constant; in particular, it is also OK to remove the [[edge]] $(u,v)$].</li>
    <li>Run Bellman-Ford on $G'$, calculate $d'(s,t)$.</li>
    <li>$(u,v)$ belongs to ==every== shortest [[path]] from $s$ to $t$ ==if and only if $d'(s,t) > d(s,t)$==.</li>
  </ol>
</div>
<div class="box theorem">
  <span class="box-label">Explanation and time {{7L13}}</span>
  <p><strong>Explanation:</strong> the shortest path is hurt if and only if there is no way to achieve $d(s,t)$ without passing through $(u,v)$. That is, there is no way to avoid the increase in $(u,v)$'s weight.</p>
  <p><strong>Time complexity:</strong> dominated by running BF twice: ==$\Theta(|V||E|)$==.</p>
</div>
<p>The animation runs both steps on the two graphs of {{7L12}}, the graph of {{7L16}}, and an added graph where $(u,v)$ is on no shortest path. Each run of Bellman-Ford is shown one [[sweep]] at a time; it stops after a sweep with no update, as in <a href="#e-w5-bf">Week 5</a>. The constant used here is $+1$. {{added}}</p>
<div class="algo-mount" data-algo="spEdge" data-modes="every"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Why raising, not lowering</span>
  <p>Raising a weight cannot create a [[negative-cycle|negative cycle]], so $d'(s,t)$ is always well defined. Lowering it can: that is the remark of {{7L16}}, in the next entry. {{added}}</p>
</aside>`,
  };

  E.w7Some = {
    id: 'w7-some', title: 'Is (u,v) on some s-t shortest path? d(s,u) + w(u,v) + d(v,t)', algo: true, slides: range('7L', 14, 16),
    html: String.raw`
<p>{{7L14}} draws the idea: a path from $s$ to $t$ that is ==forced through $(u,v)$== is a path $s \leadsto u$, then the [[edge]] $(u,v)$, then a path $v \leadsto t$; compare it with the shortest $s \leadsto t$ path drawn below.</p>
<div class="box definition">
  <span class="box-label">Solution: is (u,v) on some s-t SP? {{7L15}}</span>
  <ol>
    <li>Run [[bellman-ford|Bellman-Ford]] on $G$ with $s$ as <span class="nt">source</span>, calculate $d(s,t)$, $d(s,u)$.</li>
    <li>Run Bellman-Ford on $G$ with $v$ as <span class="nt">source</span>, calculate $d(v,t)$.</li>
    <li>$(u,v)$ belongs to ==some== shortest [[path]] from $s$ to $t$ ==if and only if $d(s,t) = d(s,u) + w(u,v) + d(v,t)$==.</li>
  </ol>
</div>
<div class="box theorem">
  <span class="box-label">Explanation and time {{7L15}}</span>
  <p><strong>Explanation:</strong> we check whether the shortest path is hurt if the path is forced to pass through $(u,v)$. The shortest path that is forced to pass through $(u,v)$ consists of three parts: the shortest path from $s$ to $u$, the edge $(u,v)$, and the shortest path from $v$ to $t$.</p>
  <p><strong>Time complexity:</strong> dominated by running BF twice: ==$O(|V||E|)$==.</p>
</div>
<div class="algo-mount" data-algo="spEdge" data-modes="some,lower" data-mode="some"></div>
<div class="box theorem">
  <span class="box-label">Remark {{7L16}}</span>
  <p>An alternative solution of ==decreasing $(u,v)$'s weight== and checking whether $d(s,t)$ decreases ==may construct a [[negative-cycle|negative cycle]], and is therefore wrong==.</p>
  <p>The [[graph]] of {{7L16}}: $s \leadsto u$ weighs 50, $u \xrightarrow{6} v$, $v \leadsto t$ weighs 50, $s \leadsto t$ weighs 106, and the [[cycle]] $u \to v \to w \to u$ weighs $6 - 8 + 2 = 0$. Lower $w(u,v)$ by any amount and this cycle becomes negative.</p>
</div>
<p>In the animation, each wavy line of {{7L16}} is one [[edge]] with the path's weight. Switch to "Lower w(u,v): wrong (7L16)" and pick that graph: Bellman-Ford's check of <a href="#e-w6-neg-detect">6L13</a> prints "A negative cycle exists". On the two graphs of {{7L12}}, which have no [[cycle]], lowering happens to give the right answer. {{added}}</p>
<aside class="callout intuition">
  <span class="callout-title">The two answers on 7L16's graph</span>
  <p>$d(s,t) = 106$, reached both directly and by $50 + 6 + 50$. So $(u,v)$ is on ==some== shortest path (the test of {{7L15}}: $50 + 6 + 50 = 106$), but not on every one ($s \leadsto t$ avoids it). {{added}}</p>
</aside>`,
  };

  E.w7EverySomeEx = {
    id: 'w7-every-some-ex', title: 'Every, some or neither?', exercise: true, slides: ['7L12', '7L16'],
    html: String.raw`
<p>For each [[graph]], decide whether $(u,v)$ is on every shortest [[path]] from $s$ to $t$, and whether it is on some. The tests of {{7L13}} and {{7L15}} compute the answers; the shortest paths are listed by trying every path. The third graph, with $w(u,v) = 9$, is added. {{added}}</p>
<div class="ex-mount" data-ex="spEveryOrSome"></div>`,
  };

  E.w7Greedy = {
    id: 'w7-greedy', title: 'Greedy algorithms', slides: ['7L1', '7L17'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Greedy algorithms {{7L17}}</span>
  <p>A <dfn data-term="greedy-algorithm">greedy algorithm</dfn> always makes ==the choice that looks best at the moment==.</p>
  <ul>
    <li>Everyday example: driving in heavy traffic.</li>
    <li>The hope: a ==locally optimal choice will lead to a globally optimal solution==.</li>
    <li>For some problems, it works.</li>
  </ul>
</div>
<p>Reading {{7L1}}: CLRS, chapter 17 (1st ed.), chapter 16 (2nd and 3rd ed.).</p>
<p>"For some problems" is the catch: the coin-changing slides later show a problem where the greedy choice fails. Each greedy algorithm needs a proof that it is optimal. {{added}}</p>`,
  };

  E.w7Activity = {
    id: 'w7-activity', title: 'The activity-selection problem', slides: ['7L18', '7L19'],
    html: String.raw`
<p><strong>The problem</strong> {{7L18}}: get your money's worth out of an amusement park. Buy a wristband that lets you onto any ride. There are lots of rides, each starting and ending at different times. Your goal: ==ride as many rides as possible==. (Another, alternative goal that we don't solve here: maximize time spent on rides.)</p>
<div class="box definition">
  <span class="box-label">The activity-selection problem {{7L19}}</span>
  <p>Given a set $S = \{a_1, a_2, \dots, a_n\}$ of $n$ activities, with $s_i$ = start time of activity $i$ and $f_i$ = finish time of activity $i$, find a ==max-size subset $A \subseteq S$ of non-conflicting activities==. This is <dfn data-term="activity-selection">activity selection</dfn>.</p>
  <p>Assume (w.l.o.g.) that $f_1 \le f_2 \le \dots \le f_n$.</p>
</div>
<p>The drawing of {{7L19}} shows 9 activities as bars, numbered so that their finish times grow. The thick purple ones, $1, 2, 6, 9$, do not overlap: a set of 4 non-conflicting activities. Trying every subset, no set of 5 exists, so 4 is the maximum (the check is computed). {{added}}</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ "Non-conflicting"</span>
  <p>Two activities conflict when they ==overlap in time==: you cannot be on two rides at once. "w.l.o.g." (without loss of generality) means the numbering is ours to choose: sort by finish time and renumber. {{added}}</p>
</aside>`,
  };

  E.w7Gcp = {
    id: 'w7-gcp', title: 'The greedy-choice property: a₁ is in some optimal solution', slides: ['7L20'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Greedy Choice Property {{7L20}}</span>
  <p>The [[activity-selection|activity selection]] problem exhibits the <dfn data-term="greedy-choice-property">greedy-choice property</dfn> (GCP): ==locally optimal choice ⇒ globally optimal solution==.</p>
</div>
<div class="box theorem">
  <span class="box-label">Theorem {{7L20}}</span>
  <p>If $S$ is an activity selection instance ==sorted by finish time==, then there exists an optimal solution $A \subseteq S$ such that ==$a_1 \in A$==.</p>
</div>
<details class="proof" open><summary>Proof {{7L20}}</summary>
<p>Given a solution $B$ that does not contain $a_1$, replace the first activity in $B$ with $a_1$. The resulting solution is feasible (why?), it has the same number of activities as $B$, and it includes $a_1$.</p>
</details>
<aside class="callout intuition">
  <span class="callout-title">The "why?"</span>
  <p>Let $a_k$ be the first activity of $B$. Every other activity of $B$ starts after $a_k$ finishes, at $f_k$. Since $a_1$ finishes first, $f_1 \le f_k$, so all of them also start after $a_1$ finishes: $a_1$ conflicts with none of them. {{added}}</p>
</aside>
<p>The theorem is the "!!exists!!": $a_1$ need not be in ==every== optimal solution. On {{7L19}}, both $\{1, 2, 6, 9\}$ and $\{1, 2, 4, 8\}$ have size 4. {{added}}</p>`,
  };

  E.w7ActivityAlg = {
    id: 'w7-activity-alg', title: 'Activity selection: the greedy algorithm', algo: true, slides: ['7L21'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Activity Selection: A Greedy Algorithm {{7L21}}</span>
  <p>So the actual algorithm is simple:</p>
  <ol>
    <li>Sort the activities ==by finish time==.</li>
    <li>Select the first activity.</li>
    <li>Then select the next activity in sorted list which ==starts after previous activity finishes==.</li>
    <li>Repeat until no more activities.</li>
  </ol>
  <p><strong>Time complexity:</strong> ==$O(n \log n)$==.</p>
  <p><strong>Intuition</strong> is even more simple: always pick the ==earliest to finish== ride available at the time.</p>
</div>
<p>The slide gives the [[greedy-algorithm|greedy algorithm]] for [[activity-selection|activity selection]] in words; the animation highlights each one as it runs, on the activities of {{7L19}}. The slide gives no times: they are read off the drawing (one unit is $1/80$ of its width). Greedy selects $a_1, a_2, a_4, a_8$, another set of 4. {{added}}</p>
<div class="gv-mount" data-gv="activity"></div>
<p>Where the $O(n \log n)$ comes from: the sort. After it, one pass over the list compares each $s_i$ with the last finish time, $O(n)$. {{added}}</p>`,
    init(root) { GreedyView.mount(root.querySelector('[data-gv]'), Algorithms.activity); },
  };

  E.w7ActivityEx = {
    id: 'w7-activity-ex', title: 'Pick the activities greedily', exercise: true, slides: ['7L19', '7L21'],
    html: String.raw`
<p>Be the [[greedy-algorithm|greedy algorithm]] of {{7L21}} on the activities of {{7L19}}: click the activities it selects, in order. A wrong click says why greedy would not take it.</p>
<div class="ex-mount" data-ex="activityPick"></div>`,
  };

  E.w7ActivityProof = {
    id: 'w7-activity-proof', title: 'Optimality of the greedy algorithm: induction on k', slides: ['7L22', '7L23'],
    html: String.raw`
<p>The [[greedy-choice-property|GCP]] refers to the first step of the algorithm. In order to prove that the [[greedy-algorithm|greedy algorithm]] is optimal, we prove the following claim {{7L22}}.</p>
<div class="box theorem">
  <span class="box-label">Induction claim {{7L22}}</span>
  <p>For every $k$, after selecting $k$ activities, ==there exists an optimal solution that includes the first $k$ activities selected by Greedy==.</p>
</div>
<details class="proof" open><summary>Proof {{7L22}} {{7L23}}</summary>
<p><strong>Base case:</strong> $k = 0$. An empty solution is a subset of any optimal solution.</p>
<p><strong>Induction hypothesis:</strong> let $a_j$ be the $(k-1)$-st activity in the solution of greedy. There exists an optimal solution, OPT, that agrees with greedy up to time $f_j$ (= finish time of activity $a_j$).</p>
<p><strong>Induction step</strong> {{7L23}}: OPT includes the $k - 1$ activities selected so far + an optimal solution for the suffix. The prefix and the suffix have no overlap. Therefore, the g.c.p. is exactly what we need for the induction step: it considers an optimal solution for the suffix. The $k$-th chosen activity is the first activity chosen from the suffix.</p>
</details>
<p>The drawing of {{7L23}}: the time line from $0$ to $f_n$, cut at $f_j$. Before $f_j$: the prefix, already considered, where OPT = ALG. After it: the suffix, the activities that do not overlap with $[0, f_j]$.</p>
<aside class="callout intuition">
  <span class="callout-title">Why the GCP applies to the suffix</span>
  <p>The suffix is itself an [[activity-selection|activity-selection]] instance, sorted by finish time. Its first activity is the next one greedy selects, so by the theorem of {{7L20}} some optimal solution of the suffix contains it. Glue that solution to the prefix and you get an optimal solution that agrees with greedy on $k$ activities. {{added}}</p>
</aside>`,
  };

  E.w7Structure = {
    id: 'w7-structure', title: 'A general structure of a greedy algorithm and proof', slides: ['7L24', '7L25'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">A [[greedy-algorithm|greedy algorithm]] {{7L24}}</span>
  <ol>
    <li>[[preprocessing]] (like sort)</li>
    <li>a sequence of ==local optimal choices==.</li>
  </ol>
</div>
<div class="box theorem">
  <span class="box-label">Optimality proof, part 1: the [[greedy-choice-property|greedy-choice property]] {{7L24}}</span>
  <p>If $S$ is an instance whose local optimum is to perform step '$a$', then ==there exists an optimal solution A that agrees with '$a$'==.</p>
  <p><strong>Proof method:</strong> given a solution B that does not agree with $a$, show that either (i) B is not optimal, or (ii) [<dfn data-term="exchange-argument">exchange argument</dfn>] B can be modified to agree with $a$, and the resulting solution is feasible and is not worse than A.</p>
</div>
<aside class="callout caution">
  <span class="callout-title">⚠️ "not worse than A" on 7L24 should be "than B"</span>
  <p>The modified solution is compared with the solution it came from, B: if B is optimal and the modified one is not worse, the modified one is optimal too, and it agrees with $a$. The recitation's version of this slide says "not worse than B" ({{7R3}}). {{added}}</p>
</aside>
<div class="box theorem">
  <span class="box-label">Optimality proof, part 2: induction on the number of steps {{7L25}}</span>
  <p><strong>Induction claim:</strong> for every $k$, there exists an optimal solution that ==agrees with the first $k$ steps== of the greedy algorithm.</p>
  <p><strong>Base case:</strong> $k = 0$. An empty solution is a subset of the optimal solution.</p>
  <p><strong>Induction step:</strong> based on the greedy choice property.</p>
  <p>In particular, when the greedy algorithm terminates, there exists an optimal solution that is identical to the solution provided by the greedy algorithm.</p>
</div>
<p>The [[activity-selection|activity selection]] proof is this structure: part 1 is the theorem of {{7L20}}, part 2 the induction of {{7L22}}. The supermarket and the coins below follow it too. {{added}}</p>`,
  };

  E.w7Supermarket = {
    id: 'w7-supermarket', title: 'Supermarket sale', algo: true, slides: range('7L', 26, 30),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Supermarket Sale {{7L26}}</span>
  <p>A new sale just started in the local supermarket: every two items you buy together, you get ==the cheaper one in half the price==. You want to buy $2n$ products, with prices $p_1, \dots, p_{2n}$. Suggest an efficient algorithm that decides how to order the products in pairs, such that the total cost is minimal. Prove the correctness of your algorithm.</p>
</div>
<p><strong>Example</strong> {{7L27}}: $p_1 = 7, p_2 = 15, p_3 = 5, p_4 = 10$.</p>
<ul>
  <li>Pairs $(7, 15), (5, 10)$: we pay $15 + 3.5 + 10 + 2.5 = 31$.</li>
  <li>Pairs $(15, 10), (7, 5)$: we pay $15 + 5 + 7 + 2.5 = 29.5$.</li>
</ul>
<div class="box definition">
  <span class="box-label">Algorithm {{7L28}}</span>
  <p>Sort the items $X = \{p_1, p_2, \dots, p_{2n}\}$ by cost in ==non-increasing order==. Return $(p_1, p_2), (p_3, p_4), \dots, (p_{2n-1}, p_{2n})$.</p>
  <p><strong>Running time:</strong> dominated by the sorting, $O(n \cdot \log n)$. The pairing takes $O(n)$.</p>
</div>
<div class="gv-mount" data-gv="supermarket"></div>
<div class="box theorem">
  <span class="box-label">[[greedy-choice-property|Greedy Choice Property]] {{7L29}}</span>
  <p>Let $x, y$ be ==the two highest prices== in $X$. Then there exists an optimal solution containing the pair $(x, y)$.</p>
</div>
<details class="proof" open><summary>Proof {{7L29}}</summary>
<p>Let $S$ be a solution to the problem, and assume $(x, y) \notin S$. Let $(x, z), (y, w) \in S$. The price of these two pairs in $S$ is $x + \frac{z}{2} + y + \frac{w}{2}$.</p>
<p>Since $w, z \le y$, the price of the pairs $(x, y), (z, w)$ is</p>
$$x + \frac{y}{2} + \max(z, w) + \frac{\min(z, w)}{2} \le x + \frac{z}{2} + y + \frac{w}{2}.$$
<p>Therefore, we can ==exchange $(x, z), (y, w)$ with $(x, y), (z, w)$== without hurting the total price.</p>
</details>
<p>Why the inequality holds: the right side minus the left is $\frac{y}{2} - \frac{\max(z,w)}{2} \ge 0$, since $\max(z, w) \le y$. It is an [[exchange-argument|exchange argument]]. {{added}}</p>
<div class="box theorem">
  <span class="box-label">Induction claim {{7L30}}</span>
  <p>For every $0 \le k \le n$ there exists an optimal solution $B$ such that $(p_1, p_2), \dots, (p_{2k-1}, p_{2k}) \in B$.</p>
</div>
<details class="proof" open><summary>Proof {{7L30}}</summary>
<p>For $k = 0$, trivial. <strong>Induction hypothesis:</strong> there exists an optimal solution such that $(p_1, p_2), \dots, (p_{2k-3}, p_{2k-2}) \in B$.</p>
<p><strong>Induction step:</strong> given that the first $2k - 2$ items are paired already, we need to solve optimally a problem in which the prices are $p_{2k-1}, \dots, p_{2n}$.</p>
<ul>
  <li>Since $p_{2k-1}, p_{2k}$ are the highest remaining prices, from the GCP there exists a solution $B'$ for $p_{2k-1}, \dots, p_{2n}$ such that $(p_{2k-1}, p_{2k})$ is in it.</li>
  <li>Therefore, there exists an optimal solution with the pairs $(p_1, p_2), \dots, (p_{2k-1}, p_{2k})$.</li>
</ul>
</details>`,
    init(root) { GreedyView.mount(root.querySelector('[data-gv]'), Algorithms.supermarket); },
  };

  E.w7SupermarketEx = {
    id: 'w7-supermarket-ex', title: 'Pair the products', exercise: true, slides: ['7L27'],
    html: String.raw`
<p>Pair the four products of {{7L27}} yourself. The total is recomputed after each pair, and at the end all 3 ways to pair them are listed with their costs (computed).</p>
<div class="ex-mount" data-ex="supermarketPair"></div>`,
  };

  E.w7Coins = {
    id: 'w7-coins', title: "Coin changing: the cashier's algorithm", algo: true, slides: ['7L31', '7L32'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Coin Changing {{7L31}}</span>
  <p><strong>Goal:</strong> given currency denominations 1, 5, 10, 25, 100, devise a method to pay an amount to a customer ==using the fewest number of coins==. Example: 34¢ (a quarter, a nickel and four pennies, as drawn).</p>
  <p><dfn data-term="cashiers-algorithm">Cashier's algorithm</dfn>: at each iteration, add a coin of ==the largest value that is not higher than the remaining amount== to be paid {{7L32}}. Example: \$2.89 (two dollars, three quarters, a dime and four pennies, as drawn {{7L31}}).</p>
</div>
<pre class="code-block">Sort coins denominations by value: c1 &lt; c2 &lt; … &lt; cn.
Given input value x:
S ← ϕ                         (coins selected)
while (x &gt; 0) {               (x = remaining value)
   if (c1 &gt; x)
      return "no solution"
   let k be the largest integer such that ck ≤ x
   x ← x - ck
   S ← S ∪ {k}
}
return S</pre>
<p><strong>Time</strong> {{7L32}}: takes ==$O(n \log n) + |S|$==, where $|S|$ is the number of coins in the solution.</p>
<div class="gv-mount" data-gv="cashier"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ S holds repeats</span>
  <p>"$S \leftarrow S \cup \{k\}$" must keep every copy: \$2.89 takes $k = 4$ (the quarter) three times. Read $S$ as a list (a multiset) of the coins taken, not a set. {{added}}</p>
</aside>
<p>The animation runs the code on the two examples of {{7L31}} and on the two of {{7L33}}. Where $O(n \log n) + |S|$ comes from: sorting the $n$ denominations, then one loop iteration per coin taken. {{added}}</p>`,
    init(root) { GreedyView.mount(root.querySelector('[data-gv]'), Algorithms.cashier); },
  };

  E.w7CoinsFail = {
    id: 'w7-coins-fail', title: 'When greedy fails: postal stamps and {7, 8, 9}', slides: ['7L33'],
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Coin-Changing: Analysis of Greedy {{7L33}}</span>
  <p><strong>Note:</strong> the [[greedy-algorithm|greedy algorithm]] ==does not solve any set of $c_i$'s==.</p>
  <ul>
    <li>Example: US postal denominations: 1, 10, 21, 34, 70, 100, 350, 1225, 1500. Consider $x = 140$¢. ==Greedy: 100, 34, 1, 1, 1, 1, 1, 1. Optimal: 70, 70.==</li>
    <li>Moreover, if $c_1 > 1$, ==Greedy may not even lead to a feasible solution==. Example: coin set $C = \{7, 8, 9\}$, $x = 15$.</li>
  </ul>
</div>
<p>On $C = \{7, 8, 9\}$ and $x = 15$: greedy takes 9, then 6 is left and $c_1 = 7 > 6$, so it returns "no solution"; yet $15 = 7 + 8$. Both runs are in the animation above (choose the input). {{added}}</p>`,
  };

  E.w7CoinsEx = {
    id: 'w7-coins-ex', title: 'Greedy against the fewest coins', exercise: true, slides: ['7L31', '7L33'],
    html: String.raw`
<p>Be the [[cashiers-algorithm|cashier]]: click the coin the algorithm takes next. At the end, your coins are compared with the fewest coins that pay the amount, which is computed separately (by dynamic programming, which this week does not teach). {{added}}</p>
<div class="ex-mount" data-ex="coinChange"></div>`,
  };

  E.w7CoinsProof = {
    id: 'w7-coins-proof', title: 'Greedy is optimal for US coins', slides: range('7L', 34, 36),
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Theorem {{7L34}}</span>
  <p>For any value $x$, ==Greedy is optimal for U.S. coinage: 1, 5, 10, 25, 100==.</p>
</div>
<p><strong>Proof. Warm-up: constraints on an optimal solution</strong> {{7L34}}. P = pennies, N = nickels, D = dimes, Q = quarters.</p>
<div class="table-wrap"><table class="model">
  <thead><tr><th>$k$</th><th>$c_k$</th><th>All optimal solutions must satisfy</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>1</td><td>$P < 5$</td></tr>
    <tr><td>2</td><td>5</td><td>$N < 2$</td></tr>
    <tr><td>3</td><td>10</td><td>$N + D < 3$</td></tr>
    <tr><td>4</td><td>25</td><td>$Q < 4$</td></tr>
    <tr><td>5</td><td>100</td><td>no limit</td></tr>
  </tbody>
</table></div>
<p>For example, a solution with $P \ge 5$ is not optimal, because 5 pennies can be replaced by a single nickel, ==reducing the number of coins by 4== {{7L34}}.</p>
<p>The other rows the same way: two nickels are one dime; a nickel and two dimes are one quarter, and three dimes are a quarter and a nickel; four quarters are one dollar. {{added}}</p>
<div class="box theorem">
  <span class="box-label">[[greedy-choice-property|Greedy choice property]] {{7L35}}</span>
  <ol>
    <li>If $c_k \le x < c_{k+1}$, then the optimal solution includes coin $k$.</li>
    <li>If $x \ge c_n$ (= 100), then the optimal solution includes coin $n$.</li>
  </ol>
</div>
<details class="proof" open><summary>Proof {{7L35}}</summary>
<p>1. Assume that $c_k \le x < c_{k+1}$, but the solution does not include coin $k$. Then it needs enough coins of type $c_1, \dots, c_{k-1}$ to add up to $x$, and can't be optimal:</p>
<ul>
  <li>if $c_k = 25$ (Greedy takes a quarter), then any other way to get 25 implies $N + D > 2$ or $N > 1$ or $P > 4$;</li>
  <li>if $c_k = 10$ (Greedy takes a dime), then any other way to get 10 implies $N > 1$ or $P > 4$;</li>
  <li>if $c_k = 5$ (Greedy takes a nickel), then any other way to get 5 implies $P > 4$.</li>
</ul>
<p>2. If $x \ge c_n$ (100) and coin $n$ (a dollar) is not included, then any other way to get 100 implies $Q > 3$ or $N + D > 2$ or $N > 1$ or $P > 4$.</p>
</details>
<details class="proof" open><summary>The optimality proof, by induction on the value of x {{7L36}}</summary>
<p>Given the g.c.p., proceed with the optimality proof by induction on the value of $x$.</p>
<p><strong>Base case:</strong> (i) $x = 0$, no coin is used. (ii) If $0 < x < c_1$, no solution exists and the algorithm reports it correctly.</p>
<p><strong>Step:</strong> assume that greedy is optimal for every value less than $x$. Let $c_k \le x < c_{k+1}$. Greedy takes coin $k$. By the GCP there exists an optimal solution that takes coin $k$. Therefore, the problem reduces to coin-changing of the value $x - c_k$ cents, which, by the induction hypothesis, is optimally solved by greedy.</p>
</details>
<p>The theorem is checked on this site for every $x$ from 1 to 500: greedy's number of coins always equals the fewest possible, and every optimal solution meets the warm-up's limits. On the postal stamps of {{7L33}} the greedy choice property itself fails: for $x = 140$, $c_k = 100 \le 140 < 350 = c_{k+1}$, yet the optimal solution 70, 70 does not include the 100. {{added}}</p>`,
  };
})();
