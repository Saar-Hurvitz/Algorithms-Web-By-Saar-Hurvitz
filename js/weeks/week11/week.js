/* Week 11: this file sets the order of the week. The entries live in part-a.js
   and part-b.js. The writing syntax is documented at the top of js/course.js. */

addWeek({
  n: 11,
  title: 'Maximum Flow (Part 2): Applications',
  checklistNote: 'No checklist yet; connect it with /connect-checklist 11. Slides 11L1 and 11R1 (titles), 11R2 and 11R3 (last week, this week) have no content. 11L2–11L7 review Lecture 10, 11L21–11L28 repeat 10L41–10L48, and 11L51 is the Hebrew copy of 11L52.',

  decks: {
    '11L': { name: 'Lecture 11', kind: 'Lecture', count: 56, path: 'assets/slides/week11/lecture/L-', wide: false },
    '11R': { name: 'Recitation 11', kind: 'Recitation', count: 29, path: 'assets/slides/week11/recitation/R-', wide: true },
  },

  checklist: {},

  terms: window.TERMS_W11,

  parts: [
    {
      id: 'A', title: 'Part A: Lecture 11', sub: 'In the order of the lecture slides',
      entries: [
        E.w11Review, E.w11FF, E.w11Proof, E.w11Time, E.w11Summary, E.w11Applications, E.w11Matching, E.w11Bipartite, E.w11MatchingFlow, E.w11MatchingProof,
        E.w11Video, E.w11Others, E.w11Value, E.w11Connectivity, E.w11Disjoint, E.w11DisjointFlow, E.w11DisjointProof,
      ],
    },
    {
      id: 'B', title: 'Part B: Recitation 11', sub: 'In the order of the recitation slides',
      entries: [E.w11RFlow, E.w11REx1, E.w11REx2, E.w11REx3Naive, E.w11REx3, E.w11REx4a, E.w11REx4b],
    },
  ],
});
