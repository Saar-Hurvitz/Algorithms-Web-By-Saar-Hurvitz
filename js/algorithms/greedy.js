/* ==========================================================================
   Frame generators for the greedy algorithms of week 7, drawn by GreedyView
   (js/greedy-view.js): activity selection (7L21), supermarket sale (7L28), the
   cashier's algorithm (7L32), job assignment (7R6) and filling gas (7R17).
   The code lines are the slides' own words. Pure logic, no DOM.
   ========================================================================== */
window.Algorithms = window.Algorithms || {};

(function () {
  const G = Exercises.graphs, L = GraphLogic;
  const sub = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');

  function tracer() {
    const frames = [], counts = {};
    const snap = (line, msg, scene, extra = {}) => {
      if (line != null) counts[line] = (counts[line] || 0) + 1;
      frames.push(Object.assign({ line, msg, counts: { ...counts }, vars: [] }, scene, extra));
    };
    return { frames, snap };
  }

  /* ------------------------------------------------------------------------
     Activity selection (7L21) on the activities of 7L19
     ------------------------------------------------------------------------ */
  function buildActivity(presetId) {
    const g = G[presetId], acts = g.acts, T = Math.max(...acts.map(a => a.f));
    const X = t => 40 + t * (920 / T);
    const code = [
      { n: 1, text: 'Sort the activities by finish time.' },
      { n: 2, text: 'Select the first activity.' },
      { n: 3, text: 'Then select the next activity in sorted list which starts after previous activity finishes.' },
      { n: 4, text: 'Repeat until no more activities.' },
    ];
    const sections = [{ id: 'greedy', title: 'Greedy algorithm', slide: '7L21', from: 1, to: 4 }];
    const { frames, snap } = tracer();
    const run = L.activityGreedy(acts), sorted = run.sorted;
    const state = {}, rowOf = {};
    let sortedLayout = false, last = null;
    acts.forEach(a => { rowOf[a.id] = a.row; });
    const axisY = 262;
    const ticks = Array.from({ length: T / 10 + 1 }, (_, i) => ({ x: X(i * 10), text: String(i * 10) }));
    const scene = cur => ({
      axis: { y: axisY, ticks },
      items: acts.map(a => ({ id: a.id, kind: 'bar', x: X(a.s), w: X(a.f) - X(a.s), y: sortedLayout ? 14 + sorted.indexOf(a.id) * 27 : 40 + rowOf[a.id] * 46, h: 8,
        text: sortedLayout ? `a${sub(a.id)}` : String(a.id), sub: sortedLayout ? `[${a.s}, ${a.f}]` : '', state: a.id === cur ? 'cur' : state[a.id] || '' })),
      marks: last == null ? [] : [{ id: 'last', x: X(last), y: 0, h: axisY, text: `finish ${last}` }],
      vars: [`chosen = {${acts.filter(a => state[a.id] === 'pick').map(a => a.id).join(', ')}}`, ...(last == null ? [] : [`last finish = ${last}`])],
    });
    snap(null, `The ${acts.length} activities of 7L19, drawn as on the slide. Each bar runs from its start time sᵢ to its finish time fᵢ (the times are read off the drawing). Two activities conflict when their bars overlap.`, scene());
    sortedLayout = true;
    snap(1, `Sort by finish time: ${sorted.map(x => `a${sub(x)}`).join(', ')}. One activity per line now, earliest finish at the top. (The slide numbers them so that f₁ ≤ f₂ ≤ … ≤ f${sub(acts.length)}, so the order is 1 to ${acts.length}.)`, scene());
    run.steps.forEach((st, k) => {
      const a = acts.find(x => x.id === st.id);
      if (k === 0) {
        state[a.id] = 'pick'; last = a.f;
        snap(2, `Select the first activity, a${sub(a.id)}: it finishes earliest, at ${a.f}. The [[greedy-choice-property|greedy-choice property]] says some optimal solution contains it.`, scene(a.id));
        return;
      }
      const prevLast = last;
      if (st.take) { state[a.id] = 'pick'; last = a.f; } else state[a.id] = 'rej';
      snap(3, st.take
        ? `a${sub(a.id)} starts at ${a.s}, after the previous chosen activity finishes (${prevLast}): select it. The next one must start after ${a.f}.`
        : `a${sub(a.id)} starts at ${a.s}, before ${prevLast}, when the previous chosen activity finishes: it conflicts, so skip it.`, scene(a.id), { pop: st.take });
    });
    const best = L.activityBest(acts);
    snap(4, `No more activities. Greedy chose ${run.chosen.map(x => `a${sub(x)}`).join(', ')}: ${run.chosen.length} activities. Trying every subset, the largest set without conflicts also has ${best.size}, so greedy is optimal here. (The slide colors another optimal set purple: ${g.purple.join(', ')}.)`,
      scene(), { result: { ok: run.chosen.length === best.size, order: run.chosen } });
    return { frames, code, sections, height: 290 };
  }

  /* ------------------------------------------------------------------------
     Supermarket sale (7L28) on the example of 7L27
     ------------------------------------------------------------------------ */
  function buildSupermarket(presetId) {
    const prices = G[presetId].prices, n2 = prices.length;
    const code = [
      { n: 1, text: 'Sort the items X = {p₁, p₂, …, p₂ₙ} by cost in non-increasing order.' },
      { n: 2, text: 'Return (p₁, p₂), (p₃, p₄), …, (p₂ₙ₋₁, p₂ₙ).' },
    ];
    const sections = [{ id: 'alg', title: 'Algorithm', slide: '7L28', from: 1, to: 2 }];
    const { frames, snap } = tracer();
    const g = L.supermarketGreedy(prices);
    const slot = i => 60 + i * (880 / n2);
    /* tokens keep their input index as id; place = where each token sits */
    const order = prices.map((_, i) => i).sort((a, b) => prices[b] - prices[a]);
    let sortedNow = false, paired = 0, total = 0;
    const scene = () => {
      const items = [];
      prices.forEach((p, i) => {
        const rank = sortedNow ? order.indexOf(i) : i;
        const pairIdx = Math.floor(rank / 2);
        const inPair = sortedNow && pairIdx < paired;
        const x = inPair ? 120 + pairIdx * 420 + (rank % 2) * 130 : slot(rank);
        items.push({ id: `p${i}`, kind: 'token', x, y: inPair ? 150 : 40, text: String(p), sub: sortedNow ? `p${sub(rank + 1)}` : `p${sub(i + 1)}`,
          state: inPair ? (rank % 2 ? 'done' : 'pick') : '' });
      });
      for (let k = 0; k < paired; k++) {
        const [x, y] = g.pairs[k];
        items.push({ id: `box${k}`, kind: 'shade', x: 100 + k * 420, w: 300, y: 128, h: 86, text: `pay ${x} + ${y}/2 = ${L.pairCost(x, y)}`, sub: '' });
      }
      return { items, marks: [], axis: null };
    };
    snap(null, `${n2} products, with prices ${prices.join(', ')} (7L27). In every pair, the cheaper product costs half.`, scene());
    sortedNow = true;
    snap(1, `Sort by cost, highest first: ${g.sorted.join(', ')}. They are now called p₁, …, p${sub(n2)} in this order.`, scene());
    g.pairs.forEach(([x, y], k) => {
      paired = k + 1; total += L.pairCost(x, y);
      snap(2, `Pair (p${sub(2 * k + 1)}, p${sub(2 * k + 2)}) = (${x}, ${y}): the pair costs ${x} + ${y}/2 = ${L.pairCost(x, y)}. Running total: ${total}.`, scene(), { vars: [`total = ${total}`] });
    });
    const all = L.allPairings(prices), best = Math.min(...all.map(p => p.total));
    snap(null, `Done: the pairs ${g.pairs.map(p => `(${p.join(', ')})`).join(', ')} cost ${g.total} in total, as 7L27 computes. Of all ${all.length} ways to pair the products, the cheapest costs ${best}.`,
      scene(), { vars: [`total = ${g.total}`], result: { ok: g.total === best, order: g.pairs.map(p => p.join('+')) } });
    return { frames, code, sections, height: 240 };
  }

  /* ------------------------------------------------------------------------
     The cashier's algorithm (7L32)
     ------------------------------------------------------------------------ */
  function buildCashier(presetId) {
    const p = Algorithms.cashier.presets[presetId], coins = G[p.coins].coins.slice().sort((a, b) => a - b), x0 = p.x;
    const code = [
      { n: 1, text: 'Sort coins denominations by value: c1 < c2 < … < cn.' },
      { n: 2, text: 'Given input value x:' },
      { n: 3, text: 'S ← ϕ' },
      { n: 4, text: 'while (x > 0) {' },
      { n: 5, text: '   if (c1 > x)' },
      { n: 6, text: '      return "no solution"' },
      { n: 7, text: '   let k be the largest integer such that ck ≤ x' },
      { n: 8, text: '   x ← x - ck' },
      { n: 9, text: '   S ← S ∪ {k}' },
      { n: 10, text: '}' },
      { n: 11, text: 'return S' },
    ];
    const sections = [{ id: 'alg', title: "Cashier's algorithm", slide: '7L32', from: 1, to: 11 }];
    const { frames, snap } = tracer();
    const n = coins.length, cw = Math.min(100, 900 / n);
    const cx = k => 50 + k * (900 / n);
    const fmt = v => (p.cents ? `${v}¢` : String(v));
    let x = x0, taken = [], hot = null, flying = null;
    const S = () => `{${taken.map(k => `c${sub(k + 1)}`).join(', ')}}`;
    const scene = () => {
      const items = coins.map((c, k) => ({ id: `c${k}`, kind: 'token', x: cx(k), y: 22, text: fmt(c), sub: `c${sub(k + 1)}`, state: k === hot ? 'cur' : c > x && x > 0 ? 'rej' : '' }));
      items.push({ id: 'x', kind: 'shade', x: 50, w: Math.max(4, 900 * x / x0), y: 98, h: 30, text: `x = ${fmt(x)}`, sub: '' });
      taken.forEach((k, i) => items.push({ id: `s${i}`, kind: 'token', x: 50 + (i % 10) * 90, y: 160 + Math.floor(i / 10) * 52, text: fmt(coins[k]), sub: `c${sub(k + 1)}`, state: 'pick' }));
      if (flying != null) items.push({ id: `s${taken.length}`, kind: 'token', x: cx(flying), y: 22, text: fmt(coins[flying]), sub: `c${sub(flying + 1)}`, state: 'cur' });
      return { items, marks: [], axis: null, vars: [`x = ${fmt(x)}`, `S = ${S()}`, `|S| = ${taken.length}`] };
    };
    snap(1, `Sort the denominations: ${coins.map((c, k) => `c${sub(k + 1)} = ${fmt(c)}`).join(' < ')}.`, scene());
    snap(2, `The input value: x = ${fmt(x0)}.`, scene());
    snap(3, 'S ← ϕ: no coin selected yet. S collects the indices k of the coins taken, with repeats: the same coin can be taken many times.', scene());
    let fail = false;
    while (true) {
      if (!(x > 0)) { snap(4, `x = 0: the amount is paid, so the loop ends.`, scene()); break; }
      snap(4, `x = ${fmt(x)} > 0: still something to pay.`, scene());
      if (coins[0] > x) {
        snap(5, `c₁ = ${fmt(coins[0])} > x = ${fmt(x)}: even the smallest coin is too big.`, scene());
        snap(6, `return "no solution". Greedy is stuck with ${fmt(x)} left to pay.`, scene());
        fail = true; break;
      }
      snap(5, `c₁ = ${fmt(coins[0])} ≤ x = ${fmt(x)}: some coin fits.`, scene());
      const k = coins.map((c, i) => i).filter(i => coins[i] <= x).pop();
      hot = k;
      snap(7, `The largest coin that is not higher than ${fmt(x)}: k = ${k + 1}, c${sub(k + 1)} = ${fmt(coins[k])}.`, scene());
      const old = x;
      x -= coins[k]; flying = k;
      snap(8, `x ← ${fmt(old)} − ${fmt(coins[k])} = ${fmt(x)}.`, scene());
      taken.push(k); flying = null; hot = null;
      snap(9, `S ← S ∪ {${k + 1}}: the coin ${fmt(coins[k])} goes into S (${taken.length} ${taken.length === 1 ? 'coin' : 'coins'} so far).`, scene(), { pop: true });
    }
    const best = L.fewestCoins(coins, x0);
    if (fail) {
      snap(null, `Greedy found no solution. ${best ? `But ${fmt(x0)} can be paid: ${best.map(fmt).join(' + ')} (the fewest coins, computed). With c₁ > 1, greedy may not even lead to a feasible solution (7L33).` : `And indeed no combination of these coins pays ${fmt(x0)}.`}`,
        scene(), { result: { ok: !best, order: [] } });
    } else {
      const optimal = taken.length === best.length;
      snap(11, `return S: ${taken.length} coins, ${taken.map(k => fmt(coins[k])).join(', ')}.`, scene());
      snap(null, optimal
        ? `Done: ${taken.length} coins. The fewest coins that pay ${fmt(x0)} is also ${best.length} (computed), so greedy is optimal here.`
        : `Done: ${taken.length} coins, but ${fmt(x0)} can be paid with ${best.length}: ${best.map(fmt).join(', ')} (computed). Greedy is not optimal for these denominations (7L33).`,
      scene(), { result: { ok: optimal, order: taken.map(k => coins[k]) } });
    }
    return { frames, code, sections, height: 270 };
  }

  /* ------------------------------------------------------------------------
     Job assignment (7R6): shortest job first
     ------------------------------------------------------------------------ */
  function buildJobs(presetId) {
    const jobs = G[presetId].jobs, total = jobs.reduce((s, j) => s + j.t, 0);
    const X = t => 60 + t * (880 / total);
    const code = [
      { n: 1, text: 'sort the jobs from the shortest to the longest' },
      { n: 2, text: 'and schedule them according to this order.' },
    ];
    const sections = [{ id: 'alg', title: 'Algorithm', slide: '7R6', from: 1, to: 2 }];
    const { frames, snap } = tracer();
    const spt = L.sptOrder(jobs);
    let order = jobs, done = 0;
    const ticks = Array.from({ length: total + 1 }, (_, i) => ({ x: X(i), text: String(i) }));
    const scene = (showAllC, cur) => {
      const ct = L.completionTimes(order).C;
      let start = 0;
      const items = order.map((j, i) => {
        const it = { id: j.id, kind: 'block', x: X(start), w: X(start + j.t) - X(start), y: 50, h: 56, text: j.id, sub: `t = ${j.t}`,
          state: i === cur ? 'cur' : i < done ? 'pick' : '' };
        start += j.t;
        return it;
      });
      const marks = order.map((j, i) => (showAllC || i < done ? { id: j.id, x: X(ct[i]), y: 30, h: 110, text: `C = ${ct[i]}` } : null)).filter(Boolean);
      return { items, marks, axis: { y: 150, ticks } };
    };
    const drawn = L.completionTimes(jobs);
    snap(null, `The jobs as drawn on 7R6: ${jobs.map(j => `${j.id} (t = ${j.t})`).join(', ')}. Run in this order, they complete at ${drawn.C.join(', ')}: ΣCᵢ = ${drawn.C.join(' + ')} = ${drawn.total}.`, scene(true), { vars: [`ΣCᵢ = ${drawn.total}`] });
    order = spt;
    snap(1, `Sort from the shortest to the longest: ${spt.map(j => j.id).join(', ')}.`, scene(false));
    let sum = 0;
    const C = L.completionTimes(spt).C;
    spt.forEach((j, i) => {
      done = i + 1; sum += C[i];
      snap(2, `Schedule ${j.id} ${i === 0 ? 'first' : `after ${spt[i - 1].id}`}: it starts at ${C[i] - j.t} and completes at C = ${C[i - 1] || 0} + ${j.t} = ${C[i]}.`, scene(false, i), { vars: [`ΣCᵢ so far = ${sum}`] });
    });
    const best = Math.min(...L.allOrders(jobs).map(o => L.completionTimes(o).total));
    snap(null, `Done: ΣCᵢ = ${C.join(' + ')} = ${sum}, as 7R6 computes for ${spt.map(j => j.id).join(', ')}. Of all ${L.allOrders(jobs).length} orders, the smallest total is ${best} (computed).`,
      scene(true), { vars: [`ΣCᵢ = ${sum}`], result: { ok: sum === best, order: spt.map(j => j.id) } });
    return { frames, code, sections, height: 185 };
  }

  /* ------------------------------------------------------------------------
     Filling gas (7R17)
     ------------------------------------------------------------------------ */
  function buildGas(presetId) {
    const g = G[presetId], d = g.d, D = g.D, m = g.m;
    const X = v => 40 + v * (900 / D);
    const code = [
      { n: 1, text: 'Initially Location = 0.' },
      { n: 2, text: 'If we are more than m km away from the final destination:' },
      { n: 3, text: '     Let k be the maximal index of a gas station such that d_k − Location ≤ m.' },
      { n: 4, text: '     Drive to station k and fill the tank there.' },
      { n: 5, text: '     Update Location = d_k.' },
      { n: 6, text: '     Go to step 2.' },
    ];
    const sections = [{ id: 'alg', title: 'Algorithm', slide: '7R16', from: 1, to: 6 }];
    const { frames, snap } = tracer();
    let loc = 0, car = 0, cand = null;
    const stops = [];
    const ticks = Array.from({ length: Math.floor(D / 5) + 1 }, (_, i) => ({ x: X(i * 5), text: String(i * 5) }));
    const scene = () => ({
      axis: { y: 168, ticks },
      items: [
        { id: 'tank', kind: 'shade', x: X(loc), w: X(Math.min(loc + m, D)) - X(loc), y: 120, h: 22, text: `a full tank: ${loc} to ${loc + m}`, sub: '' },
        { id: 'road', kind: 'label', x: X(0), w: X(D) - X(0), y: 79, h: 4, text: '', sub: '' },
        ...d.map((x, i) => ({ id: `st${i}`, kind: 'dot', x: X(x), y: 72, text: `${i + 1}`, sub: `d = ${x}`, state: stops.includes(i) ? 'pick' : i === cand ? 'cur' : x < loc ? 'rej' : '' })),
        { id: 'dest', kind: 'dot', x: X(D), y: 72, text: '🏁', sub: `${D}`, state: 'done' },
        { id: 'car', kind: 'car', x: X(car), y: 30, text: '🚗', sub: '' },
      ],
      marks: [],
      vars: [`Location = ${loc}`, `m = ${m}`, `stops = ${stops.length}`],
    });
    snap(1, `Initially Location = 0, with a full tank: the car can drive m = ${m} km. The stations are at ${d.join(', ')} and the destination at ${D}. (An added example: 7R15 gives no numbers.)`, scene());
    while (true) {
      if (!(D - loc > m)) {
        snap(2, `The destination is ${D} − ${loc} = ${D - loc} ≤ ${m} km away: no more stops. Drive there.`, scene());
        car = D;
        break;
      }
      snap(2, `The destination is ${D} − ${loc} = ${D - loc} km away, more than m = ${m}.`, scene());
      const k = d.reduce((b, x, i) => (x - loc <= m && x > loc ? i : b), -1);
      cand = k;
      snap(3, `The farthest station within ${m} km of ${loc}: station ${k + 1}, at d = ${d[k]} (${d[k]} − ${loc} = ${d[k] - loc} ≤ ${m}${d[k + 1] != null ? `; station ${k + 2} is ${d[k + 1] - loc} km away` : ''}).`, scene());
      car = d[k]; cand = null; stops.push(k);
      snap(4, `Drive to station ${k + 1} and fill the tank there.`, scene(), { pop: true });
      loc = d[k];
      snap(5, `Location = ${loc}. With a full tank, the car now reaches ${loc + m}.`, scene());
      snap(6, 'Go to step 2.', scene());
    }
    const best = L.gasFewest(d, D, m);
    snap(null, `Arrived, with ${stops.length} stops: at ${stops.map(i => d[i]).join(', ')}. Trying every set of stations, the fewest stops that make the trip is ${best.size}, so greedy is optimal here.`,
      scene(), { result: { ok: stops.length === best.size, order: stops.map(i => d[i]) } });
    return { frames, code, sections, height: 200 };
  }

  Algorithms.activity = { presets: { '7L19': { title: G['7L19'].title } }, defaultPreset: '7L19', build: buildActivity };
  Algorithms.supermarket = { presets: { '7L27': { title: G['7L27'].title } }, defaultPreset: '7L27', build: buildSupermarket };
  Algorithms.cashier = {
    presets: {
      us34: { title: '34¢ with US coins (slide 31)', coins: '7L31', x: 34, cents: true },
      us289: { title: '$2.89 with US coins (slide 31)', coins: '7L31', x: 289, cents: true },
      postal140: { title: '140¢ with US postal stamps (slide 33)', coins: '7L33', x: 140, cents: true },
      c789: { title: 'x = 15 with C = {7, 8, 9} (slide 33)', coins: '7L33b', x: 15 },
    },
    defaultPreset: 'us34', build: buildCashier,
  };
  Algorithms.jobs = { presets: { '7R6': { title: G['7R6'].title } }, defaultPreset: '7R6', build: buildJobs };
  Algorithms.gas = { presets: { '7R15add': { title: G['7R15add'].title } }, defaultPreset: '7R15add', build: buildGas };
})();
