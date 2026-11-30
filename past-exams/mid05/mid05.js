/* ==========================================================================
   Past exam: midterm, 20.12.2005 (Exams/MidTermExams/mid05sol.pdf).
   Data only: js/exam.js turns it into the page. The stems, options and the
   official solutions (blue in the PDF, in English; the underlined option is the
   answer) are copied word for word. `explain` and `notes` are the site's, tagged
   {{added}}. Every answer is checked against what its visualization computes:
   tools/checks/exam-mid05.js.
   ========================================================================== */
(function () {
  const A = window.Algorithms, P = A.ssspPreset;
  const G = window.Exercises.graphs;
  const box = { width: 500, height: 290 };

  /* Animation presets for this exam only, so the weekly pages never list them */
  A.bellmanFord.presets.x05a = Object.assign(P('2005E2a'), { watch: 'v' });
  A.bellmanFord.presets.x05b = Object.assign(P('2005E2b'), { watch: 'v' });
  /* A4: the exam gives no lists. BFS needs s to list v before a (so that v marks u);
     the two DFS runs are the solution's two executions: s picks a first, then v first */
  const c4 = G['2005E4'];
  A.bfs.presets.x05 = Object.assign({ title: 'The cycle s-v-u-a-s, s lists v first', undirected: true, nodes: c4.nodes, start: 's',
    adj: { s: ['v', 'a'], v: ['s', 'u'], u: ['v', 'a'], a: ['s', 'u'] } }, box);
  A.dfs.presets.x05a = Object.assign({ title: 'DFS(s), s selects a first', undirected: true, nodes: c4.nodes, start: 's',
    adj: { s: ['a', 'v'], v: ['s', 'u'], u: ['v', 'a'], a: ['s', 'u'] } }, box);
  A.dfs.presets.x05b = Object.assign({ title: 'DFS(s), s selects v first', undirected: true, nodes: c4.nodes, start: 's',
    adj: { s: ['v', 'a'], v: ['s', 'u'], u: ['v', 'a'], a: ['s', 'u'] } }, box);
  /* A5: the exam's graph. y lists z before x (added), so the queue gives yzxw */
  A.toposort.presets.x05 = Object.assign({ title: 'The exam\'s graph (page 2)', nodes: G['2005E5'].nodes, adj: { y: ['z', 'x'], x: [], z: ['w'], w: [] } }, box);
  A.dijkstra.presets.x05a = P('2005E8a');
  A.dijkstra.presets.x05b = P('2005E8b');
  /* B4: the solution's 4-cycle (question 3 is pointed out), and the lecture graph of 3L31 with its lists (3L49) */
  const c9 = G['2005E9'];
  A.mystery.presets.x05a = Object.assign({ title: 'The cycle s-a-b-c-s (the solution\'s example)', undirected: true, nodes: c9.nodes, adj: c9.lists, start: 's', gaps: true }, box);
  A.mystery.presets.x05b = Object.assign({}, A.dfs.presets.lecture, { title: 'The lecture graph (3L31, lists of 3L49)' });

  const en = s => `<span class="en" dir="ltr" lang="en">${s}</span>`;

  window.EXAM = {
    id: 'mid05',
    pdf: 'Exams/MidTermExams/mid05sol.pdf',
    title: 'בוחן אמצע סמסטר, 20.12.2005',
    deck: '2005E',
    deckInfo: { name: 'בוחן 2005', kind: 'בוחן', unit: 'עמוד', of: 'מתוך', count: 4, path: '../../assets/exams/mid05/P-', wide: false },
    parts: [
      { id: 'A', kind: 'mc', title: 'חלק א\'', sub: '40 = 5·(4+4) נקודות',
        note: 'עבור כל אחת מהשאלות הבאות הקיפו את העיגול המתאים לתשובה הנכונה ונמקו בקצרה במקום המוקצה לכך בלבד. בכל שאלה יינתנו 4 נקודות עבור בחירת התשובה הנכונה ו-4 נקודות עבור הנימוק.' },
      { id: 'B', kind: 'mixed', title: 'חלק ב\'', sub: '60 נקודות' },
    ],
    questions: [
      /* ---------------- Part A ---------------- */
      { id: 'x05-a1', part: 'A', title: 'גרף דו-צדדי עם מעגל אוילר: סכומי הדרגות בשני הצדדים', page: '2005E1',
        stem: String.raw`נתון גרף לא מכוון, [[bipartite|דו-צדדי]] (bipartite), שיש בו [[euler-cycle|מעגל אוילר]]. נסמן ב-$V_1,V_2$ את קבוצות הצמתים בשני צידי הגרף.`,
        options: [
          String.raw`בהכרח מתקיים ש- $|V_1|$ וגם $|V_2|$ זוגי.`,
          String.raw`בהכרח מתקיים ש- $|V_1|=|V_2|$.`,
          String.raw`בהכרח מתקיים שסכום [[degree|דרגות]] הצמתים ב-$V_1$ שווה לסכום דרגות הצמתים ב-$V_2$.`,
        ],
        answer: 2,
        solution: en('This claim is valid for any bipartite graph. Each edge adds one to the total degree of each side.') + en('Note: It is OK to give counter examples to the two other claims'),
        explain: String.raw`<p>בהדמיה שתי דוגמאות נגד: במעגל $C_6$ יש $|V_1| = |V_2| = 3$, שניהם אי-זוגיים, ולכן אפשרות 1 אינה נכונה. ב-$K_{2,4}$ יש $|V_1| = 2 \ne 4 = |V_2|$, ולכן אפשרות 2 אינה נכונה. בשניהם כל הדרגות זוגיות והגרף קשיר, ולכן יש בהם מעגל אוילר. כל קשת מחברת צומת מ-$V_1$ לצומת מ-$V_2$, ולכן שני הסכומים שווים ל-$|E|$. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="bipartiteSums"></div>',
        taught: ['bipartite', 'handshaking', 'w2-cycle-condition'] },

      { id: 'x05-a2', part: 'A', title: 'סימון סופי ב-sweep הראשון של Bellman-Ford', page: '2005E1',
        stem: String.raw`מריצים את אלגוריתם [[bellman-ford|Bellman-Ford]] על גרף מכוון קשיר עם משקלים כלשהם על הקשתות (אבל חסר [[negative-cycle|מעגלים שליליים]]), מצומת מקור $s$, הצומת $v$ מקבל את סימונו הסופי במהלך ה-[[sweep]] הראשון.`,
        options: [
          String.raw`מספר הקשתות במק"ב מ-$s$ ל-$v$ יכול להיות כל מספר בין 1 ל-$n-1$`,
          String.raw`מספר הקשתות במק"ב מ-$s$ ל-$v$ הוא לכל היותר דרגת הצומת $s$.`,
          String.raw`$v$ הוא בהכרח שכן של $s$`,
        ],
        answer: 0,
        solution: en('Assume a shortest path composed of k edges (k between 1 and n-1). If the edges appear in the list of BF in the same order as they appear in the path from s to v then the shortest path will be found during the first sweep.'),
        explain: String.raw`<p>בהנפשה, סדר הקשתות בכל sweep הוא הסדר שברשימה. בדוגמה הראשונה הקשתות של המק"ב $s - a - b - c - v$ מופיעות ברשימה לפי סדרן במסלול, ולכן $v$ מקבל את סימונו הסופי, 4, כבר ב-sweep הראשון, אף שבמסלול ==$4 = n - 1$ קשתות==. הדרגה של $s$ היא 1 ו-$v$ אינו שכן של $s$, ולכן אפשרויות 2 ו-3 אינן נכונות. בדוגמה השנייה אותו גרף, והקשתות ברשימה בסדר הפוך: $v$ מקבל את סימונו הסופי רק ב-sweep הרביעי. המונה "v.d went down" מראה מתי $v.d$ ירד. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="bellmanFord" data-presets="x05a,x05b" data-preset="x05a" data-modes="full"></div>',
        taught: ['w5-bf', 'w5-bf-order'] },

      { id: 'x05-a3', part: 'A', title: 'ב-Floyd-Warshall, δ(i,j) יורד באיטרציה השישית', page: '2005E2',
        stem: String.raw`נתון גרף $G$ עם משקלים כלשהם על הקשתות (אבל חסר מעגלים שליליים) במהלך הרצת אלגוריתם [[floyd-warshall|Floyd-Warshall]] למציאת משקל המסלולים הקצרים ביותר בין כל זוג צמתים, קיים זוג צמתים $i,j$ עבורם הערך של $\delta(i,j)$ יורד באיטרציה השישית ולא משתנה מאז חישוב [[delta-k|$\delta^6(i,j)$]] ועד סיום הריצה.`,
        options: [
          String.raw`קיים מק"ב בין $i$ ל-$j$ שמשתתפות בו 6 קשתות לכל היותר.`,
          String.raw`קיים מק"ב בין $i$ ל-$j$ שעובר בצומת '6'`,
          String.raw`קיים מק"ב בין $i$ ל-$j$ שעובר בכל הצמתים $\{1,2,3,4,5,6\}$.`,
        ],
        answer: 1,
        solution: en('If the value is updated during the 6<sup>th</sup> iteration then it must be that vertex ‘6’ participates in the path, but it doesn’t mean that all vertices in {1,2,3,4,5,6} do – it is only guaranteed that no other vertices can be middle vertices in the path. It is however possible that all these 6 vertices will be in the shortest path, and in this case it is composed of 7 edges (i,j are also in the path) – this contradicts the first option.'),
        explain: String.raw`<p>$\delta^6(i,j) < \delta^5(i,j)$, ולכן המסלול הקצר ביותר שצמתי הביניים שלו ב-$\{1,\dots,6\}$ עובר ב-6. הערך לא משתנה עד הסוף, ולכן $\delta^6(i,j) = \delta^n(i,j)$ והמסלול הזה הוא מק"ב. בהדמיה אפשרות 1 נכשלת על גרף שבו המק"ב היחיד הוא $7 - 1 - 2 - 3 - 4 - 5 - 6 - 8$ (7 קשתות), ואפשרות 2 מתקיימת בו. אפשרות 3 נכשלת על גרף שבו המק"ב היחיד הוא $7 - 6 - 8$. דומה ל<a href="#e-w6-r-ex2">תרגול 6, תרגיל 2</a>. {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="fwClaims" data-set="2005E3"></div>',
        taught: ['w6-delta', 'w6-fw', 'w6-r-ex2'] },

      { id: 'x05-a4', part: 'A', title: 'אחרי BFS: באיזה סדר DFS(s) מסמן את u ו-v?', page: '2005E2',
        stem: String.raw`$G$ גרף לא מכוון. מבצעים [[bfs|BFS]] מצומת $s$. במהלך הריצה הצומת $v$ מסמן את הצומת $u$. כלומר, $v$ מסומן תחילה והקשת $(v,u)$ משתתפת ב[[spanning-tree|עץ הפורש]] המתקבל.`,
        options: [
          String.raw`בכל ביצוע של [[dfs|DFS]](s) על הגרף אז $v$ יסומן לפני $u$.`,
          String.raw`יתכן ביצוע של DFS(s) שבו $v$ מסומן לפני $u$, ויתכן ביצוע של DFS(s) שבו $u$ מסומן לפני $v$.`,
          String.raw`אם $u$ ו-$v$ נמצאים על [[cycle|מעגל]] משותף אז בכל ביצוע של DFS(s), $v$ יסומן לפני $u$.`,
        ],
        answer: 1,
        solution: en('Consider a cycle s-v-u-a-s. v is closer to s than u so in BFS it will be marked first. In a DFS execution in which s selects ‘a’ as its first neighbor u is marked before v, while in a DFS execution in which s selects ‘v’ as its first neighbor v is marked before u.'),
        explain: String.raw`<p>במעגל $s - v - u - a - s$, הצומת $u$ שכן גם של $v$ וגם של $a$. ב-BFS(s), $v$ מסמן את $u$ רק אם $v$ יוצא מהתור לפני $a$, כלומר אם ברשימת השכנים של $s$ הצומת $v$ לפני $a$. זו ההנפשה הראשונה. שתי הנפשות ה-DFS הן שני הביצועים של הפתרון: כש-$s$ בוחר קודם את $a$, הסדר הוא $s, a, u, v$, וכש-$s$ בוחר קודם את $v$, הסדר הוא $s, v, u, a$. $u$ ו-$v$ נמצאים על מעגל משותף, ולכן אותה דוגמה מפריכה גם את אפשרות 3. רשימות השכנים בהנפשות נוספו: המבחן לא נותן רשימות. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="bfs" data-presets="x05" data-preset="x05"></div><div class="algo-mount" data-lazy-algo="dfs" data-presets="x05a,x05b" data-preset="x05a"></div>',
        taught: ['w4-bfs', 'w3-dfs'] },

      { id: 'x05-a5', part: 'A', title: 'הסדרה yzxw: מיון טופולוגי בתור או במחסנית?', page: '2005E2',
        stem: String.raw`עבור הגרף המכוון שבציור והסדרה (משמאל לימין) $yzxw$
<div class="ex-mount" data-ex="graphFigure" data-graph="2005E5"></div>`,
        options: [
          String.raw`הסדרה אינה מתארת [[topo-sort|מיון טופולוגי]] של הגרף.`,
          String.raw`הסדרה מתארת מיון טופולוגי שהתקבל על ידי מימוש האלגוריתם למיון טופולוגי בעזרת מחסנית.`,
          String.raw`הסדרה מתארת מיון טופולוגי שהתקבל על ידי מימוש האלגוריתם למיון טופולוגי בעזרת תור.`,
        ],
        answer: 2,
        solution: en('By definition it is a topological sort. It is achieved using a queue because otherwise, the next vertex after z should be w – that is entered to the data structure of vertices with in-degree=0 when z is processed.'),
        explain: String.raw`<p>כש-$y$ יוצא, גם $x$ וגם $z$ מקבלים [[in-degree|דרגת כניסה]] 0 ונכנסים למבנה. $w$ נכנס רק כש-$z$ יוצא. ==במחסנית== $w$, שנדחף אחרון, נשלף מיד אחרי $z$, ולכן מחסנית נותנת $yxzw$ או $yzwx$ ואף פעם לא $yzxw$. ==בתור== $x$ נכנס לפני $w$ ולכן יוצא לפניו: אם $z$ נכנס לפני $x$, מתקבל $yzxw$. בהנפשה רשימת השכנים של $y$ היא $z, x$ (תוספת: המבחן לא נותן רשימות). החליפו ל-"Stack" כדי לראות $yxzw$. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="toposort" data-presets="x05" data-preset="x05" data-mode="queue"></div>',
        taught: ['toposort-queue', 'topo-stack', 'r-queue-stack'] },

      /* ---------------- Part B ---------------- */
      { id: 'x05-b1', part: 'B', title: 'עץ מכוון עם בדיוק שני מיונים טופולוגיים', page: '2005E3', open: true,
        stem: String.raw`1. (10 נק') ציירו [[directed-tree|עץ מכוון]] מעל קבוצת הצמתים $V=\{a,b,c,d,e,f\}$ שיש לו בדיוק שני מיונים טופולוגיים חוקיים. ציינו מהם שני המיונים האפשריים.`,
        solution: `<span class="drawn" dir="ltr">a→b→c→d→e\n      ↓\n      f</span>` + en('Two possible sorts: a-b-c-d-e-f and a-b-c-d-f-e'),
        explain: String.raw`<p>זה עץ מכוון: לכל צומת חוץ מ-$a$ יש אב אחד, ו-$a$ הוא [[root|שורש]]. $a, b, c, d$ חייבים לבוא בסדר הזה, ורק $e$ ו-$f$, שניהם בנים של $d$, יכולים להתחלף. בהדמיה אפשר לשנות את האב של כל צומת ולראות כמה מיונים טופולוגיים יש (מחושב). {{added}}</p>`,
        viz: '<div class="ex-mount" data-lazy-ex="topoTree"></div>',
        taught: ['w3-directed-tree', 'topological-sort', 'valid-orders'] },

      { id: 'x05-b2', part: 'B', title: 'העץ של המילה 4234 (משפט קיילי)', page: '2005E3', open: true,
        stem: String.raw`2. (10 נק') ציירו את העץ הלא מכוון מעל קבוצת הצמתים $V=\{1,2,3,4,5,6\}$ המתקבל מהרצת האלגוריתם בהוכחת משפט קיילי עבור מילת הקלט 4234.`,
        solution: en('Just run the algorithm…'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ הפתרון הרשמי לא נותן עץ, והאלגוריתם לא נלמד בשבועות 1 עד 6</span><p>משפט קיילי (יש $n^{n-2}$ עצים על $n$ צמתים ממוספרים) וההתאמה בין עצים למילים (קוד Prüfer) לא מופיעים בהרצאות ובתרגולים שעל האתר. ההדמיה מריצה את הגרסה המקובלת: עבור כל אות במילה, משמאל לימין, מחברים אליה את הצומת הקטן ביותר שעוד לא שומש ואינו מופיע במילה מהאות הנוכחית ואילך. בסוף מחברים את שני הצמתים שנשארו. כך מתקבל העץ $1 - 4$, $5 - 2$, $2 - 3$, $3 - 4$, $4 - 6$, והמילה שלו (מסירים את העלה הקטן ביותר וכותבים את שכנו) היא שוב 4234. אם בקורס נלמדה גרסה אחרת (למשל העלה הגדול ביותר), העץ יהיה אחר. {{added}}</p></aside>`,
        viz: '<div class="ex-mount" data-lazy-ex="cayleyDecode"></div>',
        taught: ['w3-r-count', 'w3-spanning'] },

      { id: 'x05-b3a', part: 'B', title: 'דייקסטרא: u ו-v באותו מרחק מעובדים בזה אחר זה?', page: '2005E3',
        stem: String.raw`3. (15 נק') מריצים את אלגוריתם [[dijkstra|דיקסטרא]] על גרף מכוון קשיר עם משקלים חיוביים על הקשתות מצומת מקור $s$. בגרף שני צמתים $u,v$, עבורם מתקיים $d(s,u)=d(s,v)=80$. אין בגרף צמתים נוספים שמרחקם מ-$s$ הוא 80.
<p>לכל אחת מהטענות הבאות, קבע אם היא נכונה נכון ונמק בקצרה (במקום המוקצה לכך בלבד).</p>
<p>א. הצמתים $u$ ו-$v$ יעובדו בזה אחר זה.</p>`,
        answer: true,
        solution: en('Correct. We proved in class that Dijkstra’s algorithm has the property that vertices process order is according to their distance from s (from closest to furthest). Since u,v have the same distance from s, and no other vertex share this distance, they must be processed consequently.'),
        notes: String.raw`<aside class="callout caution"><span class="callout-title">⚠️ "הוכחנו בכיתה" לא מופיע בשקפים של שבוע 5</span><p>השקפים מוכיחים ש-$v.d = d(s,v)$ כש-$v$ יוצא מהתור ({{5L30}}), אבל לא שהצמתים יוצאים לפי סדר המרחק. זה נובע מהלמה: הצומת שיוצא הוא בעל $v.d$ המינימלי, ו-[[relax]] עם משקלים לא שליליים לא נותן לצומת שבתור ערך קטן מזה של הצומת שיצא. לכן הערכים שיוצאים לא יורדים, וכל אחד מהם הוא המרחק. "consequently" בפתרון פירושו "consecutively", זה אחר זה. {{added}}</p></aside>`,
        explain: String.raw`<p>בהנפשה הראשונה (גרף לדוגמה): $a$ במרחק 30, $b$ ב-60, $u$ ו-$v$ ב-80 ו-$c$ ב-95. כש-$u$ יוצא, גם $v.d$ כבר 80, כי הצומת שלפני $v$ במק"ב שלו ($b$) כבר יצא. לכן $v$ יוצא מיד אחריו. הרשימה "Output" מראה את סדר היציאה. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dijkstra" data-presets="x05a" data-preset="x05a" data-modes="pq"></div>',
        taught: ['w5-dijkstra', 'w5-dijkstra-proof'] },

      { id: 'x05-b3b', part: 'B', title: 'דייקסטרא: z שמעובד אחרי u ו-v, האם המק"ב אליו עובר דרכם?', page: '2005E3',
        stem: String.raw`ב. יהי $z$ צומת שמעובד אחרי $u$ וגם אחרי $v$ , אזי כל המסלולים הקצרים ביותר מ-$s$ ל-$z$ עוברים דרך $v$ או דרך $u$.`,
        answer: false,
        solution: en('False. Consider for example a graph with V={s,u,v,z) and E={sz,su,sv} and weight function w(sz)=123, w(su)=w(sv)=80'),
        explain: String.raw`<p>בהנפשה, הגרף של הפתרון: $u$ ו-$v$ יוצאים מהתור ב-80, ו-$z$ אחריהם ב-123. המק"ב היחיד ל-$z$ הוא הקשת $s \to z$, והוא לא עובר לא דרך $u$ ולא דרך $v$. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="dijkstra" data-presets="x05b" data-preset="x05b" data-modes="pq"></div>',
        taught: ['w5-dijkstra'] },

      { id: 'x05-b4a', part: 'B', title: 'האלגוריתם Mystery: כמה כוכביות יודפסו?', page: '2005E4', open: true,
        stem: String.raw`4. (25 נק') נתון האלגוריתם הבא:
<div class="exam-code">Main()
{
        Color all vertices Red
        Select an arbitrary vertex u
        Mystery (u)
}


Mystery(v)
{
        Color v Black
        For each neighbor u of v
                If u is Black print ‘*’
                If u is Red then Mystery(u)
}</div>
<p>מריצים את האלגוריתם על גרף קשיר ולא מכוון, $G=(V,E)$, הממומש בעזרת [[adjacency-list|Adjacency lists]]</p>
<p>1. כמה כוכביות יודפסו במהלך הריצה? הסבר.</p>`,
        solution: en('This is exactly DFS algorithm, only replace the color v Black by ‘mark v’, and remove the stars printing line.') +
          en('Each edge will be considered once from each endpoint. The first time an edge (u,v) is considered (say, during Mystery(u)), then if it is the first time that v is visited (a DFS edge) we call Mystery v, else (a backward edge) a star is printed. The second time that the edge will be considered (during Mystery(v), then again a star will be printed (since u was visited already). We know there are |V|-1 DFS edges, so altogether 2|E|-|V|+1  stars will be printed.'),
        explain: String.raw`<p>בהנפשה, הקוד של המבחן שורה אחר שורה. צומת שחור מצויר בצבע מלא, וכל כוכבית נכנסת לרשימה "Printed '*'" עם הקשת שהדפיסה אותה. ב[[tree-edge|קשת עץ]] מודפסת כוכבית אחת, כשהבן רואה את אביו השחור. בכל קשת אחרת מודפסות שתיים, אחת מכל קצה. במעגל של הפתרון יש 4 צמתים ו-4 קשתות, ולכן יודפסו 5 כוכביות. בגרף של ההרצאה יש 8 צמתים ו-11 קשתות, ולכן יודפסו 15. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="mystery" data-presets="x05a,x05b" data-preset="x05a"></div>',
        taught: ['w3-dfs', 'w3-edge-class'] },

      { id: 'x05-b4b', part: 'B', title: 'סיבוכיות הזמן והמקום של Mystery', page: '2005E4', open: true,
        stem: String.raw`2. מהי סיבוכיות הזמן וסיבוכיות המקום של האלגוריתם? הסבר`,
        solution: en('Time: like DFS – O(|E|) – we traverse the graph along the edges, when a vertex v is considered there are degree(v) neighbors that are considered. All together we get Σ<sub>v</sub>deg(v)=2|E| = (O|E|).') +
          en('Space: The data structure takes O(|E|+|V|), in a connected graph this is equal to O(|E|). The recursion depth is at most O(|V|), so all together it is still O(|E|).'),
        explain: String.raw`<p>בהנפשה של השאלה הקודמת, המונה של השורה "For each neighbor u of v" מגיע בסוף ל-$\sum_v deg(v) = 2|E|$, והמשתנה "recursion depth" מראה את עומק המחסנית, שאינו עולה על $|V|$. הסיבוכיות $O(|E|)$ במקום כוללת את רשימות השכנים של הקלט. מעבר לקלט, האלגוריתם צריך רק צבע לכל צומת ומחסנית רקורסיה, כלומר $O(|V|)$. זה כמו <a href="#e-w3-complexity">הסיבוכיות של DFS</a>. {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="mystery" data-presets="x05b,x05a" data-preset="x05b"></div>',
        taught: ['w3-complexity', 'adjacency-list'] },

      { id: 'x05-b4c', part: 'B', title: 'צומת אדום עם שני שכנים שחורים', page: '2005E4',
        stem: String.raw`3. האם הטענה הבאה נכונה? הסבר.
<p>אם במהלך האלגוריתם יש צומת הצבוע אדום שיש לו שני שכנים הצבועים בשחור אז שני השכנים מחוברים ביניהם.</p>`,
        answer: false,
        solution: en('False: Consider a cycle s-a-b-c-s. Say that s is selected in main and it selects a as its first neighbor. Then a selects b as its neighbor, and mytery (b) begins. After b is colored black vertex c is red, and it has two neighbors (s and b) that are black while there is no edge s-b.'),
        explain: String.raw`<p>בהנפשה, במעגל של הפתרון: ברגע ש-$b$ נצבע שחור, $c$ (מצויר באדום) עדיין אדום, ושני שכניו, $s$ ו-$b$, שחורים, ואין קשת $s - b$. ההודעה של אותה שורה אומרת זאת. רשימות השכנים בהנפשה נוספו ($s$: $a, c$ וכן הלאה). {{added}}</p>`,
        viz: '<div class="algo-mount" data-lazy-algo="mystery" data-presets="x05a" data-preset="x05a"></div>',
        taught: ['w3-dfs'] },
    ],
  };
})();
