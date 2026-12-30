/* ==========================================================================
   Exercises: six hands-on practice tools. Every graph comes from the slides and
   every right/wrong answer is computed by GraphLogic from that graph's edges.
   Every action gets an animation and a sentence saying what just changed.
   ========================================================================== */
window.Exercises = (function () {
  const L = GraphLogic;
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anim = (node, frames, opts) => (reduced() || !node ? null : node.animate(frames, opts));
  const shake = n => anim(n, [0, -6, 6, -4, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 340 });
  const pop = n => anim(n, [{ transform: 'scale(1)' }, { transform: 'scale(1.28)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
  const say = (box, text, kind) => {
    box.textContent = text;
    box.classList.toggle('ok', kind === 'ok');
    box.classList.toggle('fail', kind === 'fail');
    anim(box, [{ opacity: .35 }, { opacity: 1 }], { duration: 220 });
  };
  const pairs = list => list.map(s => { const [a, b] = s.split(/[>-]/); return [a, b]; });
  const edgeObjs = (edges, sep) => GraphView.autoBend(edges.map(([from, to], i) => ({ id: `${from}${sep}${to}${from === to ? '' : ''}`, from, to })));

  /* Fly a small label from one screen position to an element */
  function flyFrom(target, rect) {
    if (reduced() || !rect) return;
    const d = target.getBoundingClientRect();
    anim(target, [{ transform: `translate(${rect.left - d.left}px,${rect.top - d.top}px)`, opacity: .7 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.2,1)' });
  }

  /* Graphs, copied edge by edge from the slides */
  const nodes = s => s.split(' ').map(t => { const [id, x, y] = t.split(','); return [id, +x, +y]; });
  const G = {
    L56: { title: 'Lecture graph (slide 56)', directed: true, nodes: nodes('A,70,130 B,190,45 C,340,85 D,200,240 E,350,250 F,450,160'), edges: pairs(['A>B', 'A>D', 'B>C', 'C>D', 'C>E', 'D>E']), start: ['A', 'B', 'F', 'C', 'E', 'D'] },
    R33: { title: 'Recitation graph (slide 33)', directed: true, nodes: nodes('S,45,145 A,165,65 C,300,65 E,450,65 B,165,225 D,300,225 F,450,225'), edges: pairs(['S>A', 'S>B', 'A>C', 'B>D', 'C>E', 'C>F']), start: ['F', 'E', 'D', 'C', 'B', 'A', 'S'] },
    L61: { title: 'Source + cycle (slide 61)', directed: true, nodes: nodes('A,90,130 B,195,40 C,340,75 D,200,240 E,350,245 F,450,140'), edges: pairs(['A>B', 'B>C', 'C>D', 'D>A', 'C>E', 'D>E']), start: ['A', 'B', 'C', 'D', 'E', 'F'] },
    L63: { title: 'No source (slide 63)', directed: true, nodes: nodes('A,170,120 B,265,40 C,400,85 D,275,235 E,85,235 F,430,235'), edges: pairs(['A>B', 'A>E', 'B>C', 'C>D', 'C>F', 'D>A', 'E>D']), start: ['A', 'B', 'C', 'D', 'E', 'F'] },
    L45: { title: 'Undirected graph (slide 45)', directed: false, nodes: nodes('A,70,130 B,190,45 C,340,85 D,180,235 E,330,250 F,450,190'), edges: pairs(['A>B', 'A>D', 'B>C', 'C>D', 'C>E', 'D>E', 'C>C']) },
    L47: { title: 'Directed graph (slide 47)', directed: true, nodes: nodes('A,70,130 B,190,45 C,340,85 D,180,235 E,330,250 F,450,190'), edges: pairs(['A>B', 'A>D', 'B>C', 'C>D', 'C>E', 'D>E', 'C>C']) },
    L51: { title: 'Undirected (slide 51)', directed: false, nodes: nodes('A,60,120 B,170,45 C,340,85 D,150,235 E,300,250 F,420,170'), edges: pairs(['A>B', 'A>D', 'B>C', 'C>D', 'C>E', 'D>E']) },
    L52: { title: 'Digraph (slide 52)', directed: true, nodes: nodes('A,60,120 B,170,45 C,340,85 D,150,235 E,300,250 F,420,170'), edges: pairs(['A>B', 'A>D', 'B>C', 'C>D', 'D>E', 'E>C']) },
    P5: { title: 'Path P₅ (slide 48)', directed: false, nodes: nodes('1,50,140 2,150,140 3,250,140 4,350,140 5,450,140'), edges: pairs(['1>2', '2>3', '3>4', '4>5']) },
    C4: { title: 'Cycle C₄', directed: false, nodes: nodes('1,160,50 2,340,50 3,340,230 4,160,230'), edges: pairs(['1>2', '2>3', '3>4', '4>1']) },
    C5: { title: 'Cycle C₅', directed: false, nodes: nodes('1,250,35 2,410,120 3,350,250 4,150,250 5,90,120'), edges: pairs(['1>2', '2>3', '3>4', '4>5', '5>1']) },
    S4: { title: 'Star S₄ = K₁,₄ (slide 48)', directed: false, nodes: nodes('c,250,140 1,110,50 2,390,50 3,390,235 4,110,235'), edges: pairs(['c>1', 'c>2', 'c>3', 'c>4']) },
    K23: { title: 'Complete bipartite K₂,₃', directed: false, nodes: nodes('a,130,90 b,130,200 1,370,45 2,370,145 3,370,245'), edges: pairs(['a>1', 'a>2', 'a>3', 'b>1', 'b>2', 'b>3']) },
    R20: { title: 'Square in a square (slide 20)', directed: false, nodes: nodes('1,90,30 2,410,30 3,410,260 4,90,260 5,190,105 6,310,105 7,310,185 8,190,185'), edges: pairs(['1>2', '2>3', '3>4', '4>1', '5>6', '6>7', '7>8', '8>5', '1>5', '2>6', '3>7', '4>8']) },
    R19: { title: 'Directed graph (slide 19)', directed: true, nodes: nodes('a,70,55 b,205,55 c,315,55 d,445,55 e,70,235 f,205,235 g,315,235 h,445,235'), edges: pairs(['a>b', 'b>c', 'b>e', 'b>f', 'e>a', 'e>f', 'c>d', 'd>c', 'c>g', 'd>h', 'h>d', 'h>g', 'f>g', 'g>f']) },
    R8: { title: 'Undirected graph (slide 8)', directed: false, nodes: nodes('A,110,70 C,235,120 B,135,235 D,300,185 E,405,60 F,345,235 G,465,235'), edges: pairs(['A>B', 'A>C', 'E>F', 'E>G', 'F>G']) },

    /* Week 2. An edge listed twice is a pair of parallel edges; A-A is a self-loop. */
    /* 2L17 names only a and b; t, l, r, m are added names (the page says so) */
    '2L17': { title: 'Only a and b are odd (slide 17)', directed: false, nodes: nodes('t,250,30 l,130,105 r,370,105 m,250,165 a,130,250 b,370,250'), edges: pairs(['t-l', 't-r', 'l-r', 'l-m', 'r-m', 'm-a', 'm-b', 'a-b', 'l-a', 'r-b']) },
    '2L17+': { title: 'After adding the edge (a,b) (slide 17)', directed: false, nodes: nodes('t,250,30 l,130,105 r,370,105 m,250,165 a,130,250 b,370,250'), edges: pairs(['t-l', 't-r', 'l-r', 'l-m', 'r-m', 'm-a', 'm-b', 'a-b', 'l-a', 'r-b', 'a-b']), added: [10] },
    '2L21': { title: 'Lecture example (slide 21)', directed: false, nodes: nodes('A,250,30 B,130,90 C,370,90 G,250,145 D,130,205 E,370,205 F,250,262'), edges: pairs(['A-B', 'A-C', 'B-C', 'B-D', 'B-G', 'C-E', 'C-G', 'D-E', 'D-F', 'D-G', 'E-F', 'E-G']) },
    '2L25': { title: 'Directed graph (slide 25)', directed: true, nodes: nodes('F,60,60 D,165,130 E,295,85 A,425,160 C,190,250 B,325,230'), edges: pairs(['F>D', 'D>E', 'D>C', 'C>B', 'B>E', 'A>E', 'A>B']) },
    '2L29': Object.assign({ title: 'G₂,₃ (slide 29)', directed: true, sigma: 2, n: 3, nodes: nodes('00,250,82 10,120,150 01,380,150 11,250,218'), loops: { '00': -Math.PI / 2, 11: Math.PI / 2 } }, deBruijnRecord(2, 3)),
    '2L30': Object.assign({ title: 'G₃,₂ (slide 30)', directed: true, sigma: 3, n: 2, nodes: nodes('0,250,86 2,120,212 1,380,212'), loops: { 0: -Math.PI / 2, 1: Math.PI / 4, 2: 3 * Math.PI / 4 } }, deBruijnRecord(3, 2)),
    '2L36I': { title: 'Graph I (slide 36)', directed: false, nodes: nodes('B,90,40 C,410,40 G,250,145 D,90,250 E,410,250'), edges: pairs(['B-C', 'D-E', 'B-G', 'C-G', 'D-G', 'E-G']) },
    '2L36II': { title: 'Graph II (slide 36)', directed: false, nodes: nodes('B,90,40 C,410,40 G,250,145 D,90,250 E,410,250'), edges: pairs(['B-C', 'D-E', 'B-D', 'C-E', 'B-G', 'C-G', 'D-G', 'E-G']) },
    '2L40': { title: 'Tournament (slide 40)', directed: true, nodes: nodes('1,110,55 2,390,55 3,110,235 4,390,235'), edges: pairs(['1>2', '1>3', '1>4', '2>4', '3>2', '3>4']) },
    '2R5': { title: 'Recitation graph (slide 5)', directed: false, nodes: nodes('A,65,115 B,210,92 C,400,135 D,320,258 E,125,258'), edges: pairs(['A-B', 'A-D', 'B-B', 'B-C', 'B-E', 'C-D', 'C-D', 'E-D']), loops: { B: -Math.PI / 2 } },
    '2R6': { title: 'With the extra edge B–C (slide 6)', directed: false, nodes: nodes('A,65,115 B,210,92 C,400,135 D,320,258 E,125,258'), edges: pairs(['A-B', 'A-D', 'B-B', 'B-C', 'B-E', 'C-D', 'C-D', 'E-D', 'B-C']), loops: { B: -Math.PI / 2 } },
    '2L18': { title: 'The Seven Bridges (slide 18)', directed: false, nodes: nodes('A,130,40 B,130,150 C,130,260 D,330,150'), edges: pairs(['A-B', 'A-B', 'B-C', 'B-C', 'A-D', 'B-D', 'C-D']) },
    '2R37': { title: 'Exercise 4.1 (slide 37)', directed: false, nodes: nodes('0,150,50 1,300,50 3,150,240 4,300,240 2,430,240'), edges: pairs(['0-1', '1-4', '4-3', '3-0', '4-2']) },
    '2R38': { title: 'Exercise 4.2 (slide 38)', directed: false, nodes: nodes('0,160,50 1,340,50 2,160,240 3,340,240'), edges: pairs(['0-1', '0-2', '1-2', '1-3', '2-3']) },
    '2R39': { title: 'Exercise 4.3 (slide 39)', directed: false, nodes: nodes('0,150,40 1,350,40 2,250,145 3,150,250 4,350,250'), edges: pairs(['0-1', '0-2', '1-2', '2-3', '2-4', '3-4']) },
    '2R40': { title: 'Exercise 4.4 (slide 40)', directed: false, nodes: nodes('0,160,50 1,340,50 3,160,240 4,340,240'), edges: pairs(['0-1', '1-4', '4-3', '3-0']) },
    '2R8': { title: 'Recitation example (slide 8)', directed: false, nodes: nodes('0,90,85 4,235,32 1,345,92 3,130,240 2,320,262'), edges: pairs(['0-3', '0-2', '3-2', '3-1', '3-4', '4-1']) },

    /* Week 3. The slides' unlabeled drawings get letters so the text can name their vertices. */
    '3L13': { title: 'The tree on slide 13', directed: false, nodes: nodes('F,50,133 E,193,66 D,360,35 C,450,145 B,216,187 A,393,220 G,93,255'), edges: pairs(['E-F', 'E-B', 'E-A', 'E-D', 'D-C', 'A-G']) },
    '3L28': { title: 'The network on slide 28', directed: false, nodes: nodes('1,155,64 2,312,30 5,470,88 3,296,137 4,445,211 6,122,210 7,296,260'), edges: pairs(['1-2', '1-6', '1-7', '2-3', '2-5', '3-4', '3-7', '4-5', '4-7', '6-7']) },
    '3L31': { title: 'The lecture graph (slide 31)', directed: false, nodes: nodes('8,30,64 1,155,64 2,312,30 5,470,88 3,296,137 4,445,211 6,122,210 7,296,260'), edges: pairs(['1-2', '1-6', '1-7', '1-8', '2-3', '2-5', '3-4', '3-7', '4-5', '4-7', '6-7']),
      lists: { 1: ['2', '6', '7', '8'], 2: ['1', '3', '5'], 3: ['2', '4', '7'], 4: ['3', '5', '7'], 5: ['2', '4'], 6: ['1', '7'], 7: ['1', '3', '4', '6'], 8: ['1'] } },
    '3R5a': { title: 'Graph 1 (slide 5)', directed: false, nodes: nodes('a,74,30 b,214,30 c,353,30 d,40,122 e,390,122 f,214,260 g,460,260'), edges: pairs(['a-f', 'b-d', 'b-e', 'c-f', 'e-f', 'd-g']) },
    '3R5b': { title: 'Graph 2 (slide 5)', directed: false, nodes: nodes('a,140,40 b,360,40 c,140,250 d,360,250'), edges: pairs(['a-b', 'a-d', 'b-c']) },
    '3R5c': { title: 'Graph 3 (slide 5)', directed: false, nodes: nodes('a,90,50 b,250,50 c,410,50 d,90,240 e,250,240 f,410,240'), edges: pairs(['a-d', 'b-d', 'c-e', 'c-f']) },
    '3R5d': { title: 'Graph 4 (slide 5)', directed: false, nodes: nodes('a,90,50 b,250,50 c,410,50 d,90,240 e,250,240 f,410,240'), edges: pairs(['a-d', 'a-f', 'b-d', 'b-e', 'c-e', 'c-f']) },
    '3R6a': { title: 'Left graph (slide 6)', directed: true, nodes: nodes('A,40,114 B,183,114 C,307,30 E,403,138 D,272,243 F,460,260'), edges: pairs(['A>B', 'B>C', 'C>E', 'E>D', 'D>B', 'E>F']) },
    '3R6b': { title: 'Middle graph (slide 6)', directed: true, nodes: nodes('A,90,40 B,410,40 D,90,250 C,410,250'), edges: pairs(['A>B', 'A>D', 'B>C', 'C>A', 'C>D']) },
    '3R6c': { title: 'Right graph (slide 6)', directed: true, nodes: nodes('A,130,50 B,370,50 C,250,240'), edges: pairs(['A>C', 'B>C']) },
    '3R17': { title: 'The recitation graph (slide 17)', directed: false, nodes: nodes('1,186,42 5,387,73 4,230,140 3,425,175 2,262,242 6,69,200'), edges: pairs(['1-5', '1-4', '4-5', '4-6', '4-2', '4-3', '2-6', '2-3']),
      lists: { 1: ['4', '5'], 2: ['3', '4', '6'], 3: ['2', '4'], 4: ['2', '1', '3', '5', '6'], 5: ['1', '4'], 6: ['2', '4'] } },
    '3R29c': { title: 'The third graph (slide 29)', directed: false, nodes: nodes('a,70,50 b,250,55 c,430,55 d,70,240 e,430,240'), edges: pairs(['a-b', 'a-d', 'b-d', 'b-c', 'c-e']) },
    '3R29t': { title: 'Tree with 9 nodes (slide 29)', directed: false, nodes: nodes('1,279,30 2,170,104 3,379,106 4,99,177 5,238,177 6,325,177 7,460,177 8,40,260 9,166,260'), edges: pairs(['1-2', '1-3', '2-4', '2-5', '3-6', '3-7', '4-8', '4-9']) },
    '3R35': { title: 'The graph of slide 35', directed: false, nodes: nodes('u,130,50 v,370,50 c,130,240 d,370,240'), edges: pairs(['u-v', 'u-c', 'u-d', 'v-c', 'v-d']) },
    '3R37': { title: 'Slide 37 solution', directed: false, nodes: nodes('B,240,30 C,396,75 A,100,148 D,400,201 E,247,260'), edges: pairs(['A-B', 'B-E', 'B-C', 'C-D', 'A-E']) },

    /* Week 4. The vertices of 4L27 are unlabeled on the slide: the letters are added
       so the text can name them. `lists` reproduce the runs drawn on the slides.
       `weights[i]` is the weight of `edges[i]`. */
    '4L27': { title: 'The shortest-path graph (slide 27)', directed: false, start: 's', nodes: nodes('s,71,62 a,224,30 b,40,209 c,209,260 d,209,137 e,376,88 f,353,209 g,460,164'),
      edges: pairs(['s-a', 's-b', 's-c', 'a-d', 'a-e', 'b-c', 'c-d', 'c-f', 'd-f', 'e-f', 'e-g', 'f-g']),
      lists: { s: ['a', 'b', 'c'], a: ['s', 'd', 'e'], b: ['s', 'c'], c: ['s', 'b', 'd', 'f'], d: ['a', 'c', 'f'], e: ['a', 'f', 'g'], f: ['c', 'd', 'e', 'g'], g: ['e', 'f'] } },
    '4R51': { title: 'The recitation graph (slide 51)', directed: false, start: 'A', nodes: nodes('A,72,46 G,357,30 C,252,92 B,145,154 E,362,153 F,40,216 D,256,215 H,460,260'),
      edges: pairs(['A-G', 'A-C', 'A-B', 'A-F', 'G-E', 'F-E', 'F-D', 'E-D', 'D-H']),
      lists: { A: ['F', 'B', 'C', 'G'], F: ['A', 'D', 'E'], B: ['A'], C: ['A'], G: ['A', 'E'], D: ['F', 'E', 'H'], E: ['G', 'F', 'D'], H: ['D'] } },
    '4R5': { title: 'The directed graph (slide 5)', directed: true, nodes: nodes('A,40,30 B,196,30 C,118,101 D,40,171 E,196,171 F,196,260 G,292,74 I,340,235 H,460,60 J,460,174'),
      edges: pairs(['A>B', 'C>A', 'C>B', 'D>C', 'D>E', 'E>C', 'E>F', 'E>I', 'G>E', 'I>G', 'I>H', 'I>J', 'H>J']),
      order: ['C', 'D', 'A', 'B', 'E', 'F', 'G', 'H', 'I', 'J'],
      lists: { A: ['B'], B: [], C: ['A', 'B'], D: ['C', 'E'], E: ['C', 'F', 'I'], F: [], G: ['E'], H: ['J'], I: ['G', 'H', 'J'], J: [] } },
    '4L41': { title: 'Weighted directed graph (slide 41)', directed: true, start: 's', nodes: nodes('s,40,30 a,222,40 t,384,114 c,258,176 b,120,260 d,460,252'),
      edges: pairs(['s>a', 's>c', 's>b', 'a>t', 'c>t', 'c>b', 'b>d', 'd>c']), weights: [3, 5, 2, 4, 3, 1, 3, -2] },
    '4L43': { title: 'Properties of distances (slide 43)', directed: true, start: 's', nodes: nodes('s,40,163 u,302,30 v,460,96 w,316,164 z,387,260'),
      edges: pairs(['s>u', 's>w', 's>z', 'u>v', 'w>v', 'z>v']), weights: [20, 22, 10, 10, 3, 11] },
    '4L46': { title: 'The chain of slide 46', directed: true, start: 's', nodes: nodes('s,60,145 a,180,145 b,300,145 c,420,145'), edges: pairs(['s>a', 'a>b', 'b>c']), pi: { s: null, a: 's', b: 'a', c: 'b' } },
    '4R74': { title: 'The graph G (slide 74)', directed: false, start: 's', nodes: nodes('s,120,60 b,380,60 c,120,240 d,380,240'), edges: pairs(['s-b', 'b-c', 'b-d', 'c-d']) },

    /* Week 5. `weights[i]` is the weight of `edges[i]`; `bends` curve an edge as the
       slide draws it (negative = above). 5L11's first vertex has no name: r is added.
       5L48 lists the edges in the slide's order SB, BC, AB, SA, AC.
       5L45 names two vertices "a": the lower one is a′ here. */
    '5L11': { title: 'The DAG (slide 11)', directed: true, start: 's', nodes: nodes('r,40,115 s,124,115 a,208,115 b,292,115 c,376,115 d,460,115'),
      edges: pairs(['r>s', 'r>a', 's>a', 's>b', 'a>b', 'a>c', 'a>d', 'b>c', 'b>d', 'c>d']), weights: [5, 3, 2, 6, 7, 4, 2, -1, 1, -2],
      bends: { 'r>a': 48, 's>b': -40, 'a>c': 48, 'a>d': 80, 'b>d': -40 } },
    '5L24': { title: 'Dijkstra example (slide 24)', directed: true, start: 's', nodes: nodes('s,40,150 a,180,50 b,420,50 c,180,250 d,420,250'),
      edges: pairs(['s>a', 's>c', 'a>b', 'a>c', 'c>a', 'c>b', 'c>d', 'b>d', 'd>b', 'd>s']), weights: [10, 5, 1, 2, 3, 9, 2, 4, 6, 7] },
    '5L44': { title: 'The fix works here (slide 44)', directed: true, start: 's', target: 't', nodes: nodes('s,60,150 a,250,55 b,250,245 t,440,150'),
      edges: pairs(['s>a', 'a>t', 's>b', 'b>t']), weights: [8, -4, -5, 12] },
    '5L45': { title: 'The fix fails here (slide 45)', directed: true, start: 's', target: 't', nodes: nodes('a′,50,255 s,150,150 a,230,55 b,340,55 t,450,150'),
      edges: pairs(['s>a', 'a>b', 'b>t', 's>t', 's>a′']), weights: [1, 1, 1, 5, -6] },
    '5L48': { title: 'Bellman-Ford example (slide 48)', directed: true, start: 'S', nodes: nodes('S,50,150 A,240,55 B,240,245 C,440,150'),
      edges: pairs(['S>B', 'B>C', 'A>B', 'S>A', 'A>C']), weights: [4, -7, 1, 2, 3] },
    '5R9': { title: 'Two shortest paths (recitation slide 9)', directed: true, start: 'a', target: 'b', nodes: nodes('a,110,230 b,250,60 c,390,230'),
      edges: pairs(['a>b', 'a>c', 'c>b']), weights: [5, 2, 3] },
    '5R11': { title: 'p₁p₂ is not shortest (recitation slide 11)', directed: true, start: 'u', nodes: nodes('u,120,60 w,400,100 v,230,250'),
      edges: pairs(['u>w', 'u>v', 'v>w']), weights: [1, 100, 100] },
    '5R15': { title: 'Exercise 3: the graph G (recitation slide 15)', directed: true, start: 's', nodes: nodes('s,110,70 a,390,70 b,250,240'),
      edges: pairs(['s>a', 'a>b', 'b>s']), weights: [5, 3, 2] },
  };
  /* Past exam: midterm 2004 (Exams/MidTermExams/mid04sol.pdf), key = 2004E + question.
     The exam draws graphs only for A4 (page 2), A7 (page 3); the others are added examples
     that satisfy each question's premise, and the page tags them as added. */
  Object.assign(G, {
    /* A1: v gets its final d in sweep 2. The edges are listed in Bellman-Ford's order. */
    '2004E1a': { title: 'Shortest path with 2 edges (added)', directed: true, start: 's', nodes: nodes('s,60,150 a,250,55 v,440,150'),
      edges: pairs(['a>v', 's>v', 's>a']), weights: [1, 5, 1] },
    '2004E1b': { title: 'Shortest path with 3 edges (added)', directed: true, start: 's', nodes: nodes('s,50,150 a,180,50 b,330,50 v,450,150'),
      edges: pairs(['b>v', 's>v', 's>a', 'a>b']), weights: [1, 10, 1, 1] },
    /* A2: the triangle of the solution. s lists v first, so DFS(s) marks v, and v marks u. */
    '2004E2': { title: 'Triangle s, u, v (the solution\'s example)', directed: false, start: 's', nodes: nodes('s,250,45 v,120,240 u,380,240'),
      edges: pairs(['s-v', 's-u', 'v-u']), lists: { s: ['v', 'u'], v: ['s', 'u'], u: ['s', 'v'] } },
    /* A3: d.v goes down 4 times */
    '2004E3a': { title: 'v.d goes down 4 times, in-degree 4 (added)', directed: true, start: 's', nodes: nodes('s,50,145 a,230,28 b,230,108 c,230,188 d,230,265 v,450,145'),
      edges: pairs(['s>a', 's>b', 's>c', 's>d', 'a>v', 'b>v', 'c>v', 'd>v']), weights: [1, 2, 3, 4, 10, 8, 6, 4] },
    '2004E3b': { title: 'v.d goes down 4 times, in-degree 5 (added)', directed: true, start: 's', nodes: nodes('s,50,145 a,230,28 b,230,108 c,230,188 d,230,265 e,380,265 v,450,120'),
      edges: pairs(['s>a', 's>b', 's>c', 's>d', 'a>v', 'b>v', 'c>v', 'd>v', 'd>e', 'e>v']), weights: [1, 2, 3, 4, 10, 8, 6, 4, 1, 9] },
    /* A4: the exam's drawing (page 2) */
    '2004E4': { title: 'The exam\'s graph (page 2)', directed: true, nodes: nodes('A,70,150 B,250,60 C,250,240 D,430,150'), edges: pairs(['A>B', 'A>C', 'B>D']) },
    /* A5: δ(i,j) is first finite at δ⁵ and never changes after it. i = 7, j = 8, every weight 1.
       Floyd-Warshall numbers the vertices in this list's order, so it lists them 1..8. */
    '2004E5': { title: 'Example: i = 7, j = 8 (added)', directed: true, i: '7', j: '8', nodes: nodes('1,130,145 2,200,145 3,300,145 4,370,145 5,250,40 6,250,250 7,45,145 8,455,145'),
      edges: pairs(['7>5', '5>8', '7>6', '6>8']), weights: [1, 1, 1, 1] },
    /* A6: three graphs with an Euler cycle */
    '2004E6a': { title: 'A cycle, C₅', directed: false, nodes: nodes('1,250,35 2,410,120 3,350,250 4,150,250 5,90,120'), edges: pairs(['1-2', '2-3', '3-4', '4-5', '5-1']) },
    '2004E6b': { title: 'The complete graph K₅', directed: false, nodes: nodes('1,250,35 2,410,120 3,350,250 4,150,250 5,90,120'),
      edges: pairs(['1-2', '1-3', '1-4', '1-5', '2-3', '2-4', '2-5', '3-4', '3-5', '4-5']) },
    '2004E6c': { title: 'Two triangles that share a vertex', directed: false, nodes: nodes('1,90,50 2,90,240 3,250,145 4,410,50 5,410,240'), edges: pairs(['1-2', '2-3', '3-1', '3-4', '4-5', '5-3']) },
    /* A7: the exam's drawing (page 3). The exam names s, A, B, C; D and E are added. */
    '2004E7': { title: 'The exam\'s graph (page 3)', directed: false, start: 's', nodes: nodes('s,250,35 A,160,120 B,340,120 D,70,245 C,250,245 E,430,245'),
      edges: pairs(['s-A', 's-B', 'A-B', 'A-D', 'A-C', 'D-C', 'B-C', 'B-E', 'C-E']), tree: pairs(['s-A', 's-B', 'A-D', 'B-E', 'E-C']) },
    /* B1: the solution's 4-cycle. The names S, a, b, c are added. */
    '2004E8': { title: 'A cycle of length 4 (the exam\'s example)', directed: false, start: 'S', nodes: nodes('S,250,40 a,120,145 c,380,145 b,250,250'), edges: pairs(['S-a', 'a-b', 'b-c', 'c-S']) },
  });
  /* Past exam: midterm 2005 (Exams/MidTermExams/mid05sol.pdf), key = 2005E + question
     (A1–A5 = 1–5, B1–B4 = 6–9). The exam draws only A5's graph (page 2); A4's and B4's
     4-cycles and B3's second graph are the solution's own examples; the rest are added
     examples that satisfy each question's premise, and the page tags them as added. */
  Object.assign(G, {
    /* A1: bipartite graphs with an Euler cycle; V1 on the left, V2 on the right */
    '2005E1a': { title: 'The cycle C₆ (added)', directed: false,
      nodes: nodes('1,140,50 2,140,145 3,140,240 4,360,50 5,360,145 6,360,240'), edges: pairs(['1-4', '4-2', '2-5', '5-3', '3-6', '6-1']) },
    '2005E1b': { title: 'The complete bipartite graph K₂,₄ (added)', directed: false,
      nodes: nodes('1,140,90 2,140,200 3,360,35 4,360,108 5,360,182 6,360,255'), edges: pairs(['1-3', '1-4', '1-5', '1-6', '2-3', '2-4', '2-5', '2-6']) },
    /* A2: the shortest path s→a→b→c→v has n − 1 = 4 edges. Edges listed in Bellman-Ford's order:
       first along the path (v final in sweep 1), then reversed (v final only in sweep 4) */
    '2005E2a': { title: 'Edges listed along the path (added)', directed: true, start: 's', nodes: nodes('s,45,200 a,150,70 b,260,200 c,360,70 v,460,200'),
      edges: pairs(['s>a', 'a>b', 'b>c', 'c>v', 'a>v']), weights: [1, 1, 1, 1, 9], bends: { 'a>v': -30 } },
    '2005E2b': { title: 'The same graph, edges listed in reverse (added)', directed: true, start: 's', nodes: nodes('s,45,200 a,150,70 b,260,200 c,360,70 v,460,200'),
      edges: pairs(['a>v', 'c>v', 'b>c', 'a>b', 's>a']), weights: [9, 1, 1, 1, 1], bends: { 'a>v': -30 } },
    /* A3: δ(7,8) goes down at δ⁶ and never changes after it. Vertices listed 1..8 (Floyd-Warshall's numbering) */
    '2005E3a': { title: 'Example: the shortest path passes through 1, …, 6 (added)', directed: true, i: '7', j: '8',
      nodes: nodes('1,110,60 2,190,60 3,270,60 4,350,60 5,430,60 6,430,200 7,40,200 8,250,260'),
      edges: pairs(['7>1', '1>2', '2>3', '3>4', '4>5', '5>6', '6>8', '7>8']), weights: [1, 1, 1, 1, 1, 1, 1, 10] },
    '2005E3b': { title: 'Example: the shortest path passes only through 6 (added)', directed: true, i: '7', j: '8',
      nodes: nodes('1,110,40 2,190,40 3,270,40 4,350,40 5,430,40 6,250,150 7,60,240 8,440,240'),
      edges: pairs(['7>6', '6>8', '7>8']), weights: [1, 1, 10] },
    /* A4: the solution's cycle s-v-u-a-s */
    '2005E4': { title: 'The cycle s-v-u-a-s (the solution\'s example)', directed: false, start: 's', nodes: nodes('s,250,40 v,110,145 a,390,145 u,250,250'),
      edges: pairs(['s-v', 'v-u', 'u-a', 'a-s']) },
    /* A5: the exam's drawing (page 2) */
    '2005E5': { title: 'The exam\'s graph (page 2)', directed: true, nodes: nodes('x,60,70 y,180,120 z,320,150 w,450,150'), edges: pairs(['y>x', 'y>z', 'z>w']) },
    /* B1: the solution's directed tree a→b→c→d→e, d→f */
    '2005E6': { title: 'The solution\'s tree (page 3)', directed: true, nodes: nodes('a,50,90 b,150,90 c,250,90 d,350,90 e,450,90 f,350,220'),
      edges: pairs(['a>b', 'b>c', 'c>d', 'd>e', 'd>f']) },
    /* B3: d(s,u) = d(s,v) = 80, and no other vertex at distance 80 */
    '2005E8a': { title: 'u and v at distance 80 (added)', directed: true, start: 's', nodes: nodes('s,45,145 a,180,55 b,180,235 u,330,55 v,330,235 c,455,145'),
      edges: pairs(['s>a', 's>b', 'a>u', 'b>v', 'a>v', 'u>c', 'b>c']), weights: [30, 60, 50, 20, 70, 15, 40] },
    '2005E8b': { title: 'The solution\'s counterexample (page 3)', directed: true, start: 's', nodes: nodes('s,70,145 u,330,40 v,330,250 z,430,145'),
      edges: pairs(['s>z', 's>u', 's>v']), weights: [123, 80, 80] },
    /* B4: the solution's cycle s-a-b-c-s (the names are the solution's) */
    '2005E9': { title: 'The cycle s-a-b-c-s (the solution\'s example)', directed: false, start: 's', nodes: nodes('s,250,40 a,110,145 c,390,145 b,250,250'),
      edges: pairs(['s-a', 'a-b', 'b-c', 'c-s']), lists: { s: ['a', 'c'], a: ['s', 'b'], b: ['a', 'c'], c: ['b', 's'] } },
  });
  /* Past exam: midterm 2025 (Exams/MidTermExams/mid25sol.pdf), key = 2025E + question (1.1 → 11).
     The exam draws the graph of question 2 (pages 3 and 4: 2025E2, weighted 2025E23), 2.4's graph
     (page 5) and question 3's example (page 6); 2.6's graph is the official answer's lists; the
     rest are added examples that satisfy each question's premise, and the page tags them as added. */
  Object.assign(G, {
    /* 1.1: deg(v) = 2 and v has one child in the DFS(v) tree. Lists in the order DFS reads them. */
    '2025E11': { title: 'deg(v) = 2, two cycles (added)', directed: false, start: 'v', nodes: nodes('v,250,35 a,110,125 b,390,125 c,250,205 d,330,265 e,460,250'),
      edges: pairs(['v-a', 'v-b', 'a-c', 'c-b', 'b-d', 'd-e', 'e-b']),
      lists: { v: ['a', 'b'], a: ['v', 'c'], c: ['a', 'b'], b: ['v', 'c', 'd', 'e'], d: ['b', 'e'], e: ['d', 'b'] } },
    /* 1.3: G(2,4), its edges computed from the rule of 2L28; the lists are in lexicographic order */
    '2025E13': Object.assign({ title: 'G₂,₄: the words of length 4 (edges computed, 2L28)', directed: true, sigma: 2, n: 4,
      nodes: nodes('000,75,145 001,160,55 100,160,235 010,250,105 101,250,185 011,340,55 110,340,235 111,425,145'),
      loops: { '000': Math.PI, 111: 0 } }, deBruijnRecord(2, 4)),
    /* 1.4: v.π = u, then w, then u again. The edges are listed in Bellman-Ford's order. */
    '2025E14': { title: 'v.π goes u, w, u (added)', directed: true, start: 's', nodes: nodes('s,45,145 a,165,40 u,320,55 w,250,250 v,455,145'),
      edges: pairs(['s>u', 'u>v', 's>w', 'w>v', 's>a', 'a>u']), weights: [10, 1, 5, 5, 1, 1] },
    /* Question 2: the exam's drawing (page 3) */
    '2025E2': { title: 'The exam\'s graph G (page 3)', directed: true, nodes: nodes('S,65,140 A,185,60 B,325,60 E,435,130 C,185,230 D,325,230'),
      edges: pairs(['S>A', 'S>C', 'A>B', 'B>E', 'E>D', 'C>D', 'D>A', 'D>B']) },
    /* 2.2: the official answer's drawing (page 4): the forest of DFS(D) */
    '2025E22': { title: 'The official answer: the forest of DFS(D) (page 4)', directed: true, nodes: nodes('S,65,140 A,185,60 B,325,60 E,435,130 C,185,230 D,325,230'),
      edges: pairs(['S>C', 'D>A', 'A>B', 'B>E']) },
    /* 2.3: the same graph with the weights of page 4 */
    '2025E23': { title: 'The exam\'s weighted graph (page 4)', directed: true, start: 'S', nodes: nodes('S,65,140 A,185,60 B,325,60 E,435,130 C,185,230 D,325,230'),
      edges: pairs(['S>A', 'S>C', 'A>B', 'B>E', 'E>D', 'C>D', 'D>A', 'D>B']), weights: [16, 8, 3, 6, 6, 2, 1, 9] },
    /* 2.4: the exam's drawing (page 5), with the official answer w(1,3) = 100, w(5,4) = 1 in the blanks.
       Vertices listed 1..5 (Floyd-Warshall's numbering). */
    '2025E24': { title: 'The exam\'s graph (page 5), with the official w(1,3) = 100 and w(5,4) = 1', directed: true,
      nodes: nodes('1,224,30 2,80,144 3,212,267 4,416,208 5,416,68'),
      edges: pairs(['2>1', '1>5', '2>5', '2>4', '1>3', '5>4', '4>3', '3>2']), weights: [-2, 1, 3, 2, 100, 1, 6, -1], blanks: ['1>3', '5>4'],
      blankSource: 'The official answer is', blankRef: 'the official solution' },
    /* 2.5: a tournament on 5 vertices with the source v1 and the Hamiltonian path v1→v2→v3→v4→v5.
       Weight 1 on the path, W = 6 > n elsewhere (the solution's weights). Edges in Bellman-Ford's order:
       the solution's (the path from right to left, then the rest), and along the path. */
    '2025E25a': { title: 'The solution\'s order: the path from right to left (added tournament)', directed: true, start: 'v1',
      nodes: nodes('v1,60,145 v2,180,40 v3,340,40 v4,450,150 v5,260,260'),
      edges: pairs(['v4>v5', 'v3>v4', 'v2>v3', 'v1>v2', 'v1>v3', 'v1>v4', 'v1>v5', 'v2>v4', 'v5>v2', 'v3>v5']), weights: [1, 1, 1, 1, 6, 6, 6, 6, 6, 6],
      labels: { v1: 'v₁', v2: 'v₂', v3: 'v₃', v4: 'v₄', v5: 'v₅' } },
    '2025E25b': { title: 'The path from left to right (added tournament)', directed: true, start: 'v1',
      nodes: nodes('v1,60,145 v2,180,40 v3,340,40 v4,450,150 v5,260,260'),
      edges: pairs(['v1>v2', 'v2>v3', 'v3>v4', 'v4>v5', 'v1>v3', 'v1>v4', 'v1>v5', 'v2>v4', 'v5>v2', 'v3>v5']), weights: [1, 1, 1, 1, 6, 6, 6, 6, 6, 6],
      labels: { v1: 'v₁', v2: 'v₂', v3: 'v₃', v4: 'v₄', v5: 'v₅' } },
    /* 2.6: the BFS tree the question gives, and the official answer's lists (the edge b–c added) */
    '2025E26': { title: 'The official answer: the BFS tree and the edge (b,c)', directed: false, start: 's', nodes: nodes('s,250,35 a,110,130 b,250,150 c,390,130 d,110,255'),
      edges: pairs(['s-a', 's-b', 's-c', 'a-d', 'b-c']), tree: pairs(['s-a', 's-b', 's-c', 'a-d']) },
    /* Question 3: the exam's example (page 6). F = {(s,a), (a,t)}, drawn dashed. */
    '2025E3': { title: 'The exam\'s example (page 6), F dashed', directed: true, start: 's', target: 't', nodes: nodes('s,50,235 a,180,70 b,340,70 t,450,235'),
      edges: pairs(['s>a', 'a>b', 's>b', 'b>t', 'a>t']), weights: [2, 1, 4, 4, 6], F: pairs(['s>a', 'a>t']), dashed: ['s>a', 'a>t'] },
  });
  /* 2025E3′: G′ of question 3, built by GraphLogic.upgradeGraph as the official solution defines it.
     Copy 1 on top, copy 2 below; the F edges go down from copy 1 to copy 2. */
  (function () {
    const g = G['2025E3'], gp = L.upgradeGraph(g.nodes.map(n => n[0]), g.edges.map(([a, b], i) => [a, b, g.weights[i]]), g.F);
    const pos = { s1: [40, 115], a1: [140, 30], b1: [290, 30], t1: [390, 115], s2: [110, 300], a2: [210, 215], b2: [360, 215], t2: [460, 300] };
    G['2025E3′'] = { title: 'G′: copy 1 on top, copy 2 below (built from the solution\'s step 1)', directed: true, start: 's1', height: 330,
      nodes: gp.ids.map(v => [v, ...pos[v]]), edges: gp.wedges.map(([a, b]) => [a, b]), weights: gp.wedges.map(e => e[2]),
      labels: Object.fromEntries(gp.ids.map(v => [v, v[0] + (v[1] === '1' ? '₁' : '₂')])), bends: { 'a1>t2': -90 } };
  })();
  /* Past exam: midterm 19.1.24 (Exams/MidTermExams/mid23sol.pdf), key = 2023E + question (1.1 → 11).
     The exam draws the official answers of 1.1 and 1.2 (pages 1, 2), the graph of question 2
     (page 3), the official forest of 2.2 (page 4) and question 3's example (page 5). 1.3, 2.4 and
     question 4 draw nothing: their graphs are added examples, and the page tags them as added. */
  const sub23 = ids => Object.fromEntries(ids.map(v => [v, v.replace(/\d+$/, d => [...d].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join(''))]));
  /* 2.4: a DAG on 1..14, numbered in topological order and drawn on a line. The arcs a path from 7
     to 13 can use (out of 7, or into 13 from after 7) go above the line, the rest below; the longer
     the arc, the higher. */
  const line23 = (title, list) => {
    const edges = list.map(([e]) => e.split('>')), x = v => 26 + (v - 1) * 48;
    return { title, directed: true, width: 680, height: 300, nodes: Array.from({ length: 14 }, (_, i) => [String(i + 1), x(i + 1), 160]),
      edges, weights: list.map(([, w]) => w),
      bends: Object.fromEntries(edges.filter(([a, b]) => b - a > 1).map(([a, b]) => [`${a}>${b}`, (a === '7' || (b === '13' && +a > 7) ? -16 : 11) * (b - a)])) };
  };
  const dag23 = [['1>2', 3], ['2>7', 2], ['3>7', 4], ['4>6', 1], ['6>8', 1], ['5>13', 2], ['7>8', 2], ['7>9', 1], ['7>10', 2], ['7>13', 10], ['8>13', 3], ['9>13', 6], ['10>13', 1], ['11>13', 2], ['12>14', 1], ['13>14', 1]];
  Object.assign(G, {
    /* 1.1: the official answer (page 1) */
    '2023E11': { title: 'The official answer to 1.1 (page 1)', directed: true, nodes: nodes('e,70,70 a,240,70 b,430,135 d,115,245 c,335,245'),
      edges: pairs(['e>a', 'a>d', 'd>e', 'a>c', 'c>b', 'b>a']) },
    /* 1.2: the official answer (page 2) */
    '2023E12': { title: 'The official answer to 1.2 (page 2)', directed: false, start: 'a', nodes: nodes('a,225,45 b,70,135 c,450,165 d,230,225 e,90,255'),
      edges: pairs(['a-b', 'a-e', 'a-d', 'a-c', 'b-e', 'e-d']) },
    /* 1.3: satisfies (a)–(c): connected, deg(b) = 2, and BFS(b) with these lists gives a tree with two leaves */
    '2023E13': { title: '1.3: a graph with (a), (b) and (c) (added)', directed: false, start: 'b', nodes: nodes('b,250,40 a,110,130 d,390,130 c,150,255 e,350,255'),
      edges: pairs(['b-a', 'b-d', 'a-c', 'd-e', 'c-e']), lists: { b: ['a', 'd'], a: ['b', 'c'], d: ['b', 'e'], c: ['a', 'e'], e: ['d', 'c'] } },
    /* Question 2: the exam's drawing (page 3) */
    '2023E2': { title: 'The exam\'s graph G (page 3)', directed: true, start: 'S', nodes: nodes('S,60,145 A,200,55 B,200,235 C,400,55 D,400,235'),
      edges: pairs(['S>A', 'S>B', 'A>C', 'A>B', 'D>A', 'B>D', 'D>C']), weights: [4, 8, 8, 2, 5, 2, 2] },
    /* 2.2: the official answer's drawing (page 4): the forest of DFS(D) */
    '2023E22': { title: 'The official answer: the forest of DFS(D) (page 4)', directed: true, nodes: nodes('S,60,145 A,200,55 B,200,235 C,400,55 D,400,235'),
      edges: pairs(['A>C', 'A>B', 'D>A']) },
    /* 2.4: three added DAGs; the second drops (7,13), the third drops (8,13) */
    '2023E24a': line23('With the edge (7,13) and the path 7-8-13 (added)', dag23),
    '2023E24b': line23('Without the edge (7,13) (added)', dag23.filter(([e]) => e !== '7>13')),
    '2023E24c': line23('Without the edge (8,13) (added)', dag23.filter(([e]) => e !== '8>13')),
    /* Question 3: the exam's example (page 5) */
    '2023E3': { title: 'The exam\'s example (page 5)', directed: true, start: 's', nodes: nodes('s,60,145 a,250,50 b,250,240 t,440,145'),
      edges: pairs(['s>a', 'a>t', 's>b', 'b>t']), weights: [9, 15, 2, 18] },
    /* Question 4: a happy graph v1..v6 (added); its only root is v6 */
    '2023E4': { title: 'A happy graph (added)', directed: true, nodes: nodes('v1,130,265 v2,70,190 v3,250,200 v4,150,110 v5,380,110 v6,265,35'),
      edges: pairs(['v2>v1', 'v4>v2', 'v4>v3', 'v6>v4', 'v6>v5', 'v5>v3']), labels: sub23(['v1', 'v2', 'v3', 'v4', 'v5', 'v6']) },
  });
  /* 2023E3′: G′ of question 3, built by GraphLogic.roundLastGraph as the official solution defines it.
     Copy V0 on top, copy V1 below; every edge into V1 is rounded up to a multiple of 8. */
  (function () {
    const g = G['2023E3'], gp = L.roundLastGraph(g.nodes.map(n => n[0]), g.edges.map(([a, b], i) => [a, b, g.weights[i]]));
    const pos = { s0: [40, 95], a0: [190, 30], b0: [190, 160], t0: [340, 95], s1: [110, 300], a1: [260, 235], b1: [330, 310], t1: [460, 250] };
    G['2023E3′'] = { title: 'G′: V0 on top, V1 below (built from the solution\'s step 1)', directed: true, start: 's0', height: 340,
      nodes: gp.ids.map(v => [v, ...pos[v]]), edges: gp.wedges.map(([a, b]) => [a, b]), weights: gp.wedges.map(e => e[2]), labels: sub23(gp.ids) };
  })();
  /* Past exam: midterm 12.12.22 (Exams/MidTermExams/mid22sol.pdf), key = 2022E + question (1.1 → 11).
     The exam draws the official answers of 1.1 and 1.2 (pages 1, 2) and the graph of question 2
     (page 3). 1.3, 2.5b, question 3, 4.2 and 4.3 draw nothing: their graphs are added examples,
     and the page tags them as added. */
  Object.assign(G, {
    /* 1.1: the official answer (page 1) */
    '2022E11': { title: 'The official answer to 1.1 (page 1)', directed: false, start: 'b', nodes: nodes('b,250,40 c,110,115 a,420,140 d,250,200 e,130,250'),
      edges: pairs(['b-c', 'b-d', 'b-a', 'c-e', 'e-d']) },
    /* 1.2: the official answer (page 2) */
    '2022E12': { title: 'The official answer to 1.2 (page 2)', directed: false, start: 'a', nodes: nodes('b,250,40 a,110,120 c,420,145 d,250,190 e,130,250'),
      edges: pairs(['a-b', 'b-c', 'a-d', 'a-e', 'e-d']) },
    /* 1.3: satisfies (a) and (b): the shortest paths a-b-e and a-c-e both weigh 8; a-d-e weighs 10 */
    '2022E13': { title: '1.3: an example with (a) and (b) (added)', directed: true, start: 'a', nodes: nodes('a,50,145 b,250,40 d,250,145 c,250,250 e,450,145'),
      edges: pairs(['a>b', 'a>c', 'a>d', 'b>e', 'c>e', 'd>e']), weights: [3, 0, 6, 5, 8, 4] },
    /* Question 2: the exam's drawing (page 3). The edges are listed in the question's sweep order,
       SC, CD, CA, AB, BD, SA, BC, so Bellman-Ford relaxes them in that order. */
    '2022E2': { title: 'The exam\'s graph G (page 3)', directed: true, start: 'S', nodes: nodes('S,60,255 A,230,255 C,230,145 B,400,145 D,400,35'),
      edges: pairs(['S>C', 'C>D', 'C>A', 'A>B', 'B>D', 'S>A', 'B>C']), weights: [3, 2, 2, 2, 10, -6, 5] },
    /* 2.5b: one edge at a time carries a negative weight (added). variants[i].neg = the edge, or null. */
    '2022E25': { title: '2.5b: a small graph (added)', directed: true, start: 's', nodes: nodes('s,60,145 x,250,50 y,250,240 z,440,50'),
      edges: pairs(['s>x', 's>y', 'y>x', 'x>z']), weights: [2, 4, 3, 2],
      variants: [{ neg: null, label: 'No negative edge' }, { neg: 's>x', w: -2, label: 'w(s,x) = −2' }, { neg: 'y>x', w: -3, label: 'w(y,x) = −3' }, { neg: 'x>z', w: -1, label: 'w(x,z) = −1' }] },
    /* Question 3: a road network with the sinkhole at b (added). c is fastest through b, a and t are not. */
    '2022E3': { title: 'Question 3: roads, the sinkhole at b (added)', directed: true, start: 's', sink: 'b', nodes: nodes('s,50,145 a,200,45 b,200,245 c,350,245 t,450,95'),
      edges: pairs(['s>a', 's>b', 'a>c', 'b>c', 'a>t', 'c>t', 'b>a']), weights: [4, 1, 12, 2, 11, 1, 5] },
    /* 4.3: two shortest paths from s to v, s-v (1 edge) and s-p-q-v (3 edges), both of weight 4 (added).
       The same graph twice, with the edges in two orders for Bellman-Ford. */
    '2022E43a': { title: '4.3: the long path\'s edges in reverse order (added)', directed: true, start: 's', nodes: nodes('s,60,200 p,170,60 q,330,60 v,440,200'),
      edges: pairs(['q>v', 'p>q', 's>p', 's>v']), weights: [2, 1, 1, 4] },
    '2022E43b': { title: '4.3: the long path\'s edges in path order (added)', directed: true, start: 's', nodes: nodes('s,60,200 p,170,60 q,330,60 v,440,200'),
      edges: pairs(['s>p', 'p>q', 'q>v', 's>v']), weights: [1, 1, 2, 4] },
  });
  /* 4.2: a DAG on 1..7, numbered in topological order and drawn on a line (added). The arcs a path
     from 2 to 6 can use go above the line, the rest below. δ(2,6) drops at k = 3 and k = 5. */
  (function () {
    const list = [['1>2', 1], ['1>3', 1], ['1>6', 2], ['2>3', 2], ['2>4', 1], ['2>6', 9], ['3>6', 2], ['3>7', 1], ['4>5', 1], ['5>6', 1], ['6>7', 1]];
    const edges = list.map(([e]) => e.split('>')), x = v => 40 + (v - 1) * 70;
    const up = ([a, b]) => +a >= 2 && +b <= 6;
    G['2022E42'] = { title: '4.2: a DAG on 1..7, in topological order (added)', directed: true, width: 500, height: 290, pair: ['2', '6'],
      nodes: Array.from({ length: 7 }, (_, i) => [String(i + 1), x(i + 1), 150]), edges, weights: list.map(([, w]) => w),
      bends: Object.fromEntries(edges.filter(([a, b]) => b - a > 1).map(e => [e.join('>'), (up(e) ? -22 : 18) * (e[1] - e[0])])) };
  })();
  /* 2022E3′: G′ of question 3, built by GraphLogic.sinkholeGraph as the official solution defines it.
     V0 on top, V1 below; the only edge between them is (b0,b1). */
  (function () {
    const g = G['2022E3'], gp = L.sinkholeGraph(g.nodes.map(n => n[0]), g.edges.map(([a, b], i) => [a, b, g.weights[i]]), g.sink);
    const pos = { s0: [40, 80], a0: [150, 25], b0: [150, 140], c0: [290, 140], t0: [380, 50], s1: [120, 300], a1: [230, 210], b1: [230, 320], c1: [370, 320], t1: [460, 225] };
    G['2022E3′'] = { title: 'G′: V0 on top, V1 below (built from the solution\'s step 1)', directed: true, start: 's0', height: 350,
      nodes: gp.ids.map(v => [v, ...pos[v]]), edges: gp.wedges.map(([a, b]) => [a, b]), weights: gp.wedges.map(e => e[2]), labels: sub23(gp.ids) };
  })();
  /* 4L11 draws the same graph and the same lists as 3L31 */
  G['4L11'] = Object.assign({}, G['3L31'], { title: 'The lecture graph (slide 11)', start: '1' });
  /* 5R15: G′ of Exercise 3 is built from G by GraphLogic.almostValidGraph (5R16), laid out as the slide draws it */
  (function () {
    const g = G['5R15'], gp = L.almostValidGraph(g.nodes.map(n => n[0]), g.edges.map(([a, b], i) => [a, b, g.weights[i]]));
    const pos = { s0: [40, 80], a0: [180, 80], b0: [110, 230], s1: [320, 80], a1: [460, 80], b1: [390, 230] };
    G['5R15′'] = { title: 'Exercise 3: G′, two copies (recitation slide 15)', directed: true, start: 's0',
      nodes: gp.ids.map(v => [v, ...pos[v]]), edges: gp.wedges.map(([a, b]) => [a, b]), weights: gp.wedges.map(e => e[2]),
      labels: { s0: 's⁰', a0: 'a⁰', b0: 'b⁰', s1: 's¹', a1: 'a¹', b1: 'b¹' },
      bends: { 'a0>s1': -40, 's0>b1': 40, 'b0>a1': 60 } };
  })();

  /* Week 6. Edge lists are in the slide's order where the slide gives one (6L10, 6R8,
     6R17). Graphs whose key ends in "neg", and 6R22/6R24/6R28/6R30, are not drawn on
     any slide: they are added examples, and their titles say so. */
  Object.assign(G, {
    '6L10': { title: 'BF quick review (slide 10)', directed: true, start: 's', nodes: nodes('s,50,150 a,220,50 c,440,50 d,220,250 b,440,250'),
      edges: pairs(['s>a', 's>d', 'a>b', 'c>b', 'a>c', 'b>d']), weights: [-3, 10, 5, -4, 8, 1] },
    '6R8': { title: 'Recitation graph, first order (slides 8–16)', directed: true, start: 'S', nodes: nodes('S,183,25 A,313,25 B,416,112 C,423,201 D,334,266 E,196,266 F,100,206 G,100,117'),
      edges: pairs(['C>D', 'B>C', 'E>B', 'D>E', 'A>E', 'F>E', 'B>A', 'F>A', 'G>F', 'S>A', 'S>G']), weights: [3, 1, -2, -1, 2, -1, 1, -4, 1, 10, 8] },
    '6R17': { title: 'Recitation graph, second order (slides 17–20)', directed: true, start: 'S', nodes: nodes('S,183,25 A,313,25 B,416,112 C,423,201 D,334,266 E,196,266 F,100,206 G,100,117'),
      edges: pairs(['S>A', 'S>G', 'G>F', 'F>E', 'F>A', 'C>D', 'E>B', 'B>C', 'B>A', 'A>E', 'D>E']), weights: [10, 8, 1, -1, -4, 3, -2, 1, 1, 2, -1] },
    '6R8neg': { title: 'Added: the recitation graph with w(B,A) = −1', directed: true, start: 'S', nodes: nodes('S,183,25 A,313,25 B,416,112 C,423,201 D,334,266 E,196,266 F,100,206 G,100,117'),
      edges: pairs(['S>A', 'S>G', 'G>F', 'F>E', 'F>A', 'C>D', 'E>B', 'B>C', 'B>A', 'A>E', 'D>E']), weights: [10, 8, 1, -1, -4, 3, -2, 1, -1, 2, -1] },
    '6R22': { title: 'Added: star, n = 5 (slide 22)', directed: true, start: 'v1', nodes: nodes('v1,250,145 v2,250,30 v3,430,145 v4,250,260 v5,70,145'),
      edges: pairs(['v1>v2', 'v1>v3', 'v1>v4', 'v1>v5']), weights: [1, 1, 1, 1] },
    '6R24': { title: 'Added: line, n = 5 (slide 24)', directed: true, start: 'v1', nodes: nodes('v1,50,145 v2,150,145 v3,250,145 v4,350,145 v5,450,145'),
      edges: pairs(['v4>v5', 'v3>v4', 'v2>v3', 'v1>v2']), weights: [1, 1, 1, 1] },
    /* Floyd-Warshall numbers the vertices 1..n (6L22): ids in that order */
    '6L25': { title: 'Floyd-Warshall example (slide 25)', directed: true, nodes: nodes('1,60,121 2,250,30 3,440,121 4,360,250 5,150,254'),
      edges: pairs(['1>2', '1>3', '1>5', '2>4', '2>5', '3>2', '4>1', '4>3', '5>4']), weights: [3, 8, -4, 1, 7, 4, 2, -5, 6] },
    '6L25neg': { title: 'Added: slide 25 with w(3,2) = 3', directed: true, nodes: nodes('1,60,121 2,250,30 3,440,121 4,360,250 5,150,254'),
      edges: pairs(['1>2', '1>3', '1>5', '2>4', '2>5', '3>2', '4>1', '4>3', '5>4']), weights: [3, 8, -4, 1, 7, 3, 2, -5, 6] },
    /* 6R49 leaves w(1,3) and w(5,4) blank (`blanks`); the weights here are 6R50's example answer */
    '6R49': { title: 'Exercise 5, with w(1,3) = 14 and w(5,4) = −4 (slide 50)', directed: true, nodes: nodes('1,224,30 2,80,144 3,212,267 4,416,208 5,416,68'),
      edges: pairs(['2>1', '1>5', '2>5', '2>4', '1>3', '5>4', '4>3', '3>2']), weights: [-3, 1, 4, 2, 14, -4, 8, -1], blanks: ['1>3', '5>4'] },
    '6R28': { title: 'Added: Claim 1 counterexample, n = 11 (slide 28)', directed: true, nodes: nodes('1,250,22 2,357,52 3,428,128 4,445,215 5,380,268 6,290,255 7,200,268 8,105,250 9,60,180 10,72,95 11,150,40'),
      edges: pairs(['10>6', '6>11', '10>7', '7>11']), weights: [1, 1, 1, 1], labels: { 10: 'i', 11: 'j' }, i: '10', j: '11' },
    '6R30': { title: 'Added: Claim 2 counterexample, n = 11 (slide 30)', directed: true, nodes: nodes('1,250,22 2,357,52 3,428,128 4,445,215 5,380,268 6,290,255 7,200,268 8,105,250 9,60,180 10,72,95 11,150,40'),
      edges: pairs(['10>6', '6>11']), weights: [1, 1], labels: { 10: 'i', 11: 'j' }, i: '10', j: '11' },
    '6L40': { title: 'Gas stations, U = {a} (slide 40)', directed: true, start: 's', U: ['a'], nodes: nodes('s,60,70 a,276,40 b,417,154 c,191,250'),
      edges: pairs(['s>a', 's>b', 'a>c', 'a>b', 'c>s']), weights: [4, 6, 2, 3, 5] },
    /* 6L50: only a, b and u are named on the slide; c–h are added names */
    '6L50': { title: 'Dijkstra Pizza, W = {a, b} (slide 50)', directed: true, W: ['a', 'b'], nodes: nodes('a,80,83 c,185,25 u,360,28 d,476,83 e,185,149 f,360,149 g,100,197 h,293,232 b,465,232'),
      edges: pairs(['a>c', 'c>u', 'u>d', 'u>e', 'e>c', 'a>e', 'e>g', 'g>a', 'e>f', 'f>d', 'd>b', 'g>h', 'h>f', 'h>b', 'b>f']), weights: [4, 7, 10, 5, 3, 6, 3, 2, 5, 2, 3, 1, 4, 9, 8] },
    '6R36': { title: 'Exercise 3 example (slide 36)', directed: true, start: 's', nodes: nodes('s,40,170 a,180,170 b,320,170 c,460,170'),
      edges: pairs(['s>a', 'a>b', 's>b', 'b>c']), weights: [1, 1, 3, 5], bends: { 's>b': -70 } },
    '6R37': { title: 'The "WRONG" solution\'s graph (slide 37)', directed: true, start: 's', target: 't', nodes: nodes('s,250,40 a,120,240 t,380,240'),
      edges: pairs(['s>a', 'a>t', 's>t']), weights: [2, 2, 3] },
    '6R46': { title: 'A simple cycle of length 3 (slide 46 names it; the drawing is added)', directed: false, start: 's', nodes: nodes('s,250,40 a,120,240 b,380,240'), edges: pairs(['s-a', 's-b', 'a-b']) },
    '6R48': { title: 'Exercise 4.2: the graph G (slide 48)', directed: false, start: 'S', nodes: nodes('S,83,61 B,278,50 D,452,145 C,276,240 A,60,239'), edges: pairs(['S-A', 'S-B', 'A-C', 'C-D', 'B-D']) },
  });
  /* The G′ graphs of week 6 are built by GraphLogic from G, as the slides define them */
  (function () {
    const ids = k => G[k].nodes.map(n => n[0]), we = k => G[k].edges.map(([a, b], i) => [a, b, G[k].weights[i]]);
    const build = (key, gp, pos, extra) => {
      G[key] = Object.assign({ directed: true, nodes: gp.ids.map(v => [v, ...pos[v]]), edges: gp.wedges.map(([a, b]) => [a, b]), weights: gp.wedges.map(e => e[2]) }, extra);
    };
    const sub = { 0: '₀', 1: '₁', 2: '₂' }, sup = { 0: '⁰', 1: '¹', 2: '²' };
    const named = (gp, marks) => Object.fromEntries(gp.ids.map(v => [v, v.slice(0, -1) + marks[v.slice(-1)]]));
    /* 6L41: two copies, side by side as drawn */
    const gas = L.gasStationsGraph(ids('6L40'), we('6L40'), G['6L40'].U);
    build('6L41', gas, { s0: [30, 146], a0: [134, 123], c0: [80, 265], b0: [232, 205], s1: [290, 133], a1: [396, 110], c1: [335, 258], b1: [470, 200] },
      { title: 'Gas stations: G′, two copies (slide 41)', start: 's0', labels: named(gas, sub), bends: { 'a0>a1': -70 } });
    /* 6L51: the new vertex s below the graph, every edge reversed */
    const pz = L.pizzaGraph(ids('6L50'), we('6L50'), G['6L50'].W);
    build('6L51', pz, Object.assign({ s: [30, 255] }, Object.fromEntries(G['6L50'].nodes.map(([v, x, y]) => [v, [x, y]]))),
      { title: 'Dijkstra Pizza: G′ (slide 51)', start: 's', bends: { 's>b': 22 } });
    /* 6R39: the copies V¹ | V⁰ | V² from left to right, as drawn */
    const tx = L.taxGraph(ids('6R36'), we('6R36'));
    const col = { 1: 70, 0: 250, 2: 430 }, row = { s: 30, a: 107, b: 183, c: 260 };
    build('6R39', tx, Object.fromEntries(tx.ids.map(v => [v, [col[v.slice(-1)], row[v.slice(0, -1)]]])),
      { title: 'Exercise 3: G′ of the slide 36 graph (slides 38–39)', start: 's0', labels: named(tx, sup) });
  })();

  /* Week 7. 7L12, 7L16, 7R9, 7R10, 7R24, 7R27 and 7R29 are drawn on the slides. The slides name
     only s, u, v, a, b, t (7L12), s, u, v, w, t (7L16), A–E (7R24, 7R27) and s, v, a, b, c, d (7R29):
     the letters of 7R9 and 7R10 are added. Keys ending in "add" are added examples (their titles say so).
     7L16 draws s~u, v~t and s~t as wavy paths of weight 50, 50 and 106: here each is one edge. */
  Object.assign(G, {
    '7L12a': { title: 'Example 1: (u,v) is on every SP (slide 12)', directed: true, start: 's', target: 't', uv: ['u', 'v'], nodes: nodes('s,40,145 u,150,145 v,260,145 b,370,55 a,370,235 t,470,145'),
      edges: pairs(['s>u', 'u>v', 'v>b', 'v>a', 'b>t', 'a>t']), weights: [1, 4, 8, 3, 1, 6] },
    '7L12b': { title: 'Example 2: (u,v) is on some SP (slide 12)', directed: true, start: 's', target: 't', uv: ['u', 'v'], nodes: nodes('s,40,145 u,170,145 v,330,55 a,330,235 t,460,145'),
      edges: pairs(['s>u', 'u>v', 'u>a', 'v>t', 'a>t']), weights: [4, 8, 3, 1, 6] },
    '7L12add': { title: 'Added: example 2 with w(u,v) = 9', directed: true, start: 's', target: 't', uv: ['u', 'v'], nodes: nodes('s,40,145 u,170,145 v,330,55 a,330,235 t,460,145'),
      edges: pairs(['s>u', 'u>v', 'u>a', 'v>t', 'a>t']), weights: [4, 9, 3, 1, 6] },
    '7L16': { title: 'A zero-weight cycle through (u,v) (slide 16)', directed: true, start: 's', target: 't', uv: ['u', 'v'], nodes: nodes('s,40,60 u,180,60 v,320,60 w,250,165 t,460,60'),
      edges: pairs(['s>u', 'u>v', 'v>w', 'w>u', 'v>t', 's>t']), weights: [50, 6, -8, 2, 50, 106], bends: { 's>t': 150 } },
    /* 7L19: times read off the drawing (one unit is 1/80 of its width); f₁ ≤ f₂ ≤ … ≤ f₉ as the slide assumes.
       `row` = the line the slide draws each activity on, from the top. */
    '7L19': { title: 'The activities of slide 19', acts: [
      { id: 1, s: 0, f: 10, row: 3 }, { id: 2, s: 13, f: 18, row: 2 }, { id: 3, s: 3, f: 24, row: 0 }, { id: 4, s: 25, f: 33, row: 2 }, { id: 5, s: 6, f: 40, row: 1 },
      { id: 6, s: 31, f: 51, row: 0 }, { id: 7, s: 23, f: 56, row: 3 }, { id: 8, s: 48, f: 68, row: 1 }, { id: 9, s: 60, f: 80, row: 2 }], purple: [1, 2, 6, 9] },
    '7L27': { title: 'p₁ = 7, p₂ = 15, p₃ = 5, p₄ = 10 (slide 27)', prices: [7, 15, 5, 10] },
    '7L31': { title: 'US coins: 1, 5, 10, 25, 100 (slide 31)', coins: [1, 5, 10, 25, 100] },
    '7L33': { title: 'US postal stamps (slide 33)', coins: [1, 10, 21, 34, 70, 100, 350, 1225, 1500] },
    '7L33b': { title: 'C = {7, 8, 9} (slide 33)', coins: [7, 8, 9] },
    '7R6': { title: 'Three jobs: t = 1, 2, 3 (slide 6)', jobs: [{ id: 'a₂', t: 2 }, { id: 'a₃', t: 3 }, { id: 'a₁', t: 1 }] },
    '7R15add': { title: 'Added: 8 stations, m = 10, destination at 33', d: [3, 7, 9, 14, 17, 22, 25, 29], D: 33, m: 10 },
    '7R9a': { title: 'Left graph (slide 9)', directed: false, nodes: nodes('b,330,35 a,180,110 c,330,140 d,60,170 e,180,250 f,330,250'),
      edges: pairs(['a-b', 'a-c', 'a-d', 'a-e', 'a-f', 'd-e']), cover: ['a', 'd', 'c'], min: ['a', 'e'] },
    '7R9b': { title: 'Right graph (slide 9)', directed: false, nodes: nodes('a,60,150 b,180,55 c,330,55 d,450,55 e,180,245 f,330,245'),
      edges: pairs(['a-b', 'a-e', 'b-e', 'b-c', 'c-d', 'c-f', 'e-f']), cover: ['a', 'e', 'c', 'd'], min: ['b', 'c', 'e'] },
    '7R10': { title: 'The tree of slide 10', directed: false, nodes: nodes('r,250,35 a,140,105 b,360,105 c,70,190 d,210,190 g,430,190 e,150,265 f,270,265'),
      edges: pairs(['r-a', 'r-b', 'a-c', 'a-d', 'd-e', 'd-f', 'b-g']) },
    '7R25': { title: 'The answer to 5A (slide 25)', directed: false, nodes: nodes('A,60,150 B,208,30 C,371,75 D,374,202 E,216,264'), edges: pairs(['A-B', 'B-C', 'C-D', 'A-E']) },
    '7R27': { title: 'The graph of 5B (slide 27)', directed: false, nodes: nodes('A,60,150 B,208,30 C,371,75 D,374,202 E,216,264'), edges: pairs(['A-B', 'B-C', 'C-D', 'A-D', 'A-E', 'E-D']), e: ['A', 'B'] },
    '7R29': { title: 'The graph of 5C (slide 29)', directed: false, start: 's', nodes: nodes('s,60,30 v,210,106 d,381,121 a,122,199 c,420,214 b,292,264'), edges: pairs(['s-v', 'v-d', 'd-c', 'c-b', 'b-a', 'a-v']) },
    '7R18add': { title: 'Added: an ant hill G, t = the seed', directed: true, start: 't', nodes: nodes('d,80,55 c,200,145 a,330,55 t,460,145 e,80,235 b,330,235'),
      edges: pairs(['a>t', 'b>t', 'a>b', 'c>a', 'c>b', 'd>c', 'e>d', 'e>b']), weights: [6, 4, 1, 2, 5, 3, 2, 12], ants: { a: 1, c: 3, e: 2 } },
  });
  /* 7R21: G′ reverses every edge of the ant hill, same weights (built by GraphLogic) */
  (function () {
    const g = G['7R18add'];
    const rev = L.reverseGraph(g.edges.map(([a, b], i) => [a, b, g.weights[i]]));
    G['7R21add'] = { title: 'Added: G′, every edge reversed (slide 21)', directed: true, start: 't', nodes: g.nodes, edges: rev.map(([a, b]) => [a, b]), weights: rev.map(e => e[2]), ants: g.ants };
  })();

  /* Week 8. Huffman inputs are { chars: [{ id, p }] } in the slide's left-to-right order; `merges`
     overrides a tie or a left/right choice where the slide's drawing makes another one (each is
     checked to be a legal minimal pair). `codes` are the code words the slides state.
     The MST graphs: 8L38 and 8L46 share one layout; the edges of 8L46 are listed in the order of
     the sorted list on 8L73. The vertices of 8R44 are unlabeled on the slide: A–H are added. */
  const chars = (ids, ps) => ids.split(' ').map((id, i) => ({ id, p: ps[i] }));
  Object.assign(G, {
    '8L5add': { title: 'Added: 5 kids, 4 doughnuts (grams)', g: [55, 90, 20, 70, 40], w: [30, 80, 25, 60] },
    '8L16': { title: 'a–f, frequencies in thousands (slide 16)', chars: chars('a b c d e f', [45, 13, 12, 16, 9, 5]), unit: 1000,
      fixed: { a: '000', b: '001', c: '010', d: '011', e: '100', f: '101' },
      variable: { a: '0', b: '100', c: '101', d: '111', e: '1101', f: '1100' },
      codes: { a: '0', b: '100', c: '101', d: '110', e: '1110', f: '1111' }, word: 'aabddcaa' },
    '8L22': { title: 'The tree of slide 22', codes: { a: '0', b: '100', c: '101', d: '11' }, word: 'aabddcaa', bits: '00100111110100' },
    '8R5': { title: 'A–E: 15, 15, 10, 50, 10 (slide 5)', chars: chars('A B C D E', [15, 15, 10, 50, 10]), merges: [['C', 'E'], ['A', 'B'], ['n2', 'n1'], ['D', 'n3']],
      codes: { A: '100', B: '101', C: '110', D: '0', E: '111' }, word: 'DBA', encoded: '0101100', bits: '1010110100', decoded: 'BDCA' },
    /* Fin22B: the given cells (slide 20), the slide's answer (slide 29), and the run that verifies it
       (slides 31–35: d, not c, joins 0.05; b, not 0.15, joins c). Frequencies in hundredths. */
    '8R20': { title: 'Fin22B: a–f (slides 20–35)', letters: ['a', 'b', 'c', 'd', 'e', 'f'], given: { p: { a: 60, c: 10 }, code: { b: '100', d: '110', f: '1111' } },
      answer: { p: { a: 60, b: 15, c: 10, d: 10, e: 3, f: 2 }, code: { a: '0', b: '100', c: '101', d: '110', e: '1110', f: '1111' } },
      chars: chars('a b c d e f', [60, 15, 10, 10, 3, 2]), merges: [['e', 'f'], ['d', 'n1'], ['b', 'c'], ['n3', 'n2'], ['a', 'n4']], scale: 100 },
    '8R36': { title: 'Exercise 3: four codes over A–E (slides 36–40)', candidates: [
      { name: '(i)', codes: { A: '0', B: '100', C: '101', D: '110', E: '111' }, slide: '8R37', answer: 'yes', freqs: [60, 10, 10, 10, 10] },
      { name: '(ii)', codes: { A: '00', B: '01', C: '10', D: '110', E: '111' }, slide: '8R38', answer: 'yes', freqs: [25, 25, 25, 12, 13] },
      { name: '(iii)', codes: { A: '0', B: '01', C: '10', D: '110', E: '111' }, slide: '8R39', answer: 'prefix' },
      { name: '(iv)', codes: { A: '0', B: '100', C: '110', D: '1110', E: '1111' }, slide: '8R40', answer: 'full' },
    ] },
    '8L38': { title: 'The MST example (slide 38)', directed: false, nodes: nodes('1,80,63 2,270,30 3,460,88 7,250,137 6,40,211 5,250,260 4,432,211'),
      edges: pairs(['1-2', '2-3', '2-7', '1-6', '1-5', '7-5', '7-4', '3-4', '6-5', '5-4']), weights: [21, 75, 17, 25, 19, 4, 10, 64, 18, 80],
      mst: pairs(['6-5', '1-5', '7-5', '7-4', '2-7', '3-4']) },
    '8L46': { title: 'The blue/red and Kruskal example (slides 46, 73)', directed: false, nodes: nodes('1,80,63 2,270,30 3,460,88 7,250,137 6,40,211 5,250,260 4,432,211'),
      edges: pairs(['7-4', '2-1', '7-5', '5-6', '5-4', '1-6', '2-7', '2-3', '3-4', '1-5']), weights: [0, 1, 1, 2, 2, 3, 3, 3, 4, 4],
      /* slides 46–54: each step names a cut (U) or a cycle and the edge it colors */
      script: [
        { slide: '8L46', rule: 'blue', U: ['2', '3'], edge: ['1', '2'] },
        { slide: '8L47', rule: 'red', cycle: ['7', '5', '4'], edge: ['4', '5'] },
        { slide: '8L48', rule: 'blue', U: ['3', '5', '6'], edge: ['5', '7'] },
        { slide: '8L49', rule: 'red', cycle: ['1', '2', '7', '5'], edge: ['1', '5'] },
        { slide: '8L50', rule: 'red', cycle: ['1', '2', '7', '5', '6'], edge: ['2', '7'] },
        { slide: '8L51', rule: 'blue', U: ['4'], edge: ['4', '7'] },
        { slide: '8L52', rule: 'blue', U: ['6'], edge: ['5', '6'] },
        { slide: '8L53', rule: 'blue', U: ['3'], edge: ['2', '3'] },
        { slide: '8L54', rule: 'blue', U: ['1', '2', '3'], edge: ['1', '6'] },
      ],
      /* 8L55: the final MST; (3,4) stays black */
      final: { blue: pairs(['1-2', '5-7', '4-7', '5-6', '2-3', '1-6']), red: pairs(['4-5', '1-5', '2-7']), black: pairs(['3-4']) },
      /* 8L74–8L82: Kruskal takes (T) or rejects (F) each edge of the sorted list */
      kruskal: [true, true, true, true, false, true, false, true, false, false] },
    '8R44': { title: 'The recitation graph (slide 44, letters added)', directed: false, nodes: nodes('A,180,30 B,320,30 C,40,145 D,180,145 E,320,145 F,180,260 G,320,260 H,460,260'),
      edges: pairs(['A-B', 'A-E', 'B-E', 'A-C', 'D-E', 'D-F', 'C-F', 'F-G', 'G-H']), weights: [11, 12, 3, 7, 5, 1, 9, 15, 4],
      /* 8R45–8R53: 1, 3, 4, 5, 7, 9 blue, 11 and 12 red, 15 blue */
      kruskalWeights: [1, 3, 4, 5, 7, 9, 11, 12, 15], kruskal: [true, true, true, true, true, true, false, false, true] },
  });

  /* Week 9 */
  const w = s => s.split(' ');
  const kruskalNodes = '1,80,63 2,270,30 3,460,88 7,250,137 6,40,211 5,250,260 4,432,211';
  const kruskalEdges = ['7-4', '2-1', '7-5', '5-6', '5-4', '1-6', '2-7', '2-3', '3-4', '1-5'], kruskalWeights = [0, 1, 1, 2, 2, 3, 3, 3, 4, 4];
  Object.assign(G, {
    /* prefer = the name that stays when two sets of equal size are united, as 9L27 draws the sets
       (7 for {7,4}, 1 for {2,1}); primPrefer = the tied edge / vertex Prim takes on 9L37 */
    '9L8': { title: 'The lecture graph (slide 8)', directed: false, nodes: nodes(kruskalNodes), edges: pairs(kruskalEdges), weights: kruskalWeights, prefer: ['7', '1'], start: '1', primEdge: ['2', '7'] },
    /* the same graph with some edges yellow: the coloring is added, no slide has it */
    '9L8y': { title: 'The lecture graph, some edges yellow (added)', directed: false, nodes: nodes(kruskalNodes), edges: pairs(kruskalEdges), weights: kruskalWeights, yellow: pairs(['2-7', '5-6', '3-4', '1-5']) },
    '9R7': { title: 'The recitation graph (slide 7)', directed: false, nodes: nodes('d,180,30 c,320,30 e,40,145 a,180,145 b,320,145 f,180,260 g,320,260 h,460,260'),
      edges: pairs(['d-c', 'd-b', 'c-b', 'e-d', 'a-b', 'a-f', 'e-f', 'f-g', 'g-h']), weights: [11, 12, 3, 7, 5, 1, 9, 15, 4], prefer: ['a', 'b', 'g', 'd'], start: 'e',
      /* 9R8–9R18: the sets after each edge of the sorted list */
      slideSets: ['af b c d e g h', 'af bc d e g h', 'af bc gh d e', 'abcf gh d e', 'abcf gh de', 'abcdef gh', 'abcdef gh', 'abcdef gh', 'abcdefgh'] },
    '9R20': { title: 'The example graph (slide 20)', directed: false, nodes: nodes('1,150,60 2,370,145 3,220,245'), edges: pairs(['1-2', '1-3', '2-3']), weights: [1, 1, 1], yellow: pairs(['1-2', '2-3']) },
    '9R36': { title: 'The example of slide 36', directed: false, nodes: nodes('a,250,50 b,120,240 c,380,240'), edges: pairs(['a-b', 'a-c', 'b-c']), weights: [3, 5, 8], weights2: [1, 9, 10] },
    '9L11': { title: 'The sets of slides 11–13', sets: [['5', '3 5 7'], ['8', '4 2 8'], ['9', '9'], ['1', '1 6']].map(([name, m]) => ({ name, members: w(m) })) },
    /* The mazes of 9L16–9L26: `open` = the inner walls missing on the slide, read off the drawing */
    '9L18': { title: 'The maze with a cycle (slide 18)', rows: 6, cols: 6, open: w('1,2 2,8 7,8 7,13 8,9 8,14 9,15 11,17 13,19 14,20 15,16 15,21 20,26 21,22 22,23 23,29 24,30 26,27 26,32 29,30 29,35 32,33 33,34 34,35 35,36') },
    '9L19': { title: 'A good solution (slide 19)', rows: 6, cols: 6, open: w('1,2 2,8 3,4 4,5 5,6 6,12 7,8 7,13 8,9 9,10 10,11 11,17 12,18 13,19 14,15 14,20 15,16 15,21 16,17 18,24 20,26 22,23 23,29 24,30 25,31 26,27 27,28 27,33 29,30 29,35 31,32 32,33 33,34 34,35 35,36') },
    '9L23': { title: 'From slide 23', rows: 6, cols: 6, names: w('7 17 20 16 34'), open: w('7,13 33,34 14,20 7,8 34,35 15,16 11,17 13,19 35,36 8,9 20,26 2,8 32,33 29,35 1,2 15,21 29,30 26,27 24,30 23,29 22,23'),
      /* `open` is listed in an order whose unions give the slide's names.
         (8,14) and (19,20) are the slides' picks; the order of the rest is added. It ends at 9L26. */
      order: w('8,14 19,20 3,9 9,10 25,31 4,5 10,11 16,17 14,15 12,18 21,22 6,12 18,24 17,18 25,26 31,32 5,6 27,28'),
      end: w('1,2 2,8 3,9 4,5 5,6 6,12 7,8 7,13 8,9 8,14 9,10 10,11 11,17 12,18 13,19 14,20 15,16 15,21 16,17 18,24 20,26 21,22 22,23 23,29 24,30 25,26 25,31 26,27 27,28 29,30 29,35 32,33 33,34 34,35 35,36') },
    /* From all 60 walls (9L21) to 9L23, in an added order, then as above */
    '9L21': { title: 'From the start, slide 21 (added order)', rows: 6, cols: 6, names: w('7 17 20 16 34'), open: [],
      order: w('7,13 33,34 14,20 7,8 34,35 15,16 11,17 13,19 35,36 8,9 20,26 2,8 32,33 29,35 1,2 15,21 1,7 29,30 26,27 24,30 23,29 22,23 8,14 19,20 3,9 9,10 25,31 4,5 10,11 16,17 14,15 12,18 21,22 6,12 18,24 17,18 25,26 31,32 5,6 27,28') },
  });

  /* Exercises 1 and 7: the tree DFS produced, and the candidates the slide offers.
     Each tree is drawn with the slide's layout. Which candidates are possible is computed. */
  const treeQuestions = {
    ex1: {
      title: 'Which of these can DFS(e) output?', slide: '3R31', givenRoot: 'a', newRoot: 'e',
      given: { nodes: nodes('a,150,30 d,70,110 b,230,110 e,170,200 c,290,200'), edges: pairs(['a-d', 'a-b', 'b-e', 'b-c']) },
      candidates: [
        { name: 'Left tree', layout: nodes('e,70,30 a,150,100 d,70,190 b,230,190 c,290,265'), edges: pairs(['e-a', 'a-d', 'a-b', 'b-c']) },
        { name: 'Middle tree', layout: nodes('e,70,30 b,150,100 d,70,190 a,230,190 c,290,265'), edges: pairs(['e-b', 'b-d', 'b-a', 'a-c']) },
        { name: 'Right tree', layout: nodes('e,70,30 d,150,100 a,70,190 b,230,190 c,290,265'), edges: pairs(['e-d', 'd-a', 'd-b', 'b-c']) },
      ],
    },
    ex7: {
      title: 'Which of these can DFS(b) output?', slide: '3R44', givenRoot: 'a', newRoot: 'b',
      given: { nodes: nodes('a,150,30 e,60,110 b,240,110 c,200,190 d,290,265'), edges: pairs(['a-e', 'a-b', 'b-c', 'c-d']) },
      candidates: [
        { name: 'Figure 2', layout: nodes('b,40,30 a,110,85 e,180,145 d,250,205 c,320,265'), edges: pairs(['b-a', 'a-e', 'e-d', 'd-c']) },
        { name: 'Figure 3', layout: nodes('b,40,30 c,110,85 d,180,145 e,250,205 a,320,265'), edges: pairs(['b-c', 'c-d', 'd-e', 'e-a']) },
        { name: 'Figure 4', layout: nodes('b,40,30 d,110,85 c,180,145 a,250,205 e,320,265'), edges: pairs(['b-d', 'd-c', 'c-a', 'a-e']) },
      ],
    },
  };
  /* The edges of G(σ,n) are computed from the rule on slide 2L28, not typed in */
  function deBruijnRecord(sigma, n) {
    const { edges } = L.deBruijnGraph(sigma, n);
    return { edges: edges.map(e => [e.from, e.to]), words: edges.map(e => e.word) };
  }

  const gvOf = (box, g, extra = {}) => {
    box.innerHTML = '';
    return GraphView.create(box, Object.assign({
      nodes: g.nodes.map(([id, x, y]) => ({ id, x, y, label: id })),
      edges: edgeObjs(g.edges, '>'), width: 500, height: 290, r: 22, directed: g.directed, ariaLabel: g.title,
    }, extra));
  };
  const presetSelect = (keys, onChange) => {
    const label = document.createElement('label');
    label.className = 'algo-field';
    label.innerHTML = `Graph <select>${keys.map(k => `<option value="${k}">${G[k].title}</option>`).join('')}</select>`;
    label.querySelector('select').addEventListener('change', e => onChange(e.target.value));
    return label;
  };

  /* ------------------------------------------------------------------------
     1. Build your own order (slides 57-58)
     ------------------------------------------------------------------------ */
  function order(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: build a topological sort</p>
      <p class="ex-hint">Drag the vertices into a line, or focus one and use ← and →. Every arrow must point right.</p>
      <div class="ex-controls" data-c></div>
      <div class="ord-stage"><svg class="ord-arcs" aria-hidden="true"></svg><div class="ord-row"></div></div>
      <div class="ex-msg" aria-live="polite"></div>
      <div class="ord-found"></div></div>`;
    const c = host.querySelector('[data-c]'), stage = host.querySelector('.ord-stage'), row = host.querySelector('.ord-row'),
      svg = host.querySelector('.ord-arcs'), msg = host.querySelector('.ex-msg'), foundBox = host.querySelector('.ord-found');
    const NS = 'http://www.w3.org/2000/svg';
    let g, seq, tokens = {}, arcs = [], found = new Set(), total = 0, until = 0, drag = null, raf = null;

    function draw() {
      const s = stage.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${s.width} ${s.height}`);
      const pos = Object.fromEntries(seq.map((v, i) => [v, i]));
      arcs.forEach(a => {
        const u = tokens[a.u].getBoundingClientRect(), v = tokens[a.v].getBoundingClientRect();
        const base = Math.min(u.top, v.top) - s.top - 3;
        const x1 = u.left - s.left + u.width / 2 + 7, x2 = v.left - s.left + v.width / 2 - 7;
        const h = Math.min(base - 8, 22 + Math.abs(x1 - x2) * .42);
        a.path.setAttribute('d', `M${x1},${base} C${x1},${base - h} ${x2},${base - h} ${x2},${base}`);
        a.head.setAttribute('d', `M${x2},${base + 1} l-5,-9 l10,0 Z`);
        const bad = pos[a.u] > pos[a.v];
        a.g.classList.toggle('left', bad);
      });
    }
    function kick(ms = 460) {
      until = Math.max(until, performance.now() + ms);
      if (raf) return;
      const loop = () => {
        draw();
        if (drag || performance.now() < until) raf = requestAnimationFrame(loop); else raf = null;
      };
      raf = requestAnimationFrame(loop);
    }
    function reorder(mutate, exclude) {
      const first = {};
      seq.forEach(v => { first[v] = tokens[v].getBoundingClientRect(); });
      mutate();
      seq.forEach(v => row.appendChild(tokens[v]));
      seq.forEach(v => {
        if (v === exclude) return;
        const r = tokens[v].getBoundingClientRect(), dx = first[v].left - r.left;
        if (dx) anim(tokens[v], [{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.3,.7,.2,1)' });
      });
      kick();
    }
    function verdict(moved) {
      const left = L.leftEdges(seq, g.edges);
      const prefix = moved ? `You moved ${moved}. ` : '';
      if (!total) {
        const [u, v] = left[0];
        say(msg, `${prefix}Arrow ${u} → ${v} points left. This graph has a cycle, so no order can make every arrow point right.`, 'fail');
        return;
      }
      if (left.length) {
        const [u, v] = left[0];
        say(msg, `${prefix}Not valid yet: arrow ${u} → ${v} points left, because ${v} comes before ${u}.${left.length > 1 ? ` ${left.length} arrows point left in total.` : ''}`, 'fail');
        return;
      }
      const key = seq.join(' ');
      const isNew = !found.has(key);
      found.add(key);
      say(msg, `${prefix}Valid: every arrow points right. ${seq.join(', ')} is a topological sort.`, 'ok');
      if (isNew) {
        const chip = document.createElement('span');
        chip.className = 'chip'; chip.textContent = seq.join(' ');
        foundBox.querySelector('.found-list').appendChild(chip);
        pop(chip);
      }
      foundBox.querySelector('.found-n').textContent = `Valid orders you found: ${found.size} of ${total}`;
    }
    function load(key) {
      g = G[key]; seq = g.start.slice(); total = L.countTopoOrders(g.nodes.map(n => n[0]), g.edges); found = new Set();
      row.innerHTML = ''; svg.innerHTML = ''; tokens = {}; arcs = [];
      foundBox.innerHTML = total ? `<span class="found-n">Valid orders you found: 0 of ${total}</span><span class="found-list"></span>` : '';
      seq.forEach(v => {
        const t = document.createElement('button');
        t.type = 'button'; t.className = 'ord-token'; t.textContent = v; t.setAttribute('aria-label', `Vertex ${v}`);
        tokens[v] = t; row.appendChild(t);
        t.addEventListener('pointerdown', e => {
          drag = { v, grab: e.clientX - t.getBoundingClientRect().left };
          t.setPointerCapture(e.pointerId); t.classList.add('dragging'); kick();
        });
        t.addEventListener('pointermove', e => {
          if (!drag || drag.v !== v) return;
          const home = () => { t.style.transform = ''; const r = t.getBoundingClientRect(); return r; };
          let h = home();
          const dx = e.clientX - drag.grab - h.left;
          const centre = h.left + dx + h.width / 2;
          const i = seq.indexOf(v);
          const nb = dx > 0 ? seq[i + 1] : seq[i - 1];
          if (nb) {
            const n = tokens[nb].getBoundingClientRect();
            if (Math.abs(centre - (n.left + n.width / 2)) < n.width * .45 || (dx > 0 ? centre > n.left + n.width / 2 : centre < n.left + n.width / 2)) {
              reorder(() => { seq.splice(i, 1); seq.splice(dx > 0 ? i + 1 : i - 1, 0, v); }, v);
              h = home();
              drag.moved = true;
            }
          }
          t.style.transform = `translateX(${e.clientX - drag.grab - h.left}px)`;
        });
        const end = () => {
          if (!drag || drag.v !== v) return;
          const r = t.getBoundingClientRect(), moved = drag.moved;
          drag = null; t.classList.remove('dragging'); t.style.transform = '';
          const h = t.getBoundingClientRect();
          anim(t, [{ transform: `translateX(${r.left - h.left}px)` }, { transform: 'none' }], { duration: 220, easing: 'ease-out' });
          kick(); if (moved) verdict(v);
        };
        t.addEventListener('pointerup', end);
        t.addEventListener('pointercancel', end);
        t.addEventListener('keydown', e => {
          const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          const i = seq.indexOf(v), j = i + d;
          if (j < 0 || j >= seq.length) return;
          reorder(() => { seq.splice(i, 1); seq.splice(j, 0, v); });
          t.focus(); verdict(v);
        });
      });
      arcs = g.edges.map(([u, v]) => {
        const a = document.createElementNS(NS, 'g'); a.setAttribute('class', 'ord-arc');
        const path = document.createElementNS(NS, 'path'), head = document.createElementNS(NS, 'path');
        path.setAttribute('class', 'shaft'); head.setAttribute('class', 'head');
        a.appendChild(path); a.appendChild(head); svg.appendChild(a);
        return { u, v, g: a, path, head };
      });
      draw(); kick(); verdict();
    }
    c.appendChild(presetSelect(['L56', 'R33', 'L61'], load));
    const shuffle = document.createElement('button');
    shuffle.type = 'button'; shuffle.className = 'ex-btn'; shuffle.textContent = 'Shuffle';
    shuffle.addEventListener('click', () => {
      reorder(() => { for (let i = seq.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [seq[i], seq[j]] = [seq[j], seq[i]]; } });
      verdict();
    });
    c.appendChild(shuffle);
    load('L56');
    window.addEventListener('resize', () => draw());
  }

  /* ------------------------------------------------------------------------
     2. Run topo-sort by hand (slides 62-71)
     ------------------------------------------------------------------------ */
  function byHand(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: run the algorithm by hand</p>
      <p class="ex-hint">Click a source to delete it. If you get stuck, press the button that says so.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div>
      <p class="strip-name">Output</p><div class="strip out" data-out></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), outBox = host.querySelector('[data-out]');
    let g, gv, out = [], ids = [], timer = null, finished = false;

    const remaining = () => ids.filter(v => !out.includes(v));
    function paint() {
      const rem = new Set(remaining());
      ids.forEach(v => gv.setNodeState(v, rem.has(v) ? '' : 'gone'));
      g.edges.forEach(([a, b]) => gv.setEdgeState(`${a}>${b}`, rem.has(a) ? '' : 'gone'));
    }
    function load(key) {
      g = G[key]; ids = g.nodes.map(n => n[0]); out = []; finished = false;
      gv = gvOf(box, g); outBox.innerHTML = ''; paint();
      say(msg, 'Start with a vertex that has no incoming edges.');
    }
    function finishCheck() {
      if (!remaining().length) {
        finished = true;
        say(msg, `The graph is empty. Output: ${out.join(', ')}. That is a valid topological sort.`, 'ok');
      }
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n || finished) return;
      const v = n.dataset.id;
      if (out.includes(v)) { say(msg, `${v} was already deleted.`); return; }
      clearTimeout(timer);
      const rem = remaining();
      const inc = g.edges.filter(([a, b]) => b === v && rem.includes(a));
      paint();
      if (inc.length) {
        inc.forEach(([a, b]) => gv.setEdgeState(`${a}>${b}`, 'blocked'));
        shake(n);
        say(msg, `${v} is not a source: ${inc.map(x => `the edge from ${x[0]}`).join(' and ')} still ${inc.length > 1 ? 'enter' : 'enters'} it.`, 'fail');
        timer = setTimeout(paint, 1300);
        return;
      }
      const rect = gv.nodeEl(v).getBoundingClientRect();
      const del = g.edges.filter(([a]) => a === v);
      out.push(v); paint();
      const t = document.createElement('span');
      t.className = 'token in-out'; t.textContent = v; outBox.appendChild(t); flyFrom(t, rect);
      say(msg, `Deleted ${v}${del.length ? ` and its outgoing edges to ${del.map(x => x[1]).join(', ')}` : ''}. ${v} is number ${out.length} in the output.`);
      finishCheck();
    });
    c.appendChild(presetSelect(['L56', 'R33', 'L61', 'L63'], load));
    const stuck = document.createElement('button');
    stuck.type = 'button'; stuck.className = 'ex-btn'; stuck.textContent = 'No source left';
    stuck.addEventListener('click', () => {
      if (finished) return;
      clearTimeout(timer); paint();
      const rem = remaining();
      const src = L.sources(rem, g.edges);
      if (src.length) {
        src.forEach(v => { gv.setNodeState(v, 'ready'); pop(gv.nodeEl(v)); });
        say(msg, `Not yet: ${src.join(', ')} ${src.length > 1 ? 'have' : 'has'} no incoming edges.`, 'fail');
        timer = setTimeout(paint, 1300);
        return;
      }
      finished = true;
      const cyc = L.findCycle(rem, g.edges);
      for (let i = 0; i + 1 < cyc.length; i++) gv.setEdgeState(`${cyc[i]}>${cyc[i + 1]}`, 'active');
      cyc.forEach(v => gv.setNodeState(v, 'target'));
      say(msg, `Correct. Every remaining vertex has an incoming edge, so the graph includes a cycle (${cyc.join(' → ')}) and a topological sort is not possible.`, 'ok');
    });
    const undo = document.createElement('button');
    undo.type = 'button'; undo.className = 'ex-btn'; undo.textContent = 'Undo';
    undo.addEventListener('click', () => {
      if (!out.length) return;
      clearTimeout(timer);
      const v = out.pop(); finished = false;
      outBox.lastChild.remove(); paint(); pop(gv.nodeEl(v));
      say(msg, `Put ${v} and its outgoing edges back.`);
    });
    const restart = document.createElement('button');
    restart.type = 'button'; restart.className = 'ex-btn'; restart.textContent = 'Restart';
    restart.addEventListener('click', () => load(c.querySelector('select').value));
    c.append(stuck, undo, restart);
    load('L56');
  }

  /* ------------------------------------------------------------------------
     3. Handshaking counter (slides 44-49)
     ------------------------------------------------------------------------ */
  function handshake(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: watch the degrees add up</p>
      <p class="ex-hint">Click one vertex and then another to add an edge. Click the same vertex twice for a self-loop. Click an edge to remove it.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="deg-table"></div>
      <div class="deg-eq"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), table = host.querySelector('.deg-table'),
      eq = host.querySelector('.deg-eq'), msg = host.querySelector('.ex-msg');
    const base = G.L45;
    const ids = base.nodes.map(n => n[0]);
    let edges = [], uid = 0, first = null, gv, directed = false;

    const counts = () => {
      const deg = {}, ind = {}, outd = {};
      ids.forEach(v => { deg[v] = ind[v] = outd[v] = 0; });
      edges.forEach(e => { deg[e.from] += 1; deg[e.to] += 1; outd[e.from] += 1; ind[e.to] += 1; });
      return { deg, ind, outd };
    };
    function draw(prev, changed = []) {
      box.innerHTML = '';
      const list = GraphView.autoBend(edges.map(e => ({ ...e })));
      gv = GraphView.create(box, { nodes: base.nodes.map(([id, x, y]) => ({ id, x, y, label: id })), edges: list, width: 500, height: 290, r: 22, directed, ariaLabel: 'Graph you are building' });
      if (first) gv.setNodeState(first, 'cur');
      const { deg, ind, outd } = counts();
      const m = edges.length;
      const rows = directed
        ? [['in-degree', ind], ['out-degree', outd]]
        : [['deg', deg]];
      table.innerHTML = `<div class="deg-row head"><span></span>${ids.map(v => `<span>${v}</span>`).join('')}<span>Sum</span></div>` +
        rows.map(([name, map]) => `<div class="deg-row" data-row="${name}"><span class="deg-name">${name}</span>${ids.map(v => `<span class="deg-cell" data-v="${v}">${map[v]}</span>`).join('')}<span class="deg-sum">${ids.reduce((s, v) => s + map[v], 0)}</span></div>`).join('');
      const terms = map => ids.map(v => map[v]).join(' + ');
      eq.innerHTML = directed
        ? `<span>Σ in-deg = ${terms(ind)} = <b>${m}</b></span><span>Σ out-deg = ${terms(outd)} = <b>${m}</b></span><span>m = <b>${m}</b></span>`
        : `<span>Σ deg = ${terms(deg)} = <b>${2 * m}</b></span><span>2 · m = 2 · ${m} = <b>${2 * m}</b></span>`;
      changed.forEach(v => table.querySelectorAll(`.deg-cell[data-v="${v}"]`).forEach(pop));
      if (changed.length) eq.querySelectorAll('b').forEach(pop);
    }
    function floatText(v, text) {
      if (reduced()) return;
      const n = base.nodes.find(x => x[0] === v);
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('class', 'floater'); t.setAttribute('x', n[1]); t.setAttribute('y', n[2] - 28);
      t.textContent = text; gv.svg.appendChild(t);
      t.animate([{ transform: 'translateY(8px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1, offset: .3 }, { transform: 'translateY(-16px)', opacity: 0 }], { duration: 1000 }).onfinish = () => t.remove();
    }
    function drawIn(id) {
      const shaft = gv.edgeEl(id).querySelector('line:not(.hit), path.curve');
      if (reduced() || !shaft || !shaft.getTotalLength) return;
      const len = shaft.getTotalLength();
      shaft.animate([{ strokeDasharray: `${len}`, strokeDashoffset: len }, { strokeDasharray: `${len}`, strokeDashoffset: 0 }], { duration: 380, easing: 'ease-out' });
    }
    function addEdge(a, b) {
      const id = `e${uid++}`;
      edges.push({ id, from: a, to: b });
      first = null;
      draw(null, [a, b]);
      drawIn(id);
      if (a === b) {
        floatText(a, directed ? '+1 in, +1 out' : '+2');
        say(msg, directed ? `Added a self-loop at ${a}. It adds 1 to the in-degree and 1 to the out-degree of ${a}.` : `Added a self-loop at ${a}. Both of its ends touch ${a}, so deg(${a}) goes up by 2.`);
      } else if (directed) {
        floatText(a, '+1 out'); floatText(b, '+1 in');
        say(msg, `Added the edge ${a} → ${b}. The out-degree of ${a} and the in-degree of ${b} each go up by 1, so each sum grows by 1.`);
      } else {
        floatText(a, '+1'); floatText(b, '+1');
        say(msg, `Added the edge (${a},${b}). deg(${a}) and deg(${b}) each go up by 1, so the sum grows by 2.`);
      }
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (n) {
        const v = n.dataset.id;
        if (first === null) { first = v; gv.setNodeState(v, 'cur'); pop(gv.nodeEl(v)); say(msg, `${v} selected. Now click where the edge should end.`); return; }
        addEdge(first, v);
        return;
      }
      const eg = e.target.closest('.edge');
      if (eg) {
        const edge = edges.find(x => x.id === eg.dataset.id);
        edges = edges.filter(x => x !== edge);
        first = null;
        draw(null, [edge.from, edge.to]);
        say(msg, `Removed the edge between ${edge.from} and ${edge.to}. The degrees drop again.`);
      }
    });
    const seg = document.createElement('div');
    seg.className = 'seg small'; seg.innerHTML = '<button type="button" data-d="0" aria-pressed="true">Undirected</button><button type="button" data-d="1" aria-pressed="false">Directed</button>';
    seg.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      directed = b.dataset.d === '1';
      seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      first = null; draw();
      say(msg, directed ? 'Directed: each edge now counts once as outgoing and once as incoming.' : 'Undirected: each edge counts once at each of its two ends.');
    });
    const load = document.createElement('button');
    load.type = 'button'; load.className = 'ex-btn'; load.textContent = 'Load the slide graph';
    load.addEventListener('click', () => {
      edges = base.edges.map(([from, to]) => ({ id: `e${uid++}`, from, to }));
      first = null; draw(null, ids);
      say(msg, `This is the graph from ${directed ? 'slide 47' : 'slide 45'}: ${edges.length} edges.`);
    });
    const clear = document.createElement('button');
    clear.type = 'button'; clear.className = 'ex-btn'; clear.textContent = 'Clear';
    clear.addEventListener('click', () => { edges = []; first = null; draw(null, ids); say(msg, 'All edges removed. Every degree is 0.'); });
    c.append(seg, load, clear);
    draw();
    say(msg, 'Click a vertex to begin.');
  }

  /* ------------------------------------------------------------------------
     4. Fill the representation (slides 51-54)
     ------------------------------------------------------------------------ */
  function represent(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: fill in the representation</p>
      <p class="ex-hint" data-hint></p>
      <div class="ex-controls" data-c></div>
      <div class="rep-grid"><div class="ex-graph"></div><div class="rep-panel"></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), panel = host.querySelector('.rep-panel'),
      msg = host.querySelector('.ex-msg'), hint = host.querySelector('[data-hint]');
    let g, gv, ids, view = 'matrix', filled, listRows, activeRow, wrong = 0;
    const hasEdge = (a, b) => g.edges.some(([x, y]) => (x === a && y === b) || (!g.directed && x === b && y === a));
    const edgeId = (a, b) => (g.edges.some(([x, y]) => x === a && y === b) ? `${a}>${b}` : `${b}>${a}`);
    const flashEdge = (a, b) => {
      gv.highlight({ nodes: [a, b], edges: [edgeId(a, b)] });
      setTimeout(() => gv.highlight(), 800);
    };
    const need = () => ids.flatMap(a => ids.filter(b => hasEdge(a, b)).map(b => `${a}|${b}`));

    function buildMatrix() {
      hint.textContent = 'Click every cell that should hold a 1. Hover a cell to see which pair it stands for.';
      filled = new Set();
      panel.innerHTML = `<div class="mx" style="grid-template-columns: repeat(${ids.length + 1}, minmax(0, 1fr))"><span></span>${ids.map(v => `<span class="mx-h">${v}</span>`).join('')}` +
        ids.map(a => `<span class="mx-h">${a}</span>` + ids.map(b => `<button type="button" class="mx-c ${a === b ? 'diag' : ''}" data-a="${a}" data-b="${b}" aria-label="M(${a},${b})"></button>`).join('')).join('') + '</div>';
    }
    function setCell(a, b) {
      const cell = panel.querySelector(`.mx-c[data-a="${a}"][data-b="${b}"]`);
      cell.textContent = '1'; cell.classList.add('one'); pop(cell);
      filled.add(`${a}|${b}`);
    }
    function matrixDone() {
      if (need().every(k => filled.has(k))) {
        panel.querySelectorAll('.mx-c:not(.one)').forEach((x, i) => {
          x.textContent = '0'; x.classList.add('zero');
          anim(x, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: i * 12, fill: 'backwards' });
        });
        say(msg, `Complete, with ${wrong} wrong ${wrong === 1 ? 'click' : 'clicks'}. Every other cell is 0. The matrix uses |V|² = ${ids.length * ids.length} cells, however few edges there are.${g.directed ? '' : ' It is symmetric, because (v,w) and (w,v) are the same edge.'}`, 'ok');
      }
    }
    function buildList() {
      hint.textContent = 'Pick a row, then click the neighbors of that vertex in the graph. Any order inside a list is fine.';
      listRows = Object.fromEntries(ids.map(v => [v, []]));
      activeRow = ids[0];
      panel.innerHTML = ids.map(v => `<div class="lst-row" data-v="${v}"><button type="button" class="lst-head">${v}</button><span class="lst-cells"></span><span class="lst-null">null</span></div>`).join('');
      markRow();
    }
    function markRow() {
      panel.querySelectorAll('.lst-row').forEach(r => r.classList.toggle('active', r.dataset.v === activeRow));
    }
    const listDone = v => ids.filter(b => hasEdge(v, b)).length === listRows[v].length;
    function clickList(b) {
      const a = activeRow;
      if (!a) return;
      const row = panel.querySelector(`.lst-row[data-v="${a}"]`);
      if (a === b && !hasEdge(a, b)) { shake(row); say(msg, `There is no edge from ${a} to itself.`, 'fail'); wrong += 1; return; }
      if (listRows[a].includes(b)) { shake(row); say(msg, `${b} is already in the list of ${a}.`, 'fail'); return; }
      if (!hasEdge(a, b)) { shake(gv.nodeEl(b)); wrong += 1; say(msg, `(${a}, ${b}) is not an edge${g.directed ? `: the direction matters in a digraph` : ''}, so ${b} does not belong in L(${a}).`, 'fail'); return; }
      listRows[a].push(b);
      const rect = gv.nodeEl(b).getBoundingClientRect();
      const cell = document.createElement('span');
      cell.className = 'cell'; cell.textContent = b;
      const link = document.createElement('span');
      link.className = 'link'; link.textContent = '→';
      row.querySelector('.lst-cells').append(cell, link);
      flyFrom(cell, rect); flashEdge(a, b);
      say(msg, `(${a}, ${b}) is an edge, so ${b} joins L(${a}).`);
      if (listDone(a)) {
        const next = ids.find(v => !listDone(v));
        activeRow = next || null; markRow();
        if (!next) {
          const m = g.edges.length, cells = Object.values(listRows).flat().length;
          say(msg, `Complete, with ${wrong} wrong ${wrong === 1 ? 'click' : 'clicks'}. The lists hold ${cells} cells for ${m} edges: ${g.directed ? 'one per edge' : 'two per edge, since each edge appears in both lists'}. Space = a|V| + ${g.directed ? '' : '2'}b|E|.`, 'ok');
        }
      }
    }
    function load(key) {
      g = G[key]; ids = g.nodes.map(n => n[0]); wrong = 0;
      gv = gvOf(box, g);
      if (view === 'matrix') buildMatrix(); else buildList();
      say(msg, g.directed ? 'In this digraph, M(v,w) = 1 only when the arrow goes from v to w.' : 'This graph is undirected, so each edge appears twice.');
    }
    panel.addEventListener('click', e => {
      const head = e.target.closest('.lst-head');
      if (head) { activeRow = head.parentElement.dataset.v; markRow(); pop(head); return; }
      const cell = e.target.closest('.mx-c');
      if (!cell || cell.classList.contains('one') || cell.classList.contains('zero')) return;
      const { a, b } = cell.dataset;
      if (!hasEdge(a, b)) {
        wrong += 1; shake(cell); cell.classList.add('wrong'); setTimeout(() => cell.classList.remove('wrong'), 500);
        say(msg, `M(${a},${b}) stays 0: (${a}, ${b}) is not an edge.${g.directed && hasEdge(b, a) ? ` The edge goes the other way, from ${b} to ${a}.` : ''}`, 'fail');
        return;
      }
      setCell(a, b); flashEdge(a, b);
      if (!g.directed) {
        setTimeout(() => { setCell(b, a); matrixDone(); }, 220);
        say(msg, `(${a}, ${b}) is an edge. In an undirected graph (${a}, ${b}) = (${b}, ${a}), so M(${b},${a}) becomes 1 too.`);
      } else {
        say(msg, `(${a}, ${b}) is an edge, so M(${a},${b}) = 1.`);
        matrixDone();
      }
    });
    panel.addEventListener('mouseover', e => {
      const cell = e.target.closest('.mx-c');
      if (cell) gv.highlight({ nodes: [cell.dataset.a, cell.dataset.b] });
    });
    panel.addEventListener('mouseout', e => { if (e.target.closest('.mx-c')) gv.highlight(); });
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (n && view === 'list') clickList(n.dataset.id);
    });
    const sel = presetSelect(['L51', 'L52'], load);
    const seg = document.createElement('div');
    seg.className = 'seg small'; seg.innerHTML = '<button type="button" data-v="matrix" aria-pressed="true">Adjacency matrix</button><button type="button" data-v="list" aria-pressed="false">Adjacency list</button>';
    seg.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      view = b.dataset.v;
      seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      load(c.querySelector('select').value);
    });
    const restart = document.createElement('button');
    restart.type = 'button'; restart.className = 'ex-btn'; restart.textContent = 'Restart';
    restart.addEventListener('click', () => load(c.querySelector('select').value));
    c.append(sel, seg, restart);
    load('L51');
  }

  /* ------------------------------------------------------------------------
     5. Two-color a graph (slides 48 and 20)
     ------------------------------------------------------------------------ */
  function twoColor(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: split the vertices into V₁ and V₂</p>
      <p class="ex-hint">Click a vertex to color it. Every edge must join two different colors.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let g, gv, ids, color = {}, closed = false;
    function paint() {
      ids.forEach(v => gv.setNodeState(v, color[v] ? `c${color[v]}` : ''));
      const bad = g.edges.filter(([a, b]) => color[a] && color[a] === color[b]);
      g.edges.forEach(([a, b]) => gv.setEdgeState(`${a}>${b}`, bad.some(x => x[0] === a && x[1] === b) ? 'blocked' : ''));
      return bad;
    }
    function load(key) {
      g = G[key]; ids = g.nodes.map(n => n[0]); color = {}; closed = false;
      gv = gvOf(box, g); paint();
      say(msg, 'Color each vertex, or press "Impossible" if no split exists.');
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n || closed) return;
      const v = n.dataset.id;
      color[v] = ((color[v] || 0) + 1) % 3;
      pop(n);
      const bad = paint();
      if (bad.length) {
        const [a, b] = bad[0];
        bad.forEach(([x, y]) => pop(gv.edgeEl(`${x}>${y}`)));
        say(msg, `Edge (${a},${b}) joins two vertices of the same color, so this split is not bipartite.`, 'fail');
      } else if (ids.every(x => color[x])) {
        const V1 = ids.filter(x => color[x] === 1), V2 = ids.filter(x => color[x] === 2);
        say(msg, `Every edge joins V₁ = {${V1.join(', ')}} to V₂ = {${V2.join(', ')}}. This graph is bipartite.`, 'ok');
      } else {
        say(msg, color[v] ? `${v} is now in V${color[v] === 1 ? '₁' : '₂'}. No edge breaks the rule so far.` : `${v} has no color now.`);
      }
    });
    c.appendChild(presetSelect(['P5', 'C4', 'C5', 'S4', 'K23', 'R20'], load));
    const imp = document.createElement('button');
    imp.type = 'button'; imp.className = 'ex-btn'; imp.textContent = 'Impossible';
    imp.addEventListener('click', () => {
      if (closed) return;
      const r = L.bipartition(ids, g.edges);
      if (r.ok) { say(msg, 'It is possible. Pick one vertex and alternate colors along its edges.', 'fail'); shake(box); return; }
      closed = true; color = {}; paint();
      const cyc = r.oddCycle;
      for (let i = 0; i + 1 < cyc.length; i++) {
        const [a, b] = [cyc[i], cyc[i + 1]];
        gv.setEdgeState(g.edges.some(([x, y]) => x === a && y === b) ? `${a}>${b}` : `${b}>${a}`, 'active');
      }
      cyc.forEach(v => gv.setNodeState(v, 'target'));
      say(msg, `Correct. Going around ${cyc.join(' – ')} the colors would have to alternate, and an odd cycle cannot end on the right color.`, 'ok');
    });
    const clear = document.createElement('button');
    clear.type = 'button'; clear.className = 'ex-btn'; clear.textContent = 'Clear';
    clear.addEventListener('click', () => load(c.querySelector('select').value));
    c.append(imp, clear);
    load('P5');
  }

  /* ------------------------------------------------------------------------
     6. Find the components (slides 18-19)
     ------------------------------------------------------------------------ */
  function components(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: find the components</p>
      <p class="ex-hint">Pick a group, click the vertices that belong in it, then press Check.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let g, gv, ids, group = {}, active = 1, reach, timer = null;
    const paint = () => ids.forEach(v => gv.setNodeState(v, group[v] ? `g${group[v]}` : ''));
    function load(key) {
      g = G[key]; ids = g.nodes.map(n => n[0]); group = {};
      reach = L.reachability(ids, g.edges, g.directed);
      gv = gvOf(box, g); paint();
      say(msg, g.directed ? 'Vertices belong together only if each can reach the other along directed paths.' : 'Vertices belong together if a path connects them.');
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n) return;
      clearTimeout(timer); paint();
      const v = n.dataset.id;
      if (group[v] === active) { delete group[v]; say(msg, `${v} removed from group ${active}.`); }
      else { group[v] = active; say(msg, `${v} is now in group ${active}.`); }
      paint(); pop(n);
    });
    const flash = list => {
      list.forEach(v => { gv.setNodeState(v, 'cur'); shake(gv.nodeEl(v)); });
      timer = setTimeout(paint, 1400);
    };
    const palette = document.createElement('div');
    palette.className = 'palette';
    [1, 2, 3, 4].forEach(i => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = `swatch g${i}`; b.textContent = i; b.setAttribute('aria-label', `Group ${i}`);
      b.setAttribute('aria-pressed', String(i === active));
      b.addEventListener('click', () => {
        active = i;
        palette.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        pop(b);
      });
      palette.appendChild(b);
    });
    const check = document.createElement('button');
    check.type = 'button'; check.className = 'ex-btn primary'; check.textContent = 'Check';
    check.addEventListener('click', () => {
      clearTimeout(timer); paint();
      const missing = ids.filter(v => !group[v]);
      if (missing.length) { flash(missing); say(msg, `${missing.join(', ')} ${missing.length > 1 ? 'are' : 'is'} not in any group yet.`, 'fail'); return; }
      for (const u of ids) for (const v of ids) {
        if (u === v) continue;
        if (group[u] === group[v] && !reach[u][v]) {
          flash([u, v]);
          say(msg, `${u} and ${v} are in the same group, but there is no ${g.directed ? 'directed ' : ''}path from ${u} to ${v}.`, 'fail');
          return;
        }
        if (group[u] !== group[v] && reach[u][v] && reach[v][u]) {
          flash([u, v]);
          say(msg, `${u} and ${v} can reach each other, so they must be in the same group. A component is a maximal set.`, 'fail');
          return;
        }
      }
      const comps = L.components(ids, g.edges, g.directed);
      ids.forEach((v, i) => anim(gv.nodeEl(v), [{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 420, delay: i * 50 }));
      say(msg, `Correct. The ${g.directed ? 'strongly ' : ''}connected components are ${comps.map(x => `{${x.join(', ')}}`).join(', ')}.`, 'ok');
    });
    const clear = document.createElement('button');
    clear.type = 'button'; clear.className = 'ex-btn'; clear.textContent = 'Clear';
    clear.addEventListener('click', () => load(c.querySelector('select').value));
    c.append(presetSelect(['R19', 'R8'], load), palette, check, clear);
    load('R19');
  }


  /* ------------------------------------------------------------------------
     Week 2 helpers: graphs that may have parallel edges and self-loops.
     Each edge gets the id e0, e1, … so two parallel edges stay separate.
     ------------------------------------------------------------------------ */
  const idsOf = g => g.nodes.map(n => n[0]);
  const multiEdges = g => GraphView.autoBend(g.edges.map(([from, to], i) => ({ id: `e${i}`, from, to, loopAngle: g.loops ? g.loops[from] : undefined })));
  const gvMulti = (box, g, extra = {}) => {
    box.innerHTML = '';
    const gv = GraphView.create(box, Object.assign({
      nodes: g.nodes.map(([id, x, y]) => ({ id, x, y, label: id })), edges: multiEdges(g),
      width: 500, height: 290, r: 22, directed: g.directed, ariaLabel: g.title,
    }, extra));
    (g.added || []).forEach(i => { gv.edgeEl(`e${i}`).dataset.extra = '1'; });
    return gv;
  };
  /* Light the edges of a tour up one after another; returns a function that cancels it */
  function playEdges(gv, edgeIndices, state = 'out') {
    const timers = edgeIndices.map((e, i) => setTimeout(() => { gv.setEdgeState(`e${e}`, state); pop(gv.edgeEl(`e${e}`)); }, reduced() ? 0 : i * 130));
    return () => timers.forEach(clearTimeout);
  }
  /* The edge indices along a list of vertices (first unused edge between each pair) */
  function edgesAlong(g, vertices) {
    const used = new Set();
    return vertices.slice(1).map((v, i) => {
      const u = vertices[i];
      const k = g.edges.findIndex(([a, b], j) => !used.has(j) && ((a === u && b === v) || (!g.directed && a === v && b === u)));
      used.add(k);
      return k;
    });
  }
  const verdictButton = (label, onClick) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ex-btn'; b.textContent = label;
    b.addEventListener('click', () => onClick(b));
    return b;
  };

  /* ------------------------------------------------------------------------
     7. Euler cycle, Euler path or neither? (slides 2L15-17)
     ------------------------------------------------------------------------ */
  function eulerClassify(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: cycle, path or neither?</p>
      <p class="ex-hint">Click every vertex of odd degree. Then give your verdict.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-verdicts" data-v></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), verdicts = host.querySelector('[data-v]');
    let g, gv, ids, deg, st, marked, stop = () => {}, done = false;
    function load(key) {
      stop(); g = G[key]; ids = idsOf(g); deg = L.degrees(ids, g.edges); st = L.eulerStatus(ids, g.edges, false);
      marked = new Set(); done = false; gv = gvMulti(box, g);
      verdicts.querySelectorAll('button').forEach(b => b.classList.remove('right', 'wrong'));
      say(msg, 'Count the edge ends at each vertex. A self-loop counts twice.');
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n || done) return;
      const v = n.dataset.id;
      if (deg[v] % 2 === 0) { shake(n); say(msg, `deg(${v}) = ${deg[v]}, which is even, so ${v} stays unmarked.`, 'fail'); return; }
      if (marked.has(v)) { marked.delete(v); gv.setNodeState(v, ''); pop(n); say(msg, `Unmarked ${v}.`); return; }
      marked.add(v); gv.setNodeState(v, 'ready'); pop(n);
      const left = st.odd.length - marked.size;
      say(msg, `deg(${v}) = ${deg[v]}, which is odd. ${left ? `${left} more odd ${left === 1 ? 'vertex' : 'vertices'} to find.` : 'That is every odd vertex. Now give your verdict.'}`, left ? undefined : 'ok');
    });
    const oddText = () => `${st.odd.length} ${st.odd.length === 1 ? 'vertex has' : 'vertices have'} odd degree`;
    const judge = (kind, b) => {
      if (done) return;
      verdicts.querySelectorAll('button').forEach(x => x.classList.remove('right', 'wrong'));
      if (kind !== st.kind) {
        b.classList.add('wrong'); shake(b);
        if (!st.connected) { say(msg, 'Neither: the graph is not connected (apart from isolated vertices), and both an Euler cycle and an Euler path need a connected graph.', 'fail'); return; }
        if (kind === 'cycle') say(msg, `No Euler cycle: ${oddText()} (${st.odd.join(', ')}). A cycle needs every degree even.`, 'fail');
        else if (kind === 'path') say(msg, st.odd.length ? `No Euler path: ${oddText()} (${st.odd.join(', ')}), and a path needs exactly two.` : 'Every degree is even, so there are no two odd endpoints. This graph has an Euler cycle, not a path that is not a cycle.', 'fail');
        else say(msg, st.odd.length ? `One does exist: exactly two vertices (${st.odd.join(', ')}) have odd degree.` : 'One does exist: the graph is connected and every degree is even.', 'fail');
        return;
      }
      done = true; b.classList.add('right'); pop(b);
      st.odd.forEach(v => gv.setNodeState(v, 'ready'));
      if (st.kind === 'none') {
        st.odd.forEach(v => shake(gv.nodeEl(v)));
        say(msg, `Correct: ${oddText()} (${st.odd.join(', ')}), which is more than two, so there is no Euler cycle and no Euler path.`, 'ok');
        return;
      }
      const tour = L.eulerTour(ids, g.edges, false);
      stop = playEdges(gv, tour.edges);
      say(msg, st.kind === 'cycle'
        ? `Correct: connected, with every degree even. Watch one Euler cycle: ${tour.vertices.join(' ')}.`
        : `Correct: exactly ${st.odd.join(' and ')} have odd degree. Watch one Euler path between them: ${tour.vertices.join(' ')}.`, 'ok');
    };
    verdicts.append(verdictButton('Euler cycle', b => judge('cycle', b)), verdictButton('Euler path, no cycle', b => judge('path', b)), verdictButton('Neither', b => judge('none', b)));
    const restart = document.createElement('button');
    restart.type = 'button'; restart.className = 'ex-btn'; restart.textContent = 'Restart';
    restart.addEventListener('click', () => load(c.querySelector('select').value));
    const keys = host.dataset.graphs ? host.dataset.graphs.split(',') : ['2L17', '2L17+', '2L21', '2R5', '2R6', '2L36II'];
    c.append(presetSelect(keys, load), restart);
    load(keys[0]);
  }

  /* ------------------------------------------------------------------------
     8. Trace an Euler cycle by hand (slides 2L19-23). Also reads off a De
        Bruijn sequence (slide 2L34) when the graph carries words.
     ------------------------------------------------------------------------ */
  function traceTool(host, keys, title, hintText) {
    host.innerHTML = `<div class="ex"><p class="ex-title">${title}</p>
      <p class="ex-hint">${hintText}</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div>
      <p class="strip-name">Current walk</p><div class="strip eu-strip" data-sub></div>
      <p class="strip-name">Tour</p><div class="strip eu-strip" data-tour></div>
      <div data-lblock hidden><p class="strip-name">First letters</p><div class="strip eu-strip" data-letters></div></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'),
      subBox = host.querySelector('[data-sub]'), tourBox = host.querySelector('[data-tour]'), lettersBox = host.querySelector('[data-letters]'), lblock = host.querySelector('[data-lblock]');
    let g, gv, ids, used, cur, tour, sub, tourE, subE, insertAt, cycleNo, phase, keyN, tokens;

    const untracedAt = v => g.edges.map((e, i) => i).filter(i => !used.has(i) && (g.edges[i][0] === v || (!g.directed && g.edges[i][1] === v)));
    const left = () => g.edges.length - used.size;
    const label = i => (g.words ? `edge ${g.words[i]}` : `edge (${g.edges[i][0]},${g.edges[i][1]})`);
    function renderTokens() {
      const first = new Map();
      tokens.forEach((el, k) => first.set(k, el.getBoundingClientRect()));
      const live = new Set([...tour, ...sub].map(t => t.key));
      tokens.forEach((el, k) => { if (!live.has(k)) { el.remove(); tokens.delete(k); } });
      const put = (t, target) => {
        let el = tokens.get(t.key);
        if (!el) { el = document.createElement('span'); el.className = `token eu-tok tk${t.cycle % 4}`; el.textContent = t.v; tokens.set(t.key, el); }
        target.appendChild(el);
      };
      tour.forEach(t => put(t, tourBox));
      sub.forEach(t => put(t, subBox));
      [...tour, ...sub].forEach(t => {
        const el = tokens.get(t.key), last = el.getBoundingClientRect();
        const from = first.get(t.key) || gv.nodeEl(t.v).getBoundingClientRect();
        anim(el, [{ transform: `translate(${from.left - last.left}px,${from.top - last.top}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.3,.7,.2,1)' });
      });
    }
    const token = v => ({ key: keyN++, v, cycle: cycleNo });
    function setCur(v) {
      if (cur != null) gv.setNodeState(cur, '');
      cur = v;
      if (v != null) { gv.setNodeState(v, 'cur'); pop(gv.nodeEl(v)); }
    }
    function load(key) {
      g = G[key]; ids = idsOf(g); used = new Set(); tour = []; sub = []; tourE = []; subE = []; cycleNo = 0; phase = 'start'; keyN = 0; insertAt = null; cur = null;
      tokens = new Map(); subBox.innerHTML = ''; tourBox.innerHTML = ''; lettersBox.innerHTML = '';
      lblock.hidden = !g.words;
      gv = gvMulti(box, g, { edgeLabels: !!g.words });
      say(msg, 'Click a vertex to start from.');
    }
    function startWalk(v, text) {
      sub = [token(v)]; subE = []; phase = 'walk'; setCur(v); renderTokens();
      say(msg, text);
    }
    function closeWalk() {
      if (cycleNo === 0 || !tour.length) { tour = sub; tourE = subE; }
      else {
        tour = [...tour.slice(0, insertAt + 1), ...sub.slice(1), ...tour.slice(insertAt + 1)];
        tourE = [...tourE.slice(0, insertAt), ...subE, ...tourE.slice(insertAt)];
      }
      const closedAt = cur;
      sub = []; subE = []; renderTokens();
      if (!left()) {
        phase = 'done'; setCur(null);
        const route = tour.map(t => t.v).join(' ');
        if (!g.words) { say(msg, `Done: all ${g.edges.length} edges are used exactly once. Euler cycle: ${route}.`, 'ok'); return; }
        const seq = tourE.map(i => g.words[i][0]).join('');
        lettersBox.innerHTML = '';
        [...seq].forEach((ch, i) => {
          const t = document.createElement('span');
          t.className = 'token in-out'; t.textContent = ch; lettersBox.appendChild(t);
          anim(t, [{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: i * 90, fill: 'backwards' });
        });
        const ok = L.isDeBruijn(seq, g.sigma, g.n);
        say(msg, `Done: all ${g.edges.length} edges are used. Their first letters are ${seq}. ${ok ? `Read around the circle, every word of length ${g.n} appears exactly once, so this is a De Bruijn sequence.` : 'Something went wrong.'}`, ok ? 'ok' : 'fail');
        return;
      }
      cycleNo += 1; phase = 'pick'; setCur(null);
      say(msg, `Stuck at ${closedAt}, where the walk started, so it is a cycle. ${left()} edges are still untraced. Click a vertex on the tour that has one.`);
    }
    function step(i) {
      const [a, b] = g.edges[i];
      const to = a === cur ? b : a;
      used.add(i); subE.push(i);
      gv.setEdgeState(`e${i}`, `t${cycleNo % 4}`); pop(gv.edgeEl(`e${i}`));
      sub.push(token(to)); setCur(to); renderTokens();
      const more = untracedAt(to).length;
      if (!more) { closeWalk(); return; }
      say(msg, `Traced the ${label(i)}. Now at ${to}, which has ${more} untraced ${more === 1 ? 'edge' : 'edges'}.`);
    }
    function refuse(el, text) { shake(el); say(msg, text, 'fail'); }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node'), eg = e.target.closest('.edge');
      if (phase === 'done') return;
      if (phase === 'start') {
        if (n) startWalk(n.dataset.id, `Start at ${n.dataset.id}. Click an edge that touches it.`);
        else say(msg, 'Click a vertex first, not an edge.', 'fail');
        return;
      }
      if (phase === 'pick') {
        if (!n) { say(msg, 'Click a vertex on the tour, not an edge.', 'fail'); return; }
        const v = n.dataset.id, at = tour.findIndex(t => t.v === v);
        if (at < 0) { refuse(n, `${v} is not on the tour yet. Merging needs a vertex the two cycles share.`); return; }
        if (!untracedAt(v).length) { refuse(n, `${v} is on the tour, but all of its edges are already traced.`); return; }
        insertAt = at;
        startWalk(v, `The new walk starts at ${v}. Click one of its untraced edges.`);
        return;
      }
      let i;
      if (eg) {
        i = +eg.dataset.id.slice(1);
        const [a, b] = g.edges[i];
        if (used.has(i)) { refuse(eg, `The ${label(i)} is already traced. Each edge is used exactly once.`); return; }
        if (g.directed && a !== cur) { refuse(eg, `The ${label(i)} starts at ${a}. Edges must be traced according to their direction, and you are at ${cur}.`); return; }
        if (a !== cur && b !== cur) { refuse(eg, `The ${label(i)} does not touch ${cur}, the vertex you are at.`); return; }
      } else if (n) {
        const v = n.dataset.id;
        i = g.edges.findIndex(([a, b], j) => !used.has(j) && ((a === cur && b === v) || (!g.directed && b === cur && a === v)));
        if (i < 0) { refuse(n, `There is no untraced edge from ${cur} to ${v}.`); return; }
      } else return;
      step(i);
    });
    const restart = document.createElement('button');
    restart.type = 'button'; restart.className = 'ex-btn'; restart.textContent = 'Restart';
    restart.addEventListener('click', () => load(c.querySelector('select').value));
    if (keys.length > 1) c.append(presetSelect(keys, load));
    c.append(restart);
    if (keys.length === 1) { const s = document.createElement('select'); s.hidden = true; s.innerHTML = `<option value="${keys[0]}"></option>`; c.append(s); }
    load(keys[0]);
  }
  const eulerTrace = host => traceTool(host, ['2L21', '2L17+', '2R6', '2R8'], 'Try it: trace an Euler cycle yourself', 'Click a start vertex, then click edges to walk. When you get stuck, start a new walk from a vertex on the tour.');
  const deBruijnTrace = host => traceTool(host, ['2L29'], 'Try it: read off a De Bruijn sequence', 'Trace an Euler cycle along the arrows. When every edge is used, the first letters are collected.');

  /* ------------------------------------------------------------------------
     9. Complete G(σ,n) (slides 2L29-30, "complete in class")
     ------------------------------------------------------------------------ */
  function deBruijnBuild(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: complete the graph</p>
      <p class="ex-hint">Click the vertex an edge starts at, then the vertex it ends at. Click the same vertex twice for a self-loop.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let g, gv, drawn, first, wrong;
    function draw() {
      const shown = { ...g, edges: drawn.map(i => g.edges[i]) };
      box.innerHTML = '';
      const edges = GraphView.autoBend(drawn.map((i, k) => ({ id: `e${k}`, from: g.edges[i][0], to: g.edges[i][1], label: g.words[i], loopAngle: g.loops[g.edges[i][0]] })));
      gv = GraphView.create(box, { nodes: shown.nodes.map(([id, x, y]) => ({ id, x, y, label: id })), edges, width: 500, height: 290, r: 22, directed: true, edgeLabels: true, ariaLabel: g.title });
    }
    function load(key) {
      g = G[key]; drawn = []; first = null; wrong = 0; draw();
      say(msg, `The vertices are the words of length ${g.n - 1}. Add the ${g.edges.length} edges: one for each word of length ${g.n}.`);
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n || drawn.length === g.edges.length) return;
      const v = n.dataset.id;
      if (first === null) { first = v; gv.setNodeState(v, 'cur'); pop(n); say(msg, `An edge from ${v}. Now click where it ends.`); return; }
      const u = first; first = null;
      if (u.slice(1) !== v.slice(0, -1)) {
        wrong += 1; gv.setNodeState(u, ''); shake(n);
        const targets = idsOf(g).filter(w => w.slice(0, -1) === u.slice(1));
        say(msg, `No edge from ${u} to ${v}: the edge b₁…bₙ ends at b₂…bₙ, so from ${u} it can only reach ${targets.join(' or ')}.`, 'fail');
        return;
      }
      const word = u + v.slice(-1);
      const i = g.words.indexOf(word);
      if (drawn.includes(i)) { wrong += 1; gv.setNodeState(u, ''); shake(n); say(msg, `The edge ${word} is already drawn.`, 'fail'); return; }
      drawn.push(i); draw();
      const shaft = gv.edgeEl(`e${drawn.length - 1}`).querySelector('line:not(.hit), path.curve');
      if (!reduced() && shaft.getTotalLength) {
        const len = shaft.getTotalLength();
        shaft.animate([{ strokeDasharray: `${len}`, strokeDashoffset: len }, { strokeDasharray: `${len}`, strokeDashoffset: 0 }], { duration: 380, easing: 'ease-out' });
      }
      const left = g.edges.length - drawn.length;
      if (!left) say(msg, `Complete, with ${wrong} wrong ${wrong === 1 ? 'click' : 'clicks'}. All ${g.edges.length} = ${g.sigma}^${g.n} edges are drawn, and every vertex has exactly ${g.sigma} edges in and ${g.sigma} out.`, 'ok');
      else say(msg, `Added edge ${word}: it starts at ${u} (its first ${g.n - 1} ${g.n === 2 ? 'letter' : 'letters'}) and ends at ${v} (its last ${g.n - 1}). ${left} to go.`);
    });
    const restart = document.createElement('button');
    restart.type = 'button'; restart.className = 'ex-btn'; restart.textContent = 'Restart';
    restart.addEventListener('click', () => load(c.querySelector('select').value));
    c.append(presetSelect(['2L29', '2L30'], load), restart);
    load('2L29');
  }

  /* ------------------------------------------------------------------------
     10. Euler or Hamilton? (slide 2L36)
     ------------------------------------------------------------------------ */
  function eulerOrHamilton(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: Euler or Hamilton?</p>
      <p class="ex-hint">Answer both questions for each graph. A right answer shows why.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-verdicts" data-q="euler"><span class="ex-q">Euler cycle?</span></div>
      <div class="ex-verdicts" data-q="ham"><span class="ex-q">Hamiltonian cycle?</span></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let g, gv, ids, stop = () => {};
    const clearButtons = () => host.querySelectorAll('[data-q] button').forEach(b => b.classList.remove('right', 'wrong'));
    function load(key) {
      stop(); g = G[key]; ids = idsOf(g); gv = gvMulti(box, g); clearButtons();
      say(msg, 'Euler uses every edge exactly once. Hamilton visits every vertex exactly once.');
    }
    function paint() { stop(); g.edges.forEach((e, i) => gv.setEdgeState(`e${i}`, '')); ids.forEach(v => gv.setNodeState(v, '')); }
    function answer(q, yes, b) {
      b.parentElement.querySelectorAll('button').forEach(x => x.classList.remove('right', 'wrong'));
      paint();
      const st = L.eulerStatus(ids, g.edges, false);
      const ham = L.hamiltonianCycle(ids, g.edges, false);
      const truth = q === 'euler' ? st.kind === 'cycle' : !!ham;
      if (yes !== truth) {
        b.classList.add('wrong'); shake(b);
        if (q === 'euler') say(msg, truth ? 'It does: the graph is connected and every degree is even.' : `It does not: ${st.odd.join(', ')} have odd degree.`, 'fail');
        else say(msg, truth ? `It does: look for a cycle through all ${ids.length} vertices.` : 'It does not: trying every order of the vertices finds no cycle through all of them.', 'fail');
        return;
      }
      b.classList.add('right'); pop(b);
      if (q === 'euler') {
        if (truth) {
          const t = L.eulerTour(ids, g.edges, false);
          stop = playEdges(gv, t.edges);
          say(msg, `Yes: connected, with every degree even. One Euler cycle is ${t.vertices.join(' ')}.`, 'ok');
        } else {
          st.odd.forEach(v => { gv.setNodeState(v, 'ready'); pop(gv.nodeEl(v)); });
          say(msg, `No: ${st.odd.join(', ')} have odd degree, and a cycle needs every degree even.`, 'ok');
        }
      } else if (truth) {
        stop = playEdges(gv, edgesAlong(g, ham));
        say(msg, `Yes: ${ham.join(' ')} visits every vertex exactly once and returns to the start.`, 'ok');
      } else {
        ids.forEach(v => pop(gv.nodeEl(v)));
        say(msg, 'No: an exhaustive search over every order of the vertices finds no such cycle.', 'ok');
      }
    }
    host.querySelectorAll('[data-q]').forEach(row => {
      const q = row.dataset.q;
      row.append(verdictButton('Yes', b => answer(q, true, b)), verdictButton('No', b => answer(q, false, b)));
    });
    const keys = host.dataset.graphs ? host.dataset.graphs.split(',') : ['2L36I', '2L36II'];
    c.append(presetSelect(keys, load));
    load(keys[0]);
  }

  /* ------------------------------------------------------------------------
     Week 3 helpers
     ------------------------------------------------------------------------ */
  const eIndex = (g, a, b) => g.edges.findIndex(([x, y]) => (x === a && y === b) || (!g.directed && x === b && y === a));
  const seq = (steps, gap) => {
    const timers = steps.map((fn, i) => setTimeout(fn, reduced() ? 0 : i * gap));
    return () => timers.forEach(clearTimeout);
  };
  /* Grow an edge's line in. It grows from the edge's stored `from` end, or from its `to` end with fromEnd */
  const drawIn = (g, fromEnd) => {
    const s = g && g.querySelector('line:not(.hit), path.curve');
    if (!s || reduced() || !s.getTotalLength) return;
    const len = s.getTotalLength();
    s.animate([{ strokeDasharray: `${len}`, strokeDashoffset: fromEnd ? -len : len }, { strokeDasharray: `${len}`, strokeDashoffset: 0 }], { duration: 420, easing: 'ease-out' });
  };
  /* Grow edge i of graph g in from the vertex v the run reaches it from (the parent in a BFS or
     DFS tree), whichever way round the edge is stored: an undirected edge u–w is stored as one pair */
  const drawFrom = (gv, g, i, v) => drawIn(gv.edgeEl(`e${i}`), g.edges[i][0] !== v);
  const neighborsOf = g => {
    const adj = Object.fromEntries(idsOf(g).map(v => [v, []]));
    g.edges.forEach(([a, b]) => { adj[a].push(b); if (!g.directed) adj[b].push(a); });
    return adj;
  };
  const clearGraph = (gv, g) => {
    g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, ''));
    idsOf(g).forEach(v => gv.setNodeState(v, ''));
  };
  const makeBtn = (label, cls, onClick) => {
    const b = verdictButton(label, onClick);
    if (cls) b.classList.add(cls);
    return b;
  };

  /* ------------------------------------------------------------------------
     8. Minimally connected, live (3L13, 3L14)
     ------------------------------------------------------------------------ */
  function minimalTree(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: a tree is minimally connected</p>
      <p class="ex-hint">Pick what to test, then click on the tree. Each property below is one of the equivalent definitions.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    const g = G['3L13'], ids = idsOf(g);
    let gv, mode, pick = null, stop = () => {};
    const modes = {
      del: ['Delete an edge', 'Click any edge. (d) says the tree falls apart.'],
      add: ['Add an edge', 'Click two vertices that have no edge between them. (b) says a cycle appears.'],
      path: ['Unique path', 'Click two vertices. (c) says exactly one simple path joins them.'],
    };
    const reset = () => { stop(); stop = () => {}; pick = null; gv = gvMulti(box, g); };
    const setMode = m => {
      mode = m; reset();
      c.querySelectorAll('button').forEach(b => b.classList.toggle('primary', b.dataset.m === m));
      say(msg, modes[m][1]);
    };
    Object.keys(modes).forEach(m => { const b = verdictButton(modes[m][0], () => setMode(m)); b.dataset.m = m; c.append(b); });
    box.addEventListener('click', e => {
      const n = e.target.closest('.node'), eg = e.target.closest('.edge');
      if (mode === 'del') {
        if (!eg) { say(msg, 'Click an edge, not a vertex.', 'fail'); return; }
        reset();
        const i = +eg.dataset.id.slice(1);
        const rest = g.edges.filter((_, k) => k !== i);
        const comps = L.components(ids, rest, false);
        gv.setEdgeState(`e${i}`, 'removed');
        comps.forEach((comp, k) => comp.forEach(v => { gv.setNodeState(v, `g${k + 1}`); pop(gv.nodeEl(v)); }));
        const [a, b] = g.edges[i];
        say(msg, `Deleted the edge (${a},${b}). The tree split into ${comps.length} connected parts, {${comps.map(x => x.join(', ')).join('} and {')}}, so this edge was needed.`, 'ok');
        return;
      }
      if (!n) { say(msg, 'Click a vertex, not an edge.', 'fail'); return; }
      const v = n.dataset.id;
      if (pick === null) { reset(); pick = v; gv.setNodeState(v, 'cur'); pop(gv.nodeEl(v)); say(msg, `First vertex: ${v}. Now click the second one.`); return; }
      const a = pick, b = v; pick = null;
      if (mode === 'add') {
        if (a !== b && eIndex(g, a, b) >= 0) { reset(); shake(n); say(msg, `(${a},${b}) is already an edge of the tree. A new edge is one that is not in E.`, 'fail'); return; }
        stop();
        const added = { ...g, edges: [...g.edges, [a, b]] };
        gv = gvMulti(box, added);
        const last = added.edges.length - 1;
        gv.setEdgeState(`e${last}`, 'blocked');
        drawIn(gv.edgeEl(`e${last}`));
        if (a === b) {
          gv.setNodeState(a, 'bad'); pop(gv.nodeEl(a));
          say(msg, `Adding (${a},${a}) makes a self-loop, which is a cycle on its own.`, 'ok');
          return;
        }
        const path = L.pathBetween(ids, g.edges, a, b);
        stop = playEdges(gv, edgesAlong(g, path), 'out');
        say(msg, `The tree already joins ${a} and ${b} by the path ${path.join(' – ')}. With the new edge that path closes a cycle.`, 'ok');
        return;
      }
      if (a === b) { reset(); shake(n); say(msg, 'Pick two different vertices.', 'fail'); return; }
      reset();
      const path = L.pathBetween(ids, g.edges, a, b);
      stop = playEdges(gv, edgesAlong(g, path), 'out');
      gv.setNodeState(a, 'cur'); gv.setNodeState(b, 'target');
      say(msg, `The only simple path from ${a} to ${b} is ${path.join(' – ')}.`, 'ok');
    });
    setMode('del');
  }

  /* ------------------------------------------------------------------------
     13. Build a spanning tree by hand (3L28)
     ------------------------------------------------------------------------ */
  function buildSpanning(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: pick the edges of a spanning tree</p>
      <p class="ex-hint">Click edges to add them, and click again to remove one. An edge that would close a cycle is refused.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    const g = G['3L28'], ids = idsOf(g);
    let gv, chosen = [], timer = null;
    const paint = () => { g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, chosen.includes(i) ? 'out' : '')); };
    const load = () => { clearTimeout(timer); chosen = []; gv = gvMulti(box, g); say(msg, `You need ${ids.length - 1} edges for ${ids.length} vertices: connected, and no cycles.`); };
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge');
      if (!eg) return;
      clearTimeout(timer); paint();
      const i = +eg.dataset.id.slice(1), [a, b] = g.edges[i];
      if (chosen.includes(i)) {
        chosen = chosen.filter(x => x !== i); paint(); pop(eg);
        say(msg, `Removed (${a},${b}). ${chosen.length} of ${ids.length - 1} edges chosen.`);
        return;
      }
      if (chosen.length === ids.length - 1) { shake(eg); say(msg, `You already have ${ids.length - 1} edges: that is a spanning tree. Remove one to change it.`, 'fail'); return; }
      const path = L.pathBetween(ids, chosen.map(k => g.edges[k]), a, b);
      if (path) {
        gv.setEdgeState(`e${i}`, 'blocked'); shake(eg);
        edgesAlong(g, path).forEach(k => gv.setEdgeState(`e${k}`, 'blocked'));
        say(msg, `Refused: ${a} and ${b} are already joined by ${path.join(' – ')}, so (${a},${b}) would close a cycle.`, 'fail');
        timer = setTimeout(paint, 1400);
        return;
      }
      chosen.push(i); paint(); pop(eg);
      drawIn(eg);
      if (chosen.length === ids.length - 1) {
        ids.forEach(v => pop(gv.nodeEl(v)));
        say(msg, `Added (${a},${b}). Done: ${chosen.length} edges, connected, no cycles. That is a spanning tree.`, 'ok');
      } else say(msg, `Added (${a},${b}). ${chosen.length} of ${ids.length - 1} edges chosen.`);
    });
    c.append(makeBtn('Restart', null, load));
    load();
  }

  /* ------------------------------------------------------------------------
     DFS by hand: shared engine for #15 and #33
     ------------------------------------------------------------------------ */
  function dfsCore(box, stackBox, msg, g, start, opts = {}) {
    const ids = idsOf(g), adj = neighborsOf(g);
    const lists = opts.strict ? g.lists : adj;
    let gv, stack, marked, tree, found, done, timer;
    const top = () => stack[stack.length - 1];
    const firstOpen = v => lists[v].find(w => !marked.has(w));
    const openOf = v => adj[v].filter(w => !marked.has(w));
    const paint = () => {
      ids.forEach(v => gv.setNodeState(v, v === top() ? 'cur' : marked.has(v) ? 'ready' : ''));
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, tree.includes(i) ? 'out' : ''));
    };
    const token = v => {
      const t = document.createElement('span');
      t.className = 'token word'; t.textContent = `DFS(${v})`; t.dataset.v = v;
      stackBox.appendChild(t);
      flyFrom(t, gv.nodeEl(v).getBoundingClientRect());
    };
    const push = (v, viaEdge) => {
      if (viaEdge != null) { found.push({ a: top(), b: v }); tree.push(viaEdge); drawFrom(gv, g, viaEdge, top()); }
      marked.add(v); stack.push(v);
      paint(); pop(gv.nodeEl(v)); token(v);
    };
    function restart() {
      clearTimeout(timer);
      gv = gvMulti(box, g); stackBox.innerHTML = ''; marked = new Set(); stack = []; tree = []; found = []; done = false;
      push(start, null);
      say(msg, opts.intro || `DFS(${start}) is running. Click the next vertex, or press Back up when ${start} has nothing left to explore.`);
    }
    function refuse(el, text, flash) {
      clearTimeout(timer); paint(); shake(el);
      if (flash != null) { gv.setNodeState(flash, 'target'); timer = setTimeout(paint, 1100); }
      say(msg, text, 'fail');
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n) return;
      if (done) { say(msg, 'This run is finished. Press Restart to do another.'); return; }
      const v = n.dataset.id, u = top();
      if (v === u) { refuse(n, `${v} is already on top of the stack: DFS(${v}) is running now.`); return; }
      if (marked.has(v)) { refuse(n, `${v} is already marked, so DFS will not visit it again.`); return; }
      if (!adj[u].includes(v)) { refuse(n, `${v} is not adjacent to ${u}. DFS only moves along an edge from the vertex on top of the stack.`); return; }
      if (opts.strict) {
        const want = firstOpen(u);
        if (v !== want) { refuse(n, `The adjacency list of ${u} is ${lists[u].join(', ')}. Skipping the marked vertices, the next one is ${want}.`, want); return; }
      }
      push(v, eIndex(g, u, v));
      say(msg, `${u} found the unmarked neighbor ${v}. DFS(${v}) is called, and ${v} goes on top of the stack.`);
    });
    function back() {
      if (done) return;
      const u = top();
      const open = openOf(u);
      if (open.length) { refuse(gv.nodeEl(u), `Not yet: ${u} still has the unmarked ${open.length === 1 ? 'neighbor' : 'neighbors'} ${open.join(', ')}, so DFS(${u}) cannot end.`, open[0]); return; }
      stack.pop();
      const t = stackBox.lastElementChild;
      const remove = () => t.remove();
      if (reduced()) remove();
      else t.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 240, easing: 'ease-in' }).onfinish = remove;
      paint(); pop(gv.nodeEl(u));
      if (!stack.length) {
        done = true;
        say(msg, `DFS(${u}) ends and the stack is empty. The ${tree.length} edges traversed form a spanning tree.`, 'ok');
        ids.forEach(v => pop(gv.nodeEl(v)));
        if (opts.onDone) opts.onDone(found);
        return;
      }
      say(msg, `DFS(${u}) ends: all its neighbors are marked. Back in DFS(${top()}).`);
    }
    return { restart, back };
  }
  const dfsStage = () => `<div class="dfs-stage"><div class="ex-graph"></div><div class="dfs-stack"><p class="strip-name">Running stack (top is at the top)</p><div class="strip stack" data-stack></div></div></div><div class="ex-msg" aria-live="polite"></div>`;

  /* ------------------------------------------------------------------------
     15. You are the DFS (3L31, 3L49)
     ------------------------------------------------------------------------ */
  function dfsByHand(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: you are the DFS</p>
      <p class="ex-hint">Click the next vertex DFS moves to. Press Back up when the vertex on top of the stack has no unmarked neighbor.</p>
      <div class="ex-controls" data-c></div>${dfsStage()}
      <div class="ex-lists" data-lists></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), stackBox = host.querySelector('[data-stack]'), msg = host.querySelector('.ex-msg'), listBox = host.querySelector('[data-lists]');
    const g = G['3L31'];
    let core, strict = true, stage = box;
    function load() {
      /* A new core binds one click handler, so the graph box is replaced each time */
      const fresh = stage.cloneNode(false); stage.replaceWith(fresh); stage = fresh;
      stackBox.innerHTML = '';
      core = dfsCore(fresh, stackBox, msg, g, '1', { strict });
      core.restart();
      listBox.innerHTML = strict ? `<p class="strip-name">Adjacency lists (3L49)</p>${Object.keys(g.lists).map(v => `<code>${v}: ${g.lists[v].join(' → ')}</code>`).join('')}` : '';
    }
    const mode = document.createElement('label');
    mode.className = 'algo-field';
    mode.innerHTML = 'Follow <select><option value="strict">the lists of slide 49</option><option value="free">any legal order</option></select>';
    mode.querySelector('select').addEventListener('change', e => { strict = e.target.value === 'strict'; load(); });
    c.append(mode, makeBtn('Back up', 'primary', () => core.back()), makeBtn('Restart', null, () => core.restart()));
    load();
  }

  /* ------------------------------------------------------------------------
     25. Identify the trees (3R5)
     ------------------------------------------------------------------------ */
  function identifyTrees(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: identify the trees</p>
      <p class="ex-hint">Pick a graph from the slide and decide. The vertices have no names on the slide, so letters are added here.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-verdicts" data-v><span class="ex-q">Is it a tree?</span></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), row = host.querySelector('[data-v]');
    let g, ids, gv, stop = () => {};
    const clearBtns = () => row.querySelectorAll('button').forEach(b => b.classList.remove('right', 'wrong'));
    function load(key) { stop(); stop = () => {}; g = G[key]; ids = idsOf(g); gv = gvMulti(box, g); clearBtns(); say(msg, `${ids.length} vertices and ${g.edges.length} edges. Connected, with no cycles?`); }
    function answer(yes, b) {
      clearBtns(); stop(); stop = () => {}; clearGraph(gv, g);
      const st = L.treeStatus(ids, g.edges);
      const right = yes === st.tree;
      b.classList.add(right ? 'right' : 'wrong');
      if (right) pop(b); else shake(b);
      if (st.tree) {
        stop = playEdges(gv, g.edges.map((_, i) => i), 'out');
        say(msg, `${right ? 'Yes' : 'It is a tree'}: connected and no cycles, with ${g.edges.length} edges on ${ids.length} vertices, which is n − 1.`, right ? 'ok' : 'fail');
        return;
      }
      if (!st.connected) {
        st.components.forEach((comp, k) => comp.forEach(v => { gv.setNodeState(v, `g${k + 1}`); pop(gv.nodeEl(v)); }));
        say(msg, `${right ? 'Correct, it is not a tree' : 'Not a tree'}: it is not connected. The colors are its ${st.components.length} connected parts.`, right ? 'ok' : 'fail');
        return;
      }
      stop = playEdges(gv, edgesAlong(g, st.cycle), 'blocked');
      st.cycle.forEach(v => gv.setNodeState(v, 'target'));
      say(msg, `${right ? 'Correct, it is not a tree' : 'Not a tree'}: it contains the cycle ${st.cycle.join(' – ')}.`, right ? 'ok' : 'fail');
    }
    row.append(verdictButton('A tree', b => answer(true, b)), verdictButton('Not a tree', b => answer(false, b)));
    c.append(presetSelect(['3R5a', '3R5b', '3R5c', '3R5d'], load));
    load('3R5a');
  }

  /* ------------------------------------------------------------------------
     27. Find the roots (3R6)
     ------------------------------------------------------------------------ */
  function findRoots(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: find the roots</p>
      <p class="ex-hint">Click a vertex to claim it is a root. A wave shows what is reachable from it. Press the button when you have found them all.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div>
      <div class="ord-found"><span class="found-n" data-n></span><span class="found-list" data-found></span></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), nBox = host.querySelector('[data-n]'), foundBox = host.querySelector('[data-found]');
    let g, ids, gv, roots, found, stop = () => {};
    const adj = () => neighborsOf(g);
    const paint = () => { clearGraph(gv, g); found.forEach(v => gv.setNodeState(v, 'g1')); };
    function load(key) {
      stop(); stop = () => {}; g = G[key]; ids = idsOf(g); gv = gvMulti(box, g);
      roots = L.rootsOf(ids, g.edges); found = new Set();
      foundBox.innerHTML = ''; nBox.textContent = 'Roots found: none yet';
      say(msg, 'A root reaches every vertex along the arrows.');
    }
    /* Breadth-first layers along the arrows, for the wave */
    const layers = v => {
      const seen = new Set([v]), out = [[v]], a = adj();
      while (true) {
        const next = [];
        out[out.length - 1].forEach(x => a[x].forEach(y => { if (!seen.has(y)) { seen.add(y); next.push(y); } }));
        if (!next.length) break;
        out.push(next);
      }
      return { layers: out, seen };
    };
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id;
      stop(); stop = () => {}; paint();
      const wave = layers(v), isRoot = roots.includes(v), missing = ids.filter(x => !wave.seen.has(x));
      const steps = wave.layers.map((layer, d) => () => layer.forEach(x => { gv.setNodeState(x, d === 0 ? 'cur' : 'ready'); pop(gv.nodeEl(x)); }));
      if (isRoot) found.add(v);   // recorded now, so pressing the button mid-wave still counts it
      steps.push(() => {
        if (isRoot) {
          nBox.textContent = `Roots found: ${[...found].sort().join(', ')}`;
          if (![...foundBox.children].some(ch => ch.textContent === v)) {
            const chip = document.createElement('span');
            chip.className = 'chip'; chip.textContent = v; foundBox.appendChild(chip); pop(chip);
          }
        } else missing.forEach(x => gv.setNodeState(x, 'gone'));
      });
      stop = seq(steps, 300);
      if (isRoot) say(msg, `${v} is a root: every vertex is reachable from it along the arrows.`, 'ok');
      else { shake(n); say(msg, `${v} is not a root: there is no directed path from ${v} to ${missing.join(', ')}.`, 'fail'); }
    });
    const keys = host.dataset.graphs ? host.dataset.graphs.split(',') : ['3R6a', '3R6b', '3R6c'];
    c.append(presetSelect(keys, load), makeBtn('I found them all', 'primary', () => {
      stop(); stop = () => {}; paint();
      const left = roots.filter(v => !found.has(v));
      if (left.length) { say(msg, `Not yet: ${left.length} more ${left.length === 1 ? 'root is' : 'roots are'} still hiding.`, 'fail'); return; }
      roots.forEach(v => pop(gv.nodeEl(v)));
      say(msg, roots.length ? `Correct. The roots are ${roots.join(', ')}: ${roots.length === 1 ? 'it reaches' : 'each reaches'} every vertex.` : 'Correct: this graph has no root, so a root is not guaranteed to exist.', 'ok');
    }));
    load(keys[0]);
  }

  /* ------------------------------------------------------------------------
     31. How many spanning trees? (3R28, 3R29)
     ------------------------------------------------------------------------ */
  function countSpanning(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: how many spanning trees?</p>
      <p class="ex-hint">Type the number and press Check. Every spanning tree is then shown in turn.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <p class="ex-step" data-step></p>
      <div class="ex-verdicts"><span class="ex-q">Spanning trees:</span><input class="ex-num" type="number" min="0" aria-label="Number of spanning trees"><button type="button" class="ex-btn primary" data-go>Check</button><button type="button" class="ex-btn" data-play>Replay</button></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), input = host.querySelector('.ex-num'), go = host.querySelector('[data-go]'), play = host.querySelector('[data-play]'), step = host.querySelector('[data-step]');
    let g, ids, gv, list, stop = () => {};
    const cycleGraph = n => {
      const v = Array.from({ length: n }, (_, i) => String(i + 1));
      const R = 110, nodesAt = v.map((id, i) => [id, Math.round(250 + R * Math.cos(2 * Math.PI * i / n - Math.PI / 2)), Math.round(145 + R * Math.sin(2 * Math.PI * i / n - Math.PI / 2))]);
      return { title: `Cycle with ${n} nodes (slide 29)`, directed: false, nodes: nodesAt, edges: v.map((x, i) => [x, v[(i + 1) % n]]) };
    };
    function show() {
      stop(); stop = () => {};
      if (!list.length) return;
      stop = seq(list.map((tree, k) => () => {
        g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, tree.includes(i) ? 'out' : 'gone'));
        step.textContent = `Spanning tree ${k + 1} of ${list.length}: ${tree.map(i => `(${g.edges[i].join(',')})`).join(' ')}`;
        anim(step, [{ opacity: .3 }, { opacity: 1 }], { duration: 300 });
      }), 1100);
    }
    function load(next) {
      stop(); stop = () => {}; g = next; ids = idsOf(g); gv = gvMulti(box, g); list = L.spanningTrees(ids, g.edges); input.value = ''; step.textContent = '';
      say(msg, `${ids.length} vertices, ${g.edges.length} edges. A spanning tree keeps all the vertices and has ${ids.length - 1} edges.`);
    }
    const pick = document.createElement('label');
    pick.className = 'algo-field';
    pick.innerHTML = 'Graph <select><option value="cycle">Cycle with n nodes</option><option value="3R29t">Tree with 9 nodes</option><option value="3R29c">The third graph</option></select>';
    const nField = document.createElement('label');
    nField.className = 'algo-field';
    nField.innerHTML = 'n = <input type="range" min="3" max="8" value="5"><output>5</output>';
    const nInput = nField.querySelector('input'), nOut = nField.querySelector('output');
    const fromPick = () => { const v = pick.querySelector('select').value; nField.hidden = v !== 'cycle'; load(v === 'cycle' ? cycleGraph(+nInput.value) : G[v]); };
    pick.querySelector('select').addEventListener('change', fromPick);
    nInput.addEventListener('input', () => { nOut.textContent = nInput.value; fromPick(); });
    go.addEventListener('click', () => {
      const got = input.value.trim();
      if (got === '') { shake(input); say(msg, 'Type a number first.', 'fail'); return; }
      const right = +got === list.length;
      if (right) { pop(input); say(msg, `Correct: ${list.length}. Watch each one below.`, 'ok'); }
      else { shake(input); say(msg, `${got} is not right. This graph has ${list.length}: watch each one below.`, 'fail'); }
      show();
    });
    play.addEventListener('click', () => { show(); say(msg, 'Replaying every spanning tree of this graph.'); });
    c.append(pick, nField);
    fromPick();
  }

  /* ------------------------------------------------------------------------
     32, 37. Which tree can this DFS output? (3R31, 3R44)
     ------------------------------------------------------------------------ */
  function whichTree(host, qKey) {
    const q = treeQuestions[qKey];
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: ${q.title}</p>
      <p class="ex-hint">The first tree is what DFS(${q.givenRoot}) produced. For each candidate, decide whether DFS(${q.newRoot}) could output it on the same graph.</p>
      <div class="tq-given"><p class="strip-name">DFS(${q.givenRoot}) produced</p><div class="tq-svg" data-given></div></div>
      <div class="tq-grid" data-cards></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const msg = host.querySelector('.ex-msg'), givenBox = host.querySelector('[data-given]'), cards = host.querySelector('[data-cards]');
    const given = { directed: false, nodes: q.given.nodes, edges: q.given.edges, title: `DFS(${q.givenRoot}) tree` };
    let gvGiven, gvs = [], stop = () => {};
    const drawGiven = (extra = [], state = 'out') => {
      const g = { ...given, edges: [...given.edges, ...extra] };
      gvGiven = gvMulti(givenBox, g, { width: 360, height: 300, r: 25 });
      extra.forEach((_, i) => {
        const id = `e${given.edges.length + i}`;
        gvGiven.setEdgeState(id, state);
        drawIn(gvGiven.edgeEl(id));
      });
    };
    drawGiven();
    q.candidates.forEach((cand, idx) => {
      const card = document.createElement('div');
      card.className = 'tq-card';
      card.innerHTML = `<p class="strip-name">${cand.name}</p><div class="tq-svg"></div><div class="ex-verdicts"></div>`;
      cards.appendChild(card);
      const svgBox = card.querySelector('.tq-svg'), row = card.querySelector('.ex-verdicts');
      const c = { directed: false, nodes: cand.layout, edges: cand.edges, title: cand.name };
      const gv = gvMulti(svgBox, c, { width: 360, height: 300, r: 25 });
      gvs.push(gv);
      const decide = (yes, btn) => {
        row.querySelectorAll('button').forEach(b => b.classList.remove('right', 'wrong'));
        stop(); stop = () => {};
        const res = L.dfsTreesCompatible(q.given.edges, q.givenRoot, cand.edges, q.newRoot);
        const right = yes === res.ok;
        btn.classList.add(right ? 'right' : 'wrong');
        if (right) pop(btn); else shake(btn);
        gvs.forEach((v, k) => q.candidates[k].edges.forEach((_, i) => v.setEdgeState(`e${i}`, '')));
        if (res.ok) {
          drawGiven(res.extra, 'blocked');
          stop = playEdges(gv, cand.edges.map((_, i) => i), 'out');
          const list = res.extra.map(([a, b]) => `(${a},${b})`).join(' and ');
          say(msg, `${right ? 'Right, it is possible' : 'It is possible'}: take the DFS(${q.givenRoot}) tree plus the ${res.extra.length === 1 ? 'edge' : 'edges'} ${list}. On that graph, DFS(${q.newRoot}) can output this tree.`, right ? 'ok' : 'fail');
          return;
        }
        const bad = res.cross.filter(x => x.tree === 1).map(x => x.edge);
        const shown = bad.length ? bad : [res.cross[0].edge];
        drawGiven(shown, 'blocked');
        shown.forEach(([a, b]) => {
          const on = cand.edges.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
          if (on >= 0) gv.setEdgeState(`e${on}`, 'blocked');
        });
        const names = shown.map(([a, b]) => `(${a},${b})`).join(' and ');
        const inWhich = bad.length ? `the DFS(${q.givenRoot}) tree` : 'this candidate';
        say(msg, `${right ? 'Right, it is impossible' : 'It is impossible'}: this tree uses ${names}, which ${shown.length === 1 ? 'joins' : 'join'} different branches of ${inWhich}. With such an edge in the graph, DFS would have reached one end from the other, so the two ends could not sit on separate branches.`, right ? 'ok' : 'fail');
      };
      row.append(verdictButton('Possible', b => decide(true, b)), verdictButton('Impossible', b => decide(false, b)));
    });
  }

  /* ------------------------------------------------------------------------
     33. Exercise 2: the children of v (3R35)
     ------------------------------------------------------------------------ */
  function childrenOfV(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: how many children does v get?</p>
      <p class="ex-hint">Run DFS by hand. First find a run of DFS(u) where v has 2 children, then run DFS(v) and see how many it can have.</p>
      <div class="ex-controls" data-c></div>${dfsStage()}
      <div class="ord-found"><span class="found-list" data-found></span></div></div>`;
    const c = host.querySelector('[data-c]'), stackBox = host.querySelector('[data-stack]'), msg = host.querySelector('.ex-msg'), foundBox = host.querySelector('[data-found]');
    let box = host.querySelector('.ex-graph');
    const g = G['3R35'];
    let core, startAt = 'u';
    const seen = {};
    function record(pairs) {
      /* pairs are { a: parent, b: child }, in the order DFS discovered them */
      const kids = pairs.filter(({ a }) => a === 'v').length;
      const key = `${startAt}:${kids}`;
      if (!seen[key]) {
        seen[key] = true;
        const chip = document.createElement('span');
        chip.className = 'chip'; chip.textContent = `DFS(${startAt}): v has ${kids} ${kids === 1 ? 'child' : 'children'}`;
        foundBox.appendChild(chip); pop(chip);
      }
      const fromU2 = seen['u:2'], fromV1 = seen['v:1'];
      const note = fromU2 && fromV1
        ? 'You found both cases: v had 2 children in a run of DFS(u), and a single child in DFS(v). So the claim is false.'
        : startAt === 'u' ? (kids === 2 ? 'v has 2 children in this run of DFS(u). Now run DFS(v).' : `v has ${kids} child in this run. Try another order to give it 2.`)
        : 'In DFS(v), v has a single child. Run DFS(u) to find a case with 2.';
      say(msg, note, fromU2 && fromV1 ? 'ok' : undefined);
    }
    function load(s) {
      startAt = s;
      const fresh = box.cloneNode(false); box.replaceWith(fresh); box = fresh;
      stackBox.innerHTML = '';
      core = dfsCore(fresh, stackBox, msg, g, s, { onDone: record, intro: `DFS(${s}) is running. Choose any unmarked neighbor, then press Back up when the top has none left.` });
      core.restart();
    }
    c.append(makeBtn('Start DFS(u)', null, () => load('u')), makeBtn('Start DFS(v)', null, () => load('v')), makeBtn('Back up', 'primary', () => core.back()), makeBtn('Restart', null, () => core.restart()));
    load('u');
  }

  /* ------------------------------------------------------------------------
     34. Exercise 3: complete the graph (3R36-3R38)
     ------------------------------------------------------------------------ */
  function completeGraph(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: complete the graph</p>
      <p class="ex-hint">Click two vertices to add the edge between them, and click the same pair again to remove it. Each condition is rechecked after every change.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <ul class="ex-conds" data-conds></ul>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), condBox = host.querySelector('[data-conds]');
    const base = G['3R37'], ids = idsOf(base);
    let edges = [], pick = null, gv, stop = () => {};
    const conds = [
      { name: 'For every run of DFS(B), deg(B) = 2 in the spanning tree', test: () => {
        const trees = L.treeStatus(ids, edges).connected ? L.allDfsTrees(ids, edges, 'B') : [];
        if (!trees.length) return [false, 'not connected yet, so DFS(B) cannot span the graph'];
        const degs = trees.map(t => t.filter(e => e.includes('B')).length);
        return [degs.every(d => d === 2), `in ${trees.length} possible ${trees.length === 1 ? 'run' : 'runs'}, deg(B) is ${[...new Set(degs)].sort().join(' or ')}`];
      } },
      { name: 'G has a Hamilton path and not a Hamilton cycle', test: () => {
        const path = L.hamiltonianPath(ids, edges), cycle = L.hamiltonianCycle(ids, edges, false);
        return [!!path && !cycle, path ? (cycle ? `it also has the Hamilton cycle ${cycle.join(' ')}` : `Hamilton path: ${path.join(' ')}`) : 'no Hamilton path yet'];
      } },
      { name: 'There is a vertex v with deg(v) > 2', test: () => {
        const d = L.degrees(ids, edges);
        const big = ids.filter(v => d[v] > 2);
        return [big.length > 0, big.length ? `deg(${big[0]}) = ${d[big[0]]}` : 'every degree is at most 2'];
      } },
    ];
    const items = conds.map(cond => {
      const li = document.createElement('li');
      li.className = 'ex-cond';
      li.innerHTML = `<span class="ex-cond-name">${cond.name}</span><span class="ex-cond-why"></span>`;
      condBox.appendChild(li);
      return { li, state: null, cond };
    });
    function check() {
      let all = true;
      items.forEach(it => {
        const [ok, why] = it.cond.test();
        it.li.querySelector('.ex-cond-why').textContent = why;
        it.li.classList.toggle('met', ok); it.li.classList.toggle('unmet', !ok);
        if (ok !== it.state) { pop(it.li); it.state = ok; }
        all = all && ok;
      });
      return all;
    }
    function draw(newIdx) {
      const g = { ...base, edges: edges.slice() };
      gv = gvMulti(box, g);
      if (pick) gv.setNodeState(pick, 'cur');
      if (newIdx != null) drawIn(gv.edgeEl(`e${newIdx}`));
    }
    function toggle(a, b) {
      const i = edges.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
      if (i >= 0) {
        gv.setEdgeState(`e${i}`, 'removed');
        edges = edges.filter((_, k) => k !== i);
        stop(); stop = seq([() => {}, () => draw()], 340);
        say(msg, `Removed the edge (${a},${b}).`);
      } else {
        edges = [...edges, [a, b]];
        draw(edges.length - 1);
        say(msg, `Added the edge (${a},${b}).`);
      }
      if (check()) say(msg, `All three conditions hold for your graph, with ${edges.length} edges. Your graph need not match the slide's: any graph meeting the conditions is a solution.`, 'ok');
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id;
      if (pick === null) { pick = v; gv.setNodeState(v, 'cur'); pop(n); say(msg, `Selected ${v}. Now click the other end of the edge.`); return; }
      if (pick === v) { pick = null; gv.setNodeState(v, ''); say(msg, `Unselected ${v}.`); return; }
      const a = pick; pick = null;
      toggle(a, v);
    });
    c.append(makeBtn('Clear', null, () => { stop(); pick = null; edges = []; draw(); check(); say(msg, 'All edges removed.'); }),
      makeBtn('Show the slide’s solution', null, () => {
        stop(); pick = null; edges = []; draw();
        stop = seq(base.edges.map(([a, b], k) => () => {
          edges = base.edges.slice(0, k + 1);
          draw(k);
          check();
        }), 500);
        say(msg, 'This is the solution drawn on slide 37. Other solutions exist.', 'ok');
      }));
    draw();
    check();
    say(msg, 'Start by clicking B, then one of its neighbors.');
  }

  /* ------------------------------------------------------------------------
     35. Exercises 4 and 5: back edges (3R40, 3R41), on the graph of 3R17
     ------------------------------------------------------------------------ */
  function backEdges(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: back edges</p>
      <p class="ex-hint">Run on the graph of slide 17. Answer, then watch the run: tree edges light up, back edges are flagged and then deleted.</p>
      <div class="ex-graph"></div>
      <div class="ex-verdicts"><span class="ex-q">Exercise 4: no back edges means no cycles.</span><button type="button" class="ex-btn" data-v="t">True</button><button type="button" class="ex-btn" data-v="f">False</button></div>
      <div class="ex-verdicts"><span class="ex-q">Exercise 5: how many back edges?</span><input class="ex-num" type="number" min="0" aria-label="Number of back edges"><button type="button" class="ex-btn primary" data-go>Check</button></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), input = host.querySelector('.ex-num'), go = host.querySelector('[data-go]');
    const g = G['3R17'], ids = idsOf(g);
    const run = L.dfsRun(g.lists, '4');
    const treeIdx = run.tree.map(([a, b]) => eIndex(g, a, b));
    const backIdx = g.edges.map((_, i) => i).filter(i => !treeIdx.includes(i));
    let gv = gvMulti(box, g), stop = () => {};
    const reset = () => { stop(); stop = () => {}; clearGraph(gv, g); };
    const play = (then) => {
      reset();
      const steps = [
        ...treeIdx.map((i, k) => () => { gv.setEdgeState(`e${i}`, 'out'); pop(gv.edgeEl(`e${i}`)); drawFrom(gv, g, i, run.tree[k][0]); }),
        ...backIdx.map(i => () => { gv.setEdgeState(`e${i}`, 'blocked'); pop(gv.edgeEl(`e${i}`)); }),
      ];
      if (then) steps.push(() => backIdx.forEach(i => gv.setEdgeState(`e${i}`, 'removed')));
      stop = seq(steps, 280);
    };
    host.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => {
      host.querySelectorAll('[data-v]').forEach(x => x.classList.remove('right', 'wrong'));
      const right = b.dataset.v === 't';
      b.classList.add(right ? 'right' : 'wrong');
      if (right) pop(b); else shake(b);
      play(true);
      say(msg, `${right ? 'True' : 'It is true'}: if there are no back edges, every edge of G is a tree edge, so G is the tree itself. Watch the back edges disappear: what stays is a tree, with no cycles.`, right ? 'ok' : 'fail');
    }));
    go.addEventListener('click', () => {
      const got = input.value.trim();
      if (got === '') { shake(input); say(msg, 'Type a number first.', 'fail'); return; }
      const right = +got === backIdx.length;
      if (right) pop(input); else shake(input);
      play(false);
      say(msg, `${right ? 'Correct' : `Not ${got}`}: |E| − |V| + 1 = ${g.edges.length} − ${ids.length} + 1 = ${backIdx.length}. The tree takes |V| − 1 = ${treeIdx.length} edges and the rest are back edges (flagged in red).`, right ? 'ok' : 'fail');
    });
    say(msg, `DFS(4), with the list order that reproduces the run on slides 18-26. ${g.edges.length} edges, ${ids.length} vertices.`);
  }

  /* ------------------------------------------------------------------------
     36. Exercise 6: a vertex every path goes through (3R42, 3R43)
     ------------------------------------------------------------------------ */
  function cutVertex(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: the vertex every path goes through</p>
      <p class="ex-hint">On the graph of slide 17, every path between a = 1 and b = 2 goes through s = 4. Decide, then watch why.</p>
      <div class="ex-graph"></div>
      <div class="ex-verdicts"><span class="ex-q">If we perform DFS(s), then deg(s) &gt; 1 in the spanning tree.</span><button type="button" class="ex-btn" data-v="t">True</button><button type="button" class="ex-btn" data-v="f">False</button><button type="button" class="ex-btn" data-run>Run DFS(4)</button></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), runBtn = host.querySelector('[data-run]');
    const g = G['3R17'], ids = idsOf(g), s = '4', a = '1', b = '2';
    let gv, stop = () => {};
    const base = () => {
      stop(); stop = () => {}; gv = gvMulti(box, g);
      gv.setNodeState(a, 'g1'); gv.setNodeState(b, 'g2'); gv.setNodeState(s, 'cur');
    };
    function showCut() {
      base();
      const rest = ids.filter(v => v !== s);
      const noS = g.edges.filter(([x, y]) => x !== s && y !== s);
      const comps = L.components(rest, noS, false);
      const steps = [
        () => g.edges.forEach(([x, y], i) => { if (x === s || y === s) gv.setEdgeState(`e${i}`, 'removed'); }),
        () => { gv.setNodeState(s, 'gone'); },
        ...comps.map((comp, k) => () => comp.forEach(v => { gv.setNodeState(v, `g${k + 1}`); pop(gv.nodeEl(v)); })),
      ];
      stop = seq(steps, 480);
      return comps;
    }
    host.querySelectorAll('[data-v]').forEach(btn => btn.addEventListener('click', () => {
      host.querySelectorAll('[data-v]').forEach(x => x.classList.remove('right', 'wrong'));
      const right = btn.dataset.v === 't';
      btn.classList.add(right ? 'right' : 'wrong');
      if (right) pop(btn); else shake(btn);
      const comps = showCut();
      say(msg, `${right ? 'True' : 'It is true'}: without s the vertices fall into ${comps.length} parts, {${comps.map(c => c.join(', ')).join('} and {')}}. If deg(s) were 1, the rest of the tree would join a and b without s.`, right ? 'ok' : 'fail');
    }));
    runBtn.addEventListener('click', () => {
      base();
      const trees = L.allDfsTrees(ids, g.edges, s);
      const degs = trees.map(t => t.filter(e => e.includes(s)).length);
      const run = L.dfsRun(g.lists, s);
      stop = seq(run.tree.map(([x, y]) => () => {
        const i = eIndex(g, x, y);
        gv.setEdgeState(`e${i}`, 'out'); drawFrom(gv, g, i, x); pop(gv.edgeEl(`e${i}`));
      }), 360);
      say(msg, `In this run s has ${run.tree.filter(e => e.includes(s)).length} children. Over all ${trees.length} possible runs of DFS(4), deg(s) is ${[...new Set(degs)].sort().join(' or ')}: always more than 1.`, 'ok');
    });
    base();
    say(msg, 'Every path between 1 and 2 goes through 4.');
  }

  /* ========================================================================
     Week 4
     ======================================================================== */
  const vertexToken = (box, text, fromEl) => {
    const t = document.createElement('span');
    t.className = 'token'; t.textContent = text;
    box.appendChild(t);
    if (fromEl) flyFrom(t, fromEl.getBoundingClientRect());
    return t;
  };
  const shortWalk = list => list.join(' – ');
  /* A weighted graph: each edge carries its weight as a label */
  const gvWeighted = (box, g, extra = {}) => {
    box.innerHTML = '';
    const edges = GraphView.autoBend(g.edges.map(([from, to], i) => ({ id: `e${i}`, from, to, label: g.weights ? g.weights[i] : undefined, bend: g.bends ? g.bends[`${from}>${to}`] : undefined })));
    return GraphView.create(box, Object.assign({
      nodes: g.nodes.map(([id, x, y]) => ({ id, x, y, label: g.labels && g.labels[id] ? g.labels[id] : id })), edges,
      width: 500, height: 290, r: 22, directed: g.directed, edgeLabels: !!g.weights, ariaLabel: g.title,
    }, extra));
  };
  const numberPicker = (values, onPick) => {
    const wrap = document.createElement('div');
    wrap.className = 'seg small'; wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', 'Value to write');
    wrap.innerHTML = values.map(v => `<button type="button" data-val="${v}" aria-pressed="false">${v}</button>`).join('');
    wrap.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      wrap.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      onPick(b.dataset.val);
    });
    return wrap;
  };

  /* ------------------------------------------------------------------------
     You are the BFS (4L10, 4L11, 4R51)
     ------------------------------------------------------------------------ */
  function bfsByHand(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: you are the BFS</p>
      <p class="ex-hint">Press Dequeue to take the vertex at the front of the queue. Then click each of its unmarked neighbors: it is marked and enqueued. Press Dequeue again when none is left.</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div>
        <div class="dfs-stack"><p class="strip-name">Queue Q (front is on the left)</p><div class="strip" data-q></div>
        <p class="strip-name">Dequeued: i</p><div class="strip holder" data-i></div></div></div>
      <div class="ex-msg" aria-live="polite"></div>
      <div class="ex-lists" data-lists></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), qBox = host.querySelector('[data-q]'), iBox = host.querySelector('[data-i]'), msg = host.querySelector('.ex-msg'), listBox = host.querySelector('[data-lists]');
    let key = '4L11', strict = true, g, ids, adj, gv, Q, marked, active, tree, done, timer;
    const open = v => adj[v].filter(w => !marked.has(w));
    const paint = () => {
      ids.forEach(v => gv.setNodeState(v, v === active ? 'cur' : marked.has(v) ? 'ready' : ''));
      g.edges.forEach((_, k) => gv.setEdgeState(`e${k}`, tree.includes(k) ? 'out' : ''));
    };
    function load() {
      clearTimeout(timer);
      g = G[key]; ids = idsOf(g); adj = neighborsOf(g);
      gv = gvMulti(box, g); qBox.innerHTML = ''; iBox.innerHTML = '';
      Q = [g.start]; marked = new Set([g.start]); active = null; tree = []; done = false;
      paint(); vertexToken(qBox, g.start, gv.nodeEl(g.start));
      listBox.innerHTML = strict ? `<p class="strip-name">Adjacency lists</p>${ids.map(v => `<code>${v}: ${g.lists[v].join(' → ')}</code>`).join('')}` : '';
      say(msg, `Enqueue(Q, ${g.start}) and mark ${g.start}. Press Dequeue to start the while loop.`);
    }
    function refuse(el, text, flash) {
      clearTimeout(timer); paint(); shake(el);
      if (flash != null) { gv.setNodeState(flash, 'target'); timer = setTimeout(paint, 1100); }
      say(msg, text, 'fail');
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id;
      if (done) { say(msg, 'The queue is empty, so this run is finished. Press Restart to do another.'); return; }
      if (active == null) { refuse(n, 'First press Dequeue: the loop takes a vertex out of the queue before it looks at neighbors.'); return; }
      if (v === active) { refuse(n, `${v} is the vertex being handled now (i = ${v}).`); return; }
      if (!adj[active].includes(v)) { refuse(n, `${v} is not adjacent to ${active}. The loop only goes over the neighbors j of i = ${active}.`); return; }
      if (marked.has(v)) { refuse(n, `${v} is already marked, so nothing happens: it is not added again.`); return; }
      if (strict) {
        const want = g.lists[active].find(w => !marked.has(w));
        if (v !== want) { refuse(n, `The list of ${active} is ${g.lists[active].join(', ')}. Skipping the marked vertices, the next one is ${want}.`, want); return; }
      }
      const k = eIndex(g, active, v);
      tree.push(k); marked.add(v); Q.push(v);
      paint(); pop(n); drawFrom(gv, g, k, active);
      vertexToken(qBox, v, n);
      const left = open(active);
      say(msg, `${v} is not marked: add (${active},${v}) to ${key === '4R51' ? 'T' : 'E′'}, mark ${v} and Enqueue(Q, ${v}). ${left.length ? `${active} still has ${left.length} unmarked ${left.length === 1 ? 'neighbor' : 'neighbors'}.` : `${active} has no unmarked neighbor left: press Dequeue.`}`);
    });
    function dequeue() {
      if (done) return;
      if (active != null) {
        const left = open(active);
        if (left.length) { refuse(gv.nodeEl(active), `Not yet: ${active} still has the unmarked ${left.length === 1 ? 'neighbor' : 'neighbors'} ${left.join(', ')}. The for loop goes over all neighbors of i before the next Dequeue.`, left[0]); return; }
      }
      if (!Q.length) {
        done = true; active = null; iBox.innerHTML = ''; paint();
        ids.forEach(v => pop(gv.nodeEl(v)));
        say(msg, `Q is empty, so the while loop ends. ${key === '4R51' ? 'T' : 'E′'} has ${tree.length} edges on ${ids.length} vertices: a spanning tree.`, 'ok');
        return;
      }
      active = Q.shift();
      const t = qBox.firstElementChild;
      const first = t.getBoundingClientRect();
      iBox.innerHTML = ''; iBox.appendChild(t); flyFrom(t, first);
      paint(); pop(gv.nodeEl(active));
      const left = open(active);
      say(msg, `i ← Dequeue(Q) = ${active}. ${left.length ? `Now click its unmarked neighbors${strict ? ', in list order' : ''}.` : `All its neighbors are already marked, so press Dequeue again.`}`);
    }
    const graphSel = presetSelect(['4L11', '4R51'], k => { key = k; load(); });
    const mode = document.createElement('label');
    mode.className = 'algo-field';
    mode.innerHTML = 'Follow <select><option value="strict">the adjacency lists</option><option value="free">any legal order</option></select>';
    mode.querySelector('select').addEventListener('change', e => { strict = e.target.value === 'strict'; load(); });
    c.append(graphSel, mode, makeBtn('Dequeue', 'primary', dequeue), makeBtn('Restart', null, load));
    load();
  }

  /* ------------------------------------------------------------------------
     Label the distances (4L27-4L30, 4R71)
     ------------------------------------------------------------------------ */
  function labelDistances(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: label every vertex with its distance</p>
      <p class="ex-hint">Pick a number, then click every vertex at that distance from the start. The distance is the number of edges on a shortest path.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let g, ids, gv, run, done, pick = null, timer;
    const pathTo = v => { const p = []; for (let x = v; x != null; x = run.parent[x]) p.unshift(x); return p; };
    const paint = () => {
      ids.forEach(v => gv.setNodeState(v, v === g.start ? 'cur' : v in done ? 'ready' : ''));
      g.edges.forEach((_, k) => gv.setEdgeState(`e${k}`, ''));
    };
    function load(key) {
      clearTimeout(timer);
      g = G[key || '4L27']; ids = idsOf(g);
      gv = gvMulti(box, g, { badges: true });
      run = L.bfsRun(neighborsOf(g), g.start);
      done = { [g.start]: 0 };
      paint(); gv.setBadge(g.start, 0);
      say(msg, `${g.start} is the start, labeled 0. Label the others.`);
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id;
      clearTimeout(timer); paint();
      if (pick == null) { shake(n); say(msg, 'First pick a number above.', 'fail'); return; }
      if (v in done) { shake(n); say(msg, `${v} is already labeled ${done[v]}.`, 'fail'); return; }
      const k = +pick, d = run.label[v], p = pathTo(v);
      const lightPath = state => edgesAlong(g, p).forEach(i => gv.setEdgeState(`e${i}`, state));
      if (k !== d) {
        shake(n); lightPath('blocked');
        timer = setTimeout(paint, 1600);
        say(msg, k > d
          ? `Too big: ${shortWalk(p)} is a path with only ${d} ${d === 1 ? 'edge' : 'edges'}, so d(${g.start},${v}) ≤ ${d}.`
          : `Too small: ${v} is not adjacent to any vertex at distance ${k - 1}, so no path from ${g.start} to ${v} has ${k} ${k === 1 ? 'edge' : 'edges'}.`, 'fail');
        return;
      }
      done[v] = d; paint(); gv.setBadge(v, d); pop(n); lightPath('out');
      timer = setTimeout(paint, 1400);
      const left = ids.filter(x => !(x in done));
      if (!left.length) {
        clearTimeout(timer);
        paint();
        run.tree.forEach(([a, b]) => gv.setEdgeState(`e${eIndex(g, a, b)}`, 'out'));
        say(msg, `All labeled. The thick edges join each vertex to the one that discovered it in BFS: the BFS tree, where every path from ${g.start} is a shortest path.`, 'ok');
        return;
      }
      say(msg, `Right: d(${g.start},${v}) = ${d}, along ${shortWalk(p)}. ${left.length} left.`, 'ok');
    });
    c.append(presetSelect(['4L27', '4R51'], load), numberPicker([1, 2, 3, 4], v => { pick = v; }), makeBtn('Restart', null, () => load(host.querySelector('select').value)));
    load('4L27');
  }

  /* ------------------------------------------------------------------------
     Find the shortest s→t path (4L41)
     ------------------------------------------------------------------------ */
  function weightedPath(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: find a shortest path from s to t</p>
      <p class="ex-hint">Click edges along the arrows, starting at s. The weight of your path is added up as you go.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    const g = G['4L41'], ids = idsOf(g), target = 't';
    const wedges = g.edges.map(([a, b], i) => [a, b, g.weights[i]]);
    const best = L.shortestPaths(ids, wedges, g.start).d[target];
    let gv, walk, used;
    const sum = () => used.reduce((s, i) => s + g.weights[i], 0);
    const sumText = () => (used.length ? `${used.map(i => g.weights[i]).join(' + ').replace(/\+ -/g, '− ')} = ${sum()}` : '0');
    const paint = () => {
      ids.forEach(v => gv.setNodeState(v, v === walk[walk.length - 1] ? 'cur' : walk.includes(v) ? 'ready' : ''));
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, used.includes(i) ? 'out' : ''));
    };
    function load() { gv = gvWeighted(box, g); walk = [g.start]; used = []; paint(); say(msg, `Your path: s. Weight 0. Click an edge leaving s.`); }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge');
      if (!eg) { if (e.target.closest('.node')) say(msg, 'Click an edge, not a vertex: the path grows one edge at a time.', 'fail'); return; }
      const i = +eg.dataset.id.slice(1), [a, b] = g.edges[i], end = walk[walk.length - 1];
      if (end === target) { shake(eg); say(msg, 'Your path already reached t. Press Undo or Restart to try another.', 'fail'); return; }
      if (a !== end) { shake(eg); say(msg, `(${a},${b}) does not leave ${end}, the end of your path. A path follows the arrows.`, 'fail'); return; }
      if (walk.includes(b)) { shake(eg); say(msg, `${b} is already on your path, so (${a},${b}) would close a cycle. Press Undo to go another way.`, 'fail'); return; }
      walk.push(b); used.push(i); paint(); pop(gv.nodeEl(b)); drawIn(eg);
      if (b !== target) { say(msg, `Your path: ${shortWalk(walk)}. Weight ${sumText()}.`); return; }
      if (sum() === best) {
        say(msg, `Your path: ${shortWalk(walk)}. Weight ${sumText()}. That is a shortest path: d(s,t) = ${best}.`, 'ok');
        walk.forEach(v => pop(gv.nodeEl(v)));
      } else say(msg, `Your path: ${shortWalk(walk)}. Weight ${sumText()}. It reaches t, but a lighter path exists. Restart and look again.`, 'fail');
    });
    c.append(makeBtn('Undo', null, () => {
      if (!used.length) { say(msg, `Nothing to undo: your path is just ${walk[0]}.`); return; }
      walk.pop(); used.pop(); paint();
      say(msg, `Your path: ${shortWalk(walk)}. Weight ${sumText()}.`);
    }), makeBtn('Restart', null, load));
    load();
  }

  /* ------------------------------------------------------------------------
     You choose the edge: the general method (4L44, 4L45)
     ------------------------------------------------------------------------ */
  const relaxCode = [
    { n: 1, text: 's.d ← 0' }, { n: 2, text: 's.π ← null' }, { n: 3, text: 'for all other v:' }, { n: 4, text: '   v.d ← infinity' }, { n: 5, text: '   v.π ← null' },
    { n: 6, text: 'repeat' }, { n: 7, text: '   choose an edge (u,v)' }, { n: 8, text: '   relax(u,v)' },
    { n: 9, text: 'relax(u,v):   (u,v)∈E' }, { n: 10, text: '   if v.d > u.d + w(u,v) :' }, { n: 11, text: '      v.d ← u.d + w(u,v)' }, { n: 12, text: '      v.π ← u' },
  ];
  function relaxTool(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: you choose the edge</p>
      <p class="ex-hint">Each click on an edge (u,v) runs relax(u,v). Keep choosing edges until no edge can lower any v.d.</p>
      <div class="ex-controls" data-c></div>
      <div class="relax-grid">
        <div class="algo-code"><div class="code-inner" data-code><div class="code-bar" data-bar></div></div></div>
        <div class="ex-graph"></div>
        <table class="relax-table"><thead><tr><th>v</th><th>v.d</th><th>v.π</th></tr></thead><tbody data-rows></tbody></table>
      </div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), rowsBox = host.querySelector('[data-rows]');
    const panel = AlgoView.codePanel(host.querySelector('[data-code]'), host.querySelector('[data-bar]'));
    panel.build(relaxCode, [
      { id: 'init', title: 'Init', slide: '4L44', from: 1, to: 5 },
      { id: 'main', title: 'Main loop', slide: '4L44', from: 6, to: 8 },
      { id: 'relax', title: 'relax(u,v)', slide: '4L44', from: 9, to: 12 },
    ]);
    let g, ids, gv, d, pi, counts, steps = 0, stop = () => {}, busy = false, wedges, truth;
    const fmt = x => (x === Infinity ? '∞' : String(x));
    const tense = () => wedges.filter(([u, v, w]) => d[u] + w < d[v]);
    const show = line => { if (line != null) counts[line] = (counts[line] || 0) + 1; panel.show({ line, counts }, reduced() ? 0 : 260); };
    const cell = (v, k) => rowsBox.querySelector(`tr[data-v="${v}"] td:nth-child(${k})`);
    const paint = () => {
      ids.forEach(v => { gv.setBadge(v, fmt(d[v])); gv.setNodeState(v, v === g.start ? 'cur' : d[v] < Infinity ? 'ready' : ''); });
      g.edges.forEach(([a, b], i) => gv.setEdgeState(`e${i}`, pi[b] === a ? 'out' : ''));
      ids.forEach(v => { cell(v, 2).textContent = fmt(d[v]); cell(v, 3).textContent = pi[v] == null ? 'null' : pi[v]; });
    };
    function load(key) {
      stop(); busy = false;
      g = G[key || '4L41']; ids = idsOf(g);
      wedges = g.edges.map(([a, b], i) => [a, b, g.weights[i]]);
      truth = L.shortestPaths(ids, wedges, g.start).d;
      gv = gvWeighted(box, g, { badges: true });
      rowsBox.innerHTML = ids.map(v => `<tr data-v="${v}"><td>${v}</td><td></td><td></td></tr>`).join('');
      d = Object.fromEntries(ids.map(v => [v, v === g.start ? 0 : Infinity]));
      pi = Object.fromEntries(ids.map(v => [v, null]));
      counts = {}; steps = 0;
      [1, 2, 3, 4, 5].forEach(show);
      show(6);
      paint();
      say(msg, `Init: ${g.start}.d = 0 and every other v.d = ∞. Every π is null. Now choose an edge.`);
    }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge');
      if (!eg) { if (e.target.closest('.node') && !busy) say(msg, 'Click an edge, not a vertex: relax works on an edge (u,v).', 'fail'); return; }
      if (busy) return; /* the running relax step keeps its own message; the click is ignored */
      const i = +eg.dataset.id.slice(1), [u, v] = g.edges[i], w = g.weights[i];
      const better = d[u] + w < d[v];
      const sumText = `${fmt(d[u])} + ${w < 0 ? `(${w})` : w}`;
      busy = true; steps++;
      paint(); gv.setEdgeState(`e${i}`, 'active'); gv.setNodeState(v, 'target'); pop(eg);
      const actions = [
        () => { show(7); say(msg, `Relax #${steps}: choose the edge (${u},${v}), of weight ${w}.`); },
        () => { show(8); },
        () => { show(9); },
        () => {
          show(10);
          say(msg, better
            ? `Is ${v}.d > ${u}.d + w(${u},${v})? ${fmt(d[v])} > ${sumText} = ${d[u] + w}. Yes: a shorter path to ${v} was detected, through ${u}.`
            : `Is ${v}.d > ${u}.d + w(${u},${v})? ${fmt(d[v])} > ${sumText}${d[u] === Infinity ? '' : ` = ${d[u] + w}`}. No, so nothing changes.`);
        },
      ];
      if (better) {
        actions.push(() => { show(11); d[v] = d[u] + w; paint(); gv.setEdgeState(`e${i}`, 'active'); pop(cell(v, 2)); pop(gv.nodeEl(v)); });
        actions.push(() => { show(12); pi[v] = u; paint(); gv.setEdgeState(`e${i}`, 'active'); pop(cell(v, 3)); });
      }
      actions.push(() => {
        busy = false; show(6); paint();
        const left = tense();
        const change = better ? `${v}.d is now ${d[v]} and ${v}.π = ${u}.` : 'No value changed.';
        if (left.length) { say(msg, `${change} Choose another edge.`); return; }
        const allRight = ids.every(x => d[x] === truth[x]);
        ids.forEach(x => pop(gv.nodeEl(x)));
        say(msg, `${change} No edge can lower any v.d now${allRight ? `, and every v.d equals the distance d(${g.start},v)` : ''}. That took ${steps} relax ${steps === 1 ? 'call' : 'calls'}. The thick edges are the (v.π, v) pairs.`, allRight ? 'ok' : undefined);
      });
      stop = seq(actions, 420);
    });
    c.append(presetSelect(['4L41', '4L43'], load),
      makeBtn('Hint', null, () => {
        if (busy) return;
        paint();
        const left = tense();
        if (!left.length) { say(msg, 'No edge can lower any v.d. You are done.'); return; }
        left.forEach(([a, b]) => gv.setEdgeState(`e${g.edges.findIndex(([x, y]) => x === a && y === b)}`, 'blocked'));
        say(msg, `${left.length} ${left.length === 1 ? 'edge' : 'edges'} would still lower a v.d: ${left.map(([a, b]) => `(${a},${b})`).join(', ')}.`);
      }),
      makeBtn('Restart', null, () => load(host.querySelector('select').value)));
    load('4L41');
  }

  /* ------------------------------------------------------------------------
     Shortest even paths (4R72-4R79)
     ------------------------------------------------------------------------ */
  function evenPaths(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: the shortest even path to each vertex</p>
      <p class="ex-hint">Pick a length, then click a vertex: the length of a shortest path from s to it with an even number of edges.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    const g = G['4R74'], ids = idsOf(g), res = L.evenDistances(ids, g.edges, g.start);
    let gv, done, pick = null, stop = () => {};
    const paint = () => {
      ids.forEach(v => gv.setNodeState(v, v in done ? 'ready' : ''));
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, ''));
    };
    function load() { stop(); gv = gvMulti(box, g, { badges: true }); done = {}; paint(); say(msg, 'Every vertex needs a label, s included.'); }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n) return;
      stop(); paint();
      const v = n.dataset.id;
      if (pick == null) { shake(n); say(msg, 'First pick a length above.', 'fail'); return; }
      if (v in done) { shake(n); say(msg, `${v} is already labeled ${done[v]}.`, 'fail'); return; }
      const k = +pick, want = res.dist[v];
      if (k % 2) { shake(n); say(msg, `${k} is odd. The path must have an even number of edges.`, 'fail'); return; }
      if (k !== want) {
        shake(n);
        say(msg, k > want ? `There is a shorter path from s to ${v} with an even number of edges.` : `No path from s to ${v} has exactly ${k} edges.`, 'fail');
        return;
      }
      done[v] = k; gv.setBadge(v, k); pop(n);
      const walk = res.walk[v], along = edgesAlong(g, walk);
      stop = playEdges(gv, along);
      const repeats = new Set(walk).size < walk.length;
      const left = ids.filter(x => !(x in done));
      say(msg, `Right: ${walk.length > 1 ? shortWalk(walk) : 's itself'}, ${k} edges.${repeats ? ` It goes through ${walk.find((x, i) => walk.indexOf(x) !== i)} twice, so it is not a simple path.` : ''}${left.length ? '' : ' All four are labeled: these are the labels of s⁰, b⁰, c⁰, d⁰ after BFS(G′, s⁰).'}`, 'ok');
    });
    c.append(numberPicker([0, 1, 2, 3, 4, 5, 6], v => { pick = v; }), makeBtn('Restart', null, load));
    load();
  }

  /* ========================================================================
     Week 5
     ======================================================================== */
  const wedgesOf = (g, weights = g.weights) => g.edges.map(([a, b], i) => [a, b, weights[i]]);
  const fmtD = x => (x === Infinity ? '∞' : String(x));
  const nm = (g, v) => (g.labels && g.labels[v]) || v;
  const plusW = (a, w) => `${fmtD(a)} + ${w < 0 ? `(${w})` : w}`;

  /* ------------------------------------------------------------------------
     You pick the next vertex: DAG order (5L10, 5L11) or Dijkstra (5L22, 5L24)
     ------------------------------------------------------------------------ */
  function spByHand(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: you pick the next vertex</p>
      <p class="ex-hint" data-hint></p>
      <div class="ex-controls" data-c></div>
      <div class="relax-grid">
        <div class="ex-graph"></div>
        <table class="relax-table"><thead><tr><th>v</th><th>v.d</th><th>v.π</th></tr></thead><tbody data-rows></tbody></table>
      </div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), rowsBox = host.querySelector('[data-rows]'), hint = host.querySelector('[data-hint]');
    /* data-graphs: the graphs offered (default 5L11, 5L24); a graph that is not 5L11 runs Dijkstra */
    const keys = (host.dataset.graphs || '5L11,5L24').split(','), modeOf = { '5L11': 'dag', '5L24': 'dijkstra' };
    let g, ids, gv, d, pi, done, relaxes, busy, stop = () => {}, timer, mode;
    const cell = (v, k) => rowsBox.querySelector(`tr[data-v="${v}"] td:nth-child(${k})`);
    const paint = () => {
      ids.forEach(v => { gv.setBadge(v, fmtD(d[v])); gv.setNodeState(v, done.includes(v) ? 'c1' : d[v] < Infinity ? 'ready' : ''); });
      g.edges.forEach(([a, b], i) => gv.setEdgeState(`e${i}`, pi[b] === a ? 'out' : ''));
      ids.forEach(v => { cell(v, 2).textContent = fmtD(d[v]); cell(v, 3).textContent = pi[v] == null ? 'NIL' : pi[v]; });
    };
    function load(key) {
      stop(); clearTimeout(timer); busy = false;
      g = G[key]; ids = idsOf(g); mode = modeOf[key] || 'dijkstra';
      gv = gvWeighted(box, g, { badges: true });
      rowsBox.innerHTML = ids.map(v => `<tr data-v="${v}"><td>${v}</td><td></td><td></td></tr>`).join('');
      d = Object.fromEntries(ids.map(v => [v, v === g.start ? 0 : Infinity]));
      pi = Object.fromEntries(ids.map(v => [v, null])); done = []; relaxes = 0;
      hint.textContent = mode === 'dag'
        ? 'Click the vertices in an order the DAG algorithm may use: the next vertex of a topological sort. Each one relaxes its outgoing edges.'
        : 'Click the vertex Dijkstra dequeues next: one with minimal d among those not yet taken out. Each one relaxes its outgoing edges.';
      paint();
      say(msg, `INIT: ${g.start}.d = 0, every other v.d = ∞. ${mode === 'dag' ? 'Which vertex comes first in a topological sort?' : 'Every vertex is in Q. Which one is dequeued first?'}`);
    }
    function refuse(n, text, flash) {
      clearTimeout(timer); paint(); shake(n);
      flash.forEach(x => gv.setNodeState(x, 'target'));
      timer = setTimeout(paint, 1300);
      say(msg, text, 'fail');
    }
    box.addEventListener('click', e => {
      const n = e.target.closest('.node');
      if (!n) { if (e.target.closest('.edge') && !busy) say(msg, 'Click a vertex, not an edge: you choose the next vertex to process.', 'fail'); return; }
      if (busy) return; /* the running step keeps its own message; the click is ignored */
      const v = n.dataset.id, left = ids.filter(x => !done.includes(x));
      if (!left.length) { say(msg, 'Every vertex is processed. Press Restart to try again.'); return; }
      if (done.includes(v)) { refuse(n, `${v} was already processed. Every vertex is processed exactly once.`, []); return; }
      if (mode === 'dag') {
        const before = g.edges.filter(([a, b]) => b === v && !done.includes(a)).map(([a]) => a);
        if (before.length) { refuse(n, `Not yet: ${before.map(a => `(${a},${v})`).join(', ')} ${before.length === 1 ? 'is an edge' : 'are edges'} into ${v}, so ${before.join(' and ')} must come before ${v} in a topological sort.`, before); return; }
      } else {
        const min = Math.min(...left.map(x => d[x]));
        if (d[v] > min) {
          const best = left.filter(x => d[x] === min);
          refuse(n, `${v}.d = ${fmtD(d[v])}, but ${best.map(x => `${x}.d = ${fmtD(min)}`).join(' and ')} is smaller. Dijkstra dequeues a vertex with minimal d.`, best);
          return;
        }
      }
      clearTimeout(timer);
      done.push(v); paint(); pop(n);
      const out = g.edges.map((ed, i) => [ed, i]).filter(([[a]]) => a === v);
      const first = mode === 'dag'
        ? `Right: every edge into ${v} comes from a processed vertex. ${v}.d = ${fmtD(d[v])}.`
        : `Right: ${v} has the minimal d in Q, ${fmtD(d[v])}. That is its final value: d(${g.start},${v}) = ${fmtD(d[v])}.`;
      say(msg, out.length ? `${first} Now relax its ${out.length} outgoing ${out.length === 1 ? 'edge' : 'edges'}.` : `${first} No edge leaves ${v}.`, 'ok');
      busy = true;
      const steps = out.map(([[a, b], i]) => () => {
        const w = g.weights[i], better = d[a] + w < d[b], old = d[b];
        relaxes++;
        paint(); gv.setEdgeState(`e${i}`, 'active'); gv.setNodeState(b, 'target'); drawIn(gv.edgeEl(`e${i}`));
        if (better) { d[b] = d[a] + w; pi[b] = a; }
        gv.setBadge(b, fmtD(d[b])); cell(b, 2).textContent = fmtD(d[b]); cell(b, 3).textContent = pi[b] == null ? 'NIL' : pi[b];
        if (better) { pop(gv.nodeEl(b)); pop(cell(b, 2)); }
        say(msg, `relax(${a},${b}): ${fmtD(old)} > ${plusW(d[a], w)}${d[a] === Infinity ? '' : ` = ${d[a] + w}`}? ${better ? `Yes: ${b}.d = ${d[b]} and ${b}.π = ${a}.` : 'No, nothing changes.'}`);
      });
      steps.push(() => {
        busy = false; paint();
        const rest = ids.filter(x => !done.includes(x));
        if (rest.length) { say(msg, `${v} is done. ${mode === 'dag' ? 'Which vertex is next in the topological sort?' : 'Which vertex in Q has the minimal d now?'}`); return; }
        const truth = L.shortestPaths(ids, wedgesOf(g), g.start).d, ok = ids.every(x => d[x] === truth[x]);
        ids.forEach(x => pop(gv.nodeEl(x)));
        say(msg, `All ${ids.length} vertices are processed, with ${relaxes} relax calls: one per edge (m = ${g.edges.length}). ${ok ? `Every v.d equals d(${g.start},v)` : 'Some v.d is wrong'}, and the thick edges (v.π, v) are the shortest-path tree.`, ok ? 'ok' : 'fail');
      });
      stop = seq(steps, 650);
    });
    c.append(presetSelect(keys, load), makeBtn('Restart', null, () => load(host.querySelector('select').value)));
    load(keys[0]);
  }

  /* ------------------------------------------------------------------------
     Does the fix work? Shift every weight by −Δ (5L44, 5L45)
     ------------------------------------------------------------------------ */
  function shiftFix(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: does the fix work?</p>
      <p class="ex-hint">Click edges from s along the arrows to build a shortest path to t, first in G and then in G′.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let key = '5L44', g, ids, gv, weights, stage, walk, used, firstAnswer, shiftBtn;
    const sum = () => used.reduce((s, i) => s + weights[i], 0);
    const sumText = () => (used.length > 1 ? `${used.map(i => weights[i]).join(' + ').replace(/\+ -/g, '− ')} = ${sum()}` : String(sum()));
    const paint = () => {
      ids.forEach(v => gv.setNodeState(v, v === walk[walk.length - 1] ? 'cur' : walk.includes(v) ? 'ready' : ''));
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, used.includes(i) ? 'out' : ''));
    };
    const draw = () => { gv = gvWeighted(box, Object.assign({}, g, { weights })); };
    function load(k) {
      key = k || key; g = G[key]; ids = idsOf(g); weights = g.weights.slice(); stage = 'G'; walk = [g.start]; used = []; firstAnswer = null;
      draw(); paint(); shiftBtn.disabled = true;
      say(msg, `Stage 1, in G: find a shortest path from s to t. Your path: s, weight 0.`);
    }
    function shift() {
      if (stage !== 'G' || !firstAnswer) return;
      const r = L.shiftWeights(g.weights);
      weights = r.weights; stage = 'G′'; walk = [g.start]; used = [];
      draw(); paint(); shiftBtn.disabled = true;
      g.edges.forEach((_, i) => { const t = gv.edgeEl(`e${i}`).querySelector('.elabel'); if (t) setTimeout(() => pop(t), reduced() ? 0 : i * 110); });
      say(msg, `Δ = ${r.delta}, the minimal weight. Every edge gets w′(e) = w(e) − (${r.delta}) = w(e) + ${-r.delta}, so all weights are now non-negative. Stage 2, in G′: find a shortest path from s to t.`);
    }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge');
      if (!eg) { if (e.target.closest('.node')) say(msg, 'Click an edge, not a vertex: the path grows one edge at a time.', 'fail'); return; }
      const i = +eg.dataset.id.slice(1), [a, b] = g.edges[i], end = walk[walk.length - 1];
      if (end === g.target) { shake(eg); say(msg, 'Your path already reached t. Press Undo to try another.', 'fail'); return; }
      if (a !== end) { shake(eg); say(msg, `(${a},${b}) does not leave ${end}, the end of your path. A path follows the arrows.`, 'fail'); return; }
      if (walk.includes(b)) { shake(eg); say(msg, `${b} is already on your path.`, 'fail'); return; }
      walk.push(b); used.push(i); paint(); pop(gv.nodeEl(b)); drawIn(eg);
      if (b !== g.target) {
        const dead = !g.edges.some(([x]) => x === b);
        say(msg, `Your path: ${shortWalk(walk)}. Weight ${sumText()}.${dead ? ` No edge leaves ${b}, so this path cannot reach t. Press Undo.` : ''}`, dead ? 'fail' : undefined);
        return;
      }
      const best = L.shortestPaths(ids, wedgesOf(g, weights), g.start).d[g.target];
      if (sum() !== best) { shake(gv.nodeEl(b)); say(msg, `Your path: ${shortWalk(walk)}, weight ${sumText()}. It reaches t, but a lighter path exists in ${stage}. Press Undo and look again.`, 'fail'); return; }
      walk.forEach(v => pop(gv.nodeEl(v)));
      if (stage === 'G') {
        firstAnswer = walk.slice(); shiftBtn.disabled = false;
        say(msg, `Right: ${shortWalk(walk)} is a shortest path in G, of weight ${best}. Now press "Shift the weights" to build G′.`, 'ok');
        return;
      }
      const same = walk.join() === firstAnswer.join();
      const k1 = firstAnswer.length - 1, k2 = walk.length - 1, delta = -L.shiftWeights(g.weights).delta;
      say(msg, same
        ? `Right: ${shortWalk(walk)} is shortest in G′, of weight ${best}. It is the same path as in G, so on this graph the fix happens to work. Does it always?`
        : `Right: ${shortWalk(walk)} is shortest in G′, of weight ${best}. But in G a shortest path is ${shortWalk(firstAnswer)}. ==The fix fails==: a path with k edges gains ${delta}·k, so ${shortWalk(firstAnswer)} (${k1} edges) gained ${delta * k1}, and ${shortWalk(walk)} (${k2} ${k2 === 1 ? 'edge' : 'edges'}) only ${delta * k2}.`.replace(/==/g, ''), 'ok');
    });
    shiftBtn = makeBtn('Shift the weights', 'primary', shift);
    c.append(presetSelect(['5L44', '5L45'], load), shiftBtn, makeBtn('Undo', null, () => {
      if (!used.length) { say(msg, `Nothing to undo: your path is just ${walk[0]}.`); return; }
      walk.pop(); used.pop(); paint();
      say(msg, `Your path: ${shortWalk(walk)}. Weight ${sumText()}.`);
    }), makeBtn('Restart', null, () => load()));
    load('5L44');
  }

  /* ------------------------------------------------------------------------
     Bellman-Ford: choose the order of the edges, count the sweeps (5L47, 5L48)
     ------------------------------------------------------------------------ */
  function bfOrder(host) {
    /* data-graphs: the graphs offered (default 5L48). Up to 7 edges, every order is tried;
       above that (6R8 has 11), an order that follows a shortest-path tree gives the fewest. */
    const keys = (host.dataset.graphs || '5L48').split(',');
    /* data-source: whose order the graph's edge list is ('slide' by default, 'exam' on an exam page);
       data-official: an order to offer as well, as edge names (an exam's official answer) */
    const src = host.dataset.source || 'slide', official = host.dataset.official ? host.dataset.official.split(',') : null;
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: order the edges, count the sweeps</p>
      <p class="ex-hint" data-hint></p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div>
        <div class="dfs-stack"><p class="strip-name">Your edge order</p><div class="strip" data-order></div>
        <p class="strip-name">Sweeps</p><div class="sweep-log" data-log></div></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), orderBox = host.querySelector('[data-order]'), log = host.querySelector('[data-log]'), hint = host.querySelector('[data-hint]');
    let g, ids, all, n, best, slide, tried;
    let gv, chosen, d, stop = () => {}, busy = false;
    const setGraph = key => {
      g = G[key]; ids = idsOf(g); all = wedgesOf(g); n = ids.length;
      tried = all.length <= 7;
      best = tried ? L.bellmanFordBestOrder(ids, all, g.start) : L.bellmanFordTreeOrder(ids, all, g.start);
      slide = L.bellmanFordRun(ids, all, g.start);
      hint.textContent = `Click the edges in the order one sweep should relax them. When all are chosen, the sweeps run until one produces no updates, or until n − 1 = ${n - 1} sweeps are done, whichever comes first.`;
    };
    const label = i => g.edges[i].join('');
    const paint = () => {
      ids.forEach(v => { gv.setBadge(v, fmtD(d[v])); gv.setNodeState(v, v === g.start ? 'cur' : d[v] < Infinity ? 'ready' : ''); });
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, chosen.includes(i) && !busy ? 'out' : ''));
    };
    function load() {
      stop(); busy = false;
      gv = gvWeighted(box, g, { badges: true }); chosen = [];
      d = Object.fromEntries(ids.map(v => [v, v === g.start ? 0 : Infinity]));
      orderBox.innerHTML = ''; log.innerHTML = '';
      paint();
      say(msg, `INIT: ${g.start}.d = 0, the others ∞. Click the first edge of your order (${g.edges.length} edges).`);
    }
    function run() {
      const order = chosen.map(i => all[i]);
      const res = L.bellmanFordRun(ids, order, g.start);
      busy = true;
      d = Object.fromEntries(ids.map(v => [v, v === g.start ? 0 : Infinity]));
      paint();
      const steps = [];
      res.sweeps.forEach((sw, k) => {
        steps.push(() => say(msg, `Sweep ${k + 1}: relax the ${order.length} edges in your order.`));
        chosen.forEach((i, j) => steps.push(() => {
          const [a, b, w] = all[i], better = d[a] + w < d[b];
          if (better) d[b] = d[a] + w;
          paint(); gv.setEdgeState(`e${i}`, 'active');
          [...orderBox.children].forEach((t, x) => t.classList.toggle('in-out', x === j));
          if (better) pop(gv.nodeEl(b));
          say(msg, `Sweep ${k + 1}, relax(${a},${b}): ${better ? `${b}.d drops to ${d[b]}.` : 'no change.'}`);
        }));
        steps.push(() => {
          const row = document.createElement('p');
          row.className = 'sweep-row';
          row.textContent = sw.changed.length ? `Sweep ${k + 1}: ${[...new Set(sw.changed)].map(v => `${v}.d → ${sw.d[v]}`).join(', ')}` : `Sweep ${k + 1}: no updates`;
          log.appendChild(row); pop(row);
          [...orderBox.children].forEach(t => t.classList.remove('in-out'));
        });
      });
      steps.push(() => {
        busy = false; paint();
        const total = res.sweeps.length, upd = res.updating, isBest = upd === best.updating;
        const why = total === n - 1 && res.sweeps[total - 1].changed.length ? `It stopped because n − 1 = ${n - 1} sweeps were done.` : `The last sweep produced no updates, so it stopped (5L47).`;
        const howBest = tried ? `computed over all ${[...Array(g.edges.length).keys()].reduce((x, i) => x * (i + 1), 1)} orders` : 'an order that follows a shortest-path tree reaches it, and no order can do better, because the first sweep always updates something';
        say(msg, `Final: ${ids.map(v => `${v}.d = ${fmtD(d[v])}`).join(', ')}. Your order needed ${upd} ${upd === 1 ? 'sweep' : 'sweeps'} with updates, ${total} in all. ${why} ${isBest
          ? `That is the fewest possible on this graph (${howBest})${best.updating === 1 ? ': the first sweep already found every distance' : ''}.`
          : `The fewest possible is ${best.updating}: try an order where each edge of a shortest path comes before the next edge on that path. (The ${src}'s order needs ${slide.updating}.)`}`, isBest ? 'ok' : undefined);
      });
      stop = seq(steps, 420);
    }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge');
      if (!eg) { if (e.target.closest('.node') && !busy) say(msg, 'Click an edge, not a vertex: a sweep order is a list of edges.', 'fail'); return; }
      if (busy) return; /* the running sweep keeps its own message; the click is ignored */
      const i = +eg.dataset.id.slice(1);
      if (chosen.length === g.edges.length) { say(msg, 'All edges are already in your order. Press Clear to choose a new order.'); return; }
      if (chosen.includes(i)) { shake(eg); say(msg, `(${g.edges[i].join(',')}) is already in your order: one sweep relaxes every edge exactly once.`, 'fail'); return; }
      chosen.push(i); paint(); drawIn(eg);
      vertexToken(orderBox, label(i), eg);
      if (chosen.length < g.edges.length) { say(msg, `Edge ${chosen.length} of your order: (${g.edges[i].join(',')}). ${g.edges.length - chosen.length} left.`); return; }
      say(msg, `Your order: ${chosen.map(label).join(', ')}. Running the sweeps…`);
      run();
    });
    if (keys.length > 1) c.append(presetSelect(keys, k => { setGraph(k); load(); }));
    const useOrder = (idx, what) => {
      load(); chosen = idx;
      chosen.forEach(i => vertexToken(orderBox, label(i), gv.edgeEl(`e${i}`)));
      say(msg, `${what}: ${chosen.map(label).join(', ')}. Running the sweeps…`);
      run();
    };
    c.append(makeBtn(`Use the ${src}'s order`, null, () => useOrder(g.edges.map((_, i) => i), `The ${src}'s order`)));
    if (official) c.append(makeBtn('Use the official answer\'s order', null, () => useOrder(official.map(n => g.edges.findIndex(e => e.join('') === n)), 'The official answer\'s order, with the edges it leaves free put last')));
    c.append(makeBtn('Clear', null, load));
    setGraph(keys[0]);
    load();
  }

  /* ------------------------------------------------------------------------
     Exercise 2 of Recitation 5: prove or refute (5R9, 5R11)
     ------------------------------------------------------------------------ */
  function spClaims(host) {
    const keys = (host.dataset.graphs || '5R9,5R11').split(',');
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: true or false?</p>
      <p class="ex-hint" data-claim></p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), claim = host.querySelector('[data-claim]');
    const claims = {
      '5R9': {
        text: 'Claim 1: the shortest path in a graph is unique.',
        /* false iff the graph has two different shortest a→b paths */
        verdict: g => L.allShortestPaths(idsOf(g), wedgesOf(g), 'a', 'b').length < 2,
        show: g => {
          const paths = L.allShortestPaths(idsOf(g), wedgesOf(g), 'a', 'b');
          const wOf = p => p.slice(1).map((v, i) => g.weights[eIndex(g, p[i], v)]);
          return { paths, text: `On this graph there are ${paths.length} shortest paths from a to b: ${paths.map(p => `${shortWalk(p)} (${wOf(p).join(' + ')} = ${wOf(p).reduce((x, y) => x + y, 0)})`).join(' and ')}. So the claim is false.` };
        },
      },
      '5R11': {
        text: 'Claim 3: if p₁ is a shortest path from u to v and p₂ a shortest path from v to w, then p₁p₂ is a shortest path from u to w.',
        verdict: g => { const sp = L.shortestPaths(idsOf(g), wedgesOf(g), 'u'), r = L.shortestPaths(idsOf(g), wedgesOf(g), 'v'); return sp.d.v + r.d.w === sp.d.w; },
        show: g => {
          const sp = L.shortestPaths(idsOf(g), wedgesOf(g), 'u'), r = L.shortestPaths(idsOf(g), wedgesOf(g), 'v');
          return { paths: [['u', 'v', 'w'], L.pathByPi(sp.pi, 'u', 'w')], text: `p₁ = u – v weighs ${sp.d.v} and p₂ = v – w weighs ${r.d.w}, both shortest. But p₁p₂ weighs ${sp.d.v + r.d.w}, while the edge u – w weighs ${sp.d.w}. So the claim is false.` };
        },
      },
      /* Week 6, Exercise 4 (6R45-6R48). The claims are false iff the slide's graph breaks them. */
      '6R46': {
        text: 'Claim 1: let G be an undirected graph. If there exists a single BFS tree rooted at s, then G contains no cycles.',
        verdict: g => { const t = bfsTreesOf(g); return !(t.size === 1 && L.undirectedCycle(idsOf(g), g.edges)); },
        show: g => {
          const n = bfsTreesOf(g).size, cyc = L.undirectedCycle(idsOf(g), g.edges);
          /* the BFS tree s → a, s → b grows from s; the cycle is drawn as a path around it */
          const tree = [['s', 'a'], ['s', 'b']], around = (cyc || []).slice(1).map((v, k) => [cyc[k], v]);
          return { paths: [[], []], sets: [tree, around].map(t => t.map(([x, y]) => eIndex(g, x, y))), trees: [tree, around], text: `Every order of the neighbor lists gives the same BFS tree, s – a and s – b (${n} ${n === 1 ? 'tree' : 'trees'} in all, computed; shown first): a and b are both found from s. Yet the graph has the cycle ${cyc ? cyc.join(' – ') : '(none)'} (shown second). So the claim is false. (The vertex names a, b are added.)` };
        },
      },
      '6R48': {
        text: 'Claim 2: let G be an undirected graph. We perform DFS(s) followed by BFS(s), with the same data structure in both runs. If u is a leaf in the DFS tree, then it must be a leaf in the BFS tree.',
        verdict: g => { const r = dfsBfsLeaves(g); return !r.bad.length; },
        show: g => {
          const r = dfsBfsLeaves(g), u = r.bad[0];
          const kids = r.bfs.tree.filter(([a]) => a === u).map(([, b]) => b);
          const idx = t => t.map(([a, b]) => eIndex(g, a, b));
          return { paths: [[], []], sets: [idx(r.dfs.tree), idx(r.bfs.tree)], trees: [r.dfs.tree, r.bfs.tree], text: `With the neighbors in alphabetical order (added; the slide gives no lists), DFS(S) visits ${r.dfs.order.join(', ')}, and ${u} is a leaf of its tree (shown first). BFS(S) visits ${r.bfs.order.join(', ')}, and ${u} is the parent of ${kids.join(', ')} in its tree (shown second). So the claim is false.` };
        },
      },
    };
    /* Past exam 2004, Part B 1: no "same data structure", so the two runs may order the neighbors differently */
    claims['2004E8'] = {
      text: 'Claim: G is a connected undirected graph. Run BFS(s) and DFS(s). If u is a leaf in the DFS tree, then u is a leaf in the BFS tree.',
      intro: 'The exam\'s counterexample: a cycle of length 4 (the names S, a, b, c are added). True or false?',
      verdict: g => !L.leafGap(idsOf(g), g.edges, g.start, false),
      show: g => {
        const ids = idsOf(g), r = L.leafGap(ids, g.edges, g.start, false), same = L.leafGap(ids, g.edges, g.start, true);
        const kids = r.bfs.filter(([a]) => a === r.u).map(([, b]) => b);
        const idx = t => t.map(([a, b]) => eIndex(g, a, b));
        const first = t => t.filter(([a]) => a === g.start).map(([, b]) => b);
        return { paths: [[], []], sets: [idx(r.dfs), idx(r.bfs)], trees: [r.dfs, r.bfs], text: `DFS(S) can enter ${first(r.dfs)[0]} first and go around the cycle, so ${r.u} is a leaf of its tree (shown first). BFS(S) can take ${first(r.bfs).join(' before ')}, and then ${r.u} is the parent of ${kids.join(', ')} (shown second). So the claim is false. Note: the two runs read S's neighbors in different orders. With the same lists in both runs, the 4-cycle has ${same ? 'a' : 'no'} counterexample (computed over every order).` };
      },
    };
    let key, g, gv, stop = () => {};
    function load(k) {
      stop(); key = k; g = G[key];
      gv = gvWeighted(box, g); claim.textContent = claims[key].text;
      say(msg, claims[key].intro ? claims[key].intro : key === '6R46' ? 'Is the claim true or false? The slide draws no graph: this is its "simple cycle of length 3", drawn here, with the names a and b added.' : 'Is the claim true or false? The graph is the one on the slide.');
    }
    const answer = said => {
      stop();
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, ''));
      const truth = claims[key].verdict(g), r = claims[key].show(g);
      const states = ['out', 'blocked'];
      const timers = r.paths.map((p, j) => setTimeout(() => {
        g.edges.forEach((_, i) => { if (gv.edgeEl(`e${i}`).dataset.state === states[j]) gv.setEdgeState(`e${i}`, ''); });
        /* each edge grows from the vertex the run comes from: the parent in a tree, the earlier vertex on a path */
        const from = r.trees ? r.trees[j].map(([a]) => a) : p;
        (r.sets ? r.sets[j] : edgesAlong(g, p)).forEach((i, k) => { gv.setEdgeState(`e${i}`, states[j]); drawFrom(gv, g, i, from[k]); });
      }, reduced() ? 0 : j * 900));
      stop = () => timers.forEach(clearTimeout);
      if (said === truth) say(msg, `Right. ${r.text}`, 'ok');
      else { shake(box); say(msg, `Not quite. ${r.text}`, 'fail'); }
    };
    c.append(presetSelect(keys, load), makeBtn('True', null, () => answer(true)), makeBtn('False', null, () => answer(false)));
    load(keys[0]);
  }
  /* Neighbor lists in alphabetical order (for the BFS/DFS claims of 6R48) */
  const sortedLists = g => { const adj = neighborsOf(g); for (const v in adj) adj[v].sort(); return adj; };
  /* Every BFS tree from g.start, over every order of the neighbor lists */
  function bfsTreesOf(g) {
    const ids = idsOf(g), adj = neighborsOf(g), out = new Set();
    const perms = a => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));
    (function pick(i, lists) {
      if (i === ids.length) { out.add(L.bfsRun(lists, g.start).tree.map(e => e.slice().sort().join('')).sort().join(' ')); return; }
      perms(adj[ids[i]]).forEach(p => pick(i + 1, Object.assign({}, lists, { [ids[i]]: p })));
    })(0, {});
    return out;
  }
  function dfsBfsLeaves(g) {
    const lists = sortedLists(g), dfs = L.dfsRun(lists, g.start), bfs = L.bfsRun(lists, g.start);
    const leaves = t => idsOf(g).filter(v => !t.some(([a]) => a === v));
    const bfsLeaves = leaves(bfs.tree);
    return { dfs, bfs, bad: leaves(dfs.tree).filter(v => !bfsLeaves.includes(v)) };
  }

  /* ========================================================================
     Week 6
     ======================================================================== */
  const supN = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
  /* Reads what the student typed: 5, -3, −3 (a typographic minus), ∞ or inf */
  const readNum = text => {
    const t = String(text).trim().replace(/−/g, '-').toLowerCase();
    if (t === '∞' || t === 'inf' || t === 'infinity') return Infinity;
    return /^-?\d+$/.test(t) ? +t : null;
  };
  const numInput = (label, size = 4) => {
    const wrap = document.createElement('label');
    wrap.className = 'algo-field';
    wrap.innerHTML = `${label} <input type="text" inputmode="numeric" class="ex-input" size="${size}" autocomplete="off">`;
    return wrap;
  };
  /* Two matrices, δᵏ⁻¹ and δᵏ, with the classes of the Floyd-Warshall animation */
  function fwTables(box, names) {
    const table = m => `<div class="fw-mat" data-m="${m}"><p class="strip-name" data-h></p><table><thead><tr><th></th>${names.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead>
      <tbody>${names.map((x, i) => `<tr><th scope="row">${x}</th>${names.map((_, j) => `<td data-i="${i}" data-j="${j}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    box.innerHTML = `<div class="fw-mats">${table('prev')}${table('cur')}</div>`;
    const out = {};
    for (const m of ['prev', 'cur']) {
      const el = box.querySelector(`[data-m="${m}"]`);
      out[m] = { box: el, head: el.querySelector('[data-h]'), cells: names.map((_, i) => names.map((__, j) => el.querySelector(`td[data-i="${i}"][data-j="${j}"]`))) };
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     Fill in the Bellman-Ford table of 6L10, cell by cell
     ------------------------------------------------------------------------ */
  function bfTable(host) {
    const g = G[host.dataset.graphs || '6L10'], ids = idsOf(g), all = wedgesOf(g);
    const run = L.bellmanFordRun(ids, all, g.start);
    const rowsN = run.sweeps.length;
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: fill in the table</p>
      <p class="ex-hint">The edges are relaxed in the ${host.dataset.source || 'slide'}'s order, ${g.edges.map(e => e.join('')).join(', ')}. For each cell, type the new value of v.d after relax(u, v), or press "No change".</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div>
        <div class="table-wrap"><table class="bf-table"><thead><tr><th></th>${g.edges.map(e => `<th>${e.join('')}</th>`).join('')}</tr></thead>
        <tbody>${run.sweeps.map((_, r) => `<tr><th>Sweep ${r + 1}</th>${g.edges.map((__, e) => `<td data-r="${r}" data-e="${e}"></td>`).join('')}</tr>`).join('')}</tbody></table></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    const cellAt = (r, e) => host.querySelector(`td[data-r="${r}"][data-e="${e}"]`);
    const inp = numInput('v.d =');
    const field = inp.querySelector('input');
    let gv, d, r, e, changedThisSweep;
    const paint = () => {
      ids.forEach(v => { gv.setBadge(v, fmtD(d[v])); gv.setNodeState(v, v === g.start ? 'cur' : d[v] < Infinity ? 'ready' : ''); });
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, r < rowsN && i === e ? 'active' : ''));
      host.querySelectorAll('td[data-r]').forEach(td => td.classList.toggle('now', +td.dataset.r === r && +td.dataset.e === e));
    };
    const ask = () => {
      const [u, v] = g.edges[e];
      say(msg, `Sweep ${r + 1}, edge ${u}${v}: relax(${u},${v}). What is ${v}.d now?`);
      field.value = ''; field.focus({ preventScroll: true });
    };
    function load() {
      gv = gvWeighted(box, g, { badges: true });
      d = Object.fromEntries(ids.map(v => [v, v === g.start ? 0 : Infinity]));
      r = 0; e = 0; changedThisSweep = 0;
      host.querySelectorAll('td[data-r]').forEach(td => { td.textContent = ''; td.classList.remove('down'); });
      paint();
      say(msg, `INIT: ${g.start}.d = 0, every other v.d = ∞. Sweep 1, edge ${g.edges[0].join('')}: what is ${g.edges[0][1]}.d after relax(${g.edges[0].join(',')})?`);
    }
    function answer(said) {
      if (r >= rowsN) { say(msg, 'The table is complete. Press Restart to fill it again.'); return; }
      const [u, v, w] = all[e], better = d[u] + w < d[v], value = d[u] + w, old = d[v];
      const right = better ? said === value : said === 'same';
      const cell = cellAt(r, e);
      if (said === null) { shake(field); say(msg, 'Type a whole number (for example 5 or −3), or press "No change".', 'fail'); return; }
      if (!right) {
        shake(cell); shake(field);
        say(msg, `Not quite. Compare ${v}.d = ${fmtD(old)} with ${u}.d + w(${u},${v}) = ${plusW(d[u], w)}, using the values on the graph now. relax changes ${v}.d only if the second is smaller.`, 'fail');
        return;
      }
      if (better) { d[v] = value; changedThisSweep++; cell.textContent = `${v}.d = ${value}`; cell.classList.add('down'); }
      else cell.textContent = '–';
      pop(cell); drawIn(gv.edgeEl(`e${e}`));
      const why = better
        ? `Right: ${fmtD(old)} > ${plusW(d[u], w)} = ${value}, so ${v}.d becomes ${value}.`
        : `Right: ${fmtD(old)} > ${plusW(d[u], w)}${d[u] === Infinity ? ' = ∞' : ` = ${value}`} is false, so nothing changes.`;
      e++;
      if (e === g.edges.length) {
        const made = changedThisSweep;
        r++; e = 0; changedThisSweep = 0;
        paint(); if (better) pop(gv.nodeEl(v));
        if (r === rowsN) {
          ids.forEach(x => pop(gv.nodeEl(x)));
          say(msg, `${why} Sweep ${r} ${made ? `made ${made} ${made === 1 ? 'update' : 'updates'}` : 'made no updates, so Bellman-Ford stops'}. Final: ${ids.map(x => `${x}.d = ${fmtD(d[x])}`).join(', ')}. That is d(${g.start}, v) for every v, after ${run.updating} ${run.updating === 1 ? 'sweep' : 'sweeps'} with updates.`, 'ok');
          return;
        }
        say(msg, `${why} Sweep ${r} is done, with ${made} ${made === 1 ? 'update' : 'updates'}, so another sweep follows. Sweep ${r + 1}, edge ${g.edges[0].join('')}: what is ${g.edges[0][1]}.d now?`, 'ok');
      } else {
        paint(); if (better) pop(gv.nodeEl(v));
        say(msg, `${why} Next, edge ${g.edges[e].join('')}: what is ${g.edges[e][1]}.d after relax(${g.edges[e].join(',')})?`, 'ok');
      }
      field.value = '';
    }
    field.addEventListener('keydown', ev => { if (ev.key === 'Enter') answer(readNum(field.value)); });
    c.append(inp, makeBtn('Enter', 'primary', () => answer(readNum(field.value))), makeBtn('No change', null, () => answer('same')), makeBtn('Restart', null, load));
    load();
  }

  /* ------------------------------------------------------------------------
     How many edges in the shortest path from s to …? (6R5-6R7)
     ------------------------------------------------------------------------ */
  function spEdgeCount(host) {
    const g = G[host.dataset.graphs || '6R8'], ids = idsOf(g), targets = (host.dataset.targets || 'A,B,D').split(',');
    const sp = L.shortestPaths(ids, wedgesOf(g), g.start);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: how many edges in the shortest path?</p>
      <p class="ex-hint" data-hint></p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), hint = host.querySelector('[data-hint]');
    let gv, walk, used, t, ti, solved;
    const sum = () => used.reduce((x, i) => x + g.weights[i], 0);
    const sumText = () => (used.length > 1 ? `${used.map(i => g.weights[i]).join(' + ').replace(/\+ -/g, '− ')} = ${sum()}` : String(sum()));
    const paint = () => {
      ids.forEach(v => gv.setNodeState(v, v === t ? 'target' : v === walk[walk.length - 1] ? 'cur' : walk.includes(v) ? 'ready' : ''));
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, used.includes(i) ? 'out' : ''));
    };
    function start(k) {
      ti = k; t = targets[ti]; walk = [g.start]; used = []; solved = false;
      gv = gv || gvWeighted(box, g);
      hint.textContent = `Build the shortest path from ${g.start} to ${t}: click its edges one by one, starting at ${g.start}, along the arrows.`;
      paint();
      say(msg, `Target ${ti + 1} of ${targets.length}: ${t}. Your path: ${g.start}, weight 0.`);
    }
    box.addEventListener('click', ev => {
      const eg = ev.target.closest('.edge');
      if (solved) { if (eg || ev.target.closest('.node')) say(msg, 'This path is done. Press "Next vertex" or Restart.'); return; }
      if (!eg) { if (ev.target.closest('.node')) say(msg, 'Click an edge, not a vertex: the path grows one edge at a time.', 'fail'); return; }
      const i = +eg.dataset.id.slice(1), [a, b] = g.edges[i], end = walk[walk.length - 1];
      if (a !== end) { shake(eg); say(msg, `(${a},${b}) does not leave ${end}, the end of your path. A path follows the arrows.`, 'fail'); return; }
      if (walk.includes(b)) { shake(eg); say(msg, `${b} is already on your path.`, 'fail'); return; }
      walk.push(b); used.push(i); paint(); pop(gv.nodeEl(b)); drawIn(eg);
      if (b !== t) { say(msg, `Your path: ${shortWalk(walk)}. Weight ${sumText()}, ${used.length} ${used.length === 1 ? 'edge' : 'edges'}.`); return; }
      if (sum() !== sp.d[t]) { shake(gv.nodeEl(b)); say(msg, `Your path: ${shortWalk(walk)}, weight ${sumText()}. It reaches ${t}, but a lighter path exists: some negative edges are worth a detour. Press Undo and look again.`, 'fail'); return; }
      solved = true;
      walk.forEach(v => pop(gv.nodeEl(v)));
      const next = ti + 1 < targets.length;
      say(msg, `Right: ${shortWalk(walk)} weighs ${sumText()} = d(${g.start},${t}), and it has ${used.length} edges. So [[bellman-ford|Bellman-Ford]] finds d(${g.start},${t}) within ${used.length} sweeps, whatever the order of the edges.${next ? ' Press "Next vertex".' : ' All three are done.'}`.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1'), 'ok');
    });
    c.append(makeBtn('Undo', null, () => {
      if (solved) { say(msg, 'This path is done. Press "Next vertex" or Restart.'); return; }
      if (!used.length) { say(msg, `Nothing to undo: your path is just ${walk[0]}.`); return; }
      walk.pop(); used.pop(); paint();
      say(msg, `Your path: ${shortWalk(walk)}. Weight ${sumText()}.`);
    }), makeBtn('Next vertex', 'primary', () => start((ti + 1) % targets.length)), makeBtn('Restart', null, () => start(ti)));
    start(0);
  }

  /* ------------------------------------------------------------------------
     Floyd-Warshall by hand: find the cells of δᵏ that go down (6L25-6L30)
     ------------------------------------------------------------------------ */
  function fwByHand(host) {
    const g = G[host.dataset.graphs || '6L25'], ids = idsOf(g), n = ids.length, run = L.floydWarshall(ids, wedgesOf(g));
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: compute δᵏ yourself</p>
      <p class="ex-hint">For each k, click a cell of δᵏ that goes down and type its new value. When every such cell is done, press "δᵏ is done". The cells that stay keep the value of δᵏ⁻¹.</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div><div data-mats></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    const T = fwTables(host.querySelector('[data-mats]'), ids);
    const inp = numInput('new value'), field = inp.querySelector('input');
    let gv, k, sel, cur, found, doneBtn;
    const sumT = (a, b) => `${fmtD(a)} + ${b < 0 ? `(${b})` : fmtD(b)}`;
    const goesDown = (i, j) => run.steps[k][i][j] < run.steps[k - 1][i][j];
    const paint = () => {
      const P = run.steps[k - 1], kk = k - 1;
      T.prev.head.textContent = `δ${supN(k - 1)}`;
      T.cur.head.textContent = k > n ? `δ${supN(n)}` : `δ${supN(k)}: click a cell that goes down`;
      T.prev.cells.forEach((row, i) => row.forEach((td, j) => {
        td.textContent = fmtD(P[i][j]);
        td.classList.toggle('rowk', i === kk); td.classList.toggle('colk', j === kk);
        td.classList.toggle('read-ij', !!sel && sel[0] === i && sel[1] === j);
        td.classList.toggle('read-via', !!sel && ((i === sel[0] && j === kk) || (i === kk && j === sel[1])));
      }));
      T.cur.cells.forEach((row, i) => row.forEach((td, j) => {
        td.textContent = fmtD(cur[i][j]);
        td.classList.toggle('now', !!sel && sel[0] === i && sel[1] === j);
        td.classList.toggle('down', found.has(`${i},${j}`));
        td.classList.add('pick');
      }));
      ids.forEach((v, i) => gv.setNodeState(v, sel && i === sel[0] ? 'cur' : sel && i === sel[1] ? 'target' : i === kk ? 'ready' : ''));
    };
    function setK(newK) {
      k = newK; sel = null; found = new Set(); cur = run.steps[k - 1].map(r => r.slice());
      doneBtn.textContent = `δ${supN(k)} is done`;
      paint();
    }
    function load() {
      gv = gvWeighted(box, g);
      setK(1);
      say(msg, `δ⁰ is the edge weights (6L22). k = 1: which cells go down when paths may pass through ${ids[0]}? The shaded row and column of δ⁰ are what you add.`);
    }
    T.cur.box.addEventListener('click', ev => {
      const td = ev.target.closest('td[data-i]');
      if (!td) return; /* a click between the cells */
      if (k > n) { say(msg, `Every matrix is filled: δ${supN(n)} holds every distance.`); return; }
      sel = [+td.dataset.i, +td.dataset.j]; paint(); pop(td);
      const [i, j] = sel, kk = k - 1;
      say(msg, `(${ids[i]},${ids[j]}): compare δ${supN(k - 1)}(${ids[i]},${ids[j]}) = ${fmtD(run.steps[k - 1][i][j])} with δ${supN(k - 1)}(${ids[i]},${ids[kk]}) + δ${supN(k - 1)}(${ids[kk]},${ids[j]}), the two cells outlined in blue. Type the value of δ${supN(k)}(${ids[i]},${ids[j]}).`);
      field.value = ''; field.focus({ preventScroll: true });
    });
    function enter() {
      if (k > n) { say(msg, `Every matrix is filled: δ${supN(n)} holds every distance.`); return; }
      if (!sel) { say(msg, 'First click a cell of δᵏ.', 'fail'); return; }
      const v = readNum(field.value), [i, j] = sel, kk = k - 1, P = run.steps[k - 1], want = run.steps[k][i][j];
      const td = T.cur.cells[i][j];
      if (v === null) { shake(field); say(msg, 'Type a whole number, for example 4 or −1 (or ∞).', 'fail'); return; }
      const via = P[i][kk] + P[kk][j];
      if (v !== want) {
        shake(td); shake(field);
        say(msg, `Not quite. δ${supN(k)}(${ids[i]},${ids[j]}) = min{ δ${supN(k - 1)}(${ids[i]},${ids[j]}), δ${supN(k - 1)}(${ids[i]},${ids[kk]}) + δ${supN(k - 1)}(${ids[kk]},${ids[j]}) }. Read the three outlined cells of δ${supN(k - 1)} again.`, 'fail');
        return;
      }
      cur[i][j] = want;
      if (goesDown(i, j)) found.add(`${i},${j}`);
      paint(); pop(td);
      const left = run.steps[k].flatMap((r, a) => r.map((_, b) => (goesDown(a, b) && !found.has(`${a},${b}`) ? 1 : 0))).reduce((x, y) => x + y, 0);
      say(msg, goesDown(i, j)
        ? `Right: through ${ids[kk]}, ${sumT(P[i][kk], P[kk][j])} = ${via} < ${fmtD(P[i][j])}, so δ${supN(k)}(${ids[i]},${ids[j]}) = ${want}: the path ${ids[i]} → … → ${ids[kk]} → … → ${ids[j]} is shorter. ${left ? 'Find the next cell that goes down.' : `That is every cell that goes down: press "δ${supN(k)} is done".`}`
        : `Right: ${fmtD(want)}. This cell does not go down (${sumT(P[i][kk], P[kk][j])}${P[i][kk] === Infinity || P[kk][j] === Infinity ? ' = ∞' : ` = ${via}`} is not less than ${fmtD(P[i][j])}). Look for a cell that does.`, 'ok');
      field.value = '';
    }
    function done() {
      if (k > n) { say(msg, 'All of δ¹ … δⁿ are done. Press Restart to compute them again.'); return; }
      const missing = run.steps[k].flatMap((r, a) => r.map((_, b) => (goesDown(a, b) && !found.has(`${a},${b}`) ? [a, b] : null))).filter(Boolean);
      if (missing.length) {
        shake(T.cur.box);
        say(msg, `Not yet: ${missing.length} more ${missing.length === 1 ? 'cell goes' : 'cells go'} down in δ${supN(k)}. Only a pair (i, j) with both δ${supN(k - 1)}(i,${ids[k - 1]}) and δ${supN(k - 1)}(${ids[k - 1]},j) finite can change: look along the shaded row and column.`, 'fail');
        return;
      }
      const from = T.cur.box.getBoundingClientRect();
      const count = found.size;
      if (k === n) {
        k = n + 1; sel = null;
        T.prev.head.textContent = `δ${supN(n - 1)}`; T.cur.head.textContent = `δ${supN(n)}: the shortest paths`;
        T.cur.cells.forEach(row => row.forEach(td => td.classList.remove('now', 'pick')));
        ids.forEach(v => gv.setNodeState(v, ''));
        T.cur.cells.forEach(row => row.forEach(td => pop(td)));
        say(msg, `Right: δ${supN(n)} had ${count} ${count === 1 ? 'cell' : 'cells'} going down. δ${supN(n)}(i, j) is the shortest path from i to j for every pair (6L31), and every diagonal cell is ${run.negative ? 'not ' : ''}0${run.negative ? '' : ', so there is no negative cycle (6L32)'}.`, 'ok');
        return;
      }
      setK(k + 1);
      const to = T.prev.box.getBoundingClientRect();
      anim(T.prev.box, [{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`, opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 500, easing: 'cubic-bezier(.3,.7,.2,1)' });
      say(msg, `Right: δ${supN(k - 1)} is done, with ${count} ${count === 1 ? 'cell' : 'cells'} going down. It becomes the left matrix. k = ${k}: paths may now also pass through ${ids[k - 1]}.`, 'ok');
    }
    field.addEventListener('keydown', ev => { if (ev.key === 'Enter') enter(); });
    doneBtn = makeBtn('δ¹ is done', 'primary', done);
    c.append(inp, makeBtn('Enter', null, enter), doneBtn, makeBtn('Restart', null, load));
    load();
  }

  /* ------------------------------------------------------------------------
     Exercise 2 of Recitation 6: true or false about a Floyd-Warshall run
     (6R27-6R34). Each claim is judged on a graph that satisfies the premise: the
     counterexamples of 6R28 and 6R30. Claims 3 and 4 are true in general; the
     random test in tools/checks/week6.js backs them.
     ------------------------------------------------------------------------ */
  function fwClaims(host) {
    const recPremise = 'G is a directed graph with arbitrary weights (no negative cycles) and n > 10 vertices. For a pair i, j, the value of δ(i,j) decreases for the first time (from ∞ to a finite value) when δ⁶(i,j) is calculated. Also, δⁿ(i,j) = δ⁶(i,j).';
    const facts = key => {
      const g = G[key], ids = idsOf(g), r = L.floydWarshall(ids, wedgesOf(g)), i = ids.indexOf(g.i), j = ids.indexOf(g.j);
      const seq = r.steps.map(M => M[i][j]);
      const paths = L.allShortestPaths(ids, wedgesOf(g), g.i, g.j);
      return { g, seq, paths, inner: p => p.slice(1, -1).map(Number) };
    };
    const recClaims = [
      { key: '6R28', slide: '6R28', text: '1. Every shortest path from i to j passes only in {1,2,3,4,5,6} as internal nodes.',
        verdict: f => f.paths.every(p => f.inner(p).every(x => x <= 6)),
        why: f => `False (6R28): it is possible, for example, that i–7–j is another shortest path. In this graph, ${f.paths.map(p => p.map(v => nm(f.g, v)).join('–')).join(' and ')} both weigh ${f.seq[f.seq.length - 1]}, and one of them uses vertex 7.` },
      { key: '6R30', slide: '6R30', text: '2. There are at least 6 different shortest paths between i and j.',
        verdict: f => f.paths.length >= 6,
        why: f => `False (6R30): for example, if the only edges are i–6 and 6–j. Here there ${f.paths.length === 1 ? 'is exactly one shortest path' : `are ${f.paths.length}`}, ${f.paths.map(p => p.map(v => nm(f.g, v)).join('–')).join(', ')}.` },
      { key: '6R30', slide: '6R32', text: '3. There exists a shortest path from i to j that passes only in {1,2,3,4,5,6} as internal nodes.',
        verdict: f => f.seq[6] === f.seq[f.seq.length - 1],
        why: f => `True (6R32): because δⁿ(i,j) = δ⁶(i,j). δ⁶(i,j) is the length of a shortest path among those whose internal vertices are in {1,…,6}, and it equals δⁿ(i,j), the length of a shortest path. Here δ⁶(i,j) = δ¹¹(i,j) = ${f.seq[6]}.` },
      { key: '6R30', slide: '6R34', text: '4. There is no path from i to j that passes only in {1,2,3,4,5} as internal nodes.',
        verdict: f => f.seq[5] === Infinity,
        why: f => `True (6R34): otherwise the value of δ(i,j) would be finite before δ⁶(i,j) is calculated. Here δ⁵(i,j) = ${fmtD(f.seq[5])}.` },
    ];
    /* data-set picks the question: Recitation 6 Exercise 2 (default), or a past exam's version */
    const sets = {
      '6R': { premise: recPremise, claims: recClaims, first: 6,
        intro: 'The graph is an example with n = 11 that satisfies the premise (added: i is vertex 10, j is vertex 11). δ(i,j) is ∞ up to δ⁵ and first finite at δ⁶, and δ¹¹ = δ⁶. True or false?' },
      '2004E5': { first: 5,
        premise: 'G has arbitrary weights (no negative cycles). During Floyd-Warshall, for some pair i, j, the value of δ(i,j) does not change from the 5th iteration (when δ⁵(i,j) is computed) until the end of the run.',
        intro: 'The graph is an example with n = 8 that satisfies the premise (added: i is vertex 7, j is vertex 8, every weight is 1). δ(i,j) is first finite at δ⁵ and stays the same up to δ⁸. Is each option true or false?',
        claims: [
          { key: '2004E5', text: '1. Every shortest path between i and j passes only through the vertices i, j, 1, 2, 3, 4, 5.',
            verdict: f => f.paths.every(p => f.inner(p).every(x => x <= 5)),
            why: f => `False: here ${f.paths.map(p => p.map(v => nm(f.g, v)).join('–')).join(' and ')} both weigh ${f.seq[f.seq.length - 1]}, and the second passes through vertex 6. δ only changes when it goes down, so a second shortest path found later leaves δ(i,j) as it was.` },
          { key: '2004E5', text: '2. There are at least five different shortest paths between i and j.',
            verdict: f => f.paths.length >= 5,
            why: f => `False: here there ${f.paths.length === 1 ? 'is exactly one shortest path' : `are only ${f.paths.length}`}, ${f.paths.map(p => p.map(v => nm(f.g, v)).join('–')).join(', ')}.` },
          { key: '2004E5', text: '3. There is a shortest path between i and j that passes only through the vertices i, j, 1, 2, 3, 4, 5.',
            verdict: f => f.seq[5] === f.seq[f.seq.length - 1],
            why: f => `True: δ⁵(i,j) is the length of a shortest path whose internal vertices are in {1,…,5}, and it equals δⁿ(i,j), the length of a shortest path. Here δ⁵(i,j) = δ⁸(i,j) = ${fmtD(f.seq[5])}.` },
        ] },
      '2005E3': { first: 6,
        premise: 'G has arbitrary weights (no negative cycles). During Floyd-Warshall, for some pair i, j, the value of δ(i,j) goes down in the 6th iteration and does not change from the calculation of δ⁶(i,j) until the end of the run.',
        intro: 'Each option is shown on an example with n = 8 that satisfies the premise (added: i is vertex 7, j is vertex 8). δ(i,j) goes down at δ⁶ and stays the same up to δ⁸. Is each option true or false?',
        claims: [
          { key: '2005E3a', text: '1. There is a shortest path between i and j with at most 6 edges.',
            verdict: f => f.paths.some(p => p.length - 1 <= 6),
            why: f => `False: here the only shortest path is ${f.paths.map(p => p.map(v => nm(f.g, v)).join('–')).join(', ')}, with ${f.paths[0].length - 1} edges. It passes through all of 1, …, 6, and i and j are on it too.` },
          { key: '2005E3a', text: '2. There is a shortest path between i and j that passes through vertex 6.',
            verdict: f => f.paths.some(p => f.inner(p).includes(6)),
            why: f => `True: δ⁶(i,j) = ${fmtD(f.seq[6])} < δ⁵(i,j) = ${fmtD(f.seq[5])}, so the shortest path among those with internal vertices in {1,…,6} must use 6 (otherwise δ⁵ would already have it). It never changes after δ⁶, so δ⁶(i,j) = δ⁸(i,j) is the length of a shortest path: that path passes through 6.` },
          { key: '2005E3b', text: '3. There is a shortest path between i and j that passes through all the vertices {1,2,3,4,5,6}.',
            verdict: f => f.paths.some(p => [1, 2, 3, 4, 5, 6].every(x => f.inner(p).includes(x))),
            why: f => `False: here δ(i,j) also goes down at δ⁶ (${fmtD(f.seq[5])} → ${fmtD(f.seq[6])}), but the only shortest path is ${f.paths.map(p => p.map(v => nm(f.g, v)).join('–')).join(', ')}. Vertices 1, …, 5 may be internal vertices, but nothing forces them to be.` },
        ] },
    };
    const S = sets[host.dataset.set || '6R'], premise = S.premise, claims = S.claims;
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: true or false?</p>
      <p class="ex-hint">${premise}</p>
      <div class="ex-controls" data-claims></div>
      <p class="fw-claim" data-claim></p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <p class="strip-name">δᵏ(i, j) for k = 0, 1, …, n (computed on the graph above)</p>
      <div class="seq-chips" data-seq></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const cb = host.querySelector('[data-claims]'), c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), claimBox = host.querySelector('[data-claim]'), seqBox = host.querySelector('[data-seq]');
    let q, f, gv, stop = () => {};
    const seg = document.createElement('div');
    seg.className = 'seg small'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Claim');
    seg.innerHTML = claims.map((_, x) => `<button type="button" data-q="${x}" aria-pressed="false">Claim ${x + 1}</button>`).join('');
    seg.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) load(+b.dataset.q); });
    cb.append(seg);
    function load(x) {
      stop(); q = claims[x]; f = facts(q.key);
      seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.q === x)));
      claimBox.textContent = q.text;
      gv = gvWeighted(box, f.g);
      seqBox.innerHTML = f.seq.map((v, k) => `<span class="seq-chip${k === S.first ? ' first' : ''}"><small>δ${supN(k)}</small>${fmtD(v)}</span>`).join('');
      say(msg, S.intro);
    }
    function answer(said) {
      stop();
      const truth = q.verdict(f), chips = [...seqBox.children];
      f.g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, ''));
      const timers = chips.map((ch, k) => setTimeout(() => pop(ch), reduced() ? 0 : k * 70));
      f.paths.forEach((p, k) => timers.push(setTimeout(() => edgesAlong(f.g, p).forEach(i => { gv.setEdgeState(`e${i}`, k ? 'blocked' : 'out'); drawIn(gv.edgeEl(`e${i}`)); }), reduced() ? 0 : 400 + k * 700)));
      stop = () => timers.forEach(clearTimeout);
      if (said === truth) say(msg, `Right. ${q.why(f)}`, 'ok');
      else { shake(claimBox); say(msg, `Not quite. ${q.why(f)}`, 'fail'); }
    }
    c.append(makeBtn('True', null, () => answer(true)), makeBtn('False', null, () => answer(false)));
    load(0);
  }

  /* ------------------------------------------------------------------------
     Exercise 3 of Recitation 6: the cheapest taxed path (6R36, 6R37)
     ------------------------------------------------------------------------ */
  function taxPath(host) {
    const sets = { '6R36': ['c', 'a'], '6R37': ['t'] };
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: the cheapest path, with the tax</p>
      <p class="ex-hint" data-hint></p>
      <div class="ex-controls" data-c></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), hint = host.querySelector('[data-hint]');
    let key, g, ids, gv, walk, used, t, ti, solved, best, naive;
    const ws = () => used.map(i => g.weights[i]);
    const costText = () => {
      const w = ws(), plain = w.reduce((a, b) => a + b, 0), odd = w.length % 2 === 1;
      return w.length ? `${w.length} ${w.length === 1 ? 'edge' : 'edges'} (${odd ? 'odd: the last edge costs double' : 'even: no tax'}), cost ${odd ? `${w.slice(0, -1).concat(`2·${w[w.length - 1]}`).join(' + ')} = ${L.taxedCost(w)}` : `${w.join(' + ')} = ${plain}`}` : 'cost 0';
    };
    const paint = () => {
      ids.forEach(v => gv.setNodeState(v, v === t ? 'target' : v === walk[walk.length - 1] ? 'cur' : walk.includes(v) ? 'ready' : ''));
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, used.includes(i) ? 'out' : ''));
    };
    function start(k, x) {
      if (k) { key = k; g = G[key]; ids = idsOf(g); gv = gvWeighted(box, g); best = L.taxDistances(ids, wedgesOf(g), g.start); naive = L.taxNaive(ids, wedgesOf(g), g.start); }
      ti = x; t = sets[key][ti]; walk = [g.start]; used = []; solved = false;
      hint.textContent = `Find the cheapest path from ${g.start} to ${t} under the tax rule: click its edges from ${g.start}, along the arrows. A path with an odd number of edges pays its last edge twice.`;
      paint();
      say(msg, `Your path: ${g.start}, cost 0.`);
    }
    box.addEventListener('click', ev => {
      const eg = ev.target.closest('.edge');
      if (solved) { if (eg || ev.target.closest('.node')) say(msg, 'This path is done. Press "Next vertex" or Restart.'); return; }
      if (!eg) { if (ev.target.closest('.node')) say(msg, 'Click an edge, not a vertex: the path grows one edge at a time.', 'fail'); return; }
      const i = +eg.dataset.id.slice(1), [a, b] = g.edges[i], end = walk[walk.length - 1];
      if (a !== end) { shake(eg); say(msg, `(${a},${b}) does not leave ${end}, the end of your path. A path follows the arrows.`, 'fail'); return; }
      if (walk.includes(b)) { shake(eg); say(msg, `${b} is already on your path.`, 'fail'); return; }
      walk.push(b); used.push(i); paint(); pop(gv.nodeEl(b)); drawIn(eg);
      if (b !== t) { say(msg, `Your path: ${shortWalk(walk)}: ${costText()}.`); return; }
      const cost = L.taxedCost(ws());
      if (cost !== best[t]) { shake(gv.nodeEl(b)); say(msg, `Your path: ${shortWalk(walk)}: ${costText()}. A cheaper path to ${t} exists. Press Undo and compare a path with the other parity.`, 'fail'); return; }
      solved = true;
      walk.forEach(v => pop(gv.nodeEl(v)));
      const wrong = naive[t] !== best[t]
        ? ` The WRONG solution of 6R37 (a shortest path by Dijkstra, then the tax if it is odd) returns ${naive[t]} here, not ${best[t]}: the cheapest path before tax is not always the cheapest after it.`
        : ` Here the WRONG solution of 6R37 happens to give the same ${naive[t]}.`;
      const more = ti + 1 < sets[key].length;
      say(msg, `Right: ${shortWalk(walk)}, ${costText()}: the cheapest, computed with the three copies of G (6R38).${wrong}${more ? ' Press "Next vertex".' : ''}`, 'ok');
    });
    c.append(presetSelect(Object.keys(sets), k => start(k, 0)), makeBtn('Undo', null, () => {
      if (solved) { say(msg, 'This path is done. Press "Next vertex" or Restart.'); return; }
      if (!used.length) { say(msg, `Nothing to undo: your path is just ${walk[0]}.`); return; }
      walk.pop(); used.pop(); paint();
      say(msg, `Your path: ${shortWalk(walk)}: ${costText()}.`);
    }), makeBtn('Next vertex', 'primary', () => start(null, (ti + 1) % sets[key].length)), makeBtn('Restart', null, () => start(null, ti)));
    start('6R36', 0);
  }

  /* ------------------------------------------------------------------------
     Exercise 5 of Recitation 6: complete the missing weights (6R49, 6R50).
     data-graph: another graph of the same shape (the 2025 midterm, 2.4, has other weights).
     The ranges that work are computed by trying whole numbers.
     ------------------------------------------------------------------------ */
  function fwWeights(host) {
    const g = G[host.dataset.graph || '6R49'], ids = idsOf(g), blanks = g.blanks.map(b => g.edges.findIndex(([a, c]) => `${a}>${c}` === b));
    const wOf = k => g.weights[g.edges.findIndex(([a, c]) => `${a}>${c}` === k)], minus = x => String(x).replace('-', '−');
    const ref = g.blankRef || '6R50', example = g.blankSource || 'The slide\'s example is', ex = blanks.map(i => minus(g.weights[i]));
    const works = (a, b) => {
      const w = g.weights.slice(); w[blanks[0]] = a; w[blanks[1]] = b;
      const r = L.floydWarshall(ids, wedgesOf(g, w)), i = ids.indexOf('2'), j = ids.indexOf('3'), d = k => r.steps[k][i][j];
      return d(5) < d(4) && d(4) < d(1) && ids.every((v, x) => r.d[x][x] >= 0);
    };
    const good = [];
    for (let a = -20; a <= 200; a++) for (let b = -20; b <= 20; b++) if (works(a, b)) good.push([a, b]);
    const aMin = Math.min(...good.map(x => x[0])), bMin = Math.min(...good.map(x => x[1])), bMax = Math.max(...good.map(x => x[1]));
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: complete the missing edge weights</p>
      <p class="ex-hint">Choose w(1,3) and w(5,4) so that the graph has no negative cycles and, when Floyd-Warshall runs on it, δ⁵(2,3) < δ⁴(2,3) < δ¹(2,3).</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div>
        <div><p class="strip-name">Computed by Floyd-Warshall</p><div class="seq-chips" data-vals></div><ul class="fw-checks" data-checks></ul></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), vals = host.querySelector('[data-vals]'), checks = host.querySelector('[data-checks]');
    const in13 = numInput('w(1,3) ='), in54 = numInput('w(5,4) =');
    let gv;
    const draw = w => { gv = gvWeighted(box, Object.assign({}, g, { weights: g.weights.map((x, i) => (blanks.includes(i) ? (w ? w[blanks.indexOf(i)] : '?') : x)) })); };
    function check() {
      const a = readNum(in13.querySelector('input').value), b = readNum(in54.querySelector('input').value);
      if (a === null || b === null || a === Infinity || b === Infinity) { shake(c); say(msg, `Type a whole number in both boxes, for example ${ex[0]} and ${ex[1]}.`, 'fail'); return; }
      const w = g.weights.slice(); w[blanks[0]] = a; w[blanks[1]] = b;
      const r = L.floydWarshall(ids, wedgesOf(g, w)), i = ids.indexOf('2'), j = ids.indexOf('3');
      const d = k => r.steps[k][i][j];
      draw([a, b]);
      blanks.forEach((e, x) => { const t = gv.edgeEl(`e${e}`).querySelector('.elabel'); if (t) setTimeout(() => pop(t), reduced() ? 0 : x * 150); });
      vals.innerHTML = [1, 4, 5].map(k => `<span class="seq-chip"><small>δ${supN(k)}(2,3)</small>${fmtD(d(k))}</span>`).join('');
      [...vals.children].forEach((ch, x) => setTimeout(() => pop(ch), reduced() ? 0 : 200 + x * 150));
      const negs = ids.filter((v, x) => r.d[x][x] < 0);
      const rows = [
        [d(4) < d(1), `δ⁴(2,3) = ${fmtD(d(4))} < δ¹(2,3) = ${fmtD(d(1))}`],
        [d(5) < d(4), `δ⁵(2,3) = ${fmtD(d(5))} < δ⁴(2,3) = ${fmtD(d(4))}`],
        [!negs.length, negs.length ? `a negative cycle exists: δ⁵(${negs[0]},${negs[0]}) = ${r.d[ids.indexOf(negs[0])][ids.indexOf(negs[0])]} < 0` : 'no negative cycle: every δ⁵(i,i) = 0'],
      ];
      checks.innerHTML = rows.map(([ok, t]) => `<li class="${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✗'} ${t}</li>`).join('');
      [...checks.children].forEach((li, x) => setTimeout(() => pop(li), reduced() ? 0 : 500 + x * 150));
      if (rows.every(x => x[0])) { say(msg, `Right: with w(1,3) = ${a} and w(5,4) = ${b}, all three conditions hold. ${example} w(1,3) = ${ex[0]}, w(5,4) = ${ex[1]}; any w(1,3) > ${minus(aMin - 1)} with ${minus(bMin)} ≤ w(5,4) < ${minus(bMax + 1)} works (computed from ${ref}'s conditions).`, 'ok'); return; }
      const why = [];
      if (!rows[0][0]) why.push(`δ⁴(2,3) must beat δ¹(2,3) = ${minus(wOf('2>1'))} + w(1,3), the path 2–1–3; δ⁴ adds the path 2–4–3 of weight ${wOf('2>4')} + ${wOf('4>3')} = ${wOf('2>4') + wOf('4>3')} (${ref})`);
      if (!rows[1][0]) why.push(`δ⁵(2,3) must beat δ⁴(2,3): vertex 5 adds the path 2–1–5–4–3 of weight ${minus(wOf('2>1') + wOf('1>5'))} + w(5,4) + ${wOf('4>3')} (${ref})`);
      if (!rows[2][0]) why.push(`a negative cycle breaks the rule: check 1-5-4-3-2-1, 5-4-3-2-5 and 1-3-2-1 (${ref})`);
      shake(checks);
      say(msg, `Not yet: ${why.join('; and ')}.`, 'fail');
    }
    [in13, in54].forEach(x => x.querySelector('input').addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); }));
    c.append(in13, in54, makeBtn('Run Floyd-Warshall', 'primary', check), makeBtn('Clear', null, () => {
      in13.querySelector('input').value = ''; in54.querySelector('input').value = '';
      draw(null); vals.innerHTML = ''; checks.innerHTML = '';
      say(msg, 'The two weights marked "?" are missing.');
    }));
    draw(null);
    say(msg, 'The two weights marked "?" are missing.');
  }


  /* ========================================================================
     Past exams (past-exams/). Each widget visualizes one question; its answer is
     computed here and checked in tools/checks/exam-*.js.
     ======================================================================== */
  const exShell = (title, hint) => `<div class="ex"><p class="ex-title">${title}</p>${hint ? `<p class="ex-hint">${hint}</p>` : ''}
      <div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-msg" aria-live="polite"></div></div>`;
  const segOf = (labels, onPick, aria) => {
    const seg = document.createElement('div');
    seg.className = 'seg small'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', aria);
    seg.innerHTML = labels.map((l, x) => `<button type="button" data-k="${x}" aria-pressed="${x === 0}">${l}</button>`).join('');
    seg.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return;
      seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      onPick(+b.dataset.k);
    });
    return seg;
  };
  /* Depth of every vertex in a tree given as [[a, b], …] edges, rooted at r */
  const treeDepth = (tree, r) => {
    const depth = { [r]: 0 };
    let grew = true;
    while (grew) {
      grew = false;
      tree.forEach(([a, b]) => {
        if (a in depth && !(b in depth)) { depth[b] = depth[a] + 1; grew = true; }
        else if (b in depth && !(a in depth)) { depth[a] = depth[b] + 1; grew = true; }
      });
    }
    return depth;
  };

  /* A drawing of a graph from an exam question, with no controls. data-graph = the key;
     data-tree: draw only the graph's `tree` edges (a spanning tree drawn beside its graph) */
  function graphFigure(host) {
    const g = G[host.dataset.graph], tree = host.dataset.tree != null, blanks = host.dataset.blanks != null;
    /* data-blanks: the weights in g.blanks are drawn as "?" (the question leaves them out) */
    const shown = blanks ? Object.assign({}, g, { title: g.title.replace(/, with .*$/, ''), weights: g.weights.map((w, i) => (g.blanks.includes(g.edges[i].join('>')) ? '?' : w)) }) : g;
    host.innerHTML = `<figure class="exam-fig"><div class="ex-graph"></div><figcaption>${tree ? 'The spanning tree' : shown.title}</figcaption></figure>`;
    const gv = gvWeighted(host.querySelector('.ex-graph'), tree ? Object.assign({}, g, { edges: g.tree, title: `${g.title}: the spanning tree` }) : shown, g.height ? { height: g.height } : {});
    if (tree) g.tree.forEach((_, i) => gv.setEdgeState(`e${i}`, 'out'));
    /* g.dashed: edges the exam draws dashed */
    (g.dashed || []).forEach(k => { const i = g.edges.findIndex(e => e.join('>') === k); gv.edgeEl(`e${i}`).dataset.extra = '1'; });
  }

  /* A2 (2004): DFS(s) on the triangle marks v, then u from v; BFS(s) labels both 1 */
  function dfsBfsLabels(host) {
    const g = G['2004E2'], ids = idsOf(g);
    host.innerHTML = exShell('Try it: DFS(s), then BFS(s), on the triangle',
      `Adjacency lists (added: the exam gives none): ${ids.map(v => `${v}: ${g.lists[v].join(', ')}`).join(' · ')}. With s listing v first, DFS(s) marks v, and v marks u, as the question says.`);
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let gv, stop = () => {};
    const reset = () => { stop(); gv = gvWeighted(box, g, { badges: true }); };
    const showTree = (tree, state) => tree.map(([a, b]) => () => { const i = eIndex(g, a, b); gv.setEdgeState(`e${i}`, state); drawFrom(gv, g, i, a); });
    c.append(makeBtn('Run DFS(s)', null, () => {
      reset();
      const r = L.dfsRun(g.lists, 's');
      const steps = r.order.map((v, k) => () => { gv.setNodeState(v, 'c1'); gv.setBadge(v, `#${k + 1}`); pop(gv.nodeEl(v)); });
      const tree = showTree(r.tree, 'out');
      stop = seq([steps[0], tree[0], steps[1], tree[1], steps[2]].filter(Boolean), 500);
      const parentU = r.tree.find(([, b]) => b === 'u')[0];
      say(msg, `DFS(s) marks ${r.order.join(', ')} (the badges give the order). u is marked from ${parentU}, so the edge (${parentU},u) is in the spanning tree: the premise holds.`);
    }), makeBtn('Run BFS(s)', null, () => {
      reset();
      const r = L.bfsRun(g.lists, 's');
      const steps = r.order.map(v => () => { gv.setNodeState(v, 'c2'); gv.setBadge(v, r.label[v]); pop(gv.nodeEl(v)); });
      const tree = showTree(r.tree, 'blocked');
      stop = seq([steps[0], tree[0], tree[1], steps[1], steps[2]], 500);
      const same = r.label.u === r.label.v;
      say(msg, `BFS(s) labels s = ${r.label.s}, v = ${r.label.v}, u = ${r.label.u} (the badges). label(v) ${same ? '=' : '≠'} label(u): ${same ? 'equal labels are possible, so neither "always smaller" nor "always larger" holds.' : 'they differ here.'}`, same ? 'ok' : null);
    }));
    reset();
    say(msg, 'Run DFS(s) first, then BFS(s), and compare the labels of u and v.');
  }

  /* A6 (2004): is the Euler cycle also a Hamiltonian cycle? */
  function eulerHam(host) {
    const keys = ['2004E6a', '2004E6b', '2004E6c'];
    host.innerHTML = exShell('Try it: is the Euler cycle also a Hamiltonian cycle?');
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let g, gv, stop = () => {};
    function load(k) {
      stop(); g = G[k]; gv = gvWeighted(box, g, { badges: true });
      const deg = L.degrees(idsOf(g), g.edges);
      idsOf(g).forEach(v => gv.setBadge(v, `deg ${deg[v]}`));
      say(msg, `${g.title}: n = ${idsOf(g).length}, m = ${g.edges.length}, every degree is even. Trace its Euler cycle and see whether it passes through each vertex exactly once.`);
    }
    c.append(presetSelect(keys, load), makeBtn('Trace the Euler cycle', null, () => {
      stop(); clearGraph(gv, g);
      const ids = idsOf(g), tour = L.eulerTour(ids, g.edges, false);
      const visits = Object.fromEntries(ids.map(v => [v, tour.vertices.slice(0, -1).filter(x => x === v).length]));
      ids.forEach(v => gv.setBadge(v, ''));
      stop = playEdges(gv, tour.edges);
      const later = setTimeout(() => ids.forEach(v => { gv.setBadge(v, `×${visits[v]}`); if (visits[v] > 1) { gv.setNodeState(v, 'bad'); pop(gv.nodeEl(v)); } }), reduced() ? 0 : tour.edges.length * 130 + 200);
      const prev = stop; stop = () => { prev(); clearTimeout(later); };
      const twice = ids.filter(v => visits[v] > 1);
      const ham = !twice.length && tour.edges.length === ids.length;
      say(msg, ham
        ? `Euler cycle: ${shortWalk(tour.vertices)}. It passes through each of the ${ids.length} vertices exactly once, so it is also a Hamiltonian cycle. That takes exactly n = ${ids.length} edges, every vertex of degree 2: this graph is a cycle.`
        : `Euler cycle: ${shortWalk(tour.vertices)}. It passes through ${twice.join(', ')} more than once (red), so it is not a Hamiltonian cycle. An Euler cycle uses all m = ${g.edges.length} edges, and a Hamiltonian cycle has exactly n = ${ids.length}.`, ham ? 'ok' : 'fail');
    }));
    load(keys[0]);
  }

  /* A7 (2004): can the drawn spanning tree come from DFS(s) or BFS(s)? */
  function treeOrigin(host) {
    const g = G['2004E7'], ids = idsOf(g);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: which trees can DFS(s) and BFS(s) build?</p>
      <p class="ex-hint">Every order of the neighbor lists is tried (computed). The names D and E are added: the exam names only s, A, B and C.</p>
      <div class="ex-controls" data-c></div>
      <div class="ex-pair">
        <div><p class="strip-name">The tree in the question</p><div class="ex-graph" data-mine></div></div>
        <div><p class="strip-name" data-cand-name>A tree the algorithm can build</p><div class="ex-graph" data-cand></div></div>
      </div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), msg = host.querySelector('.ex-msg'), candName = host.querySelector('[data-cand-name]');
    const mine = gvWeighted(host.querySelector('[data-mine]'), g);
    g.tree.forEach(([a, b]) => mine.setEdgeState(`e${eIndex(g, a, b)}`, 'out'));
    g.edges.forEach(([a, b], i) => { if (!g.tree.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) mine.setEdgeState(`e${i}`, 'gone'); });
    let cand = gvWeighted(host.querySelector('[data-cand]'), g), stop = () => {};
    const show = tree => {
      g.edges.forEach((_, i) => cand.setEdgeState(`e${i}`, 'gone'));
      tree.forEach(([a, b]) => { const i = eIndex(g, a, b); cand.setEdgeState(`e${i}`, 'blocked'); drawFrom(cand, g, i, a); });
    };
    const run = (name, trees, why) => {
      stop();
      const hit = trees.some(t => L.sameTree(t, g.tree));
      const steps = trees.map((t, k) => () => { candName.textContent = `${name} tree ${k + 1} of ${trees.length}`; show(t); });
      stop = seq(steps, 700);
      say(msg, `${name} can build ${trees.length} different ${trees.length === 1 ? 'tree' : 'trees'} here, shown one after another. ${hit ? 'One of them is the drawn tree.' : 'None of them is the drawn tree.'} ${why(trees)}`, hit ? null : 'ok');
    };
    const depthMine = treeDepth(g.tree, 's');
    c.append(makeBtn('Every BFS(s) tree', null, () => run('BFS(s)', L.allBfsTrees(ids, g.edges, 's'), trees => {
      const dC = [...new Set(trees.map(t => treeDepth(t, 's').C))];
      return `In every BFS tree C is at depth ${dC.join(', ')}, its distance from s (s – A – C). In the drawn tree C is at depth ${depthMine.C} (s – B – E – C).`;
    })), makeBtn('Every DFS(s) tree', null, () => run('DFS(s)', L.allDfsTrees(ids, g.edges, 's'), trees => {
      const kids = [...new Set(trees.map(t => t.filter(([a]) => a === 's').length))];
      return `In every DFS tree s has ${kids.join(', ')} ${kids[0] === 1 ? 'child' : 'children'}: whichever of A and B DFS enters first, the other is reachable from it without passing through s (by the edge A – B, for one), so DFS marks it before it backs up to s. In the drawn tree s has two children, A and B.`;
    })));
    say(msg, 'The drawn tree is on top. Show every tree BFS(s) can build, then every tree DFS(s) can build.');
  }

  /* B3 (2004): Σ deg(v) = 2(n − 5) leaves too few edges for a connected graph */
  function edgeBudget(host) {
    host.innerHTML = exShell('Try it: a simple graph with Σ deg(v) = 2(n − 5)', 'Pick n and draw a random simple graph with n − 5 edges. Its connected components get colors (computed).');
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    const field = document.createElement('label');
    field.className = 'algo-field';
    field.innerHTML = 'n = <input type="range" min="6" max="16" value="9"> <b>9</b>';
    const range = field.querySelector('input'), shown = field.querySelector('b');
    let stop = () => {};
    function draw() {
      stop();
      const n = +range.value, m = n - 5;
      shown.textContent = n;
      const ids = Array.from({ length: n }, (_, i) => String(i + 1));
      const all = ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
      const edges = [];
      while (edges.length < m) edges.push(all.splice(Math.floor(Math.random() * all.length), 1)[0]);
      const g = { title: `Random simple graph, n = ${n}, m = ${m}`, directed: false,
        nodes: ids.map((v, i) => [v, 250 + 200 * Math.sin(2 * Math.PI * i / n), 145 - 112 * Math.cos(2 * Math.PI * i / n)]), edges };
      const gv = gvWeighted(box, g, { r: 15 });
      const comps = L.components(ids, edges, false);
      const colors = ['g1', 'g2', 'g3', 'g4', 'c1', 'c2'];
      let k = 0;
      const steps = [
        ...edges.map((_, i) => () => drawIn(gv.edgeEl(`e${i}`))),
        ...comps.filter(cp => cp.length > 1).map(cp => { const col = colors[k++ % colors.length]; return () => cp.forEach(v => { gv.setNodeState(v, col); pop(gv.nodeEl(v)); }); }),
      ];
      stop = seq(steps, 160);
      say(msg, `n = ${n}: Σ deg(v) = 2(n − 5) = ${2 * m} = 2m, so m = ${m}. A connected graph on ${n} vertices needs at least n − 1 = ${n - 1} edges, and there are only ${m}. This graph has ${comps.length} connected components (each edge joins at most two components into one, so at least n − m = 5 remain).`, 'ok');
    }
    range.addEventListener('input', draw);
    c.append(field, makeBtn('Another random graph', null, draw));
    draw();
  }

  /* B4 (2004): a binary De Bruijn sequence has as many 0s as 1s */
  function deBruijnCount(host) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: count the 0s and 1s of a De Bruijn sequence</p>
      <div class="ex-controls" data-c></div><div class="seq-chips" data-seq></div><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), seqBox = host.querySelector('[data-seq]'), msg = host.querySelector('.ex-msg');
    const ns = [2, 3, 4, 5];
    let stop = () => {};
    function load(k) {
      stop();
      const n = ns[k], s = L.deBruijnSequence(2, n), len = s.length;
      const z = [...s].filter(x => x === '0').length, o = len - z;
      const words = L.cyclicWindows(s, n);
      seqBox.innerHTML = [...s].map((x, i) => `<span class="seq-chip db-${x}" title="starts the word ${words[i]}"><small>${i}</small>${x}</span>`).join('');
      stop = seq([...seqBox.children].map(ch => () => pop(ch)), 45);
      say(msg, `A De Bruijn sequence for n = ${n}, from an Euler cycle of G₂,${n} (computed${L.isDeBruijn(s, 2, n) ? ', and every word of length ' + n + ' appears exactly once' : ''}): ${len} letters, ${z} zeros and ${o} ones. Each letter is the first letter of exactly one of the ${len} words of length ${n}, and ${len / 2} of those words start with 0. Hover a letter to see its word.`, z === o ? 'ok' : 'fail');
    }
    c.append(segOf(ns.map(n => `n = ${n}`), load, 'Word length'));
    load(0);
  }

  /* B6 (2004): spanning trees on {1,…,5} in which vertex 1 is a leaf */
  function treeCount(host) {
    const ids = ['1', '2', '3', '4', '5'];
    const all = ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
    const trees = L.spanningTrees(ids, all).map(t => t.map(k => all[k]));
    const pos = Object.fromEntries(ids.map((v, i) => [v, [50 + 36 * Math.sin(2 * Math.PI * i / 5), 52 - 36 * Math.cos(2 * Math.PI * i / 5)]]));
    const leaf1 = t => t.filter(e => e.includes('1')).length === 1;
    const mini = t => `<svg viewBox="0 0 100 100" class="mini-tree" aria-hidden="true">${t.map(([a, b]) => `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}"/>`).join('')}${ids.map(v => `<circle cx="${pos[v][0]}" cy="${pos[v][1]}" r="10" class="${v === '1' ? 'one' : ''}"/><text x="${pos[v][0]}" y="${pos[v][1] + 4}">${v}</text>`).join('')}</svg>`;
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: the ${trees.length} spanning trees on {1, 2, 3, 4, 5}</p>
      <p class="ex-hint">Every spanning tree of the complete graph on 5 vertices, computed. Under each tree is its word (Prüfer code, added: not taught in the course).</p>
      <div class="ex-controls" data-c></div>
      <div class="tree-grid">${trees.map(t => `<figure class="tree-cell${leaf1(t) ? ' leaf1' : ''}">${mini(t)}<figcaption>${L.pruferCode(ids, t)}</figcaption></figure>`).join('')}</div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), grid = host.querySelector('.tree-grid'), msg = host.querySelector('.ex-msg');
    let stop = () => {};
    const k = trees.filter(leaf1).length;
    c.append(segOf(['All trees', 'Vertex 1 is a leaf'], x => {
      stop();
      grid.classList.toggle('filtered', x === 1);
      if (x === 1) {
        const cells = [...grid.querySelectorAll('.leaf1')];
        stop = seq(cells.slice(0, 40).map(cell => () => pop(cell)), 25);
        const no1 = trees.filter(leaf1).every(t => !L.pruferCode(ids, t).includes('1'));
        say(msg, `${k} of the ${trees.length} trees have vertex 1 as a leaf, and 4³ = ${4 ** 3}. ${no1 ? 'Their words never contain 1: they are exactly the words of length 3 over {2, 3, 4, 5}, a 4-letter alphabet, like Σ = {1, 2, 3, 4}.' : ''}`, k === 4 ** 3 ? 'ok' : 'fail');
      } else say(msg, `All ${trees.length} = 5³ spanning trees, one per word of length 3 over {1, …, 5}. Filter the ones where vertex 1 is a leaf.`);
    }, 'Which trees'));
    say(msg, `All ${trees.length} = 5³ spanning trees, one per word of length 3 over {1, …, 5}. Filter the ones where vertex 1 is a leaf.`);
  }
  /* A1 (2005): a bipartite graph with an Euler cycle. Each edge adds 1 to the degree sum of each side */
  function bipartiteSums(host) {
    const keys = ['2005E1a', '2005E1b'];
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: the degree sums of the two sides</p>
      <p class="ex-hint">Two bipartite graphs with an Euler cycle (added examples). The sides V1 and V2 are computed (2-coloring); V1 is drawn on the left.</p>
      <div class="ex-controls" data-c></div><div class="ex-graph"></div>
      <div class="seq-chips" data-sums></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), sums = host.querySelector('[data-sums]'), msg = host.querySelector('.ex-msg');
    let g, gv, info, stop = () => {};
    const facts = key => {
      const gg = G[key], ids = idsOf(gg), b = L.bipartition(ids, gg.edges), first = b.color[ids[0]];
      const V1 = ids.filter(v => b.color[v] === first), V2 = ids.filter(v => b.color[v] !== first);
      return { ok: b.ok, V1, V2, deg: L.degrees(ids, gg.edges), euler: L.eulerStatus(ids, gg.edges, false).kind };
    };
    const chips = (s1, s2) => {
      sums.innerHTML = [['|V1|', info.V1.length], ['|V2|', info.V2.length], ['Σ deg in V1', s1], ['Σ deg in V2', s2]]
        .map(([k, v], i) => `<span class="seq-chip${i > 1 ? ' first' : ''}"><small>${k}</small>${v}</span>`).join('');
    };
    function load(x) {
      stop();
      g = G[keys[x]]; info = facts(keys[x]);
      gv = gvWeighted(box, g, { badges: true });
      info.V1.forEach(v => gv.setNodeState(v, 'g2'));
      info.V2.forEach(v => gv.setNodeState(v, 'g4'));
      idsOf(g).forEach(v => gv.setBadge(v, `deg ${info.deg[v]}`));
      const s1 = info.V1.reduce((s, v) => s + info.deg[v], 0), s2 = info.V2.reduce((s, v) => s + info.deg[v], 0);
      chips(s1, s2);
      const even = n => n % 2 === 0;
      say(msg, `${g.title.replace(' (added)', '')}: every degree is even and the graph is connected, so it has an Euler ${info.euler === 'cycle' ? 'cycle' : 'path only'}. |V1| = ${info.V1.length} and |V2| = ${info.V2.length}: ${even(info.V1.length) && even(info.V2.length) ? 'both even' : 'not both even, so option 1 fails'}, and ${info.V1.length === info.V2.length ? 'equal' : 'not equal, so option 2 fails'}. Σ deg in V1 = ${s1} = Σ deg in V2 = ${s2}. Press "Add the edges one by one" to see why.`);
    }
    function play() {
      stop();
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, 'gone'));
      let s1 = 0, s2 = 0;
      chips(0, 0);
      const steps = g.edges.map(([a, b], i) => () => {
        const left = info.V1.includes(a) ? a : b, right = left === a ? b : a;
        s1++; s2++;
        gv.setEdgeState(`e${i}`, 'out'); drawIn(gv.edgeEl(`e${i}`));
        chips(s1, s2); [...sums.children].slice(2).forEach(pop);
        say(msg, `Edge ${left}–${right} (${i + 1} of ${g.edges.length}): one end, ${left}, is in V1 and the other, ${right}, is in V2, so each side's degree sum grows by 1: ${s1} and ${s2}.${i === g.edges.length - 1 ? ' Every edge of a bipartite graph has one end on each side, so the two sums are always equal (both are |E|), with or without an Euler cycle.' : ''}`, i === g.edges.length - 1 ? 'ok' : null);
      });
      stop = seq(steps, 650);
    }
    c.append(segOf(keys.map(k => G[k].title.replace(' (added)', '')), load, 'Graph'), makeBtn('Add the edges one by one', null, play));
    load(0);
  }

  /* B1 (2005): a directed tree on {a,…,f}; pick each vertex's parent and count its topological sorts */
  function topoTree(host) {
    const base = G['2005E6'], ids = idsOf(base);
    const official = Object.fromEntries(base.edges.map(([a, b]) => [b, a]));
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: a directed tree with exactly two topological sorts</p>
      <p class="ex-hint">Pick the parent of each vertex (the edge goes from the parent to the vertex). The page checks that it is a directed tree (3L24: a root, and the underlying graph is a tree) and lists every topological sort, computed. It starts on the solution's tree.</p>
      <div class="ex-controls" data-c></div><div class="ex-graph"></div>
      <div class="seq-chips" data-orders></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), out = host.querySelector('[data-orders]'), msg = host.querySelector('.ex-msg');
    const picks = document.createElement('div');
    picks.className = 'ex-controls';
    picks.innerHTML = ids.map(v => `<label class="algo-field">parent of ${v} <select data-v="${v}"><option value="">none</option>${ids.filter(x => x !== v).map(x => `<option value="${x}">${x}</option>`).join('')}</select></label>`).join('');
    const sel = v => picks.querySelector(`select[data-v="${v}"]`);
    let stop = () => {};
    function layout(edges, root) {
      if (!root) return ids.map((v, i) => [v, 250 + 190 * Math.sin(2 * Math.PI * i / ids.length), 145 - 110 * Math.cos(2 * Math.PI * i / ids.length)]);
      const depth = treeDepth(edges, root), rows = {};
      ids.forEach(v => { (rows[depth[v]] = rows[depth[v]] || []).push(v); });
      const levels = Object.keys(rows).length;
      return ids.map(v => { const row = rows[depth[v]], k = row.indexOf(v); return [v, 40 + (420 * depth[v]) / Math.max(1, levels - 1), 145 + (k - (row.length - 1) / 2) * 80]; });
    }
    function update(changed) {
      stop();
      const edges = ids.filter(v => sel(v).value).map(v => [sel(v).value, v]);
      const st = L.directedTreeStatus(ids, edges);
      const g = { title: 'Your directed graph', directed: true, nodes: layout(edges, st.tree ? st.roots[0] : null), edges };
      const gv = gvWeighted(box, g);
      if (changed) { const i = edges.findIndex(([, b]) => b === changed); if (i >= 0) drawIn(gv.edgeEl(`e${i}`)); pop(gv.nodeEl(changed)); }
      if (!st.tree) {
        out.innerHTML = '';
        /* A tree on 6 vertices has exactly 5 edges (3L13): with 5 edges, a part cut off means a cycle elsewhere */
        const why = edges.length !== ids.length - 1 ? `it has ${edges.length} edges on 6 vertices, and a tree needs exactly 5 (one vertex with no parent)`
          : st.underlying.cycle || !st.underlying.connected ? `the underlying graph has a cycle${st.underlying.connected ? '' : `, so it falls apart into ${st.underlying.components.length} parts`} (for example, two vertices that are each other's parent)`
          : 'no vertex reaches every other vertex, so there is no root';
        say(msg, `Not a directed tree: ${why}. Give exactly one vertex no parent, and every other vertex a parent, with no cycle.`, 'fail');
        return;
      }
      const orders = L.topoOrders(ids, edges);
      out.innerHTML = orders.slice(0, 24).map((o, k) => `<span class="seq-chip"><small>sort ${k + 1}</small>${o}</span>`).join('') + (orders.length > 24 ? `<span class="seq-chip"><small>…</small>+${orders.length - 24}</span>` : '');
      stop = seq([...out.children].map(ch => () => pop(ch)), 60);
      say(msg, orders.length === 2
        ? `A directed tree rooted at ${st.roots[0]}, with exactly 2 topological sorts: ${orders.join(' and ')}. Every vertex but two is forced into one place; only the order of the two that hang last can swap.`
        : `A directed tree rooted at ${st.roots[0]}, with ${orders.length} topological ${orders.length === 1 ? 'sort' : 'sorts'}, not 2. ${orders.length === 1 ? 'A path has only one: let two vertices share a parent.' : 'Too many free choices: make the tree more like a path.'}`, orders.length === 2 ? 'ok' : 'fail');
    }
    const reset = () => { ids.forEach(v => { sel(v).value = official[v] || ''; }); update(null); };
    picks.addEventListener('change', ev => { const s = ev.target.closest('select'); if (s) update(s.dataset.v); });
    c.append(picks, makeBtn('Back to the solution\'s tree', null, reset));
    reset();
  }

  /* B2 (2005): the tree of the word 4234 on {1,…,6}, decoded step by step (Prüfer, added: not taught) */
  function cayleyDecode(host) {
    const ids = ['1', '2', '3', '4', '5', '6'], word = '4234', run = L.pruferDecode(ids, word);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: build the tree of the word ${word}</p>
      <p class="ex-hint">The decoding (added: the course does not teach it): for each letter of the word, from left to right, join that letter to the smallest vertex that is not used yet and does not appear in the rest of the word (this letter included). That vertex is now used. When the word is used up, join the two vertices left. Click the vertex that comes next.</p>
      <div class="ex-controls" data-c></div>
      <div class="seq-chips" data-word></div>
      <div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), wordBox = host.querySelector('[data-word]'), msg = host.querySelector('.ex-msg');
    const pos = Object.fromEntries(ids.map((v, i) => [v, [250 + 190 * Math.sin(2 * Math.PI * i / 6), 145 - 110 * Math.cos(2 * Math.PI * i / 6)]]));
    const g = { title: `The tree of the word ${word}`, directed: false, nodes: ids.map(v => [v, ...pos[v]]), edges: run.edges };
    let k, gv;
    const used = () => run.steps.slice(0, k).map(s => s.leaf);
    function draw() {
      wordBox.innerHTML = [...word].map((x, i) => `<span class="seq-chip${i === k ? ' first' : ''}" style="${i < k ? 'opacity:.4' : ''}"><small>letter ${i + 1}</small>${x}</span>`).join('');
      run.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, i < k ? 'out' : 'removed'));
      ids.forEach(v => gv.setNodeState(v, used().includes(v) ? 'c2' : ''));
    }
    function start() {
      k = 0; gv = gvWeighted(box, g); draw();
      gv.svg.addEventListener('click', ev => { const n = ev.target.closest('.node'); if (n) pick(n.dataset.id); });
      say(msg, `Letter 1 is ${word[0]}. Which vertex is joined to it? Click it.`);
    }
    function advance(note) {
      const s = run.steps[k];
      k++;
      draw(); drawIn(gv.edgeEl(`e${k - 1}`)); pop(gv.nodeEl(s.leaf));
      if (k === run.steps.length - 1) {
        const last = run.steps[k];
        k++;
        setTimeout(() => { draw(); drawIn(gv.edgeEl(`e${k - 1}`)); }, reduced() ? 0 : 500);
        const back = L.pruferCode(ids, run.edges);
        say(msg, `${note} The word is used up, so join the two vertices left, ${last.leaf} and ${last.to}. The tree: ${run.edges.map(e => e.join('–')).join(', ')}. Check: removing the smallest leaf and writing its neighbor, 4 times, gives back ${back}.`, back === word ? 'ok' : 'fail');
      } else say(msg, `${note} Letter ${k + 1} is ${word[k]}: which vertex is joined to it?`, 'ok');
    }
    function pick(v) {
      if (k >= run.steps.length) { say(msg, 'The tree is done. Press "Start over" to build it again.'); return; }
      const s = run.steps[k], rest = word.slice(k);
      if (v === s.leaf) { advance(`Right: ${v} is the smallest vertex that is not used and is not in ${rest}, so join ${v} to ${s.to}.`); return; }
      shake(gv.nodeEl(v));
      const why = used().includes(v) ? `${v} is already used` : rest.includes(v) ? `${v} still appears in the rest of the word, ${rest}` : `${v} is allowed, but ${s.leaf} is smaller`;
      say(msg, `Not ${v}: ${why}.`, 'fail');
    }
    c.append(makeBtn('Do this step for me', null, () => { if (k < run.steps.length) { const s = run.steps[k]; advance(`${s.leaf} is the smallest vertex that is not used and is not in ${word.slice(k)}, so join ${s.leaf} to ${s.to}.`); } }),
      makeBtn('Start over', null, start));
    start();
  }
  /* 1.2 (2025): BFS from either side of a complete bipartite graph; count the leaves */
  function bipLeaves(host) {
    const sizes = [[2, 3], [2, 4], [3, 4]];
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: the leaves of BFS(v₁) and BFS(v₂)</p>
      <p class="ex-hint">The complete bipartite graph K(a,b): V1 = u1…ua on the left, V2 = w1…wb on the right (names added). Every vertex lists the other side in order; v₁ = u1 and v₂ = w1. A leaf has no children in the BFS tree (out-degree 0).</p>
      <div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="seq-chips" data-chips></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), chips = host.querySelector('[data-chips]'), msg = host.querySelector('.ex-msg');
    let k, g, gv, count, stop = () => {};
    const column = (list, x) => list.map((v, i) => [v, x, Math.round(145 + (i - (list.length - 1) / 2) * Math.min(62, 250 / Math.max(1, list.length - 1)))]);
    const paint = () => {
      chips.innerHTML = [['L₁ (from v₁ = u1)', count[1]], ['L₂ (from v₂ = w1)', count[2]], ['|V1| + |V2| − 2', k.ids.length - 2]]
        .map(([t, v]) => `<span class="seq-chip"><small>${t}</small>${v == null ? '?' : v}</span>`).join('');
    };
    function load(x) {
      stop();
      k = L.completeBipartite(...sizes[x]); count = { 1: null, 2: null };
      g = { title: `K(${sizes[x].join(',')})`, directed: false, nodes: [...column(k.V1, 130), ...column(k.V2, 370)], edges: k.edges };
      gv = gvWeighted(box, g, { badges: true });
      paint();
      say(msg, `K(${sizes[x].join(',')}): |V1| = ${k.V1.length}, |V2| = ${k.V2.length}, ${k.edges.length} edges. Run BFS from v₁ and from v₂ and compare the leaves.`);
    }
    function run(side) {
      stop();
      gv = gvWeighted(box, g, { badges: true });
      const root = side === 1 ? k.V1[0] : k.V2[0], r = L.bfsRun(k.lists, root), leaves = L.leavesOf(k.ids, r.tree);
      const first = r.order[1], parentOf = Object.fromEntries(r.tree.map(([p, ch]) => [ch, p]));
      gv.setNodeState(root, 'cur'); pop(gv.nodeEl(root));
      const steps = r.tree.map(([p, ch]) => () => {
        const i = eIndex(g, p, ch);
        gv.setEdgeState(`e${i}`, 'out'); drawFrom(gv, g, i, p); gv.setNodeState(ch, 'c1'); pop(gv.nodeEl(ch));
        say(msg, `${p} marks ${ch}: the edge (${p},${ch}) goes into the tree.`);
      });
      steps.push(() => {
        g.edges.forEach(([a, b], i) => { if (parentOf[b] !== a && parentOf[a] !== b) gv.setEdgeState(`e${i}`, 'gone'); });
        leaves.forEach(v => { gv.setNodeState(v, 'c2'); gv.setBadge(v, 'leaf'); pop(gv.nodeEl(v)); });
        count[side] = leaves.length; paint(); pop(chips.children[side - 1]);
        const same = count[1] != null && count[2] != null;
        say(msg, `BFS(${root}): ${root} marks the whole other side; the first of them out of the queue, ${first}, marks what is left on ${root}'s side. No one else has an unmarked neighbor, so every vertex but ${root} and ${first} is a leaf: L${side === 1 ? '₁' : '₂'} = ${leaves.length} = |V1| + |V2| − 2.${same ? ` Both runs: L₁ = ${count[1]} = L₂ = ${count[2]}.` : ` Now run BFS(v${side === 1 ? '₂' : '₁'}).`}`, same && count[1] === count[2] ? 'ok' : null);
      });
      stop = seq(steps, 450);
    }
    c.append(segOf(sizes.map(([a, b]) => `K(${a},${b})`), load, 'Graph'), makeBtn('Run BFS(v₁)', null, () => run(1)), makeBtn('Run BFS(v₂)', null, () => run(2)));
    load(0);
  }

  /* 2.1 (2025): reverse one edge so that G has an Euler path, or exactly three topological sorts */
  function flipEdge(host) {
    const g0 = G['2025E2'], ids = idsOf(g0);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: reverse one edge</p><p class="ex-hint" data-hint></p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name" data-side-name></p><div class="seq-chips" data-side></div><div class="ex-controls" data-tools></div></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), hint = host.querySelector('[data-hint]');
    const side = host.querySelector('[data-side]'), sideName = host.querySelector('[data-side-name]'), tools = host.querySelector('[data-tools]');
    let goal = 0, flipped = -1, gv, stop = () => {};
    const E = () => g0.edges.map((e, i) => (i === flipped ? [e[1], e[0]] : e));
    const name = i => `(${g0.edges[i][0]},${g0.edges[i][1]})`;
    const field = numInput('Your path:', 12), input = field.querySelector('input');
    input.setAttribute('inputmode', 'text');
    function draw() {
      stop();
      gv = gvWeighted(box, Object.assign({}, g0, { edges: E() }), { badges: true });
      if (flipped >= 0) { gv.setEdgeState(`e${flipped}`, 'active'); drawIn(gv.edgeEl(`e${flipped}`)); }
      const { inD, outD } = L.inOutDegrees(ids, E());
      ids.forEach(v => gv.setBadge(v, goal === 0 ? `out−in ${outD[v] - inD[v] > 0 ? '+' : ''}${outD[v] - inD[v]}` : `in ${inD[v]}`));
    }
    function judge(note) {
      const e = E();
      if (goal === 0) {
        const st = L.eulerStatus(ids, e, true), { inD, outD } = st;
        sideName.textContent = 'out-degree − in-degree';
        side.innerHTML = ids.map(v => `<span class="seq-chip${inD[v] !== outD[v] ? ' first' : ''}"><small>${v}</small>${outD[v] - inD[v]}</span>`).join('');
        tools.hidden = st.kind === 'none';
        if (st.kind === 'cycle') { say(msg, `${note} Every vertex has in-degree = out-degree and the graph is connected: there is an Euler cycle, which is also an Euler path. Type one, left to right, or press "Show one".`, 'ok'); return; }
        if (st.kind === 'path') { say(msg, `${note} Now every vertex has in-degree = out-degree except ${st.a} (one more edge out) and ${st.b} (one more edge in), and the graph is connected: there is an Euler path from ${st.a} to ${st.b}. Type one, left to right, or press "Show one".`, 'ok'); return; }
        say(msg, `${note} ${st.bad.length} vertices have in-degree ≠ out-degree (${st.bad.map(v => `${v}: ${outD[v] - inD[v] > 0 ? '+' : ''}${outD[v] - inD[v]}`).join(', ')}). An Euler path allows only two: its start, with one more edge out, and its end, with one more edge in.`, flipped < 0 ? null : 'fail');
        return;
      }
      const orders = L.topoOrders(ids, e), cyc = orders.length ? null : L.findCycle(ids, e);
      sideName.textContent = orders.length ? `${orders.length} topological ${orders.length === 1 ? 'sort' : 'sorts'}` : 'Topological sorts';
      side.innerHTML = orders.length <= 6 ? orders.map(o => `<span class="seq-chip">${o}</span>`).join('') : `<span class="seq-chip">${orders.length}</span>`;
      [...side.children].forEach((ch, x) => setTimeout(() => pop(ch), reduced() ? 0 : x * 120));
      if (cyc) cyc.slice(1).forEach((v, x) => { const i = e.findIndex(([a, b]) => a === cyc[x] && b === v); gv.setEdgeState(`e${i}`, 'blocked'); });
      say(msg, cyc ? `${note} G still has the directed cycle ${cyc.join(' → ')} (red), so it has no topological sort at all.`
        : orders.length === 3 ? `${note} G has no cycle now, and exactly 3 topological sorts: ${orders.join(', ')}.`
          : `${note} G has no cycle now, but ${orders.length} topological ${orders.length === 1 ? 'sort' : 'sorts'}, not 3.`, cyc || orders.length !== 3 ? (flipped < 0 ? null : 'fail') : 'ok');
    }
    function setGoal(x) {
      goal = x; flipped = -1; input.value = '';
      hint.textContent = goal === 0 ? 'Click an edge to reverse it (click it again to undo). The badges give out-degree − in-degree.' : 'Click an edge to reverse it (click it again to undo). The badges give the in-degrees.';
      tools.hidden = true; draw();
      judge('G as drawn, no edge reversed.');
    }
    box.addEventListener('click', ev => {
      const eg = ev.target.closest('.edge');
      if (!eg) { if (ev.target.closest('.node')) say(msg, 'Click an edge, not a vertex: you choose the edge to reverse.', 'fail'); return; }
      const i = +eg.dataset.id.slice(1), was = flipped;
      flipped = flipped === i ? -1 : i; input.value = '';
      draw(); pop(gv.edgeEl(`e${i}`));
      judge(flipped < 0 ? `${name(i)} is back to its direction.` : `Reversed ${name(i)}: it is now (${g0.edges[i][1]},${g0.edges[i][0]})${was >= 0 && was !== i ? `, and ${name(was)} is back to its direction` : ''}.`);
    });
    function check() {
      const walk = input.value.toUpperCase().replace(/[^A-Z]/g, '').split(''), e = E(), r = L.eulerWalkCheck(e, walk, true);
      draw();
      if (r.ok) { const used = []; walk.slice(1).forEach((v, k) => used.push(e.findIndex(([a, b], j) => a === walk[k] && b === v && !used.includes(j)))); stop = playEdges(gv, used); say(msg, `Right: ${walk.join('')} uses each of the ${e.length} edges exactly once (lit up in order).`, 'ok'); return; }
      shake(field);
      say(msg, r.why === 'short' ? 'Type the vertices of the path, for example A S C ….'
        : r.why === 'noEdge' ? `There is no edge from ${walk[r.at - 1]} to ${walk[r.at]} in the graph (step ${r.at}).`
          : r.why === 'twice' ? `The edge (${walk[r.at - 1]},${walk[r.at]}) was already used (step ${r.at}): an Euler path uses each edge once.`
            : `The path is fine so far, but it misses ${r.left.map(([a, b]) => `(${a},${b})`).join(', ')}.`, 'fail');
    }
    input.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
    tools.append(field, makeBtn('Check', 'primary', check), makeBtn('Show one', null, () => {
      draw(); const t = L.eulerTour(ids, E(), true);
      stop = playEdges(gv, t.edges);
      say(msg, `One Euler path: ${t.vertices.join('')}, lit up edge by edge. It starts at the vertex with one more edge out and ends at the one with one more edge in.`);
    }));
    c.append(segOf(['Euler path', 'Three topological sorts'], setGoal, 'Goal'), makeBtn('Restart', null, () => setGoal(goal)));
    setGoal(0);
  }

  /* 2.6 (2025): add edges to the BFS tree so that the graph has an Euler path, with as few edges as possible */
  function eulerBfsBuild(host) {
    const base = G['2025E26'], V = idsOf(base), tree = base.tree, treeKey = new Set(tree.map(e => e.slice().sort().join('-')));
    const extraPairs = V.flatMap((a, i) => V.slice(i + 1).map(b => [a, b])).filter(e => !treeKey.has(e.slice().sort().join('-')));
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: complete the graph</p>
      <p class="ex-hint">The BFS tree of the question is drawn thick. Click two vertices to add an edge between them (or remove one you added). The lists are kept in alphabetical order, s first in each list, as in the official answer.</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name">Adjacency lists</p><div class="exam-code" data-lists></div><ul class="fw-checks" data-checks></ul></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), listsBox = host.querySelector('[data-lists]'), checks = host.querySelector('[data-checks]');
    let added = [], pick = null, gv, g, stop = () => {};
    const listsOf = es => Object.fromEntries(V.map(v => [v, es.filter(e => e.includes(v)).map(e => (e[0] === v ? e[1] : e[0])).sort((x, y) => (x === 's' ? -1 : y === 's' ? 1 : x < y ? -1 : 1))]));
    const judge = es => {
      const lists = listsOf(es), bfs = L.bfsRun(lists, 's').tree, st = L.eulerStatus(V, es, false);
      return { lists, bfs, st, treeOk: L.sameTree(bfs, tree), euler: st.kind !== 'none' };
    };
    /* the fewest edges, over every set of extra edges (computed) */
    let fewest = Infinity;
    for (let m = 0; m < 1 << extraPairs.length; m++) {
      const es = [...tree, ...extraPairs.filter((_, i) => m >> i & 1)], j = judge(es);
      if (j.treeOk && j.euler) fewest = Math.min(fewest, es.length);
    }
    function draw(note, kind) {
      stop();
      const es = [...tree, ...added];
      g = { title: 'Your graph', directed: false, nodes: base.nodes, edges: es };
      gv = gvWeighted(box, g, { badges: true });
      const j = judge(es), deg = L.degrees(V, es);
      tree.forEach((_, i) => gv.setEdgeState(`e${i}`, 'out'));
      V.forEach(v => { gv.setBadge(v, `deg ${deg[v]}`); if (deg[v] % 2) gv.setNodeState(v, 'g4'); });
      if (pick) gv.setNodeState(pick, 'cur');
      /* a BFS edge that is not in the question's tree */
      j.bfs.forEach(([a, b]) => { if (!treeKey.has([a, b].sort().join('-'))) gv.setEdgeState(`e${eIndex(g, a, b)}`, 'blocked'); });
      listsBox.textContent = V.map(v => `${v} → ${j.lists[v].join(' → ')}`).join('\n');
      const odd = V.filter(v => deg[v] % 2);
      const rows = [
        [j.treeOk, j.treeOk ? 'BFS(s) gives the tree of the question' : `BFS(s) gives a different tree: ${j.bfs.map(([a, b]) => `(${a},${b})`).join(', ')} (the red edge is new)`],
        [j.euler, j.euler ? `an Euler path: the odd vertices are ${odd.length ? odd.join(' and ') : 'none'}` : `no Euler path: ${odd.length} odd vertices (${odd.join(', ')}); a path allows 0 or 2`],
        [es.length === fewest, `${es.length} edges; the fewest that works is ${fewest} (computed)`],
      ];
      checks.innerHTML = rows.map(([ok, t]) => `<li class="${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✗'} ${t}</li>`).join('');
      say(msg, note, kind);
      return { j, rows, odd };
    }
    box.addEventListener('click', ev => {
      const n = ev.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id;
      if (!pick) { pick = v; draw(`${v} is picked. Click a second vertex to add or remove the edge.`); pop(gv.nodeEl(v)); return; }
      if (pick === v) { pick = null; draw('Unpicked.'); return; }
      const a = pick, key = [a, v].sort().join('-'); pick = null;
      if (treeKey.has(key)) { draw(`(${a},${v}) is an edge of the BFS tree the question gives: it stays.`, 'fail'); shake(gv.nodeEl(v)); return; }
      const at = added.findIndex(e => e.slice().sort().join('-') === key);
      if (at >= 0) added.splice(at, 1); else added.push([a, v].sort((x, y) => (x === 's' ? -1 : y === 's' ? 1 : x < y ? -1 : 1)));
      const r = draw('');
      if (at < 0) { const i = eIndex(g, a, v); drawFrom(gv, g, i, a); pop(gv.edgeEl(`e${i}`)); }
      const all = r.rows.every(x => x[0]);
      say(msg, `${at >= 0 ? 'Removed' : 'Added'} (${a},${v}). ${all ? `All three hold: an Euler path, the BFS tree of the question, and the fewest edges, ${fewest}.`
        : !r.j.treeOk ? `BFS(s) now marks a vertex from the wrong parent or in the wrong layer, so the tree changes.`
          : !r.j.euler ? `${r.odd.length} vertices have an odd degree (highlighted), so there is no Euler path.` : `It works, but with more edges than needed.`}`, all ? 'ok' : 'fail');
    });
    c.append(makeBtn('Trace an Euler path', null, () => {
      const t = L.eulerTour(V, g.edges, false);
      if (!t) { shake(box); say(msg, 'There is no Euler path yet: more than two vertices have an odd degree.', 'fail'); return; }
      draw(''); stop = playEdges(gv, t.edges, 'active');
      say(msg, `An Euler path: ${t.vertices.join('-')}, lit up edge by edge.`, 'ok');
    }), makeBtn('Show the official answer', null, () => { added = [['b', 'c']]; pick = null; draw('The official answer adds (b,c). (b,d) or (c,d) work as well (the solution\'s note).', 'ok'); }),
    makeBtn('Restart', null, () => { added = []; pick = null; draw('Only the BFS tree. Its odd vertices are highlighted.'); }));
    draw('Only the BFS tree. Its odd vertices are highlighted.');
  }

  /* 3 (2025): choose the edge of F to upgrade; the fastest path, and val(e) of the other algorithm */
  function upgradePick(host) {
    const g = G['2025E3'], ids = idsOf(g), all = wedgesOf(g), F = g.F;
    const vals = L.upgradeByValues(ids, all, F, g.start, g.target), brute = L.upgradeBrute(ids, all, F, g.start, g.target);
    const best = Math.min(...brute.map(x => x.d));
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: which edge of F to upgrade?</p>
      <p class="ex-hint">F = {${F.map(e => `(${e.join(',')})`).join(', ')}}, dashed. Pick an edge to halve its weight, or none. The table is the other algorithm: val(v,u) = d(s,v) + w(v,u)/2 + d′(t,u), with d′ in the reversed graph.</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name">The other algorithm (d(s,t) = ${vals.dst})</p>
        <table class="relax-table"><thead><tr><th>(v,u) ∈ F</th><th>d(s,v)</th><th>w/2</th><th>d′(t,u)</th><th>val</th></tr></thead><tbody>${
          vals.vals.map(x => `<tr data-e="${x.edge.join('')}"><td>(${x.edge.join(',')})</td><td>${x.dsv}</td><td>${x.w / 2}</td><td>${x.dtu}</td><td>${x.val}</td></tr>`).join('')}</tbody></table></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let gv, stop = () => {};
    function pick(x) {
      stop();
      const e = x ? F[x - 1] : null, k = e ? g.edges.findIndex(([a, b]) => a === e[0] && b === e[1]) : -1;
      const w = g.weights.map((v, i) => (i === k ? v / 2 : v));
      gv = gvWeighted(box, Object.assign({}, g, { weights: w.map((v, i) => (i === k ? `${g.weights[i]}/2 = ${v}` : v)) }), { badges: true });
      (g.dashed || []).forEach(d => { gv.edgeEl(`e${g.edges.findIndex(ed => ed.join('>') === d)}`).dataset.extra = '1'; });
      const r = L.dijkstraRun(ids, wedgesOf(g, w), g.start), path = L.pathByPi(r.pi, g.start, g.target);
      ids.forEach(v => gv.setBadge(v, fmtD(r.d[v])));
      if (k >= 0) pop(gv.edgeEl(`e${k}`));
      stop = seq(path.slice(1).map((v, i) => () => { const j = eIndex(g, path[i], v); gv.setEdgeState(`e${j}`, 'out'); drawFrom(gv, g, j, path[i]); gv.setNodeState(v, 'c1'); }), 350);
      gv.setNodeState(g.start, 'c1');
      host.querySelectorAll('tr[data-e]').forEach(tr => { tr.classList.toggle('hot', !!e && tr.dataset.e === e.join('')); if (e && tr.dataset.e === e.join('')) pop(tr); });
      const d = r.d[g.target], isBest = d === best;
      say(msg, `${e ? `Upgrade (${e.join(',')}): its weight ${g.weights[k]} becomes ${w[k]}.` : 'No upgrade.'} The fastest path is ${shortWalk(path)}, of length ${d}${e ? (vals.vals[x - 1].val === d ? ` = val(${e.join(',')}) in the table` : `; val(${e.join(',')}) in the table is ${vals.vals[x - 1].val}, since the fastest path does not use (${e.join(',')})`) : ` = d(s,t)`}. ${isBest ? `That is the best of the ${F.length + 1} choices (computed): the algorithm outputs ${e ? `(${e.join(',')})` : 'no edge'}.` : `Not the best: the best is ${best}.`}`, isBest ? 'ok' : null);
    }
    c.append(segOf(['No upgrade', ...F.map(e => `Upgrade (${e.join(',')})`)], pick, 'Upgrade'));
    pick(0);
  }

  /* ---- Past exam: midterm 19.1.24 (mid23) ---- */
  const condRows = (list, rows) => { list.innerHTML = rows.map(([ok, t]) => `<li class="${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✗'} ${t}</li>`).join(''); };

  /* 1.1–1.3 (2023/24): build a graph on {a,…,e}; every condition of the question is recomputed after each click */
  function graphConditions(host) {
    const q = host.dataset.q, cfg = {
      11: { directed: true, official: '2023E11', title: 'build a simple directed graph in which every vertex is a root, with no Hamiltonian cycle' },
      12: { directed: false, official: '2023E12', title: 'build a graph with 6 edges, out-degree(a) = 2 in every DFS(a), and an Euler path that is not a cycle' },
      13: { directed: false, example: '2023E13', title: 'try to build a graph with all four conditions' },
      /* 2022/23 (mid22) */
      2211: { directed: false, official: '2022E11', title: 'build a graph where every BFS(b) tree has three leaves, with an Euler path from b and no Hamiltonian path from b' },
      2212: { directed: false, official: '2022E12', title: 'build a graph with 5 edges, out-degree(a) = 2 in every DFS(a) and out-degree(b) = 2 in every DFS(b)' },
      /* Recitation 7, exercise 5A */
      '7R24': { directed: false, official: '7R25', title: 'complete the drawing: out_deg(D) = 1 in every DFS(D), an Euler path that is not a cycle, label(D) = 3 in every BFS(A)' },
    }[q];
    const base = G[cfg.official || cfg.example], V = idsOf(base);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: ${cfg.title}</p>
      <p class="ex-hint">Click two vertices to add an edge between them${cfg.directed ? ' (from the first to the second)' : ''}, or to remove it. The conditions of the question are checked after every click.</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name">The conditions</p><ul class="cond-list" data-checks></ul></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), checks = host.querySelector('[data-checks]');
    let es = [], pick = null, gv, g, stop = () => {};
    const same = (e, a, b) => (cfg.directed ? e[0] === a && e[1] === b : e.includes(a) && e.includes(b));
    const show = e => (cfg.directed ? `${e[0]}→${e[1]}` : `${e[0]}–${e[1]}`);
    function judge() {
      if (q === '2211') {
        const connected = L.components(V, es, false).length === 1, counts = connected ? L.bfsLeafCounts(V, es, 'b') : [];
        const ham = L.hamiltonianPathFrom(V, es, 'b'), eu = L.eulerPathFrom(V, es, 'b'), odd = L.oddVertices(V, es);
        return { ham: null, rows: [[connected, connected ? 'simple, connected and undirected' : 'not connected'],
          [connected && counts.length === 1 && counts[0] === 3, !connected ? 'BFS(b) does not reach every vertex' : counts.length === 1 ? `every BFS(b) tree has ${counts[0]} ${counts[0] === 1 ? 'leaf' : 'leaves'} (all runs)` : `BFS(b) trees have ${counts.join(' or ')} leaves, depending on the run`],
          [eu, eu ? (odd.length ? `an Euler path from b: the odd vertices are ${odd.join(' and ')}` : 'an Euler path from b: every degree is even (an Euler cycle)') : !es.length ? 'no Euler path: no edges yet' : `no Euler path from b: ${!es.some(e => e.includes('b')) ? 'b has no edges' : L.eulerStatus(V, es, false).kind === 'none' ? (L.connectedExceptIsolated(V, es) ? `${odd.length} odd vertices` : 'the edges are not connected') : `the odd vertices are ${odd.join(' and ')}, not b`}`],
          [!ham, ham ? `a Hamiltonian path from b: ${ham.join(' – ')}` : 'no Hamiltonian path from b (exhaustive search)']] };
      }
      if (q === '7R24') {
        const connected = L.components(V, es, false).length === 1, kids = es.some(e => e.includes('D')) ? L.dfsRootChildCounts(V, es, 'D') : [0];
        const st = L.eulerStatus(V, es, false), lab = L.bfsLayers(V, es, 'A').label.D;
        return { ham: null, rows: [[connected, connected ? 'undirected and connected: DFS and BFS reach every vertex' : 'not connected: a run would not span every vertex'],
          [kids.length === 1 && kids[0] === 1, kids.length === 1 ? `out_deg(D) = ${kids[0]} in every run of DFS(D)` : `out_deg(D) is ${kids.join(' or ')}, depending on the run of DFS(D)`],
          [st.kind === 'path' && es.length > 0, !es.length ? 'no Euler path: no edges yet' : st.kind === 'path' ? `an Euler path that is not a cycle: the odd vertices are ${st.odd.join(' and ')}` : st.kind === 'cycle' ? 'an Euler cycle: every degree is even' : `no Euler path: ${st.connected ? `${st.odd.length} odd vertices` : 'the edges are not connected'}`],
          [lab === 3, lab == null ? 'BFS(A) does not reach D: no label(D)' : `label(D) = ${lab} in every BFS(A) (labels are distances, the same in every run)`]] };
      }
      if (q === '2212') {
        const kids = r => (es.some(e => e.includes(r)) ? L.dfsRootChildCounts(V, es, r) : [0]), ca = kids('a'), cb = kids('b');
        const connected = L.components(V, es, false).length === 1;
        const row = (r, c) => [c.length === 1 && c[0] === 2, c.length === 1 ? `out-degree(${r}) = ${c[0]} in every run of DFS(${r})` : `out-degree(${r}) is ${c.join(' or ')}, depending on the run of DFS(${r})`];
        return { ham: null, rows: [[connected, connected ? 'simple, connected and undirected' : 'not connected'], [es.length === 5, `${es.length} edges (the question asks for 5)`], row('a', ca), row('b', cb)] };
      }
      if (q === '11') {
        const roots = L.rootsOf(V, es), ham = L.hamiltonianCycle(V, es, true);
        return { ham: null, rows: [[true, 'simple and directed: no self-loops, no parallel edges'],
          [roots.length === V.length, roots.length === V.length ? 'every vertex is a root' : `${roots.length ? `only ${roots.join(', ')} ${roots.length === 1 ? 'is a root' : 'are roots'}` : 'no vertex is a root'}`],
          [!ham, ham ? `a Hamiltonian cycle: ${ham.join(' → ')}` : 'no Hamiltonian cycle (exhaustive search)']] };
      }
      if (q === '12') {
        const counts = es.some(e => e.includes('a')) ? L.dfsRootChildCounts(V, es, 'a') : [0], st = L.eulerStatus(V, es, false);
        return { ham: null, rows: [[true, 'simple and undirected'], [es.length === 6, `${es.length} edges (the question asks for 6)`],
          [counts[0] === 2, `out-degree(a) = ${counts[0]} in every run of DFS(a)`],
          [st.kind === 'path' && es.length > 0, !es.length ? 'no Euler path: no edges yet' : st.kind === 'path' ? `an Euler path that is not a cycle: the odd vertices are ${st.odd.join(' and ')}` : st.kind === 'cycle' ? 'an Euler cycle: every degree is even' : `no Euler path: ${st.connected ? `${st.odd.length} odd vertices` : 'the edges are not connected'}`]] };
      }
      const connected = L.components(V, es, false).length === 1, deg = L.degrees(V, es), two = connected ? L.bfsTwoLeafTrees(V, es, 'b') : [], ham = L.hamiltonianPath(V, es);
      return { ham, two, abc: connected && deg.b === 2 && two.length > 0, rows: [[connected, connected ? 'simple, connected and undirected' : 'not connected'], [deg.b === 2, `degree(b) = ${deg.b}`],
        [two.length > 0, two.length ? `a run of BFS(b) gives a tree with two leaves: ${two[0].map(show).join(', ')}` : connected ? 'no run of BFS(b) gives a tree with two leaves' : 'BFS(b) does not reach every vertex'],
        [!ham, ham ? `there is a Hamiltonian path: ${ham.join(' – ')}` : 'no Hamiltonian path']] };
    }
    function draw() {
      stop(); stop = () => {};
      g = { title: 'Your graph', directed: cfg.directed, nodes: base.nodes, edges: es };
      gv = gvWeighted(box, g, { badges: !cfg.directed });
      if (!cfg.directed) { const deg = L.degrees(V, es); V.forEach(v => gv.setBadge(v, `deg ${deg[v]}`)); }
      if (pick) gv.setNodeState(pick, 'cur');
      const j = judge();
      condRows(checks, j.rows);
      return j;
    }
    /* After a change: say what changed and what still fails; in 1.3, light up the Hamiltonian path that (a)–(c) force */
    function report(change) {
      const j = draw(), bad = j.rows.filter(([ok]) => !ok);
      if (q === '13' && j.abc) {
        /* the official argument: the two-leaf BFS(b) tree is itself a path through every vertex */
        const t = j.two[0], deg = L.degrees(V, t), p = [V.find(v => deg[v] === 1)];
        while (p.length < V.length) p.push(V.find(v => !p.includes(v) && t.some(e => e.includes(v) && e.includes(p[p.length - 1]))));
        stop = playEdges(gv, p.slice(1).map((v, i) => eIndex(g, p[i], v)), 'active');
        say(msg, `${change} (a), (b) and (c) hold. The BFS(b) tree with two leaves is the path ${p.join(' – ')} (lit up), through every vertex: a Hamiltonian path, so condition (d) fails. It always does, which is why no such graph exists.`, 'fail');
        return;
      }
      say(msg, `${change} ${bad.length ? `Still failing: ${bad[0][1]}.` : 'All the conditions hold.'}`, bad.length ? null : 'ok');
    }
    box.addEventListener('click', ev => {
      const n = ev.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id;
      if (!pick) { pick = v; draw(); pop(gv.nodeEl(v)); say(msg, `${v} is picked. Click a second vertex.`); return; }
      if (pick === v) { pick = null; draw(); say(msg, 'Unpicked.'); return; }
      const a = pick, at = es.findIndex(e => same(e, a, v));
      pick = null;
      if (at >= 0) { const e = es[at]; es.splice(at, 1); report(`Removed ${show(e)}.`); return; }
      es.push([a, v]);
      report(`Added ${show([a, v])}.`);
      const i = es.length - 1;
      drawFrom(gv, g, i, a); pop(gv.edgeEl(`e${i}`));
    });
    const loadAll = (edges, note) => {
      pick = null; es = edges.map(e => e.slice());
      report(note);
      if (!(q === '13' && judge().abc)) stop = seq(es.map((e, i) => () => drawFrom(gv, g, i, e[0])), 120);
    };
    if (cfg.official) c.append(makeBtn('Show the official answer', null, () => loadAll(base.edges, 'The official answer.')));
    else c.append(makeBtn('Load an example (added)', null, () => loadAll(base.edges, 'An example that satisfies (a), (b) and (c).')));
    c.append(makeBtn('Clear', null, () => { pick = null; es = []; draw(); say(msg, 'No edges.'); }));
    draw();
    say(msg, 'No edges yet. Click two vertices.');
  }

  /* 2.3 (2023/24): an example graph that satisfies the question, and what each data structure costs for BFS */
  function sparseBfs(host) {
    const sizes = [1002, 2001, 3000];
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: adjacency lists or an adjacency matrix, for BFS?</p>
      <p class="ex-hint">An example graph (added): five hubs of degree |V|/3; every other vertex sits on a ring, is joined to the 3 next ones on it, and to at most 2 hubs. Pick |V|, then pick the data structure. The bars use a logarithmic scale.</p>
      <div class="ex-controls" data-c></div><div class="bar-rows" data-bars></div><div class="ex-controls" data-pick></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), bars = host.querySelector('[data-bars]'), pickBox = host.querySelector('[data-pick]'), msg = host.querySelector('.ex-msg');
    let cur;
    function load(x) {
      const n = sizes[x], s = L.sparseExample(n), deg = L.degrees(s.ids, s.edges), E = s.edges.length;
      const lists = Object.fromEntries(s.ids.map(v => [v, []]));
      s.edges.forEach(([a, b]) => { lists[a].push(b); lists[b].push(a); });
      /* BFS with lists reads each dequeued vertex's list; with a matrix, its whole row of n cells */
      const r = L.bfsRun(lists, s.ids[0]), listWork = r.order.length + r.order.reduce((t, v) => t + lists[v].length, 0), matWork = r.order.length * n;
      const maxOther = Math.max(...s.ids.filter(v => !s.hubs.includes(v)).map(v => deg[v]));
      cur = { n, E, listWork, matWork };
      const rows = [['|E| (the example)', E], ['5|V|/3 + 10(|V|−5) (the official bound)', 5 * n / 3 + 10 * (n - 5)], ['adjacency lists: |V| + 2|E| cells', n + 2 * E],
        ['adjacency matrix: |V|² cells', n * n, 'matrix'], ['BFS with lists: steps (run)', listWork], ['BFS with a matrix: steps (run)', matWork, 'matrix']];
      const top = Math.log10(n * n);
      bars.innerHTML = rows.map(([t, v, cls]) => `<span>${t}</span><div class="bar ${cls || ''}" style="width:${(100 * Math.log10(v) / top).toFixed(1)}%"></div><span>${v.toLocaleString('en')}</span>`).join('');
      bars.querySelectorAll('.bar').forEach((b, i) => anim(b, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 450, delay: i * 60, easing: 'ease-out', fill: 'backwards' }));
      pickBox.querySelectorAll('button').forEach(b => b.classList.remove('right', 'wrong'));
      say(msg, `|V| = ${n.toLocaleString('en')}: the hubs have degree ${n / 3}, every other vertex at most ${maxOther}. |E| = ${E.toLocaleString('en')}, about ${(E / n).toFixed(1)}·|V|: linear in |V|, while |V|² = ${(n * n).toLocaleString('en')}.`);
    }
    c.append(segOf(sizes.map(n => `|V| = ${n.toLocaleString('en')}`), load, '|V|'));
    const choose = (b, lists) => {
      pickBox.querySelectorAll('button').forEach(x => x.classList.remove('right', 'wrong'));
      b.classList.add(lists ? 'right' : 'wrong');
      const times = Math.round(cur.matWork / cur.listWork);
      if (lists) { pop(b); say(msg, `Right: the graph is sparse. BFS with lists takes ${cur.listWork.toLocaleString('en')} steps here (|V| + 2|E|), ${times} times fewer than the ${cur.matWork.toLocaleString('en')} of a matrix.`, 'ok'); }
      else { shake(b); say(msg, `Not here: a matrix has |V|² = ${(cur.n * cur.n).toLocaleString('en')} cells, and BFS reads a whole row for every vertex: ${cur.matWork.toLocaleString('en')} steps, against ${cur.listWork.toLocaleString('en')} with lists.`, 'fail'); }
    };
    pickBox.append(makeBtn('Adjacency lists', null, b => choose(b, true)), makeBtn('Adjacency matrix', null, b => choose(b, false)));
    load(0);
  }

  /* 2.4 (2023/24): Floyd-Warshall on a topologically numbered DAG; δᵏ(7,13) as k grows.
     Also 4.2 (2022/23), with data-graphs (one key, whose `pair` is [i, j]): there every drop of
     δᵏ(i,j) is collected, not only the first. */
  function fwFirstDrop(host) {
    const keys = host.dataset.graphs ? host.dataset.graphs.split(',') : ['2023E24a', '2023E24b', '2023E24c'];
    const [I, J] = G[keys[0]].pair || ['7', '13'], all = !!G[keys[0]].pair, N = G[keys[0]].nodes.length;
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: ${all ? `at which k can δᵏ(${I},${J}) go down?` : `when can δᵏ(${I},${J}) first go down?`}</p>
      <p class="ex-hint">${all ? `An added DAG on 1..${N}` : `Added DAGs on 1..${N}`}, numbered in topological order: every edge goes from left to right. "Next k" lets vertex k be an internal vertex. The arcs a path from ${I} to ${J} can use are drawn above the line.</p>
      <div class="ex-controls" data-c></div><div class="ex-graph wide"></div><div class="dk-chips" data-row></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), rowBox = host.querySelector('[data-row]'), msg = host.querySelector('.ex-msg');
    let g, ids, w, row, k, gv, curKey, stop = () => {}, run = () => {};
    const showPath = () => {
      stop();
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, ''));
      const p = L.restrictedPath(ids, w, I, J, k).path;
      if (p) stop = seq(p.slice(1).map((v, i) => () => { const j = eIndex(g, p[i], v); gv.setEdgeState(`e${j}`, 'out'); drawFrom(gv, g, j, p[i]); }), 260);
      return p;
    };
    const chip = x => rowBox.children[x];
    function load(key) {
      run(); run = () => {};
      curKey = key; g = G[key]; ids = idsOf(g); w = wedgesOf(g); k = 0;
      row = L.floydWarshall(ids, w).steps.map(m => m[ids.indexOf(I)][ids.indexOf(J)]);
      gv = gvWeighted(box, g, { width: g.width, height: g.height, r: all ? 18 : 15 });
      [I, J].forEach(v => gv.setNodeState(v, 'target'));
      rowBox.innerHTML = row.map((_, x) => `<span class="chip">k=${x}: ${x === 0 ? fmtD(row[0]) : '?'}</span>`).join('');
      chip(0).classList.add('on');
      const p = showPath();
      say(msg, `k = 0: no internal vertex is allowed, so only the edge (${I},${J}) counts: δ⁰(${I},${J}) = ${fmtD(row[0])}${p ? '' : ' (there is no such edge)'}.`);
    }
    function next() {
      if (k === N) {
        const drops = row.map((x, i) => (i > 0 && x < row[i - 1] ? i : 0)).filter(Boolean);
        if (all) say(msg, `Done. δᵏ(${I},${J}) < δᵏ⁻¹(${I},${J}) at k = ${drops.join(' and ')}: ${drops.every(x => +I < x && x < +J) ? `every time, ${I} < k < ${J}` : 'NOT always between them'}.`, 'ok');
        else say(msg, `Done. The first k with δᵏ(${I},${J}) < δᵏ⁻¹(${I},${J}) was k = ${drops[0]}.`, 'ok');
        return false;
      }
      if (k > 0) gv.setNodeState(String(k), String(k) === I || String(k) === J ? 'target' : 'ready');
      chip(k).classList.remove('on');
      k++;
      const v = String(k), was = row[k - 1], now = row[k];
      if (v !== I && v !== J) gv.setNodeState(v, 'cur');
      pop(gv.nodeEl(v));
      chip(k).textContent = `k=${k}: ${fmtD(now)}`; chip(k).classList.add('on'); pop(chip(k));
      const p = showPath();
      if (now < was) {
        chip(k).classList.add('drop');
        say(msg, `k = ${k}: δ goes down from ${fmtD(was)} to ${now}, along ${p.join('-')}, through ${k}${all ? `. A path from ${I} reaches ${k} and goes on to ${J}, so ${I} < ${k} < ${J} in the topological order` : ''}.`, 'ok');
      } else if (k < +I) say(msg, `k = ${k}: ${k} comes before ${I} in the topological order, so no path from ${I} reaches it. δ stays ${fmtD(now)}.`);
      else if (v === I) say(msg, `k = ${I}: ${I} is where the path starts. As an internal vertex it would close a cycle, and a DAG has none. δ stays ${fmtD(now)}.`);
      else if (v === J) say(msg, `k = ${J}: ${J} is where the path ends. δ stays ${fmtD(now)}.`);
      else if (k > +J) say(msg, `k = ${k}: ${k} comes after ${J} in the topological order, so no path from it reaches ${J}. δ stays ${fmtD(now)}.`);
      else say(msg, `k = ${k}: ${k} lies between ${I} and ${J}, but no path through it is cheaper. δ stays ${fmtD(now)}.`);
      return true;
    }
    if (keys.length > 1) c.append(presetSelect(keys, load));
    c.append(makeBtn('Next k', 'primary', () => { run(); next(); }),
      makeBtn('Run to the end', null, () => { run(); run = seq(Array.from({ length: N - k + 1 }, () => () => next()), 700); }),
      makeBtn('Restart', null, () => load(curKey)));
    load(keys[0]);
  }

  /* 3 (2023/24): the cheapest path to v when its last edge is rounded up to a multiple of 8 */
  function roundPaths(host) {
    const g = G['2023E3'], ids = idsOf(g), w = wedgesOf(g), s = g.start;
    const cp = L.roundLastByCopies(ids, w, s), be = L.roundLastByEdges(ids, w, s), plain = L.dijkstraRun(ids, w, s);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: the cheapest path to v, its last edge rounded up</p>
      <p class="ex-hint">Click a vertex v. For every edge (u,v) into v, the table adds d(s,u), the ordinary shortest distance to u, and the rounded weight 8·⌈w(u,v)/8⌉. The least sum is the answer: it equals d(s0,v1), what Dijkstra finds on G′.</p>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name" data-head>Edges into v</p>
        <table class="relax-table"><thead><tr><th>(u,v)</th><th>d(s,u)</th><th>8·⌈w/8⌉</th><th>sum</th></tr></thead><tbody data-rows></tbody></table></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const box = host.querySelector('.ex-graph'), rows = host.querySelector('[data-rows]'), head = host.querySelector('[data-head]'), msg = host.querySelector('.ex-msg');
    const gv = gvWeighted(box, g, { badges: true });
    let stop = () => {};
    box.addEventListener('click', ev => {
      const n = ev.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id;
      stop(); g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, '')); ids.forEach(x => gv.setNodeState(x, ''));
      gv.setNodeState(v, 'cur'); pop(n);
      if (v === s) { rows.innerHTML = ''; head.textContent = 'Edges into s'; gv.setBadge(s, '0'); say(msg, 's: the algorithm returns 0 (step 3), the cost of the empty path.'); return; }
      const cands = be.via[v], best = cands.reduce((m, x) => (x.cost < m.cost ? x : m));
      head.textContent = `Edges into ${v}`;
      rows.innerHTML = cands.map(x => `<tr data-u="${x.u}"><td>(${x.u},${v})</td><td>${fmtD(plain.d[x.u])}</td><td>8·⌈${x.w}/8⌉ = ${L.roundUp8(x.w)}</td><td>${fmtD(x.cost)}</td></tr>`).join('');
      const hot = rows.querySelector(`tr[data-u="${best.u}"]`); hot.classList.add('hot'); pop(hot);
      const path = [...L.pathByPi(plain.pi, s, best.u), v];
      stop = seq(path.slice(1).map((x, i) => () => { const j = eIndex(g, path[i], x); gv.setEdgeState(`e${j}`, i === path.length - 2 ? 'active' : 'out'); drawFrom(gv, g, j, path[i]); }), 380);
      gv.setBadge(v, fmtD(be.d[v]));
      const sp = L.pathByPi(plain.pi, s, v), last = w.find(([a, b]) => a === sp[sp.length - 2] && b === v);
      const spCost = plain.d[sp[sp.length - 2]] + L.roundUp8(last[2]);
      say(msg, `${v}: the cheapest is ${path.join('-')}, ${fmtD(plain.d[best.u])} + ${L.roundUp8(best.w)} = ${best.cost}; the last edge is drawn in another color. Dijkstra on G′ gives d(s0,${v}1) = ${cp.d[v]}${cp.d[v] === best.cost ? ', the same' : ''}.${
        sp.join() !== path.join() ? ` The ordinary shortest path, ${sp.join('-')} (${plain.d[v]}), costs ${spCost} once its last edge is rounded: rounding changes which path is cheapest.` : ''}`, 'ok');
    });
    say(msg, 'Click a vertex.');
  }

  /* 4 (2023/24): the induction of the proof on an added happy graph; the student picks each common source */
  function happyRoot(host) {
    const g = G['2023E4'], V = idsOf(g), lab = v => g.labels[v];
    const out = Object.fromEntries(V.map(v => [v, g.edges.filter(([a]) => a === v).map(([, b]) => b)]));
    const pathTo = (u, x) => L.pathByPi(L.bfsRun(out, u).parent, u, x);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: the induction, step by step</p>
      <p class="ex-hint">An added graph, numbered v₁ … v₆ as in the proof. It is happy (computed: ${L.isHappy(V, g.edges) ? 'every two vertices have a common source' : 'NOT happy'}). At each step, click a common source u of the two vertices named below.</p>
      <div class="ex-controls" data-c></div><div class="ex-graph"></div><p class="strip-name" data-step></p>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), stepBox = host.querySelector('[data-step]'), msg = host.querySelector('.ex-msg');
    let k, v, gv, stop = () => {};
    const pair = () => [k === 2 ? V[0] : v, V[k - 1]];
    const stepText = () => {
      if (k > V.length) { stepBox.textContent = 'Done: k = n.'; return; }
      const [a, b] = pair();
      stepBox.textContent = `Step k = ${k}: click a common source of ${k === 2 ? `${lab(a)} and ${lab(b)}` : `v = ${lab(a)} (the source of ${lab(V[0])}…${lab(V[k - 2])}) and ${lab(b)}`}.`;
    };
    function start() {
      stop(); k = 2; v = null;
      gv = gvWeighted(box, g, {});
      [V[0], V[1]].forEach(x => gv.setNodeState(x, 'target'));
      stepText();
      say(msg, 'k = 2: the base case.');
    }
    function choose(u) {
      if (k > V.length) return;
      const [a, b] = pair(), srcs = L.commonSources(V, g.edges, a, b);
      if (!srcs.includes(u)) {
        shake(gv.nodeEl(u));
        say(msg, `${lab(u)} is not a common source of ${lab(a)} and ${lab(b)}: there is no path from ${lab(u)} to ${[a, b].filter(x => !pathTo(u, x)).map(lab).join(' or ')}.`, 'fail');
        return;
      }
      stop();
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, ''));
      const p1 = pathTo(u, a), p2 = pathTo(u, b), steps = [];
      [p1, p2].forEach(p => p.slice(1).forEach((x, i) => steps.push(() => { const j = eIndex(g, p[i], x); gv.setEdgeState(`e${j}`, 'out'); drawFrom(gv, g, j, p[i]); })));
      stop = seq(steps, 300);
      v = u; k++;
      V.forEach((x, i) => gv.setNodeState(x, i < k - 1 ? 'g1' : i === k - 1 ? 'target' : ''));
      gv.setNodeState(u, 'cur'); pop(gv.nodeEl(u));
      const via = p => (p.length > 1 ? p.map(lab).join('→') : `${lab(p[0])} itself`);
      const said = `${lab(u)} reaches ${lab(a)} (${via(p1)}) and ${lab(b)} (${via(p2)}), so it reaches all of ${lab(V[0])}…${lab(V[k - 2])}.`;
      if (k > V.length) {
        const reach = V.filter(x => pathTo(u, x));
        stop = seq([...steps, () => reach.forEach(x => { gv.setNodeState(x, 'g1'); pop(gv.nodeEl(x)); })], 300);
        say(msg, `${said} Done at k = n: ${lab(u)} reaches every vertex, so it is a root.`, 'ok');
      } else say(msg, `${said} Next, k = ${k}.`, 'ok');
      stepText();
    }
    box.addEventListener('click', ev => { const n = ev.target.closest('.node'); if (n) choose(n.dataset.id); });
    c.append(makeBtn('Pick for me', null, () => { if (k <= V.length) choose(L.commonSources(V, g.edges, ...pair())[0]); }), makeBtn('Restart', null, start));
    start();
  }

  /* ---- Past exam: midterm 12.12.22 (mid22) ---- */
  const rangeField = (label, min, max, value) => {
    const f = document.createElement('label');
    f.className = 'algo-field';
    f.innerHTML = `${label} <input type="range" min="${min}" max="${max}" value="${value}"> <b>${value}</b>`;
    return { el: f, input: f.querySelector('input'), shown: f.querySelector('b') };
  };
  const chipsInto = (box, items, gap = 0) => {
    box.innerHTML = items.map(t => `<span class="chip">${t}</span>`).join('');
    [...box.children].forEach((ch, i) => anim(ch, [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: i * gap, fill: 'backwards' }));
  };

  /* 1.3 (2022/23): two shortest paths a→e, one ending (b,e) of weight 5, one ending (c,e) of weight 8.
     The student changes w(a,b) and w(a,c); Dijkstra(a) runs and shows who sets e.π. */
  function piTie(host) {
    const base = G['2022E13'], ids = idsOf(base), iab = eIndex(base, 'a', 'b'), iac = eIndex(base, 'a', 'c');
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: can e.π end as b?</p>
      <p class="ex-hint">An added example with w(b,e) = 5 and w(c,e) = 8, as in (b). Change w(a,b) and w(a,c). Condition (b) is checked, Dijkstra(a) runs, and the edge (e.π, e) is drawn thick. Try to get e.π = b while (b) holds.</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name">The order vertices leave Q</p><div class="seq-chips" data-order></div>
        <p class="strip-name">The conditions</p><ul class="cond-list" data-checks></ul></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), orderBox = host.querySelector('[data-order]'), checks = host.querySelector('[data-checks]');
    const fab = rangeField('w(a,b) =', 0, 8, base.weights[iab]), fac = rangeField('w(a,c) =', 0, 8, base.weights[iac]);
    let stop = () => {};
    function update() {
      stop();
      const weights = base.weights.slice();
      weights[iab] = +fab.input.value; weights[iac] = +fac.input.value;
      fab.shown.textContent = weights[iab]; fac.shown.textContent = weights[iac];
      const g = Object.assign({}, base, { weights }), we = wedgesOf(g);
      const gv = gvWeighted(box, g, { badges: true });
      const run = L.dijkstraRun(ids, we, 'a'), paths = L.allShortestPaths(ids, we, 'a', 'e');
      const ends = paths.map(p => p[p.length - 2]).sort().join(','), condB = paths.length === 2 && ends === 'b,c';
      const X = run.d.e, pi = run.pi.e;
      condRows(checks, [[true, 'directed, with non-negative weights'],
        [condB, condB ? `two shortest paths from a to e, of weight ${X}: ${paths.map(p => p.join('-')).join(' and ')}` : `the shortest paths from a to e (weight ${X}) are ${paths.map(p => p.join('-')).join(', ')}: not exactly one ending (b,e) and one ending (c,e)`],
        [pi === 'b', `e.π = ${pi} at the end of Dijkstra(a)`]]);
      orderBox.innerHTML = '';
      const steps = run.order.map((u, i) => () => {
        gv.setNodeState(u, 'c1'); pop(gv.nodeEl(u));
        ids.forEach(v => gv.setBadge(v, fmtD(run.steps[i].d[v])));
        vertexToken(orderBox, `${u} · ${fmtD(run.d[u])}`);
      });
      steps.push(() => {
        const j = eIndex(g, pi, 'e');
        gv.setEdgeState(`e${j}`, 'active'); drawFrom(gv, g, j, pi);
        if (condB) {
          const dc = run.d.c, db = run.d.b;
          say(msg, `(b) holds: both shortest paths weigh ${X}. c leaves Q with d = ${dc}, before b with d = ${db}: d(a,c) = ${X} − 8 is smaller than d(a,b) = ${X} − 5. relax(c,e) sets e.d = ${X} and e.π = c. When b leaves Q, relax(b,e) finds ${db} + 5 = ${X}, not smaller than e.d, so nothing changes: e.π = c. It always ends this way, so (c) never holds with (b): no such graph exists.`, 'ok');
        } else say(msg, `(b) does not hold here, so this graph is not a candidate. e.π = ${pi}${pi === 'b' ? ': it is b, but only because (b) fails' : ''}.`, pi === 'b' ? 'fail' : null);
      });
      stop = seq(steps, 380);
    }
    [fab, fac].forEach(f => f.input.addEventListener('input', update));
    c.append(fab.el, fac.el);
    update();
  }

  /* 2.3 (2022/23): remove one edge; is there a topological sort now? */
  function removeForTopo(host) {
    const base = G['2022E2'], ids = idsOf(base), g = Object.assign({}, base, { weights: null });
    const name = i => g.edges[i].join(''), restOf = i => g.edges.filter((_, j) => j !== i);
    const answers = g.edges.map((_, i) => i).filter(i => !L.findCycle(ids, restOf(i)));
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: remove one edge</p>
      <p class="ex-hint">Click an edge to remove it (click it again to put it back). The page looks for a cycle in what is left (computed). With none, it shows a topological sort.</p>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name" data-head>A cycle</p><div class="seq-chips" data-order></div>
        <p class="strip-name">Edges whose removal works, found so far</p><div class="seq-chips" data-found></div></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), orderBox = host.querySelector('[data-order]'), foundBox = host.querySelector('[data-found]'), head = host.querySelector('[data-head]');
    const gv = gvWeighted(box, g);
    const found = new Set();
    let removed = null, stop = () => {};
    function show() {
      stop();
      g.edges.forEach((_, j) => gv.setEdgeState(`e${j}`, j === removed ? 'gone' : ''));
      ids.forEach(v => gv.setNodeState(v, ''));
      const rest = removed == null ? g.edges : restOf(removed), cyc = L.findCycle(ids, rest);
      const what = removed == null ? 'G' : `Without ${name(removed)}`;
      if (cyc) {
        head.textContent = 'A cycle';
        chipsInto(orderBox, cyc, 120);
        stop = seq(cyc.slice(1).map((v, k) => () => { const j = eIndex(g, cyc[k], v); gv.setEdgeState(`e${j}`, 'blocked'); drawFrom(gv, g, j, cyc[k]); }), 300);
        say(msg, `${what}: the cycle ${cyc.join(' → ')} is still there, so there is no topological sort.${removed == null ? ' Click an edge to remove it.' : ''}`, removed == null ? null : 'fail');
        return;
      }
      const order = L.topoOrder(ids, rest);
      found.add(removed);
      head.textContent = 'A topological sort';
      chipsInto(orderBox, order, 150);
      chipsInto(foundBox, [...found].map(name));
      order.forEach((v, k) => setTimeout(() => { gv.setNodeState(v, 'c1'); pop(gv.nodeEl(v)); }, reduced() ? 0 : k * 150));
      const left = answers.filter(i => !found.has(i));
      say(msg, `${what}: no cycle is left, so there is a topological sort: ${order.join(', ')}. ${left.length ? `${found.size} of the edges that work found; ${left.length} more.` : `All ${answers.length} found: ${answers.map(name).join(', ')}, the edges of the only cycle. Removing any other edge leaves that cycle.`}`, 'ok');
    }
    box.addEventListener('click', ev => {
      const eg = ev.target.closest('.edge');
      if (!eg) { if (ev.target.closest('.node')) say(msg, 'Click an edge, not a vertex.', 'fail'); return; }
      const i = +eg.dataset.id.slice(1);
      removed = removed === i ? null : i;
      if (removed != null) shake(eg);
      show();
    });
    show();
  }

  /* 2.4 (2022/23): add as few edges as possible for a directed Euler cycle, keeping G simple */
  function eulerAddDirected(host) {
    const base = G['2022E2'], V = idsOf(base), baseE = base.edges.map(e => e.slice());
    const need = L.eulerSurplus(V, baseE);
    const deg0 = L.inOutDegrees(V, baseE), short = V.filter(v => deg0.inD[v] > deg0.outD[v]);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: add edges for a directed Euler cycle</p>
      <p class="ex-hint">Click two vertices to add an edge from the first to the second (click them again to remove an edge you added). The graph must stay simple: no self-loops and no parallel edges. The badge beside each vertex shows its in-degree ↘ and out-degree ↗.</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name">The conditions</p><ul class="cond-list" data-checks></ul></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), checks = host.querySelector('[data-checks]');
    let added = [], pick = null, gv, g, stop = () => {};
    function draw() {
      stop(); stop = () => {};
      g = { title: 'G and the added edges', directed: true, nodes: base.nodes, edges: [...baseE, ...added] };
      gv = gvWeighted(box, g, { badges: true });
      const { inD, outD } = L.inOutDegrees(V, g.edges);
      V.forEach(v => gv.setBadge(v, `${inD[v]}↘ ${outD[v]}↗`));
      added.forEach((_, k) => gv.setEdgeState(`e${baseE.length + k}`, 'out'));
      if (pick) gv.setNodeState(pick, 'cur');
      const bad = V.filter(v => inD[v] !== outD[v]), st = L.eulerStatus(V, g.edges, true);
      condRows(checks, [[true, 'simple and directed'], [!bad.length, bad.length ? `in-degree ≠ out-degree at ${bad.join(', ')}` : 'in-degree = out-degree at every vertex'],
        [st.connected, st.connected ? 'connected' : 'not connected'], [added.length <= need, `${added.length} ${added.length === 1 ? 'edge' : 'edges'} added (at least ${need} are needed, computed)`]]);
      return { st, inD, outD };
    }
    function report(change) {
      const { st } = draw();
      if (st.kind !== 'cycle') { say(msg, `${change} ${st.connected ? 'Not balanced yet: some vertex has more edges in than out.' : 'The graph is not connected.'}`); return; }
      const tour = L.eulerTour(V, g.edges, true);
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, ''));
      stop = seq(tour.edges.map((i, k) => () => { gv.setEdgeState(`e${i}`, 'out'); drawFrom(gv, g, i, tour.vertices[k]); }), 260);
      say(msg, `${change} Every vertex is balanced and the graph is connected: a directed Euler cycle exists, ${tour.vertices.join(' → ')} (drawn). ${added.length === need ? `${need} added edges: the fewest possible. Each added edge gives one vertex one more edge out, and ${short.join(' and ')} ${short.length === 1 ? 'is' : 'are'} short of ${need} edges out in all (in-degree − out-degree: ${short.map(v => `${v} ${deg0.inD[v] - deg0.outD[v]}`).join(', ')}).` : `That is ${added.length} edges; ${need} are enough.`}`, added.length === need ? 'ok' : null);
    }
    box.addEventListener('click', ev => {
      const n = ev.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id;
      if (!pick) { pick = v; draw(); pop(gv.nodeEl(v)); say(msg, `An edge from ${v}. Click where it ends.`); return; }
      const a = pick; pick = null;
      if (a === v) { draw(); shake(gv.nodeEl(v)); say(msg, `${v} → ${v} is a self-loop: the graph would not be simple.`, 'fail'); return; }
      const at = added.findIndex(([x, y]) => x === a && y === v);
      if (at >= 0) { added.splice(at, 1); report(`Removed ${a} → ${v}.`); return; }
      if (baseE.some(([x, y]) => x === a && y === v)) { draw(); shake(gv.nodeEl(v)); say(msg, `${a} → ${v} is already in G: a second copy would be a parallel edge, and the graph would not be simple.`, 'fail'); return; }
      added.push([a, v]);
      report(`Added ${a} → ${v}.`);
      if (L.eulerStatus(V, g.edges, true).kind !== 'cycle') { const i = g.edges.length - 1; drawFrom(gv, g, i, a); pop(gv.edgeEl(`e${i}`)); }
    });
    c.append(makeBtn('Show the official answer', null, () => { pick = null; added = [['D', 'S'], ['D', 'B'], ['A', 'S']]; report('The official answer: DS, DB, AS.'); }),
      makeBtn('Clear', null, () => { pick = null; added = []; draw(); say(msg, 'No edges added.'); }));
    draw();
    const { inD, outD } = L.inOutDegrees(V, baseE);
    say(msg, `In G: ${V.map(v => `${v} in ${inD[v]}, out ${outD[v]}`).join('; ')}. Click two vertices.`);
  }

  /* 2.5b (2022/23): Dijkstra with one negative edge, out of s or elsewhere, against the true distances */
  function negFromSource(host) {
    const base = G['2022E25'], ids = idsOf(base);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: one negative edge, out of s or not</p>
      <p class="ex-hint">An added graph. Pick which edge is negative. Dijkstra(s) runs, step by step, and its output is compared with the true distances (computed with Bellman-Ford). A vertex it gets wrong turns red.</p>
      <div class="ex-controls" data-c></div>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name">Dijkstra, step by step</p><div class="sweep-log" data-log></div></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg'), log = host.querySelector('[data-log]');
    let stop = () => {};
    function load(x) {
      stop();
      const vr = base.variants[x], weights = base.weights.map((w, i) => (vr.neg && base.edges[i].join('>') === vr.neg ? vr.w : w));
      const g = Object.assign({}, base, { weights }), we = wedgesOf(g);
      const gv = gvWeighted(box, g, { badges: true });
      if (vr.neg) gv.setEdgeState(`e${base.edges.findIndex(e => e.join('>') === vr.neg)}`, 'blocked');
      const run = L.dijkstraRun(ids, we, 's'), truth = L.shortestPaths(ids, we, 's').d;
      ids.forEach(v => gv.setBadge(v, v === 's' ? '0' : '∞'));
      log.innerHTML = '';
      const steps = run.order.map((u, i) => () => {
        const before = i ? run.steps[i - 1].d : Object.fromEntries(ids.map(v => [v, v === 's' ? 0 : Infinity])), after = run.steps[i].d;
        gv.setNodeState(u, 'c1'); pop(gv.nodeEl(u));
        ids.forEach(v => gv.setBadge(v, fmtD(after[v])));
        const ch = ids.filter(v => after[v] !== before[v]);
        const late = ch.filter(v => run.order.indexOf(v) < i);
        const row = document.createElement('p'); row.className = 'sweep-row';
        row.textContent = `${u} leaves Q (d = ${fmtD(before[u])}): ${ch.length ? ch.map(v => `${v}.d → ${after[v]}`).join(', ') : 'no change'}${late.length ? ` (${late.join(', ')} already left Q)` : ''}`;
        log.appendChild(row); pop(row);
      });
      steps.push(() => {
        const wrong = ids.filter(v => run.d[v] !== truth[v]);
        wrong.forEach(v => { gv.setNodeState(v, 'bad'); shake(gv.nodeEl(v)); });
        const out = `Dijkstra: ${ids.map(v => `${v} = ${fmtD(run.d[v])}`).join(', ')}. True: ${ids.map(v => `${v} = ${fmtD(truth[v])}`).join(', ')}.`;
        const fromS = vr.neg && vr.neg[0] === 's';
        if (!vr.neg) say(msg, `${out} No negative edge, so Dijkstra is correct (5L30).`, 'ok');
        else if (fromS) say(msg, `${out} The only negative edge leaves s, as in the claim: relax(${vr.neg.replace('>', ',')}) gives ${vr.neg[2]}.d = ${vr.w}, the only negative d, so ${vr.neg[2]} leaves Q right after s, with its true distance. From there on every edge is non-negative, and the output is right.`, 'ok');
        else if (wrong.length) say(msg, `${out} The negative edge does not leave s, and Dijkstra fails at ${wrong.join(', ')}: the cheaper path through ${vr.neg.split('>')[1]} is found only after ${vr.neg.split('>')[1]} has left Q, so its edges are never relaxed again.`, 'fail');
        else say(msg, `${out} The negative edge does not leave s, but here Dijkstra happens to be right: the claim gives no promise for this case, and w(y,x) = −3 shows that it can fail.`);
      });
      stop = seq(steps, 650);
    }
    c.append(segOf(base.variants.map(v => v.label), load, 'Negative edge'));
    load(0);
  }

  /* 3 (2022/23): the sinkhole. Click a vertex v: the fastest time avoiding b, through b, and the answer. */
  function sinkhole(host) {
    const g = G['2022E3'], ids = idsOf(g), w = wedgesOf(g), s = g.start, b = g.sink;
    const cp = L.sinkholeByCopies(ids, w, s, b), br = L.sinkholeBrute(ids, w, s, b);
    const sumAlong = p => p.slice(1).reduce((t, v, i) => t + w.find(([x, y]) => x === p[i] && y === v)[2], 0);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: the fastest time to v, with the sinkhole at b</p>
      <p class="ex-hint">Click a vertex v ≠ b. The table shows d(s0,v0), the fastest time avoiding b, and d(s0,v1), the fastest time through b: k0 to reach b, 10 minutes in b, and every later road at 2·w. The answer is the smaller.</p>
      <div class="dfs-stage"><div class="ex-graph"></div><div><p class="strip-name" data-head>Click a vertex</p>
        <table class="relax-table"><thead><tr><th>Route</th><th>Path</th><th>Time</th></tr></thead><tbody data-rows></tbody></table></div></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const box = host.querySelector('.ex-graph'), rows = host.querySelector('[data-rows]'), head = host.querySelector('[data-head]'), msg = host.querySelector('.ex-msg');
    const gv = gvWeighted(box, g, { badges: true });
    const mark = () => { ids.forEach(x => gv.setNodeState(x, '')); gv.setNodeState(b, 'bad'); gv.setBadge(b, 'sinkhole'); };
    mark();
    let stop = () => {};
    const back = target => L.pathByPi(cp.run.pi, s + '0', target).map(x => x.slice(0, -1)).filter((x, i, a) => i === 0 || x !== a[i - 1]);
    box.addEventListener('click', ev => {
      const n = ev.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id;
      stop(); g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, '')); mark();
      if (v === b) { rows.innerHTML = ''; head.textContent = 'The sinkhole'; shake(n); say(msg, 'b is the sinkhole: the question asks for every vertex except b.'); return; }
      gv.setNodeState(v, 'cur'); pop(n);
      head.textContent = `To ${v}`;
      const p0 = cp.d0[v] < Infinity ? back(v + '0') : null, p1 = cp.d1[v] < Infinity ? back(v + '1') : null;
      let via = '—';
      if (p1) { const k = p1.indexOf(b), k0 = sumAlong(p1.slice(0, k + 1)), k1 = sumAlong(p1.slice(k)); via = `${k0} + 10 + 2·${k1} = ${cp.d1[v]}`; }
      const best = cp.d0[v] <= cp.d1[v] ? 0 : 1, path = best ? p1 : p0;
      rows.innerHTML = `<tr data-r="0"><td>Avoiding b: d(s0,${v}0)</td><td>${p0 ? p0.join('-') : 'none'}</td><td>${fmtD(cp.d0[v])}</td></tr>`
        + `<tr data-r="1"><td>Through b: d(s0,${v}1)</td><td>${p1 ? p1.join('-') : 'none'}</td><td>${p1 ? via : '∞'}</td></tr>`;
      const hot = rows.querySelector(`tr[data-r="${best}"]`); hot.classList.add('hot'); pop(hot);
      if (path) stop = seq(path.slice(1).map((x, i) => () => { const j = eIndex(g, path[i], x); gv.setEdgeState(`e${j}`, path.indexOf(b) >= 0 && i >= path.indexOf(b) ? 'blocked' : 'out'); drawFrom(gv, g, j, path[i]); }), 380);
      gv.setBadge(v, fmtD(cp.d[v]));
      if (v === s) { say(msg, `s: the empty path, time 0${cp.d1[s] < Infinity ? `; coming back to s through b would take ${cp.d1[s]}` : ''}.`, 'ok'); return; }
      say(msg, `${v}: min(${fmtD(cp.d0[v])}, ${fmtD(cp.d1[v])}) = ${fmtD(cp.d[v])}, ${best ? `through the sinkhole, along ${p1.join('-')} (the roads after b, drawn red, take twice as long)` : `avoiding the sinkhole, along ${p0.join('-')}`}. Trying every path from s with the question's rule gives ${fmtD(br.d[v])}${br.d[v] === cp.d[v] ? ', the same' : ' (DIFFERENT)'}.`, 'ok');
    });
    say(msg, 'Click a vertex.');
  }

  /* 4.1 (2022/23): remove edges from G(2,n) and keep it strongly connected */
  function deBruijnStrong(host) {
    const keys = (host.dataset.graphs || '2L29,2025E13').split(',');
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: remove edges, stay strongly connected</p>
      <p class="ex-hint">Click an edge to remove it (click it again to put it back). After every click the page checks that every vertex still reaches every vertex (computed).</p>
      <div class="ex-controls" data-c></div><div class="ex-graph"></div>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let g, ids, gv, removed, stop = () => {};
    const kept = () => g.edges.filter((_, i) => !removed.has(i));
    function load(key) {
      stop(); g = G[key]; ids = idsOf(g); removed = new Set();
      box.innerHTML = '';
      const edges = GraphView.autoBend(g.edges.map((e, i) => ({ id: `e${i}`, from: e[0], to: e[1], label: g.words[i], loopAngle: g.loops[e[0]] })));
      /* drawn 10% narrower than the stored layout, so the self-loops at the sides stay inside the drawing */
      gv = GraphView.create(box, { nodes: g.nodes.map(([id, x, y]) => ({ id, x: 250 + (x - 250) * 0.9, y, label: id })), edges, width: 500, height: 290, r: 22, directed: true, edgeLabels: true, ariaLabel: g.title });
      say(msg, `G${g.n === 3 ? '₂,₃' : '₂,₄'}: ${ids.length} vertices and ${g.edges.length} edges. Click an edge to remove it.`);
    }
    function report(change) {
      const k = kept(), strong = L.stronglyConnected(ids, k), r = removed.size, most = g.edges.length - ids.length;
      g.edges.forEach((_, i) => gv.setEdgeState(`e${i}`, removed.has(i) ? 'gone' : ''));
      ids.forEach(v => gv.setNodeState(v, ''));
      if (!strong) {
        const reach = L.reachability(ids, k, true), u = ids.find(x => ids.some(y => !reach[x][y])), v = ids.find(y => !reach[u][y]);
        gv.setNodeState(u, 'cur'); gv.setNodeState(v, 'bad'); shake(gv.nodeEl(v));
        const out = ids.find(x => !k.some(([a, bb]) => a === x && bb !== x));
        say(msg, `${change} Not strongly connected: there is no path from ${u} to ${v}${out ? ` (${out} has no edge out to another vertex)` : ''}. ${r} removed.`, 'fail');
        return;
      }
      say(msg, `${change} Still strongly connected, with ${r} of ${g.edges.length} edges removed.${r === most ? ` That is the most: ${r} = 2^${g.n - 1}. Each of the ${ids.length} vertices needs an edge out to another vertex, so at least ${ids.length} edges stay, and ${g.edges.length} − ${ids.length} = ${most}.` : ` The most possible is ${most} (computed: |E| − |V|).`}`, r === most ? 'ok' : null);
    }
    box.addEventListener('click', ev => {
      const eg = ev.target.closest('.edge');
      if (!eg) return;
      const i = +eg.dataset.id.slice(1), word = g.words[i];
      stop();
      if (removed.has(i)) { removed.delete(i); report(`Put back ${word}.`); drawIn(eg); return; }
      removed.add(i); report(`Removed ${word}.`);
    });
    c.append(presetSelect(keys, load), makeBtn('Keep only a Hamiltonian cycle', null, () => {
      const hc = L.hamiltonianCycle(ids, g.edges, true), cyc = hc.slice(1).map((v, k) => g.edges.findIndex(([a, bb]) => a === hc[k] && bb === v));
      removed = new Set(g.edges.map((_, i) => i).filter(i => !cyc.includes(i)));
      report(`A Hamiltonian cycle (2R32): ${hc.join(' → ')}. Every other edge is removed.`);
      stop = seq(cyc.map(i => () => { gv.setEdgeState(`e${i}`, 'out'); drawIn(gv.edgeEl(`e${i}`)); }), 300);
    }), makeBtn('Put all back', null, () => { stop(); removed = new Set(); report('All edges are back.'); }));
    load(keys[0]);
  }

  /* ======================================================================
     Week 7
     ====================================================================== */
  const subN = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
  const wedgesOfKey = k => wedgesOf(G[k]);

  /* 7L12/7L16: is (u,v) on every shortest path, on some, or on none? */
  function spEveryOrSome(host) {
    const keys = ['7L12a', '7L12b', '7L12add', '7L16'];
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: every, some or neither?</p>
      <p class="ex-hint">The edge (u,v) is drawn in red. Answer both questions; the tests of 7L13 and 7L15 then run on the graph, and every shortest path from s to t lights up.</p>
      <div class="ex-controls" data-c></div><div class="ex-controls" data-q></div><div class="ex-graph"></div><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), qbox = host.querySelector('[data-q]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let key = keys[0], gv, stop = () => {}, answers = {};
    function draw() {
      stop(); answers = {};
      const g = G[key];
      gv = gvWeighted(box, g, { badges: true });
      gv.setEdgeState(`e${eIndex(g, ...g.uv)}`, 'blocked');
      gv.setNodeState(g.start, 'c1'); gv.setNodeState(g.target, 'c2');
      qbox.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false'));
      say(msg, `${g.title}. Is (u,v) on every shortest path from s to t? On some?`);
    }
    function answer(q, yes, btn) {
      const g = G[key], ids = idsOf(g), all = wedgesOfKey(key), [u, v] = g.uv;
      const truth = L.edgeOnPathsBrute(ids, all, g.start, g.target, u, v)[q];
      const e = L.edgeOnEveryTest(ids, all, g.start, g.target, u, v), s = L.edgeOnSomeTest(ids, all, g.start, g.target, u, v);
      btn.parentElement.querySelectorAll(`button[data-q="${q}"]`).forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      stop();
      gv.setEdgeState(`e${eIndex(g, u, v)}`, 'blocked');
      g.edges.forEach((_, i) => { if (i !== eIndex(g, u, v)) gv.setEdgeState(`e${i}`, ''); });
      const paths = L.allShortestPathsST(ids, all, g.start, g.target);
      const sp = L.shortestPaths(ids, all, g.start);
      ids.forEach(x => gv.setBadge(x, fmtD(sp.d[x])));
      stop = seq(paths.map(p => () => playEdges(gv, edgesAlong(g, p), 'out')), 700);
      const why = q === 'every'
        ? `7L13: d(s,t) = ${e.d}; with w(u,v) raised by 1, d′(s,t) = ${e.d2}, ${e.every ? `which is larger: every shortest path uses (u,v)` : `the same: a shortest path avoids (u,v)`}.`
        : `7L15: d(s,u) + w(u,v) + d(v,t) = ${s.dsu} + ${s.w} + ${s.dvt} = ${s.through}, ${s.some ? '=' : '>'} d(s,t) = ${s.dst}.`;
      const list = `The shortest paths, lit up: ${paths.map(p => p.join('→')).join(' and ')}.`;
      answers[q] = yes === truth;
      if (yes === truth) { pop(btn); say(msg, `Right: ${q === 'every' ? (truth ? 'on every' : 'not on every') : (truth ? 'on some' : 'on none')} shortest path. ${why} ${list}`, 'ok'); }
      else { shake(btn); say(msg, `Not quite: (u,v) is ${q === 'every' ? (truth ? '' : 'not ') + 'on every' : (truth ? 'on some' : 'on no')} shortest path. ${why} ${list}`, 'fail'); }
    }
    qbox.innerHTML = `<span class="ex-q">On every SP?</span> <button type="button" class="ex-btn" data-q="every" data-yes="1" aria-pressed="false">Yes</button><button type="button" class="ex-btn" data-q="every" data-yes="0" aria-pressed="false">No</button>
      <span class="ex-q">On some SP?</span> <button type="button" class="ex-btn" data-q="some" data-yes="1" aria-pressed="false">Yes</button><button type="button" class="ex-btn" data-q="some" data-yes="0" aria-pressed="false">No</button>`;
    qbox.addEventListener('click', ev => { const b = ev.target.closest('button[data-q]'); if (b) answer(b.dataset.q, b.dataset.yes === '1', b); });
    c.append(presetSelect(keys, k => { key = k; draw(); }));
    draw();
  }

  /* A row-per-item timeline used by the week 7 exercises (same look as GreedyView) */
  const stage7 = (box, height) => { box.className = 'gv7-stage'; box.style.height = `${height}px`; box.innerHTML = ''; return box; };
  const item7 = (stage, cls, x, y, w, text, sub, tag = 'div') => {
    const d = document.createElement(tag);
    if (tag === 'button') d.type = 'button';
    d.className = `gv7-item ${cls}`;
    d.style.left = `${x / 10}%`; d.style.top = `${y}px`; if (w != null) d.style.width = `${w / 10}%`;
    d.innerHTML = `<span class="t"></span><span class="s"></span>`;
    d.querySelector('.t').textContent = text; d.querySelector('.s').textContent = sub || '';
    stage.appendChild(d);
    return d;
  };

  /* 7L19/7L21: pick the activities in the order the greedy algorithm picks them */
  function activityPick(host) {
    const g = G['7L19'], acts = g.acts, T = Math.max(...acts.map(a => a.f)), X = t => 40 + t * (920 / T);
    const run = L.activityGreedy(acts), best = L.activityBest(acts);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: you are the greedy algorithm</p>
      <p class="ex-hint">The activities of 7L19, sorted by finish time (one per line). Click the activities greedy selects, in the order it selects them.</p>
      <div class="ex-controls" data-c></div><div data-stage></div><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('[data-stage]'), msg = host.querySelector('.ex-msg');
    let chosen = [], els = {}, mark;
    function draw() {
      chosen = []; els = {};
      const st = stage7(box, 290);
      const ax = document.createElement('div'); ax.className = 'gv7-axis'; ax.style.top = '262px';
      ax.innerHTML = Array.from({ length: T / 10 + 1 }, (_, i) => `<span class="gv7-tick" style="left:${X(i * 10) / 10}%">${i * 10}</span>`).join('');
      st.appendChild(ax);
      run.sorted.forEach((id, k) => {
        const a = acts.find(x => x.id === id);
        const b = item7(st, 'gv7-bar', X(a.s), 14 + k * 27, X(a.f) - X(a.s), `a${subN(id)}`, `[${a.s}, ${a.f}]`, 'button');
        b.style.height = '8px'; b.dataset.id = id; b.setAttribute('aria-label', `Activity ${id}, from ${a.s} to ${a.f}`);
        els[id] = b;
      });
      mark = document.createElement('div'); mark.className = 'gv7-mark'; mark.hidden = true; mark.style.top = '0px'; mark.style.height = '262px';
      mark.innerHTML = '<span class="t"></span>';
      st.appendChild(mark);
      say(msg, 'Which activity does greedy select first?');
    }
    box.addEventListener('click', ev => {
      const b = ev.target.closest('button[data-id]');
      if (!b) return;
      const id = +b.dataset.id, a = acts.find(x => x.id === id), want = run.chosen[chosen.length];
      if (want == null) { say(msg, `Greedy is done: it selected ${run.chosen.map(x => `a${subN(x)}`).join(', ')}. Press Restart to try again.`, 'ok'); return; }
      const last = chosen.length ? acts.find(x => x.id === chosen[chosen.length - 1]).f : -Infinity;
      if (id === want) {
        chosen.push(id); b.dataset.state = 'pick'; pop(b);
        /* everything greedy skipped on the way is greyed out */
        run.steps.slice(0, run.steps.findIndex(s => s.id === id)).forEach(s => { if (!s.take) els[s.id].dataset.state = 'rej'; });
        mark.hidden = false; mark.style.left = `${X(a.f) / 10}%`; mark.querySelector('.t').textContent = `finish ${a.f}`;
        const done = chosen.length === run.chosen.length;
        if (done) run.steps.forEach(s => { if (!s.take) els[s.id].dataset.state = 'rej'; });
        say(msg, `Right: a${subN(id)} ${chosen.length === 1 ? 'finishes first' : `is the first activity in the sorted list that starts (at ${a.s}) after ${last}`}. ${done
          ? `Done: ${chosen.length} activities, and no set without conflicts is larger (${best.size}, trying every subset).` : `The next one must start after ${a.f}.`}`, 'ok');
        return;
      }
      shake(b);
      if (chosen.includes(id)) { say(msg, `a${subN(id)} is already selected.`, 'fail'); return; }
      const w = acts.find(x => x.id === want);
      if (a.s < last) say(msg, `a${subN(id)} starts at ${a.s}, before the last selected activity finishes (${last}): it conflicts.`, 'fail');
      else if (run.sorted.indexOf(id) < run.sorted.indexOf(want)) say(msg, `a${subN(id)} was passed over already: greedy goes down the sorted list once.`, 'fail');
      else say(msg, `a${subN(id)} would fit, but a${subN(want)} finishes earlier (at ${w.f}, against ${a.f})${chosen.length ? ` and also starts after ${last}` : ''}: greedy takes the earliest finish.`, 'fail');
    });
    c.append(makeBtn('Restart', null, draw));
    draw();
  }

  /* 7L27: pair the four products yourself */
  function supermarketPair(host) {
    const prices = G['7L27'].prices, all = L.allPairings(prices), best = Math.min(...all.map(p => p.total));
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: pair the products</p>
      <p class="ex-hint">Click two products to pay for them together: the cheaper one costs half. Can you reach the cheapest total?</p>
      <div class="ex-controls" data-c></div><div data-stage></div><ul class="cond-list" data-all></ul><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('[data-stage]'), msg = host.querySelector('.ex-msg'), list = host.querySelector('[data-all]');
    let pairs = [], pick = null, els = [];
    const place = () => {
      prices.forEach((p, i) => {
        const k = pairs.findIndex(q => q.includes(i));
        const el = els[i];
        if (k >= 0) { el.style.left = `${(60 + k * 470 + pairs[k].indexOf(i) * 130) / 10}%`; el.style.top = '130px'; el.dataset.state = pairs[k].indexOf(i) ? 'done' : 'pick'; }
        else { el.style.left = `${(60 + i * 230) / 10}%`; el.style.top = '30px'; el.dataset.state = pick === i ? 'cur' : ''; }
      });
      box.querySelectorAll('.gv7-shade').forEach(s => s.remove());
      pairs.forEach((q, k) => {
        const [x, y] = q.map(i => prices[i]);
        const s = item7(box, 'gv7-shade', 40 + k * 470, 112, 420, `pay ${Math.max(x, y)} + ${Math.min(x, y)}/2 = ${L.pairCost(x, y)}`, '');
        s.style.height = '86px';
      });
    };
    function reset() {
      pairs = []; pick = null; stage7(box, 220);
      els = prices.map((p, i) => { const b = item7(box, 'gv7-token', 0, 0, null, String(p), `p${subN(i + 1)}`, 'button'); b.dataset.i = i; return b; });
      place();
      list.innerHTML = '';
      say(msg, 'Click a product, then the one to pair it with.');
    }
    box.addEventListener('click', ev => {
      const b = ev.target.closest('button[data-i]');
      if (!b) return;
      const i = +b.dataset.i;
      if (pairs.some(q => q.includes(i))) { shake(b); say(msg, `${prices[i]} is already paired. Press Restart to change the pairs.`, 'fail'); return; }
      if (pick == null) { pick = i; place(); pop(b); say(msg, `${prices[i]} is picked. Click the product to pair it with.`); return; }
      if (pick === i) { pick = null; place(); say(msg, 'Unpicked.'); return; }
      const q = [pick, i]; pairs.push(q); pick = null; place();
      const [x, y] = q.map(k => prices[k]);
      if (pairs.length * 2 === prices.length) {
        const total = pairs.reduce((s, r) => s + L.pairCost(prices[r[0]], prices[r[1]]), 0);
        list.innerHTML = all.map(p => `<li class="${p.total === best ? 'ok' : 'bad'}">${p.total === best ? '✓' : '✗'} ${p.pairs.map(r => `(${r.join(', ')})`).join(', ')}: ${p.total}</li>`).join('');
        say(msg, `(${x}, ${y}) costs ${L.pairCost(x, y)}. Total: ${total}. ${total === best ? `That is the cheapest of the ${all.length} pairings (listed): the two most expensive together, as greedy does.` : `The cheapest of the ${all.length} pairings (listed) costs ${best}: pair the two most expensive together, so that the second most expensive is the one at half price.`}`, total === best ? 'ok' : 'fail');
      } else say(msg, `(${x}, ${y}) costs ${Math.max(x, y)} + ${Math.min(x, y)}/2 = ${L.pairCost(x, y)}. Now pair the rest.`);
    });
    c.append(makeBtn('Restart', null, reset), makeBtn('Show greedy\'s pairs', null, () => {
      reset();
      const order = prices.map((_, i) => i).sort((a, b) => prices[b] - prices[a]);
      pairs = [[order[0], order[1]], [order[2], order[3]]]; place();
      const gr = L.supermarketGreedy(prices);
      say(msg, `Greedy sorts ${gr.sorted.join(', ')} and pairs neighbors: ${gr.pairs.map(p => `(${p.join(', ')})`).join(', ')}, total ${gr.total}.`, 'ok');
    }));
    reset();
  }

  /* 7L31-7L33: you are the cashier: take the largest coin that fits, and compare with the fewest coins */
  function coinChange(host) {
    const sets = { us: G['7L31'], postal: G['7L33'], c789: G['7L33b'] };
    const presets = [['us', 34, '34¢, US coins (7L31)'], ['us', 289, '$2.89, US coins (7L31)'], ['postal', 140, '140¢, postal stamps (7L33)'], ['c789', 15, '15 with C = {7, 8, 9} (7L33)']];
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: you are the cashier</p>
      <p class="ex-hint">Click the coin the cashier's algorithm takes next (the largest one not higher than what is left). At the end, greedy is compared with the fewest coins possible.</p>
      <div class="ex-controls" data-c></div><div data-stage></div><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('[data-stage]'), msg = host.querySelector('.ex-msg');
    let set, x0, x, taken, coins, unit;
    const fmt = v => `${v}${unit}`;
    function reset(k) {
      const [s, amount] = presets[k];
      set = sets[s]; coins = set.coins.slice().sort((a, b) => a - b); x0 = x = amount; taken = []; unit = s === 'c789' ? '' : '¢';
      const st = stage7(box, 250), n = coins.length;
      coins.forEach((cv, i) => { const b = item7(st, 'gv7-token', 50 + i * (900 / n), 18, null, fmt(cv), `c${subN(i + 1)}`, 'button'); b.dataset.c = cv; });
      const bar = item7(st, 'gv7-shade', 50, 92, 900, `left to pay: ${fmt(x)}`, ''); bar.style.height = '30px'; bar.dataset.bar = '1';
      say(msg, `Pay ${fmt(x0)}. Which coin first?`);
    }
    box.addEventListener('click', ev => {
      const b = ev.target.closest('button[data-c]');
      if (!b || x === 0) return;
      const cv = +b.dataset.c, want = coins.filter(v => v <= x).pop();
      if (want == null) return;
      if (cv !== want) {
        shake(b);
        say(msg, cv > x ? `${fmt(cv)} is more than the ${fmt(x)} left.` : `${fmt(cv)} fits, but the cashier takes the largest coin that fits: ${fmt(want)}.`, 'fail');
        return;
      }
      x -= cv; taken.push(cv);
      const t = item7(box, 'gv7-token', 50 + ((taken.length - 1) % 10) * 90, 150 + Math.floor((taken.length - 1) / 10) * 50, null, fmt(cv), '');
      t.dataset.state = 'pick';
      flyFrom(t, b.getBoundingClientRect());
      const bar = box.querySelector('[data-bar]');
      bar.style.width = `${Math.max(4, 900 * x / x0) / 10}%`; bar.querySelector('.t').textContent = `left to pay: ${fmt(x)}`;
      box.querySelectorAll('button[data-c]').forEach(e => { e.dataset.state = +e.dataset.c > x ? 'rej' : ''; });
      const best = L.fewestCoins(coins, x0);
      if (x === 0) {
        const ok = taken.length === best.length;
        say(msg, `Paid with ${taken.length} coins: ${taken.map(fmt).join(', ')}. ${ok ? `The fewest possible is also ${best.length} (computed): greedy is optimal here.` : `But ${best.length} would do: ${best.map(fmt).join(', ')} (computed). Greedy is not optimal for these denominations (7L33).`}`, ok ? 'ok' : 'fail');
      } else if (coins[0] > x) {
        say(msg, `Took ${fmt(cv)}. Now ${fmt(x)} is left and c₁ = ${fmt(coins[0])} > ${fmt(x)}: "no solution". ${best ? `Yet ${fmt(x0)} = ${best.map(fmt).join(' + ')} (computed): greedy may not even find a feasible solution (7L33).` : ''}`, 'fail');
        x = 0;
      } else say(msg, `Took ${fmt(cv)}: ${fmt(x)} left.`, 'ok');
    });
    const sel = document.createElement('label');
    sel.className = 'algo-field';
    sel.innerHTML = `Amount <select>${presets.map((p, i) => `<option value="${i}">${p[2]}</option>`).join('')}</select>`;
    sel.querySelector('select').addEventListener('change', e => reset(+e.target.value));
    c.append(sel, makeBtn('Restart', null, () => reset(+sel.querySelector('select').value)));
    reset(0);
  }

  /* 7R6: choose the order of the jobs */
  function jobOrder(host) {
    const jobs = G['7R6'].jobs, total = jobs.reduce((s, j) => s + j.t, 0), X = t => 60 + t * (880 / total);
    const orders = L.allOrders(jobs).map(o => ({ ids: o.map(j => j.id), ...L.completionTimes(o) })), best = Math.min(...orders.map(o => o.total));
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: schedule the jobs</p>
      <p class="ex-hint">Click the jobs in the order the processor runs them. Each one starts when the previous one completes.</p>
      <div class="ex-controls" data-c></div><div class="ex-controls" data-pool></div><div data-stage></div><ul class="cond-list" data-all></ul><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), pool = host.querySelector('[data-pool]'), box = host.querySelector('[data-stage]'), msg = host.querySelector('.ex-msg'), list = host.querySelector('[data-all]');
    let order = [];
    function reset() {
      order = [];
      pool.innerHTML = jobs.map(j => `<button type="button" class="ex-btn" data-j="${j.id}">${j.id} (t = ${j.t})</button>`).join('');
      const st = stage7(box, 150), ax = document.createElement('div');
      ax.className = 'gv7-axis'; ax.style.top = '120px';
      ax.innerHTML = Array.from({ length: total + 1 }, (_, i) => `<span class="gv7-tick" style="left:${X(i) / 10}%">${i}</span>`).join('');
      st.appendChild(ax);
      list.innerHTML = '';
      say(msg, 'Which job runs first?');
    }
    pool.addEventListener('click', ev => {
      const b = ev.target.closest('button[data-j]');
      if (!b || b.disabled) return;
      const j = jobs.find(x => x.id === b.dataset.j), start = order.reduce((s, x) => s + x.t, 0);
      order.push(j); b.disabled = true;
      const blk = item7(box, 'gv7-block', X(start), 30, X(start + j.t) - X(start), j.id, `C = ${start + j.t}`);
      blk.style.height = '56px'; blk.dataset.state = 'pick';
      flyFrom(blk, b.getBoundingClientRect());
      const ct = L.completionTimes(order);
      if (order.length < jobs.length) { say(msg, `${j.id} runs from ${start} to ${start + j.t}: C = ${start + j.t}. Sum so far: ${ct.C.join(' + ')} = ${ct.total}.`); return; }
      const ok = ct.total === best;
      list.innerHTML = orders.slice().sort((a, b2) => a.total - b2.total).map(o => `<li class="${o.total === best ? 'ok' : 'bad'}">${o.total === best ? '✓' : '·'} ${o.ids.join(', ')} → ${o.C.join(' + ')} = ${o.total}${o.ids.join() === order.map(x => x.id).join() ? ' (yours)' : ''}</li>`).join('');
      say(msg, `ΣCᵢ = ${ct.C.join(' + ')} = ${ct.total}. ${ok ? 'The smallest of all 6 orders (listed): shortest job first.' : `The smallest of all 6 orders (listed) is ${best}: run the shortest job first, since its time is added into every later completion time.`}`, ok ? 'ok' : 'fail');
    });
    c.append(makeBtn('Restart', null, reset));
    reset();
  }

  /* 7R9/7R10: choose a vertex cover */
  function vertexCoverPick(host) {
    const keys = ['7R9a', '7R9b', '7R10'];
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: find a vertex cover of minimal size</p>
      <p class="ex-hint">Click vertices to put them in S (or take them out). An edge with no end in S is red; a covered edge is thick.</p>
      <div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let key = keys[0], S = [], gv;
    function draw(note, kind) {
      const g = G[key];
      gv = gvOf(box, g);
      const edgeId = i => `${g.edges[i][0]}>${g.edges[i][1]}`;
      g.edges.forEach(([a, b], i) => gv.setEdgeState(edgeId(i), S.includes(a) || S.includes(b) ? 'out' : 'blocked'));
      idsOf(g).forEach(v => gv.setNodeState(v, S.includes(v) ? 'c1' : ''));
      if (note) say(msg, note, kind);
    }
    function judge() {
      const g = G[key], open = g.edges.filter(([a, b]) => !S.includes(a) && !S.includes(b)), min = L.minVertexCover(idsOf(g), g.edges).size;
      if (open.length) return [`S = {${S.join(', ')}} leaves ${open.length} ${open.length === 1 ? 'edge' : 'edges'} uncovered: ${open.map(e => `(${e.join(',')})`).join(', ')}.`, null];
      return S.length === min ? [`S = {${S.join(', ')}} is a vertex cover of size ${S.length}, the minimal size (trying every subset).`, 'ok']
        : [`S = {${S.join(', ')}} is a vertex cover, of size ${S.length}. The minimal size is ${min} (trying every subset).`, 'fail'];
    }
    box.addEventListener('click', ev => {
      const n = ev.target.closest('.node');
      if (!n) return;
      const v = n.dataset.id, at = S.indexOf(v);
      if (at >= 0) S.splice(at, 1); else S.push(v);
      const [t, kind] = judge();
      draw(`${at >= 0 ? 'Removed' : 'Added'} ${v}. ${t}`, kind);
      pop(gv.nodeEl(v));
    });
    c.append(presetSelect(keys, k => { key = k; S = []; draw(`${G[k].title}: no vertex in S yet.`); }),
      makeBtn('Show the slide\'s cover', null, () => {
        const g = G[key];
        if (!g.cover) { S = L.treeVertexCover(idsOf(g), g.edges).S; draw(`The cover Min-Tree-Vertex-Cover returns (7R12): {${S.join(', ')}}. ${judge()[0]}`, 'ok'); return; }
        S = g.cover.slice(); draw(`The top drawing of 7R9: a vertex cover, but not of minimal size. ${judge()[0]}`, judge()[1]);
      }),
      makeBtn('Show a minimal one', null, () => {
        const g = G[key];
        S = (g.min || L.minVertexCover(idsOf(g), g.edges).covers[0]).slice();
        draw(`${g.min ? 'The bottom drawing of 7R9. ' : ''}${judge()[0]}`, 'ok');
      }), makeBtn('Clear', null, () => { S = []; draw('No vertex in S.'); }));
    draw(`${G[key].title}: no vertex in S yet.`);
  }

  /* 7R26-7R27: BFS from every vertex: is e = (A,B) in every tree? */
  function bfsEveryTree(host) {
    const g = G['7R27'], V = idsOf(g), [ea, eb] = g.e, lists = Object.fromEntries(V.map(v => [v, []]));
    g.edges.forEach(([a, b]) => { lists[a].push(b); lists[b].push(a); });
    for (const v in lists) lists[v].sort();
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: run BFS from every vertex</p>
      <p class="ex-hint">The neighbor lists are in alphabetical order (added: the slide gives none). Pick the start vertex; the BFS tree grows edge by edge. Is (${ea},${eb}) in every tree?</p>
      <div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let gv, stop = () => {};
    const done = new Set();
    function run(k) {
      stop();
      const s = V[k];
      gv = gvOf(box, g, { badges: true });
      const r = L.bfsRun(lists, s), has = r.tree.some(([a, b]) => [a, b].sort().join() === [ea, eb].sort().join());
      done.add(s);
      stop = seq(r.tree.map(([a, b]) => () => { const i = eIndex(g, a, b); gv.setEdgeState(`${g.edges[i][0]}>${g.edges[i][1]}`, [a, b].sort().join() === [ea, eb].sort().join() ? 'blocked' : 'out'); gv.setBadge(b, r.label[b]); pop(gv.nodeEl(b)); }), 380);
      gv.setNodeState(s, 'c1'); gv.setBadge(s, 0);
      say(msg, `BFS(${s}): tree edges ${r.tree.map(([a, b]) => `(${a},${b})`).join(', ')}. (${ea},${eb}) is ${has ? '' : 'not '}in it (red). ${done.size === V.length ? `All ${V.length} runs done: (${ea},${eb}) is in every tree. Now press "The odd cycle".` : `${V.length - done.size} start ${V.length - done.size === 1 ? 'vertex' : 'vertices'} to go.`}`, has ? 'ok' : 'fail');
    }
    c.append(segOf(V.map(v => `BFS(${v})`), run, 'Start vertex'), makeBtn('The odd cycle', null, () => {
      stop();
      gv = gvOf(box, g);
      const cyc = ['A', 'B', 'C', 'D', 'E', 'A'];
      stop = seq(cyc.slice(1).map((v, i) => () => { const k = eIndex(g, cyc[i], v); gv.setEdgeState(`${g.edges[k][0]}>${g.edges[k][1]}`, 'active'); }), 300);
      say(msg, `A–B–C–D–E–A includes e = (${ea},${eb}) and has 5 edges, an odd number. So "in every cycle that includes e there is an even number of edges" is False, as 7R27 says. (The slide does not say which edge e is: (${ea},${eb}) is one that works.)`, 'ok');
    }));
    run(0);
  }

  /* 7R28-7R29: BFS(s) and DFS(s) on a graph with a cycle never give the same tree */
  function bfsDfsSame(host) {
    const base = G['7R29'];
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: BFS(s) against DFS(s)</p>
      <p class="ex-hint">Neighbor lists in alphabetical order (added). Run both and compare the trees; then remove an edge of the cycle and run them again.</p>
      <div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let g = base, gv, stop = () => {};
    const listsOf = gg => { const l = Object.fromEntries(idsOf(gg).map(v => [v, []])); gg.edges.forEach(([a, b]) => { l[a].push(b); l[b].push(a); }); for (const v in l) l[v].sort(); return l; };
    const key = t => t.map(e => e.slice().sort().join('')).sort().join(' ');
    function show(kind) {
      stop();
      gv = gvOf(box, g, { badges: true });
      const lists = listsOf(g), r = kind === 'bfs' ? L.bfsRun(lists, 's') : L.dfsRun(lists, 's'), other = kind === 'bfs' ? L.dfsRun(lists, 's') : L.bfsRun(lists, 's');
      const depth = treeDepth(r.tree, 's');
      gv.setNodeState('s', 'c1');
      stop = seq(r.tree.map(([a, b]) => () => { const i = eIndex(g, a, b); gv.setEdgeState(`${g.edges[i][0]}>${g.edges[i][1]}`, kind === 'bfs' ? 'out' : 'blocked'); gv.setBadge(b, depth[b]); pop(gv.nodeEl(b)); drawFrom(gv, g, i, a); }), 380);
      const same = key(r.tree) === key(other.tree), all = L.allBfsTrees(idsOf(g), g.edges, 's').some(b => L.allDfsTrees(idsOf(g), g.edges, 's').some(d => L.sameTree(b, d)));
      say(msg, `${kind === 'bfs' ? 'BFS' : 'DFS'}(s): ${r.tree.map(([a, b]) => `(${a},${b})`).join(', ')}; the badges are depths. ${same ? `The ${kind === 'bfs' ? 'DFS' : 'BFS'} tree is the same.` : `The ${kind === 'bfs' ? 'DFS' : 'BFS'} tree is different: ${other.tree.map(([a, b]) => `(${a},${b})`).join(', ')}.`} ${g === base
        ? `${all ? '' : 'Over every neighbor order, no BFS(s) tree equals a DFS(s) tree (computed): '}v is the first cycle vertex reached, and DFS puts one of its cycle neighbors at least two levels below it, while BFS keeps every edge within one level.`
        : 'Now G is a tree, so both runs give its only spanning tree.'}`, same === (g !== base) ? 'ok' : null);
    }
    c.append(makeBtn('Run BFS(s)', null, () => show('bfs')), makeBtn('Run DFS(s)', null, () => show('dfs')),
      makeBtn('Remove (b,c)', null, () => { g = Object.assign({}, base, { edges: base.edges.filter(([a, b]) => [a, b].sort().join() !== 'b,c') }); stop(); gv = gvOf(box, g); say(msg, 'The edge (b,c) is gone: G is a tree now. Run BFS(s) and DFS(s) again.'); }),
      makeBtn('Restore G', null, () => { g = base; stop(); gv = gvOf(box, g); say(msg, 'The graph of 7R29, with the cycle v–d–c–b–a–v.'); }));
    gv = gvOf(box, g);
    say(msg, 'The graph of 7R29, with the cycle v–d–c–b–a–v. Run BFS(s) and DFS(s).');
  }

  /* 7R22: which ant reaches the seed first? (the added example) */
  function antRace(host) {
    const g = G['7R18add'], r = g.ants, res = L.antHill(idsOf(g), wedgesOf(g), 't', r);
    const ants = Object.keys(r), frac = v => (Number.isInteger(res.d[v] / r[v]) ? String(res.d[v] / r[v]) : `${res.d[v]}/${r[v]} ≈ ${(res.d[v] / r[v]).toFixed(2)}`);
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: which ant arrives first?</p>
      <p class="ex-hint">Ants start at ${ants.map(v => `${v} (speed r(${v}) = ${r[v]})`).join(', ')}. Pick the ant you think reaches t first; step 3 of 7R21 then runs on the d(t,v) that Dijkstra found in G′.</p>
      <div class="ex-controls" data-c></div>
      <table class="relax-table"><thead><tr><th>v ∈ A</th><th>d(t,v) in G′</th><th>r(v)</th><th>d(t,v)/r(v)</th></tr></thead><tbody>${ants.map(v => `<tr data-v="${v}"><td>${v}</td><td>?</td><td>${r[v]}</td><td>?</td></tr>`).join('')}</tbody></table>
      <div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), msg = host.querySelector('.ex-msg');
    const reveal = () => host.querySelectorAll('tr[data-v]').forEach(tr => { const v = tr.dataset.v; tr.children[1].textContent = res.d[v]; tr.children[3].textContent = frac(v); tr.classList.toggle('hot', v === res.best); });
    c.append(segOf(ants.map(v => `The ant from ${v}`), k => {
      const v = ants[k], nearest = ants.reduce((b, x) => (res.d[x] < res.d[b] ? x : b));
      reveal(); pop(host.querySelector(`tr[data-v="${v}"]`));
      say(msg, v === res.best ? `Right: the ant from ${v} needs ${frac(v)} time units, the least. ${v !== nearest ? `It is not the nearest (that is ${nearest}, at ${res.d[nearest]}): speed matters.` : ''}`
        : `No: the ant from ${v} needs ${frac(v)} time units, but the ant from ${res.best} needs only ${frac(res.best)}. ${res.best !== nearest ? `The nearest ant (${nearest}) is not the first: time = distance / speed.` : ''}`, v === res.best ? 'ok' : 'fail');
    }, 'Ant'));
    host.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', 'false'));
    say(msg, 'Which ant arrives first?');
  }


  /* ======================================================================
     Week 8
     ====================================================================== */
  const tvShell = (title, hint) => `<div class="ex"><p class="ex-title">${title}</p>${hint ? `<p class="ex-hint">${hint}</p>` : ''}
      <div class="ex-controls" data-c></div><div data-stage></div><div class="tv-strips" data-strips></div><div data-extra></div><div class="ex-msg" aria-live="polite"></div></div>`;
  const keySelect = (keys, label, onChange, title = k => G[k].title) => {
    const l = document.createElement('label');
    l.className = 'algo-field';
    l.innerHTML = `${label} <select>${keys.map(k => `<option value="${k}">${title(k)}</option>`).join('')}</select>`;
    l.querySelector('select').addEventListener('change', e => onChange(e.target.value));
    return l;
  };
  const stripHtml = (name, tokens) => `<div class="strip-block"><p class="strip-name">${name}</p><div class="strip tv-strip">${tokens.map(t => `<span class="token word" data-state="${t.state || ''}">${t.text}</span>`).join('') || '<span class="tv-none">—</span>'}</div></div>`;
  const codeTable = (letters, cols) => `<div class="tv-table-wrap"><table class="tv-codes"><thead><tr>${cols.map(c => `<th scope="col">${c[0]}</th>`).join('')}</tr></thead><tbody>${letters.map(a => `<tr>${cols.map(c => `<td>${c[1](a)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  /* 8L26 / 8R5: build the Huffman tree by clicking the two roots to merge */
  function huffmanBuild(host) {
    const keys = ['8L16', '8R5'];
    host.innerHTML = tvShell('Try it: build the Huffman tree yourself', 'Click two tree-roots to merge them under a new vertex. Huffman merges the two roots with minimal p; when several are tied, any two of the smallest are right.');
    const c = host.querySelector('[data-c]'), msg = host.querySelector('.ex-msg'), extra = host.querySelector('[data-extra]'), strips = host.querySelector('[data-strips]');
    const stage = TreeStage.create(host.querySelector('[data-stage]'), { clickable: true });
    let key = keys[0], g, nodes, roots, picked, made, levels;
    const fmt = p => Algorithms.fmtP(g, p);
    const text = v => (nodes[v].leaf ? `${v}:${fmt(nodes[v].p)}` : fmt(nodes[v].p));
    const qText = () => roots.slice().sort((a, b) => nodes[a].p - nodes[b].p || roots.indexOf(a) - roots.indexOf(b)).map(v => ({ text: text(v), state: v === picked ? 'cur' : '' }));
    const draw = (states = {}, mode = 'ground', labels = false) => {
      stage.render(Algorithms.treeScene(nodes, roots, mode, text, { levels, labels, states: Object.assign(picked ? { [picked]: 'pick' } : {}, states), aria: v => `${text(v)}${roots.includes(v) ? ', a root' : ''}` }));
      strips.innerHTML = roots.length > 1 ? stripHtml('Q: the roots, smallest p first', qText()) : '';
    };
    function start() {
      g = G[key]; nodes = {}; picked = null; made = 0;
      g.chars.forEach(ch => { nodes[ch.id] = { left: null, right: null, p: ch.p, leaf: true }; });
      roots = g.chars.map(ch => ch.id);
      levels = Math.max(...Object.values(L.huffmanRun(g.chars, g.merges).depth));
      extra.innerHTML = '';
      draw();
      say(msg, `${g.title}. Click the first of two roots to merge.`);
    }
    stage.onClick(v => {
      if (roots.length < 2) { say(msg, 'The tree is complete. Press Restart to build it again.'); return; }
      const el = stage.nodeEl(v);
      if (!roots.includes(v)) { shake(el); say(msg, `${text(v)} already has a parent: only the roots of the trees can be merged.`, 'fail'); return; }
      if (picked == null) { picked = v; draw(); pop(stage.nodeEl(v)); say(msg, `First root: ${text(v)}. Now click the second one.`); return; }
      if (picked === v) { picked = null; draw(); say(msg, `${text(v)} is no longer picked.`); return; }
      const a = picked, b = v, ps = roots.map(r => nodes[r].p);
      const small = ps.slice().sort((x, y) => x - y);
      if (!L.pairIsMinimal(ps, nodes[a].p, nodes[b].p)) {
        shake(el); shake(stage.nodeEl(a)); picked = null; draw();
        const cand = roots.filter(r => nodes[r].p <= small[1]);
        say(msg, `Not minimal: ${text(a)} and ${text(b)} are not two of the smallest. The two smallest p are ${fmt(small[0])} and ${fmt(small[1])} (the roots with p ≤ ${fmt(small[1])}: ${cand.map(text).join(', ')}). Huffman always merges two of the smallest.`, 'fail');
        return;
      }
      const [l, r] = [a, b].sort((x, y) => roots.indexOf(x) - roots.indexOf(y));
      const id = `n${++made}`, p = nodes[l].p + nodes[r].p;
      nodes[id] = { left: l, right: r, p, leaf: false };
      const at = Math.min(roots.indexOf(l), roots.indexOf(r));
      roots = roots.filter(x => x !== l && x !== r); roots.splice(at, 0, id);
      picked = null;
      draw({ [id]: 'cur' });
      pop(stage.nodeEl(id));
      const tie = roots.length + 1 > 2 && ps.filter(x => x <= small[1]).length > 2;
      if (roots.length > 1) { say(msg, `Right: ${text(l)} and ${text(r)} have the minimal p${tie ? ' (one of the tied choices)' : ''}. The new vertex gets p = ${fmt(nodes[l].p)} + ${fmt(nodes[r].p)} = ${fmt(p)}, and replaces them in Q. ${roots.length} trees left.`, 'ok'); return; }
      /* Done: label the edges and compare with the slides */
      const codes = {};
      (function walk(v, w) { if (nodes[v].leaf) { codes[v] = w; return; } walk(nodes[v].left, `${w}0`); walk(nodes[v].right, `${w}1`); })(id, '');
      const cost = L.codeCost(g.chars, codes), slideCost = L.huffmanRun(g.chars, g.merges).cost;
      setTimeout(() => draw({}, 'top', true), reduced() ? 0 : 650);
      extra.innerHTML = codeTable(g.chars.map(ch => ch.id), [['char', a2 => a2], ['p', a2 => fmt(nodes[a2].p)], ['code word', a2 => codes[a2]], ['slide', a2 => g.codes[a2]]]);
      const same = g.chars.every(ch => codes[ch.id] === g.codes[ch.id]);
      say(msg, `Right: the last merge, p = ${fmt(p)}. All the characters are connected; with 0 on left edges and 1 on right edges, the code words are in the table. B(T) = ${fmt(cost)}${same ? ', and they are the slide\'s code words' : `, the same cost as the slide's tree (${fmt(slideCost)}): the slide placed some children the other way round, which changes the words but not their lengths`}.`, 'ok');
    });
    c.append(keySelect(keys, 'Frequencies', k => { key = k; start(); }), makeBtn('Restart', null, start));
    start();
  }

  /* 8R11–8R19, 8L22: encode and decode by walking down the tree */
  function treeWalk(host) {
    const tasks = {
      r_enc: { title: 'Recitation 8R11: encode DBA', p: { key: '8R5', huffman: true }, mode: 'encode', word: 'DBA' },
      r_dec: { title: 'Recitation 8R14: decode 1010110100', p: { key: '8R5', huffman: true }, mode: 'decode', bits: '1010110100' },
      l_dec: { title: 'Lecture 8L22: decode 00100111110100', p: { key: '8L22' }, mode: 'decode', bits: '00100111110100' },
      l_enc: { title: 'Lecture 8L22: encode aabddcaa', p: { key: '8L22' }, mode: 'encode', word: 'aabddcaa' },
    };
    host.innerHTML = tvShell('Try it: walk down the tree', 'To decode, click the child the next bit leads to (0 = left, 1 = right). To encode, click your way down to the next letter; each step writes a bit. At a leaf you go back to the root.');
    const c = host.querySelector('[data-c]'), msg = host.querySelector('.ex-msg'), strips = host.querySelector('[data-strips]');
    const stage = TreeStage.create(host.querySelector('[data-stage]'), { clickable: true });
    let task, t, at, i, out, path, done;
    const isLeaf = v => t.nodes[v].left == null && t.nodes[v].right == null;
    const draw = (extraStates = {}) => {
      stage.render(Algorithms.treeScene(t.nodes, [t.root], 'top', t.text, { labels: true, states: Object.assign({ [at]: 'ptr' }, extraStates), edgeStates: path, aria: v => (t.letter(v) ? `leaf ${t.letter(v)}` : 'vertex') }));
      if (task.mode === 'decode') strips.innerHTML = stripHtml('Bits to read', [...task.bits].map((b, k) => ({ text: b, state: k < i ? 'done' : k === i ? 'cur' : '' }))) + stripHtml('Decoded', [...out].map(x => ({ text: x })));
      else strips.innerHTML = stripHtml('Word', [...task.word].map((x, k) => ({ text: x, state: k < i ? 'done' : k === i ? 'cur' : '' }))) + stripHtml('Encoded', [...out].map(x => ({ text: x })));
    };
    function start(id = Object.keys(tasks)[0]) {
      task = tasks[id]; t = Algorithms.decodeTree(task.p); at = t.root; i = 0; out = ''; path = {}; done = false;
      draw();
      say(msg, task.mode === 'decode' ? `Read ${task.bits[0]}: click the child it leads to.` : `Encode ${task.word}: click your way down to ${task.word[0]}.`);
    }
    stage.onClick(v => {
      if (done) { say(msg, 'Done. Pick another task or press Restart.'); return; }
      const n = t.nodes[at], el = stage.nodeEl(v);
      if (v !== n.left && v !== n.right) { shake(el); say(msg, `Move one edge down from the current vertex (circled): click one of its children.`, 'fail'); return; }
      let want, why;
      if (task.mode === 'decode') { want = task.bits[i] === '1' ? n.right : n.left; why = `the next bit is ${task.bits[i]}, so go ${task.bits[i] === '1' ? 'right' : 'left'}`; }
      else {
        const letter = task.word[i], cw = t.codes[letter], depth = at === t.root ? 0 : Object.keys(path).filter(e => path[e] === 'path').length;
        want = cw[depth] === '1' ? n.right : n.left; why = `${letter}'s code word is ${cw}, so bit ${depth + 1} is ${cw[depth]}: go ${cw[depth] === '1' ? 'right' : 'left'}`;
      }
      if (v !== want) { shake(el); say(msg, `Not this way: ${why}.`, 'fail'); return; }
      const bit = v === n.right ? '1' : '0';
      path[`${at}>${v}`] = 'path';
      at = v;
      if (task.mode === 'decode') i++; else out += bit;
      if (!isLeaf(v)) { draw(); say(msg, `${bit === '1' ? 'Right' : 'Left'}: ${why}. Not a leaf yet.`, 'ok'); return; }
      const letter = t.letter(v);
      if (task.mode === 'decode') out += letter; else i++;
      draw({ [v]: 'pick' }); pop(stage.nodeEl(v));
      const finished = task.mode === 'decode' ? i === task.bits.length : i === task.word.length;
      if (!finished) { at = t.root; path = {}; setTimeout(() => { if (at === t.root && !Object.keys(path).length) draw(); }, reduced() ? 0 : 700); }
      if (finished) { done = true; say(msg, task.mode === 'decode' ? `Leaf ${letter}. All bits are read: ${task.bits} decodes to ${out}.` : `Leaf ${letter}. The encoding of ${task.word} is ${out}.`, 'ok'); }
      else say(msg, task.mode === 'encode' ? `Leaf ${letter}: its code word ${t.codes[letter]} is written. Start again at the root for ${task.word[i]}.` : `Leaf ${letter}: report it, and start again at the root.`, 'ok');
    });
    c.append(keySelect(Object.keys(tasks), 'Task', start, k => tasks[k].title), makeBtn('Restart', null, () => start(c.querySelector('select').value)));
    start();
  }

  /* 8R36–8R40: can Huffman's algorithm produce this code? */
  function huffmanVerdict(host) {
    const cands = G['8R36'].candidates;
    host.innerHTML = tvShell('Try it: can Huffman produce this code?', 'Pick a code, then your verdict. The code\'s tree is drawn: a Huffman code is prefix-free, and its tree is full (8L31).');
    const c = host.querySelector('[data-c]'), msg = host.querySelector('.ex-msg'), extra = host.querySelector('[data-extra]');
    const stage = TreeStage.create(host.querySelector('[data-stage]'));
    let k = 0, stop = () => {};
    const show = () => {
      stop(); stage.render({ nodes: [], edges: [], height: 60 }, 0);
      const cd = cands[k];
      extra.innerHTML = `<p class="tv-code-line"><strong>${cd.name}</strong> ${Object.entries(cd.codes).map(([a, w]) => `${a} = ${w}`).join(', ')}</p>`;
      verdicts.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false'));
      say(msg, 'Your verdict?');
    };
    function answer(v, btn) {
      stop();
      verdicts.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      const cd = cands[k], t = L.codeTree(cd.codes);
      const truth = !t.prefixFree ? 'prefix' : !t.full ? 'full' : L.huffmanCanProduce(L.dyadicFrequencies(cd.codes), cd.codes) ? 'yes' : 'no';
      const nodes = Object.fromEntries(Object.entries(t.nodes).map(([id, n]) => [id, { left: n.left, right: n.right }]));
      const text = id => t.nodes[id].letter || '';
      const bad = {};
      if (truth === 'prefix') bad[cd.codes[t.prefixPair[0]]] = 'bad';
      t.unary.forEach(u => { bad[u] = 'bad'; });
      const right = v === truth;
      (right ? pop : shake)(btn);
      const why = truth === 'prefix' ? `No: ${t.prefixPair[0]} = ${cd.codes[t.prefixPair[0]]} is a prefix of ${t.prefixPair[1]} = ${cd.codes[t.prefixPair[1]]} (in red: ${t.prefixPair[0]} sits on an inner vertex). A Huffman code must be prefix-free (${cd.slide}).`
        : truth === 'full' ? `No: the code is prefix-free, but the vertex ${t.unary.join(', ')} (in red) has a single child, so the tree is not full: the code word of ${Object.keys(cd.codes).filter(a => t.unary.some(u => cd.codes[a].startsWith(u))).join(', ')} can be shortened (${cd.slide}). Huffman's trees are full (8L31).`
        : '';
      if (truth !== 'yes') {
        stage.render(Algorithms.treeScene(nodes, [''], 'top', text, { labels: true, states: bad }));
        say(msg, `${right ? 'Right. ' : 'Not quite. '}${why}`, right ? 'ok' : 'fail');
        return;
      }
      /* Yes: run Huffman on the slide's frequencies, merge by merge, and land on this tree */
      const chars = Object.keys(cd.codes).map((a, x) => ({ id: a, p: cd.freqs[x] }));
      const script = L.huffmanCanProduce(chars, cd.codes), run = L.huffmanRun(chars, script);
      const lv = Math.max(...Object.values(run.depth));
      const at = kk => Object.fromEntries(Object.entries(run.nodes).filter(([id, n]) => n.leaf || +id.slice(1) <= kk).map(([id, n]) => [id, { left: n.leaf ? null : n.left, right: n.leaf ? null : n.right }]));
      const tx = id => (run.nodes[id].leaf ? `${id}:${run.nodes[id].p}` : String(run.nodes[id].p));
      const scenes = [Algorithms.treeScene(at(0), chars.map(ch => ch.id), 'ground', tx, { levels: lv }),
        ...run.steps.map(s => Algorithms.treeScene(at(s.k), s.after, 'ground', tx, { levels: lv, states: { [s.id]: 'cur' } })),
        Algorithms.treeScene(at(run.steps.length), [run.root], 'top', tx, { levels: lv, labels: true })];
      stop = seq(scenes.map(sc => () => stage.render(sc)), 750);
      say(msg, `${right ? 'Right' : 'Not quite'}: yes. The code is prefix-free and its tree is full. With the slide's frequencies ${chars.map(ch => `p(${ch.id}) = ${ch.p}`).join(', ')}, Huffman builds it (watch the merges; the 0s and 1s may sit the other way round, which does not change the code words' lengths).${cd.name === '(ii)' ? ' ⚠️ 8R38 draws the vertex over C and (D,E) as 40; it is 25 + 25 = 50.' : ''}`, right ? 'ok' : 'fail');
    }
    const verdicts = document.createElement('div');
    verdicts.className = 'ex-controls';
    [['yes', 'Yes'], ['prefix', 'No: not prefix-free'], ['full', 'No: the tree is not full']].forEach(([v, label]) => { const b = verdictButton(label, btn => answer(v, btn)); b.setAttribute('aria-pressed', 'false'); verdicts.append(b); });
    c.append(segOf(cands.map(cd => `Code ${cd.name}`), x => { k = x; show(); }, 'Code'));
    host.querySelector('[data-c]').after(verdicts);
    show();
  }

  /* 8R20–8R35 (Fin22B): complete the table so that it is a valid input and output of Huffman */
  function fin22Table(host) {
    const g = G['8R20'], A = g.letters;
    host.innerHTML = tvShell('Try it: complete the table (Fin22B)', 'Fill in the empty cells: the frequencies of b, d, e, f and code words for a, c, e. Then press Check: every condition is tested, and if all hold, Huffman runs on your frequencies.');
    const c = host.querySelector('[data-c]'), msg = host.querySelector('.ex-msg'), extra = host.querySelector('[data-extra]');
    const stage = TreeStage.create(host.querySelector('[data-stage]'));
    const cell = (kind, a) => {
      const given = kind === 'p' ? g.given.p[a] : g.given.code[a];
      if (given != null) return `<td class="tv-given">${kind === 'p' ? given / 100 : given}</td>`;
      return `<td><input class="tv-in" data-k="${kind}" data-a="${a}" inputmode="${kind === 'p' ? 'decimal' : 'numeric'}" size="5" aria-label="${kind === 'p' ? 'frequency' : 'code word'} of ${a}"></td>`;
    };
    extra.innerHTML = `<div class="tv-table-wrap"><table class="tv-codes tv-fill"><thead><tr><th scope="col">Letter</th>${A.map(a => `<th scope="col">${a}</th>`).join('')}</tr></thead>
      <tbody><tr><th scope="row">Frequency</th>${A.map(a => cell('p', a)).join('')}</tr><tr><th scope="row">code</th>${A.map(a => cell('code', a)).join('')}</tr></tbody></table></div><ul class="cond-list" data-conds></ul>`;
    const conds = extra.querySelector('[data-conds]');
    let stop = () => {};
    const read = () => {
      const p = {}, code = {};
      A.forEach(a => {
        const pi = extra.querySelector(`input[data-k="p"][data-a="${a}"]`), ci = extra.querySelector(`input[data-k="code"][data-a="${a}"]`);
        p[a] = pi ? (pi.value.trim() === '' ? NaN : Math.round(parseFloat(pi.value.replace(',', '.')) * 1000)) : g.given.p[a] * 10;
        code[a] = ci ? ci.value.trim() : g.given.code[a];
      });
      return { p, code };
    };
    function check() {
      stop();
      const { p, code } = read();
      const t = L.codeTree(code);
      const filled = A.every(a => Number.isFinite(p[a]) && p[a] > 0) && A.every(a => /^[01]+$/.test(code[a]));
      const rows = [[filled, 'Every cell holds a positive frequency (to 3 decimal places) and a code word of 0s and 1s.']];
      if (filled) {
        const sum = A.reduce((s, a) => s + p[a], 0);
        rows.push([sum === 1000, sum === 1000 ? 'The frequencies add up to 1.' : `The frequencies add up to 1: they add up to ${sum / 1000}.`]);
        const order = ['a', 'b', 'c', 'd', 'e'];
        const bad = order.findIndex((a, x) => x > 0 && p[order[x - 1]] < p[a]);
        rows.push([bad < 0, bad < 0 ? 'p(a) ≥ p(b) ≥ p(c) ≥ p(d) ≥ p(e).' : `p(a) ≥ p(b) ≥ p(c) ≥ p(d) ≥ p(e) fails: p(${order[bad - 1]}) = ${p[order[bad - 1]] / 1000} < p(${order[bad]}) = ${p[order[bad]] / 1000}.`]);
        rows.push([t.prefixFree, t.prefixFree ? 'The code is prefix-free.' : t.prefixPair ? `Not prefix-free: ${t.prefixPair[0]} = ${code[t.prefixPair[0]]} is a prefix of ${t.prefixPair[1]} = ${code[t.prefixPair[1]]}.` : 'Two letters share a code word.']);
        if (t.prefixFree) rows.push([t.full, t.full ? 'Its tree is full: every inner vertex has two children (8L31).' : `Its tree is not full: the vertex ${t.unary.join(', ')} has a single child (8L31).`]);
        const chars = A.map(a => ({ id: a, p: p[a] }));
        const script = rows.every(r => r[0]) ? L.huffmanCanProduce(chars, code) : null;
        rows.push([!!script, script ? 'Huffman\'s algorithm, on these frequencies, can build this tree (watch it).' : 'Huffman\'s algorithm, on these frequencies, cannot build this tree' + (rows.every(r => r[0]) ? ', whichever tie it breaks (its tree is drawn).' : ' (fix the conditions above first).')]);
        condRows(conds, rows);
        const nodes = Object.fromEntries(Object.entries(t.nodes).map(([id, n]) => [id, { left: n.left, right: n.right }]));
        const before = rows.slice(0, -1).every(r => r[0]);
        if (!script && !before) {
          stage.render(Algorithms.treeScene(nodes, [''], 'top', id => t.nodes[id].letter || '', { labels: true, states: Object.fromEntries(t.unary.map(u => [u, 'bad'])) }));
          say(msg, 'Not yet: see the conditions marked ✗. Your code\'s tree is drawn.', 'fail');
          return;
        }
        const run = L.huffmanRun(chars, script || undefined), lv = Math.max(...Object.values(run.depth));
        const at = kk => Object.fromEntries(Object.entries(run.nodes).filter(([id, n]) => n.leaf || +id.slice(1) <= kk).map(([id, n]) => [id, { left: n.leaf ? null : n.left, right: n.leaf ? null : n.right }]));
        const tx = id => (run.nodes[id].leaf ? `${id}:${run.nodes[id].p / 1000}` : String(run.nodes[id].p / 1000));
        const scenes = [Algorithms.treeScene(at(0), A, 'ground', tx, { levels: lv }), ...run.steps.map(s => Algorithms.treeScene(at(s.k), s.after, 'ground', tx, { levels: lv, states: { [s.id]: 'cur' } })),
          Algorithms.treeScene(at(run.steps.length), [run.root], 'top', tx, { levels: lv, labels: true })];
        stop = seq(scenes.map(sc => () => stage.render(sc)), 750);
        if (!script) {
          const diff = A.filter(a => run.codes[a].length !== code[a].length).map(a => `${a} gets ${run.codes[a].length} bits, not ${code[a].length}`);
          say(msg, `Not yet: the other conditions hold, but watch what Huffman builds from these frequencies: ${diff.length ? diff.join('; ') : `its code words are ${A.map(x => `${x} ${run.codes[x]}`).join(', ')}, and no 0/1 swap turns them into yours`}. Change the frequencies so that Huffman's merges give your tree.`, 'fail');
          return;
        }
        say(msg, `Valid: every condition holds, and Huffman builds your tree from your frequencies (the merges play above). The slide's answer (8R29) is one of many valid ones.`, 'ok');
        return;
      }
      condRows(conds, rows);
      stage.render({ nodes: [], edges: [], height: 40 }, 0);
      say(msg, 'Fill in every empty cell first: a frequency of at least 0.001, and a code word of 0s and 1s.', 'fail');
    }
    const fillAnswer = () => {
      extra.querySelectorAll('input').forEach(i => { i.value = i.dataset.k === 'p' ? String(g.answer.p[i.dataset.a] / 100) : g.answer.code[i.dataset.a]; pop(i); });
      say(msg, 'The slide\'s answer (8R29) is filled in. Press Check to verify it, as 8R30–8R35 do.');
    };
    c.append(makeBtn('Check', 'primary', check), makeBtn('Show the slide\'s answer', null, fillAnswer),
      makeBtn('Clear', null, () => { stop(); extra.querySelectorAll('input').forEach(i => { i.value = ''; }); conds.innerHTML = ''; stage.render({ nodes: [], edges: [], height: 40 }, 0); say(msg, 'Cleared.'); }));
    stage.render({ nodes: [], edges: [], height: 40 }, 0);
    say(msg, 'a appears the majority of the time; b starts with 1. Fill in the rest.');
  }

  /* 8L46 (and 8L38, 8R44): color edges with the blue and red rules */
  function blueRedPick(host) {
    const keys = ['8L46', '8L38', '8R44'];
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: apply the blue and red rules</p>
      <p class="ex-hint">Click a black edge, then color it. A color is right when some cut (blue) or cycle (red) justifies it, in any order (8L45). Stop at n − 1 blue edges.</p>
      <div class="ex-controls" data-c></div><div class="ex-controls" data-act></div><div class="ex-graph"></div><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), act = host.querySelector('[data-act]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let key = keys[0], g, w, ids, colors, sel, gv, timer;
    const nm = k => `(${w[k][0]},${w[k][1]})`;
    const paint = (over = {}) => {
      w.forEach((e, k) => gv.setEdgeState(`e${k}`, over[k] || (k === sel ? 'active' : colors[k] === 'blue' ? 'mst-blue' : colors[k] === 'red' ? 'mst-red' : '')));
    };
    const clearNodes = () => ids.forEach(v => gv.setNodeState(v, ''));
    function start() {
      clearTimeout(timer);
      g = G[key]; w = g.edges.map(([a, b], i) => [a, b, g.weights[i]]); ids = idsOf(g); colors = w.map(() => 'black'); sel = null;
      gv = gvWeighted(box, g);
      paint();
      say(msg, `${g.title}. Every edge is black. Click an edge.`);
    }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge');
      if (!eg) return;
      const k = +eg.dataset.id.slice(1);
      clearTimeout(timer); clearNodes();
      if (colors[k] !== 'black') { shake(eg); say(msg, `${nm(k)} is already ${colors[k]}. Pick a black edge.`, 'fail'); return; }
      sel = k; paint(); pop(eg);
      say(msg, `${nm(k)}, cost ${w[k][2]}: blue or red?`);
    });
    function color(rule, btn) {
      if (sel == null) { shake(btn); say(msg, 'Click a black edge first.', 'fail'); return; }
      if (colors.filter(x => x === 'blue').length === ids.length - 1) { say(msg, 'There are n − 1 blue edges already: the MST is complete.'); return; }
      const k = sel, r = (rule === 'blue' ? L.canColorBlue : L.canColorRed)(ids, w, colors, k);
      clearTimeout(timer); clearNodes();
      if (r.ok) {
        colors[k] = rule; sel = null;
        if (rule === 'blue') {
          r.U.forEach(v => gv.setNodeState(v, 'g1'));
          const cut = L.cutEdges(w, r.U).filter(x => colors[x] === 'black');
          paint(Object.fromEntries(cut.map(x => [x, 'mst-cut'])));
          say(msg, `Right: take the cut induced by U = {${r.U.join(',')}} (shaded). No blue edge crosses it, and ${nm(k)} (${w[k][2]}) is the cheapest black edge in it${cut.length ? `; the others cost ${cut.map(x => w[x][2]).join(', ')}` : ''}. ${nm(k)} is blue.`, 'ok');
        } else {
          paint(Object.fromEntries(r.edges.map(x => [x, 'mst-cyc'])));
          say(msg, `Right: the cycle ${[...r.cycle, r.cycle[0]].join('-')} has no red edge, and ${nm(k)} (${w[k][2]}) is its most expensive black edge. ${nm(k)} is red.`, 'ok');
        }
        pop(gv.edgeEl(`e${k}`));
        timer = setTimeout(() => { clearNodes(); paint(); }, reduced() ? 0 : 2200);
        const blue = colors.filter(x => x === 'blue').length;
        if (blue === ids.length - 1) {
          const cost = w.reduce((s, e, x) => s + (colors[x] === 'blue' ? e[2] : 0), 0), best = L.mstBrute(ids, w).cost;
          say(msg, `${msg.textContent} That makes n − 1 = ${blue} blue edges: they form a minimum spanning tree of cost ${cost} (the cheapest of all spanning trees costs ${best}).`, 'ok');
        }
        return;
      }
      shake(btn);
      paint(r.edges ? Object.fromEntries(r.edges.map(x => [x, 'mst-cyc'])) : {});
      if (rule === 'blue') say(msg, `Not blue: the path ${r.path.join('-')} joins ${w[k][0]} and ${w[k][1]} with blue edges and black edges cheaper than ${w[k][2]}. Every cut that separates ${w[k][0]} and ${w[k][1]} is crossed by one of them, so ${nm(k)} is never the cheapest black edge of a cut without blue edges.`, 'fail');
      else say(msg, `Not red: every cycle through ${nm(k)} has a red edge or a black edge dearer than ${w[k][2]}${r.anyPath ? '' : ` (${nm(k)} is on no cycle at all)`}, so ${nm(k)} is never the most expensive black edge of a cycle without red edges.`, 'fail');
      timer = setTimeout(() => paint(), reduced() ? 0 : 2200);
    }
    act.append(makeBtn('Color blue', 'mst-blue-btn', b => color('blue', b)), makeBtn('Color red', 'mst-red-btn', b => color('red', b)));
    c.append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Restart', null, start));
    start();
  }

  /* 8L73 / 8R44 / 8L38: be Kruskal, edge by edge */
  function kruskalPick(host, keys = ['8L46', '8R44', '8L38']) {
    host.innerHTML = `<div class="ex"><p class="ex-title">Try it: you are Kruskal</p>
      <p class="ex-hint">The edges in increasing order of cost; the next one is circled. Add it to T, or skip it because it closes a cycle.</p>
      <div class="ex-controls" data-c></div><div class="ex-controls" data-act></div><div class="kr-list" data-list></div><div class="ex-graph"></div><div class="ex-msg" aria-live="polite"></div></div>`;
    const c = host.querySelector('[data-c]'), act = host.querySelector('[data-act]'), list = host.querySelector('[data-list]'), box = host.querySelector('.ex-graph'), msg = host.querySelector('.ex-msg');
    let key = keys[0], g, w, ids, run, step, T, gv, timer;
    const nm = k => `{${w[k][0]},${w[k][1]}}`;
    const paint = (over = {}) => {
      const done = run.steps.slice(0, step);
      w.forEach((e, k) => {
        const s = done.find(x => x.k === k);
        gv.setEdgeState(`e${k}`, over[k] || (s ? (s.take ? 'mst-blue' : 'mst-red') : step < run.steps.length && run.steps[step].k === k ? 'active' : ''));
      });
      const comps = L.components(ids, T.map(x => [w[x][0], w[x][1]]), false).filter(cc => cc.length > 1);
      ids.forEach(v => gv.setNodeState(v, ''));
      comps.forEach((cc, i) => cc.forEach(v => gv.setNodeState(v, `g${(i % 4) + 1}`)));
      list.innerHTML = run.sorted.map((k, i) => `<span class="seq-chip${i === step ? ' first' : ''}" data-state="${i < step ? (run.steps[i].take ? 'take' : 'skip') : ''}">${nm(k)}<small>${w[k][2]}</small></span>`).join('');
    };
    function start() {
      clearTimeout(timer);
      g = G[key]; w = g.edges.map(([a, b], i) => [a, b, g.weights[i]]); ids = idsOf(g); run = L.kruskalRun(ids, w); step = 0; T = [];
      gv = gvWeighted(box, g);
      paint();
      say(msg, `${g.title}. Sorted by cost (equal costs in the slide's order). The first edge: ${nm(run.sorted[0])}.`);
    }
    function answer(take, btn) {
      if (step >= run.steps.length) { say(msg, 'Every edge has been considered. Press Restart to go again.'); return; }
      clearTimeout(timer);
      const s = run.steps[step], [u, v] = w[s.k];
      if (take !== s.take) {
        shake(btn);
        if (s.take) { paint(); gv.setNodeState(u, 'cur'); gv.setNodeState(v, 'target'); say(msg, `${nm(s.k)} closes no cycle: ${u} and ${v} are in different components of T (no path of T joins them). Add it.`, 'fail'); }
        else { paint(Object.fromEntries(s.cycleEdges.map(x => [x, 'mst-cyc']))); say(msg, `${nm(s.k)} closes a cycle: T already joins ${u} and ${v} by ${s.cyclePath.join('-')} (highlighted). Skip it.`, 'fail'); }
        timer = setTimeout(() => paint(), reduced() ? 0 : 2200);
        return;
      }
      step++;
      if (s.take) T.push(s.k);
      paint(s.take ? {} : Object.fromEntries(s.cycleEdges.map(x => [x, 'mst-cyc'])));
      pop(gv.edgeEl(`e${s.k}`));
      if (!s.take) timer = setTimeout(() => paint(), reduced() ? 0 : 1600);
      const end = step === run.steps.length;
      const best = end ? L.mstBrute(ids, w).cost : 0;
      say(msg, `${s.take ? `Right: ${u} and ${v} were in different components, so ${nm(s.k)} joins T (${T.length} edge${T.length > 1 ? 's' : ''}).` : `Right: ${nm(s.k)} would close the cycle ${[...s.cyclePath, s.cyclePath[0]].join('-')}; skip it.`} ${end ? `Done: T has ${T.length} = n − 1 edges and costs ${run.cost}, the cheapest of all spanning trees (${best}).` : `Next: ${nm(run.sorted[step])}.`}`, 'ok');
    }
    act.append(makeBtn('Add e to T', 'mst-blue-btn', b => answer(true, b)), makeBtn('Skip e: it closes a cycle', 'mst-red-btn', b => answer(false, b)));
    c.append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Restart', null, start));
    start();
  }
  const kruskalPickR = host => kruskalPick(host, ['8R44', '8L46', '8L38']);
  const huffmanBuildR = host => { huffmanBuild(host); const s = host.querySelector('select'); s.value = '8R5'; s.dispatchEvent(new Event('change')); };


  /* ------------------------------------------------------------------------
     Week 9: disjoint sets, mazes, Kruskal with Find, Prim, ties
     ------------------------------------------------------------------------ */
  const exBox = (host, title, hint, body) => {
    host.innerHTML = `<div class="ex"><p class="ex-title">${title}</p><p class="ex-hint">${hint}</p>${body}<div class="ex-msg" aria-live="polite"></div></div>`;
    const q = r => host.querySelector(`[data-${r}]`);
    return { q, msg: host.querySelector('.ex-msg') };
  };
  const setStr = m => `{${m.join(',')}}`;
  const idx9 = (w, [a, b]) => w.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));

  /* 9L11–9L13: Find and Union by hand */
  function dufByHand(host) {
    const { q, msg } = exBox(host, 'Try it: Find and Union', 'Choose an operation. Find: click an element, then click the answer (the name of its set). Union: click the names of two sets.',
      '<div class="ex-controls" data-c></div><div data-sets></div>');
    let sets, mode = 'find', first = null, tint;
    const p = SetsView.panel(q('sets'), { onPick: pick });
    const draw = (hl = {}, ms = 480) => { tint = L.dufTints(tint, sets); p.render(sets, Object.assign({ tint }, hl), ms); };
    const ofName = n => sets.find(s => s.name === n);
    function start() { sets = G['9L11'].sets.map(s => ({ name: s.name, members: s.members.slice() })); tint = null; first = null; draw({}, 0); say(msg, 'The sets of 9L11. The underlined member is the name of its set. Try Union(5,1), then Find(1) and Find(4), as on 9L12 and 9L13.'); }
    const seg = document.createElement('div');
    seg.className = 'seg small'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Operation');
    seg.innerHTML = '<button type="button" data-m="find" aria-pressed="true">Find(x)</button><button type="button" data-m="union" aria-pressed="false">Union(x,y)</button>';
    seg.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      mode = b.dataset.m; first = null; draw();
      seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      say(msg, mode === 'find' ? 'Find(x): click the element x.' : 'Union(x,y): click the name of the first set.');
    });
    function pick(x, e) {
      const name = L.dufFind(sets, x);
      if (mode === 'find') {
        if (first == null) { first = x; draw({ find: [x] }); pop(e); say(msg, `Find(${x}) = ? Click the element it returns.`); return; }
        const right = L.dufFind(sets, first), asked = first;
        if (x === right) { first = null; draw({ find: [asked], names: [right] }); pop(e); say(msg, `Right: Find(${asked}) = ${right}, the name of the set ${setStr(ofName(right).members)} that contains ${asked}.`, 'ok'); } else {
          shake(e);
          say(msg, name === right ? `${x} is in the same set as ${asked}, but it is not the set's name. The name is the underlined member.` : `${x} is not even in the set of ${asked}. Find(${asked}) returns the name of the set containing ${asked}.`, 'fail');
        }
        return;
      }
      if (x !== name) { shake(e); say(msg, `${x} is not a name: its set ${setStr(ofName(name).members)} is named ${name}. Union takes the names of two sets, so to unite the set of ${x} call Union(Find(${x}), …), that is, use ${name}.`, 'fail'); return; }
      if (first == null) { first = x; draw({ names: [x] }); pop(e); say(msg, `Union(${x}, ?): click the name of the second set.`); return; }
      if (x === first) { shake(e); say(msg, `Union(${x},${x}): both names are the same set. Union takes two different, disjoint sets.`, 'fail'); return; }
      const r = L.dufUnion(sets, first, x), a = first; first = null; sets = r.sets;
      draw({ names: [r.keep] }, 700);
      say(msg, `Union(${a},${x}): the members of ${r.gone} moved, and the united set ${setStr(ofName(r.keep).members)} is named ${r.keep}${r.tie ? ' (the sets were equally large, so either name would do)' : ' (this site keeps the name of the larger set, as happens in the slides\' examples; the slides state no rule)'}. ${sets.length === 1 ? 'One set is left; press Restart to go again.' : `${sets.length} sets are left.`}`, 'ok');
    }
    q('c').append(seg, makeBtn('Restart', null, start));
    start();
  }

  /* 9L22: knock the next wall down, or keep it */
  function mazeByHand(host) {
    const { q, msg } = exBox(host, 'Try it: build a maze', "The next wall of E' is highlighted. Knock it down, or keep it because there is already a path between its two cells. Cells of one set share a color.",
      '<div class="ex-controls" data-c></div><div class="ex-controls" data-act></div><div data-maze></div><p class="strip-name">S: the sets of connected cells</p><div data-sets></div>');
    let g, sets, tint, removed, order, at, mz, timer, key = '9L23';
    const p = SetsView.panel(q('sets'));
    const next = () => (sets.length > 1 ? order[at] : null);
    const draw = (hl = {}, ms = 420) => {
      tint = L.dufTints(tint, sets);
      p.render(sets, Object.assign({ tint }, hl), ms);
      mz.setOpen(removed);
      if (next()) mz.setWall(next(), 'cur'); else L.mazeWalls(6, 6).filter(x => !removed.includes(x)).forEach(x => mz.setWall(x, 'left'));
      mz.setCells(SetsView.colorOf(sets, tint), next() ? next().split(',') : []);
    };
    const ask = () => `Next: (${next()}). Knock it down or keep it?`;
    function start() {
      clearTimeout(timer);
      if (key === 'random') {
        const all = L.mazeWalls(6, 6);
        for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
        g = { open: [], order: all, names: [] };
      } else g = G[key];
      const r = L.mazeRun(6, 6, [], g.open, g.names);
      sets = r.sets; removed = g.open.slice(); order = g.order; at = 0; tint = null;
      mz = SetsView.maze(q('maze'), { rows: 6, cols: 6, title: 'The maze being built' });
      draw({}, 0);
      say(msg, `${key === 'random' ? 'A new random shuffle of all 60 walls.' : 'The maze of 9L23; the first two walls are the slides\' picks.'} ${ask()}`);
    }
    const status = () => { const [x, y] = next().split(','); return { x, y, u: L.dufFind(sets, x), v: L.dufFind(sets, y) }; };
    function apply() {
      const { u, v } = status(), w = next(), take = u !== v;
      let keep = null;
      if (take) { const r = L.dufUnion(sets, u, v, g.names); sets = r.sets; keep = r.keep; removed = [...removed, w]; }
      at++;
      return { w, take, keep };
    }
    const done = () => `One set is left: the maze is done, with ${60 - removed.length} walls (green). ${removed.length} = 36 − 1 walls came down, so the cells form a tree.`;
    function answer(knock, btn) {
      clearTimeout(timer);
      if (!next()) { say(msg, done()); return; }
      const { x, y, u, v } = status(), right = u !== v;
      if (knock !== right) {
        shake(btn); draw({ find: [x, y], names: [u, v] });
        say(msg, right ? `Find(${x}) = ${u} and Find(${y}) = ${v} differ: there is no path between ${x} and ${y} yet, so the wall comes down. Otherwise some cells could stay unreachable.`
          : `Find(${x}) = Find(${y}) = ${u}: ${x} and ${y} are already connected. Removing the wall would make a cycle. Keep it.`, 'fail');
        return;
      }
      const r = apply();
      draw({ names: r.keep ? [r.keep] : [u] }, 700);
      if (!r.take) { mz.setWall(r.w, 'keep'); timer = setTimeout(() => draw(), reduced() ? 0 : 1300); }
      say(msg, `${r.take ? `Right: ${u} ≠ ${v}, so (${r.w}) comes down and Union(${u},${v}) gives one set named ${r.keep}.` : `Right: both cells are in the set ${u}, so (${r.w}) stays.`} ${next() ? ask() : done()}`, 'ok');
    }
    function skip() {
      clearTimeout(timer);
      if (!next()) { say(msg, done()); return; }
      let n = 0;
      while (next()) { const s = status(); if (s.u === s.v && n) break; apply(); n++; }
      draw({}, 700);
      say(msg, next() ? `The algorithm went through ${n} wall${n > 1 ? 's' : ''}. ${ask()}` : done(), next() ? '' : 'ok');
    }
    const sel = document.createElement('label');
    sel.className = 'algo-field';
    sel.innerHTML = 'Maze <select><option value="9L23">From slide 23</option><option value="random">A new random maze</option></select>';
    sel.querySelector('select').addEventListener('change', e => { key = e.target.value; start(); });
    q('act').append(makeBtn('Knock it down', 'mst-blue-btn', b => answer(true, b)), makeBtn('Keep it', 'mst-red-btn', b => answer(false, b)), makeBtn('Do the easy ones for me', null, skip));
    q('c').append(sel, makeBtn('Restart', null, start));
    start();
  }

  /* 9L31: answer both Finds, then add or skip the edge */
  function kruskalFind(host, keys) {
    const { q, msg } = exBox(host, 'Try it: Kruskal with Find and Union', 'For the next edge {i,j}, choose what Find(i) and Find(j) return. Then add the edge (and unite the sets), or skip it.',
      '<div class="ex-controls" data-c></div><div class="kr-list" data-list></div><div class="ex-controls" data-act></div><div class="ex-graph"></div><p class="strip-name">The disjoint sets (names underlined)</p><div data-sets></div>');
    const box = host.querySelector('.ex-graph'), p = SetsView.panel(q('sets'));
    let key = keys[0], g, w, ids, run, step, gv, tint, timer, selI, selJ;
    const nm = k => `{${w[k][0]},${w[k][1]}}`, now = () => run.steps[step], setsNow = () => (step ? run.steps[step - 1].sets : L.dufMake(ids));
    const draw = (hl = {}, over = {}, ms = 420) => {
      const sets = setsNow(); tint = L.dufTints(tint, sets);
      p.render(sets, Object.assign({ tint }, hl), ms);
      const st = Object.fromEntries(sets.flatMap(s => (tint[s.name] == null ? [] : s.members.map(x => [x, `g${(tint[s.name] % 4) + 1}`]))));
      ids.forEach(v => gv.setNodeState(v, st[v] || ''));
      w.forEach((e, k) => { const i = run.steps.findIndex(s => s.k === k); gv.setEdgeState(`e${k}`, over[k] || (i < step ? (run.steps[i].take ? 'mst-blue' : 'mst-red') : i === step ? 'active' : '')); });
      q('list').innerHTML = run.sorted.map((k, i) => `<span class="seq-chip${i === step ? ' first' : ''}" data-state="${i < step ? (run.steps[i].take ? 'take' : 'skip') : ''}">${nm(k)}<small>${w[k][2]}</small></span>`).join('');
    };
    const fresh = () => {
      const s = now();
      q('act').innerHTML = '';
      if (!s) return;
      const field = x => { const l = document.createElement('label'); l.className = 'algo-field'; l.innerHTML = `Find(${x}) = <select><option value="">?</option>${ids.slice().sort().map(v => `<option>${v}</option>`).join('')}</select>`; q('act').append(l); return l.querySelector('select'); };
      selI = field(s.i); selJ = field(s.j);
      q('act').append(makeBtn('Add the edge, Union', 'mst-blue-btn', b => answer(true, b)), makeBtn('Skip the edge', 'mst-red-btn', b => answer(false, b)));
    };
    function start() {
      clearTimeout(timer);
      g = G[key]; w = wedgesOf(g); ids = idsOf(g); run = L.kruskalDuf(ids, w, null, g.prefer); step = 0; tint = null;
      gv = gvWeighted(box, g); draw({}, {}, 0); fresh();
      say(msg, `${g.title}. Every vertex is its own set. The first edge: ${nm(run.sorted[0])}.`);
    }
    function answer(take, btn) {
      clearTimeout(timer);
      const s = now();
      for (const [sel, x, right] of [[selI, s.i, s.u], [selJ, s.j, s.v]]) {
        if (!sel.value) { shake(sel); say(msg, `First choose what Find(${x}) returns.`, 'fail'); return; }
        if (sel.value !== right) { shake(sel); draw({ find: [x] }); say(msg, `Find(${x}) is not ${sel.value}. Look for ${x} in the sets: its set is ${setStr(setsNow().find(t => t.name === right).members)}, and the name is the underlined member.`, 'fail'); return; }
      }
      const cyc = s.take ? null : L.pathOver(ids, w, run.steps[step].T, s.i, s.j), hot = cyc ? Object.fromEntries(cyc.edges.map(x => [x, 'mst-cyc'])) : {};
      if (take !== s.take) {
        shake(btn); draw({ find: [s.i, s.j], names: [s.u, s.v] }, hot);
        say(msg, s.take ? `${s.u} ≠ ${s.v}: different sets, so ${nm(s.k)} closes no cycle. Add it and unite the sets.` : `${s.u} = ${s.v}: the same set. T already joins ${s.i} and ${s.j} by ${cyc.path.join('-')}, so ${nm(s.k)} would close a cycle. Skip it.`, 'fail');
        return;
      }
      step++;
      draw({ names: s.union ? [s.union.keep] : [s.u] }, hot, 700); fresh(); pop(gv.edgeEl(`e${s.k}`));
      if (!s.take) timer = setTimeout(() => draw(), reduced() ? 0 : 1600);
      const end = step === run.steps.length;
      say(msg, `${s.take ? `Right: ${s.u} ≠ ${s.v}. ${nm(s.k)} joins T, and Union(${s.u},${s.v}) gives ${setStr(s.sets.find(t => t.name === s.union.keep).members)}, named ${s.union.keep}.` : `Right: both are in the set ${s.u}, so ${nm(s.k)} would close a cycle. Skipped.`} ${end ? `Done: T costs ${run.cost}, the cheapest of all spanning trees (${L.mstBrute(ids, w).cost}).` : `Next: ${nm(run.sorted[step])}.`}`, 'ok');
    }
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Restart', null, start));
    start();
  }

  /* 9L36: be Prim. Click the start vertex, then the cheapest edge of the cut, n − 1 times */
  function primPick(host, keys) {
    const { q, msg } = exBox(host, 'Try it: you are Prim', 'Click a vertex to start from. Then, again and again, click the next edge that Prim adds. When two edges tie, either is right.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, w, ids, U, T, gv, timer;
    const nm = k => `(${w[k][0]},${w[k][1]})`;
    const paint = (over = {}) => { w.forEach((e, k) => gv.setEdgeState(`e${k}`, over[k] || (T.includes(k) ? 'mst-blue' : ''))); ids.forEach(v => gv.setNodeState(v, U.includes(v) ? 'g2' : '')); };
    function start() { clearTimeout(timer); g = G[key]; w = wedgesOf(g); ids = idsOf(g); U = []; T = []; gv = gvWeighted(box, g); paint(); say(msg, `${g.title}. Click the vertex to start from.`); }
    box.addEventListener('click', e => {
      const nd = e.target.closest('.node'), eg = e.target.closest('.edge');
      clearTimeout(timer);
      if (nd) {
        if (U.length) { shake(nd); say(msg, 'The run has started: click an edge. (Restart to choose another first vertex.)', 'fail'); return; }
        U = [nd.dataset.id]; paint(); pop(nd);
        say(msg, `The blue tree is {${U[0]}}, with no edges. Which edge does Prim add first?`, 'ok');
        return;
      }
      if (!eg) return;
      if (!U.length) { shake(eg); say(msg, 'First click the vertex to start from.', 'fail'); return; }
      const k = +eg.dataset.id.slice(1);
      if (U.length === ids.length) { say(msg, 'The tree already spans the graph. Press Restart to go again.'); return; }
      if (T.includes(k)) { shake(eg); say(msg, `${nm(k)} is already in T.`, 'fail'); return; }
      const cut = L.cutEdges(w, U), min = Math.min(...cut.map(x => w[x][2])), show = Object.fromEntries(cut.map(x => [x, 'mst-cut'])), [a, b, c] = w[k];
      const bad = text => { shake(eg); paint(show); timer = setTimeout(() => paint(), reduced() ? 0 : 2600); say(msg, text, 'fail'); };
      if (!cut.includes(k)) { bad(U.includes(a) ? `${a} and ${b} are both in the tree already, so ${nm(k)} would close a cycle. It does not cross the cut.` : `Neither ${a} nor ${b} is in the tree. Prim grows one tree, so the next edge must have exactly one endpoint in {${U.join(',')}} (dotted).`); return; }
      if (c !== min) { bad(`${nm(k)} crosses the cut, but it costs ${c}. The cheapest edge of the cut costs ${min}. The edges of the cut are dotted.`); return; }
      const v = U.includes(a) ? b : a, tied = cut.filter(x => x !== k && w[x][2] === min);
      T.push(k); U.push(v); paint(); pop(eg); pop(gv.nodeEl(v));
      const end = U.length === ids.length, cost = T.reduce((s, x) => s + w[x][2], 0);
      say(msg, `Right: ${nm(k)}, cost ${c}, is the cheapest edge of the cut${tied.length ? ` (tied with ${tied.map(nm).join(', ')}; either choice is right)` : ''}. ${v} joins the tree. ${end ? `Done: n − 1 = ${T.length} edges, cost ${cost}, the cheapest of all spanning trees (${L.mstBrute(ids, w).cost}).` : `The cut is now induced by {${U.join(',')}}.`}`, 'ok');
    });
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Restart', null, start));
    start();
  }

  /* 9L43, 9L44: keep the best-edge array up to date when a vertex joins T */
  function bestEdgeArray(host, keys) {
    const { q, msg } = exBox(host, 'Try it: keep the best-edge array up to date', 'A vertex just joined T (orange). Go over its edges, one by one, and say what happens to the array.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div><div data-tab></div><div class="ex-controls" data-act></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, w, ids, run, round, at, best, gv;
    const order = () => ids.slice().sort(), nm = k => `(${w[k][0]},${w[k][1]})`;
    const inT = () => run.steps.slice(0, round + 1).map(s => s.u), cur = () => run.steps[round], scan = () => cur().scans[at];
    const table = changed => {
      const T = inT(), c = scan();
      const cell = (v, f) => `<td class="${T.includes(v) ? 'in' : ''}${c && c.v === v ? ' now' : ''}${changed === v ? ' new' : ''}">${T.includes(v) ? '' : f(v)}</td>`;
      q('tab').innerHTML = `<div class="tv-table-wrap"><table class="tv-codes be-table"><thead><tr><th scope="col"></th>${order().map(v => `<th scope="col">${v}</th>`).join('')}</tr></thead><tbody>
        <tr><th scope="row">to</th>${order().map(v => cell(v, x => best[x].to || '-')).join('')}</tr><tr><th scope="row">cost</th>${order().map(v => cell(v, x => (best[x].cost === Infinity ? '∞' : best[x].cost))).join('')}</tr></tbody></table></div>`;
      const n = changed && q('tab').querySelectorAll('td.new'); if (n) n.forEach(pop);
    };
    const paint = () => {
      const T = inT(), c = scan();
      w.forEach((e, k) => gv.setEdgeState(`e${k}`, ''));
      ids.forEach(v => { gv.setNodeState(v, v === cur().u && c ? 'cur' : T.includes(v) ? 'g2' : ''); if (best[v].to) gv.setEdgeState(`e${best[v].k}`, T.includes(v) ? 'mst-blue' : 'mst-cyc'); });
      if (c) { gv.setEdgeState(`e${c.k}`, 'active'); gv.setNodeState(c.v, 'target'); }
    };
    const ask = () => { const c = scan(), u = cur().u; return `${u} looks at ${c.v}: c(${u},${c.v}) = ${c.w}. What happens?`; };
    function start() {
      g = G[key]; w = wedgesOf(g); ids = idsOf(g); run = L.primPQ(ids, w, g.start, g.primEdge ? [g.primEdge[1]] : []); round = 0; at = 0;
      best = Object.fromEntries(ids.map(v => [v, { to: null, cost: Infinity }])); best[g.start].cost = 0;
      gv = gvWeighted(box, g); paint(); table();
      say(msg, `${g.title}. ${g.start} is the first vertex of T. ${ask()}`);
    }
    function answer(what, btn) {
      const c = scan();
      if (!c) { say(msg, 'Every vertex is in T. Press Restart to go again.'); return; }
      const u = cur().u, right = !c.inQ ? 'in' : c.update ? 'up' : 'no', old = c.old === Infinity ? '∞' : c.old;
      const why = right === 'in' ? `${c.v} is already in T, so it has no entry to update` : right === 'up' ? `c(${u},${c.v}) = ${c.w} < ${old}, so (${u},${c.v}) is now the cheapest edge from ${c.v} to T` : `c(${u},${c.v}) = ${c.w} is not less than ${old}, so the entry of ${c.v} stays`;
      if (what !== right) { shake(btn); say(msg, `Not so: ${why}.`, 'fail'); return; }
      if (right === 'up') best[c.v] = { to: u, cost: c.w, k: c.k };
      at++;
      let text = `Right: ${why}.${right === 'up' ? ` to = ${u}, cost = ${c.w}. In the priority queue this is a decrease-key.` : ''}`;
      if (!scan()) {
        if (round + 1 < run.steps.length) { round++; at = 0; const n = cur().u; text += ` All edges of ${u} were checked. Now extract-min: ${n}, with cost ${best[n].cost}, joins T by the edge (${best[n].to},${n}). ${ask()}`; } else { const sum = ids.reduce((s, v) => s + best[v].cost, 0); text += ` All vertices are in T. The tree costs ${sum}, the cheapest of all spanning trees (${L.mstBrute(ids, w).cost}).`; }
      } else text += ` ${ask()}`;
      paint(); table(right === 'up' ? c.v : null);
      say(msg, text, 'ok');
    }
    q('act').append(makeBtn('Update its entry', 'mst-blue-btn', b => answer('up', b)), makeBtn('Leave it: not cheaper', null, b => answer('no', b)), makeBtn('Leave it: already in T', null, b => answer('in', b)));
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Restart', null, start));
    start();
  }

  /* 9L50: a cheap a–b path in G ⇒ the a–b path of every MST is cheap */
  function cheapPath(host, keys) {
    const { q, msg } = exBox(host, 'Try it: is the path in every MST cheap?', 'Click two vertices a and b. Then say whether the a–b path must consist of cheap edges in every MST.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-controls" data-act></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, w, ids, gv, pick = [], limit, sel;
    const limits = { '9R7': [10, 6, 4], '9L8': [3, 2] };
    const cheap = k => w[k][2] < limit;
    const paint = (over = {}) => { w.forEach((e, k) => gv.setEdgeState(`e${k}`, over[k] || (cheap(k) ? '' : 'gone'))); ids.forEach(v => gv.setNodeState(v, pick.includes(v) ? 'cur' : '')); };
    function start() {
      g = G[key]; w = wedgesOf(g); ids = idsOf(g); pick = []; gv = gvWeighted(box, g);
      sel.innerHTML = limits[key].map(x => `<option>${x}</option>`).join(''); limit = limits[key][0]; paint();
      say(msg, `${g.title}. An edge is cheap if its weight is less than ${limit}; the other edges are dashed. Click a and b.`);
    }
    box.addEventListener('click', e => {
      const nd = e.target.closest('.node'); if (!nd) return;
      const v = nd.dataset.id;
      if (pick.length === 2) pick = [];
      if (pick.includes(v)) { shake(nd); say(msg, 'b must be a different vertex.', 'fail'); return; }
      pick.push(v); paint(); pop(nd);
      say(msg, pick.length === 1 ? `a = ${v}. Now click b.` : `a = ${pick[0]}, b = ${v}. Is the a–b path cheap in every MST?`);
    });
    function answer(yes, btn) {
      if (pick.length < 2) { shake(btn); say(msg, 'First click two vertices.', 'fail'); return; }
      const [a, b] = pick, light = w.map((e, k) => k).filter(cheap), p = L.pathOver(ids, w, light, a, b), trees = L.mstBrute(ids, w).trees;
      const inTree = trees.map(t => L.pathOver(ids, w, t, a, b)), allCheap = inTree.every(x => x.edges.every(cheap)), ok = yes === allCheap;
      if (!ok) shake(btn);
      paint(Object.fromEntries([...trees[0].map(k => [k, 'mst-blue']), ...inTree[0].edges.map(k => [k, 'mst-cyc'])]));
      inTree[0].edges.forEach(k => pop(gv.edgeEl(`e${k}`)));
      const paths = [...new Set(inTree.map(x => x.path.join('-')))].join(' or ');
      say(msg, `${ok ? 'Right' : 'Not so'}: ${p.path ? `${p.path.join('-')} is a path of cheap edges in G, so after Kruskal considers all cheap edges, ${a} and ${b} are already connected` : `no path of cheap edges joins ${a} and ${b} in G, so every ${a}–${b} path, also in a tree, has an edge of weight at least ${limit}`}. The path in ${trees.length > 1 ? 'the MSTs' : 'the MST'}: ${paths} (highlighted${trees.length > 1 ? ' in one MST' : ''}), with weight${inTree[0].edges.length > 1 ? 's' : ''} ${inTree[0].edges.map(k => w[k][2]).join(', ')}.`, ok ? 'ok' : 'fail');
    }
    const lab = document.createElement('label');
    lab.className = 'algo-field'; lab.innerHTML = 'Cheap means less than <select></select>';
    sel = lab.querySelector('select');
    sel.addEventListener('change', () => { limit = +sel.value; pick = []; paint(); say(msg, `An edge is now cheap if its weight is less than ${limit}. Click a and b.`); });
    q('act').append(makeBtn('Yes, in every MST', null, b => answer(true, b)), makeBtn('No', null, b => answer(false, b)));
    q('c').append(presetSelect(keys, k => { key = k; start(); }), lab, makeBtn('Restart', null, start));
    start();
  }

  /* 9L54: predict how many edges of maximal weight every MST has */
  function maxEdgeCount(host, keys) {
    const { q, msg } = exBox(host, 'Try it: how many edges of weight α?', 'α is the maximal weight; its edges are dotted. How many edges of weight α does every MST have? Remove them in your head and count the components.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-controls" data-act></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, w, ids, gv, r;
    function start() {
      g = G[key]; w = wedgesOf(g); ids = idsOf(g); r = L.maxWeightCount(ids, w); gv = gvWeighted(box, g);
      w.forEach((e, k) => gv.setEdgeState(`e${k}`, e[2] === r.alpha ? 'mst-cut' : ''));
      q('act').innerHTML = '<span class="ex-q">Every MST has</span>';
      for (let i = 0; i <= 3; i++) q('act').append(makeBtn(String(i), null, b => answer(i, b)));
      say(msg, `${g.title}. α = ${r.alpha}.`);
    }
    function answer(n, btn) {
      const ok = n === r.answer;
      if (!ok) shake(btn);
      w.forEach((e, k) => gv.setEdgeState(`e${k}`, e[2] === r.alpha ? 'gone' : ''));
      r.comps.forEach((c, i) => c.forEach(v => { gv.setNodeState(v, `g${(i % 4) + 1}`); pop(gv.nodeEl(v)); }));
      const trees = L.mstBrute(ids, w).trees.length;
      say(msg, `${ok ? 'Right' : 'Not so'}: without the edges of weight ${r.alpha} there ${r.x === 1 ? 'is 1 component' : `are x = ${r.x} components`} (colored): ${r.comps.map(setStr).join(', ')}. Joining them takes x − 1 = ${r.answer} edge${r.answer === 1 ? '' : 's'} of weight ${r.alpha}. ${trees === 1 ? 'The only MST has' : `All ${trees} MSTs have`} exactly that many.`, ok ? 'ok' : 'fail');
    }
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Restart', null, start));
    start();
  }

  /* Kruskal in your own order: click the edges one by one. goal 'yellow' (9R21: ties go to yellow
     edges), 'tree' (9R34: steer the ties so that Kruskal finds the chosen MST), 'max' (9R55: the
     order of w′ = C − w, so the heaviest edge first; the end shows E′ of 9R58). */
  function orderRun(host, o) {
    const { q, msg } = exBox(host, o.title, o.hint, '<div class="ex-controls" data-c></div><div class="ex-graph"></div><p class="strip-name">The order so far</p><div class="kr-list" data-list></div>');
    const box = host.querySelector('.ex-graph');
    let key = o.keys[0], target = 0, g, w, ids, gv, seen, T, yellow, all, timer, C, pickTree;
    const nm = k => `(${w[k][0]},${w[k][1]})`, isY = k => yellow.includes(k), cost = t => t.reduce((s, k) => s + w[k][2], 0);
    const base = k => { const x = seen.find(s => s.k === k); return x ? (x.take ? (isY(k) ? 'yel-in' : 'mst-blue') : isY(k) ? 'yel-out' : 'mst-red') : isY(k) ? 'yel' : ''; };
    const paint = (over = {}) => { w.forEach((e, k) => gv.setEdgeState(`e${k}`, over[k] || base(k))); q('list').innerHTML = seen.map(s => `<span class="seq-chip${isY(s.k) ? ' yel' : ''}" data-state="${s.take ? 'take' : 'skip'}">${nm(s.k)}<small>${w[s.k][2]}${o.goal === 'max' ? ` · w′ ${C - w[s.k][2]}` : ''}</small></span>`).join('') || '<span class="tv-none">nothing yet</span>'; };
    function start() {
      clearTimeout(timer);
      g = G[key]; w = wedgesOf(g); ids = idsOf(g); seen = []; T = []; all = L.mstBrute(ids, w); C = Math.max(...g.weights) + 1;
      if (o.goal === 'tree') {
        pickTree.innerHTML = all.trees.map((t, i) => `<option value="${i}">MST ${i + 1} of ${all.trees.length}</option>`).join('');
        if (target >= all.trees.length) target = 0;
        pickTree.value = target; yellow = all.trees[target];
      } else yellow = o.goal === 'yellow' ? g.yellow.map(e => idx9(w, e)) : [];
      gv = gvWeighted(box, g); paint();
      say(msg, `${g.title}. ${o.goal === 'tree' ? `The yellow edges are the MST T = {${yellow.map(nm).join(', ')}}. Make Kruskal find it: click the edges in an order Kruskal may use.` : o.goal === 'max' ? `C = ${C}, w′(e) = ${C} − w(e). Click the edge Kruskal considers first on w′.` : 'Click the edge Kruskal considers first.'}`);
    }
    const finish = () => {
      if (o.goal === 'yellow') { const n = t => t.filter(isY).length; return `Done: an MST of weight ${cost(T)} with ${n(T)} yellow edges, the most any MST of this graph has (${Math.max(...all.trees.map(n))}).`; }
      if (o.goal === 'tree') return `Done: this run of Kruskal found exactly T, weight ${cost(T)}.`;
      const rest = w.map((e, k) => k).filter(k => !T.includes(k)), total = g.weights.reduce((s, x) => s + x, 0);
      return `Done: a maximum spanning tree, w(T) = ${cost(T)} (the heaviest of all spanning trees weighs ${L.maxSpanningBrute(ids, w).cost}). The edges left out are E′ = {${rest.map(nm).join(', ')}}, the lightest possible: w(E′) = ${total} − ${cost(T)} = ${total - cost(T)}.`;
    };
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge'); if (!eg) return;
      clearTimeout(timer);
      const k = +eg.dataset.id.slice(1), left = w.map((x, i) => i).filter(i => !seen.some(s => s.k === i));
      if (!left.length) { say(msg, `${finish()} Press Restart to go again.`); return; }
      if (!left.includes(k)) { shake(eg); say(msg, `${nm(k)} was already considered.`, 'fail'); return; }
      const key9 = i => (o.goal === 'max' ? C - w[i][2] : w[i][2]), min = Math.min(...left.map(key9)), tied = left.filter(i => key9(i) === min);
      const bad = (text, hot = []) => { shake(eg); paint(Object.fromEntries(hot.map(x => [x, 'active']))); timer = setTimeout(() => paint(), reduced() ? 0 : 2400); say(msg, text, 'fail'); };
      if (!tied.includes(k)) { bad(o.goal === 'max' ? `w′${nm(k)} = ${C - w[k][2]}, but an edge with w′ = ${min} (w = ${C - min}) is still waiting. Kruskal goes by increasing w′, so by decreasing w.` : `${nm(k)} weighs ${w[k][2]}, but an edge of weight ${min} is still waiting. Kruskal goes by increasing weight.`, tied); return; }
      const cyc = L.pathOver(ids, w, T, w[k][0], w[k][1]), take = !cyc.path, ty = tied.filter(isY);
      if (o.goal === 'yellow' && !isY(k) && ty.length) { bad(`A tie: ${ty.map(nm).join(', ')} also weigh${ty.length === 1 ? 's' : ''} ${min} and ${ty.length === 1 ? 'is' : 'are'} yellow. Ties are broken in favor of yellow edges.`, ty); return; }
      if (o.goal === 'tree' && !isY(k) && take) { bad(`${nm(k)} is not in T, and it closes no cycle yet, so Kruskal would add it and miss T. First take the edge${ty.length > 1 ? 's' : ''} of T with the same weight: ${ty.map(nm).join(', ')}.`, ty); return; }
      seen.push({ k, take }); if (take) T.push(k);
      paint(take ? {} : Object.fromEntries(cyc.edges.map(x => [x, 'mst-cyc']))); pop(eg);
      if (!take) timer = setTimeout(() => paint(), reduced() ? 0 : 1600);
      const end = seen.length === w.length;
      if (end && o.goal === 'max') timer = setTimeout(() => paint(Object.fromEntries(w.map((x, i) => i).filter(i => !T.includes(i)).map(i => [i, 'mst-cyc']))), reduced() ? 0 : 1600);
      say(msg, `Right: ${nm(k)}, weight ${w[k][2]}${o.goal === 'max' ? `, w′ = ${C - w[k][2]}` : ''}. ${take ? 'It closes no cycle and joins T.' : `It closes the cycle ${[...cyc.path, cyc.path[0]].join('-')}, so Kruskal skips it.`} ${end ? finish() : ''}`.trim(), 'ok');
    });
    q('c').append(presetSelect(o.keys, k => { key = k; target = 0; start(); }));
    if (o.goal === 'tree') {
      const l = document.createElement('label'); l.className = 'algo-field'; l.innerHTML = 'T = <select></select>'; pickTree = l.querySelector('select');
      pickTree.addEventListener('change', () => { target = +pickTree.value; start(); }); q('c').append(l);
    }
    q('c').append(makeBtn('Restart', null, start));
    start();
  }
  const yellowPick = host => orderRun(host, { goal: 'yellow', keys: ['9R20', '9L8y'], title: 'Try it: the most yellow MST', hint: 'Click the edges in the order the algorithm considers them. Each one joins T unless it closes a cycle.' });
  const orderForTree = host => orderRun(host, { goal: 'tree', keys: ['9L8', '9R20'], title: 'Try it: make Kruskal find this MST', hint: 'Edges of equal weight may come in any order. Choose the order so that Kruskal ends with the yellow tree.' });
  const maxTree = host => orderRun(host, { goal: 'max', keys: ['9R7', '9L8'], title: 'Try it: build a maximum spanning tree', hint: 'Run Kruskal on w′ = C − w: click the edges by increasing w′. The edges show the original weights w.' });

  /* 9R36: change w′ and see whether it still orders the edges as w does */
  function weightOrder(host) {
    const { q, msg } = exBox(host, 'Try it: does w′ keep the order of w?', 'Change the weights w′, then say whether the condition w(e₁) ≤ w(e₂) ⇔ w′(e₁) ≤ w′(e₂) holds for every two edges.',
      '<div class="ex-controls" data-c></div><div class="mz-figs"><figure><div class="ex-graph" data-g1></div><figcaption>w</figcaption></figure><figure><div class="ex-graph" data-g2></div><figcaption>w′</figcaption></figure></div><div class="ex-controls" data-act></div>');
    const g = G['9R36'], ids = idsOf(g), names = g.edges.map(e => e.join('')), w = wedgesOf(g);
    const g1 = gvWeighted(q('g1'), g), g2 = gvWeighted(q('g2'), Object.assign({}, g, { weights: g.weights2 }));
    const inputs = names.map((n, i) => {
      const l = document.createElement('label'); l.className = 'algo-field';
      l.innerHTML = `w′(${n}) <select>${Array.from({ length: 10 }, (_, k) => `<option>${k + 1}</option>`).join('')}</select>`;
      const s = l.querySelector('select'); q('c').append(l);
      s.addEventListener('change', () => { plain(); pop(g2.edgeEl(`e${i}`)); say(msg, `w′(${n}) = ${s.value}. Does the condition still hold?`); });
      return s;
    });
    const cur = () => inputs.map(s => +s.value);
    const plain = () => { cur().forEach((x, i) => { g2.setEdgeLabel(`e${i}`, x); g1.setEdgeState(`e${i}`, ''); g2.setEdgeState(`e${i}`, ''); }); };
    function start() { inputs.forEach((s, i) => { s.value = g.weights2[i]; }); plain(); say(msg, 'The weights of 9R36: w(ab) ≤ w(ac) ≤ w(bc) and w′(ab) ≤ w′(ac) ≤ w′(bc). Does the condition hold?'); }
    function answer(yes, btn) {
      const w2 = cur(), r = L.sameWeightOrder(g.weights, w2), ok = yes === r.ok;
      const t1 = L.mstBrute(ids, w).trees, t2 = L.mstBrute(ids, w.map(([a, b], i) => [a, b, w2[i]])).trees;
      const str = t => `{${t.map(k => names[k]).join(', ')}}`, list = ts => ts.map(str).join(' and ');
      plain(); t1[0].forEach(k => g1.setEdgeState(`e${k}`, 'mst-blue')); t2[0].forEach(k => g2.setEdgeState(`e${k}`, 'mst-blue'));
      if (!ok) shake(btn);
      const same = JSON.stringify(t1) === JSON.stringify(t2);
      const rel = (x, i, j) => (x[i] < x[j] ? '<' : x[i] > x[j] ? '>' : '=');
      say(msg, `${ok ? 'Right' : 'Not so'}: ${r.ok ? `w′ orders every two edges as w does. The MSTs are the same: ${list(t1)}.` : `w(${names[r.a]}) ${rel(g.weights, r.a, r.b)} w(${names[r.b]}), but w′(${names[r.a]}) ${rel(w2, r.a, r.b)} w′(${names[r.b]}). The MSTs of w: ${list(t1)}; of w′: ${list(t2)}${same ? '. They are the same here, but the exercise does not promise it.' : '.'}`}`, ok ? 'ok' : 'fail');
    }
    q('c').append(makeBtn('Back to the slide', null, start));
    q('act').append(makeBtn('The condition holds', null, b => answer(true, b)), makeBtn('It is broken', null, b => answer(false, b)));
    start();
  }

  /* ------------------------------------------------------------------------
     Week 10: flow networks. `weights` are the capacities; `flows` holds the flows a slide draws.
     A bend curves an edge only where the drawing needs it. paths = the slides' augmenting paths.
     ------------------------------------------------------------------------ */
  const net12 = { directed: true, nodes: nodes('s,40,145 a,175,45 b,315,45 c,175,145 d,315,145 e,175,245 f,315,245 t,460,145'),
    edges: pairs(['s-a', 's-c', 's-e', 'a-b', 'a-d', 'c-d', 'c-f', 'e-f', 'f-d', 'b-t', 'd-t', 'f-t']), weights: [5, 7, 6, 4, 3, 4, 1, 5, 4, 3, 7, 6] };
  const net30 = { directed: true, nodes: nodes('s,40,145 b,170,50 d,330,50 a,170,240 c,330,240 t,460,145'), edges: pairs(['s-b', 's-a', 'b-d', 'b-c', 'a-c', 'd-t', 'c-t']) };
  const net22 = { directed: true, nodes: nodes('s,40,145 a,170,50 b,330,50 c,170,240 d,330,240 t,460,145'), edges: pairs(['s-a', 's-c', 'a-b', 'a-c', 'a-d', 'c-d', 'd-b', 'b-t', 'd-t']) };
  const capsR22 = [10, 10, 4, 2, 8, 9, 6, 10, 10], capsR42 = [12, 19, 9, 3, 12, 20, 3, 23, 12];
  Object.assign(G, {
    /* Added: no slide draws an example of sample problem 2. Without the edges of weight 9 it has three components; (2,3) lies inside one */
    '10L7add': { directed: false, title: 'An example graph (added)', nodes: nodes('1,60,75 2,185,45 3,120,175 4,335,45 5,445,110 6,245,250 7,390,235'),
      edges: pairs(['1-2', '1-3', '4-5', '6-7', '2-3', '2-4', '3-4', '3-6', '5-7']), weights: [2, 3, 1, 4, 9, 9, 9, 9, 9] },
    '10L12': { ...net12, title: 'The network of slide 12' },
    '10L14': { ...net12, title: 'The legal flow of slide 14', flow: [5, 3, 4, 3, 2, 2, 1, 4, 3, 3, 7, 2] },
    '10L18': { ...net12, title: 'The flow of slide 18', flow: [5, 3, 5, 3, 2, 2, 1, 5, 3, 3, 7, 3] },
    '10L29': { ...net12, title: 'The flow of slide 29', labels: { a: ' ', b: ' ', c: 'w', d: 'u', e: ' ', f: 'v' }, flow: [5, 3, 5, 3, 2, 2, 1, 5, 3, 3, 7, 3], after: [5, 5, 5, 3, 2, 4, 1, 5, 1, 3, 7, 5], paths: [['s', 'c', 'd', 'f', 't']] },
    '10L30': { ...net30, title: 'The network of slides 30–32', weights: [4, 3, 8, 3, 5, 5, 2], paths: ['sbct', 'sbdt', 'sacbdt'].map(p => p.split('')),
      flows: [[2, 0, 0, 2, 0, 0, 2], [4, 0, 2, 2, 0, 2, 2], [4, 2, 4, 0, 2, 4, 2]] },
    '10L36': { ...net30, title: 'The lecture example (slides 36–40)', weights: [5, 3, 9, 3, 5, 6, 2], paths: ['sbct', 'sbdt', 'sacbdt'].map(p => p.split('')),
      flows: [[2, 0, 0, 2, 0, 0, 2], [5, 0, 3, 2, 0, 3, 2], [5, 2, 5, 0, 2, 5, 2]] },
    /* M is a letter on the slide; the site takes M = 3 (added) */
    '10L45': { directed: true, title: 'The bad example of slide 45, with M = 3 (added)', nodes: nodes('s,60,145 a,250,40 b,250,250 t,440,145'), edges: pairs(['s-a', 's-b', 'b-a', 'a-t', 'b-t']), weights: [3, 3, 1, 3, 3],
      paths: [0, 1, 2].flatMap(() => [['s', 'b', 'a', 't'], ['s', 'a', 'b', 't']]) },
    '10R22': { ...net22, title: 'The network of slide 22', weights: capsR22 },
    '10R23': { ...net22, title: 'The flow of slide 23', weights: capsR22, flow: [8, 0, 0, 0, 8, 0, 0, 0, 8] },
    '10R26': { ...net22, title: 'The flow of slide 26', weights: capsR42, flow: [8, 7, 4, 2, 2, 9, 3, 7, 8] },
    '10R27': { ...net22, title: 'The flow of slides 27–36', weights: capsR22, flow: [10, 9, 3, 0, 7, 9, 6, 9, 10] },
    '10R38': { directed: true, title: 'The flow of slide 38', nodes: nodes('s,60,145 u,250,40 v,250,250 t,440,145'), edges: pairs(['s-u', 's-v', 'u-v', 'u-t', 'v-t']), weights: [20, 10, 30, 10, 20], flow: [15, 5, 15, 0, 20] },
    '10R42': { ...net22, title: 'Exercise 3 (slides 42–52)', weights: capsR42, paths: ['sadt', 'scdabt', 'scdbt'].map(p => p.split('')),
      flows: [[12, 0, 0, 0, 12, 0, 0, 0, 12], [12, 9, 9, 0, 3, 9, 0, 9, 12], [12, 12, 9, 0, 3, 12, 3, 12, 12]] },
    /* 10R17 names no vertices and gives no weights: both are added. tree = the edges of T, fresh = the new edge of G′ */
    '10R17': { directed: false, title: 'The example of slide 17 (names and weights added)', nodes: nodes('1,180,45 2,370,70 3,410,190 4,195,255 5,85,160'),
      edges: pairs(['1-2', '1-3', '1-4', '1-5', '2-3', '2-4', '2-5', '3-4', '4-5', '3-5']), weights: [7, 8, 6, 2, 4, 4, 9, 3, 5, 1], tree: pairs(['1-5', '4-5', '3-4', '2-3']), fresh: pairs(['3-5']) },
  });

  /* ------------------------------------------------------------------------
     Week 11: flow applications. A graph and the network N built from it are two entries: '11L37' and '11L37N'.
     In N, the edges of G come first, in the same order. src, dst = the source and target when they are not s, t.
     The slides leave the vertices of 11L34–11L42 and four vertices of 11R21 unnamed; the names are added.
     ------------------------------------------------------------------------ */
  const subs = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const inf = (n, w = Infinity) => Array(n).fill(w);
  const column = (p, x, ys) => ys.map((y, i) => [`${p}${i + 1}`, x, y]);
  const named = (...ps) => Object.fromEntries(ps.flatMap(([p, n, show]) => Array.from({ length: n }, (_, i) => [`${p}${i + 1}`, `${show || p}${subs(i + 1)}`])));
  const four = [40, 110, 180, 250], bip = ['u1-v2', 'u2-v2', 'u3-v1', 'u3-v3', 'u3-v4', 'u4-v4'];
  const bipG = { directed: false, nodes: [...column('u', 150, four), ...column('v', 350, four)], labels: named(['u', 4], ['v', 4]), edges: pairs(bip) };
  const net8 = { directed: true, edges: pairs(['s-2', 's-3', '2-3', '2-4', '2-5', '3-5', '5-4', '4-t', '5-t']), weights: [10, 10, 2, 4, 8, 9, 6, 10, 10], flip: [2, 6] };
  const disj = { directed: true, nodes: nodes('s,40,135 a,220,50 b,165,240 c,320,145 t,460,140'), edges: pairs(['s-a', 's-b', 'b-a', 'b-c', 'a-c', 'a-t', 'c-t', 'b-t']) };
  const vod = ['m1-d2', 'm1-d3', 'm2-d2', 'm3-d1', 'm3-d3', 'm3-d4', 'm4-d4'];
  const jungle = ['M1-p', 'M1-B1', 'p-B2', 'p-q', 'B1-q', 'M2-B2', 'M2-q', 'q-w', 'w-M2', 'B2-r', 'r-B3', 'B3-w'];
  const jungleAt = 'p,120,45 M1,250,45 B1,380,45 B2,120,145 M2,250,145 q,380,145 r,120,245 B3,250,245 w,380,245';
  const jungleNames = named(['M', 2], ['B', 3]);
  const withB = B => ({ ...net8, nodes: nodes('s,35,235 2,135,55 3,135,235 4,280,55 5,280,235 t,380,235 t′,465,120'), edges: [...net8.edges, ['t', 't′']], weights: [...net8.weights, B], dst: 't′' });
  Object.assign(G, {
    '11L2': { ...net12, title: 'The flow of slides 2–4', flow: [5, 3, 5, 3, 2, 2, 1, 5, 3, 3, 7, 3] },
    '11L8': { ...net8, title: 'The network of slide 8', nodes: nodes('s,40,225 2,165,55 3,165,225 4,335,55 5,335,225 t,460,225'), paths: ['s25t', 's235t', 's354t', 's324t', 's3524t'].map(p => p.split('')),
      flows: [[8, 0, 0, 0, 8, 0, 0, 0, 8], [10, 0, 2, 0, 8, 2, 0, 0, 10], [10, 6, 2, 0, 8, 8, 6, 6, 10], [10, 8, 0, 2, 8, 8, 6, 8, 10], [10, 9, 0, 3, 7, 9, 6, 9, 10]] },
    '11L31': { directed: false, title: 'The graph of slide 31', nodes: nodes('a,130,140 b,230,45 c,400,90 d,380,215 e,205,245'), edges: pairs(['a-b', 'a-d', 'a-e', 'b-c', 'b-d', 'b-e', 'c-d']) },
    '11L34': { ...bipG, title: 'The graph of slide 34', slideM: [[2, 5], [0, 4], [0, 2, 5]] },
    '11L35': { ...bipG, title: 'The graph of slide 35', nodes: [...column('u', 150, [30, 87, 144, 201]), ...column('v', 350, [30, 87, 144, 201, 258])], labels: named(['u', 4], ['v', 5]), edges: pairs(['u1-v2', 'u1-v5', 'u2-v2', 'u3-v1', 'u3-v3', 'u3-v4', 'u4-v4']), slideM: [[1, 2, 3, 6]] },
    '11L37': { ...bipG, title: 'The graph of slide 37' },
    /* The slide states no run; the paths are chosen so that the second flow is the maximal matching of 11L34 */
    '11L37N': { directed: true, title: 'The network N of slide 37', nodes: [['s', 35, 145], ...column('u', 160, four), ...column('v', 340, four), ['t', 465, 145]], labels: named(['u', 4], ['v', 4]),
      edges: pairs([...bip, 's-u1', 's-u2', 's-u3', 's-u4', 'v1-t', 'v2-t', 'v3-t', 'v4-t']), weights: inf(14, 1), at: { 1: .28, 2: .22 }, paths: ['s u1 v2 t', 's u3 v4 t', 's u4 v4 u3 v1 t'].map(p => p.split(' ')) },
    /* r_j and b_i are added: the slide gives only the letters */
    '11L42': { directed: true, title: 'The movies and disks of slide 42', nodes: [...column('m', 150, four), ...column('d', 350, four)], labels: named(['m', 4, 'M'], ['d', 4, 'D']), edges: pairs(vod), r: [3, 2, 4, 2], b: [2, 3, 3, 2] },
    '11L42N': { directed: true, title: 'The network of slide 42', nodes: [['s', 35, 145], ...column('m', 160, four), ...column('d', 340, four), ['t', 465, 145]], labels: named(['m', 4, 'M'], ['d', 4, 'D']),
      edges: pairs([...vod, 's-m1', 's-m2', 's-m3', 's-m4', 'd1-t', 'd2-t', 'd3-t', 'd4-t']), weights: [...inf(7), 3, 2, 4, 2, 2, 3, 3, 2], at: { 1: .8, 2: .28, 3: .22 } },
    /* 11L46 on the network of 11L8; the values of B are added */
    '11L46a': { ...withB(12), title: 'G′ for B = 12' },
    '11L46b': { ...withB(25), title: 'G′ for B = 25' },
    '11L52': { ...disj, title: 'The graph of slide 52', from: ['s'], to: ['t'] },
    /* 11L48 draws no graph: 11L52's, with s, t shown as u, v */
    '11L48': { ...disj, title: 'The graph of slide 52, with u and v', labels: { s: 'u', t: 'v' }, from: ['s'], to: ['t'] },
    '11L48N': { ...disj, title: 'The same graph with c(e) = 1', labels: { s: 'u', t: 'v' }, weights: inf(8, 1) },
    '11L53N': { directed: true, title: 'The network N of slide 53', nodes: nodes('s,30,150 a_in,120,55 a_out,230,55 b_in,110,245 b_out,220,245 c_in,300,150 c_out,385,150 t,470,150'),
      labels: Object.fromEntries(['a', 'b', 'c'].flatMap(v => [[`${v}_in`, `${v}ᵢₙ`], [`${v}_out`, `${v}ₒᵤₜ`]])),
      edges: pairs(['s-a_in', 's-b_in', 'b_out-a_in', 'b_out-c_in', 'a_out-c_in', 'a_out-t', 'c_out-t', 'b_out-t', 'a_in-a_out', 'b_in-b_out', 'c_in-c_out']), weights: inf(11, 1),
      paths: ['s a_in a_out c_in c_out t', 's b_in b_out t'].map(p => p.split(' ')) },
    '11R10': { directed: true, title: 'The network of slide 10', nodes: nodes('s,80,145 a,250,145 t,420,145'), edges: pairs(['s-a', 'a-t']), weights: [3, 5] },
    /* Added: slides 11R11–11R13 draw only the new edges, not a network */
    '11R11': { directed: true, title: 'Two sources, two targets (added)', nodes: nodes('s1,60,60 s2,60,230 a,200,60 b,200,230 t1,420,60 t2,420,230'), labels: named(['s', 2], ['t', 2]), edges: pairs(['s1-a', 's1-b', 's2-b', 'a-t1', 'b-t1', 'b-t2']), weights: [5, 2, 6, 3, 2, 4] },
    '11R11N': { directed: true, title: 'G′ with s′ and t′', nodes: nodes('s′,30,145 s1,115,60 s2,115,230 a,215,60 b,215,230 t1,375,60 t2,375,230 t′,470,145'), labels: named(['s', 2], ['t', 2]), src: 's′', dst: 't′',
      edges: pairs(['s1-a', 's1-b', 's2-b', 'a-t1', 'b-t1', 'b-t2', 's′-s1', 's′-s2', 't1-t′', 't2-t′']), weights: [5, 2, 6, 3, 2, 4, ...inf(4)] },
    '11R15': { directed: true, title: 'The path of slide 15', nodes: nodes('s,80,145 a,250,145 t,420,145'), edges: pairs(['s-a', 'a-t']), weights: [3, 3] },
    '11R18': { directed: true, title: 'The network of slide 18', nodes: nodes('s,60,145 b,250,45 c,250,245 t,440,145'), edges: pairs(['s-b', 's-c', 'b-t', 'c-t']), weights: [2, 3, 3, 1], flow: [2, 1, 2, 1] },
    '11R21': { directed: true, title: 'The graph of slide 21', nodes: nodes(jungleAt), labels: jungleNames, edges: pairs(jungle), from: ['M1', 'M2'], to: ['B1', 'B2', 'B3'], slideCut: [0, 1, 5] },
    '11R22N': { directed: true, title: 'The network N of slide 22', nodes: nodes('s,30,175 p,130,45 M1,255,45 B1,385,45 B2,130,175 M2,255,175 q,385,175 r,130,305 B3,255,305 w,385,305 t,470,175'), labels: jungleNames, edges: pairs([...jungle, 's-M1', 's-M2', 'B1-t', 'B2-t', 'B3-t']), weights: [...inf(12, 1), ...inf(5)], bends: { 13: 50, 15: -50 }, height: 350, flip: [7], at: { 3: .3, 7: .4, 8: .4, 9: .68, 12: .22, 13: .25, 15: .42, 16: .8 } },
  });

  /* ------------------------------------------------------------------------
     Week 10: legal flows, cuts, residual graphs, Ford-Fulkerson by hand, "in some MST"
     ------------------------------------------------------------------------ */
  const numField = (label, onEnter) => {
    const l = document.createElement('label'); l.className = 'algo-field';
    l.innerHTML = `${label} <input class="ex-num" type="number" inputmode="numeric" min="0" step="1">`;
    const input = l.querySelector('input');
    input.addEventListener('keydown', e => { if (e.key === 'Enter') onEnter(); });
    return { el: l, input, get: () => (input.value.trim() === '' ? null : +input.value), set: v => { input.value = v; } };
  };
  const edgeName = (g, k) => `(${g.edges[k][0]},${g.edges[k][1]})`;
  const plusList = list => (list.length ? list.join(' + ') : '0');

  /* 10L6: the property on one graph. A path in G within C, and the a-b path of every MST, each in its own drawing */
  function mstProperty(host) {
    const g = G['9L8'], w = wedgesOf(g), ids = idsOf(g), a = '2', b = '4', trees = L.mstBrute(ids, w).trees;
    const { q, msg } = exBox(host, `The property for a = ${a}, b = ${b}`, 'Orange: the path from a to b. Blue: the other edges of the MST. Dashed: in G, edges that cost more than C; in an MST, edges that are not in it. Change C to see what happens.',
      `<div class="ex-controls" data-c></div><p class="strip-name">The graph G</p><div class="ex-graph" data-g></div><p class="mp-cap" data-gcap></p>
      <div class="fl-pair">${trees.map((_, i) => `<div><p class="strip-name">MST ${i + 1} of ${trees.length}</p><div class="ex-graph" data-t${i}></div><p class="mp-cap" data-t${i}cap></p></div>`).join('')}</div>`);
    const draw = box => { const gv = gvWeighted(box, g, { badges: true }); gv.setBadge(a, 'a'); gv.setBadge(b, 'b'); [a, b].forEach(v => gv.setNodeState(v, 'cur')); return gv; };
    const views = [{ gv: draw(q('g')), cap: q('gcap') }, ...trees.map((t, i) => ({ gv: draw(q(`t${i}`)), cap: q(`t${i}cap`), tree: t }))];
    const costs = p => p.edges.map(k => w[k][2]), top = p => Math.max(...costs(p));
    let C = 4, stop = () => {};
    function show(move) {
      stop();
      const inG = L.boundedPath(ids, w, a, b, C), inT = trees.map(t => L.pathOver(ids, w, t, a, b)), paths = [inG, ...inT];
      views.forEach(({ gv, cap, tree }, i) => {
        const p = paths[i];
        w.forEach((e, k) => gv.setEdgeState(`e${k}`, tree ? (tree.includes(k) ? 'mst-blue' : 'gone') : e[2] <= C ? '' : 'gone'));
        cap.textContent = p ? `${p.path.join('-')}, cost${p.edges.length > 1 ? 's' : ''} ${costs(p).join(', ')}: ${top(p) <= C ? 'all' : 'not all'} at most ${C}` : `No path from ${a} to ${b} with all edges at most ${C}`;
      });
      /* The paths grow from a toward b, all the drawings together */
      const step = n => () => views.forEach(({ gv }, i) => { const p = paths[i]; if (p && p.edges[n] != null) { gv.setEdgeState(`e${p.edges[n]}`, 'mst-cyc'); if (move) drawFrom(gv, g, p.edges[n], p.path[n]); } });
      const steps = Array.from({ length: Math.max(...paths.map(p => (p ? p.edges.length : 0))) }, (_, n) => step(n));
      if (move) stop = seq(steps, 420); else steps.forEach(f => f());
      const other = inG ? inT.map((_, i) => i).filter(i => inT[i].path.join() !== inG.path.join()) : [];
      const outside = inG && inG.edges.filter(k => trees.every(t => !t.includes(k)));
      say(msg, inG
        ? `C = ${C}: G has the path ${inG.path.join('-')} within C, so every MST must join ${a} and ${b} within C, and both do. ${outside.length ? `The path itself can be different: the edge ${outside.map(k => `(${w[k][0]},${w[k][1]})`).join(', ')} is in no MST.` : `In ${other.map(i => `MST ${i + 1}`).join(' and ')} it is a different path.`}`
        : `C = ${C}: no path from ${a} to ${b} in G stays within C, so the property says nothing. The paths in the MSTs do use an edge of cost ${[...new Set(inT.map(top))].join(' or ')}.`, inG ? 'ok' : '');
    }
    const lab = document.createElement('label');
    lab.className = 'algo-field'; lab.innerHTML = `C <select>${[4, 3, 2].map(x => `<option>${x}</option>`).join('')}</select>`;
    lab.querySelector('select').addEventListener('change', e => { C = +e.target.value; show(true); });
    q('c').append(lab, makeBtn('Draw the paths again', null, () => show(true)));
    show(false);
  }

  /* 10L7, 10L9: every MST takes x - 1 edges of weight alpha. The components beside one MST at a time */
  function sameAlphaCount(host) {
    const g = G['10L7add'], w = wedgesOf(g), ids = idsOf(g), r = L.maxWeightCount(ids, w), trees = L.mstBrute(ids, w).trees;
    const heavy = w.map((_, k) => k).filter(k => w[k][2] === r.alpha), name = k => `(${w[k][0]},${w[k][1]})`, used = t => t.filter(k => heavy.includes(k));
    const never = heavy.filter(k => trees.every(t => !t.includes(k)));
    const { q, msg } = exBox(host, `α = ${r.alpha}: which edges of weight ${r.alpha} does an MST take?`, `Each color is one component of G without its edges of weight ${r.alpha}. Choose an MST. Blue: its lighter edges. Orange: its edges of weight ${r.alpha}. Dashed: edges that were removed, or that this MST does not take.`,
      `<div class="ex-controls" data-c></div><div class="fl-pair"><div><p class="strip-name">G without its edges of weight ${r.alpha}</p><div class="ex-graph" data-l></div><p class="mp-cap" data-lcap></p></div><div><p class="strip-name" data-name></p><div class="ex-graph" data-t></div><p class="mp-cap" data-tcap></p></div></div>`);
    const draw = box => { const gv = gvWeighted(box, g); r.comps.forEach((c, i) => c.forEach(v => gv.setNodeState(v, `g${i + 1}`))); return gv; };
    const left = draw(q('l')), right = draw(q('t'));
    heavy.forEach(k => left.setEdgeState(`e${k}`, 'gone'));
    q('lcap').textContent = `x = ${r.x} components: ${r.comps.map(setStr).join(', ')}`;
    let stop = () => {};
    function show(i, move) {
      stop();
      const t = trees[i], add = used(t);
      w.forEach((_, k) => right.setEdgeState(`e${k}`, t.includes(k) && !heavy.includes(k) ? 'mst-blue' : 'gone'));
      /* The edges join the components one by one, each growing out of the part that is already joined */
      let joined = [...r.comps[0]], rest = [...add];
      const steps = [];
      while (rest.length) {
        const k = rest.find(e => joined.includes(w[e][0]) || joined.includes(w[e][1])), from = joined.includes(w[k][0]) ? w[k][0] : w[k][1], to = from === w[k][0] ? w[k][1] : w[k][0];
        joined = [...joined, ...r.comps.find(c => c.includes(to))]; rest = rest.filter(e => e !== k);
        steps.push(() => { right.setEdgeState(`e${k}`, 'mst-cyc'); if (move) drawFrom(right, g, k, from); });
      }
      if (move) stop = seq(steps, 480); else steps.forEach(f => f());
      q('name').textContent = `MST ${i + 1} of ${trees.length}`;
      q('tcap').textContent = `${add.length} edges of weight ${r.alpha}: ${add.map(name).join(', ')}`;
      host.querySelectorAll('[data-c] button').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
      say(msg, `MST ${i + 1} joins the ${r.x} components with ${add.map(name).join(' and ')}: ${add.length} edges of weight ${r.alpha}, and x − 1 = ${r.answer}. G has ${heavy.length} such edges. ${never.map(name).join(', ')} is in no MST, because both its ends are already in one component.`, add.length === r.answer ? 'ok' : 'fail');
    }
    trees.forEach((_, i) => q('c').append(makeBtn(`MST ${i + 1}`, null, () => show(i, true))));
    show(0, false);
  }

  /* 10L14: is this flow legal, and if not, which condition breaks? */
  function flowLegal(host, keys) {
    const { q, msg } = exBox(host, 'Try it: is this flow legal?', 'Every edge shows f/c. Decide, then press an answer. You can also change the flow yourself: click an edge to change it by 1.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-controls" data-act></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, ids, f, view, n = 0, up = true;
    /* The flows offered, in turn: the slide's; one edge changed alone; one path pushed past its
       room; one path pushed exactly to its room; one edge pushed alone past its capacity */
    const variants = () => {
      const base = g.flow, c = g.weights, open = L.residualPaths(L.residual(g.edges, c.map(() => 1e6), base).filter(x => x.dir > 0));
      const path = p => p.slice(1).map((v, i) => g.edges.findIndex(([a, b]) => a === p[i] && b === v));
      const all = open.map(path), room = p => Math.min(...p.map(k => c[k] - base[k])), push = (p, d) => base.map((x, k) => x + (p.includes(k) ? d : 0));
      const inner = g.edges.findIndex(([a, b], k) => a !== 's' && b !== 't' && base[k] < c[k]), full = g.edges.findIndex(([a, b], k) => a !== 's' && b !== 't' && base[k] === c[k]);
      const roomy = all.find(p => room(p) > 0), tight = all.find(p => room(p) === 0) || all[0];
      return [base, base.map((x, k) => x + (k === inner)), push(tight, room(tight) + 1), ...(roomy ? [push(roomy, room(roomy))] : []), base.map((x, k) => x + (k === full))];
    };
    const paint = (r = { badEdges: [], badVerts: [] }) => view.show(f, Object.fromEntries(r.badEdges.map(k => [k, 'fl-out'])), Object.fromEntries(r.badVerts.map(x => [x.v, 'bad'])));
    function start() { g = G[key]; ids = idsOf(g); n = 0; f = g.flow.slice(); view = FlowView.network(box, g); paint(); say(msg, `${g.title}. Is it legal?`); }
    function next() { const v = variants(); n = (n + 1) % v.length; f = v[n].slice(); paint(); g.edges.forEach((e, k) => { if (f[k] !== g.flow[k]) view.pop(k); }); say(msg, 'A new assignment of numbers to the edges. Is it a legal flow?'); }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge'); if (!eg) return;
      const k = +eg.dataset.id.slice(1), old = f[k];
      f[k] += up ? 1 : -1; paint(); view.pop(k);
      say(msg, `f${edgeName(g, k)} changed from ${old} to ${f[k]}. Is the flow legal now?`);
    });
    function answer(kind, btn) {
      const r = L.flowCheck(ids, g.edges, g.weights, f), truth = r.ok ? 'legal' : r.badEdges.length && r.badVerts.length ? 'both' : r.badEdges.length ? 'edge' : 'vertex', ok = kind === truth;
      if (!ok) shake(btn);
      paint(r); r.badVerts.forEach(x => pop(view.gv.nodeEl(x.v)));
      const why = r.ok ? `every edge has 0 ≤ f ≤ c, and at every vertex except s and t the flow in equals the flow out. The flow is legal, with value ${L.flowValue(g.edges, f)}.`
        : [r.badEdges.length ? `edge condition broken: ${r.badEdges.map(k => `${edgeName(g, k)} has f = ${f[k]}, ${f[k] < 0 ? 'below 0' : `above its capacity ${g.weights[k]}`}`).join('; ')}.` : 'every edge has 0 ≤ f ≤ c.',
          r.badVerts.length ? `Vertex condition broken: ${r.badVerts.map(x => `${x.in} in and ${x.out} out at ${x.v}`).join('; ')}.` : 'Every vertex except s and t has equal flow in and out.'].join(' ');
      say(msg, `${ok ? 'Right' : 'Not so'}: ${why}`, ok ? 'ok' : 'fail');
    }
    const dir = makeBtn('Edge clicks: +1', null, b => { up = !up; b.textContent = `Edge clicks: ${up ? '+1' : '−1'}`; say(msg, `Clicking an edge now ${up ? 'adds 1 to' : 'takes 1 from'} its flow.`); });
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Another one', null, next), dir, makeBtn('Restart', null, start));
    q('act').append(makeBtn('Legal', null, b => answer('legal', b)), makeBtn('An edge condition breaks', null, b => answer('edge', b)), makeBtn('A vertex condition breaks', null, b => answer('vertex', b)), makeBtn('Both break', null, b => answer('both', b)));
    start();
  }

  /* 10L15–10L22: choose S, then give out(S), in(S) and the capacity */
  function cutPick(host, keys) {
    const { q, msg } = exBox(host, 'Try it: choose an s-t cut', 'Click vertices to move them in and out of S (green). Then fill in the three numbers and press Check.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-controls" data-act></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, ids, S, view, tried;
    const setS = () => `{${ids.filter(v => S.includes(v)).join(',')}}`;
    const paint = c => view.show(g.flow, c ? { ...Object.fromEntries(c.out.map(k => [k, 'fl-out'])), ...Object.fromEntries(c.in.map(k => [k, 'fl-in'])) } : {}, Object.fromEntries(S.map(v => [v, 'g3'])));
    const clear = () => [cap, fout, fin].forEach(x => x.set(''));
    function start() { g = G[key]; ids = idsOf(g); S = ['s']; tried = Infinity; view = FlowView.network(box, g); clear(); paint(); say(msg, `${g.title}. S = {s}. Its value is F = ${L.flowValue(g.edges, g.flow)}. Click vertices to change S.`); }
    box.addEventListener('click', e => {
      const nd = e.target.closest('.node'); if (!nd) return;
      const v = nd.dataset.id, was = S.includes(v);
      S = was ? S.filter(x => x !== v) : [...S, v]; clear(); paint(); pop(nd);
      say(msg, `${v} ${was ? 'left' : 'joined'} S. Now S = ${setS()}.`);
    });
    function check(btn) {
      const c = L.stCut(g.edges, g.weights, g.flow, S);
      if (!c.legal) { shake(btn); paint(); say(msg, `${setS()} is not a legal s-t cut: ${S.includes('s') ? 't must not be in S' : S.includes('t') ? 's must be in S, and t must not' : 's must be in S'}.`, 'fail'); return; }
      if ([cap, fout, fin].some(x => x.get() == null)) { shake(btn); say(msg, 'Fill in all three numbers. If no edge enters S, the flow on in(S) is 0.', 'fail'); return; }
      const want = [[cap, c.capacity, 'c(S)', c.out.map(k => g.weights[k])], [fout, c.flowOut, 'the flow on out(S)', c.out.map(k => g.flow[k])], [fin, c.flowIn, 'the flow on in(S)', c.in.map(k => g.flow[k])]];
      const bad = want.filter(([x, n]) => x.get() !== n);
      paint(c); [...c.out, ...c.in].forEach(k => view.pop(k));
      if (bad.length) { shake(btn); say(msg, `Not yet: ${bad.map(([x, , name]) => `${name} is not ${x.get()}`).join(', and ')}. out(S) is orange and in(S) is purple. ${bad.some(b => b[2] === 'c(S)') && c.in.length ? 'Only edges of out(S) count for the capacity.' : ''}`.trim(), 'fail'); return; }
      const min = L.minCutBrute(ids, g.edges, g.weights).capacity;
      tried = Math.min(tried, c.capacity);
      say(msg, `Right: c(S) = ${plusList(want[0][3])} = ${c.capacity}. The net flow is ${c.flowOut} − ${c.flowIn} = ${c.net}, the value of the flow, as at every cut. ${c.capacity === min ? `No s-t cut has a smaller capacity${c.capacity === c.net ? ', and it equals F, so this flow is maximum' : ''}.` : tried === min ? `You already found a smaller one, with the minimum capacity ${min}.` : `The smallest cut you found so far has capacity ${tried}; a smaller one exists.`}`, 'ok');
    }
    const go = () => check(btn), cap = numField('c(S) =', go), fout = numField('flow on out(S) =', go), fin = numField('flow on in(S) =', go), btn = makeBtn('Check', 'primary', check);
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Restart', null, start));
    q('act').append(cap.el, fout.el, fin.el, btn);
    start();
  }

  /* The network and its residual graph side by side, for the two exercises below */
  const pairHtml = '<div class="ex-controls" data-c></div><div class="fl-pair"><div><p class="strip-name">The network, f/c</p><div class="ex-graph" data-net></div></div><div><p class="strip-name">The residual graph R<sub>f</sub></p><div class="ex-graph" data-res></div></div></div>';

  /* 10L34: build R_f, one edge of G at a time. keys = 'graph:i' for the flow after i iterations, or 'graph' */
  function residualBuild(host, keys) {
    const { q, msg } = exBox(host, 'Try it: build the residual graph', 'For the highlighted edge (u,v), give the capacity of the forward edge (u,v) and of the backward edge (v,u) in R_f. Write 0 if the edge is not there.', pairHtml + '<div class="ex-controls" data-act></div>');
    let g, f, at, done, net, res, id = 0;
    const flowOf = ([k, i]) => (i == null ? G[k].flow : G[k].flows[i - 1]);
    const paint = () => {
      net.show(f, at < f.length ? { [at]: 'fl-out' } : {});
      res.show(f, {}, {}, done);
      if (at < f.length) { const [u, v] = g.edges[at]; fwd.el.firstChild.textContent = `forward (${u},${v}) `; bwd.el.firstChild.textContent = `backward (${v},${u}) `; }
    };
    function start() {
      const o = keys[id]; g = G[o.at[0]]; f = flowOf(o.at); at = 0; done = [];
      net = FlowView.network(q('net'), g); res = FlowView.residual(q('res'), g); fwd.set(''); bwd.set(''); paint();
      say(msg, `${o.title}. First edge: ${edgeName(g, 0)}, with f/c = ${f[0]}/${g.weights[0]}.`);
    }
    function add() { done.push(`${at}f`, `${at}b`); at++; fwd.set(''); bwd.set(''); paint(); res.pop(`${at - 1}f`); res.pop(`${at - 1}b`); }
    const finish = () => { const b = L.residualBfs(idsOf(g), L.residual(g.edges, g.weights, f)); res.show(f, {}, Object.fromEntries(b.reach.map(v => [v, 'g3']))); return b.path ? `R_f is complete. It has a path from s to t, for example ${b.path.join('-')}, so this flow is not maximum.` : `R_f is complete. From s only {${b.reach.join(',')}} can be reached, so there is no augmenting path and the flow is maximum.`; };
    function check(btn) {
      if (at >= f.length) { say(msg, `${finish()} Press Restart to go again.`); return; }
      const [u, v] = g.edges[at], x = fwd.get(), y = bwd.get(), c = g.weights[at], a = c - f[at], b = f[at];
      if (x == null || y == null) { shake(btn); say(msg, 'Fill in both numbers. 0 means the edge is not in R_f.', 'fail'); return; }
      if (x !== a || y !== b) {
        shake(btn);
        say(msg, x === b && y === a && a !== b ? `Swapped. The forward edge gets the slack, the backward edge gets the flow that can be taken back.` : `${x !== a ? `Forward: how much more fits into (${u},${v}), with ${b} of ${c} used?` : `Forward is right.`} ${y !== b ? `Backward: how much flow on (${u},${v}) can be taken back?` : 'Backward is right.'}`, 'fail');
        return;
      }
      add();
      const what = `Right: forward ${c} − ${b} = ${a}${a ? '' : ', so there is no forward edge (the edge is full)'}, backward f = ${b}${b ? '' : ', so there is no backward edge'}.`;
      say(msg, `${what} ${at < f.length ? `Next: ${edgeName(g, at)}, ${f[at]}/${g.weights[at]}.` : finish()}`, 'ok');
    }
    const go = () => check(btn), fwd = numField('forward', go), bwd = numField('backward', go), btn = makeBtn('Check', 'primary', check);
    q('act').append(fwd.el, bwd.el, btn, makeBtn('Fill in the rest', null, () => { while (at < f.length) add(); say(msg, finish()); }));
    const sel = document.createElement('label'); sel.className = 'algo-field';
    sel.innerHTML = `Flow <select>${keys.map((k, i) => `<option value="${i}">${k.title}</option>`).join('')}</select>`;
    sel.querySelector('select').addEventListener('change', e => { id = +e.target.value; start(); });
    q('c').append(sel, makeBtn('Restart', null, start));
    start();
  }

  /* 10L35: Ford-Fulkerson by hand. Click a path in R_f, give δ, repeat, then mark the minimum cut */
  function ffByHand(host, keys) {
    const { q, msg } = exBox(host, 'Try it: run Ford-Fulkerson', 'In the residual graph, click the vertices of a path from s to t, one by one. Then give δ. When no path is left, say so and mark the minimum cut. Any path is right.',
      pairHtml + '<div class="ex-controls" data-act></div><p class="strip-name">Augmenting paths</p><div class="kr-list" data-list></div>');
    let key = keys[0], g, ids, f, R, p, phase, S, log, net, res;
    const steps = () => L.residualPath(R, p) || [];
    const paint = () => {
      const on = steps();
      net.show(f, Object.fromEntries(on.map(x => [x.k, x.dir > 0 ? 'fl-path' : 'fl-back'])), phase === 'cut' || phase === 'end' ? Object.fromEntries(S.map(v => [v, 'g3'])) : {});
      res.show(f, Object.fromEntries(on.map(x => [`${x.k}${x.dir > 0 ? 'f' : 'b'}`, 'fl-path'])), phase === 'cut' || phase === 'end' ? Object.fromEntries(S.map(v => [v, 'g3'])) : Object.fromEntries(p.map((v, i) => [v, i === p.length - 1 ? 'cur' : 'ready'])));
      delta.el.hidden = push.hidden = phase !== 'delta'; none.hidden = undo.hidden = phase !== 'path'; cutBtn.hidden = phase !== 'cut';
      q('list').innerHTML = log.map(x => `<span class="seq-chip" data-state="take">${x.path.join('-')}<small>δ = ${x.d}</small></span>`).join('') || '<span class="tv-none">none yet</span>';
    };
    const value = () => L.flowValue(g.edges, f);
    function start() { g = G[key]; ids = idsOf(g); f = g.edges.map(() => 0); R = L.residual(g.edges, g.weights, f); p = ['s']; phase = 'path'; S = ['s']; log = []; net = FlowView.network(q('net'), g); res = FlowView.residual(q('res'), g); paint(); say(msg, `${g.title}. The flow is 0, so R_f = G. The path starts at s: click its next vertex.`); }
    q('res').addEventListener('click', e => {
      const nd = e.target.closest('.node'); if (!nd) return;
      const v = nd.dataset.id;
      if (phase === 'end') { say(msg, `Finished with F = ${value()}. Press Restart to go again.`); return; }
      if (phase === 'cut') {
        if (v === 's') { shake(nd); say(msg, 's is always in S.', 'fail'); return; }
        const was = S.includes(v); S = was ? S.filter(x => x !== v) : [...S, v]; paint(); pop(nd); say(msg, `${v} ${was ? 'left' : 'joined'} S. S = {${ids.filter(x => S.includes(x)).join(',')}}.`); return;
      }
      if (phase === 'delta') { say(msg, `The path ${p.join('-')} is complete. Give δ.`); return; }
      const u = p[p.length - 1];
      if (p.includes(v)) { shake(nd); say(msg, `${v} is already on the path. Use Undo to go back.`, 'fail'); return; }
      const x = R.find(r => r.from === u && r.to === v);
      if (!x) {
        shake(nd);
        const fwd = g.edges.findIndex(([a, b]) => a === u && b === v), bwd = g.edges.findIndex(([a, b]) => a === v && b === u);
        say(msg, `R_f has no edge (${u},${v}): ${fwd >= 0 ? `${edgeName(g, fwd)} is full` : bwd >= 0 ? `${edgeName(g, bwd)} carries no flow, so there is nothing to take back` : `G has no edge between ${u} and ${v}`}.`, 'fail'); return;
      }
      p.push(v); if (v === 't') { phase = 'delta'; delta.set(''); }
      paint(); pop(nd);
      say(msg, `(${u},${v}) is ${x.dir > 0 ? `a forward edge with capacity ${x.cap}` : `a backward edge: ${x.cap} unit${x.cap === 1 ? '' : 's'} on (${v},${u}) can be taken back`}. ${v === 't' ? `The path ${p.join('-')} reached t. What is δ?` : 'Click the next vertex.'}`);
    });
    function augment(btn) {
      const on = steps(), d = L.pathDelta(on), x = delta.get();
      if (x == null) { shake(btn); say(msg, 'Write δ, the smallest capacity on the path.', 'fail'); return; }
      if (x !== d) { shake(btn); say(msg, `δ is not ${x}. The capacities on the path in R_f are ${on.map(s => s.cap).join(', ')}; ${x > d ? 'pushing that much would exceed one of them' : 'more can be pushed'}.`, 'fail'); return; }
      const old = f; f = L.augmentFlow(f, on, d); log.push({ path: p, d }); R = L.residual(g.edges, g.weights, f); p = ['s']; phase = 'path'; paint(); on.forEach(s => net.pop(s.k));
      say(msg, `Right, δ = ${d}. ${on.map(s => `f${edgeName(g, s.k)}: ${old[s.k]} → ${f[s.k]}`).join(', ')}. Now F = ${value()}, and R_f is updated. Find the next path from s, or say that none is left.`, 'ok');
    }
    function noPath(btn) {
      const b = L.residualBfs(ids, R);
      if (b.path) { shake(btn); say(msg, `There is still a path from s to t in R_f, with ${b.path.length - 1} edges. Look again, also at the backward edges.`, 'fail'); return; }
      phase = 'cut'; p = ['s']; S = ['s']; paint();
      say(msg, `Right: t cannot be reached, so the flow is maximum, F = ${value()}. Now mark S, all the vertices that s can reach in R_f, and press "This is the cut".`, 'ok');
    }
    function cut(btn) {
      const reach = L.residualBfs(ids, R).reach, c = L.stCut(g.edges, g.weights, f, S), miss = reach.filter(v => !S.includes(v)), extra = S.filter(v => !reach.includes(v));
      if (S.includes('t')) { shake(btn); say(msg, 't cannot be in S.', 'fail'); return; }
      if (miss.length || extra.length) { shake(btn); say(msg, `${miss.length ? `s can also reach ${miss.join(', ')} in R_f.` : ''} ${extra.length ? `s cannot reach ${extra.join(', ')} in R_f.` : ''}${c.capacity === value() ? ' (Your S is a minimum cut too, but not the set of vertices reachable from s.)' : ''}`.trim(), 'fail'); return; }
      phase = 'end'; paint();
      net.show(f, { ...Object.fromEntries(c.out.map(k => [k, 'fl-out'])), ...Object.fromEntries(c.in.map(k => [k, 'fl-in'])) }, Object.fromEntries(S.map(v => [v, 'g3'])));
      say(msg, `Right: c(S) = ${plusList(c.out.map(k => g.weights[k]))} = ${c.capacity} = F. Every edge leaving S is full${c.in.length ? ' and every edge entering S carries 0' : ''}. You used ${log.length} augmenting path${log.length === 1 ? '' : 's'}.`, 'ok');
    }
    const go = () => augment(push), delta = numField('δ =', go), push = makeBtn('Augment', 'primary', augment), none = makeBtn('No path is left', null, noPath), cutBtn = makeBtn('This is the cut', 'primary', cut);
    const undo = makeBtn('Undo', null, b => { if (p.length < 2) { shake(b); say(msg, 'The path has only s.', 'fail'); return; } const v = p.pop(); paint(); say(msg, `${v} is off the path. It is now ${p.join('-')}.`); });
    q('act').append(delta.el, push, none, undo, cutBtn);
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Restart', null, start));
    start();
  }

  /* 10R6: click an edge and say whether some MST contains it */
  function edgeInSomeMst(host, keys) {
    const { q, msg } = exBox(host, 'Try it: is e in some MST?', 'Click an edge e = (a,b). Then decide: keep only the edges that are lighter than e. Are a and b connected?',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-controls" data-act></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, w, ids, gv, pick;
    const paint = (over = {}, nodesOn = {}) => { w.forEach((e, k) => gv.setEdgeState(`e${k}`, over[k] || (k === pick ? 'active' : ''))); ids.forEach(v => gv.setNodeState(v, nodesOn[v] || '')); };
    function start() { g = G[key]; w = wedgesOf(g); ids = idsOf(g); pick = null; gv = gvWeighted(box, g); say(msg, `${g.title}. Click an edge.`); }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge'); if (!eg) return;
      pick = +eg.dataset.id.slice(1); paint(); pop(eg);
      say(msg, `e = ${edgeName(g, pick)}, weight ${w[pick][2]}. Does some MST contain it?`);
    });
    function answer(yes, btn) {
      if (pick == null) { shake(btn); say(msg, 'First click an edge.', 'fail'); return; }
      const [a, b, we] = w[pick], r = L.inSomeMst(ids, w, pick), ok = yes === r.answer, light = w.map((e, k) => k).filter(k => w[k][2] < we);
      if (!ok) shake(btn);
      const path = r.answer ? null : L.pathOver(ids, w, light, a, b);
      paint({ ...Object.fromEntries(w.map((e, k) => k).filter(k => !light.includes(k) && k !== pick).map(k => [k, 'gone'])), ...(path ? Object.fromEntries(path.edges.map(k => [k, 'mst-cyc'])) : {}), [pick]: r.answer ? 'mst-blue' : 'mst-red' }, Object.fromEntries(r.comp.map(v => [v, 'g3'])));
      say(msg, `${ok ? 'Right' : 'Not so'}: ${r.answer ? `without the edges of weight ${we} or more (dashed), ${a} does not reach ${b}. So if Kruskal considers ${edgeName(g, pick)} first among the edges of weight ${we}, it closes no cycle and enters the MST.` : `${path.path.join('-')} connects ${a} and ${b} with edges lighter than ${we}. So ${edgeName(g, pick)} always closes a cycle, and no MST contains it.`}`, ok ? 'ok' : 'fail');
    }
    q('act').append(makeBtn('Yes, some MST contains e', null, b => answer(true, b)), makeBtn('No MST contains e', null, b => answer(false, b)));
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Restart', null, start));
    start();
  }
  const resL = [['10L36', 1, 'Slide 37: after one iteration'], ['10L36', 2, 'Slide 38: after two iterations'], ['10L36', 3, 'Slide 39: after three iterations']].map(([k, i, title]) => ({ at: [k, i], title }));
  const resR = [['10R38', 'The flow of slide 38'], ['10R27', 'The flow of slide 39']].map(([k, title]) => ({ at: [k], title }));

  /* ------------------------------------------------------------------------
     Week 11: matchings, rounding capacities, upward critical edges, separating vertices, disjoint paths
     ------------------------------------------------------------------------ */
  const vName = (g, v) => (g.labels && g.labels[v]) || v;
  const eName = (g, k) => `(${g.edges[k].map(v => vName(g, v)).join(',')})`;
  const eList = (g, list) => (list.length ? list.map(k => eName(g, k)).join(', ') : 'none');
  const st11 = (list, st) => Object.fromEntries(list.map(x => [x, st]));

  /* 11L31, 11L34, 11L35: click edges in and out of M, then say what M is */
  function matchPick(host, keys) {
    const { q, msg } = exBox(host, 'Try it: matching, maximal, maximum', 'Click edges to put them in M (green) or take them out. Then say what M is.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div><div class="ex-controls" data-act></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, ids, M, view, drawn = -1;
    const info = () => L.matchingCheck(ids, g.edges, M);
    const paint = () => { const over = info().over; view.show(null, st11(M, 'fl-path'), { ...st11(M.flatMap(k => g.edges[k]), 'g3'), ...st11(over, 'bad') }); };
    const load = (list, text) => { M = list.slice(); paint(); say(msg, text); };
    function start() { g = G[key]; ids = idsOf(g); view = FlowView.network(box, g); drawn = -1; slideBtn.hidden = !g.slideM; load([], `${g.title}. M is empty. Click edges to add them.`); }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge'); if (!eg) return;
      const k = +eg.dataset.id.slice(1), was = M.includes(k);
      M = was ? M.filter(x => x !== k) : [...M, k]; paint(); g.edges[k].forEach(v => pop(view.gv.nodeEl(v)));
      const r = info();
      say(msg, `${eName(g, k)} ${was ? 'left' : 'joined'} M, so |M| = ${M.length}. ${r.ok ? 'Every vertex has degree 0 or 1 in M.' : `${r.over.map(v => vName(g, v)).join(' and ')} (red) now ${r.over.length > 1 ? 'have' : 'has'} degree 2 or more in M.`}`);
    });
    const slideBtn = makeBtn('Load a matching from the slide', null, () => { drawn = (drawn + 1) % g.slideM.length; load(g.slideM[drawn], `${g.slideM.length > 1 ? `Drawing ${drawn + 1} of ${g.slideM.length} on the slide` : 'The matching drawn on the slide'}: M = ${eList(g, g.slideM[drawn])}. What is it?`); });
    function answer(kind, btn) {
      const r = info(), max = L.maxMatchingBrute(ids, g.edges), truth = !r.ok ? 'not' : M.length === max.length ? 'maximum' : r.maximal ? 'maximal' : 'extend', ok = kind === truth;
      if (!ok) shake(btn);
      const why = { not: `${r.over.map(v => vName(g, v)).join(' and ')} ${r.over.length > 1 ? 'have' : 'has'} degree 2 or more in M, so M is not a matching.`,
        extend: r.free.length ? `M is a matching, and ${eName(g, r.free[0])} can still be added, so it is not maximal.` : '',
        maximal: `no edge can be added, so M is maximal. But it is not maximum: |M| = ${M.length}, and ${eList(g, max)} is a matching of size ${max.length}.`,
        maximum: `M is a matching of size ${M.length}, and no matching of this graph is larger. (A maximum matching is always maximal too.)` }[truth];
      if (truth === 'extend') pop(view.gv.edgeEl(`e${r.free[0]}`));
      const V1 = ids.filter(v => v[0] === 'u').length, V2 = ids.filter(v => v[0] === 'v').length;
      const full = truth === 'maximum' && g.slideM && M.length === V1 ? (V1 === V2 ? ' It is a perfect matching.' : ' Every vertex of V₁ is matched: a full matching for V₁.') : '';
      say(msg, `${ok ? 'Right' : 'Not so'}: ${why}${full}`, ok ? 'ok' : 'fail');
    }
    q('act').append(makeBtn('Not a matching', null, b => answer('not', b)), makeBtn('A matching, not maximal', null, b => answer('extend', b)), makeBtn('Maximal, not maximum', null, b => answer('maximal', b)), makeBtn('Maximum', null, b => answer('maximum', b)));
    q('c').append(presetSelect(keys, k => { key = k; start(); }), slideBtn, makeBtn('Clear', null, start));
    start();
  }

  /* 11L48, 11R21: remove as few edges as possible so that no path is left from g.from to g.to */
  function separatePick(host, keys) {
    const { q, msg } = exBox(host, 'Try it: remove as few edges as you can', 'Click edges to remove them (dashed) or to put them back. Then press Check.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, R, view, min;
    const ends = () => ({ ...st11(g.from, g.from.length > 1 ? 'g2' : 'g3'), ...st11(g.to, 'g4') });
    const who = () => (g.from.length > 1 ? ['a monkey', 'a banana'] : [vName(g, g.from[0]), vName(g, g.to[0])]);
    const paint = (on = {}) => view.show(null, { ...st11(R, 'gone'), ...on }, ends());
    function start() { g = G[key]; R = []; view = FlowView.network(box, g); min = L.separateBrute(g.edges, g.from, g.to); paint(); say(msg, `${g.title}. Remove edges until ${who()[0]} cannot reach ${who()[1]}.`); }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge'); if (!eg) return;
      const k = +eg.dataset.id.slice(1), was = R.includes(k);
      R = was ? R.filter(x => x !== k) : [...R, k]; paint(); pop(eg);
      say(msg, `${eName(g, k)} is ${was ? 'back' : 'removed'}. Removed so far: ${R.length}.`);
    });
    function check(btn) {
      const p = L.pathWithout(g.edges, R, g.from, g.to);
      if (p) {
        shake(btn); paint(st11(p.slice(1).map((v, i) => g.edges.findIndex(([a, b]) => a === p[i] && b === v)), 'fl-out'));
        say(msg, `Not yet: the path ${p.map(v => vName(g, v)).join('-')} (orange) still leads from ${who()[0]} to ${who()[1]}.`, 'fail'); return;
      }
      if (R.length > min.length) { shake(btn); say(msg, `No path is left, but you removed ${R.length} edges. Fewer are enough.`, 'fail'); return; }
      say(msg, `Right: no path is left, and ${R.length} is the minimum. It is the maximum flow when every edge has capacity 1${g.from.length > 1 ? ' and s, t are joined to the monkeys and bananas with capacity ∞' : ''}.`, 'ok');
    }
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Check', 'primary', check), makeBtn('Restart', null, start));
    if (keys.length < 2) q('c').querySelector('select').closest('label').hidden = true;
    start();
  }

  /* 11L52: build vertex-disjoint s-t paths, vertex by vertex */
  function disjointPick(host, keys) {
    const { q, msg } = exBox(host, 'Try it: vertex-disjoint paths', 'Click the vertices of a path from s to t, one by one. Then start another path that shares no inner vertex with it. Find as many as you can.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div><p class="strip-name">Your paths</p><div class="kr-list" data-list></div>');
    const box = host.querySelector('.ex-graph'), g = G[keys[0]];
    let paths, p, view;
    const on = path => path.slice(1).map((v, i) => g.edges.findIndex(([a, b]) => a === path[i] && b === v));
    const paint = () => {
      view.show(null, { ...st11(paths.flatMap(on), 'fl-path'), ...st11(on(p), 'fl-new') }, { ...st11(paths.flatMap(x => x.slice(1, -1)), 'g3'), ...st11(p, 'ready'), [p[p.length - 1]]: 'cur' });
      q('list').innerHTML = paths.map(x => `<span class="seq-chip" data-state="take">${x.join('-')}</span>`).join('') || '<span class="tv-none">none yet</span>';
    };
    function start() { paths = []; p = ['s']; view = FlowView.network(box, g); paint(); say(msg, 'The path starts at s. Click its next vertex.'); }
    box.addEventListener('click', e => {
      const nd = e.target.closest('.node'); if (!nd) return;
      const v = nd.dataset.id, u = p[p.length - 1], owner = paths.find(x => x.slice(1, -1).includes(v));
      if (p.includes(v)) { shake(nd); say(msg, `${v} is already on this path. Use Undo to go back.`, 'fail'); return; }
      if (!g.edges.some(([a, b]) => a === u && b === v)) { shake(nd); say(msg, `G has no edge (${u},${v}).`, 'fail'); return; }
      if (owner) { shake(nd); say(msg, `${v} is already an inner vertex of ${owner.join('-')}, so the two paths would not be vertex-disjoint.`, 'fail'); return; }
      if (v === 't' && u === 's' && paths.some(x => x.length === 2)) { shake(nd); say(msg, 'You already have this path.', 'fail'); return; }
      p.push(v);
      if (v === 't') { const done = p; paths.push(done); p = ['s']; paint(); say(msg, `The path ${done.join('-')} is complete: ${paths.length} so far. Start another one from s, or press "No more paths fit".`, 'ok'); return; }
      paint(); pop(nd); say(msg, `${v} joined the path: ${p.join('-')}. Click the next vertex.`);
    });
    function stop(btn) {
      const best = L.disjointBrute(g.edges), n = paths.length;
      if (n === best.length) { say(msg, `Right: ${n} is the maximal number of vertex-disjoint paths in this graph.`, 'ok'); return; }
      shake(btn); say(msg, `This graph has ${best.length} vertex-disjoint paths, and you have ${n}. ${n ? 'Your choice of paths may block the others: delete one and try again.' : 'Click the vertices of a first path.'}`, 'fail');
    }
    q('c').append(makeBtn('No more paths fit', 'primary', stop),
      makeBtn('Undo', null, b => { if (p.length > 1) { const v = p.pop(); paint(); say(msg, `${v} is off the path. It is now ${p.join('-')}.`); } else if (paths.length) { const x = paths.pop(); paint(); say(msg, `The path ${x.join('-')} is deleted. Its vertices are free again.`); } else { shake(b); say(msg, 'There is nothing to undo.', 'fail'); } }),
      makeBtn('Restart', null, start));
    start();
  }

  /* 11R6–11R10: round the capacities up to a multiple of k and compare the two maximum flows */
  function roundCaps(host, keys) {
    const { q, msg } = exBox(host, 'Try it: round the capacities up', 'Choose a network and k. Every capacity is rounded up to a multiple of k. Give the maximum flow before (F) and after (F′).',
      '<div class="ex-controls" data-c></div><div class="fl-pair"><div><p class="strip-name">Before: c</p><div class="ex-graph" data-one></div></div><div><p class="strip-name">After: c′</p><div class="ex-graph" data-two></div></div></div><div class="ex-controls" data-act></div>');
    let key = keys[0], k = 3, g, one, two, caps;
    const best = c => L.fordFulkerson(idsOf(g), g.edges, c, { rule: 'bfs' });
    const paint = (a, b) => { one.show(null, a ? st11(a, 'fl-out') : {}); two.show(null, b ? st11(b, 'fl-out') : {}, {}, caps); };
    function start() {
      g = G[key]; caps = g.weights.map(c => L.roundUpTo(c, k)); one = FlowView.network(q('one'), g); two = FlowView.network(q('two'), g); fIn.set(''); gIn.set(''); paint();
      const ch = g.edges.map((e, i) => i).filter(i => caps[i] !== g.weights[i]); ch.forEach(two.pop);
      say(msg, `k = ${k}: ${ch.length ? ch.map(i => `c${eName(g, i)}: ${g.weights[i]} → ${caps[i]}`).join(', ') : 'no capacity changes, because all of them are already multiples of k'}. What are F and F′?`);
    }
    function check(btn) {
      const a = best(g.weights), b = best(caps), x = fIn.get(), y = gIn.get();
      if (x == null || y == null) { shake(btn); say(msg, 'Fill in both F and F′.', 'fail'); return; }
      const ca = L.stCut(g.edges, g.weights, a.f, a.S), cb = L.stCut(g.edges, caps, b.f, b.S), bad = [x !== a.value && `F is not ${x}`, y !== b.value && `F′ is not ${y}`].filter(Boolean);
      paint(ca.out, cb.out);
      if (bad.length) { shake(btn); say(msg, `Not yet: ${bad.join(', and ')}. A minimum cut of each network is orange: add up its capacities.`, 'fail'); return; }
      const all = g.weights.every(c => c % k === 0), total = l => (l.length > 1 ? `${l.join(' + ')} = ${l.reduce((m, c) => m + c, 0)}` : l[0]);
      say(msg, `Right: F = ${total(ca.out.map(i => g.weights[i]))} and F′ = ${total(cb.out.map(i => caps[i]))}, a multiple of ${k}. ${a.value !== b.value ? 'Here F ≠ F′.' : all ? 'F = F′, and here all the capacities were multiples of k.' : 'F = F′, although not all the capacities were multiples of k: a counterexample to claim 2.'}`, 'ok');
    }
    const go = () => check(btn), fIn = numField('F =', go), gIn = numField('F′ =', go), btn = makeBtn('Check', 'primary', check);
    const sel = document.createElement('label'); sel.className = 'algo-field'; sel.innerHTML = `k <select>${[2, 3, 4, 5].map(x => `<option${x === k ? ' selected' : ''}>${x}</option>`).join('')}</select>`;
    sel.querySelector('select').addEventListener('change', e => { k = +e.target.value; start(); });
    q('c').append(presetSelect(keys, x => { key = x; start(); }), sel);
    q('act').append(fIn.el, gIn.el, btn);
    start();
  }

  /* 11R14–11R18: mark the upward critical edges */
  function criticalPick(host, keys) {
    const { q, msg } = exBox(host, 'Try it: which edges are upward critical?', 'The network carries a maximum flow. Click the edges that are upward critical (orange), then press Check. There may be none.',
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div>');
    const box = host.querySelector('.ex-graph');
    let key = keys[0], g, ids, u, pick, view, r;
    const paint = nodesOn => view.show(u.run.f, st11(pick, 'fl-out'), nodesOn || {});
    function start() { g = G[key]; ids = idsOf(g); u = L.upwardCritical(ids, g.edges, g.weights); r = L.raiseEach(ids, g.edges, g.weights); pick = []; view = FlowView.network(box, g); paint(); say(msg, `${g.title}, with a maximum flow of value ${r.base}. Which edges are upward critical?`); }
    box.addEventListener('click', e => {
      const eg = e.target.closest('.edge'); if (!eg) return;
      const k = +eg.dataset.id.slice(1), was = pick.includes(k);
      pick = was ? pick.filter(x => x !== k) : [...pick, k]; paint(); view.pop(k);
      say(msg, `${eName(g, k)} is ${was ? 'no longer marked' : 'marked'}. Its flow is ${u.run.f[k]} of ${g.weights[k]}.`);
    });
    function check(btn) {
      const extra = pick.filter(k => !u.critical.includes(k)), miss = u.critical.filter(k => !pick.includes(k));
      if (extra.length) { const k = extra[0]; shake(btn); view.pop(k); say(msg, `${eName(g, k)} is not upward critical: with capacity ${g.weights[k] + 1} the maximum flow is still ${r.base}. ${u.run.f[k] < g.weights[k] ? 'It is not even full.' : 'It is full, but another full edge blocks the way too.'}`, 'fail'); return; }
      if (miss.length) { shake(btn); say(msg, `${pick.length ? 'What you marked is right, but an edge is missing' : 'This network does have an upward critical edge'}. Look for a full edge (u,v) such that s reaches u and v reaches t in the residual graph.`, 'fail'); return; }
      paint({ ...st11(u.S, 'g3'), ...st11(u.T, 'g4') });
      say(msg, u.critical.length ? `Right: ${eList(g, u.critical)}. Raising any one of them by 1 raises the maximum flow to ${r.base + 1}. S is green and T is yellow.` : 'Right: no edge is upward critical. Raising one edge alone never helps here. S is green and T is yellow, and no edge goes from S to T.', 'ok');
    }
    q('c').append(presetSelect(keys, k => { key = k; start(); }), makeBtn('Check', 'primary', check), makeBtn('Restart', null, start));
    start();
  }

  /* 11R27: where can a new monkey be placed so that the answer stays the same? */
  function monkeyPlace(host) {
    const g = G['11R21'], ids = idsOf(g), m = L.monkeySpots(ids, g.edges, g.from, g.to);
    const { q, msg } = exBox(host, 'Try it: place a new monkey', `The answer to question 1 is ${m.value}. Click a vertex where a new monkey does not change it. Each vertex is tried alone. When you have found them all, say so.`,
      '<div class="ex-controls" data-c></div><div class="ex-graph"></div>');
    const view = FlowView.network(host.querySelector('.ex-graph'), g), base = { ...st11(g.from, 'g2'), ...st11(g.to, 'g4') };
    let good, bad;
    const paint = (edgesOn = []) => view.show(null, st11(edgesOn, 'gone'), { ...base, ...st11(good, 'g3'), ...st11(bad, 'bad') });
    function start() { good = []; bad = []; paint(); say(msg, 'Monkeys are at M₁, M₂ and bananas at B₁, B₂, B₃. Click one of the other vertices.'); }
    host.querySelector('.ex-graph').addEventListener('click', e => {
      const nd = e.target.closest('.node'); if (!nd) return;
      const v = nd.dataset.id;
      if (g.from.includes(v) || g.to.includes(v)) { shake(nd); say(msg, `${vName(g, v)} already has a ${g.from.includes(v) ? 'monkey' : 'banana'}.`, 'fail'); return; }
      const cut = L.separateBrute(g.edges, [...g.from, v], g.to);
      if (m.spots.includes(v)) { if (!good.includes(v)) good.push(v); paint(cut); pop(nd); say(msg, `Right: with a monkey at ${v}, removing ${eList(g, cut)} (dashed) is enough. Still ${cut.length}.`, 'ok'); return; }
      if (!bad.includes(v)) bad.push(v); paint(cut); shake(nd);
      say(msg, `Not ${v}: with a monkey there, ${cut.length} edges must be removed, for example ${eList(g, cut)} (dashed). ${v} reaches t in the last residual graph.`, 'fail');
    });
    q('c').append(makeBtn('That is all of them', 'primary', b => {
      const miss = m.spots.length - good.length; paint();
      if (miss) { shake(b); say(msg, `Not yet: ${miss} more ${miss === 1 ? 'vertex' : 'vertices'} would work.`, 'fail'); return; }
      say(msg, `Right: ${m.spots.join(', ')}. This is V ∖ (M ∪ B ∪ T).`, 'ok');
    }), makeBtn('Restart', null, start));
    start();
  }

  const whichTreeEx1 = host => whichTree(host, 'ex1');
  const whichTreeEx7 = host => whichTree(host, 'ex7');

  return { order, byHand, handshake, represent, twoColor, components, eulerClassify, eulerTrace, deBruijnTrace, deBruijnBuild, eulerOrHamilton, gvMulti, graphs: G, treeQuestions,
    minimalTree, buildSpanning, dfsByHand, identifyTrees, findRoots, countSpanning, whichTreeEx1, whichTreeEx7, childrenOfV, completeGraph, backEdges, cutVertex,
    bfsByHand, labelDistances, weightedPath, relaxTool, evenPaths,
    spByHand, shiftFix, bfOrder, spClaims,
    bfTable, spEdgeCount, fwByHand, fwClaims, taxPath, fwWeights,
    graphFigure, dfsBfsLabels, eulerHam, treeOrigin, edgeBudget, deBruijnCount, treeCount,
    bipartiteSums, topoTree, cayleyDecode, bipLeaves, flipEdge, eulerBfsBuild, upgradePick,
    graphConditions, sparseBfs, fwFirstDrop, roundPaths, happyRoot,
    piTie, removeForTopo, eulerAddDirected, negFromSource, sinkhole, deBruijnStrong,
    spEveryOrSome, activityPick, supermarketPair, coinChange, jobOrder, vertexCoverPick, bfsEveryTree, bfsDfsSame, antRace,
    huffmanBuild, huffmanBuildR, treeWalk, huffmanVerdict, fin22Table, blueRedPick, kruskalPick, kruskalPickR,
    dufByHand, mazeByHand, yellowPick, kruskalFind, primPick, bestEdgeArray, cheapPath, maxEdgeCount, orderRun,
    kruskalFindL: h => kruskalFind(h, ['9L8']), kruskalFindR: h => kruskalFind(h, ['9R7', '9L8']), primPickL: h => primPick(h, ['9L8']), primPickR: h => primPick(h, ['9R7', '9L8']),
    mstProperty, sameAlphaCount, bestEdgeArrayL: h => bestEdgeArray(h, ['9L8', '9R7']), cheapPathL: h => cheapPath(h, ['9R7', '9L8']), maxEdgeCountL: h => maxEdgeCount(h, ['9L8', '9R7', '8L38']), orderForTree, maxTree, weightOrder,
    flowLegal, cutPick, residualBuild, ffByHand, edgeInSomeMst,
    flowLegalL: h => flowLegal(h, ['10L14', '10L18']), cutPickL: h => cutPick(h, ['10L18', '10L14']), cutPickR: h => cutPick(h, ['10R27', '10R26']),
    residualBuildL: h => residualBuild(h, resL), residualBuildR: h => residualBuild(h, resR),
    ffByHandL: h => ffByHand(h, ['10L36', '10L30']), matchPick, separatePick, disjointPick, roundCaps, criticalPick, monkeyPlace,
    ffByHandL11: h => ffByHand(h, ['11L8']), matchPickG: h => matchPick(h, ['11L31']), matchPickB: h => matchPick(h, ['11L34', '11L35']), separateUV: h => separatePick(h, ['11L48']), separateMB: h => separatePick(h, ['11R21']),
    disjointPickL: h => disjointPick(h, ['11L52']), roundCapsR: h => roundCaps(h, ['11R10', '11L8']), criticalPickR: h => criticalPick(h, ['11R18', '11R15', '11L8']),
    ffByHandR: h => ffByHand(h, ['10R42', '10R22']), edgeInSomeMstR: h => edgeInSomeMst(h, ['9R7', '9L8']) };
})();
