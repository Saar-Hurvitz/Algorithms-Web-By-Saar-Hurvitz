/* ==========================================================================
   GreedyView: the timeline view of week 7 (activities on a time axis, jobs laid
   end to end, gas stations on a road, prices and coins as tokens).
   GreedyView.mount(el, Algorithms.activity)
   Same Player and code panel as the graph animations (docs/ALGORITHM_ANIMATION.md).

   A run is { frames, code, sections, height }. Each frame carries, besides line,
   msg, counts, vars and result:
     items: [{ id, x, y, w, h, text, kind, state, sub }]   x and w on a 0..1000 scale
            of the stage's width, y and h in pixels. kind: 'bar' (an interval), 'block'
            (a job), 'token' (a price or coin), 'dot' (a station), 'shade' (a range),
            'car', 'label'. state: '' | 'cur' | 'pick' | 'rej' | 'done' | 'ghost'.
            sub = a small second line (a time, a cost).
     marks: [{ id, x, y, h, text, state }]   vertical lines with a label at the top.
     axis:  { y, ticks: [{ x, text }] } or null.
   Every element is keyed by id and moved with CSS transitions, so stepping back
   and forward glides both ways.
   ========================================================================== */
window.GreedyView = (function () {
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function mount(host, cfg, opts = {}) {
    const only = opts.presets ? opts.presets.split(',').map(x => x.trim()).filter(k => k in cfg.presets) : Object.keys(cfg.presets);
    host.innerHTML = `
      <div class="algo gv7" tabindex="-1">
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
        <div class="ana-grid">
          <div class="algo-code"><div class="code-inner" data-r="code"><div class="code-bar" data-r="bar"></div></div></div>
          <div>
            <div class="gv7-stage" data-r="stage" role="img"></div>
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
    let run, els = {}, chapterBtns = [];
    const player = new Player({
      root, restart: R.restart, back: R.back, play: R.play, next: R.next, end: R.end,
      scrub: R.scrub, speed: R.speed, speedOut: R.speedOut, count: R.count,
    }, { onRender: render, onPlayState: on => R.msg.setAttribute('aria-live', on ? 'off' : 'polite') });

    function rebuild() {
      run = cfg.build(presetId);
      panel.build(run.code, run.sections);
      R.stage.innerHTML = '<div class="gv7-axis" data-axis></div>';
      R.stage.style.height = `${run.height}px`;
      R.stage.setAttribute('aria-label', cfg.presets[presetId].title);
      els = {};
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

    const pct = x => `${x / 10}%`;
    function el(key, cls) {
      if (!els[key]) {
        const d = document.createElement('div');
        d.className = cls;
        d.innerHTML = '<span class="t"></span><span class="s"></span>';
        R.stage.appendChild(d);
        els[key] = d;
        d.dataset.fresh = '1';
      }
      return els[key];
    }
    const setText = (d, t, s) => {
      const a = d.querySelector('.t'), b = d.querySelector('.s');
      if (a.textContent !== String(t ?? '')) a.textContent = t ?? '';
      if (b.textContent !== String(s ?? '')) b.textContent = s ?? '';
    };

    function render(f, i, prev, delay) {
      const ms = Math.max(160, Math.min(520, delay * .55));
      panel.show(f, Math.min(ms, 380));
      chapterBtns.forEach(b => b.classList.toggle('active', f.line >= +b.dataset.from && f.line <= +b.dataset.to));
      R.msg.innerHTML = SiteUI.linkTerms(f.msg);
      R.msg.classList.toggle('ok', !!(f.result && f.result.ok));
      R.msg.classList.toggle('fail', !!(f.result && !f.result.ok));
      R.vars.innerHTML = (f.vars || []).map(v => `<code>${v}</code>`).join('');
      R.stage.style.setProperty('--gv7-ms', `${reduced() ? 0 : ms}ms`);

      /* The axis */
      const ax = R.stage.querySelector('[data-axis]');
      if (f.axis) {
        ax.hidden = false;
        ax.style.top = `${f.axis.y}px`;
        const html = f.axis.ticks.map(t => `<span class="gv7-tick" style="left:${pct(t.x)}">${t.text}</span>`).join('');
        if (ax.innerHTML !== html) ax.innerHTML = html;
      } else ax.hidden = true;

      const seen = new Set();
      (f.items || []).forEach(it => {
        const key = `i:${it.id}`;
        seen.add(key);
        const d = el(key, `gv7-item gv7-${it.kind}`);
        d.style.left = pct(it.x); d.style.top = `${it.y}px`;
        d.style.width = it.w != null ? pct(it.w) : '';
        d.style.height = it.h != null ? `${it.h}px` : '';
        d.dataset.state = it.state || '';
        setText(d, it.text, it.sub);
        if (d.dataset.fresh) { delete d.dataset.fresh; if (!reduced() && i !== prev) d.animate([{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'none' }], { duration: ms, easing: 'ease-out' }); }
        if (it.pop && i === prev + 1 && !reduced()) d.animate([{ transform: 'scale(1.25)' }, { transform: 'none' }], { duration: ms, easing: 'ease-out' });
      });
      (f.marks || []).forEach(m => {
        const key = `m:${m.id}`;
        seen.add(key);
        const d = el(key, 'gv7-mark');
        d.style.left = pct(m.x); d.style.top = `${m.y}px`; d.style.height = `${m.h}px`;
        d.dataset.state = m.state || '';
        setText(d, m.text, '');
      });
      for (const key in els) if (!seen.has(key)) { els[key].remove(); delete els[key]; }
    }

    rebuild();
  }

  return { mount };
})();
