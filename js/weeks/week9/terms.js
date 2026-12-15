/* Week 9 terms: [[id]] / [[id|text]] in an entry body.
   aliases = words the page's checker looks for in later entries. */
window.TERMS_W9 = {
  duf: { name: 'Disjoint Union / Find (DU/F)', short: 'An ADT that maintains a set of disjoint sets. Each set has a unique name, one of its members. Operations: Union and Find. The recitation calls it a disjoint-set.', slide: '9L11', aliases: ['DU/F', 'disjoint-set', 'Union/Find', 'Disjoint Union'] },
  'duf-union': { name: 'Union(x,y)', short: 'Take the union of the two disjoint sets named x and y.', slide: '9L12', aliases: [] },
  'duf-find': { name: 'Find(x)', short: 'Return the name of the set containing x.', slide: '9L13', aliases: [] },
  amortized: { name: 'Amortized complexity', short: 'The average cost per operation over a long run of operations. An individual operation can be costly, but over time the average cost per operation is not.', slide: '9L32', aliases: ['amortized'] },
  'inverse-ackermann': { name: 'Inverse Ackermann function α(m,n)', short: 'The average time of a Union/Find operation is O(α(m,n)). Practically, this is a constant.', slide: '9L32', aliases: ['inverse Ackermann', 'Ackermann'] },
  prim: { name: "Prim's algorithm", short: 'The blue edges form a single tree T, which starts as one vertex. In every iteration add to T the cheapest edge in the cut induced by the vertices already in T.', slide: '9L34', aliases: ['Prim', "Prim's algorithm"] },
  'best-edge-array': { name: 'Best-edge array', short: 'An array of size |V| with two fields per vertex, to and cost: the cheapest edge from a vertex outside the tree to a vertex in the tree, or cost ∞ if there is none.', slide: '9L43', aliases: ['best-edge array', 'best-edge'] },
  'most-yellow-mst': { name: 'Most yellow MST', short: 'An MST with the maximal number of yellow edges among all MSTs.', slide: '9R20', aliases: ['most yellow MST'] },
  'max-spanning-tree': { name: 'Maximum spanning tree', short: 'A spanning tree of maximum total weight. Found as an MST with respect to w′(e) = C − w(e), where C > max w(e).', slide: '9R54', aliases: ['maximum spanning tree', 'maximum ST'] },
};
