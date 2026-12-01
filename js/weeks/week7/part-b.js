/* Part B: Recitation 7 entries (order is set in week.js).
   Concepts already taught in Part A are short recap cards with recap: true. */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);

  E.w7RStructure = {
    id: 'w7-r-structure', title: 'The general structure of a greedy algorithm and proof', recap: true, slides: range('7R', 2, 4),
    html: String.raw`
<p>This week {{7R2}}: [[greedy-algorithm|greedy algorithms]], and some more midterm exercises. The recitation starts from the structure of {{7R3}} {{7R4}}, the same as <a href="#e-w7-structure">the lecture's</a> ({{7L24}}, {{7L25}}):</p>
<ol>
  <li>[[preprocessing|Preprocessing]] (like sort).</li>
  <li>A sequence of local optimal choices.</li>
</ol>
<p><strong>Part 1, the [[greedy-choice-property|greedy choice property]]</strong> {{7R3}}: if $S$ is an instance whose local optimum is step '$a$', then there exists an optimal solution that does step '$a$'. Proof method: given a solution $B$ that does not start with step $a$, show that either (i) $B$ is not optimal, or (ii) [[[exchange-argument|exchange argument]]] $B$ can be modified to do $a$, and the resulting solution is feasible and ==not worse than $B$==.</p>
<p><strong>Part 2</strong> {{7R4}}: the optimality of the whole algorithm is by induction on the number of local choice iterations. Induction claim: for every $k$, there exists an optimal solution that agrees with the first $k$ steps of the greedy algorithm. Base case: $k = 0$, an empty solution is a subset of the optimal solution. Induction step: based on the greedy choice property. In particular, when the greedy algorithm terminates, there exists an optimal solution that is identical to the solution provided by the greedy algorithm.</p>`,
  };

  E.w7RJobs = {
    id: 'w7-r-jobs', title: 'Exercise 1: job assignment, shortest job first', algo: true, slides: range('7R', 5, 8),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Exercise 1: Job Assignment {{7R5}}</span>
  <p>We are given a set of $n$ jobs, where the $i$-th job is associated with a processing time $t_i$. A schedule assigns the jobs in some order on a single processor. Denote by $C_i$ the ==completion time== of job $i$ (the time it starts being processed + $t_i$). The goal is to find a schedule in which the total completion time of the jobs is minimal. Formally, the goal is to find a schedule such that ==$\sum_i C_i$ is minimal==. Provide a [[greedy-algorithm|greedy algorithm]] for the problem, prove correctness and analyze time complexity.</p>
</div>
<p><strong>Example</strong> {{7R6}}: $t_1 = 1$, $t_2 = 2$, $t_3 = 3$ (drawn in the order $a_2, a_3, a_1$). Completion times in various orders:</p>
<ul>
  <li>$a_1, a_2, a_3 \to 1 + 3 + 6 = 10$</li>
  <li>$a_3, a_2, a_1 \to 3 + 5 + 6 = 14$</li>
  <li>$a_2, a_3, a_1 \to 2 + 5 + 6 = 13$</li>
</ul>
<div class="box definition">
  <span class="box-label">Algorithm {{7R6}}</span>
  <p>Sort the jobs ==from the shortest to the longest== and schedule them according to this order. <strong>Time complexity:</strong> $O(n \cdot \log n)$.</p>
</div>
<div class="gv-mount" data-gv="jobs"></div>
<div class="box theorem">
  <span class="box-label">[[greedy-choice-property|Greedy Choice Property]] {{7R7}}</span>
  <p>There exists an optimal schedule in which job $a_1$ (==the shortest job==) is first.</p>
</div>
<details class="proof" open><summary>Proof {{7R7}}</summary>
<p>Let $B$ be a solution in which $a_1$ is not the first. Let $a_j$ be the first job in $B$. Let $\delta = t_j - t_1$. According to the sorting, we know that $\delta \ge 0$.</p>
<p>If we swap $a_1$ with $a_j$, we reduce the completion time of each job in locations $2, \dots, j - 1$ by $\delta$, and do not hurt the completion times of the jobs in locations $j + 1, \dots, n$. Also $C_1 + C_j$ reduces by $\delta$. Thus, we can exchange $a_j$ with $a_1$ without hurting the total completion time ([[exchange-argument|exchange argument]]).</p>
</details>
<p>"Location $j$" is the place where $a_1$ stood in $B$ (the slide uses $j$ for both). After the swap, location 1 completes $\delta$ earlier and location $j$ completes at the same time as before, so $C_1 + C_j$ goes down by exactly $\delta$. {{added}}</p>
<div class="box theorem">
  <span class="box-label">Claim {{7R8}}</span>
  <p>Let $A = (a_1, \dots, a_n)$ be the output of the algorithm. For every $0 \le k \le n$ there exists an optimal solution $B$ that ==agrees with $A$ on the first $k$ jobs==.</p>
</div>
<details class="proof" open><summary>Proof {{7R8}}</summary>
<p>For $k = 0$, trivial. Let $k > 0$ and let $B$ be an optimal solution such that $(a_1, \dots, a_{k-1})$ are scheduled first. Let $t$ be the completion time of job $k - 1$. All the remaining jobs are assigned after job $k - 1$ in both $A$ and $B$.</p>
<p>Since $a_k$ is the shortest not assigned job, from the GCP we know that there exists a solution for the remaining unassigned jobs in which $a_k$ is first. Therefore $B'$ in which $(a_1, \dots, a_{k-1}, a_k)$ are scheduled first is an optimal solution that agrees with $A$ on the first $k$ jobs.</p>
</details>`,
    init(root) { GreedyView.mount(root.querySelector('[data-gv]'), Algorithms.jobs); },
  };

  E.w7RJobsEx = {
    id: 'w7-r-jobs-ex', title: 'Order the jobs', exercise: true, slides: ['7R6'],
    html: String.raw`
<p>Choose the order of the three jobs of {{7R6}}. The schedule is drawn job by job with its completion times, and at the end all 6 orders are listed with $\sum_i C_i$ (computed).</p>
<div class="ex-mount" data-ex="jobOrder"></div>`,
  };

  E.w7RCover = {
    id: 'w7-r-cover', title: 'Exercise 2: a vertex cover of minimal size in a tree', algo: true, slides: range('7R', 9, 15),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Vertex cover {{7R9}}</span>
  <p>A <dfn data-term="vertex-cover">vertex cover</dfn> of an [[undirected-graph|undirected graph]] $G = (V,E)$ is a subset of [[vertex|vertices]] $S \subseteq V$ such that ==for every [[edge]] $(u,v) \in E$, it holds that $u \in S$ or $v \in S$==.</p>
</div>
<p>{{7R9}} draws two [[graph|graphs]] twice: on top with a vertex cover in red, at the bottom with a ==minimal size vertex cover==. (Computed: the top covers have sizes 3 and 4; the bottom ones 2 and 3, the minimum. {{added}})</p>
<p><strong>The exercise</strong> {{7R10}}: assume $G$ is a ==[[tree]]==. Suggest a ==linear time== algorithm to find a vertex cover of minimal size.</p>
<p><strong>Observation</strong> {{7R11}}: every [[leaf]] or its neighbor must be in the solution in order to obtain a valid vertex cover. We also notice it is ==better to choose the neighbor of the leaf==, since it can cover additional edges. Our algorithm will greedily pick a leaf and place the <span class="nt">predecessor</span> in the cover {{7R12}}.</p>
<pre class="code-block">Algorithm 1 Min-Tree-Vertex-Cover
Set S = ∅
while E is not empty do
    Pick a leaf u
    Let v be the neighbor of u. Add v to S and remove all adjacent edges of v from G.
Return S</pre>
<p>The animation runs it on the tree of {{7R10}} (the vertex names are added). The slide leaves open which leaf to pick; this run takes the deepest one (the rightmost on ties), so its first pick is the leaf {{7R11}} marks in red, with its neighbor. "Leaf" means a vertex of [[degree]] 1 in what is left of the tree. {{added}}</p>
<div class="algo-mount" data-algo="treeVC"></div>
<p><strong>Running time</strong> {{7R13}}: linear. Finding and maintaining an array with leaves can be done in linear time and ==every edge is removed exactly once== (use postorder).</p>
<div class="box theorem">
  <span class="box-label">The [[greedy-choice-property|greedy choice property]] {{7R13}}</span>
  <p>Let $T$ be a tree, let $u$ be a leaf in $T$ and let $v$ be the neighbor of $u$. Then, ==there exists a minimal size vertex cover that includes $v$==.</p>
</div>
<details class="proof" open><summary>Proof {{7R13}}</summary>
<p>Let $W$ be an optimal solution. If $v \in W$, we are done. Otherwise, since $W$ is a valid vertex cover and $(u,v) \in E$, it must be that $u \in W$.</p>
<p>We replace $u$ with $v$ in $W$ to obtain $W' = (W \cup \{v\}) \setminus \{u\}$. Since $u$ is a leaf, the only edge which may be affected by this modification is $(u,v)$, and since $W'$ covers $(u,v)$ as well, $W'$ is a valid vertex cover. Last, $|W| = |W'|$, meaning $W'$ is optimal as well.</p>
</details>
<div class="box theorem">
  <span class="box-label">Claim {{7R14}}</span>
  <p>Let $S = \{v_1, \dots, v_k\}$ ($k < n$) be the vertex cover the algorithm returned. We prove by induction that for every $0 \le i \le k$, there exists an optimal vertex cover $W \subseteq V$ s.t. $\{v_1, \dots, v_{i-1}\} \subseteq W$.</p>
</div>
<aside class="callout caution">
  <span class="callout-title">⚠️ The claim on 7R14 should say {v₁, …, vᵢ}</span>
  <p>The proof's step ends with $\{v_1, \dots, v_i\} \subseteq W$, and its last line, "for $i = k$ we get that $S$ is optimal", needs all of $v_1, \dots, v_k$. With $\{v_1, \dots, v_{i-1}\}$, the claim for $i = k$ would leave $v_k$ out. The claim meant is: ==there exists an optimal vertex cover $W$ with $\{v_1, \dots, v_i\} \subseteq W$==; the hypothesis used in the step ($\{v_1, \dots, v_{i-1}\} \subseteq W$) is this claim for $i - 1$. {{added}}</p>
</aside>
<details class="proof" open><summary>Proof {{7R14}}</summary>
<p>For $i = 0$, clearly $\emptyset \subseteq W$ for any optimal solution $W$.</p>
<p>Let $i > 0$ and let $W$ be an optimal solution with $\{v_1, \dots, v_{i-1}\} \subseteq W$. By the induction hypothesis, such an optimal solution exists.</p>
<p>Let $T'$ be the subtree of $T$ which is not covered by $\{v_1, \dots, v_{i-1}\}$. Note that $T'$ is a forest and $v_i$ is [[adjacent]] to a leaf in $T'$. Since $\{v_1, \dots, v_{i-1}\}$ is an optimal solution for $T \setminus T'$, an optimal solution for $T'$ together with $\{v_1, \dots, v_{i-1}\}$ is an optimal solution for $T$.</p>
<p>By the greedy choice property, there exists an optimal solution $W'$ for $T'$ that includes $v_i$. Thus, $W = W' \cup \{v_1, \dots, v_{i-1}\}$ is an optimal solution for $T$ and $\{v_1, \dots, v_i\} \subseteq W$.</p>
<p>For $i = k$ we get that $S$ is optimal.</p>
</details>`,
  };

  E.w7RCoverEx = {
    id: 'w7-r-cover-ex', title: 'Find a vertex cover', exercise: true, slides: ['7R9', '7R10'],
    html: String.raw`
<p>Click [[vertex|vertices]] to build a [[vertex-cover|vertex cover]] of the [[graph|graphs]] of {{7R9}} and the [[tree]] of {{7R10}}. Uncovered [[edge|edges]] stay red. Whether your cover has minimal size is checked by trying every subset.</p>
<div class="ex-mount" data-ex="vertexCoverPick"></div>`,
  };

  E.w7RGas = {
    id: 'w7-r-gas', title: 'Exercise 3: filling gas', algo: true, slides: range('7R', 15, 17),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Exercise 3: Filling gas {{7R15}}</span>
  <p>A driver needs to travel a long journey. Along the way, there are $n$ gas stations. Denote by $d_i$ the <span class="nt">distance</span> of the $i$-th station from the starting point. After stopping at a gas station, the fuel tank is full. When the fuel tank is full, the car has enough fuel to drive $m$ kilometers.</p>
  <p>At the beginning of the journey, the fuel tank is full. It is known that $d_1 \le m$, and that $d_{i+1} - d_i \le m$, for every $1 \le i < n$. Also, the <span class="nt">distance</span> from the last gas station to the final destination is at most $m$.</p>
  <p>Suggest an algorithm for determining the gas stations in which the driver should stop, so that her ==number of stops along the journey will be minimal==.</p>
  <ol>
    <li>Describe the algorithm and analyze its time complexity.</li>
    <li>State the corresponding greedy choice property. Claim and prove it.</li>
  </ol>
</div>
<div class="box definition">
  <span class="box-label">Algorithm {{7R16}}</span>
  <p>Assume that the stations are sorted such that $d_1 \le d_2 \le \dots \le d_n$.</p>
  <ol>
    <li>Initially $Location = 0$.</li>
    <li>If we are more than $m$ km away from the final destination:</li>
    <li>&nbsp;&nbsp;&nbsp;Let $k$ be the ==maximal index== of a gas station such that $d_k - Location \le m$.</li>
    <li>&nbsp;&nbsp;&nbsp;Drive to station $k$ and fill the tank there.</li>
    <li>&nbsp;&nbsp;&nbsp;Update $Location = d_k$.</li>
    <li>&nbsp;&nbsp;&nbsp;Go to step 2.</li>
  </ol>
  <p><strong>Another formulation:</strong> whenever we reach a gas station, if we can still make it to the next station, do not fill the tank. Formally: after filling at location $d_j$ (or 0), when arriving to a station at <span class="nt">distance</span> $d_i$, fill the tank only if $d_{i+1} - d_j > m$.</p>
</div>
<p>The slides give no numbers. The animation runs on an added example: $m = 10$, stations at $3, 7, 9, 14, 17, 22, 25, 29$, the destination at $33$. It meets the slide's assumptions (no gap is more than 10). {{added}}</p>
<div class="gv-mount" data-gv="gas"></div>
<p>Time complexity: one pass over the sorted stations, $O(n)$ (plus $O(n \log n)$ if they must be sorted first). The slide asks for it but does not state it. {{added}}</p>
<div class="box theorem">
  <span class="box-label">[[greedy-choice-property|Greedy choice property]] {{7R17}}</span>
  <p>There exists an optimal solution in which the first stop is at station $k$ such that ==$d_k \le m$ and $d_{k+1} > m$==.</p>
</div>
<details class="proof" open><summary>Proof {{7R17}}</summary>
<p>Let A be a solution in which the first stop is at station $k' \ne k$. It must be that $k' < k$, as otherwise it is impossible to reach station $k'$. Since $d_k \le m$, it is possible to ==delay the first stop to station $k$==. Since station $k$ is after station $k'$, the remainder of the trip can be as in A.</p>
<p>Therefore, A can be changed so that the first stop is at station $k$ without increasing the number of stops.</p>
</details>
<p>"The remainder of the trip can be as in A": keep A's stops after station $k$ and drop those before it. Let $x$ be A's first stop after $d_k$, and $y$ the stop of A just before $x$; then $y \le d_k$, so $x - d_k \le x - y \le m$, and the car still reaches $x$. {{added}}</p>`,
    init(root) { GreedyView.mount(root.querySelector('[data-gv]'), Algorithms.gas); },
  };

  E.w7RAnt = {
    id: 'w7-r-ant', title: 'Exercise 4: ant hill', algo: true, slides: range('7R', 18, 23),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Exercise 4: Ant hill {{7R18}}</span>
  <p>Given is a [[directed-graph|directed graph]] $G = (V,E)$ with ==positive== [[edge]] weights $w: E \to R^+$. The [[graph]] represents a network of ants' burrows, and the weight on each edge indicates the length of the burrow in centimeters. A sesame seed is placed in node $t \in V$.</p>
  <p>Given is a set of nodes $A \subseteq V$, and a function $r: A \to R^+$. In each $v \in A$ there is a single ant. All the ants depart simultaneously and proceed towards the sesame seed. Every ant proceeds in a shortest [[path]] from its origin node to $t$. The ant that departs from node $v$ proceeds at a constant speed $r(v)$, i.e., for every $e \in E$, it takes this ant $w(e)/r(v)$ time-units to cross burrow $e$.</p>
  <p>Suggest an efficient algorithm that returns a [[vertex]] $v \in A$ such that ==the ant departing from $v$ reaches the sesame seed first== (it may be that several ants will arrive first together, in which case any one of them can be returned) {{7R19}}. Describe the algorithm in words and formally, prove its correctness (state the main claim, no need to prove it), state and justify the time complexity.</p>
</div>
<p><strong>Idea</strong> {{7R20}}: $dist = time \cdot speed$, so $time = dist / speed$. In $G$, the paths of the ants all end at $t$; in $G'$ they all start at $t$, and for ant $k$ a path of length $d$ takes $d / r(k)$ time units.</p>
<div class="box definition">
  <span class="box-label">Algorithm {{7R21}}</span>
  <ol>
    <li>Given $G$, build the graph $G' = (V, E')$: $V' = V$, $E' = \{(v,u) \mid (u,v) \in E\}$, that is, ==reverse the edge directions==. For all $e$, $w'(v,u) = w(u,v)$.</li>
    <li>Run [[dijkstra|Dijkstra]] on $G'$ with $t$ as a <span class="nt">source</span>.</li>
    <li>Let $v \in A$ be a node in $A$ for which ==$d(t,v)/r(v)$ is minimal==. Return $v$.</li>
  </ol>
</div>
<p>The slides give no example graph. The animation runs Dijkstra on the $G'$ of an added ant hill: $G$ has the edges $a \xrightarrow{6} t$, $b \xrightarrow{4} t$, $a \xrightarrow{1} b$, $c \xrightarrow{2} a$, $c \xrightarrow{5} b$, $d \xrightarrow{3} c$, $e \xrightarrow{2} d$, $e \xrightarrow{12} b$, and ants at $a$, $c$, $e$ with speeds 1, 3, 2. $G'$ reverses every edge. {{added}}</p>
<div class="algo-mount" data-algo="dijkstra" data-presets="g7R21" data-preset="g7R21" data-modes="pq"></div>
<p>Then step 3 on the [[distance|distances]] Dijkstra found: {{added}}</p>
<div class="ex-mount" data-ex="antRace"></div>
<div class="box theorem">
  <span class="box-label">Correctness: main claim {{7R22}}</span>
  <p>For every $v \in A$: $G$ includes a path on which the ant that <span class="nt">leaves</span> $v$ can reach the sesame seed within $u$ time units ==if and only if== $G'$ includes a path from $t$ to $v$ of length $u \cdot r(v)$.</p>
</div>
<aside class="callout caution">
  <span class="callout-title">⚠️ "within" against "of length" on 7R22</span>
  <p>"Within $u$ time units" means at most $u$, but "a path of length $u \cdot r(v)$" is exactly that length. The two sides match when both say "exactly" (a path taking exactly $u$ time units ⇔ a path of length exactly $u \cdot r(v)$) or both say "at most" (… of length at most $u \cdot r(v)$). {{added}}</p>
</aside>
<div class="box theorem">
  <span class="box-label">Runtime complexity {{7R23}}</span>
  <p>$|V'| = |V|$ and $|E'| = |E|$.</p>
  <ol>
    <li>Building $G'$ takes $O(|V| + |E|)$.</li>
    <li>Running Dijkstra, assuming an implementation with [[fibonacci-heap|Fib. Heaps]], takes $O(|E'| + |V'|\log|V'|) = O(|E| + |V|\log|V|)$.</li>
    <li>Finding the minimum: $O(|A|) \le O(|V|)$.</li>
  </ol>
  <p>All together: ==$O(|E| + |V|\log|V|)$==.</p>
</div>
<p>This is technique #2 of {{7L7}}, edge reversing, as in <a href="#e-w6-pizza">Dijkstra Pizza</a>: all the ants go to one $t$, so reversing the edges turns $|A|$ shortest-path questions into one run from $t$. {{added}}</p>`,
  };

  E.w7REx5A = {
    id: 'w7-r-ex5a', title: 'Exercise 5A: complete the drawing', exercise: true, slides: ['7R24', '7R25'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Exercise 5: General questions, A {{7R24}}</span>
  <p>Complete the drawing such that the result is an [[undirected-graph|undirected graph]] $G$ on $V = \{A, B, C, D, E\}$ following that:</p>
  <ol>
    <li>In ==every== [[dfs|DFS]]$(D)$, the resulting directed [[spanning-tree|spanning tree]] has $\text{out\_deg}(D) = 1$ (an [[edge]] is directed from $u$ to $v$ if $u$ discovered $v$).</li>
    <li>In $G$ there is an [[euler-path|Euler path]] (that is ==not a [[cycle]]==).</li>
    <li>In ==every== [[bfs|BFS]]$(A)$ we get $\text{label}(D) = 3$ (a BFS [[label]]).</li>
  </ol>
</div>
<p><strong>Answer</strong> {{7R25}}: the edges $(A,B)$, $(B,C)$, $(C,D)$, $(A,E)$: the [[path]] $E - A - B - C - D$.</p>
<p>Why it works: $D$ has [[degree]] 1, so every DFS$(D)$ discovers exactly one [[vertex]] from $D$. Only $E$ and $D$ have odd degree, so there is an Euler path that is not a cycle (from $E$ to $D$). And BFS labels are [[distance|distances]], the same in every run: $d(A, D) = 3$ along $A, B, C, D$. {{added}}</p>
<div class="ex-mount" data-ex="graphConditions" data-q="7R24"></div>`,
  };

  E.w7REx5B = {
    id: 'w7-r-ex5b', title: 'Exercise 5B: an edge in every BFS tree, on an odd cycle', exercise: true, slides: ['7R26', '7R27'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Exercise 5: General questions, B {{7R26}}</span>
  <p>$G$ is a [[simple-graph|simple]], undirected, [[connected|connected graph]]. We run [[bfs|BFS]] $n$ times on $G$, each run starting at a different [[vertex]]. For some [[edge]] $e = (a,b)$ it is known that $e$ takes part in ==each resulting [[spanning-tree|spanning tree]]==. Answer True/False and justify: in ==every== [[cycle]] that includes $e$ there is an even number of edges.</p>
</div>
<p><strong>Answer: False</strong> {{7R27}}, with the [[graph]] drawn on the slide: the edges $(A,B)$, $(B,C)$, $(C,D)$, $(A,D)$, $(A,E)$, $(E,D)$.</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ The slide does not say which edge is e</span>
  <p>Computed: with neighbor lists in alphabetical order, $e = (A,B)$ is in all 5 [[bfs-tree|BFS trees]], and it lies on the cycle $A - B - C - D - E - A$, which has ==5 edges, an odd number==. So the statement is false. Which edges a BFS [[tree]] takes depends on the order of the neighbor lists; the slide gives none, so this order is added. {{added}}</p>
</aside>
<div class="ex-mount" data-ex="bfsEveryTree"></div>`,
  };

  E.w7REx5C = {
    id: 'w7-r-ex5c', title: 'Exercise 5C: the same BFS and DFS tree means G is a tree', exercise: true, slides: ['7R28', '7R29'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Exercise 5: General questions, C {{7R28}}</span>
  <p>$G$ is a [[simple-graph|simple]], undirected, [[connected|connected graph]]. For some given [[vertex]] $s$ in $G$, we run [[bfs|BFS]]$(s)$ and [[dfs|DFS]]$(s)$, and get the ==same [[spanning-tree|spanning tree]]==. Answer True/False and justify: $G$ must be a [[tree]].</p>
</div>
<div class="box theorem">
  <span class="box-label">Answer: True {{7R29}}</span>
  <p>Assume towards contradiction that $G$ is not a tree, so it has a [[cycle]]. Consider the first vertex $v$ of the cycle included in DFS$(s)$.</p>
  <p>Both cycle neighbors of $v$ lie in the same child subtree of $v$ in the DFS tree, so ==one is at least two levels below $v$==. But in a [[bfs-tree|BFS tree]], ==[[adjacent]] vertices differ in depth by at most one==. Contradiction.</p>
</div>
<p>The drawing of {{7R29}}: $s - v$, and the cycle $v - d - c - b - a - v$. DFS$(s)$ reaches $v$, then goes around the cycle, so one of $v$'s cycle neighbors ends up deep below it; BFS$(s)$ puts both of them one level below $v$. Removing one [[edge]] of the cycle makes $G$ a tree, and then both runs give its only spanning tree. {{added}}</p>
<div class="ex-mount" data-ex="bfsDfsSame"></div>`,
  };
})();
