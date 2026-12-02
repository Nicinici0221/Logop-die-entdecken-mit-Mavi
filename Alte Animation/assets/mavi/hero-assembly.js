/* Play the generated spatial turn once. The outer product stage continues to
   own the original scroll movement; no CSS rotation is applied to the frames. */
(() => {
  const views = [...document.querySelectorAll('#hero .mavi-hero-product-image[data-assembly-state]')];
  if (!views.length) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 1000;
  // Show the turned, shadow-free first frame during the original 100 ms delay.
  // The generated frames then turn Mavi forward and fade the contact shadow in.
  const delay = 100;
  const assetDeadline = performance.now() + 1200;
  const initialScroll = scrollY;
  const entries = views.map(view => ({
    view,
    poster: view.querySelector('.mavi-hero-turn-poster'),
    canvas: view.querySelector('.mavi-hero-turn-canvas'),
    context: null
  }));
  let atlas = null;
  let decodedFrames = [];
  let active = null;
  let lastFrame = -1;
  let currentFrame = 0;
  let frameRequest = 0;
  let delayTimer = 0;
  let budgetTimer = 0;
  let stopped = false;
  let playing = false;

  function imageReady(image) {
    if (!image) return Promise.reject(new Error('Missing hero image'));
    if (image.decode) {
      return image.decode().then(() => {
        if (!image.naturalWidth) throw new Error('Empty hero image');
      });
    }
    if (image.complete) return image.naturalWidth
      ? Promise.resolve()
      : Promise.reject(new Error('Unavailable hero image'));
    return new Promise((resolve, reject) => {
      image.addEventListener('load', resolve, {once: true});
      image.addEventListener('error', reject, {once: true});
    });
  }

  async function prepareFrames() {
    if (!window.createImageBitmap || !atlas) return;
    const columns = Number(active.canvas.dataset.columns) || 5;
    const count = Number(active.canvas.dataset.frames) || 30;
    const width = atlas.naturalWidth / columns;
    const height = atlas.naturalHeight / Math.ceil(count / columns);
    // Prepare small frames before playback, instead of asking the compositor
    // to upload/crop the full atlas while the page entrance is also animating.
    const source = await createImageBitmap(atlas);
    if (stopped) { source.close(); return; }
    const prepared = await Promise.allSettled(Array.from({length: count}, (_, index) =>
      createImageBitmap(source, (index % columns) * width, Math.floor(index / columns) * height, width, height)
    ));
    source.close();
    if (stopped || prepared.some(result => result.status !== 'fulfilled')) {
      prepared.forEach(result => { if (result.status === 'fulfilled') result.value.close(); });
      return;
    }
    decodedFrames = prepared.map(result => result.value);
    atlas = null;
  }

  function visibleEntry() {
    return entries.find(entry => {
      const rect = entry.view.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });
  }

  function canPlay(entry) {
    if (!entry || !entry.canvas || reduced.matches || document.hidden) return false;
    const rect = entry.view.getBoundingClientRect();
    const stage = entry.view.closest('.mavi-hero-product-stage');
    return rect.bottom > 0 && rect.top < innerHeight
      && Math.abs(scrollY - initialScroll) < 4
      && (!stage || Number(getComputedStyle(stage).opacity) > .95);
  }

  function finish() {
    if (stopped) return;
    stopped = true;
    playing = false;
    cancelAnimationFrame(frameRequest);
    clearTimeout(delayTimer);
    clearTimeout(budgetTimer);
    entries.forEach(entry => {
      entry.view.dataset.assemblyState = 'ready';
      // The full-resolution poster remains; release decoded canvas buffers.
      if (entry.canvas) entry.canvas.width = entry.canvas.height = 1;
      entry.context = null;
    });
    atlas = null;
    decodedFrames.splice(0).forEach(frame => frame.close());
    active = null;
    removeEventListener('resize', onResize);
    removeEventListener('scroll', onScroll);
    removeEventListener('pagehide', finish);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    reduced.removeEventListener('change', onReducedChange);
  }

  function draw(entry, index) {
    if ((!atlas && !decodedFrames.length) || !entry.canvas || entry.view.dataset.posterState !== 'ready') return false;
    const columns = Number(entry.canvas.dataset.columns) || 5;
    const count = Number(entry.canvas.dataset.frames) || 30;
    const rows = Math.ceil(count / columns);
    const frame = decodedFrames[index];
    const width = frame ? frame.width : atlas.naturalWidth / columns;
    const height = frame ? frame.height : atlas.naturalHeight / rows;
    if (!width || !height) return false;
    if (!entry.context) {
      entry.canvas.width = Math.round(width);
      entry.canvas.height = Math.round(height);
      entry.context = entry.canvas.getContext('2d', {alpha: true});
      if (!entry.context) return false;
    }
    entry.context.clearRect(0, 0, entry.canvas.width, entry.canvas.height);
    if (frame) entry.context.drawImage(frame, 0, 0);
    else entry.context.drawImage(atlas,
      (index % columns) * width, Math.floor(index / columns) * height, width, height,
      0, 0, entry.canvas.width, entry.canvas.height);
    return true;
  }

  function onResize() {
    if (!playing) return;
    const next = visibleEntry();
    if (!canPlay(next)) { finish(); return; }
    if (next !== active) {
      try {
        if (!draw(next, currentFrame)) { finish(); return; }
        if (active) active.view.dataset.assemblyState = 'ready';
        active = next;
        active.view.dataset.assemblyState = 'animating';
      } catch (_) { finish(); }
    }
  }

  function onScroll() {
    // A user who starts scrolling gets the finished product immediately.
    // The existing scroll animation itself is neither cancelled nor rewritten.
    if (Math.abs(scrollY - initialScroll) >= 4) finish();
  }
  function onVisibilityChange() { if (document.hidden) finish(); }
  function onReducedChange() { if (reduced.matches) finish(); }

  // Posters load independently in all responsive views. Failed posters leave
  // the existing cat/dock composite intact instead of revealing an empty box.
  const posterReady = new Map(entries.map(entry => {
    entry.view.dataset.posterState = 'loading';
    const ready = imageReady(entry.poster).then(() => {
      entry.view.dataset.posterState = 'ready';
      return true;
    }, () => {
      entry.view.dataset.posterState = 'error';
      return false;
    });
    return [entry, ready];
  }));

  active = visibleEntry();
  if (!canPlay(active) || !active.canvas.dataset.atlas) { finish(); return; }

  addEventListener('resize', onResize, {passive: true});
  addEventListener('scroll', onScroll, {passive: true});
  addEventListener('pagehide', finish, {once: true});
  document.addEventListener('visibilitychange', onVisibilityChange);
  reduced.addEventListener('change', onReducedChange);
  budgetTimer = setTimeout(finish, Math.max(0, assetDeadline - performance.now()));

  atlas = new Image();
  atlas.decoding = 'async';
  atlas.src = active.canvas.dataset.atlas;
  Promise.all([imageReady(atlas), posterReady.get(active)]).then(async ([, ready]) => {
    if (stopped) return;
    if (!ready) { finish(); return; }
    await prepareFrames();
    if (stopped) return;
    if (performance.now() + delay > assetDeadline) { finish(); return; }
    active = visibleEntry();
    if (!canPlay(active)) { finish(); return; }
    try {
      if (!draw(active, 0)) { finish(); return; }
    } catch (_) { finish(); return; }
    clearTimeout(budgetTimer);
    currentFrame = 0;
    lastFrame = 0;
    playing = true;
    active.view.dataset.assemblyState = 'animating';

    delayTimer = setTimeout(() => {
      if (stopped) return;
      if (!canPlay(active)) { finish(); return; }
      const started = performance.now();
      const count = Number(active.canvas.dataset.frames) || 30;
      const tick = now => {
        if (stopped) return;
        const elapsed = now - started;
        if (elapsed >= duration) { finish(); return; }
        // Uniform playback keeps every source frame equally spaced; the clip
        // supplies its own motion without an added spring or speed ramp.
        currentFrame = Math.min(count - 1, Math.floor(elapsed / duration * count));
        if (currentFrame !== lastFrame) {
          try {
            if (!draw(active, currentFrame)) { finish(); return; }
          } catch (_) { finish(); return; }
          lastFrame = currentFrame;
        }
        frameRequest = requestAnimationFrame(tick);
      };
      frameRequest = requestAnimationFrame(tick);
    }, delay);
  }).catch(finish);
})();
