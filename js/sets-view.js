/* ==========================================================================
   SetsView: disjoint sets next to a maze or a graph (week 9).
   SetsView.mount(el, Algorithms.maze, { presets, preset, mode })
   Same Player and code panel as the other animations (docs/ALGORITHM_ANIMATION.md).

   A run is { kind: 'maze' | 'graph', frames, code, sections, list?, listName?, setsName?,
   hideSets?, noNames? } (a maze run also has rows, cols). Each frame carries, besides line, msg,
   counts, vars and result:
     sets:  [{ name, members }]   each name is underlined, as on 9L11
     tint:  { name: index }       the color of a set (GraphLogic.dufTints)
     find:  [x, …]                elements whose set is being looked up
     names: [u, …]                the sets just found
     listStates: { id: 'cur' | 'take' | 'skip' }   the chips of run.list
     maze:  { removed: [walls], cur, curState, left }   a wall is 'a,b'
     graph: nodeStates, edgeStates, edgeLabels (as in AlgoView; edges are 'e0', 'e1', …)

   Two parts are used on their own by the exercises and figures:
     SetsView.panel(box, { onPick })  → { render(sets, { tint, find, names }, ms), el(x) }
     SetsView.maze(box, { rows, cols, title, numbers }) → { setOpen(walls), setWall(id, state), setCells(map), setTree(walls), wallEl(id) }
   ========================================================================== */
window.SetsView = (function () {
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EXTRA = ['hsl(280 60% 84%)', 'hsl(170 45% 75%)', 'hsl(28 80% 78%)', 'hsl(325 60% 84%)', 'hsl(230 60% 84%)', 'hsl(85 40% 70%)', 'hsl(0 0% 80%)', 'hsl(55 65% 70%)'];
  const color = i => (i == null ? '' : i < 4 ? `var(--g${i + 1})` : EXTRA[(i - 4) % EXTRA.length]);
  const colorOf = (sets, tint = {}) => Object.fromEntries(sets.flatMap(s => s.members.map(x => [x, color(tint[s.name])])));

  /* The list S: one box per set, one chip per element. On a Union the chips of the smaller
     set fly into the box of the other (FLIP). */
  function panel(box, opts = {}) {
    box.classList.add('sv-sets');
    box.innerHTML = '';
    const els = {}, boxes = {};
    const make = x => {
      const e = document.createElement(opts.onPick ? 'button' : 'span');
      if (opts.onPick) { e.type = 'button'; e.addEventListener('click', () => opts.onPick(x, e)); }
      e.className = 'sv-el'; e.textContent = x; e.dataset.x = x;
      return e;
    };
    function render(sets, hl = {}, ms = 380) {
      const first = {}, home = {};
      for (const x in els) { els[x].getAnimations().forEach(a => a.cancel()); first[x] = els[x].getBoundingClientRect(); home[x] = els[x].parentElement; }
      const keep = new Set(sets.map(s => s.name));
      sets.forEach(s => {
        let b = boxes[s.name];
        if (!b) { b = boxes[s.name] = document.createElement('div'); b.className = 'sv-set'; b.dataset.name = s.name; }
        if (box.children[sets.indexOf(s)] !== b) box.insertBefore(b, box.children[sets.indexOf(s)] || null);
        const c = color((hl.tint || {})[s.name]);
        b.style.setProperty('--tint', c || 'var(--paper)');
        b.classList.toggle('tinted', !!c);
        b.classList.toggle('cur', (hl.names || []).includes(s.name));
        s.members.forEach((x, i) => {
          if (!els[x]) els[x] = make(x);
          if (b.children[i] !== els[x]) b.insertBefore(els[x], b.children[i] || null);
          els[x].classList.toggle('name', x === s.name && !opts.noNames);
          els[x].dataset.state = (hl.find || []).includes(x) ? 'find' : (hl.names || []).includes(s.name) && x === s.name && !opts.noNames ? 'named' : '';
        });
      });
      const present = new Set(sets.flatMap(s => s.members));
      for (const x in els) if (!present.has(x)) { els[x].remove(); delete els[x]; }
      for (const n in boxes) if (!keep.has(n)) { boxes[n].remove(); delete boxes[n]; }
      if (reduced() || !ms) return;
      for (const x in els) {
        const a = first[x], b = els[x].getBoundingClientRect();
        if (!a) continue;
        const dx = a.left - b.left, dy = a.top - b.top;
        if (dx || dy) {
          const moved = home[x] !== els[x].parentElement;
          els[x].animate([{ transform: `translate(${dx}px,${dy}px)${moved ? ' scale(1.15)' : ''}`, zIndex: 2 }, { transform: 'none', zIndex: 2 }], { duration: moved ? ms * 1.3 : ms, easing: 'cubic-bezier(.3,.7,.2,1)' });
        }
      }
    }
    return { render, el: x => els[x], setEl: n => boxes[n] };
  }

  /* The maze of 9L21: numbered cells, a wall between every two neighbours, Start at the open
     left side of cell 1 and End at the open right side of the last cell. */
  function maze(box, { rows, cols, title, numbers = true }) {
    const NS = 'http://www.w3.org/2000/svg', S = 44, X = 52, Y = 8;
    const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
    box.innerHTML = '';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${cols * S + 2 * X} ${rows * S + 2 * Y}`);
    svg.setAttribute('class', 'mz'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', title || 'Maze');
    box.appendChild(svg);
    const cells = {}, walls = {};
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const id = String(r * cols + c + 1), g = el('g', { class: 'mz-cell', 'data-cell': id }, svg);
      el('rect', { x: X + c * S, y: Y + r * S, width: S, height: S }, g);
      el('text', { x: X + c * S + S / 2, y: Y + r * S + S / 2 }, g).textContent = numbers ? id : '';
      cells[id] = g;
    }
    const line = (x1, y1, x2, y2, cls) => el('line', { x1: X + x1 * S, y1: Y + y1 * S, x2: X + x2 * S, y2: Y + y2 * S, class: cls }, svg);
    line(0, 0, cols, 0, 'mz-border'); line(0, rows, cols, rows, 'mz-border');
    line(0, 1, 0, rows, 'mz-border'); line(cols, 0, cols, rows - 1, 'mz-border');
    el('text', { x: X - 7, y: Y + S / 2, class: 'mz-label', 'text-anchor': 'end' }, svg).textContent = 'Start';
    el('text', { x: X + cols * S + 7, y: Y + (rows - .5) * S, class: 'mz-label' }, svg).textContent = 'End';
    GraphLogic.mazeWalls(rows, cols).forEach(id => {
      const [a, b] = id.split(',').map(Number), r = Math.floor((a - 1) / cols), c = (a - 1) % cols;
      walls[id] = b === a + 1 ? line(c + 1, r, c + 1, r + 1, 'mz-wall') : line(c, r + 1, c + 1, r + 1, 'mz-wall');
      walls[id].dataset.wall = id;
    });
    const center = id => { const i = +id - 1; return [(i % cols) + .5, Math.floor(i / cols) + .5]; };
    return {
      svg, wallEl: id => walls[id], cellEl: id => cells[id],
      setWall(id, state) { walls[id].dataset.state = state || ''; },
      /* The hidden tree (9L20): a line between every two cells with no wall between them */
      setTree(list) { list.forEach(id => line(...id.split(',').flatMap(center), 'mz-tree')); },
      /* Removed walls fade out; every other wall is drawn plainly */
      setOpen(list) { const off = new Set(list); for (const id in walls) walls[id].dataset.state = off.has(id) ? 'off' : ''; },
      /* { cell: color } and the cells to ring */
      setCells(colors = {}, ring = []) {
        for (const id in cells) {
          cells[id].style.setProperty('--tint', colors[id] || 'var(--card)');
          cells[id].classList.toggle('tinted', !!colors[id]);
          cells[id].classList.toggle('ring', ring.includes(id));
        }
      },
    };
  }

  function mount(host, cfg, opts = {}) {
    const only = opts.presets ? opts.presets.split(',').map(x => x.trim()).filter(k => k in cfg.presets) : Object.keys(cfg.presets);
    host.innerHTML = `
      <div class="algo sv" tabindex="-1">
        <div class="algo-setup">
          <label class="algo-field">${cfg.pickLabel || 'Graph'} <select data-r="preset"></select></label>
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
        <div class="sv-grid">
          <div class="algo-code"><div class="code-inner" data-r="code"><div class="code-bar" data-r="bar"></div></div></div>
          <div class="sv-stage algo-graph" data-r="stage"></div>
          <div class="sv-side">
            <div data-r="listBlock"><p class="strip-name" data-r="listName"></p><div class="kr-list" data-r="list"></div></div>
            <div data-r="setsBlock"><p class="strip-name" data-r="setsName"></p><div data-r="sets"></div></div>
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
    let run, sets, gv, mz, chips = {}, chapterBtns = [];
    const player = new Player({
      root, restart: R.restart, back: R.back, play: R.play, next: R.next, end: R.end,
      scrub: R.scrub, speed: R.speed, speedOut: R.speedOut, count: R.count,
    }, { onRender: render, onPlayState: on => R.msg.setAttribute('aria-live', on ? 'off' : 'polite') });

    function rebuild() {
      const p = cfg.presets[presetId];
      run = cfg.build(presetId, opts.mode);
      code.build(run.code, run.sections);
      R.stage.innerHTML = ''; gv = mz = null;
      if (run.kind === 'maze') mz = maze(R.stage, { rows: run.rows, cols: run.cols, title: p.title });
      else gv = GraphView.create(R.stage, { nodes: p.nodes.map(([id, x, y]) => ({ id, x, y, label: id })), edges: p.wedges.map(([from, to, w], i) => ({ id: `e${i}`, from, to, label: w })), width: 500, height: 290, r: 22, directed: false, edgeLabels: true, ariaLabel: p.title });
      root.classList.toggle('is-maze', !!mz);
      R.setsBlock.hidden = !!run.hideSets;
      R.setsName.textContent = run.setsName || 'The disjoint sets (the name of each set is underlined)';
      sets = panel(R.sets, { noNames: run.noNames });
      R.listBlock.hidden = !run.list;
      R.listName.textContent = run.listName || '';
      R.list.innerHTML = ''; chips = {};
      (run.list || []).forEach(c => { const s = document.createElement('span'); s.className = 'seq-chip'; s.innerHTML = `${c.text}${c.sub != null ? `<small>${c.sub}</small>` : ''}`; if (c.yellow) s.classList.add('yel'); R.list.appendChild(s); chips[c.id] = s; });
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
      const ms = Math.max(140, Math.min(420, delay * .55));
      code.show(f, Math.min(ms, 380));
      chapterBtns.forEach(b => b.classList.toggle('active', f.line >= +b.dataset.from && f.line <= +b.dataset.to));
      R.msg.innerHTML = SiteUI.linkTerms(f.msg);
      R.msg.classList.toggle('ok', !!(f.result && f.result.ok));
      R.msg.classList.toggle('fail', !!(f.result && !f.result.ok));
      R.vars.innerHTML = (f.vars || []).map(v => `<code>${v}</code>`).join('');
      for (const id in chips) { const st = (f.listStates || {})[id] || ''; chips[id].dataset.state = st; chips[id].classList.toggle('first', st === 'cur'); chips[id].hidden = !!f.hideList; }
      if (!run.hideSets) sets.render(f.sets || [], { tint: f.tint, find: f.find, names: f.names }, i === prev ? 0 : ms);
      if (mz) {
        mz.setOpen(f.maze.removed);
        (f.maze.left || []).forEach(w => mz.setWall(w, 'left'));
        if (f.maze.cur) mz.setWall(f.maze.cur, f.maze.curState || 'cur');
        mz.setCells(colorOf(f.sets, f.tint), f.find || []);
      } else {
        Object.keys(f.nodeStates || {}).length || (f.nodeStates = {});
        cfg.presets[presetId].nodes.forEach(([v]) => gv.setNodeState(v, f.nodeStates[v] || ''));
        cfg.presets[presetId].wedges.forEach((e, k) => { gv.setEdgeState(`e${k}`, (f.edgeStates || {})[k] || ''); gv.setEdgeLabel(`e${k}`, f.edgeLabels ? f.edgeLabels[k] : e[2]); });
      }
    }
    rebuild();
  }

  return { mount, panel, maze, color, colorOf };
})();
