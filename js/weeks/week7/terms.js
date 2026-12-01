/* Week 7 terms: [[id]] / [[id|text]] in an entry body.
   aliases = words the page's checker looks for in later entries. */
window.TERMS_W7 = {
  'greedy-algorithm': { name: 'Greedy algorithm', short: 'An algorithm that always makes the choice that looks best at the moment, in the hope that a locally optimal choice leads to a globally optimal solution. For some problems, it works.', slide: '7L17', aliases: ['greedy algorithm', 'greedy algorithms'] },
  'activity-selection': { name: 'The activity-selection problem', short: 'Given n activities, activity i from its start time sᵢ to its finish time fᵢ, find a max-size subset of non-conflicting activities.', slide: '7L19', aliases: ['activity selection', 'activity-selection'] },
  'greedy-choice-property': { name: 'Greedy-choice property (GCP)', short: 'A locally optimal choice leads to a globally optimal solution: if the local optimum of an instance is step a, some optimal solution agrees with a.', slide: '7L20', aliases: ['greedy-choice property', 'greedy choice property', 'GCP'] },
  'exchange-argument': { name: 'Exchange argument', short: 'The usual proof of a greedy-choice property: modify a solution B that does not agree with the greedy step so that it does, and show the result is feasible and not worse.', slide: '7L24', aliases: ['exchange argument'] },
  'cashiers-algorithm': { name: "Cashier's algorithm", short: 'Coin changing: at each iteration, add a coin of the largest value that is not higher than the remaining amount to be paid. Optimal for US coins (1, 5, 10, 25, 100), not for every set of coins.', slide: '7L32', aliases: ["cashier's algorithm", 'cashier’s algorithm'] },
  'vertex-cover': { name: 'Vertex cover', short: 'A subset S ⊆ V of an undirected graph such that for every edge (u,v) ∈ E, u ∈ S or v ∈ S.', slide: '7R9', aliases: ['vertex cover', 'vertex covers'] },
};
