(() => {
  const root = document.querySelector('[data-eg-hero]');
  if (!root) return;
  const photos = [...root.querySelectorAll('.eg-photos img')], panels = [...root.querySelectorAll('.eg-panel')];
  if (photos.length < 2 || photos.length !== panels.length) return;
  const controls = root.querySelector('[data-eg-controls]'), pause = root.querySelector('[data-eg-pause]');
  const meter = root.querySelector('[data-eg-meter]'), bar = meter.firstElementChild;
  const count = root.querySelector('[data-eg-count]'), status = root.querySelector('[data-eg-status]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scene = root.querySelector('.eg-photos'), cards = root.querySelector('.eg-feature');
  let position = 0, requestedPosition = 0, clock = 0, last = 0, frame = 0, sequence = 0, seen = true, loading = false, paused = motion.matches;
  const period = 6500, pad = v => String(v).padStart(2,'0');
  const requested = new Map();
  const load = i => {
    if (!requested.has(i)) {
      const image = photos[i];
      if (image.dataset.src) image.src = image.dataset.src;
      requested.set(i,image.decode().then(() => image.naturalWidth > 0, () => false));
    }
    return requested.get(i);
  };
  const reset = () => {clock = 0; last = 0; bar.style.transform = 'scaleX(0)';};
  async function show(next, manual) {
    const i = (next + photos.length) % photos.length;
    requestedPosition = i;
    const token = ++sequence;
    loading = true;
    const ready = await load(i);
    if (sequence !== token) return;
    loading = false;
    if (!ready) {
      requestedPosition = position;
      paused = true; refresh(); reset();
      if (manual) status.textContent = 'Esta imagem não carregou.';
      return;
    }
    photos[position].hidden = panels[position].hidden = true;
    photos[position].classList.remove('eg-enter'); panels[position].classList.remove('eg-enter');
    position = i;
    photos[i].hidden = panels[i].hidden = false;
    photos[i].classList.add('eg-enter'); panels[i].classList.add('eg-enter');
    count.textContent = pad(i + 1) + ' / ' + pad(photos.length);
    if (manual) status.textContent = 'Destaque ' + (i + 1) + ': ' + panels[i].querySelector('strong').textContent;
    reset();
    if (!paused && !motion.matches) void load((i + 1) % photos.length);
  }
  function tick(now) {
    const blocked = paused || motion.matches || !seen || document.hidden || loading ||
      ((scene.matches(':hover') || cards.matches(':hover')) && window.matchMedia('(hover: hover)').matches) ||
      (root.contains(document.activeElement) && document.activeElement !== pause);
    if (!blocked) {
      if (last) clock += Math.min(now - last, 100);
      last = now;
      bar.style.transform = 'scaleX(' + Math.min(clock / period, 1) + ')';
      if (clock >= period) void show(position + 1, false);
    } else last = 0;
    frame = requestAnimationFrame(tick);
  }
  function refresh() {
    pause.textContent = paused ? 'Reproduzir' : 'Pausar';
    pause.hidden = motion.matches; meter.hidden = motion.matches;
  }
  function move(delta) { paused = true; refresh(); void show(requestedPosition + delta, true); }
  root.querySelector('[data-eg-prev]').addEventListener('click', () => move(-1));
  root.querySelector('[data-eg-next]').addEventListener('click', () => move(1));
  pause.addEventListener('click',() => { paused = !paused; refresh(); reset(); if (!paused) void load((position + 1) % photos.length); });
  motion.addEventListener('change', () => { paused = motion.matches; refresh(); reset(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, {threshold:.1}).observe(scene);
  }
  controls.hidden = count.hidden = false;
  refresh(); if (!paused) void load(1);
  frame = requestAnimationFrame(tick);
  window.addEventListener('pagehide', () => cancelAnimationFrame(frame));
  window.addEventListener('pageshow', e => { if (e.persisted) { last = 0; frame = requestAnimationFrame(tick); } });
})();
