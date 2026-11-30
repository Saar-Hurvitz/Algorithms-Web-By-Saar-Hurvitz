/* ==========================================================================
   Past exam: midterm, 19.1.24 (Exams/MidTermExams/mid23sol.pdf).
   Data only: js/exam.js turns it into the page. The stems and the official
   solutions (blue in the PDF, in English) are copied word for word. Every
   question is open. `explain` and `notes` are the site's, tagged {{added}}.
   Every official answer is checked against what its visualization computes:
   tools/checks/exam-mid23.js.
   ========================================================================== */
(function () {
  const A = window.Algorithms, P = A.ssspPreset;
  const G = window.Exercises.graphs;
  const box = { width: 500, height: 290 };

  /* Animation presets for this exam only, so the weekly pages never list them */
  /* 1.2: the official graph; two orders of a's list (the others alphabetical) */
  const g12 = G['2023E12'];
  const lists12 = first => ({ a: first, b: ['a', 'e'], c: ['a'], d: ['a', 'e'], e: ['a', 'b', 'd'] });
  A.dfs.presets.x23a = Object.assign({ title: 'The official graph, a lists c first', undirected: true, nodes: g12.nodes, adj: lists12(['c', 'b', 'd', 'e']), start: 'a' }, box);
  A.dfs.presets.x23b = Object.assign({ title: 'The official graph, a lists d first', undirected: true, nodes: g12.nodes, adj: lists12(['d', 'b', 'c', 'e']), start: 'a' }, box);
  /* 1.3: the added graph, with its lists */
  const g13 = G['2023E13'];
  A.bfs.presets.x23 = Object.assign({ title: g13.title, undirected: true, nodes: g13.nodes, adj: g13.lists, start: 'b' }, box);
  /* 2.1: the exam's weighted graph */
  A.dijkstra.presets.x23a = P('2023E2');
  /* 2.2: DFS(D), then the rest in the order A, B, C, D, S; lists in lexicographic order */
  const g2 = G['2023E2'];
  A.dfsDirected.presets.x23 = Object.assign({ title: 'The exam\'s graph: DFS(D), then A, B, C, S', undirected: false, nodes: g2.nodes,
    adj: Object.fromEntries(g2.nodes.map(([v]) => [v, g2.edges.filter(([a]) => a === v).map(([, b]) => b).sort()])), order: ['D', 'A', 'B', 'C', 'S'] }, box);
  /* 3: Dijkstra on G′ from s0 */
  A.dijkstra.presets.x23b = Object.assign(P('2023E3′'), { height: 340 });

  const en = s => `<span class="en" dir="ltr" lang="en">${s}</span>`;
  const ltr = s => `<span class="exam-ltr">${s}</span>`;
  /* 2.1: the table, as the solution fills it (the rows' labels are the exam's, the values the solution's) */
  const T21 = [
    ['אתחול v.d', ['0', '∞', '∞', '∞', '∞']],
    ['ערך v.d אחרי שצומת _S_ יצא מהתור', ['0', '4', '8', '∞', '∞']],
    ['ערך v.d אחרי שצומת _A_ יצא מהתור', ['0', '4', '6', '12', '∞']],
    ['ערך v.d אחרי שצומת _B_ יצא מהתור', ['0', '4', '6', '12', '8']],
    ['ערך v.d אחרי שצומת _D_ יצא מהתור', ['0', '4', '6', '10', '8']],
    ['ערך v.d אחרי שצומת _C_ יצא מהתור', ['0', '4', '6', '10', '8']],
    ['ערך v.π (v.parent) בסיום הריצה', ['null', 'S', 'A', 'D', 'B']],
  ];
  const table21 = `<table class="model exam-table" dir="ltr"><thead><tr>${['S', 'A', 'B', 'C', 'D'].map(v => `<th>${v}</th>`).join('')}<th dir="rtl"></th></tr></thead><tbody>${
    T21.map(([label, vals]) => `<tr>${vals.map(x => `<td>${x}</td>`).join('')}<th dir="rtl">${label.replace(/_([A-Z])_/, '<u>$1</u>')}</th></tr>`).join('')}</tbody></table>`;

  window.EXAM = {
    id: 'mid23',
    pdf: 'Exams/MidTermExams/mid23sol.pdf',
    title: 'בוחן אמצע סמסטר, 19.1.24',
    deck: '2023E',
    deckInfo: { name: 'בוחן 19.1.24', kind: 'בוחן', unit: 'עמוד', of: 'מתוך', count: 6, path: '../../assets/exams/mid23/P-', wide: false },
    parts: [
      { id: 'A', kind: 'mixed', title: 'שאלה 1', sub: '24 = 3·8 נקודות',
        note: 'בכל אחד מהסעיפים הבאים נתונים תנאים עבור גרף G=(V,E) מעל V={a,b,c,d,e}. עליכם לצייר גרף שכל התנאים הנתונים מתקיימים עבורו (יחד), או להסביר מדוע לא קיים גרף כזה. אם הגרף קיים, הסבירו בקצרה מדוע הגרף שציירתם מקיים את התנאים. יתכן שיש יותר מגרף אחד המקיים את התנאים, במקרה זה יש לתאר גרף אחד בלבד.' },
      { id: 'B', kind: 'mixed', title: 'שאלה 2', sub: '28 נקודות' },
      { id: 'C', kind: 'mixed', title: 'שאלה 3', sub: '28 נקודות' },
      { id: 'D', kind: 'mixed', title: 'שאלה 4', sub: '20 נקודות' },
    ],
    questions: [
      /* ---------------- Question 1 ---------------- */
      { id: 'x23-11', part: 'A', title: 'גרף מכוון שבו כל צומת הוא שורש, בלי מעגל המילטון', page: '2023E1', open: true,
        stem: String.raw`<p>♣ 1.1 א. G גרף [[simple-digraph|פשוט ומכוון]].<br>ב. כל אחד מצמתי G הוא [[root|שורש]].<br>ג. אין ב-G [[hamiltonian-cycle|מעגל המילטון]].</p>`,
        solution: '<div class="ex-mount" data-lazy-ex="graphFigure" data-graph="2023E11"></div>'
          + en('The cycle e-a-c-b-a-d-e implies that every node is a root.')
          + en('There is no Hamiltonian cycle since node a is visited more than once in every path that visit all nodes'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ "every path that visit all nodes" נכון רק למעגלים</span><p>יש בגרף [[hamiltonian-path|מסלולי המילטון]], והם עוברים ב-$a$ פעם אחת: $c \to b \to a \to d \to e$ ו-$d \to e \to a \to c \to b$ (מחושב: אלה השניים היחידים). מה שנכון הוא ש==כל מעגל== שעובר בכל הצמתים עובר ב-$a$ פעמיים, ולכן אין מעגל המילטון. {{added}}</p></aside>`,
        explain: String.raw`<p>המעגל $e - a - c - b - a - d - e$ עובר בכל הצמתים, ולכן מכל צומת יש מסלול לכל צומת אחר: כל צומת הוא שורש. ==למה אין מעגל המילטון:== אל $\{b,c\}$ נכנסת רק הקשת $a \to c$ וממנו יוצאת רק $b \to a$, ואל $\{d,e\}$ נכנסת רק $a \to d$ וממנו יוצאת רק $e \to a$. מעגל שעובר בכל הצמתים צריך להיכנס לשתי הקבוצות ולצאת מהן, ולכן הוא עובר ב-$a$ פעמיים. בהדמיה הראשונה לוחצים על צומת ורואים לאן הוא מגיע. בשנייה בונים גרף משלכם, והתנאים של הסעיף נבדקים עליו. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="findRoots" data-graphs="2023E11"></div><div class="ex-mount" data-lazy-ex="graphConditions" data-q="11"></div>',
        taught: ['simple-directed', 'w3-directed-tree', 'w3-r-find-roots', 'w2-hamilton'] },

      { id: 'x23-12', part: 'A', title: '6 קשתות, out-degree(a)=2 בכל ריצת DFS(a), ומסלול אוילר שאינו מעגל', page: '2023E2', open: true,
        stem: String.raw`<p>♣ 1.2 א. G גרף [[simple-graph|פשוט]] ולא מכוון.<br>ב. ב-G יש 6 קשתות.<br>ג. בכל ריצה של [[dfs|DFS]](a), ב[[spanning-tree|עץ הפורש]] המכוון המתקבל ${ltr('[[out-degree]](a)=2')}.<br>ד. יש ב-G [[euler-path|מסלול אוילר]] שאינו [[euler-cycle|מעגל]].</p>`,
        solution: '<div class="ex-mount" data-lazy-ex="graphFigure" data-graph="2023E12"></div>'
          + en('a has degree 2 in every run of DFS because the only path from c to the rest of the graph passes in a. The other nodes (b,d,e} are connected.')
          + en('The graph is connected, only c and e have an odd degree.'),
        explain: String.raw`<p>כש-DFS(a) בוחר את השכן הראשון מבין $b$, $d$, $e$, הוא מגיע ממנו לשני האחרים בלי לעבור ב-$a$ (הם מחוברים: $b - e - d$; זה מה ש"connected" בפתרון אומר). לכן רק אחד מהם הוא בן של $a$. $c$ מחובר רק ל-$a$, ולכן הוא תמיד בן של $a$. כך ל-$a$ יש ==בדיוק שני בנים בכל סדר של הרשימות== (נבדק על כל הסדרים). הדרגות הן $a = 4$, $b = 2$, $c = 1$, $d = 2$, $e = 3$, והגרף [[connected|קשיר]], ולכן יש מסלול אוילר מ-$c$ ל-$e$, ואין מעגל אוילר. בהנפשה, שתי ריצות עם סדר אחר ברשימה של $a$. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dfs" data-presets="x23a,x23b" data-preset="x23a"></div><div class="ex-mount" data-lazy-ex="graphConditions" data-q="12"></div>',
        taught: ['w3-dfs', 'w3-r-ex2', 'w2-euler-def', 'w2-path-condition'] },

      { id: 'x23-13', part: 'A', title: 'deg(b)=2, עץ BFS(b) עם שני עלים, ואין מסלול המילטון', page: '2023E2', open: true,
        stem: String.raw`<p>♣ 1.3 א. G גרף פשוט, [[connected|קשיר]], ולא מכוון<br>ב. ${ltr('[[degree]](b)=2')}<br>ג. קיימת ריצה של [[bfs|BFS]](b) שנותנת עץ פורש מכוון בעל שני [[leaf|עלים]] (צמתים בעלי ${ltr('out-degree=0')})<br>ד. אין ב-G [[hamiltonian-path|מסלול המילטון]]</p>`,
        solution: en('No such graph exists.')
          + en('The only tree with two leaves is a tree whose underlying undirected graph is a path. This path is a Hamiltonian path in G, therefore, condition d is not valid.'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ "The only tree with two leaves" נכון כאן רק בגלל degree(b)=2</span><p>בעץ מכוון עלה הוא צומת עם out-degree 0, והשורש אינו עלה אם יש לו בן. לכן עץ עם שני עלים יכול להתפצל ==בצומת שאינו השורש==. בגרף שהוא העץ $b - c$, $c - d$, $c - e$, $d - a$, הריצה BFS(b) נותנת עץ שהעלים שלו הם $a$ ו-$e$, וב-$c$ העץ מתפצל, כך שהוא אינו מסלול. את הטענה מציל תנאי ב: ב-BFS(b) שני השכנים של $b$ הם בנים שלו, ולכן הפיצול היחיד הוא ב-$b$, והעץ הוא מסלול. {{added}}</p></aside>`,
        explain: String.raw`<p>ב-BFS(b) הצומת $b$ מסמן את שני השכנים שלו, ולכן יש לו שני בנים. עץ עם שני עלים מתפצל רק פעם אחת, וכאן הפיצול הוא ב-$b$. כלומר העץ הוא שני מסלולים שיוצאים מ-$b$, ויחד הם מסלול אחד שעובר בכל הצמתים, מסלול המילטון ב-G. נבדק על כל 1024 הגרפים הפשוטים על 5 הצמתים: 216 מהם מקיימים את א–ג, ולכולם יש מסלול המילטון. בהנפשה, גרף לדוגמה שמקיים את א–ג, והעץ שלו הוא המסלול $c - a - b - d - e$. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="bfs" data-presets="x23" data-preset="x23"></div><div class="ex-mount" data-lazy-ex="graphConditions" data-q="13"></div>',
        taught: ['w4-bfs', 'w4-bfs-tree', 'w3-directed-tree', 'w2-hamilton'] },

      /* ---------------- Question 2 ---------------- */
      { id: 'x23-21', part: 'B', title: 'טבלת Dijkstra', page: '2023E3', open: true,
        stem: String.raw`<p>נתון הגרף G שבאיור</p>
<div class="ex-mount" data-ex="graphFigure" data-graph="2023E2"></div>
<p>♣ 2.1 (10 נק') הריצו את אלגוריתם <strong>[[dijkstra|Dijkstra]]</strong> למציאת מסלולים קצרים ביותר על הגרף G מצומת מקור s. מלאו את הטבלה. יש למלא את השורות כך שיתאימו לסדר יציאת הצמתים מתור העדיפויות. יש להשלים את הסדר הזה בעמודה השמאלית. שימו לב שהשורה האחרונה בטבלה מתייחסת לשדה ה-[[predecessor]].</p>`,
        solution: table21,
        explain: String.raw`<p>בכל שורה יוצא מהתור הצומת עם ה-$v.d$ הקטן ביותר מבין אלה שעוד לא יצאו, ומבצע [[relax]] על הקשתות שיוצאות ממנו. $B.d$ יורד מ-8 ל-6 כש-$A$ יוצא (המסלול $S - A - B$), ו-$C.d$ יורד מ-12 ל-10 כש-$D$ יוצא (המסלול $S - A - B - D - C$). הקשת $D \to A$ לא משנה דבר, כי $8 + 5 > 4$. בהנפשה, האלגוריתם על הגרף של המבחן. בהדמיה שאחריה, אתם בוחרים איזה צומת יוצא. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dijkstra" data-presets="x23a" data-preset="x23a" data-modes="pq"></div><div class="ex-mount" data-lazy-ex="spByHand" data-graphs="2023E2"></div>',
        taught: ['w5-dijkstra', 'w5-sp-hand'] },

      { id: 'x23-22', part: 'B', title: 'היער הפורש של DFS(D)', page: '2023E4', open: true,
        stem: String.raw`<p>♣ 2.2 (6 נק') מריצים <strong>[[dfs|DFS]](D)</strong> על הגרף המכוון G שנתון באיור בעמוד הקודם.</p>
<p>ציירו את [[dfs-forest|היער הפורש]] המכוון המתקבל.</p>
<p>הניחו שהצמתים מופיעים במבנה הנתונים על פי סדר לקסיקוגרפי (A,B,C,D,S).</p>
<p>אין צורך להסביר את תשובתכם.</p>`,
        solution: '<div class="ex-mount" data-lazy-ex="graphFigure" data-graph="2023E22"></div>',
        explain: String.raw`<p>DFS(D) עובר ל-$A$ (לפני $C$, בסדר הלקסיקוגרפי), ומ-$A$ ל-$B$. השכן היחיד של $B$, $D$, כבר מסומן, ולכן חוזרים ל-$A$ וממשיכים ל-$C$. כשחוזרים ל-$D$, גם $C$ כבר מסומן. כך נבנה העץ הראשון. $S$ לא נגיש מ-$D$ (אין קשת שנכנסת ל-$S$), ולכן הלולאה החיצונית מתחילה ממנו עץ חדש. בעץ הזה אין קשתות, כי $A$ ו-$B$ כבר מסומנים. בהנפשה, הריצה על הגרף של המבחן. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dfsDirected" data-presets="x23" data-preset="x23"></div>',
        taught: ['w4-r-dfs'] },

      { id: 'x23-23', part: 'B', title: 'חמישה צמתים בדרגה |V|/3: איזה מבנה נתונים ל-BFS?', page: '2023E4', open: true,
        stem: String.raw`<p><strong>השאלות הבאות הן כלליות ואינן מתייחסות לגרף G שבאיור.</strong></p>
<p>♣ 2.3 (6 נק') נתון גרף לא מכוון ${ltr('G=(V,E)')} שבו ${ltr('|V|>1000')}, לחמישה צמתים יש דרגה ${ltr('|V|/3')} ולכל שאר הצמתים דרגה נמוכה מ-10.</p>
<p>באיזה מבנה נתונים כדאי לשמור את הגרף אם מעוניינים להריץ עליו [[bfs|BFS]]? נמקו את תשובתכם.</p>`,
        solution: en('The graph should be stored using adjacency list, because it is sparse.')
          + en('Formally, |E| ≤ 5|V|/3+ 10(|V|-5) = O(|V|)'),
        explain: String.raw`<p>לפי [[handshaking|משפט לחיצות הידיים]], $2|E|$ הוא סכום הדרגות, והוא לכל היותר $5 \cdot |V|/3 + 10(|V|-5)$. לכן החסם בפתרון נכון, ו-$|E|$ אפילו קטן ממנו פי 2. בכל מקרה $|E| = O(|V|)$, והגרף [[sparse-graph|דליל]]. עם [[adjacency-list|רשימות שכנויות]] BFS רץ ב-$O(|V|+|E|) = O(|V|)$. עם [[adjacency-matrix|מטריצת שכנויות]], לכל צומת שיוצא מהתור עוברים על שורה שלמה, כלומר $\Theta(|V|^2)$, וגם הזיכרון הוא $|V|^2$. בהדמיה, גרף לדוגמה שמקיים את התנאים, בכמה גדלים של $|V|$. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="sparseBfs"></div>',
        taught: ['adjacency-list', 'adjacency-matrix', 'handshaking', 'w4-bfs-complexity', 'w3-ds-choice'] },

      { id: 'x23-24', part: 'B', title: 'Floyd-Warshall על DAG ממוין: ה-k הראשון שבו δ(7,13) יורד', page: '2023E4', open: true,
        stem: String.raw`<p>♣ 2.4 (6 נק') מריצים את אלגוריתם [[floyd-warshall|פלויד-וורשל]] על גרף חסר מעגלים מכוונים ([[dag|DAG]]) בעל ${ltr('n>13')} צמתים. ידוע שהסדרה (משמאל לימין) ${ltr('1,2,..,n')} מהווה [[topo-sort|מיון טופולוגי]] של הגרף.</p>
<p>מהו ה-k החיובי המינימלי עבורו יתכן ש- $\delta^k(7,13) < \delta^{k-1}(7,13)$? נמקו את תשובתכם.</p>`,
        solution: en('The minimal such k is 8.')
          + en('The toposort implies that no path from 7 to 13 can pass in nodes {1..6}.')
          + en('k=8 is possible if the path 7-8-13 exists and is cheaper than the edge (7,13)  (or if there is no edge (7,13).'),
        explain: String.raw`<p>ב-[[delta-k|$\delta^k(7,13)$]] מותר לעבור רק בצמתים $1, \dots, k$. במיון טופולוגי כל קשת הולכת ממספר קטן למספר גדול, ולכן מסלול מ-7 ל-13 עובר רק בצמתים 8 עד 12. עד $k = 7$ אף צומת כזה עוד לא מותר, ולכן $\delta^0(7,13) = \delta^1(7,13) = \dots = \delta^7(7,13)$: המשקל של הקשת $(7,13)$, או $\infty$. ב-$k = 8$ נוסף המסלול $7 - 8 - 13$, וזו הפעם הראשונה שהערך יכול לרדת. בהדמיה מקדמים את $k$ על DAG לדוגמה עם 14 צמתים. בגרף השלישי אין את הקשת $(8,13)$, והירידה הראשונה היא ב-$k = 9$: 8 הוא ה-$k$ המינימלי ש==יתכן==, לא בכל גרף. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="fwFirstDrop"></div>',
        taught: ['w6-delta', 'w6-fw', 'topological-sort'] },

      /* ---------------- Question 3 ---------------- */
      { id: 'x23-3', part: 'C', title: 'מחיר הקשת האחרונה מעוגל לכפולה של 8: שני עותקים ו-Dijkstra', page: '2023E5', open: true,
        stem: String.raw`<p>♣ שאלה 3 (28 נק')</p>
<p>נתון גרף מכוון ${ltr('G=(V,E)')} עם משקלים חיוביים על הקשתות, הגרף מתאר רשת תקשורת והמשקלים מתאימים למחיר העברת הודעה בקו התקשורת המתאים לקשת. כדי להגדיל את רווחיות הרשת, הוחלט שבכל מסלול יעוגל מחיר <strong>הקשת האחרונה</strong> לכפולה הבאה של 8, כלומר, אם משקל קשת הוא $w(e)$, אז מחיר המעבר בה, <strong>במסלול שבו היא אחרונה,</strong> הוא $8\cdot\lceil w(e)/8\rceil$.</p>
<div class="ex-mount" data-ex="graphFigure" data-graph="2023E3"></div>
<p>לדוגמה, בגרף שבאיור, מחיר המסלול s-a הוא 16, מחיר המסלול s-b הוא 8, מחיר המסלול s-a-t הוא ${ltr('9+16=25')}, ומחיר המסלול s-b-t הוא ${ltr('2+24=26')}.</p>
<p>נתון צומת ${ltr('s∈V')}. <strong>הציעו אלגוריתם יעיל</strong> המחשב, לכל צומת ${ltr('v∈V')}, את המחיר הזול ביותר של מסלול מ-s ל-v. למשל, בדוגמה, ${ltr('d(s,s)=0, d(s,a)=16, d(s,b)=8, d(s,t)=25')}</p>
<p>תארו את האלגוריתם במילים ובאופן פורמלי, הוכיחו את נכונותו (כיתבו את הטענה המרכזית והצדיקו אותה בפיסקה אחת), ציינו ונמקו את סיבוכיות הזמן.</p>`,
        solution: en(String.raw`<strong>Algorithm</strong>:<br>1. Build a new graph G’=(V’, E’), where V’=V<sub>0</sub> ∪V<sub>1</sub> (two copies of V). For any edge (v,u) of weight w(u,v) in G, include in E’ the edge (u0,v0) of weight w(u,v) and the egde (u0,v1) of weight $8\cdot\lceil w(u,v)/8\rceil$.<br>2. Run Dijkstra’s algorithm on G’ with s0 as the source.<br>3. For the node s, return 0, for any other v in V, return d(s0,v1).`)
          + en('<strong>Explanation</strong>: The first copy includes the original graph. The cost of edges to the second copy is their original cost rounded to the next multiple of 8. There are no edges in the second copy.')
          + en('<strong>Main claim</strong>: There is a path p=s-v<sub>1</sub>-v<sub>2</sub>-…-v<sub>k-1</sub>-v<sub>k</sub> from s to v<sub>k</sub> in G iff there is a path p\'=s<sub>0</sub>-v<sub>1,0</sub>-v<sub>2,0</sub>-…-v<sub>k-1,0</sub>-v<sub>k,1</sub> from s<sub>0</sub> to v<sub>k,1</sub> in G\'. The cost of p\' equals the cost of p + the added cost due to rounding of the last edge (v<sub>k-1</sub>,v<sub>k</sub>).')
          + en('In particular, the cheapest path from s<sub>0</sub> to v<sub>1</sub> corresponds to the cheapest path with rounded cost of the last edge.')
          + en('<strong>Complexity</strong>:<br>1. Building G’: Θ(2|E|+2|V|)= Θ(|E|+|V|).<br>2. Finding shortest path in the G’, assuming Dijkstra is applied with binary heap: Θ((|E’|+|V’|) log |V’|)= Θ((|E|+|V|) log |V|).<br>3. Output: O(|V|)')
          + en('All together: Θ((|E|+|V|) log |V|)'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ בצעד 1 הקשת נקראת (v,u) אבל משמשת כ-(u,v)</span><p>"For any edge (v,u) of weight w(u,v) in G, include in E’ the edge (u0,v0)": הקשת היא מ-$v$ ל-$u$, אבל המשקל והקשתות של $G'$ כתובים כאילו היא מ-$u$ ל-$v$. צריך לקרוא ==לכל קשת $(u,v)$==: הקשתות $(u_0,v_0)$ במשקל $w(u,v)$ ו-$(u_0,v_1)$ במשקל $8\cdot\lceil w(u,v)/8\rceil$. אחרת הקשתות בתוך $V_0$ הפוכות. כך ההדמיה בונה את $G'$. {{added}}</p></aside>`,
        explain: String.raw`<p>זו הטכניקה של [[graph-replication|עותקים של הגרף]], כמו ב<a href="#e-w6-gas">בעיית תחנות הדלק</a>: מסלול מ-$s_0$ ל-$v_1$ הולך ב-$V_0$ בקשתות במחיר המקורי, עובר ל-$V_1$ בקשת אחת, מעוגלת, ונעצר שם, כי מ-$V_1$ לא יוצאות קשתות. לכן הקשת המעוגלת היא תמיד האחרונה. $s$ מטופל לבד, כי $d(s_0,s_1)$ הוא מחיר של מסלול שחוזר ל-$s$ (כאן $\infty$), ולא 0. בהנפשה, Dijkstra על $G'$ של הדוגמה: $d(s_0,a_1) = 16$, $d(s_0,b_1) = 8$, $d(s_0,t_1) = 25$. בהדמיה שאחריה לוחצים על צומת $v$, ורואים לכל קשת $(u,v)$ את $d(s,u)$ ועוד המחיר המעוגל שלה. המינימום שווה ל-$d(s_0,v_1)$. השמות $s_0$, $v_1$ וכן הלאה הם של הפתרון. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dijkstra" data-presets="x23b" data-preset="x23b" data-modes="pq"></div><div class="ex-mount" data-lazy-ex="roundPaths"></div>',
        taught: ['w5-dijkstra', 'w6-copies', 'w6-gas', 'w5-dijkstra-time'] },

      /* ---------------- Question 4 ---------------- */
      { id: 'x23-4', part: 'D', title: 'הוכחה: לכל גרף שמח יש שורש', page: '2023E6', open: true,
        stem: String.raw`<p>♣ שאלה 4 (20 נק')</p>
<p>הגדרות:</p>
<ul><li>בהנתן גרף מכוון, צומת v הוא <u><strong>[[root|שורש]]</strong></u> אם קיים מסלול מכוון מ-v לכל צומת בגרף.</li>
<li>גרף מכוון הוא <u><strong>שמח</strong></u> אם לכל שני צמתים ${ltr('v<sub>1</sub>, v<sub>2</sub>')} קיים צומת v כך שיש מסלולים מכוונים מ-v ל-${ltr('v<sub>1</sub>')} וכן מ-v ל-${ltr('v<sub>2</sub>')} (ייתכן ש- ${ltr('v=v<sub>1</sub>')} או ${ltr('v=v<sub>2</sub>')}).</li></ul>
<p>השלימו את ההוכחה שבהמשך (לא יינתן ניקוד להוכחה בדרך אחרת):</p>
<p><strong>טענה</strong>: לכל גרף שמח בעל ${ltr('|V|>1')} צמתים יש שורש.</p>
<p><strong>הוכחה</strong>: נמספר את הצמתים ${ltr('v<sub>1</sub>,v<sub>2</sub>,...,v<sub>n</sub>')}. נוכיח באינדוקציה שלכל ${ltr('k ≥ 2')}, לקבוצת הצמתים ${ltr('{v<sub>1</sub>,v<sub>2</sub>,…,v<sub>k</sub>}')} יש צומת שממנו יש מסלול לכל צומת בקבוצה.</p>`,
        solution: en('Base case: k=2. Consider v<sub>1</sub> and v<sub>2</sub>. By definition of a happy graph they have common source.')
          + en('Step: By the induction hypothesis, the nodes v<sub>1</sub>…v<sub>k-1</sub> have a common source. Denote it v. By definition of a happy graph, the nodes v and v<sub>k</sub> have a common source u. The node u is a common source of v<sub>1</sub>…v<sub>k</sub>')
          + en('In particular, for k=n, all the graph has a root.'),
        explain: String.raw`<p>==למה $u$ מקור משותף של כולם:== מ-$u$ יש מסלול ל-$v$, ומ-$v$ יש מסלול לכל אחד מ-$v_1, \dots, v_{k-1}$. שרשור שני המסלולים נותן מסלול מ-$u$ לכל אחד מהם, ומ-$u$ יש גם מסלול ל-$v_k$. ב-$k = n$ הקבוצה היא כל הצמתים, ולכן הצומת שמגיע לכולם הוא [[root|שורש]]. בהדמיה, גרף שמח לדוגמה (לכל שני צמתים יש מקור משותף, מחושב). בכל צעד בוחרים מקור משותף $u$ של $v$ ושל $v_k$, ובסוף מגיעים לשורש היחיד, $v_6$, בכל סדרה של בחירות. השמות $v_1$ עד $v_6$ הם המספור של ההוכחה. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="happyRoot"></div>',
        taught: ['w3-directed-tree', 'w3-r-roots', 'w4-r-ex1'] },
    ],
  };
})();
