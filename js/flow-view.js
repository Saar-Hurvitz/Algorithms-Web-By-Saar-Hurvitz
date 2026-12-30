/* ==========================================================================
   FlowView: a flow network (f/c on every edge) next to its residual graph (week 10), or a graph
   next to the network N that is built from it (week 11).
   FlowView.mount(el, Algorithms.fordFulkerson, { presets, preset, mode })
   Same Player and code panel as the other animations (docs/ALGORITHM_ANIMATION.md).

   A run is { key, frames, code, sections, list, listName, single? }. key names the network in
   Exercises.graphs; single leaves the residual graph out. Each frame carries, besides line, msg,
   counts, vars and result:
     f:   the flow of every edge        netStates: { k: state }, nodeStates: { v: state }
     res: the flow R_f is drawn for (null = not built yet); stale = f has changed since
          resStates: { '3f' | '3b': state } (edge 3 forward / backward), resNodes
     ledger: { shown: [row ids], cur, terms: { 'row:term': 'cancel' | 'out' | 'in' }, total, pop }: the state
          of the run's ledger { name, rows: [{ id, name, lhs, terms: [{ id, text, sub }] }] }, a table
          of equations under the network (10L19)
     changed, resChanged: edges whose numbers just changed     listStates: { id: 'take' }

   Week 11: with run.orig (a key too), the left drawing is that graph and the right one is the network
     of run.key; there is no residual graph. origName, netName are their captions. A frame adds
     origStates, origNodes, origF (the flow shown on the graph, or null); f = null shows only
     the capacities of N; the state 'removed' hides an edge or a vertex that is not built yet.
     caps: capacities that replace the network's own in this frame (11R16). keep: the residual graph is
     drawn from run.key as in week 10, with resNodes for the sets S and T (11R17, 11R28).

   Two parts are used on their own by the exercises:
     FlowView.network(box, g)  → { gv, show(f, states, nodes) }      edges are 'e0', 'e1', …
     FlowView.residual(box, g) → { gv, show(f, states, nodes, only) } edges are 'r0f', 'r0b', …
   ========================================================================== */
window.FlowView = (function () {
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pop = n => { if (n && !reduced()) n.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' }); };
  const nodesOf = g => g.nodes.map(([id, x, y]) => ({ id, x, y, label: (g.labels && g.labels[id]) || id }));
  const frame = g => ({ nodes: nodesOf(g), width: 500, height: g.height || 290, r: 22, directed: g.directed !== false, edgeLabels: true });
  const num = c => (c === Infinity ? '∞' : String(c));
  const bendOf = (g, k) => (g.bends && g.bends[k]) || 0;

  /* f/c labels are wide, so the steeper the edge, the farther its label stands from it.
     flip: edges whose label goes to the other side; at: { edge: where along it }; bends: { edge: curve }; height: a taller drawing */
  function network(box, g) {
    box.innerHTML = '';
    const at = Object.fromEntries(g.nodes.map(([v, x, y]) => [v, [x, y]]));
    const gap = (u, v) => { const dx = at[v][0] - at[u][0], dy = at[v][1] - at[u][1]; return 14 + 10 * Math.abs(dy) / Math.hypot(dx, dy); };
    const gv = GraphView.create(box, { ...frame(g), edges: g.edges.map(([from, to], k) => ({ id: `e${k}`, from, to, label: '', gap: gap(from, to) * ((g.flip || []).includes(k) ? -1 : 1), at: (g.at || {})[k], bend: bendOf(g, k) })), ariaLabel: `${g.weights ? 'Flow network' : 'Graph'}: ${g.title}` });
    gv.svg.classList.add('fl');
    return {
      gv,
      show(f, states = {}, nodes = {}, caps = g.weights) {
        g.edges.forEach((e, k) => { gv.setEdgeState(`e${k}`, states[k] || ''); gv.setEdgeLabel(`e${k}`, !caps ? '' : f ? `${f[k]}/${num(caps[k])}` : num(caps[k])); });
        g.nodes.forEach(([v]) => gv.setNodeState(v, nodes[v] || ''));
      },
      pop: k => pop(gv.edgeEl(`e${k}`).querySelector('.elabel')),
    };
  }

  /* Both directions of every edge are always there, on opposite curves; the ones that are not in
     R_f are invisible, so an edge fades in and out as the flow changes. */
  function residual(box, g) {
    box.innerHTML = '';
    const gv = GraphView.create(box, { ...frame(g), edges: g.edges.flatMap(([u, v], k) => [{ id: `r${k}f`, from: u, to: v, label: '', at: (g.at || {})[k], bend: 11 + bendOf(g, k) }, { id: `r${k}b`, from: v, to: u, label: '', at: 1 - ((g.at || {})[k] || .5), bend: 11 - bendOf(g, k) }]), ariaLabel: `Residual graph: ${g.title}` });
    gv.svg.classList.add('fl');
    return {
      gv,
      /* only: a list of ids to draw (the exercise that builds R_f edge by edge) */
      show(f, states = {}, nodes = {}, only) {
        g.edges.forEach((e, k) => [['f', f ? g.weights[k] - f[k] : 0], ['b', f ? f[k] : 0]].forEach(([d, c]) => {
          const id = `r${k}${d}`, on = c > 0 && (!only || only.includes(`${k}${d}`));
          gv.setEdgeState(id, on ? states[`${k}${d}`] || (d === 'b' ? 'fl-rev' : '') : 'removed');
          if (on) gv.setEdgeLabel(id, num(c));
          gv.edgeEl(id).style.pointerEvents = on ? '' : 'none';
        }));
        g.nodes.forEach(([v]) => gv.setNodeState(v, nodes[v] || ''));
      },
      pop: id => pop(gv.edgeEl(`r${id}`).querySelector('.elabel')),
    };
  }

  function mount(host, cfg, opts = {}) {
    const only = opts.presets ? opts.presets.split(',').map(x => x.trim()).filter(k => k in cfg.presets) : Object.keys(cfg.presets);
    host.innerHTML = `
      <div class="algo sv flv" tabindex="-1">
        <div class="algo-setup">
          <label class="algo-field">${cfg.presetLabel || 'Network'} <select data-r="preset"></select></label>
          <div class="chapters" role="group" aria-label="Jump to a part of the algorithm" data-r="chapters"></div>
        </div>
        <div class="algo-transport">
          <button type="button" data-r="restart">Restart</button>
          <button type="button" data-r="back">Step back</button>
          <button type="button" class="primary" data-r="play">Play</button>
          <button type="button" data-r="next">Step forward</button>
          <button type="button" data-r="end">End</button>
          <input type="range" min="0" value="0" step="1" data-r="scrub" aria-label="Position in the run">
          <span class="algo-count" data-r="count"></span>
          <label class="algo-field speed">Speed <input type="range" min="0.5" max="4" step="0.25" value="1" data-r="speed"><output data-r="speedOut"></output></label>
        </div>
        <div class="algo-msg" data-r="msg" aria-live="polite"></div>
        <div class="fl-grid">
          <div class="algo-code"><div class="code-inner" data-r="code"><div class="code-bar" data-r="bar"></div></div></div>
          <div class="fl-net algo-graph"><p class="strip-name" data-r="netName"></p><div data-r="net"></div></div>
          <div class="fl-res algo-graph" data-r="resBlock"><p class="strip-name" data-r="resName"></p><div data-r="res"></div></div>
          <div class="sv-side">
            <div data-r="listBlock"><p class="strip-name" data-r="listName"></p><div class="kr-list" data-r="list"></div></div>
            <div data-r="ledgerBlock" hidden><p class="strip-name" data-r="ledgerName"></p><div class="fl-ledger" data-r="ledger"></div></div>
            <div class="vars" data-r="vars"></div>
          </div>
        </div>
        <p class="algo-keys">Keyboard: ← and → step through the run, space plays and pauses. Click inside the animation first.</p>
      </div>`;
    const R = {};
    host.querySelectorAll('[data-r]').forEach(e => { R[e.dataset.r] = e; });
    const root = host.querySelector('.algo');
    only.forEach(id => { const o = document.createElement('option'); o.value = id; o.textContent = cfg.presets[id].title; R.preset.appendChild(o); });
    let presetId = opts.preset && only.includes(opts.preset) ? opts.preset : only.includes(cfg.defaultPreset) ? cfg.defaultPreset : only[0];
    R.preset.value = presetId;
    if (only.length < 2) R.preset.closest('label').hidden = true;
    R.preset.addEventListener('change', () => { presetId = R.preset.value; rebuild(); });
    const code = AlgoView.codePanel(R.code, R.bar);
    let run, net, res, orig, chips = {}, chapterBtns = [];
    const player = new Player({
      root, restart: R.restart, back: R.back, play: R.play, next: R.next, end: R.end,
      scrub: R.scrub, speed: R.speed, speedOut: R.speedOut, count: R.count,
    }, { onRender: render, onPlayState: on => R.msg.setAttribute('aria-live', on ? 'off' : 'polite') });

    function rebuild() {
      run = cfg.build(presetId, opts.mode);
      const g = Exercises.graphs[run.key];
      code.build(run.code, run.sections);
      orig = run.orig ? network(R.net, Exercises.graphs[run.orig]) : null;
      net = network(orig ? R.res : R.net, g);
      R.netName.textContent = orig ? run.origName : run.netName || 'The network, f/c on every edge';
      if (orig) R.resName.textContent = run.netName;
      root.classList.toggle('fl-single', !!run.single);
      R.resBlock.hidden = !!run.single;
      res = run.single || orig ? null : residual(R.res, g);
      R.listName.textContent = run.listName || '';
      R.list.innerHTML = ''; chips = {};
      run.list.forEach(c => { const s = document.createElement('span'); s.className = 'seq-chip'; s.innerHTML = `${c.text}<small>${c.sub}</small>`; R.list.appendChild(s); chips[c.id] = s; });
      /* All the rows take their place from the start, so nothing moves when one appears */
      R.ledgerBlock.hidden = !run.ledger;
      if (run.ledger) {
        R.ledgerName.textContent = run.ledger.name;
        R.ledger.innerHTML = run.ledger.rows.map(r => `<div class="fl-row" data-row="${r.id}"><b>${r.name}</b><span>${r.lhs} =</span><div>${r.terms.map(t => `<span class="seq-chip" data-term="${r.id}:${t.id}">${t.text}<small>${t.sub}</small></span>`).join('')}</div></div>`).join('') + '<p class="fl-total"></p>';
      }
      R.chapters.innerHTML = '';
      chapterBtns = run.sections.map(s => {
        const idx = run.frames.findIndex(f => f.line >= s.from && f.line <= s.to);
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = s.title; b.dataset.from = s.from; b.dataset.to = s.to;
        b.addEventListener('click', () => { player.pause(); player.go(idx); root.focus({ preventScroll: true }); });
        R.chapters.appendChild(b);
        return b;
      });
      player.load(run.frames);
    }

    function render(f, i, prev, delay) {
      code.show(f, Math.max(140, Math.min(380, delay * .55)));
      chapterBtns.forEach(b => b.classList.toggle('active', f.line >= +b.dataset.from && f.line <= +b.dataset.to));
      R.msg.innerHTML = SiteUI.linkTerms(f.msg).replace(/R_f/g, 'R<sub>f</sub>');
      R.msg.classList.toggle('ok', !!(f.result && f.result.ok));
      R.msg.classList.toggle('fail', !!(f.result && !f.result.ok));
      R.vars.innerHTML = (f.vars || []).map(v => `<code>${v}</code>`).join('');
      for (const id in chips) { const st = (f.listStates || {})[id] || ''; chips[id].dataset.state = st; chips[id].hidden = !st; }
      R.listName.textContent = Object.keys(f.listStates || {}).length ? run.listName : '';
      net.show(f.f, f.netStates, f.nodeStates, f.caps);
      if (orig) orig.show(f.origF, f.origStates, f.origNodes);
      if (f.ledger) {
        const l = f.ledger;
        R.ledger.querySelectorAll('.fl-row').forEach(r => { r.classList.toggle('off', !l.shown.includes(r.dataset.row)); r.classList.toggle('cur', l.cur === r.dataset.row); });
        R.ledger.querySelectorAll('.seq-chip').forEach(c => { c.dataset.state = l.terms[c.dataset.term] || ''; if (i === prev + 1 && (l.pop.includes(c.dataset.term) || (l.cur && c.dataset.term.startsWith(`${l.cur}:`)))) pop(c); });
        R.ledger.querySelector('.fl-total').innerHTML = l.total;
      }
      if (res) {
        res.show(f.res, f.resStates, f.resNodes);
        R.resName.innerHTML = `The residual graph R<sub>f</sub>${!f.res ? ': not built yet' : f.stale ? ' (of the flow before this change)' : ''}`;
      }
      if (i === prev + 1) { (f.changed || []).forEach(net.pop); if (orig) (f.origChanged || []).forEach(orig.pop); if (res) (f.resChanged || []).forEach(k => { res.pop(`${k}f`); res.pop(`${k}b`); }); }
    }
    rebuild();
  }
  return { mount, network, residual };
})();
