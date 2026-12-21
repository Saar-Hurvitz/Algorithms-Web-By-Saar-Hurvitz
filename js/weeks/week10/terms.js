/* Week 10 terms: [[id]] / [[id|text]] in an entry body.
   aliases = words the page's checker looks for in later entries. */
window.TERMS_W10 = {
  'flow-network': { name: 'Flow network', short: 'A directed graph G=(V,E) with a capacity c(e) ≥ 0 on every edge, a source node s and a target node t.', slide: '10L12', aliases: ['flow network', 'flow networks'] },
  capacity: { name: 'Capacity c(e)', short: 'A non-negative number on every edge: the flow through the edge cannot exceed it.', slide: '10L12', aliases: ['capacity', 'capacities'] },
  'in-out': { name: 'in(v) and out(v)', short: 'in(v) is the set of edges entering v, out(v) is the set of edges leaving v.', slide: '10L13', aliases: [] },
  flow: { name: 'Legal flow function f', short: 'A number f(e) for every edge such that 0 ≤ f(e) ≤ c(e) (edge condition), and for every vertex except s, t the flow entering equals the flow leaving (vertex condition).', slide: '10L14', aliases: ['flow function', 'legal flow'] },
  'st-cut': { name: 's-t cut (S, V∖S)', short: 'A partition of the vertices with the source s in S and the target t not in S.', slide: '10L15', aliases: ['s-t cut', 's-t cuts'] },
  'cut-out-in': { name: 'out(S) and in(S)', short: 'out(S): the edges crossing the cut from S to V∖S. in(S): the edges crossing the cut from V∖S to S.', slide: '10L15', aliases: [] },
  'flow-value': { name: 'Value of a flow, F', short: 'The flow on the edges leaving s, minus the flow on the edges entering s. The same difference at any s-t cut gives the same number.', slide: '10L17', aliases: ['value of the flow', 'flow value', 'value of a flow'] },
  'cut-capacity': { name: 'Capacity of an s-t cut, c(S)', short: 'The sum of c(e) over the edges of out(S). Edges of in(S) do not count.', slide: '10L22', aliases: ['capacity of the cut', 'capacity of a cut'] },
  'max-flow-min-cut': { name: 'Max-flow min-cut theorem', short: 'The value of a maximum flow in a network is equal to the minimum capacity of an s-t cut.', slide: '10L23', aliases: ['max-flow min-cut', 'min-cut theorem', 'MinCut theorem'] },
  'augmenting-path': { name: 'Augmenting path', short: 'A path from s to t made of forward edges with room for more flow and backward edges whose flow can be taken back. It is a directed s-t path in the residual graph.', slide: '10L28', aliases: ['augmenting path', 'augmenting paths'] },
  'forward-edge': { name: 'Forward edge', short: '(w,u) in the same direction as in G, with f(w,u) < c(w,u): it has room for more flow.', slide: '10L28', aliases: ['forward edge', 'forward edges'] },
  'backward-edge': { name: 'Backward edge', short: '(u,v) opposite to an edge (v,u) of G with f(v,u) > 0: flow can be taken back from it.', slide: '10L28', aliases: ['backward edge', 'backward edges'] },
  slack: { name: 'Slack', short: 'c(w,u) − f(w,u): the room left on an edge.', slide: '10L28', aliases: ['slack', 'slacks'] },
  'residual-graph': { name: 'Residual graph R_f', short: 'For a flow f: a forward edge (v,w) with capacity c(v,w) − f(v,w) where this is positive, and a backward edge (v,w) with capacity f(w,v) for every edge (w,v) with positive flow.', slide: '10L34', aliases: ['residual graph', 'residual network', 'residual graphs'] },
  'ford-fulkerson': { name: 'Ford-Fulkerson method', short: 'Start with zero flow. While the residual graph has a path from s to t, push the minimum capacity along the path.', slide: '10L33', aliases: ['Ford-Fulkerson', 'Ford Fulkerson'] },
  'edmonds-karp': { name: 'Edmonds-Karp algorithm', short: 'Ford-Fulkerson in which the augmenting path is found by BFS, so it is always a shortest path (fewest edges). Time O(|V||E|²).', slide: '10L47', aliases: ['Edmonds-Karp', 'Edmond-Karp'] },
};
