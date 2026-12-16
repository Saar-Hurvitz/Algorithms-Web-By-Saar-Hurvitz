/* Part A: Lecture 8 entries (order is set in week.js). Writing syntax: top of js/course.js. */
window.E = window.E || {};

(function () {
  const range = (deck, from, to) => Array.from({ length: to - from + 1 }, (_, i) => `${deck}${from + i}`);

  E.w8Review = {
    id: 'w8-review', title: 'Review of lecture 7: the greedy idea and the proof structure', recap: true, slides: range('8L', 2, 4),
    html: String.raw`
<p>The lecture opens with a review of <a href="#e-w7-structure">lecture 7</a>.</p>
<p><strong>[[greedy-algorithm|Greedy algorithms]]</strong> {{8L2}}. The greedy idea: perform an operation that has a ==local justification== (short-range view). General structure:</p>
<ol>
  <li>[[preprocessing|Preprocessing]] (usually sorting).</li>
  <li>Build the solution gradually, step after step.</li>
</ol>
<p><strong>General proof structure</strong> {{8L3}}. 1. Prove the [[greedy-choice-property|greedy choice property]]: if the algorithm does X, then ==there exists an optimal solution that does X==. Proof of GCP: given a solution that does not do X, show it can be modified to do X without hurting its performance, or show it cannot be optimal.</p>
<p>2. Use induction to extend the greedy choice property to any prefix of the solution {{8L4}}.</p>
<div class="box theorem">
  <span class="box-label">Claim {{8L4}}</span>
  <p>For any $k \ge 0$, after $k$ steps, there exists an optimal solution that ==agrees with the first $k$ steps of Greedy==.</p>
</div>
<p><strong>Base case:</strong> $k = 0$, the empty solution. <strong>Step:</strong> consider the situation after $k - 1$ steps. There exists an optimal solution that agrees with the partial solution of Greedy at this stage (the induction hypothesis). Now ==argue something about the remaining problem and how it is connected to the prefix== that was already processed (this part depends on the problem). Use the GCP for the induction step: the $k$-th step is the first step in the suffix.</p>`,
  };

  E.w8Doughnut = {
    id: 'w8-doughnut', title: 'The doughnut-distribution problem', slides: ['8L5'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Sample problem: the doughnut-distribution problem {{8L5}}</span>
  <ul>
    <li>$n$ kids arrive at your Hanukkah party. You have $m$ doughnuts. The $j$-th doughnut weighs $w_j$.</li>
    <li>Every kid $1 \le i \le n$ is associated with a greediness parameter $g_i$, denoting ==the minimum weight of a doughnut that makes him/her happy==.</li>
    <li>Suggest an algorithm for distribution of doughnuts to kids in a way that every kid receives ==!!at most one!! doughnut== and the ==number of happy kids is maximized==.</li>
  </ul>
</div>
<p>This is the <dfn data-term="doughnut-problem">doughnut-distribution problem</dfn>, a new sample problem for the [[greedy-algorithm|greedy]] proof structure of the review.</p>
<p>A kid $i$ given doughnut $j$ is happy exactly when $w_j \ge g_i$; a kid with no doughnut is not happy. {{added}}</p>`,
  };

  E.w8DoughnutAlg = {
    id: 'w8-doughnut-alg', title: 'Doughnut distribution: the greedy algorithm', algo: true, slides: ['8L6'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Algorithm {{8L6}}</span>
  <ul>
    <li>Sort the doughnuts: $w_1 \ge w_2 \ge \dots \ge w_m$.</li>
    <li>Sort the kids: $g_1 \ge g_2 \ge \dots \ge g_n$.</li>
    <li>Index the kids and the doughnuts according to the sorted order. A solution is given by a set of pairs $(B_i, D_j)$: the $i$-th kid gets the $j$-th.</li>
    <li>While there is at least one kid and one doughnut:
      <ul>
        <li>If ==$w_1 \ge g_1$== then pair $(B_1, D_1)$, and continue with $w_2, \dots, w_m$, $g_2, \dots, g_n$.</li>
        <li>If ==$w_1 < g_1$== then don't give kid 1 any doughnut and continue with $w_1, \dots, w_m$, $g_2, \dots, g_n$.</li>
      </ul>
    </li>
  </ul>
</div>
<p>Both lists are sorted ==!!from the largest down!!==: kid 1 is the greediest, doughnut 1 the largest. In each round, "kid 1" and "doughnut 1" are the first ones left. If even the largest doughnut is too small for the greediest kid, no doughnut can make that kid happy {{8L9}}, so the kid is skipped and the doughnut stays.</p>
<p>The slides give no example. The animation runs the [[doughnut-problem|doughnut distribution]] on an added one, with 5 kids and 4 doughnuts {{added}}. It ends by checking the result against every possible assignment.</p>
<div class="gv-mount" data-gv="doughnut"></div>`,
    init(root) { GreedyView.mount(root.querySelector('[data-gv]'), Algorithms.doughnut); },
  };

  E.w8DoughnutGcp = {
    id: 'w8-doughnut-gcp', title: 'Doughnuts: the greedy-choice property (claims 1 and 2)', slides: ['8L7', '8L8', '8L9'],
    html: String.raw`
<p>The [[greedy-choice-property|greedy choice property]] of the [[doughnut-problem|doughnut distribution]] has two claims, one for each branch of the algorithm.</p>
<div class="box theorem">
  <span class="box-label">Claim 1 {{8L7}}</span>
  <p>If $w_1 \ge g_1$ then there exists an optimal solution that includes the pair $(B_1, D_1)$. In words: ==the greediest kid gets the largest doughnut==.</p>
</div>
<details class="proof" open><summary>Proof of Claim 1 {{8L8}}</summary>
<p>Let $A$ be any solution. Assume that $(B_1, D_1) \notin A$. We show that it is possible to modify $A$ to include $(B_1, D_1)$ without hurting the number of happy kids.</p>
<ol>
  <li>If $B_1$ is ==not happy== in $A$, then by giving her $D_1$ we make her happy (since $w_1 \ge g_1$). Maybe we hurt someone else, but we did not hurt the total number of satisfied kids.</li>
  <li>If $B_1$ is ==happy== in $A$, assume $(B_1, D_i) \in A$. If $D_1$ is not given to any kid, then give it to $B_1$, who clearly remains happy. If $(B_j, D_1) \in A$, change $A$ by switching to the pairs $(B_1, D_1), (B_j, D_i)$. Since $w_1 \ge w_i \ge g_1 \ge g_j$, both kids remain happy after the switch.</li>
</ol>
</details>
<aside class="callout intuition">
  <span class="callout-title">Reading the chain $w_1 \ge w_i \ge g_1 \ge g_j$</span>
  <p>$w_1 \ge w_i$ because $D_1$ is the largest doughnut; $w_i \ge g_1$ because $B_1$ was happy with $D_i$; $g_1 \ge g_j$ because $B_1$ is the greediest kid. So $B_1$ is happy with $D_1$, and $B_j$ is happy with $D_i$ ($w_i \ge g_1 \ge g_j$). This is an [[exchange-argument|exchange argument]]. {{added}}</p>
</aside>
<div class="box theorem">
  <span class="box-label">Claim 2 {{8L9}}</span>
  <p>If $w_1 < g_1$ then there is an optimal solution in which ==kid 1 is not getting a doughnut==.</p>
</div>
<details class="proof" open><summary>Proof {{8L9}}</summary>
<p>There is no solution in which $B_1$ is happy. A pair $(B_1, D_j)$ can be removed from a solution without hurting the number of satisfied kids.</p>
</details>
<p>Why no solution makes $B_1$ happy: every doughnut weighs at most $w_1 < g_1$. {{added}}</p>
<p>Using the two claims we will show, by induction on $k$, that there exists an optimal solution in which ==the first $k$ kids are given (or not given) doughnuts as in the greedy assignment== {{8L9}}.</p>`,
  };

  E.w8DoughnutInduction = {
    id: 'w8-doughnut-induction', title: 'Doughnuts: the induction on k', slides: ['8L9', '8L10', '8L11'],
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Claim {{8L9}}</span>
  <p>For every $k$, there exists an optimal solution in which the first $k$ kids are given (or not given) doughnuts ==!!as in the greedy assignment!!==.</p>
</div>
<details class="proof" open><summary>Proof {{8L10}}</summary>
<p><strong>Base:</strong> $k = 0$. Vacuous truth.</p>
<p><strong>Step:</strong> assume there is an optimal solution that agrees with greedy on the first $k - 1$ kids. After the distribution of doughnuts to the first $k - 1$ kids, the optimal solution is left with ==the same set of doughnuts that remain available to the algorithm==, say $D_q, \dots, D_m$.</p>
<p>An optimal solution consists of the optimal prefix assigned so far + an optimal solution to the remaining kids with the remaining doughnuts.</p>
<p>The [[greedy-choice-property|greedy choice property]] (claims 1 and 2) refers to $B_k$ and $D_q$, as required in the induction step.</p>
</details>
<p>In particular {{8L11}}: after $n$ children, ==there is an optimal solution where all the kids were given doughnuts as in the [[greedy-algorithm|greedy algorithm]]==. So greedy is optimal. {{added}}</p>
<aside class="callout intuition">
  <span class="callout-title">Why the claims apply to $B_k$ and $D_q$</span>
  <p>The remaining kids and doughnuts form a smaller instance of the same problem, still sorted. In it, $B_k$ is the greediest kid and $D_q$ the largest doughnut, so they are "kid 1" and "doughnut 1" of claims 1 and 2. This is step 2 of the review's structure ({{8L4}}): the $k$-th step is the first step of the suffix. {{added}}</p>
</aside>`,
  };

  E.w8Compression = {
    id: 'w8-compression', title: 'Data compression: lossless and lossy', slides: range('8L', 12, 15),
    html: String.raw`
<p><strong>Data compression, basic concepts</strong> {{8L12}}: the original $x$ goes through an encoder to the compressed $y$, and $y$ goes through a decoder to the decompressed $x'$.</p>
<div class="box definition">
  <span class="box-label">Definitions {{8L12}}</span>
  <ul>
    <li><dfn data-term="lossless-compression">Lossless compression</dfn>: ==$x = x'$==. Also called entropy coding, reversible coding.</li>
    <li><dfn data-term="lossy-compression">Lossy compression</dfn>: ==$x \ne x'$==. Also called irreversible coding.</li>
    <li><dfn data-term="compression-ratio">Compression ratio</dfn> $= |x| / |y|$, where $|x|$ is the number of bits in $x$.</li>
  </ul>
</div>
<p><strong>Why compress?</strong> {{8L13}}</p>
<ul>
  <li>Save storage space.</li>
  <li>Reduce time for transmission: faster to encode, send, then decode than to send the original.</li>
  <li>Progressive transmission: some compression techniques allow us to send the most important bits first, so we can get a low resolution version of some data before getting the high fidelity version.</li>
  <li>Reduce computation: use less data to achieve an approximate answer.</li>
</ul>
<p><strong>Lossless compression</strong> {{8L14}}: data is not lost, the original is really needed (text compression; compression of computer binaries to fit on a CD/DoK). The compression ratio is typically ==no better than 4:1== for lossless compression. Major techniques include Huffman coding, arithmetic coding, dictionary techniques (Lempel-Ziv 1977), Sequitur (Nevill-Manning, Witten 1996), and standards: Morse code, Braille, Unix compress, gzip, zip, GIF, JBIG.</p>
<p><strong>Lossy compression</strong> {{8L15}}: data is lost, but not too much (audio, video, still images, medical images, photographs). Compression ratios of ==10:1 often yield quite high fidelity results==. Major techniques include vector quantization, wavelets, transforms, and standards: JPEG, MPEG.</p>
<p>The rest of the lecture's compression part is about one lossless technique: Huffman coding. {{added}}</p>`,
  };

  E.w8Fixed = {
    id: 'w8-fixed', title: 'Fixed-length code', slides: ['8L16', '8L17'],
    html: String.raw`
<p>Suppose we have a data file with ==100000 characters== that we wish to store compactly {{8L16}}. The file contains only the characters a–f, with the following frequencies (in thousands):</p>
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col"></th><th scope="col">a</th><th scope="col">b</th><th scope="col">c</th><th scope="col">d</th><th scope="col">e</th><th scope="col">f</th></tr></thead>
<tbody><tr><th scope="row">Frequency</th><td>45</td><td>13</td><td>12</td><td>16</td><td>9</td><td>5</td></tr>
<tr><th scope="row">Fixed-len {{8L17}}</th><td>000</td><td>001</td><td>010</td><td>011</td><td>100</td><td>101</td></tr></tbody></table></div>
<p>We are looking for a binary code (the slide asks: why?).</p>
<div class="box definition">
  <span class="box-label">Fixed-length code {{8L16}}</span>
  <p>In a <dfn data-term="fixed-length-code">fixed-length code</dfn>, we need ==3 bits per character==. The total length of the code is $3 \cdot 100000 = 300000$ bits.</p>
</div>
<p><strong>Encoding</strong> {{8L17}}: send the code, then the encoded data. For $x$ = aabddcaa: $c(x)$ = a000, b001, …, f101, 000000001011011010000000.</p>
<p><strong>Decoding</strong>: partition the encoding into triplets and replace each triplet by the corresponding character: 000|000|001|011|011|010|000|000 = a a b d d c a a.</p>
<p>Why 3 bits: 2 bits give only $2^2 = 4$ different code words, fewer than the 6 characters; 3 bits give 8. {{added}}</p>`,
  };

  E.w8PrefixFree = {
    id: 'w8-prefix-free', title: 'Variable-length codes must be prefix-free', slides: ['8L18'],
    html: String.raw`
<p>Can we reduce the total encoding size by using a ==variable-length code==? {{8L18}}</p>
<div class="box definition">
  <span class="box-label">Prefix-free codes {{8L18}}</span>
  <p>We limit ourselves to <dfn data-term="prefix-free-code">prefix-free codes</dfn>: ==no codeword is a prefix of another codeword==.</p>
  <p>This guarantees a simple one-pass decoding. Each code string has a unique parse: no need of an "end of character" sign.</p>
</div>
<aside class="callout example">
  <span class="callout-title">A code that is not prefix-free {{8L18}}</span>
  <p>$C(a) = 0$, $C(b) = 01$, $C(c) = 10$. Here 0 is a prefix of 01. The string 010 is the encoding of both "ac" ($0|10$) and "ba" ($01|0$): it cannot be decoded.</p>
</aside>
<p>The slide says "a decoding of both 'ac' and 'ba'": 010 is what both words encode to. {{added}}</p>`,
  };

  E.w8HuffmanIntro = {
    id: 'w8-huffman-intro', title: 'Huffman coding, and what a variable-length code saves', slides: ['8L19', '8L20'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Huffman Coding (1951) {{8L19}}</span>
  <p><dfn data-term="huffman-coding">Huffman coding</dfn> uses the ==frequencies of symbols== in a string to build a variable-length [[prefix-free-code|prefix-free code]].</p>
  <ul>
    <li>Each symbol is mapped to a binary string.</li>
    <li>No code is a prefix of another.</li>
    <li>==More frequent symbols have shorter codes.==</li>
  </ul>
</div>
<p>Can we reduce the total size by using a variable-length code? Yes! {{8L20}} In our example:</p>
<div class="tv-table-wrap"><table class="tv-codes"><thead><tr><th scope="col"></th><th scope="col">a</th><th scope="col">b</th><th scope="col">c</th><th scope="col">d</th><th scope="col">e</th><th scope="col">f</th></tr></thead>
<tbody><tr><th scope="row">Frequency</th><td>45</td><td>13</td><td>12</td><td>16</td><td>9</td><td>5</td></tr>
<tr><th scope="row">variable-length</th><td>0</td><td>100</td><td>101</td><td>111</td><td>1101</td><td>1100</td></tr></tbody></table></div>
<p>The total code length is $45000 \cdot 1 + 13000 \cdot 3 + 12000 \cdot 3 + 16000 \cdot 3 + 9000 \cdot 4 + 5000 \cdot 4 = 224000$, ==improving by ~25%== the 300000 of the [[fixed-length-code|fixed-length code]].</p>
<p>The frequent a gets 1 bit; the rare e and f get 4. The code is prefix-free: no code word starts with another (checked). {{added}}</p>`,
  };

  E.w8CodeTree = {
    id: 'w8-code-tree', title: 'Tree representation of a binary code', slides: ['8L21'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Tree representation of a binary code {{8L21}}</span>
  <p>Every binary [[prefix-free-code|prefix-free code]] can be represented by a <dfn data-term="code-tree">binary tree</dfn>.</p>
  <ul>
    <li>Each ==left [[edge|edge]] is marked 0==, each ==right edge is marked 1==.</li>
    <li>Each [[leaf]] represents a character. ==The path to the leaf determines the code word== of the character.</li>
    <li>Each internal [[vertex|node]] is marked with the sum of weights of the leaves in its subtree.</li>
  </ul>
</div>
<p><strong>Example 1</strong> {{8L21}}: the [[tree]] representing the [[fixed-length-code|fixed-length code]]. All six leaves are at depth 3: a:45, b:13 under 58; c:12, d:16 under 28; e:9, f:5 under 14; 58 and 28 under 86; and the right child of the [[root]], 14, has a single child, also 14. The root is 100.</p>
<p>The slide says "determines the decoding of the character". The [[path]] from the root spells the character's code word: the left, left, right path to b spells 001. {{added}}</p>
<p>Prefix-free is what makes the characters sit at leaves. If one code word were a prefix of another, the shorter one would end at an inner vertex on the way to the longer one. {{added}}</p>`,
  };

  E.w8Decode = {
    id: 'w8-decode', title: 'Encoding and decoding with the tree', algo: true, slides: ['8L22'],
    html: String.raw`
<p><strong>Encoding</strong> {{8L22}}: send the code, then the encoded data. For $x$ = aabddcaa with the code of the slide's [[code-tree|tree]] (a 0, b 100, c 101, d 11): $c(x)$ = a0, b100, c101, d11, 00100111110100.</p>
<div class="box definition">
  <span class="box-label">Decoding: build the tree, then use it to decode {{8L22}}</span>
<pre class="code-block">repeat
   start at root of tree
   while current node is not a leaf
      if read bit = 1 then: go right
      else: go left
   report leaf</pre>
</div>
<p>Each round starts at the [[root]] and moves one [[vertex]] down per bit. The animation runs this code on the slide's encoding. A second input decodes the [[fixed-length-code|fixed-length]] encoding of {{8L17}} with the [[tree|tree]] of {{8L21}}. The slide's <code>repeat</code> has no stop condition: the run stops when no bit is left {{added}}. Because the code is [[prefix-free-code|prefix-free]], reaching a [[leaf]] always ends a character, and no separator is needed {{8L18}}.</p>
<div class="tv-mount" data-tv="decode"></div>`,
    init(root) { TreeView.mount(root.querySelector('[data-tv]'), Algorithms.decode, { presets: '8L22,8L17' }); },
  };

  E.w8Cost = {
    id: 'w8-cost', title: 'The cost of a coding tree, B(T)', slides: ['8L23'],
    html: String.raw`
<p><strong>Example 2</strong> {{8L23}}: the [[code-tree|tree]] representing the optimal variable-length code of {{8L20}}. a:45 is the left child of the [[root]] 100. Its right child 55 has the children 25 (b:13, c:12) and 30. Under 30 are 14 (f:5, e:9) and d:16.</p>
<div class="box definition">
  <span class="box-label">Definitions {{8L23}}</span>
  <p>Given a [[tree|tree]] $T$, for each character $a \in C$:</p>
  <ul>
    <li>$p(a)$: the frequency of $a$ in the file.</li>
    <li>$d_T(a)$: the depth of $a$ in the tree (= ==the length of the codeword for $a$==).</li>
  </ul>
  <p>The <dfn data-term="tree-cost">cost of the tree</dfn>: ==$B(T) = \sum_a p(a)\, d_T(a)$==.</p>
</div>
<p>$B(T)$ is the total length of the encoded file: each of the $p(a)$ occurrences of $a$ costs $d_T(a)$ bits. For Example 2, $45 \cdot 1 + 13 \cdot 3 + 12 \cdot 3 + 16 \cdot 3 + 5 \cdot 4 + 9 \cdot 4 = 224$ (thousand bits), the 224000 of {{8L20}}. For Example 1, every depth is 3: $B(T) = 300$. {{added}}</p>`,
  };

  E.w8HuffmanAlg = {
    id: 'w8-huffman-alg', title: "Constructing a Huffman code: Huffman's algorithm", algo: true, slides: range('8L', 24, 30),
    html: String.raw`
<p><strong>[[huffman-coding|Huffman code]]</strong> {{8L24}}: an ==optimal [[prefix-free-code|prefix-free code]] constructed by a [[greedy-algorithm|greedy algorithm]]==.</p>
<ul>
  <li>We build the [[tree]] in a ==bottom-up== manner: starting with $|C|$ isolated trees, we perform a sequence of ==$|C| - 1$ merging operations== to create the final tree.</li>
  <li>Data structure: a [[priority-queue|priority queue]] $Q$, keyed on $f$ (the frequencies). The objects in the queue are the trees. Whenever we merge two trees, the frequency of the merged tree is the sum of the frequencies of the merged trees.</li>
</ul>
<div class="box definition">
  <span class="box-label">Huffman(C) {{8L25}}</span>
  <ul>
    <li><strong>Init:</strong> $|C|$ isolated [[vertex|vertices]]. Each vertex is a [[root]] of a tree of size 1. Each vertex gets a value $p(v_i)$ = the frequency of the $i$-th character.</li>
    <li><strong>Repeat $|C| - 1$ times:</strong>
      <ul>
        <li>Add a new vertex $v$, whose children are ==the two tree-roots $u_1, u_2$ with minimal $p$ value==.</li>
        <li>Determine $p(v) = p(u_1) + p(u_2)$.</li>
      </ul>
    </li>
  </ul>
</div>
<p>This is <dfn data-term="huffman-algorithm">Huffman's algorithm</dfn> {{8L25}}. When all the characters are connected, ==[[label|label]] [[edge|edges]] with 0 and 1 to create the code words== {{8L30}}.</p>
<p><strong>The example</strong> {{8L26}}–{{8L30}}, on the frequencies of {{8L16}}:</p>
<ol>
  <li>e(9) and f(5) have minimal value: a new vertex with value $9 + 5 = 14$ {{8L26}}.</li>
  <li>b(13) and c(12) have minimal value: a new vertex with value $12 + 13 = 25$ {{8L27}}.</li>
  <li>d(16) and "14" have minimal value: a new vertex with value $14 + 16 = 30$ {{8L27}}.</li>
  <li>"25" and "30" have minimal value: a new vertex with value $25 + 30 = 55$ {{8L28}}.</li>
  <li>a(45) and "55" have minimal value: a new vertex with value $45 + 55 = 100$ {{8L29}}.</li>
</ol>
<p>The code words {{8L30}}: a → 0, b → 100, c → 101, d → 110, e → 1110, f → 1111.</p>
<div class="tv-mount" data-tv="huffman"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ Two optimal codes for the same file</span>
  <p>Huffman's code words (d 110, e 1110, f 1111) are not those of {{8L20}} and {{8L23}} (d 111, e 1101, f 1100). The code word lengths are the same, so both cost $B(T) = 224$. Which child is left (0) and which is right (1) is a free choice. {{added}}</p>
</aside>
<p>The animation keeps the trees in the slide's order. The merged tree takes the place of the earlier of the two, and the earlier one becomes the left child (0). This reproduces the slides' drawings. It also shows $Q$ (smallest $p$ first) and, at the end, $B(T)$. {{added}}</p>`,
    init(root) { TreeView.mount(root.querySelector('[data-tv]'), Algorithms.huffman, { presets: '8L26' }); },
  };

  E.w8HuffmanEx = {
    id: 'w8-huffman-ex', title: 'Build the Huffman tree yourself', exercise: true, slides: range('8L', 26, 30),
    html: String.raw`
<p>Be [[huffman-algorithm|Huffman's algorithm]]: on the frequencies of {{8L26}}, click the two [[root|roots]] to merge, again and again, until one [[tree]] is left. A wrong pair says which roots are smaller. At the end, your code words are compared with {{8L30}}.</p>
<div class="ex-mount" data-ex="huffmanBuild"></div>`,
  };

  E.w8Full = {
    id: 'w8-full', title: 'Optimality principle: an optimal tree is full', slides: ['8L31'],
    html: String.raw`
<div class="box theorem">
  <span class="box-label">A simple observation {{8L31}}</span>
  <p>An optimal code is always represented by a <dfn data-term="full-binary-tree">full binary tree</dfn>: ==each internal [[vertex|node]] has two children==.</p>
</div>
<details class="proof" open><summary>Proof {{8L31}}</summary>
<p>If we have a node with a single child, we can improve the coding. The drawing: $u$ has a child $v$, and $v$ has a single child, the subtree $T$. Remove $v$ and hang $T$ from $u$ directly.</p>
</details>
<p>So we know the ==optimal [[tree|tree]] has two children at maximal depth== {{8L31}}.</p>
<aside class="callout intuition">
  <span class="callout-title">Why it improves</span>
  <p>Every [[leaf|leaf]] of $T$ moves up by one, so its code word loses one bit, and $B(T)$ goes down by the total frequency of those leaves. The code stays [[prefix-free-code|prefix-free]]. A deepest leaf of a full tree has a sibling, and that sibling is a leaf too (it is also at maximal depth). Example 1 ({{8L21}}) is not full, so the [[fixed-length-code|fixed-length code]] is not optimal there. {{added}}</p>
</aside>`,
  };

  E.w8HuffmanGcp = {
    id: 'w8-huffman-gcp', title: "Huffman's greedy-choice property: x, y are siblings at maximal depth", slides: ['8L32', '8L33'],
    html: String.raw`
<ul>
  <li>Let $x, y$ be ==the two characters with minimal frequency== in the text {{8L32}}.</li>
</ul>
<div class="box theorem">
  <span class="box-label">GCP {{8L32}}</span>
  <p>There exists an optimal [[tree]] for $C$ in which ==$x, y$ are siblings at maximal depth==.</p>
</div>
<p>This is the [[greedy-choice-property|greedy choice property]] of [[huffman-algorithm|Huffman's algorithm]], whose first merge takes $x$ and $y$. {{added}}</p>
<p><strong>Proof idea</strong> {{8L32}}: if not, we can move them to be siblings at maximal depth without hurting the cost. The drawing: in $T$, $u$ and $v$ are siblings at maximal depth, $x$ and $y$ elsewhere; $x$ is the smallest, $y$ the 2nd smallest, $p(x) \le p(u)$ and $p(y) \le p(v)$; in $T^*$, $x$ and $y$ have swapped places with $u$ and $v$.</p>
<details class="proof" open><summary>Proof {{8L33}}</summary>
<p>Let $T$ be any [[code-tree|coding tree]], let $u, v$ be siblings at maximal depth and assume w.l.o.g. that $p(u) \le p(v)$ and $p(x) \le p(y)$. Therefore, $p(x) \le p(y) \le p(u) \le p(v)$. ==Replace the codings of $u$ and $x$, and the codings of $v$ and $y$.== Let $T^*$ be the resulting tree.</p>
$$\begin{aligned}
B(T) - B(T^*) &= \textstyle\sum_{c \in C} p(c)\, d_T(c) - \sum_{c \in C} p(c)\, d_{T^*}(c) \\
&= p(x) d_T(x) + p(u) d_T(u) - p(x) d_{T^*}(x) - p(u) d_{T^*}(u) \\
&\quad + p(y) d_T(y) + p(v) d_T(v) - p(y) d_{T^*}(y) - p(v) d_{T^*}(v) \\
&= p(x) d_T(x) + p(u) d_T(u) - p(x) d_T(u) - p(u) d_T(x) \\
&\quad + p(y) d_T(y) + p(v) d_T(v) - p(y) d_T(v) - p(v) d_T(y) \\
&= (p(u) - p(x))\cdot(d_T(u) - d_T(x)) + (p(v) - p(y))\cdot(d_T(v) - d_T(y)) \ge 0
\end{aligned}$$
</details>
<aside class="callout intuition">
  <span class="callout-title">Why each product is ≥ 0</span>
  <p>Only $x, y, u, v$ change depth, so every other term of the [[tree-cost|cost]] cancels. In $T^*$, $x$ sits where $u$ was ($d_{T^*}(x) = d_T(u)$) and $u$ where $x$ was; the same for $y$ and $v$. Both factors are $\ge 0$: $p(u) \ge p(x)$ since $x$ is the rarest, and $d_T(u) \ge d_T(x)$ since $u$ is at maximal depth. So $B(T^*) \le B(T)$. If $T$ is optimal, $T^*$ is optimal too, and in it $x, y$ are siblings at maximal depth. Such $u, v$ exist because an optimal tree is [[full-binary-tree|full]] ({{8L31}}). {{added}}</p>
</aside>`,
  };

  E.w8HuffmanOpt = {
    id: 'w8-huffman-opt', title: 'Optimality of Huffman: induction on |C|', slides: ['8L34', '8L35', '8L36'],
    html: String.raw`
<p>We show that the [[huffman-coding|Huffman code]] is optimal by an induction, based on the above [[greedy-choice-property|greedy choice property]] {{8L34}}. The proof is by ==induction on $|C|$==.</p>
<div class="box theorem">
  <span class="box-label">Theorem {{8L34}}–{{8L36}}</span>
  <p>[[huffman-algorithm|Huffman's algorithm]] builds an optimal coding tree.</p>
</div>
<details class="proof" open><summary>Proof {{8L34}} {{8L35}}</summary>
<p><strong>Base case:</strong> $|C| = 2$. Each character gets a single-bit code, which is clearly optimal.</p>
<p><strong>Step:</strong> assume the algorithm is optimal for an alphabet of $|C| - 1$ characters. Given an instance with $|C|$ characters, after one iteration we are left with the alphabet ==$H = C \setminus \{x, y\} \cup \{z\}$==, where $x, y$ are the characters with minimal frequency in the text and $z$ is a new character with $p(z) = p(x) + p(y)$.</p>
<p>By the induction hypothesis, the algorithm builds an optimal [[code-tree|coding tree]] $T'$ for $H$. The output of the algorithm for $C$ is a [[tree]] $T$ produced from $T'$ by ==adding $x, y$ as children of $z$==.</p>
</details>
<p>By the optimality principles {{8L36}}, Huffman's algorithm is an optimal [[greedy-algorithm|greedy algorithm]]: ==in each stage, the tree that is built by Huffman is a subtree of some optimal tree==. In particular, the final tree is optimal.</p>
<aside class="callout intuition">
  <span class="callout-title">The step the slides leave out</span>
  <p>Adding $x, y$ under $z$ costs exactly $p(x) + p(y)$ more: $B(T) = B(T') + p(x) + p(y)$. By the GCP of {{8L32}}, some optimal tree for $C$ has $x, y$ as siblings. Replacing them and their parent by a [[leaf|leaf]] $z$ gives a tree for $H$ that is cheaper by the same $p(x) + p(y)$. Since $T'$ is optimal for $H$, $T$ is optimal for $C$. The site checks the result on every 4-letter input with frequencies 1–6: Huffman's cost always equals the best [[prefix-free-code|prefix-free code]]. {{added}}</p>
</aside>`,
  };

  E.w8Mst = {
    id: 'w8-mst', title: 'The minimum spanning tree problem', slides: range('8L', 37, 40),
    html: String.raw`
<p><strong>Minimum spanning tree</strong> {{8L37}}: an optimization problem on [[graph|graphs]] that can be solved optimally by a [[greedy-algorithm|greedy algorithm]].</p>
<p>{{8L38}} Input: an [[undirected-graph|undirected]] [[connected|connected graph]]; each [[edge|edge]] has a ==non-negative cost==. Output: a minimal-cost subset of edges that will keep the graph connected (it ==must be a ST==, a [[spanning-tree|spanning tree]]).</p>
<div class="box definition">
  <span class="box-label">Minimum Spanning Tree Problem {{8L40}}</span>
  <p><strong>Input:</strong> an undirected connected graph $G = (V, E)$ and a cost function $c: E \to R$; $c(e)$ is the cost of edge $e$.</p>
  <p><strong>Output:</strong> a spanning tree $T$ with ==minimum total cost==, that is, $T$ that minimizes $c(T) = \sum_{e \in T} c(e)$. This is a <dfn data-term="mst">minimum spanning tree</dfn> (MST).</p>
  <p><strong>Another formulation:</strong> remove from $G$ edges with ==maximal total cost==, such that we are left with a [[tree]].</p>
</div>
<p><strong>Example</strong> {{8L39}}: on the graph of {{8L38}}, the thick edges (6,5), (1,5), (7,5), (7,4), (2,7), (3,4) form a tree. The price of this tree is $18 + 19 + 4 + 10 + 17 + 64$. It is the cheapest among all spanning trees of this graph.</p>
<p>The sum is $132$. The site tries every spanning tree of the graph: 132 is the minimum, and this tree is the only one that reaches it. {{added}}</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ The two formulations agree</span>
  <p>Every spanning tree has $|V| - 1$ edges, and the removed edges cost $c(E) - c(T)$. So removing a set of maximal cost [[leaf|leaves]] a tree of minimal cost. The output must be a tree: a cheapest connected subset never keeps a [[cycle|cycle]], unless a cycle edge costs 0 (then a tree of the same cost exists). {{added}}</p>
</aside>`,
  };

  E.w8MstHistory = {
    id: 'w8-mst-history', title: 'MST algorithms through history', slides: ['8L41'],
    html: String.raw`
<p>Algorithms for the [[mst|MST]] problem on a [[graph]] {{8L41}}:</p>
<ul>
  <li>Boruvka 1926</li>
  <li>Kruskal 1956</li>
  <li>Prim 1957, also by Jarnik 1930</li>
  <li>Karger, Klein, Tarjan 1995: a randomized expected linear time algorithm</li>
  <li>Linear-time algorithms in special cases ([[dense-graph|dense graphs]], integer weights)</li>
  <li>Chazelle (soft heap), 2000</li>
  <li>A parallel algorithm in $O(\log n)$</li>
</ul>
<p>This lecture teaches the general technique and the second algorithm on the list. The lecture's title calls this part 1 of the topic. {{added}}</p>`,
  };

  E.w8Cut = {
    id: 'w8-cut', title: 'Cuts and cut-edges', slides: ['8L42', '8L43'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">Definitions {{8L42}} {{8L43}}</span>
  <p>A <dfn data-term="cut">cut</dfn> is a ==partition of the [[vertex|vertices]] into two disjoint subsets $U$ and $V \setminus U$==. We say that the cut is ==induced by $U$==.</p>
  <p>For a given cut $U$, the <dfn data-term="cut-edges">cut-edges</dfn> are the [[edge|edges]] that have ==one endpoint in $U$ and one endpoint in $V \setminus U$==.</p>
</div>
<p>The drawings: $U$ and $V \setminus U$ as two regions separated by a dashed line {{8L42}}, and the cut-edges as the edges crossing it {{8L43}}.</p>
<p>A cut is named by one side: the cut induced by $U$ and the one induced by $V \setminus U$ are the same cut, with the same cut-edges. {{added}}</p>`,
  };

  E.w8Rules = {
    id: 'w8-rules', title: 'A general technique: the blue and red rules', slides: ['8L44', '8L45'],
    html: String.raw`
<div class="box definition">
  <span class="box-label">A General Technique for MST {{8L44}}</span>
  <ul>
    <li>The algorithm colors the [[edge|edges]] of the [[graph|graph]]. ==Initially, all edges are black.==</li>
    <li>A ==blue edge belongs to $T$==. A ==red edge does not belong to $T$==.</li>
    <li>We continue to color edges until we have ==$n - 1$ blue edges==.</li>
  </ul>
  <p>How do we select which edge to color next? How do we select its color?</p>
</div>
<div class="box definition">
  <span class="box-label">The Blue/Red Edge-coloring Rules {{8L45}}</span>
  <ul>
    <li><dfn data-term="blue-rule">The blue rule</dfn>: find a [[cut]] with ==!!no crossing blue edge!!==. Color blue ==the cheapest black edge in the cut==.</li>
    <li><dfn data-term="red-rule">The red rule</dfn>: find a [[cycle]] with ==!!no red edge!!==. Color red ==the most expensive black edge in the cycle==.</li>
  </ul>
  <p>These rules can be ==applied in any order==. We will see two specific algorithms.</p>
</div>
<p>Here $n = |V|$ and $T$ is the [[mst|MST]] being built: a [[spanning-tree|spanning tree]] has $n - 1$ edges. "Crossing" the cut means being one of its [[cut-edges]]. {{added}}</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ Easy to miss</span>
  <p>Both rules look only at ==black== edges: "cheapest" and "most expensive" are among the black edges. The condition on the cut (no blue edge) or cycle (no red edge) is about the edges already colored. With ties, any one of the cheapest or most expensive black edges may be picked ({{8L50}} picks one of two). {{added}}</p>
</aside>`,
  };

  E.w8RulesEx = {
    id: 'w8-rules-ex', title: 'The blue and red rules: the example', algo: true, slides: range('8L', 46, 55),
    html: String.raw`
<p>The example {{8L46}}–{{8L55}} colors 9 of the 10 [[edge|edges]] of a [[graph|graph]] on 7 [[vertex|vertices]], step by step:</p>
<ol>
  <li>Consider the [[cut]] defined by $\{2,3\}$: color (1,2) blue {{8L46}}.</li>
  <li>Consider the [[cycle]] (7-5-4): color (4,5) red {{8L47}}.</li>
  <li>Consider the cut defined by $\{3,5,6\}$: color (5,7) blue {{8L48}}.</li>
  <li>Consider the cycle (1-2-7-5): color (1,5) red {{8L49}}.</li>
  <li>Consider the cycle (1-2-7-5-6): color (2,7) red {{8L50}}.</li>
  <li>Consider the cut defined by $\{4\}$: color (4,7) blue {{8L51}}.</li>
  <li>Consider the cut defined by $\{6\}$: color (5,6) blue {{8L52}}.</li>
  <li>Consider the cut defined by $\{3\}$: color (2,3) blue {{8L53}}.</li>
  <li>Consider the cut defined by $\{1,2,3\}$: color (1,6) blue {{8L54}}.</li>
</ol>
<p>Final [[mst|MST]] {{8L55}}: the six blue edges. The edge (3,4) is never colored.</p>
<p>The animation runs the [[blue-rule|blue]] and [[red-rule|red rule]] as the slides apply them: it shades $U$ and marks the black [[cut-edges]], or marks the cycle, then colors the edge. Each step is checked to obey its rule. The blue edges cost $1 + 1 + 0 + 2 + 3 + 3 = 10$, the cheapest of all [[spanning-tree|spanning trees]] (computed). {{added}}</p>
<div class="algo-mount" data-algo="blueRed"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{8L50}}: a tie</span>
  <p>On the cycle (1-2-7-5-6) the black edges cost 3 (2,7), 2 (5,6) and 3 (1,6). Two are the most expensive: the slide colors (2,7) red, but (1,6) would obey the red rule too. {{added}}</p>
</aside>
<p>The process stops once $n - 1 = 6$ edges are blue. (3,4) stays black: the blue edges already form a [[tree]], so it is not needed. {{added}}</p>`,
  };

  E.w8RulesTry = {
    id: 'w8-rules-try', title: 'Apply the blue and red rules yourself', exercise: true, slides: ['8L45', '8L46'],
    html: String.raw`
<p>Color the [[graph|graph]] of {{8L46}} with the rules of {{8L45}}, in any order you like: click an [[edge|edge]], then color it blue or red. The site accepts a color when some [[cut]] (for the [[blue-rule|blue rule]]) or [[cycle]] (for the [[red-rule|red rule]]) justifies it, and shows that cut or cycle. If none does, it shows the [[path]] that blocks every one. The graphs of {{8L38}} and of the recitation ({{8R44}}) are offered too.</p>
<div class="ex-mount" data-ex="blueRedPick"></div>`,
  };

  E.w8RulesProof = {
    id: 'w8-rules-proof', title: 'Proof of the blue and red rules', slides: range('8L', 56, 63),
    html: String.raw`
<div class="box theorem">
  <span class="box-label">Claim {{8L56}}</span>
  <p>For any $k \ge 0$, after coloring $k$ [[edge|edges]], ==there exists an [[mst|MST]] that includes all the blue edges and none of the red edges==.</p>
</div>
<p><strong>Proof:</strong> by induction on $k$ {{8L56}}.</p>
<ul>
  <li><strong>Base:</strong> $k = 0$ trivially holds.</li>
  <li><strong>Step:</strong> assume the claim is true after coloring $k - 1$ edges $e_1, e_2, \dots, e_{k-1}$. Consider the coloring of $e_k$. Let $e_k = (u, v)$.</li>
</ul>
<p>Note: the induction is based on a [[greedy-choice-property|greedy choice property]], but we do not prove it separately for the first step of the algorithm {{8L56}}.</p>
<details class="proof" open><summary>Case 1: applying the [[blue-rule|blue rule]] {{8L57}}–{{8L60}}</summary>
<p>$e_k = (u, v)$ is colored blue. Let $T$ be an MST that includes the blue edges in $e_1, \dots, e_{k-1}$ (such an MST exists by the induction hypothesis). Assume that $e_k$ is not in $T$.</p>
<p>Since $T$ is a ST, it includes a [[path]] connecting $u$ and $v$. $e_k$ was colored blue since it is ==the cheapest in some [[cut]]==. The path connecting $u$ and $v$ crosses this cut in some edge $(x, y)$. It holds that $w(e_k) \le w(x, y)$.</p>
<p>Consider ==$T' = T - \{(x, y)\} \cup \{e_k\}$==. $T'$ is a ST whose cost is not larger than the cost of $T$: $c(T') = c(T) + c(u, v) - c(x, y) \le c(T)$ {{8L60}}. Thus, there exists an MST that includes $e_k$.</p>
<p>The drawings {{8L58}}–{{8L60}}: $T$ in blue, with $u$ in $U$ and $v$ in $V \setminus U$; its path from $u$ to $v$ crosses the cut at $(x, y)$, with $c(u, v) \le c(x, y)$; and $T'$, where $(u, v)$ replaces $(x, y)$.</p>
</details>
<details class="proof" open><summary>Case 2: applying the [[red-rule|red rule]] {{8L61}}–{{8L63}}</summary>
<p>$e_k$ is colored red. Let $T$ be an MST that includes the blue edges in $e_1, \dots, e_{k-1}$ (such an MST exists by the induction hypothesis). Assume it includes also $e_k$. Remove $e_k$ from $T$. The result is two [[tree|trees]] $T_1, T_2$.</p>
<p>The [[cycle]] on which the red rule was applied includes ==another edge $e'$ that connects $T_1$ and $T_2$==. This edge is not blue, as otherwise, together with $e_k$, $T$ includes a cycle. $e_k$ was colored red, therefore $w(e') \le w(e_k)$.</p>
<p>Consider ==$T' = T - \{e_k\} \cup \{e'\}$==. $T'$ is a ST whose cost is not larger than the cost of $T$: $c(T') \le c(T)$ {{8L63}}. Thus, there exists an MST that does not include $e_k$.</p>
<p>The drawings {{8L62}} {{8L63}}: removing $(u, v)$ from $T$ [[leaf|leaves]] two components; the cycle that causes us to color $(u, v)$ red includes an edge $e'$ connecting them, whose cost is at most $c(u, v)$.</p>
</details>
<aside class="callout intuition">
  <span class="callout-title">What the proofs use without saying {{added}}</span>
  <p><strong>Case 1:</strong> $(x, y)$ is not blue, because the cut has no crossing blue edge. So $T'$ keeps every blue edge, and it adds no red one. If $(x, y)$ were red it could not be in $T$, so it is black and $w(e_k) \le w(x, y)$ holds. <strong>Case 2:</strong> the cycle has no red edge, so $e'$ is black and $w(e') \le w(e_k)$ by the rule. $T'$ keeps every blue edge, and loses the red $e_k$. In both cases $T'$ is again a [[spanning-tree|spanning tree]], so it is an MST that agrees with all $k$ colors.</p>
</aside>
<p>So when $n - 1$ edges are blue, an MST contains all of them. Since an MST has exactly $n - 1$ edges, the blue edges are an MST. {{added}}</p>`,
  };

  E.w8Kruskal = {
    id: 'w8-kruskal', title: "Kruskal's greedy algorithm", algo: true, slides: range('8L', 72, 82),
    html: String.raw`
<div class="box definition">
  <span class="box-label">Kruskal's Greedy Algorithm {{8L72}}</span>
<pre class="code-block">Sort the edges by increasing cost;
Initialize T to be empty;
For each edge e chosen in increasing order do
   if adding e does not form a cycle then
      add e to T</pre>
</div>
<p>This is <dfn data-term="kruskal">Kruskal's algorithm</dfn>, a [[greedy-algorithm|greedy algorithm]].</p>
<div class="box theorem">
  <span class="box-label">It finds an MST {{8L72}}</span>
  <p><strong>Proof:</strong> the algorithm follows the [[blue-rule|blue]]/[[red-rule|red rules]]:</p>
  <ul>
    <li>If $e$ ==closes a [[cycle]]==: apply the red rule. By the sorting, $e$ is the most expensive [[edge|edge]] in this cycle.</li>
    <li>Otherwise: apply the blue rule. $e$ connects two components; consider the [[cut]] defined by any of them. $e$ is the cheapest edge in this cut.</li>
  </ul>
</div>
<p><strong>The example</strong> {{8L73}}–{{8L82}}, on the [[graph|graph]] of {{8L46}}. The sorted list: {7,4} 0, {2,1} 1, {7,5} 1, {5,6} 2, {5,4} 2, {1,6} 3, {2,7} 3, {2,3} 3, {3,4} 4, {1,5} 4. Step by step {{8L74}}–{{8L82}}, the edges {7,4}, {2,1}, {7,5}, {5,6} are added, {5,4} is rejected (dashed), {1,6} is added, {2,7} is rejected, {2,3} is added, and {3,4}, {1,5} are rejected.</p>
<div class="algo-mount" data-algo="kruskal" data-presets="8L73,8L38" data-modes="lecture"></div>
<aside class="callout caution">
  <span class="callout-title">⚠️ {{8L74}} and {{8L75}} are both titled "Example of Kruskal 2"</span>
  <p>{{8L74}} shows the first step ({7,4} added), and {{8L75}} the second ({2,1} added). The numbering then runs 3, 4, …, 8 and ends with "9,10" on {{8L82}}. {{added}}</p>
</aside>
<p>Kruskal ends with the [[mst|MST]] of the blue/red example ({{8L55}}), cost 10. On the graph of {{8L38}} it finds the [[tree|tree]] of {{8L39}}, cost 132 (both computed). Each [[vertex|vertex]] in the animation is tinted by its component of $T$. As the proof says, a rejected edge would close a cycle of $T$ on which it is the most expensive edge. Equal costs keep the slide's order. {{added}}</p>
<aside class="callout caution">
  <span class="callout-title">⚠️ Easy to miss</span>
  <p>"Does not form a cycle" means a cycle ==!!in T!!==, the edges chosen so far, not in $G$. The loop goes over every edge; the slides reject {3,4} and {1,5} after $T$ already has $n - 1$ edges ({{8L82}}). {{added}}</p>
</aside>`,
  };

  E.w8KruskalEx = {
    id: 'w8-kruskal-ex', title: 'Run Kruskal yourself', exercise: true, slides: ['8L73'],
    html: String.raw`
<p>Be [[kruskal|Kruskal]] on the sorted list of {{8L73}}: for each [[edge|edge]] in turn, add it to $T$ or skip it because it closes a [[cycle]] in $T$. A wrong answer shows the cycle, or the two components the edge joins. The recitation's [[graph|graph]] ({{8R44}}) and the graph of {{8L38}} are offered too.</p>
<div class="ex-mount" data-ex="kruskalPick"></div>`,
  };
})();
