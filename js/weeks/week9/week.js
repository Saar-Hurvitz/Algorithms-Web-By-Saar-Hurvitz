/* Week 9: this file sets the order of the week. The entries live in part-a.js
   and part-b.js. The writing syntax is documented at the top of js/course.js. */

addWeek({
  n: 9,
  title: 'Minimum Spanning Trees (Part 2): Union/Find, Prim',
  checklistNote: 'No checklist yet; connect it with /connect-checklist 9. Slides 9L1 and 9R1 (titles), 9L9 and 9L49 ("Quiz Time"), 9L45 (a cartoon titled "Evaluation of Prim"), 9R2 and 9R3 (last week, this week) have no content. 9L2–9L8 review Lecture 8.',

  decks: {
    '9L': { name: 'Lecture 9', kind: 'Lecture', count: 56, path: 'assets/slides/week9/lecture/L-', wide: false },
    '9R': { name: 'Recitation 9', kind: 'Recitation', count: 58, path: 'assets/slides/week9/recitation/R-', wide: true },
  },

  checklist: {},

  terms: window.TERMS_W9,

  parts: [
    {
      id: 'A', title: 'Part A: Lecture 9', sub: 'In the order of the lecture slides',
      entries: [
        E.w9Review, E.w9Duf, E.w9Maze, E.w9MazeAlg, E.w9KruskalDuf, E.w9KruskalTime,
        E.w9Prim, E.w9PrimData, E.w9PrimTime, E.w9PrimCode, E.w9Compare, E.w9Sample1, E.w9Sample2,
      ],
    },
    {
      id: 'B', title: 'Part B: Recitation 9', sub: 'In the order of the recitation slides',
      entries: [
        E.w9RMst, E.w9RKruskal, E.w9RKruskalTime, E.w9REx1, E.w9REx1Proof, E.w9REx2, E.w9REx3, E.w9REx4,
        E.w9RPrim, E.w9RPrimTime, E.w9REx5, E.w9REx6,
      ],
    },
  ],
});
