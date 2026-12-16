/* Part B: Recitation 8 entries (order is set in week.js). Writing syntax: top of js/course.js. */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);

  E.w8RHuffman = {
    id: 'w8-r-huffman', title: 'Huffman coding: the problem and the algorithm', recap: true, slides: ['8R3', '8R4'],
    html: String.raw`
<p>Recap of <a href="#e-w8-huffman-alg">Huffman's algorithm</a> from the lecture, in the recitation's words: [[huffman-coding|Huffman coding]].</p>
<div class="box definition">
  <span class="box-label">Huffman Coding {{8R3}}</span>
  <p><strong>Input:</strong> a text over some alphabet $C$.</p>
  <p><strong>Output:</strong> a [[prefix-free-code|prefix-free]] binary code of the alphabet such that ==the total length of the encoded text is minimal==.</p>
</div>
<div class="box definition">
  <span class="box-label">Algorithm {{8R4}}</span>
  <ol>
    <li>Sort the alphabet in increasing order of frequencies.</li>
    <li>Create a [[leaf]] for each character in the alphabet.</li>
    <li>While there is more than 1 character:
      <ol><li>combine ==the two least-frequent characters== to a single character, by combining their [[vertex|nodes]] to a single node.</li></ol>
    </li>
    <li>Position of a character in the [[tree|tree]] is its decoding.</li>
  </ol>
  <p>Complexity? ==$O(|C| \log |C|)$==.</p>
</div>
<p>This is [[huffman-algorithm|Huffman's algorithm]]: the combined character's frequency is the sum of the two. {{added}}</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{8R4}} step 4 says "decoding"</span>
  <p>It means the character's code word: the [[path]] from the [[root]] to its leaf, as in the lecture's [[code-tree|tree representation]] ({{8L21}}). {{added}}</p>
</aside>
<p>Where $O(|C| \log |C|)$ comes from: with a [[priority-queue|priority queue]] ({{8L24}}), each of the $|C| - 1$ merges takes the two minimal trees out and puts one in, $O(\log |C|)$ each. {{added}}</p>`,
  };

  E.w8REx1 = {
    id: 'w8-r-ex1', title: 'Exercise 1: an optimal Huffman tree for A–E', algo: true, slides: range('8R', 5, 10),
    html: String.raw`
<p>Construct an optimal Huffman [[tree|tree]] for the following set of frequencies {{8R5}}:</p>
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col">D</th><th scope="col">E</th></tr></thead>
<tbody><tr><td>15</td><td>15</td><td>10</td><td>50</td><td>10</td></tr></tbody></table></div>
<p>The solution, step by step {{8R6}}–{{8R10}}:</p>
<ol>
  <li>Start with the five [[leaf|leaves]] A;15, B;15, C;10, D;50, E;10 {{8R6}}.</li>
  <li>C;10 and E;10 are combined under 20 {{8R7}}.</li>
  <li>A;15 and B;15 are combined under 30 {{8R8}}.</li>
  <li>30 and 20 are combined under 50 {{8R9}}.</li>
  <li>D;50 and 50 are combined under the [[root]], 100 {{8R10}}.</li>
</ol>
<p>Reading the 0/1 [[label|labels]] of {{8R10}}: D = 0, A = 100, B = 101, C = 110, E = 111.</p>
<div class="tv-mount" data-tv="huffman"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Ties</span>
  <p>In the last step D;50 and the new 50 are tied; there are only two trees left, so both are taken. The slide draws D on the left (0). In step 3, 15, 15 and 20 are the three smallest values after step 2 (A, B and 20): 15 and 15 are the minimal pair. The animation follows the slides' choices. {{added}}</p>
</aside>
<p>$B(T) = 50 \cdot 1 + (15 + 15 + 10 + 10) \cdot 3 = 200$, the [[tree-cost|cost of the tree]]. {{added}}</p>`,
    init(root) { TreeView.mount(root.querySelector('[data-tv]'), Algorithms.huffman, { presets: '8R6' }); },
  };

  E.w8REx1Build = {
    id: 'w8-r-ex1-build', title: 'Build the tree of Exercise 1 yourself', exercise: true, slides: ['8R5'],
    html: String.raw`
<p>Merge the [[root|roots]] of {{8R5}} yourself, as [[huffman-algorithm|Huffman's algorithm]] does, and compare your code words with {{8R10}}. With ties, any of the tied pairs is right. {{added}}</p>
<div class="ex-mount" data-ex="huffmanBuildR"></div>`,
  };

  E.w8REx1Walk = {
    id: 'w8-r-ex1-walk', title: 'Exercise 1: encoding dba and decoding 1010110100', algo: true, slides: range('8R', 11, 19),
    html: String.raw`
<p>With the [[tree|tree]] of {{8R10}} (D = 0, A = 100, B = 101, C = 110, E = 111):</p>
<ol>
  <li><strong>What is the encoding of dba in the tree?</strong> {{8R11}} d → 0, b → 101, a → 100 {{8R12}}, so the encoding is ==0101100== {{8R13}}.</li>
  <li><strong>What is the decoding of the string 1010110100?</strong> {{8R13}} The slides walk down the tree one bit at a time {{8R14}}–{{8R18}}: 101 is b, 0 is d, 110 is c, 100 is a. The decoding is ==bdca== {{8R19}}.</li>
</ol>
<p>The animation runs the lecture's decoding loop ({{8L22}}) on 1010110100.</p>
<div class="tv-mount" data-tv="decode"></div>
<p>The slides write the letters in lowercase here; the tree's letters are capitals. {{added}}</p>
<h3>Try it</h3>
<p>Walk the tree yourself: to encode, click your way down to each letter; to decode, follow each bit. The lecture's example ({{8L22}}) is a task too.</p>
<div class="ex-mount" data-ex="treeWalk"></div>`,
    init(root) { TreeView.mount(root.querySelector('[data-tv]'), Algorithms.decode, { presets: '8R14' }); },
  };

  E.w8REx2 = {
    id: 'w8-r-ex2', title: 'Exercise 2: complete the table (Fin22B)', algo: true, slides: range('8R', 20, 35),
    html: String.raw`
<p><strong>The question</strong> {{8R20}}: [[huffman-algorithm|Huffman algorithm]] is performed on a text over an alphabet $\{a, b, c, d, e, f\}$. It is known that ==!!$p(a) \ge p(b) \ge p(c) \ge p(d) \ge p(e)$!!==. The table presents partial information regarding the input and the output of the algorithm. Complete the missing entries in the table. Specifically, you should determine frequencies of b, d, e and f, and optimal code-words for a, c and e, such that the table presents a valid input and output of the algorithm.</p>
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col">Letter</th><th scope="col">a</th><th scope="col">b</th><th scope="col">c</th><th scope="col">d</th><th scope="col">e</th><th scope="col">f</th></tr></thead>
<tbody><tr><th scope="row">Frequency</th><td>0.6</td><td></td><td>0.1</td><td></td><td></td><td></td></tr>
<tr><th scope="row">code</th><td></td><td>100</td><td></td><td>110</td><td></td><td>1111</td></tr></tbody></table></div>
<p><strong>The solution:</strong></p>
<ol>
  <li>==a appears in the majority of the time==, so it must have a 1-letter code. b starts with 1, therefore ==a must be 0== {{8R21}} {{8R22}}.</li>
  <li>We have no potential remaining 2-letter codes. We only have one remaining 3-letter code. Since it has frequency 0.1, we know c has more appearances than at least one of b, d, e {{8R23}}.</li>
  <li>We also need at least one 4-letter code in addition to f. Therefore ==e must have a 4-letter code, which must be 1110== {{8R23}} {{8R24}}, and therefore c has a 3-letter code, which needs to be ==101== so we remain prefix free {{8R25}} {{8R26}}.</li>
  <li>Lastly, we just need to choose frequencies that match the constraint $p(a) \ge p(b) \ge p(c) \ge p(d) \ge p(e)$ and the chosen codes {{8R27}}: b = 0.15, d = 0.1, e = 0.03, f = 0.02 {{8R28}}. VERIFY! {{8R29}}</li>
</ol>
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col">Letter</th><th scope="col">a</th><th scope="col">b</th><th scope="col">c</th><th scope="col">d</th><th scope="col">e</th><th scope="col">f</th></tr></thead>
<tbody><tr><th scope="row">Frequency</th><td>0.6</td><td>0.15</td><td>0.1</td><td>0.1</td><td>0.03</td><td>0.02</td></tr>
<tr><th scope="row">code</th><td>0</td><td>100</td><td>101</td><td>110</td><td>1110</td><td>1111</td></tr></tbody></table></div>
<p><strong>Let's verify</strong> {{8R30}}–{{8R35}}: Huffman merges e;0.03 and f;0.02 into 0.05, then d;0.1 and 0.05 into 0.15, b;0.15 and c;0.1 into 0.25, 0.25 and 0.15 into 0.4, and a;0.6 and 0.4 into 1.0. The [[tree|tree]] of {{8R35}} gives exactly the table's codes.</p>
<div class="tv-mount" data-tv="huffman"></div>
<aside class="callout intuition">
  <span class="callout-title">Why the reasoning works</span>
  <p>"Must have a 1-letter code": the step is the slide's; the reason is not given. If a, with 0.6, were deeper than depth 1, swapping it with the subtree on the other side of the [[root]] would make the tree cheaper. "No 2-letter codes remain": 0 is taken by a, and 10 and 11 are prefixes of b = 100 and d = 110, so a 2-letter code would break [[prefix-free-code|prefix-freeness]]. "At least one 4-letter code in addition to f": the tree is [[full-binary-tree|full]] ({{8L31}}), so f = 1111 has a sibling, 1110. {{added}}</p>
</aside>
<aside class="callout caution">
  <span class="callout-title">⚠️ Ties in the verification</span>
  <p>After the second merge, three trees have value 0.1 or 0.15: b;0.15, c;0.1 and the new 0.15. Huffman takes c;0.1 and one of the two 0.15s. The slides take b, which produces the table's codes. The animation follows them. The table's answer is one of many valid ones; the exercise below accepts any table that Huffman can produce. {{added}}</p>
</aside>
<h3>Try it</h3>
<div class="ex-mount" data-ex="fin22Table"></div>`,
    init(root) { TreeView.mount(root.querySelector('[data-tv]'), Algorithms.huffman, { presets: '8R30' }); },
  };

  E.w8REx3 = {
    id: 'w8-r-ex3', title: 'Exercise 3: which codes can Huffman produce?', exercise: true, slides: range('8R', 36, 40),
    html: String.raw`
<p>For each of the four candidate codes over the alphabet $\{A, B, C, D, E\}$, decide whether it can be produced by [[huffman-algorithm|Huffman's algorithm]] for ==some set of positive frequencies== {{8R36}}. If YES, give one valid frequency vector. If NO, give a short, precise explanation why not.</p>
<ul>
  <li>(i) A=0, B=100, C=101, D=110, E=111. ==Yes==: $p(A) = 60$, $p(B) = p(C) = p(D) = p(E) = 10$ {{8R37}}.</li>
  <li>(ii) A=00, B=01, C=10, D=110, E=111. ==Yes==: $p(A) = p(B) = p(C) = 25$, $p(D) = 12$, $p(E) = 13$ {{8R38}}.</li>
  <li>(iii) A=0, B=01, C=10, D=110, E=111. ==No==: because A=0 is a prefix of B=01. A [[huffman-coding|Huffman code]] must be [[prefix-free-code|prefix-free]] {{8R39}}.</li>
  <li>(iv) A=0, B=100, C=110, D=1110, E=1111. ==No==: this code is prefix free, but ==the codeword for B can be shortened to B=10== {{8R40}}.</li>
</ul>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{8R38}} labels a vertex 40</span>
  <p>The [[vertex|vertex]] over C;25 and the 25 of (D, E) is drawn as 40. It is $25 + 25 = 50$; the [[root|root]] is $50 + 50 = 100$ as drawn. {{added}}</p>
</aside>
<p>For (iv), in the language of the lecture: the vertex 10 has a single child, 100 (no code word starts with 101), so the [[code-tree|tree]] is not [[full-binary-tree|full]], and an optimal code is always full ({{8L31}}). Huffman produces optimal codes. {{added}}</p>
<p>Pick a code and give your verdict. The code's [[tree|tree]] is drawn, with the vertex that breaks it in red; for a Yes, Huffman runs on the slide's frequencies.</p>
<div class="ex-mount" data-ex="huffmanVerdict"></div>`,
  };

  E.w8RMst = {
    id: 'w8-r-mst', title: 'The minimum spanning tree problem', recap: true, slides: ['8R41'],
    html: String.raw`
<p>Recap of <a href="#e-w8-mst">the MST problem</a> {{8R41}}: <strong>input</strong>, an [[undirected-graph|undirected]] [[connected|connected graph]] $G = (V, E)$ and a cost function $c$; $c(e)$ is the cost of [[edge|edge]] $e$. <strong>Output</strong>, a [[spanning-tree|spanning tree]] $T$ with minimum total cost, that is, $T$ that minimizes $c(T) = \sum_{e \in T} c(e)$: an [[mst|MST]].</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{8R41}} writes $c: E \to E_{\ge 0}$</span>
  <p>The cost function goes to the non-negative reals, $c: E \to R_{\ge 0}$ (the lecture writes $c: E \to R$, {{8L40}}, and "non-negative cost", {{8L38}}). {{added}}</p>
</aside>`,
  };

  E.w8RGeneric = {
    id: 'w8-r-generic', title: 'Generic MST algorithm: cuts and the blue and red rules', recap: true, slides: ['8R42', '8R43'],
    html: String.raw`
<p>Recap of <a href="#e-w8-cut">cuts</a> and <a href="#e-w8-rules">the blue and red rules</a>.</p>
<ul>
  <li>A [[cut]] in a [[graph|graph]] is a partition of the [[vertex|vertices]] into two disjoint subsets $U$ and $V \setminus U$ {{8R42}}.</li>
  <li>For a given cut, the [[cut-edges]] are the [[edge|edges]] that have ==one endpoint in each subset== of the cut {{8R42}}.</li>
</ul>
<ol>
  <li><strong>[[blue-rule|Blue Rule]]:</strong> let $U$ be a cut with ==no blue edges==. Select an ==uncolored== edge in $U$ of ==minimum weight== and color it blue {{8R43}}.</li>
  <li><strong>[[red-rule|Red Rule]]:</strong> let $C$ be a [[cycle]] with ==no red edges==. Select an ==uncolored== edge of $C$ of ==maximum weight== and color it red {{8R43}}.</li>
</ol>
<p>"Uncolored" is the lecture's "black"; "an edge in $U$" means one of the cut-edges of $U$. {{added}}</p>`,
  };

  E.w8RKruskal = {
    id: 'w8-r-kruskal', title: 'Kruskal on the recitation graph', algo: true, slides: range('8R', 44, 53),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Algorithm 1 Kruskal(G, w) {{8R44}}</span>
<pre class="code-block">1: A ← E sorted by w(e) in non-decreasing order
2: T ← {}
3: for each edge e ∈ A in increasing order do
4:    if adding e does not form a cycle in T then
5:       T = T ∪ {e}</pre>
</div>
<p>This is the lecture's [[kruskal|Kruskal]] ({{8L72}}), now saying ==!!a cycle in $T$!!== and "non-decreasing" (equal weights are allowed).</p>
<p><strong>The run</strong> {{8R45}}–{{8R53}}, on the [[graph|graph]] of {{8R44}} with weights 11, 12, 3, 7, 5, 1, 9, 15, 4. The [[edge|edges]] in order of weight: 1, 3, 4, 5, 7 and 9 are added; 11 and 12 are rejected, each closing a [[cycle]]; 15 is added. The slides' [[vertex|vertices]] have no names; the letters A–H are added. {{added}}</p>
<div class="algo-mount" data-algo="kruskal" data-presets="8R44" data-modes="recitation"></div>
<p>The [[tree|tree]] has $8 - 1 = 7$ edges and costs $1 + 3 + 4 + 5 + 7 + 9 + 15 = 44$, the cheapest of all [[spanning-tree|spanning trees]] of this graph (computed). 15 is added last although it is the most expensive edge: it is the only edge that reaches G and H from the rest, a bridge, so it is in every spanning tree. {{added}}</p>
<h3>Try it</h3>
<div class="ex-mount" data-ex="kruskalPickR"></div>`,
  };
})();
