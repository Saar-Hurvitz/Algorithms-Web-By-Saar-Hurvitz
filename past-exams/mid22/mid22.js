/* ==========================================================================
   Past exam: midterm, 12.12.22 (Exams/MidTermExams/mid22sol.pdf).
   Data only: js/exam.js turns it into the page. The stems, options and the
   official solutions (blue in the PDF, in English; the underlined option is the
   answer) are copied word for word. `explain` and `notes` are the site's, tagged
   {{added}}. Every answer is checked against what its visualization computes:
   tools/checks/exam-mid22.js.
   ========================================================================== */
(function () {
  const A = window.Algorithms, P = A.ssspPreset;
  const G = window.Exercises.graphs;
  const box = { width: 500, height: 290 };
  const sortedLists = g => Object.fromEntries(g.nodes.map(([v]) => [v, g.edges.filter(e => e.includes(v)).map(e => (e[0] === v ? e[1] : e[0])).sort()]));

  /* Animation presets for this exam only, so the weekly pages never list them */
  /* 1.1: the official graph, lists in alphabetical order */
  const g11 = G['2022E11'];
  A.bfs.presets.x22 = Object.assign({ title: 'The official graph, lists in alphabetical order', undirected: true, nodes: g11.nodes, adj: sortedLists(g11), start: 'b' }, box);
  /* 1.2: the official graph, DFS(a) and DFS(b), lists in alphabetical order */
  const g12 = G['2022E12'];
  A.dfs.presets.x22a = Object.assign({ title: 'The official graph: DFS(a), lists in alphabetical order', undirected: true, nodes: g12.nodes, adj: sortedLists(g12), start: 'a' }, box);
  A.dfs.presets.x22b = Object.assign({ title: 'The official graph: DFS(b), lists in alphabetical order', undirected: true, nodes: g12.nodes, adj: sortedLists(g12), start: 'b' }, box);
  /* 1.3: the added example; 2.5a: the exam's graph; 3: Dijkstra on G′ from s0 */
  A.dijkstra.presets.x22a = P('2022E13');
  A.dijkstra.presets.x22b = P('2022E2');
  A.dijkstra.presets.x22c = Object.assign(P('2022E3′'), { height: 350 });
  /* 2.1: the exam's graph, edges in the question's sweep order */
  A.bellmanFord.presets.x22a = P('2022E2');
  /* 4.3: the added graph, the long path's edges in reverse order and in path order */
  A.bellmanFord.presets.x22b = Object.assign(P('2022E43a'), { watch: 'v' });
  A.bellmanFord.presets.x22c = Object.assign(P('2022E43b'), { watch: 'v' });
  /* 4.2: the added DAG on 1..7 */
  A.floydWarshall.presets.x22 = P('2022E42');

  const en = s => `<span class="en" dir="ltr" lang="en">${s}</span>`;
  const ltr = s => `<span class="exam-ltr">${s}</span>`;
  const sub = s => s.replace(/([a-zA-Z])([01])\b/g, '$1<sub>$2</sub>');
  /* 2.1: the table, as the solution fills it (the column titles are the exam's, the values the solution's) */
  const T21 = [['SC', 'C', '3', '1'], ['CD', 'D', '5', '1'], ['CA', 'A', '5', '1'], ['AB', 'B', '7', '1'], ['SA', 'A', '-6', '1'], ['AB', 'B', '-4', '2'], ['BC', 'C', '1', '2'], ['CD', 'D', '3', '3'], ['', '', '', ''], ['', '', '', '']];
  const table21 = `<table class="model exam-table" dir="rtl"><thead><tr><th>פעולת relax מעדכנת מספר</th><th>הקשת עבורה מבוצעת פעולת relax</th><th>הצומת v עבורו ערך v.d יורד</th><th>ערך v.d לאחר פעולת ה-relax</th><th>ה-relax בוצע כחלק מ-sweep מספר</th></tr></thead><tbody>${
    T21.map((r, i) => `<tr><th>${i + 1}</th>${r.map(x => `<td dir="ltr">${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  window.EXAM = {
    id: 'mid22',
    pdf: 'Exams/MidTermExams/mid22sol.pdf',
    title: 'בוחן אמצע סמסטר, 12.12.22',
    deck: '2022E',
    deckInfo: { name: 'בוחן 12.12.22', kind: 'בוחן', unit: 'עמוד', of: 'מתוך', count: 7, path: '../../assets/exams/mid22/P-', wide: false },
    parts: [
      { id: 'A', kind: 'mixed', title: 'שאלה 1', sub: '24 = 3·8 נקודות',
        note: 'בכל אחד מהסעיפים הבאים נתונים תנאים עבור גרף G=(V,E) מעל V={a,b,c,d,e}. עליכם לצייר גרף שכל התנאים הנתונים מתקיימים עבורו (יחד), או להסביר מדוע לא קיים גרף כזה. אם הגרף קיים, הסבירו בקצרה מדוע הגרף שציירתם מקיים את התנאים. יתכן שיש יותר מגרף אחד המקיים את התנאים, במקרה זה יש לתאר גרף אחד בלבד.' },
      { id: 'B', kind: 'mixed', title: 'שאלה 2', sub: '26 נקודות',
        note: 'כל הסעיפים בשאלה זו מתייחסים לגרף G=(V,E) הממושקל הנתון באיור. המשקלים מצוינים בסמוך לקשתות.' },
      { id: 'C', kind: 'mixed', title: 'שאלה 3', sub: '26 נקודות' },
      { id: 'D', kind: 'mc', title: 'שאלה 4', sub: '24 = 3·8 נקודות',
        note: 'עבור כל אחת מהשאלות הבאות הקיפו את העיגול המתאים לתשובה הנכונה ונמקו בקצרה במקום המוקצה לכך בלבד. בכל שאלה יינתנו 4 נקודות עבור בחירת התשובה הנכונה ו-4 נקודות עבור הנימוק.<br>הבהרה: <strong>לא</strong> ניתן לנמק תשובה על-ידי שלילת שתי האחרות.' },
    ],
    questions: [
      /* ---------------- Question 1 ---------------- */
      { id: 'x22-11', part: 'A', title: 'שלושה עלים בכל עץ BFS(b), מסלול אוילר מ-b ובלי מסלול המילטון מ-b', page: '2022E1', open: true,
        stem: String.raw`<p>♣ 1.1 א. G גרף [[connected|קשיר]], [[simple-graph|פשוט]], ולא מכוון.<br>ב. בכל ריצה של [[bfs|BFS]](b) ב[[bfs-tree|עץ הפורש המכוון]] המתקבל יש שלושה [[leaf|עלים]].<br>ג. ב-G יש [[euler-path|מסלול אוילר]] שמתחיל בצומת b, אך אין [[hamiltonian-path|מסלול המילטון]] שמתחיל בצומת b.</p>`,
        solution: '<div class="ex-mount" data-lazy-ex="graphFigure" data-graph="2022E11"></div>'
          + en('In every run of BFS(b), we get that a,e and one of c and d are leaves.')
          + en('The vertices b and a are the only ones with an odd degree, therefore, there is an Euler path that begins with b.')
          + en('Every Hamilton path that begins in b, need to visit b more than once.')
          + en('If the first edge is ba, then the next vertex must be b again, if the first edge is bc or bd, then in order to visit a, we must visit b again.'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ "Every Hamilton path that begins in b, need to visit b more than once" אינו מנוסח נכון</span><p>[[hamiltonian-path|מסלול המילטון]] עובר בכל צומת ==פעם אחת בדיוק==, ולכן אין מסלול המילטון שעובר ב-$b$ פעמיים. הכוונה: כל [[path|מסלול]] שמתחיל ב-$b$ ומגיע לכל הצמתים חייב לחזור ל-$b$, ולכן אין מסלול המילטון שמתחיל ב-$b$. בגרף יש מסלולי המילטון, אבל אף אחד מהם לא מתחיל ב-$b$: $a - b - c - e - d$, $a - b - d - e - c$ והפוכיהם (מחושב: אלה כל ארבעת המסלולים). {{added}}</p></aside>`,
        explain: String.raw`<p>ב-BFS(b) הצומת $b$ מסמן את שלושת השכנים שלו, $a$, $c$ ו-$d$. ל-$a$ אין שכן נוסף, ולכן הוא עלה. את $e$ מסמן מי שיוצא מהתור קודם מבין $c$ ו-$d$. זה הוא ההורה של $e$, והשני נשאר עלה. $e$ עצמו עלה. כך יש ==שלושה עלים בכל סדר של הרשימות== (נבדק על כל הסדרים). הדרגות: $b = 3$, $a = 1$, והשאר 2, והגרף [[connected|קשיר]], ולכן יש מסלול אוילר מ-$b$ ל-$a$ ({{2L16}}). בהנפשה, BFS(b) עם הרשימות בסדר אלפביתי. בהדמיה שאחריה בונים גרף משלכם, והתנאים של הסעיף נבדקים עליו. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="bfs" data-presets="x22" data-preset="x22"></div><div class="ex-mount" data-lazy-ex="graphConditions" data-q="2211"></div>',
        taught: ['w4-bfs', 'w4-bfs-tree', 'w2-path-condition', 'w2-hamilton'] },

      { id: 'x22-12', part: 'A', title: '5 קשתות, ו-out-degree=2 לשורש בכל ריצת DFS(a) ו-DFS(b)', page: '2022E2', open: true,
        stem: String.raw`<p>♣ 1.2 א. G גרף [[connected|קשיר]], [[simple-graph|פשוט]], ולא מכוון.<br>ב. ב-G יש 5 קשתות<br>ג. בכל ריצה של [[dfs|DFS]](a), ב[[spanning-tree|עץ הפורש]] המכוון המתקבל ${ltr('[[out-degree]](a)=2')}.<br>ד. בכל ריצה של DFS(b), בעץ הפורש המכוון המתקבל ${ltr('out-degree(b)=2')}.</p>`,
        solution: '<div class="ex-mount" data-lazy-ex="graphFigure" data-graph="2022E12"></div>'
          + en('For v∈{a,b}, if we remove v and its adjacent edges from the graph, we get an unconnected graph with two components.'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ הפתרון נשען על עובדה שהשקפים לא אומרים במלואה</span><p>הנימוק עובר מ"הסרת $v$ משאירה שני [[connected-component|רכיבי קשירות]]" ל"ל-$v$ יש שני בנים בכל ריצה של DFS(v)". <a href="#e-w3-r-ex6">תרגול 3, תרגיל 6</a> ({{3R43}}) מוכיח רק כיוון אחד: אם הסרת $v$ מנתקת את הגרף, ל-$v$ יש ==לפחות== שני בנים. החלק החסר: הבן הראשון של $v$ מגיע בתת-העץ שלו לכל מה שאפשר להגיע אליו בלי לעבור ב-$v$, כלומר לכל הרכיב שלו ב-$G - v$. לכן לכל רכיב יש בן אחד בדיוק, ומספר הבנים של $v$ שווה למספר הרכיבים. {{added}}</p></aside>`,
        explain: String.raw`<p>בגרף של הפתרון, הסרת $a$ משאירה את $\{b, c\}$ ואת $\{d, e\}$, והסרת $b$ משאירה את $\{a, d, e\}$ ואת $\{c\}$: שני רכיבים בכל מקרה. לכן ב-DFS(a) הבנים של $a$ הם $b$ ואחד מ-$d$ ו-$e$ (השני מסומן דרכו, כי $d - e$ קשת), וב-DFS(b) הבנים של $b$ הם $a$ ו-$c$. נבדק על כל סדרי הרשימות. בהנפשה, שתי הריצות עם הרשימות בסדר אלפביתי. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dfs" data-presets="x22a,x22b" data-preset="x22a"></div><div class="ex-mount" data-lazy-ex="graphConditions" data-q="2212"></div>',
        taught: ['w3-dfs', 'w3-r-ex2', 'w3-r-ex6', 'w3-r-ex3'] },

      { id: 'x22-13', part: 'A', title: 'Dijkstra: שני מסלולים קצרים ביותר, ו-e.π = b?', page: '2022E2', open: true,
        stem: String.raw`<p>♣ 1.3 א. G גרף מכוון עם משקלים אי-שליליים על הקשתות.<br>ב. יש שני מסלולים קצרים ביותר מ-a ל-e. האחד מסתיים בקשת be שמשקלה 5 והשני מסתיים בקשת ce שמשקלה 8.<br>ג. בסיום ריצת אלג' [[dijkstra|דייקסטרה]] על הגרף, עם צומת a כמקור, מתקיים $e.\pi = b$</p>`,
        solution: en('No such graph exists.')
          + en('Assume d(s,e)=x, then d(s,b)=x-5 and d(s,c)=x-8 (as a prefix of a shortest path to e).')
          + en(String.raw`Therefore, d(s,c)&lt;d(s,b), implying that c will leave the priority queue before b. When the edge ce is relaxed, $e.\pi = c$. Since no better path will be detected, $e.\pi$ is not updated further.`),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ הפתרון כותב s במקום a</span><p>בשאלה המקור הוא $a$, והפתרון כותב $d(s,e)$, $d(s,b)$ ו-$d(s,c)$. צריך לקרוא $d(a,e)$, $d(a,b)$ ו-$d(a,c)$. {{added}}</p></aside>`,
        explain: String.raw`<p>הנימוק משתמש בשלוש עובדות: [[dijkstra|Dijkstra]] מוציא צמתים מהתור בסדר לא יורד של $d$, ובסיום $v.d = d(a,v)$ ({{5L30}}). [[relax]] משנה את $e.\pi$ רק כשהערך ==קטן ממש== מ-$e.d$. ותת-מסלול של מסלול קצר ביותר הוא קצר ביותר. לכן $c$ יוצא לפני $b$, $e.\pi$ נקבע ל-$c$, וכש-$b$ יוצא, $d(a,b) + 5 = x$ אינו קטן מ-$x$. בהנפשה, דוגמה (נוספה לאתר) שמקיימת את א ואת ב: שני המסלולים $a - b - e$ ו-$a - c - e$ במשקל 8. בהדמיה שאחריה משנים את $w(a,b)$ ואת $w(a,c)$ ומנסים להגיע ל-$e.\pi = b$. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dijkstra" data-presets="x22a" data-preset="x22a" data-modes="pq"></div><div class="ex-mount" data-lazy-ex="piTie"></div>',
        taught: ['w5-dijkstra', 'w5-dijkstra-proof', 'w4-general', 'w5-r-ex1'] },

      /* ---------------- Question 2 ---------------- */
      { id: 'x22-21', part: 'B', title: 'טבלת Bellman-Ford בסדר קשתות נתון', page: '2022E3', open: true,
        stem: String.raw`<div class="ex-mount" data-ex="graphFigure" data-graph="2022E2"></div>
<p>♣ 1. (10 נק') הריצו את אלגוריתם [[bellman-ford|בלמן-פורד]] למציאת מסלולים קצרים ביותר על הגרף G, עם צומת s כמקור.</p>
<p>סדר המעבר על הקשתות בכל [[sweep]] הוא (משמאל לימין): ${ltr('SC, CD, CA, AB, BD, SA, BC')}</p>
<p>במהלך הריצה מלאו בטבלה הבאה את נתוני פעולות ה-[[relax]] שהנכם מבצעים ושבמסגרתן משתנים ערכי v.d של צמתים. אין צורך למלא פעולות relax שאין בהן עדכונים. (מספר השורות שתמלאו יהיה כמספר פעולות ה-relax שיש בהן עדכונים ויתכן שמספר זה יהיה קטן ממספר השורות הנתון בטבלה).</p>`,
        solution: table21,
        explain: String.raw`<p>ב-sweep הראשון $C$, $D$, $A$ ו-$B$ מקבלים ערכים במסלולים שמתחילים ב-$S \to C$ (במשקל 3), ורק אחר כך, ב-$SA$, $A.d$ יורד ל-$-6$. לכן $B$ ו-$C$ מתעדכנים שוב רק ב-sweep השני, ו-$D$ רק בשלישי. ה-sweep הרביעי לא משנה דבר, ולכן הגרסה של {{5L47}} עוצרת אחריו. בהנפשה, האלגוריתם על הגרף של המבחן בסדר הזה. בהדמיה שאחריה ממלאים את הטבלה בעצמכם, קשת אחר קשת. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="bellmanFord" data-presets="x22a" data-preset="x22a" data-modes="stop"></div><div class="ex-mount" data-lazy-ex="bfTable" data-graphs="2022E2" data-source="exam"></div>',
        taught: ['w5-bf', 'w6-bf-table'] },

      { id: 'x22-22', part: 'B', title: 'סדר קשתות שבו sweep אחד מספיק', page: '2022E3', open: true,
        stem: String.raw`<p>2. (3 נק') הציעו סדר אחר למעבר על הקשתות - כזה שבו ערכי המקב"ים מעודכנים נכון כבר בסיום ה-[[sweep]] הראשון. אין צורך לנמק. כתבו את הקשתות על פי הסדר משמאל לימין.</p>`,
        solution: en('SA, AB, BC, CD  (+all other edges in arbitrary order and locations)'),
        explain: String.raw`<p>המסלולים הקצרים ביותר מ-$S$ הם $S \to A \to B \to C \to D$: $A = -6$, $B = -4$, $C = 1$, $D = 3$. אם הקשתות של המסלול באות בסדר הזה, sweep אחד מבצע [[relax]] על כל אחת מהן אחרי הקודמת לה, וכל הערכים נכונים בסופו. נבדק על כל $7! = 5040$ הסדרים: הערכים נכונים אחרי ה-sweep הראשון ==בדיוק== כש-$SA$ לפני $AB$, $AB$ לפני $BC$ ו-$BC$ לפני $CD$ (210 סדרים). בהדמיה בוחרים סדר ורואים כמה sweeps יש בהם עדכונים. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="bfOrder" data-graphs="2022E2" data-source="exam" data-official="SA,AB,BC,CD,SC,CA,BD"></div>',
        taught: ['w5-bf-order', 'w6-r-ex1', 'w5-bf-proof'] },

      { id: 'x22-23', part: 'B', title: 'אילו קשתות, כשמסירים אותן, משאירות גרף עם מיון טופולוגי', page: '2022E4', open: true,
        stem: String.raw`<p>3. (3 נק') רשמו כל קשת ${ltr('e∈E')} שמקיימת את התכונה הבאה: אם נוריד את e מהגרף, אז לגרף שיתקבל יש [[topo-sort|מיון טופולוגי]]. אין צורך לנמק:</p>`,
        solution: en('AB, BC, CA'),
        explain: String.raw`<p>לגרף יש מיון טופולוגי אם ורק אם אין בו [[cycle|מעגל]] מכוון (הוא [[dag|DAG]]). בגרף של המבחן יש מעגל אחד בלבד, $C \to A \to B \to C$ (משקלו $2 + 2 + 5 = 9$). הסרת אחת משלוש הקשתות שלו מבטלת אותו, והסרת כל קשת אחרת משאירה אותו. בהדמיה מסירים קשת ורואים מעגל או מיון טופולוגי. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="removeForTopo"></div>',
        taught: ['topological-sort', 'w4-r-dfs'] },

      { id: 'x22-24', part: 'B', title: 'כמה קשתות להוסיף למעגל אוילר מכוון', page: '2022E4', open: true,
        stem: String.raw`<p>♣ 4. (4 נק') נסמן ב-x את <strong>המספר המינימלי</strong> של קשתות שניתן <strong>להוסיף</strong> לגרף G כך שיתקבל גרף מכוון <strong>[[simple-digraph|פשוט]]</strong> שיש בו <strong>[[euler-cycle|מעגל אוילר]] מכוון</strong>.</p>
<p>השלימו: ${ltr('x=')}</p>
<p>עבור ערך x לעיל, רשמו קבוצה אחת של x קשתות שאם יתווספו לגרף, יתקבל גרף מכוון פשוט שיש בו מעגל אוילר מכוון.</p>`,
        solution: en('x = 3') + en('DS, DB, AS'),
        explain: String.raw`<p>בגרף מכוון [[connected|קשיר]] יש מעגל אוילר אם ורק אם לכל צומת [[in-degree]] שווה ל-[[out-degree]] ({{2L26}}). בגרף של המבחן: $S$ (נכנסות 0, יוצאות 2), $A$ (2, 1), $B$ (1, 2), $C$ (2, 2), $D$ (2, 0). ל-$A$ חסרה קשת יוצאת אחת ול-$D$ שתיים, וכל קשת שמוסיפים נותנת קשת יוצאת לצומת אחד בלבד, ולכן צריך לפחות 3. הקשתות $DS$, $DB$, $AS$ מאזנות את כולם, והגרף נשאר פשוט: $AS$ הפוכה ל-$SA$, וזה מותר ([[anti-parallel]]). נבדק: אין פתרון עם קשת אחת או שתיים, ו-$\{DS, DB, AS\}$ היא ==הקבוצה היחידה== של 3 קשתות. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="eulerAddDirected"></div>',
        taught: ['w2-digraph', 'simple-directed', 'w2-cycle-condition'] },

      { id: 'x22-25a', part: 'B', title: 'Dijkstra על הגרף עם הקשת השלילית: האם המק"בים נכונים?', page: '2022E4',
        stem: String.raw`<p>♣ 5. (6 נק') ענת לא שמה לב שבגרף G יש קשת שמשקלה שלילי והריצה עליו את אלג' [[dijkstra|Dijkstra]].</p>
<p>א. (2 נק') האם המק"בים חושבו נכון (הקיפו) ?</p>`,
        options: ['כן', 'לא'],
        answer: 0,
        solution: '',
        explain: String.raw`<p>הקשת השלילית היחידה היא $S \to A$, והיא יוצאת מהמקור. אחרי $S$ יוצא מהתור $A$ עם $-6$, אחריו $B$ עם $-4$, $C$ עם $1$ ו-$D$ עם $3$. אלה בדיוק הערכים ש-Bellman-Ford מוצא בסעיף 1. סעיף ב מראה שזה לא מקרה. בהנפשה, Dijkstra על הגרף של המבחן. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dijkstra" data-presets="x22b" data-preset="x22b" data-modes="pq"></div>',
        taught: ['w5-dijkstra', 'w5-negative', 'w5-bf'] },

      { id: 'x22-25b', part: 'B', title: 'הוכחה: קשת שלילית אחת שיוצאת מהמקור לא מקלקלת את Dijkstra', page: '2022E4', open: true,
        stem: String.raw`<p>ב. (4 נק') <strong>הוכיחו או הפריכו</strong> (שימו לב – הטענה כללית, ואינה מתייחסת רק לגרף שבאיור):</p>
<p>יהי G גרף ממושקל ומכוון, חסר [[negative-cycle|מעגלים שליליים]], שלכל הקשתות בו משקל אי-שלילי, מלבד אולי קשת אחת שיוצאת מצומת המקור s.</p>
<p><strong>טענה:</strong> ${ltr('[[dijkstra|Dijkstra]](G,s)')} יתן פלט נכון.</p>`,
        solution: en('Proof:  If there is no negative weight edge, we know that the output is correct. Assume that w(sa) is negative. In the first iteration, relax(s,a) is performed and it holds that a.d=w(sa). Since there are no negative weights in the rest of the graph, d(s,a)=w(sa)=a.d. Being the only node with negative d, node a is the next to leave the Q. For all other vertices, the proof of Dijkstra is valid.'),
        explain: String.raw`<p>למה "the proof of Dijkstra is valid" לשאר הצמתים: ההוכחה של {{5L30}} מסתכלת על מסלול קצר ביותר ל-$u$ ועל הצומת הראשון בו שעוד בתור, ומשתמשת בכך שהקשתות ==אחריו== במסלול אי-שליליות. אחרי ש-$s$ ו-$a$ יצאו מהתור, הקשת השלילית $(s,a)$ נמצאת כולה בתוך הקבוצה שיצאה, ולכן כל הקשתות שההוכחה צריכה הן אי-שליליות. ובדיקה ממוחשבת: על 11,863 גרפים אקראיים שבהם הקשת השלילית יוצאת מ-$s$, Dijkstra צדק בכולם. כשהקשת השלילית לא יוצאת מ-$s$, הוא טעה ב-230 מתוך 15,467. בהדמיה, גרף קטן (נוסף לאתר) שבו בוחרים איזו קשת שלילית. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="negFromSource"></div>',
        taught: ['w5-dijkstra-proof', 'w5-negative', 'w5-r-ex4'] },

      /* ---------------- Question 3 ---------------- */
      { id: 'x22-3', part: 'C', title: 'בולען בצומת b: שני עותקים של הגרף ו-Dijkstra', page: '2022E5', open: true,
        stem: String.raw`<p>♣ שאלה 3 (26 נק')</p>
<p>נתון גרף מכוון $G = (V, E)$ וצומת מקור ${ltr('s∈V')}. לכל קשת ${ltr('e∈E')} נתון משקל $w(e) \ge 0$. הגרף מתאר רשת כבישים, ומשקל הקשת $e$ מתאר את זמן הנסיעה בדקות בכביש המתאים. נתון צומת $b$ שנפער בו בולען. ידוע ש-$b \ne s$. מעבר בצומת $b$ נמשך 10 דק'. בנוסף, המעבר בבולען מזיק לרכב ומאט פי 2 את קצב הנסיעה לכל המשך המסלול, כלומר נסיעה בכביש $e$ אחרי מעבר בצומת $b$ נמשכת $2 \cdot w(e)$ דקות.</p>
<p><strong>הציעו אלגוריתם יעיל</strong> המחשב לכל צומת שאין בו בולען, כלומר לכל $v \in V \setminus \{b\}$, את זמן הנסיעה הקצר ביותר מ-s ל-v. תארו את האלגוריתם במילים ובאופן פורמלי, הוכיחו את נכונותו (כיתבו את הטענה המרכזית והצדיקו אותה בפיסקה אחת), ציינו ונמקו את סיבוכיות הזמן.</p>`,
        solution: en(sub(`Algorithm:<br>1. Build a directed graph G'=(V', E'), where<br>V’= V0 ∪ V1  (two copies of V). Denote by v<sub>i</sub> the vertex v in copy i.<br>E’: For every (u,v)∈E, u≠b, E’ includes the edges (u0,v0) and (u1,v1), with w(u0,v0)= w(u,v) and w(u1,v1)= 2w(u,v). In addition, for every (b,v)∈E, E' includes the edge (b1, v1), with w(b1,v1)=2w(b,v). Finally, E' includes the edge (b0,b1) with w(b0,b1)=10.<br>2. Run Dijkstra alg.on G', with s0 as source.<br>3. For all v∈V-{b} return min{d(s0,v0), d(s0, v1)}.`))
          + en(sub('Idea: The graphs induced by V0 and V1 are copies of G. There are no edges that leave b0, except for the edge (b0, b1) whose weight is 10, and is the only edge that enables a transition from V0 to V1. Edge weights in the second copy are doubled.'))
          + en(sub(String.raw`Main claim: For every v in $V \setminus \{b\}$,<br>(i) G’ includes a path of length k from s0 to v0 iff G includes a path of length k from s to v that does not pass in b.<br>(ii) G’ includes a path of length k0+2k1+10 from s0 to v1 iff G includes a path of length k0 from s to b and a path of length k1 from b to v.<br>In particular, the correctness of Dijkstra implies that d(s0, v0) is the fastest time to reach v by a path that does not include b, and d(s0, v1) is the fastest time to reach v by a path that passes in b and suffers from the corresponding delays.`))
          + en(sub('Explanation: The construction of G\' ensures that a path from s0 to any node in V1 consists of some prefix in V0, then the edge (b0,b1) followed by a suffix in V1. The weight of (b0,b1) and the fact that edges in the second copy have double-weight, reflect the corresponding delay. A path that does not pass in the sinkhole, corresponds to a path from s0 to v0 and its weight is not affected by the sinkhole.'))
          + en(sub('Time Complexity:<br>1. In G\' |V\'|=2|V|, |E\'|≤2|E|+1.  Building G\': Θ(|E|\'+|V|\') = Θ(|E|+|V|)<br>2. Running Dijkstra on G\' (assuming implementation with Fibonacci heap):  Θ(|E’| + |V’| log |V’|)= Θ(|E| + |V| log |V|)<br>3. Output: Θ(|V|)<br>4. All together: Θ(|E|+|V|log|V|).')),
        explain: String.raw`<p>זו הטכניקה של [[graph-replication|עותקים של הגרף]], כמו ב<a href="#e-w6-gas">בעיית תחנות הדלק</a>: העותק שבו נמצאים אומר אם כבר עברנו בבולען. מ-$V_1$ אין קשת חזרה ל-$V_0$, ולכן מסלול ל-$v_1$ עובר ב-$(b_0, b_1)$ פעם אחת בדיוק. המשקלים אי-שליליים, ולכן Dijkstra מתאים ל-$G'$. בהנפשה, Dijkstra על $G'$ של רשת לדוגמה (נוספה לאתר). בהדמיה שאחריה לוחצים על צומת $v$ ורואים את שתי הדרכים אליו, בלי הבולען ודרכו, ואת המינימום. התשובה נבדקת מול חיפוש על כל המסלולים עם הכלל של השאלה (וגם על 4,000 גרפים אקראיים). השמות $s_0$, $v_1$ וכן הלאה הם של הפתרון. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dijkstra" data-presets="x22c" data-preset="x22c" data-modes="pq"></div><div class="ex-mount" data-lazy-ex="sinkhole"></div>',
        taught: ['w6-copies', 'w6-gas', 'w5-dijkstra', 'w5-dijkstra-time'] },

      /* ---------------- Question 4 ---------------- */
      { id: 'x22-41', part: 'D', title: 'כמה קשתות אפשר להוריד מ-G₂,ₙ ולהישאר קשיר היטב', page: '2022E6',
        stem: String.raw`♣ 4.1 מהו המספר המקסימלי של קשתות שניתן להוריד מ[[de-bruijn-graph|גרף דה-ברוין]] ${ltr('G<sub>2,n</sub>')} כך שהגרף המתקבל הוא [[strongly-connected|קשיר היטב]] (strongly connected)?`,
        options: ['$2$', '$2^{n-2}$', '$2^{n-1}$'],
        answer: 2,
        solution: en('We proved in the recitation that every De-Bruijn graph has a Hamiltonian cycle. This cycle has length $2^{n-1}$.  The existence of a Hamilton cycle implies that the graph is strongly connected.'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ הנימוק מראה רק שאפשר להוריד $2^{n-1}$, לא שאי אפשר יותר</span><p>הפתרון מראה ש==אפשר== להוריד $2^{n-1}$ קשתות: ב-$G_{2,n}$ יש $2^n$ קשתות ($2^{n-1}$ צמתים, ומכל צומת יוצאות 2), ואם משאירים רק את [[hamiltonian-cycle|מעגל המילטון]], שיש בו $2^{n-1}$ קשתות, מורידים $2^n - 2^{n-1} = 2^{n-1}$. חסר החלק השני: אי אפשר להוריד יותר. בגרף קשיר היטב עם יותר מצומת אחד, מכל צומת חייבת לצאת קשת לצומת אחר, ולכן נשארות לפחות $2^{n-1}$ קשתות. ו"We proved in the recitation that every De-Bruijn graph": התרגול הוכיח זאת ל-$G_{2,n}$ ({{2R32}}), וזה מה שהשאלה צריכה. {{added}}</p></aside>`,
        explain: String.raw`<p>נבדק בחיפוש על כל תתי-הקבוצות של הקשתות: ל-$n = 2, 3, 4$ המספר המקסימלי הוא $2, 4, 8$, כלומר $2^{n-1}$. התשובה "2" נכונה רק ל-$n = 2$, ו-$2^{n-2}$ קטן מהמקסימום. בהדמיה מורידים קשתות מ-$G_{2,3}$ ומ-$G_{2,4}$, והקשירות נבדקת אחרי כל לחיצה. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="deBruijnStrong"></div>',
        taught: ['w2-de-bruijn-graph', 'w2-r-gn-hamilton', 'r-strongly-connected'] },

      { id: 'x22-42', part: 'D', title: 'Floyd-Warshall על DAG ממוין: מתי δ(a,b) יורד ב-c', page: '2022E6',
        stem: String.raw`♣ 4.2 מריצים את אלגוריתם [[floyd-warshall|Floyd-Warshall]] על גרף מכוון חסר מעגלים ([[dag|DAG]]). ידוע שהסדרה ${ltr('1,2,…,n')} מהווה [[topo-sort|מיון טופולוגי]] של הגרף. עבור שלושה צמתים שונים a,b,c (שלושה אינדקסים בין 1 ל-n), מתקיים ש- $\delta^c(a,b) < \delta^{c-1}(a,b)$.`,
        options: [`בהכרח ${ltr('a&lt;b&lt;c')}`, `בהכרח ${ltr('a&lt;c&lt;b')}`, 'יתכן שאף אחד מהתנאים לעיל לא מתקיים'],
        answer: 1,
        solution: en(String.raw`The fact that  $\delta^c(a,b) < \delta^{c-1}(a,b)$ implies that there is a path with finite length from a to c, and a path with finite length from c to b, therefore a must come before c in the topological sort and c must come before b in the topological sort.`),
        explain: String.raw`<p>[[delta-k|$\delta^c(a,b)$]] קטן מ-$\delta^{c-1}(a,b)$ רק אם ==המסלול החדש עובר ב-$c$==: $\delta^c(a,b) = \delta^{c-1}(a,c) + \delta^{c-1}(c,b)$ ({{6L23}}), ושני הערכים סופיים. במיון טופולוגי כל קשת הולכת ממספר קטן לגדול, ולכן מסלול מ-$a$ ל-$c$ אומר $a < c$, ומסלול מ-$c$ ל-$b$ אומר $c < b$. בדיקה ממוחשבת על 600 DAGs אקראיים: 3,324 ירידות, ובכולן $a < c < b$. בהנפשה, Floyd-Warshall על DAG לדוגמה (נוסף לאתר), ובהדמיה שאחריה עוקבים אחרי $\delta^k(2,6)$: הוא יורד ב-$k = 3$ וב-$k = 5$, שניהם בין 2 ל-6. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="floydWarshall" data-presets="x22" data-preset="x22"></div><div class="ex-mount" data-lazy-ex="fwFirstDrop" data-graphs="2022E42"></div>',
        taught: ['w6-delta', 'w6-fw', 'topological-sort'] },

      { id: 'x22-43', part: 'D', title: 'Bellman-Ford: שני מסלולים קצרים ביותר, עם k₁ ו-k₂ קשתות', page: '2022E7',
        stem: String.raw`♣ 4.3 יהי ${ltr('G=(V,E)')} גרף מכוון וממושקל, ללא [[negative-cycle|מעגלים שליליים]]. יהי ${ltr('v∈V')} כך שיש בגרף שני מסלולים קצרים ביותר מ-s ל-v. האחד מכיל $k_1$ קשתות והשני מכיל $k_2$ קשתות. מריצים את אלגוריתם [[bellman-ford|Bellman-Ford]] על הגרף עם s כמקור.`,
        options: [
          String.raw`בהכרח מתקיים ש-${ltr('v.d=d(s,v)')} אחרי $\min(k_1, k_2)$ איטרציות ([[sweep|sweeps]]).`,
          String.raw`בהכרח מתקיים ש-${ltr('v.d=d(s,v)')} אחרי $\max(k_1, k_2)$ איטרציות (sweeps), ויתכן ${ltr('v.d&gt;d(s,v)')} אחרי $\min(k_1, k_2)$ איטרציות.`,
          String.raw`בהכרח מתקיים ש-${ltr('v.d=d(s,v)')} אחרי $\max(k_1, k_2)$ איטרציות (sweeps), ויתכן ${ltr('v.d&lt;d(s,v)')} אחרי $\min(k_1, k_2)$ איטרציות.`,
        ],
        answer: 0,
        solution: en(String.raw`Let k= $\min(k_1, k_2)$. Since there exists a shortest path that consists of k edges, we have that v.d = d(s,v) after k sweeps.`),
        explain: String.raw`<p>זו הטענה של {{5L49}}: אם יש מסלול קצר ביותר מ-$s$ ל-$v$ עם $k$ קשתות, אחרי $k$ sweeps $v.d = d(s,v)$, בכל סדר של הקשתות. ה-sweep ה-$i$ מבצע [[relax]] על הקשת ה-$i$ של המסלול אחרי שהקודמת לה כבר נכונה. האפשרות השלישית בלתי אפשרית בכל מקרה: תמיד $v.d \ge d(s,v)$ ({{4L43}}). בהנפשה, גרף לדוגמה (נוסף לאתר) עם המסלולים $s \to v$ (קשת אחת) ו-$s \to p \to q \to v$ (שלוש), שניהם במשקל 4. בשני הסדרים $v.d = 4$ כבר אחרי ה-sweep הראשון. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="bellmanFord" data-presets="x22b,x22c" data-preset="x22b" data-modes="stop"></div>',
        taught: ['w5-bf-proof', 'w5-bf', 'w6-r-edges'] },
    ],
  };
})();
