/* Week 7: this file sets the order of the week. The entries live in part-a.js
   and part-b.js. The writing syntax is documented at the top of js/course.js. */

addWeek({
  n: 7,
  title: 'Every or Some Shortest Path, Greedy Algorithms',
  checklistNote: 'No checklist yet; connect it with /connect-checklist 7. Slide 7R1 (title) has no content; 7L1 is the title with the reading. 7L2–7L5 review Lecture 6. 7L6 repeats 7L7 in Hebrew; 7L7, 7L8 and 7L10 repeat 6L38, 6L44 and 6L47, and 7L9 is 6L45 without its example. The times of 7L19 are read off the drawing. The graph of 7L12 with w(u,v) = 9, the gas example of Exercise 3, the ant hill of Exercise 4 and the edge e of Exercise 5B are added.',

  decks: {
    '7L': { name: 'Lecture 7', kind: 'Lecture', count: 36, path: 'assets/slides/week7/lecture/L-', wide: false },
    '7R': { name: 'Recitation 7', kind: 'Recitation', count: 29, path: 'assets/slides/week7/recitation/R-', wide: true },
  },

  checklist: {},

  terms: window.TERMS_W7,

  parts: [
    {
      id: 'A', title: 'Part A: Lecture 7', sub: 'In the order of the lecture slides',
      entries: [
        E.w7Review, E.w7TechRecap, E.w7EverySome, E.w7Every, E.w7Some, E.w7EverySomeEx,
        E.w7Greedy, E.w7Activity, E.w7Gcp, E.w7ActivityAlg, E.w7ActivityEx, E.w7ActivityProof, E.w7Structure,
        E.w7Supermarket, E.w7SupermarketEx, E.w7Coins, E.w7CoinsFail, E.w7CoinsEx, E.w7CoinsProof,
      ],
    },
    {
      id: 'B', title: 'Part B: Recitation 7', sub: 'In the order of the recitation slides',
      entries: [E.w7RStructure, E.w7RJobs, E.w7RJobsEx, E.w7RCover, E.w7RCoverEx, E.w7RGas, E.w7RAnt, E.w7REx5A, E.w7REx5B, E.w7REx5C],
    },
  ],
});
