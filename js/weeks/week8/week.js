/* Week 8: this file sets the order of the week. The entries live in part-a.js
   and part-b.js. The writing syntax is documented at the top of js/course.js. */

addWeek({
  n: 8,
  title: 'Huffman Coding, Minimum Spanning Trees (Part 1)',
  checklistNote: 'No checklist yet; connect it with /connect-checklist 8. Slides 8L1 and 8R1 (titles) and 8R2 (agenda) have no content; 8L2–8L4 review Lecture 7. 8L64–8L71 repeat 8L56–8L63 in Hebrew. The doughnut example of the animation and the letters A–H on the graph of 8R44 are added.',

  decks: {
    '8L': { name: 'Lecture 8', kind: 'Lecture', count: 82, path: 'assets/slides/week8/lecture/L-', wide: false },
    '8R': { name: 'Recitation 8', kind: 'Recitation', count: 53, path: 'assets/slides/week8/recitation/R-', wide: true },
  },

  checklist: {},

  terms: window.TERMS_W8,

  parts: [
    {
      id: 'A', title: 'Part A: Lecture 8', sub: 'In the order of the lecture slides',
      entries: [
        E.w8Review, E.w8Doughnut, E.w8DoughnutAlg, E.w8DoughnutGcp, E.w8DoughnutInduction,
        E.w8Compression, E.w8Fixed, E.w8PrefixFree, E.w8HuffmanIntro, E.w8CodeTree, E.w8Decode, E.w8Cost,
        E.w8HuffmanAlg, E.w8HuffmanEx, E.w8Full, E.w8HuffmanGcp, E.w8HuffmanOpt,
        E.w8Mst, E.w8MstHistory, E.w8Cut, E.w8Rules, E.w8RulesEx, E.w8RulesTry, E.w8RulesProof, E.w8Kruskal, E.w8KruskalEx,
      ],
    },
    {
      id: 'B', title: 'Part B: Recitation 8', sub: 'In the order of the recitation slides',
      entries: [E.w8RHuffman, E.w8REx1, E.w8REx1Build, E.w8REx1Walk, E.w8REx2, E.w8REx3, E.w8RMst, E.w8RGeneric, E.w8RKruskal],
    },
  ],
});
