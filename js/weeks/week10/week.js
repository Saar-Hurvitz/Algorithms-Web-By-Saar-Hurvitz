/* Week 10: this file sets the order of the week. The entries live in part-a.js
   and part-b.js. The writing syntax is documented at the top of js/course.js. */

addWeek({
  n: 10,
  title: 'Maximum Flow (Part 1): Ford-Fulkerson',
  checklistNote: 'No checklist yet; connect it with /connect-checklist 10. Slides 10L1, 10L11 and 10R1 (titles), 10R2 and 10R3 (last week, this week) have no content. 10L2–10L5 review Lecture 9, and 10L7–10L10 repeat 9L53–9L56.',

  decks: {
    '10L': { name: 'Lecture 10', kind: 'Lecture', count: 48, path: 'assets/slides/week10/lecture/L-', wide: false },
    '10R': { name: 'Recitation 10', kind: 'Recitation', count: 52, path: 'assets/slides/week10/recitation/R-', wide: true },
  },

  checklist: {},

  terms: window.TERMS_W10,

  parts: [
    {
      id: 'A', title: 'Part A: Lecture 10', sub: 'In the order of the lecture slides',
      entries: [
        E.w10Review, E.w10Property, E.w10Sample2, E.w10Problem, E.w10Legal, E.w10Cut, E.w10Value, E.w10ValueProof, E.w10CutCap, E.w10Mfmc,
        E.w10Discussion, E.w10Augment, E.w10Greedy, E.w10Residual, E.w10FF, E.w10FFTry, E.w10ProofLegal, E.w10ProofMax, E.w10Time, E.w10EK, E.w10Widest,
      ],
    },
    {
      id: 'B', title: 'Part B: Recitation 10', sub: 'In the order of the recitation slides',
      entries: [
        E.w10RMst, E.w10REx1a, E.w10REx1b, E.w10REx2, E.w10RFlow, E.w10RCut, E.w10RMinCut, E.w10RResidual, E.w10RFF, E.w10REx3,
      ],
    },
  ],
});
