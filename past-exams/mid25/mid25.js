/* ==========================================================================
   Past exam: midterm, 5.12.25 (Exams/MidTermExams/mid25sol.pdf).
   Data only: js/exam.js turns it into the page. The stems, options and the
   official solutions (blue in the PDF, in English; the underlined option is the
   answer) are copied word for word. `explain` and `notes` are the site's, tagged
   {{added}}. Every answer is checked against what its visualization computes:
   tools/checks/exam-mid25.js.
   ========================================================================== */
(function () {
  const A = window.Algorithms, P = A.ssspPreset;
  const G = window.Exercises.graphs;
  const box = { width: 500, height: 290 };
  const listsOf = (g, sort) => Object.fromEntries(g.nodes.map(([v]) => [v, g.edges.filter(([a]) => a === v).map(([, b]) => b)]).map(([v, l]) => [v, sort ? l.sort() : l]));

  /* Animation presets for this exam only, so the weekly pages never list them */
  /* 1.1: the added graph; v lists a first, so v has one child */
  const g11 = G['2025E11'];
  A.dfs.presets.x25a = Object.assign({ title: g11.title, undirected: true, nodes: g11.nodes, adj: g11.lists, start: 'v' }, box);
  /* 1.3: G(2,4) from 011, lists in increasing lexicographic order (as the question says) */
  const g13 = G['2025E13'];
  A.dfsDirected.presets.x25a = Object.assign({ title: 'G₂,₄ from 011, lists in lexicographic order', undirected: false, nodes: g13.nodes, loops: g13.loops,
    adj: listsOf(g13, true), order: ['011', ...g13.nodes.map(n => n[0]).filter(v => v !== '011')] }, box);
  /* 1.4: v.π = u, w, u */
  A.bellmanFord.presets.x25a = Object.assign(P('2025E14'), { watch: 'v' });
  /* 2.2: DFS(D), then the rest with S first and then lexicographic; lists in lexicographic order */
  const g2 = G['2025E2'];
  A.dfsDirected.presets.x25b = Object.assign({ title: 'The exam\'s graph: DFS(D), then S, then A, B, C, E', undirected: false, nodes: g2.nodes,
    adj: listsOf(g2, true), order: ['D', 'S', 'A', 'B', 'C', 'E'] }, box);
  /* 2.3: the exam's weighted graph */
  A.dijkstra.presets.x25a = P('2025E23');
  /* 2.5: the added tournament, the solution's order and the order along the path */
  A.bellmanFord.presets.x25b = Object.assign(P('2025E25a'), { watch: 'v5' });
  A.bellmanFord.presets.x25c = Object.assign(P('2025E25b'), { watch: 'v5' });
  /* 3: Dijkstra on G′ from s₁ */
  A.dijkstra.presets.x25b = Object.assign(P('2025E3′'), { height: 330 });

  const en = s => `<span class="en" dir="ltr" lang="en">${s}</span>`;
  const ltr = s => `<span class="exam-ltr">${s}</span>`;
  /* 2.3: the table, as the solution fills it (the rows' labels are the exam's, the values the solution's) */
  const T23 = [
    ['אתחול v.d', ['0', '∞', '∞', '∞', '∞', '∞']],
    ['ערך v.d אחרי שצומת _S_ יצא מהתור', ['0', '16', '∞', '8', '∞', '∞']],
    ['ערך v.d אחרי שצומת _C_ יצא מהתור', ['0', '16', '∞', '8', '10', '∞']],
    ['ערך v.d אחרי שצומת _D_ יצא מהתור', ['0', '11', '19', '8', '10', '∞']],
    ['ערך v.d אחרי שצומת _A_ יצא מהתור', ['0', '11', '14', '8', '10', '∞']],
    ['ערך v.d אחרי שצומת _B_ יצא מהתור', ['0', '11', '14', '8', '10', '20']],
    ['ערך v.d אחרי שצומת _E_ יצא מהתור', ['0', '11', '14', '8', '10', '20']],
    ['ערך v.p (v.parent) בסיום הריצה', ['null', 'D', 'A', 'S', 'C', 'B']],
  ];
  const table23 = `<table class="model exam-table" dir="ltr"><thead><tr>${['S', 'A', 'B', 'C', 'D', 'E'].map(v => `<th>${v}</th>`).join('')}<th dir="rtl"></th></tr></thead><tbody>${
    T23.map(([label, vals]) => `<tr>${vals.map(x => `<td>${x}</td>`).join('')}<th dir="rtl">${label.replace(/_([A-Z])_/, '<u>$1</u>')}</th></tr>`).join('')}</tbody></table>`;

  window.EXAM = {
    id: 'mid25',
    pdf: 'Exams/MidTermExams/mid25sol.pdf',
    title: 'בוחן אמצע סמסטר, 5.12.25',
    deck: '2025E',
    deckInfo: { name: 'בוחן 2025', kind: 'בוחן', unit: 'עמוד', of: 'מתוך', count: 7, path: '../../assets/exams/mid25/P-', wide: false },
    parts: [
      { id: 'A', kind: 'mc', title: 'שאלה 1', sub: '32 = 4·(4+4) נקודות',
        note: 'עבור כל אחת מהשאלות הבאות הקיפו את העיגול המתאים לתשובה הנכונה ונמקו בקצרה במקום המוקצה לכך בלבד. בכל שאלה יינתנו 4 נקודות עבור בחירת התשובה הנכונה ו-4 נקודות עבור הנימוק.' },
      { id: 'B', kind: 'mixed', title: 'שאלה 2', sub: '40 נקודות' },
      { id: 'C', kind: 'mixed', title: 'שאלה 3', sub: '28 נקודות' },
    ],
    questions: [
      /* ---------------- Question 1 ---------------- */
      { id: 'x25-11', part: 'A', title: 'DFS(v): deg(v) = 2 בגרף ו-1 בעץ', page: '2025E1',
        stem: String.raw`♣ יהי $G$ גרף [[connected|קשיר]] פשוט ולא מכוון. ידוע ש-${ltr('degree(v)=2')}. מריצים [[dfs|DFS]](v) על הגרף ומתקבל [[spanning-tree|עץ פורש]] לא מכוון שבו ${ltr('degree(v)=1')}.`,
        options: [
          String.raw`הצומת $v$ משתתף ב[[cycle|מעגל]] אחד לפחות.`,
          String.raw`הצומת $v$ משתתף בכל המעגלים בגרף.`,
          String.raw`יתכן שהצומת $v$ אינו במעגל, אך בהכרח יש בגרף מעגל אחד לפחות.`,
        ],
        answer: 0,
        solution: en('Denote by a,b the two neighbors of v in G. Assume w.l.o.g. that a is the first node marked by v in DFS(v). We are given that the edge (v,b) is not in the DFS tree, thus, when the DFS backtracks to v, node b is already marked, implying that there is a path from a to b that does not pass in v. Together with the edges (v,a),(v,b) we get a cycle.'),
        explain: String.raw`<p>בהנפשה, גרף לדוגמה: ל-$v$ שני שכנים, $a$ ו-$b$, ו-$v$ מסמן קודם את $a$. ה-DFS ממשיך מ-$a$ דרך $c$ ומסמן את $b$ ==לפני== שהוא חוזר ל-$v$, ולכן כש-$v$ בודק את $b$, הוא כבר מסומן, והקשת $(v,b)$ לא נכנסת לעץ. המסלול $a - c - b$ יחד עם $(v,a)$ ו-$(v,b)$ הוא המעגל $v - a - c - b - v$. בגרף יש גם המעגל $b - d - e - b$, ש-$v$ לא נמצא בו, ולכן "בכל המעגלים" אינו נכון. השמות $a$ עד $e$ והגרף נוספו. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dfs" data-presets="x25a" data-preset="x25a"></div>',
        taught: ['w3-dfs', 'w3-edge-class', 'w3-correct'] },

      { id: 'x25-12', part: 'A', title: 'BFS בגרף דו-צדדי מלא: מספר העלים בשני העצים', page: '2025E2',
        stem: String.raw`♣ 1.2 יהי $G=(V_1,V_2,E)$ <strong>גרף לא מכוון [[bipartite|דו-צדדי]] מלא,</strong> כלומר $E=V_1\times V_2$. נתון $1<|V_1|<|V_2|$. יהיו $v_1\in V_1, v_2\in V_2$. כשמריצים על הגרף $BFS(v_1)$ מתקבל עץ מכוון $T_1$. כשמריצים על הגרף $BFS(v_2)$ מתקבל עץ מכוון $T_2$. נסמן ב-$L_1$ את מספר ה[[leaf|עלים]] ב-$T_1$, וב-$L_2$ את מספר העלים ב-$T_2$. (תזכורת: עלה בעץ מכוון הוא צומת שדרגת היציאה שלו היא 0).`,
        options: [String.raw`$L_1<L_2$`, String.raw`$L_1>L_2$`, String.raw`$L_1=L_2$`],
        answer: 2,
        solution: en(String.raw`In both runs, the number of leaves is $|V_1|+|V_2|-2$. Specifically, all the nodes except from the root and its first neighbor in the other side of the graph are leaves.`),
        explain: String.raw`<p>השורש מסמן את כל הצד השני, והשכן הראשון שיוצא מהתור מסמן את כל מה שנשאר בצד של השורש. אחריהם לא נשאר צומת לא מסומן, ולכן לכל שאר הצמתים אין בנים. כדי שלשכן הראשון יהיו בנים, בצד של השורש צריך להיות עוד צומת, וזה נכון בשתי הריצות: בריצה מ-$v_1$ כי $|V_1|>1$, ובריצה מ-$v_2$ כי $|V_2|>|V_1|>1$. התנאי $|V_1|<|V_2|$ לא משנה את התשובה. בהדמיה בוחרים גודל, מריצים BFS משני הצדדים, והעלים נספרים. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="bipLeaves"></div>',
        taught: ['w4-bfs', 'w4-bfs-tree'] },

      { id: 'x25-13', part: 'A', title: 'DFS על גרף דה-ברוין G₂,₄ מהצומת 011', page: '2025E2',
        stem: String.raw`♣ 1.3 מריצים <strong>DFS</strong> על [[de-bruijn-graph|גרף דה-ברוין]] $G_{2,4}$ המתאים ל[[de-bruijn-sequence|סדרת דה-ברוין]] עבור מילים באורך $n=4$ מעל א"ב $\Sigma=\{0,1\}$. מתחילים מהצומת 011. הגרף ממומש באמצעות [[adjacency-list|רשימת שכנויות]] שהאברים בה מסודרים בסדר לקסיקוגרפי עולה (למשל, ברשימת השכנויות של הצומת 110, הצומת 100 מופיע לפני הצומת 101).`,
        options: [
          String.raw`הצומת 100 יסומן לפני הצומת 110.`,
          String.raw`בעץ הפורש המכוון המתקבל, יהיו לשורש שני בנים.`,
          String.raw`העץ הפורש המתקבל הוא מסלול מכוון.`,
        ],
        answer: 1,
        solution: en(String.raw`By definition of $G_{2,4}$, out-degree(011)=2. The first edge is 0110 which leads to 110 will be added to the spanning tree. The second edge is 0111 which leads to to 111. Since the other edge entering 111 is a self-loop, the node 111 will not be marked when the run backtracks to the root 011, implying that the edge 0111 will be added to the spanning tree.`),
        explain: String.raw`<p>בהנפשה, הגרף $G_{2,4}$ (הקשתות מחושבות מהכלל של {{2L28}}). הסדר שבו הצמתים מסומנים: 011, 110, 100, 000, 001, 010, 101, ורק אחרי החזרה לשורש, 111. $110$ מסומן ראשון אחרי השורש, ולכן אפשרות 1 אינה נכונה. לשורש שני בנים, 110 ו-111, ולכן העץ אינו מסלול. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dfsDirected" data-presets="x25a" data-preset="x25a"></div>',
        taught: ['w2-de-bruijn-graph', 'w4-r-dfs'] },

      { id: 'x25-14', part: 'A', title: 'Bellman-Ford: v.π מתעדכן ל-u, ל-w ושוב ל-u', page: '2025E3',
        stem: String.raw`♣ 1.4 נתון גרף מכוון $G$ עם משקלים כלשהם על הקשתות, וללא [[negative-cycle|מעגלים שליליים]]. מריצים על $G$ את אלגוריתם <strong>[[bellman-ford|Bellman-Ford]]</strong> למציאת מק"בים מצומת מקור s. עבור הצומת $v$, השדה $v.\pi$ (המאותחל ל-$NULL$) מתעדכן במהלך הריצה 3 פעמים, תחילה ל- $v.\pi=u$, בהמשך $v.\pi=w$, ובהמשך שוב $v.\pi=u$ עד לסיום הריצה.`,
        options: [
          String.raw`לפחות אחת משתי הקשתות (u,w) או (w,u) קיימת בגרף.`,
          String.raw`יש בגרף לפחות שני מסלולים שונים מ-s ל-u.`,
          String.raw`לא יתכן שקיימת ריצה כזו.`,
        ],
        answer: 1,
        solution: en(String.raw`Given that $v.\pi$ is updated to u twice, we know that the value of $v.d$ is decreased twice when relax(u,v) is performed, that is, when a path that ends with (u,v) is considered. This can only happen if u.d is decreased at least twice – implying that there are at least two different paths from s to u.`),
        explain: String.raw`<p>אחרי ה-[[relax]] הראשון של $(u,v)$ מתקיים $v.d \le u.d + w(u,v)$, ו-$w$ מוריד את $v.d$ עוד יותר. לכן ה-relax השני של $(u,v)$ יכול להוריד את $v.d$ רק אם $u.d$ ירד בינתיים, כלומר נמצא מסלול חדש וקצר יותר ל-$u$. בהנפשה, גרף לדוגמה (סדר הקשתות הוא הסדר שברשימה): ב-sweep הראשון $v.\pi = u$ ואחר כך $v.\pi = w$, ורק אז $u.d$ יורד מ-10 ל-2 דרך $a$. ב-sweep השני $v.\pi = u$ שוב. אין בגרף קשת בין $u$ ל-$w$, ולכן אפשרות 1 אינה נכונה, והריצה קיימת, ולכן גם אפשרות 3 אינה נכונה. המונה "v.d went down" סופר את העדכונים של $v.\pi$. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="bellmanFord" data-presets="x25a" data-preset="x25a" data-modes="full"></div>',
        taught: ['w5-bf', 'w5-r-init'] },

      /* ---------------- Question 2 ---------------- */
      { id: 'x25-21', part: 'B', title: 'הפיכת קשת: מסלול אוילר, ושלושה מיונים טופולוגיים', page: '2025E3', open: true,
        stem: String.raw`<div class="ex-mount" data-ex="graphFigure" data-graph="2025E2"></div>
<p>♣2.1 (6 נק') יהי G הגרף המכוון שבאיור. אין צורך לנמק את תשובותיכם לסעיפים הבאים.</p>
<ul><li>ציינו קשת שאם נהפוך את הכיוון שלה, אז יהיה בגרף G [[euler-path|מסלול אוילר]].<br>מהו מסלול האוילר בגרף עם הקשת ההפוכה? (משמאל לימין):</li>
<li>ציינו קשת שאם נהפוך את הכיוון שלה, אז יהיו לגרף G שלושה [[topo-sort|מיונים טופולוגים]] שונים.<br>מהם שלושת המיונים הטופולוגיים של הגרף עם הקשת ההפוכה?</li></ul>`,
        solution: en('SA') + en('ASCDABEDB') + en('BE') + en('SECDAB, SCEDAB, ESCDAB'),
        explain: String.raw`<p>==מסלול אוילר:== בגרף מכוון קשיר יש מסלול אוילר אם לכל צומת דרגת הכניסה שווה לדרגת היציאה, חוץ משני צמתים: באחד (ההתחלה) היציאה גדולה ב-1, ובשני (הסוף) הכניסה גדולה ב-1. ב-$G$, ל-$S$ יש עודף יציאה 2, ול-$A$ ול-$B$ עודף כניסה 1. הפיכת $S \to A$ מתקנת את שניהם: $A$ נהיה ההתחלה ו-$B$ הסוף. זו הקשת היחידה שעובדת (מחושב), ויש 3 מסלולי אוילר: ASCDABEDB, ASCDBEDAB ו-ABEDASCDB. ==מיונים טופולוגיים:== אחרי הפיכת $B \to E$ הגרף חסר מעגלים, ו-$D$ צריך לבוא אחרי $C$ ואחרי $E$. $E$ יכול לבוא בכל מקום לפני $D$ ביחס ל-$S$ ו-$C$, ולכן יש שלוש אפשרויות. גם זו הקשת היחידה. בהדמיה לוחצים על קשת כדי להפוך אותה. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="flipEdge"></div>',
        taught: ['w2-euler-def', 'w2-digraph', 'topological-sort', 'valid-orders'] },

      { id: 'x25-22', part: 'B', title: 'היער הפורש של DFS(D)', page: '2025E4', open: true,
        stem: String.raw`♣ 2.2 (4 נק') ציירו את היער הפורש המכוון המתקבל מריצת <strong>DFS(D)</strong>. בכל פעם שיש מספר אפשרויות להתקדם, תנו עדיפות לצומת s ואז ליתר הצמתים על פי סדר לקסיקוגרפי עולה.`,
        solution: '<div class="ex-mount" data-lazy-ex="graphFigure" data-graph="2025E22"></div>',
        explain: String.raw`<p>DFS(D) עובר ל-$A$ (לפני $B$, בסדר הלקסיקוגרפי), מ-$A$ ל-$B$ ומ-$B$ ל-$E$. השכן היחיד של $E$, $D$, כבר מסומן, וכך גם $B$ כשחוזרים ל-$D$. כך נבנה העץ הראשון, $D \to A \to B \to E$. $S$ ו-$C$ לא נגישים מ-$D$, ולכן הלולאה החיצונית מתחילה עץ חדש מ-$S$ (העדיפות שהשאלה נותנת), ו-$S$ מסמן את $C$ ($A$ כבר מסומן). בהנפשה, ==ביער של גרף מכוון== יש יותר מעץ אחד. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dfsDirected" data-presets="x25b" data-preset="x25b"></div>',
        taught: ['w4-r-dfs'] },

      { id: 'x25-23', part: 'B', title: 'טבלת Dijkstra', page: '2025E4', open: true,
        stem: String.raw`<p>♣ 2.3 (10 נק') לקשתות הגרף התווספו משקלים כמתואר באיור</p>
<div class="ex-mount" data-ex="graphFigure" data-graph="2025E23"></div>
<p>הריצו את אלגוריתם <strong>[[dijkstra|Dijkstra]]</strong> למציאת מסלולים קצרים ביותר על הגרף G מצומת מקור s. מלאו את הטבלה. יש למלא את השורות כך שיתאימו לסדר יציאת הצמתים מתור העדיפויות. יש להשלים את הסדר הזה בעמודה השמאלית. שימו לב שהשורה האחרונה בטבלה מתייחסת לשדה ה-predecessor.</p>`,
        solution: table23,
        explain: String.raw`<p>בכל שורה יוצא מהתור הצומת עם ה-$v.d$ הקטן ביותר מבין אלה שעוד לא יצאו, ומבצע relax על הקשתות היוצאות ממנו. $A.d$ יורד מ-16 ל-11 כש-$D$ יוצא (המסלול $S - C - D - A$), ו-$B.d$ יורד מ-19 ל-14 כש-$A$ יוצא. הקשת $E \to D$ לא משנה דבר, כי $D$ כבר יצא. בהנפשה, האלגוריתם על הגרף של המבחן. בהדמיה שאחריה, אתם בוחרים איזה צומת יוצא. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dijkstra" data-presets="x25a" data-preset="x25a" data-modes="pq"></div><div class="ex-mount" data-lazy-ex="spByHand" data-graphs="2025E23"></div>',
        taught: ['w5-dijkstra', 'w5-sp-hand'] },

      { id: 'x25-24', part: 'B', title: 'Floyd-Warshall: השלימו את המשקלים החסרים', page: '2025E5', open: true,
        stem: String.raw`<p>♣ 2.4. (6 נק') השלימו את המשקלים החסרים באיור, כך שיתקבל גרף ממושקל ללא מעגלים שליליים, שבריצת אלגוריתם <strong>[[floyd-warshall|Floyd-Warshall]]</strong> עליו מתקיים ש- $\delta^5(2,3)<\delta^4(2,3)<\delta^1(2,3)$. אין צורך לנמק.</p>
<div class="ex-mount" data-ex="graphFigure" data-graph="2025E24" data-blanks></div>`,
        solution: en('w(1,3)= 100') + en('w(5,4)= 1') + en('any values such that<br>-2+1+w(5,4)+6 &lt; 8 &lt; -2+w(1,3)<br>and no negative cycle is created (w(5,4) should be at least -4, because of the cycle 1-5-4-3-2-1'),
        explain: String.raw`<p>זה <a href="#e-w6-r-ex5">תרגול 6, תרגיל 5</a>, עם משקלים אחרים: כאן $w(2,1) = -2$, $w(2,5) = 3$ ו-$w(4,3) = 6$. $\delta^1(2,3)$ רואה רק את $2 - 1 - 3$, במשקל $-2 + w(1,3)$. $\delta^4(2,3)$ מוסיף את $2 - 4 - 3$, במשקל $2 + 6 = 8$. $\delta^5(2,3)$ מוסיף את $2 - 1 - 5 - 4 - 3$, במשקל $-2 + 1 + w(5,4) + 6$. זה התנאי שבפתרון. ממנו ומהמעגל $1 - 5 - 4 - 3 - 2 - 1$ (משקלו $4 + w(5,4)$) מתקבל (במספרים שלמים, מחושב): ==$w(1,3) \ge 11$ ו-$-4 \le w(5,4) \le 2$==. בהדמיה מקלידים משקלים ו-Floyd-Warshall רץ עליהם. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="fwWeights" data-graph="2025E24"></div>',
        taught: ['w6-r-ex5', 'w6-delta', 'w6-fw'] },

      { id: 'x25-25', part: 'B', title: 'טורניר: משקלים וסדר קשתות שבהם Bellman-Ford צריך n−1 sweeps', page: '2025E5', open: true,
        stem: String.raw`♣ 2.5. (7 נק') נתון <strong>[[tournament-graph|גרף טורניר]]</strong> לא ממושקל בן n צמתים $V=\{v_1,\dots,v_n\}$. ידוע שהצומת $v_1$ הוא [[source|מקור]], כלומר in-degree($v_1$)=0. הציעו דרך לקבוע משקלים לקשתות <strong>וכן</strong> סדר מעבר על הקשתות, כך שאם נריץ על הגרף הממושקל את אלגוריתם <strong>Bellman-Ford</strong> למציאת מק"בים מ-$v_1$, ונשתמש בסדר שקבעתם לקשתות בכל [[sweep]], אז בריצת האלגוריתם יידרשו בדיוק n-1 מעברים על הקשתות (sweeps) כדי לחשב את כל אורכי המק"בים. כלומר, רק בסיום ה-sweep ה-(n-1) יתקיים $v.d=d(v_1,v)$ לכל צומת $v\in V$. נמקו את תשובתכם.`,
        solution: en('Find a Hamiltonian path in the tournament. We proved that such a path exists. Since v<sub>1</sub> is a source, v<sub>1</sub> must be the first node in this path. Assume w.l.o.g. that the path is v<sub>1</sub>→v<sub>2</sub>→⋯→v<sub>n</sub>.<br>Assign weight 1 to each edge on the path; assign a large weight W&gt;n to all other edges.<br>Order the edges in each sweep from right to left along the path: that is, use the order (v<sub>n−1</sub>,v<sub>n</sub>),…,(v<sub>1</sub>,v<sub>2</sub>).')
          + en('The idea: during each sweep, only the next vertex on the path gets updated.<br>After n−1 sweeps, v<sub>n</sub>.d is computed; thus Bellman–Ford requires exactly n−1 sweeps.'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ הסדר כולל רק את קשתות המסלול, ו"רק הצומת הבא מתעדכן" אינו מדויק</span><p>ב-sweep עוברים על ==כל== הקשתות, והפתרון לא אומר איפה שאר הקשתות. הן יכולות לבוא בכל מקום בסדר: המרחק $d(v_1,v_k) = k-1$ מושג רק לאורך המסלול, וכל מסלול אחר עובר בקשת במשקל $W > n$, ולכן אף קשת אחרת לא נותנת לצומת את ערכו הסופי. אבל היא כן מעדכנת: כבר ב-sweep הראשון כל $v_k$ עם $k \ge 3$ מקבל $v_k.d = W$ דרך הקשת $(v_1, v_k)$ (ל-$v_1$, המקור, יש קשת לכל צומת). מה שנכון הוא שבכל sweep ==רק הצומת הבא במסלול מקבל את ערכו הסופי==. בהנפשה המונה "v5.d went down" מראה שגם $v_5$ מתעדכן כבר ב-sweep הראשון. {{added}}</p></aside>`,
        explain: String.raw`<p>הקיום של מסלול המילטוני בטורניר הוא <a href="#e-w3-tournament">המשפט מהרצאה 3</a>. בהנפשה, טורניר לדוגמה עם $n = 5$ והמשקלים של הפתרון ($W = 6$). בסדר של הפתרון, ב-sweep מספר $k$ מתבצע relax על $(v_k, v_{k+1})$ ==אחרי== הקשתות שמימינו במסלול, ולכן הערך הסופי מתקדם צומת אחד בכל sweep, ו-$v_5$ מקבל את 4 רק ב-sweep הרביעי. בסדר ההפוך (משמאל לימין) כל הערכים נכונים כבר אחרי sweep אחד, כמו ב<a href="#e-w6-r-ex1">תרגול 6, תרגיל 1</a>. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="bellmanFord" data-presets="x25b,x25c" data-preset="x25b" data-modes="stop"></div>',
        taught: ['w3-tournament', 'w2-tournament-path', 'w5-bf', 'w6-r-ex1'] },

      { id: 'x25-26', part: 'B', title: 'רשימות שכנויות: מסלול אוילר ועץ BFS נתון, מינימום קשתות', page: '2025E6', open: true,
        stem: String.raw`<p>♣ 2.6. (7 נק') השלימו את [[adjacency-list|רשימת השכנויות]] הבאה כך שתייצג גרף G <strong>לא מכוון ופשוט</strong> מעל V={s,a,b,c,d} <u>בעל מספר מינימלי של קשתות</u>, שיש בו <strong>מסלול אוילר</strong> ושריצת <strong>[[bfs|BFS]](s)</strong> על G נותנת כפלט עץ שקשתותיו הן {(s,a),(s,b),(s,c),(a,d)}. הסבירו מדוע הגרף שתארתם אכן עונה לתנאי.</p>
<div class="exam-code">s → a →
a →
b →
c →
d →</div>`,
        solution: `<span class="drawn" dir="ltr">s → a → b → c\na → s → d\nb → s → c\nc → s → b\nd → d</span>` +
          en('An Euler path is  s-b-c-s-a-d.<br>The number of edges is minimal: The BFS edges must be in. The BFS tree includes four nodes with an odd degree, so at least one additional edge is required, to reduce to 2 the number of nodes with an odd degree.<br>Note: any edge in {bc,bd,cd} can be added to the BFS tree.'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ ברשימה של d כתוב d, וצריך להיות a</span><p>הקשת $(a,d)$ מופיעה ברשימה של $a$, ולכן ==הרשימה של $d$ היא $a$==. "d → d" היא [[self-loop|לולאה עצמית]], והגרף כבר לא היה פשוט. כל השאר נכון: בגרף $s - a$, $s - b$, $s - c$, $a - d$, $b - c$ הדרגות הן $3, 2, 2, 2, 1$, ורק $s$ ו-$d$ אי-זוגיים. {{added}}</p></aside>`,
        explain: String.raw`<p>==למה לא פחות:== לעץ יש 4 קשתות, ודרגות הצמתים בו הן $s = 3$, $a = 2$, $b = c = d = 1$: ארבעה צמתים אי-זוגיים. למסלול אוילר צריך 0 או 2, ולכן צריך עוד קשת. ==למה רק bc, bd או cd:== קשת שנוגעת ב-$s$ תשנה את עץ ה-BFS ($d$ יהיה בשכבה 1), וקשת $(a,b)$ או $(a,c)$ משאירה ארבעה צמתים אי-זוגיים. בהדמיה מוסיפים קשתות ורואים את שלושת התנאים מחושבים. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="eulerBfsBuild"></div>',
        taught: ['w2-euler-def', 'w2-path-condition', 'w4-bfs', 'adjacency-list'] },

      /* ---------------- Question 3 ---------------- */
      { id: 'x25-3', part: 'C', title: 'שדרוג קו תקשורת אחד מ-F: שני עותקים ו-Dijkstra', page: '2025E6', solutionPage: '2025E7', open: true,
        stem: String.raw`<p>♣ שאלה 3 (28 נק')</p>
<p>רשת תקשורת נתונה על-ידי גרף מכוון וממושקל G=(V,E). כל המשקלים חיוביים. כל קשת מתאימה לקו תקשורת והמשקלים מתאימים לזמן הנדרש להעביר הודעה בקו התקשורת. חלק מקווי התקשורת, הנתונים ע"י $F\subseteq E$, הם בבעלות חברת Flower communication. אתם לקוחות של החברה ומשתמשים ברשת כדי להעביר הודעות מצומת מקור s לצומת יעד t. מחלקת שימור הלקוחות בחברה מציעה לכם לבחור קו תקשורת אחד שבו יבוצע שדרוג. השדרוג יאפשר לקצר פי 2 את זמן התעבורה על קו התקשורת.</p>
<p>הציעו אלגוריתם יעיל ככל שתוכלו המחשב מהו קו התקשורת $e\in F$ אותו כדאי לשדרג כך שמשך הזמן הנדרש להעברת הודעה מ-s ל-t יהיה מינימלי. תארו את האלגוריתם במילים ובאופן פורמלי, הוכיחו את נכונותו (כיתבו את הטענה המרכזית והצדיקו אותה בפיסקה אחת), ציינו ונמקו את סיבוכיות הזמן.</p>
<p>דוגמה: בגרף שבאיור, עבור F={(s,a),(a,t)}. ללא שדרוג, המסלול המהיר מ-s ל-t הוא ${ltr('s-a-b-t')} שאורכו 7 יחידות זמן. אם נבחר לשדרג את הקשת (s,a), אז המסלול המהיר המתקבל ישאר ${ltr('s-a-b-t')} ואורכו ירד ל-6. אם נבחר לשדרג את הקשת (a,t), אז המסלול המהיר המתקבל הוא ${ltr('s-a-t')} שאורכו ${ltr('2+(6/2)=5')} יחידות זמן, וזוהי הבחירה האופטימלית. אם כך, הפלט של האלגוריתם צריך להיות (a,t).</p>
<div class="ex-mount" data-ex="graphFigure" data-graph="2025E3"></div>
<p>כתבו את תשובתכם בדף הבא.</p>`,
        solution: en('The important observation is that we are looking for a shortest path from s to t that includes at most one upgraded edge (may include additional edges from F that are not upgraded).')
          + en('Algorithm:<br>1. Build a graph G’=(V’,E’). V’= V<sub>1</sub>∪V<sub>2</sub>, each Vi is a copy of V.<br>E’= {(v1, u1)| for all (v,u)∈E} ∪  {(v2, u2)| for all (v,u)∈E} ∪ {(v1, u2)| for all (v,u)∈F}.<br>The weight of any edge (vi,ui) is the weight of (v,u).<br>The weight of any edge (v1,u2) is w(u,v)/2.')
          + en('2. Run Dijkstra’s algorithm on G’ with vertex s1 as the source.')
          + en('3. If d(s1,t1) ≤ d(s1,t2) then no communication link should be upgraded.<br>If d(s1,t1) &gt; d(s1,t2) then use the father field (v.π) to backtrack from t2, and return the (single) edge from V1 to V2 in the path.')
          + en('The algorithm builds a graph consisting of two copies of the vertices.  Each of the copies includes all the edges with their original costs. In addition, the two copies are connected by edges in F, whose cost is halved. By the construction, every path from s1 to v1 includes no edge with a reduced cost, and every path from s1 to v2 includes exactly one edge from F whose cost is halved.')
          + en(String.raw`Claim:<br>1. There is a path of cost k from s to t in G, if and only if there is a path of length k from $s_1$ to $t_1$ in $G'$.<br>2. There is a path of cost k from s to t that includes an edge e∈ $F$ in G, if and only if there is a path of length k-w(e)/2 from $s_1$ to $t_2$ in $G'$.<br>In particular, the shortest path from $s_1$ to $t_2$ in $G'$ corresponds to a path that does not make use of the offer, and the shortest path from $s_1$ to $t_2$ in $G'$ corresponds to the shortest path from $s$ to $t$ in $G$ that cut by half the cost of one edge from F.`)
          + en('Time complexity:<br>1. The size of G’ is linear in the size of G. Specifically, |V’|=2|V|, |E’|≤2|E|.<br>Therefore, building G’ takes O(|E|+|V|).<br>2. Running Dijkstra, assuming an implementation with Fibonacci heaps takes O((|E’|+|V’|log|V’|) = O((|E|+|V|log|V|).<br>3. Considering the two options takes O(1). Backtracking takes O(|V|).<br>All together, the time complexity is O((|E|+|V|log|V|).')
          + en(String.raw`Another possible algorithm:<br>1. Build a graph G’=(V’,E’). $V' = V,\ E' = \{(u,v)|\text{ for all }(v,u)\in E\}$ (reverse edges)<br>The weight of any edge (u,v) is the weight of (v,u).<br>2. Run Dijkstra’s algorithm on G with vertex s as the source.<br>Run Dijkstra’s algorithm on G’ with vertex t as the source.<br>4. For every $(v,u)\in F$, compute $val(u,v) = d_G(s,v) + \frac{w(v,u)}{2} + d_{G'}(t,u)$ .<br>5. Let $e_F$ be the edge for which this value is minimal.<br>If $val(e_F) < d_G(s,t)$ is then upgrade $e_F$. Otherwise, no communication link should be upgraded.`),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ שלוש טעויות בפתרון הרשמי, והגודל של E′</span><p>1. "The weight of any edge (v1,u2) is w(u,v)/2": הקשת היא $(v,u) \in F$, ולכן המשקל הוא ==$w(v,u)/2$==. 2. "the shortest path from $s_1$ to $t_2$ … does not make use of the offer": המסלול שלא משתמש בהצעה הוא ==מ-$s_1$ ל-$t_1$== (כמו בטענה 1). 3. "$|E'| \le 2|E|$": ב-$E'$ יש שני עותקים של $E$ ועוד קשת לכל קשת של $F$, כלומר ==$|E'| = 2|E| + |F| \le 3|E|$==. זה עדיין לינארי, והסיבוכיות $O(|E| + |V|\log|V|)$ נשארת. {{added}}</p></aside>`,
        explain: String.raw`<p>זו הטכניקה של <a href="#e-w6-copies">עותקים של הגרף</a>, כמו ב<a href="#e-w6-gas">בעיית תחנות הדלק</a>: אין קשת מעותק 2 חזרה לעותק 1, ולכן מסלול מ-$s_1$ ל-$t_2$ עובר בדיוק פעם אחת בקשת של $F$ במשקל חצי. בהנפשה, Dijkstra על $G'$ של הדוגמה: $d(s_1,t_1) = 7$ ו-$d(s_1,t_2) = 5$, והחזרה מ-$t_2$ עם $\pi$ מוצאת את הקשת $(a_1,t_2)$, כלומר $(a,t)$. בהדמיה שאחריה בוחרים קשת לשדרוג, ורואים את הערך $val$ של האלגוריתם השני לכל קשת של $F$. השמות $s_1, t_2$ וכן הלאה הם של הפתרון. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dijkstra" data-presets="x25b" data-preset="x25b" data-modes="pq"></div><div class="ex-mount" data-lazy-ex="upgradePick"></div>',
        taught: ['w5-dijkstra', 'w6-copies', 'w6-gas', 'w6-pizza', 'w5-dijkstra-time'] },
    ],
  };
})();
