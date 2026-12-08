/* ==========================================================================
   TreeView: week 8's view of binary code trees (Huffman's forest, decoding).
   TreeStage.create(el) draws one scene and glides between scenes; TreeView.mount
   wraps it with the same Player and code panel as the graph animations
   (docs/ALGORITHM_ANIMATION.md). The exercises use TreeStage alone.

   A scene is { height, nodes, edges }:
     nodes: [{ id, x, y, text, kind: 'leaf' | 'inner', state }]   x on a 0..1000 scale of the
            stage's width, y in pixels. state: '' | 'cur' | 'pick' | 'done' | 'bad' | 'ptr' | 'dim'
     edges: [{ id, from, to, label, state }]   label '0' / '1' or ''. state: '' | 'path' | 'cur'
   Nodes keep their identity by id, so a merge or a switch of layout moves every node and every
   edge together (one requestAnimationFrame tween, so the lines follow the nodes exactly).
   A TreeView frame is a scene plus line, msg, counts, vars, result and
     strips: [{ name, tokens: [{ id, text, state }] }]   (Q, the bits, the output)
     table:  { head: [...], rows: [[...]] }               (the code words)
   ========================================================================== */
(function () {
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const ease = t => 1 - Math.pow(1 - t, 3);

  function create(stage, opts = {}) {
    stage.classList.add('tv-stage');
    stage.innerHTML = '';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'tv-lines'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    stage.appendChild(svg);
    const nodeEls = {}, edgeEls = {}, pos = {};
    let raf = null, clickCb = null, edges = [], height = 200;

    stage.addEventListener('click', ev => {
      const b = ev.target.closest('[data-node]');
      if (b && clickCb) clickCb(b.dataset.node, b);
    });

    function place(id) {
      const p = pos[id], d = nodeEls[id];
      if (!p || !d) return;
      d.style.left = `${p.x / 10}%`; d.style.top = `${p.y}px`;
    }
    function drawEdges() {
      edges.forEach(e => {
        const r = edgeEls[e.id], a = pos[e.from], b = pos[e.to];
        if (!r || !a || !b) return;
        r.line.setAttribute('x1', a.x); r.line.setAttribute('y1', a.y);
        r.line.setAttribute('x2', b.x); r.line.setAttribute('y2', b.y);
        r.label.style.left = `${(a.x + b.x) / 20}%`; r.label.style.top = `${(a.y + b.y) / 2}px`;
      });
    }

    function render(scene, ms = 380) {
      cancelAnimationFrame(raf);
      height = scene.height || height;
      stage.style.height = `${height}px`;
      svg.setAttribute('viewBox', `0 0 1000 ${height}`);
      const from = {}, target = {};
      const fresh = [];
      const seenN = new Set(scene.nodes.map(n => n.id));
      for (const id in nodeEls) if (!seenN.has(id)) { nodeEls[id].remove(); delete nodeEls[id]; delete pos[id]; }
      scene.nodes.forEach(n => {
        let d = nodeEls[n.id];
        if (!d) {
          d = document.createElement(opts.clickable ? 'button' : 'div');
          if (opts.clickable) d.type = 'button';
          d.dataset.node = n.id;
          d.innerHTML = '<span class="t"></span>';
          stage.appendChild(d);
          nodeEls[n.id] = d;
          fresh.push(n.id);
        }
        d.className = `tv-node tv-${n.kind || 'inner'}`;
        d.dataset.state = n.state || '';
        const t = d.querySelector('.t');
        if (t.textContent !== String(n.text ?? '')) t.textContent = n.text ?? '';
        if (opts.clickable) d.setAttribute('aria-label', n.aria || n.text || 'vertex');
        target[n.id] = { x: n.x, y: n.y };
        from[n.id] = pos[n.id] ? { ...pos[n.id] } : n.bornAt && pos[n.bornAt] ? { ...pos[n.bornAt] } : { x: n.x, y: n.y };
      });
      edges = scene.edges || [];
      const seenE = new Set(edges.map(e => e.id));
      for (const id in edgeEls) if (!seenE.has(id)) { edgeEls[id].line.remove(); edgeEls[id].label.remove(); delete edgeEls[id]; }
      edges.forEach(e => {
        let r = edgeEls[e.id];
        if (!r) {
          const line = document.createElementNS(NS, 'line');
          line.setAttribute('vector-effect', 'non-scaling-stroke');
          svg.appendChild(line);
          const label = document.createElement('span');
          label.className = 'tv-elabel';
          stage.appendChild(label);
          r = edgeEls[e.id] = { line, label };
          if (!reduced() && ms > 0) line.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: 'ease-out' });
        }
        r.line.setAttribute('class', `tv-edge${e.state ? ` ${e.state}` : ''}`);
        r.label.textContent = e.label || '';
        r.label.dataset.side = e.label === '0' ? 'l' : 'r';
        r.label.dataset.state = e.state || '';
      });
      fresh.forEach(id => { if (!reduced() && ms > 0) nodeEls[id].animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(.6)' }, { opacity: 1, transform: 'translate(-50%,-50%)' }], { duration: ms, easing: 'ease-out' }); });

      if (reduced() || ms <= 0) {
        Object.assign(pos, target);
        Object.keys(target).forEach(place); drawEdges();
        return;
      }
      const t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / ms), e = ease(k);
        for (const id in target) {
          const a = from[id], b = target[id];
          pos[id] = { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e };
          place(id);
        }
        drawEdges();
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }

    return {
      render,
      nodeEl: id => nodeEls[id],
      onClick(fn) { clickCb = fn; },
    };
  }

  function mount(host, cfg, opts = {}) {
    const only = opts.presets ? opts.presets.split(',').map(x => x.trim()).filter(k => k in cfg.presets) : Object.keys(cfg.presets);
    host.innerHTML = `
      <div class="algo tv" tabindex="-1">
        <div class="algo-setup">
          <label class="algo-field">Input <select data-r="preset"></select></label>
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
        <div class="tv-grid">
          <div class="algo-code"><div class="code-inner" data-r="code"><div class="code-bar" data-r="bar"></div></div></div>
          <div>
            <div data-r="stage" role="img"></div>
            <div class="tv-strips" data-r="strips"></div>
            <div class="tv-table" data-r="table"></div>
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

    const panel = AlgoView.codePanel(R.code, R.bar);
    const stage = create(R.stage);
    let run, chapterBtns = [], stripEls = {};
    const player = new Player({
      root, restart: R.restart, back: R.back, play: R.play, next: R.next, end: R.end,
      scrub: R.scrub, speed: R.speed, speedOut: R.speedOut, count: R.count,
    }, { onRender: render, onPlayState: on => R.msg.setAttribute('aria-live', on ? 'off' : 'polite') });

    function rebuild() {
      run = cfg.build(presetId);
      panel.build(run.code, run.sections);
      R.stage.setAttribute('aria-label', cfg.presets[presetId].title);
      R.strips.innerHTML = ''; stripEls = {};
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

    /* Strips: one token element per id, moved with a FLIP animation when it changes place */
    function renderStrips(f, ms) {
      const strips = f.strips || [];
      const firsts = {};
      for (const k in stripEls) for (const id in stripEls[k].tokens) firsts[`${k}:${id}`] = stripEls[k].tokens[id].getBoundingClientRect();
      const keep = new Set(strips.map(s => s.name));
      for (const k in stripEls) if (!keep.has(k)) { stripEls[k].block.remove(); delete stripEls[k]; }
      strips.forEach(s => {
        let S = stripEls[s.name];
        if (!S) {
          const block = document.createElement('div');
          block.className = 'strip-block';
          block.innerHTML = `<p class="strip-name"></p><div class="strip tv-strip"></div>`;
          block.querySelector('.strip-name').textContent = s.name;
          R.strips.appendChild(block);
          S = stripEls[s.name] = { block, box: block.querySelector('.strip'), tokens: {} };
        }
        const want = new Set(s.tokens.map(t => t.id));
        for (const id in S.tokens) if (!want.has(id)) { S.tokens[id].remove(); delete S.tokens[id]; }
        s.tokens.forEach(t => {
          let d = S.tokens[t.id];
          if (!d) { d = S.tokens[t.id] = document.createElement('span'); d.className = 'token word'; }
          if (d.textContent !== t.text) d.textContent = t.text;
          d.dataset.state = t.state || '';
          S.box.appendChild(d);
        });
      });
      if (reduced()) return;
      for (const k in stripEls) for (const id in stripEls[k].tokens) {
        const d = stripEls[k].tokens[id], a = firsts[`${k}:${id}`], b = d.getBoundingClientRect();
        if (a) { const dx = a.left - b.left, dy = a.top - b.top; if (dx || dy) d.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.3,.7,.2,1)' }); }
        else d.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: ms * .7, easing: 'ease-out' });
      }
    }

    function render(f, i, prev, delay) {
      const ms = Math.max(160, Math.min(520, delay * .55));
      panel.show(f, Math.min(ms, 380));
      chapterBtns.forEach(b => b.classList.toggle('active', f.line >= +b.dataset.from && f.line <= +b.dataset.to));
      R.msg.innerHTML = SiteUI.linkTerms(f.msg);
      R.msg.classList.toggle('ok', !!(f.result && f.result.ok));
      R.msg.classList.toggle('fail', !!(f.result && !f.result.ok));
      R.vars.innerHTML = (f.vars || []).map(v => `<code>${v}</code>`).join('');
      stage.render(f, i === prev ? 0 : ms);
      renderStrips(f, ms);
      const html = f.table ? `<table class="tv-codes"><thead><tr>${f.table.head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${f.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
      if (R.table.innerHTML !== html) R.table.innerHTML = html;
    }

    rebuild();
  }

  window.TreeStage = { create };
  window.TreeView = { mount };
})();
