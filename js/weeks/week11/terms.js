/* Week 11 terms: [[id]] / [[id|text]] in an entry body.
   aliases = words the page's checker looks for in later entries. */
window.TERMS_W11 = {
  matching: { name: 'Matching', short: 'A subset M of the edges such that every vertex has degree 0 or 1 in (V,M): no two edges of M share a vertex.', slide: '11L31', aliases: ['matching', 'matchings'] },
  'maximal-matching': { name: 'Maximal matching', short: 'A matching that cannot be extended: no edge can be added to it.', slide: '11L34', aliases: ['maximal matching'] },
  'maximum-matching': { name: 'Maximum matching', short: 'A matching of the largest size in the graph.', slide: '11L34', aliases: ['maximum matching'] },
  'perfect-matching': { name: 'Perfect matching', short: 'In a bipartite graph: |M| = |V₁| = |V₂|, so every vertex is matched.', slide: '11L35', aliases: ['perfect matching'] },
  'full-matching': { name: 'Full matching for V₁', short: '|M| = |V₁| ≤ |V₂|: every vertex of V₁ is matched.', slide: '11L35', aliases: ['full matching'] },
  'min-cost-flow': { name: 'Min-cost max-flow', short: 'Each edge has a capacity and a cost. Goal: among all the maximum flows, one with minimum total cost(e)·f(e).', slide: '11L43', aliases: ['min-cost max-flow'] },
  'multi-commodity': { name: 'Multi-commodity flow', short: 'Several commodities (flow demands) between different source and sink nodes, sharing the capacities.', slide: '11L43', aliases: ['multi-commodity flow'] },
  'vertex-disjoint': { name: 'Vertex-disjoint paths', short: 'Two paths from s to t that do not share any internal vertex: they only share s and t.', slide: '11L52', aliases: ['vertex-disjoint'] },
  'upward-critical': { name: 'Upward critical edge', short: 'An edge such that increasing its capacity increases the maximum flow value.', slide: '11R14', aliases: ['upward critical', 'upward-critical'] },
};
