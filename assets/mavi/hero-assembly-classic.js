/* Keep the one-second headphone entrance; assemble the existing Mavi layers.
   The outer product stage continues to own the original scroll movement. */
(() => {
  const views = [...document.querySelectorAll('#hero .mavi-hero-product-image[data-assembly-state]')];
  if (!views.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animations = [];
  const timing = {duration: 1000, delay: 100, easing: 'cubic-bezier(.69,0,.19,1)', fill: 'backwards'};

  function finish() {
    animations.splice(0).forEach(animation => animation.cancel());
    views.forEach(view => { view.dataset.assemblyState = 'ready'; });
  }
  function play(element, frames, name, options = timing) {
    const animation = element.animate(frames, options);
    animation.id = name;
    animations.push(animation);
  }
  function imageReady(image) {
    if (image.decode) return image.decode().catch(() => {});
    if (image.complete) return Promise.resolve();
    return new Promise(resolve => {
      image.addEventListener('load', resolve, {once: true});
      image.addEventListener('error', resolve, {once: true});
    });
  }
  // Wait for the two real assets, so a slow load cannot miss the entrance.
  Promise.all([...views[0].querySelectorAll('img')].map(imageReady)).then(() => {
    const hero = document.getElementById('hero');
    if (reduced.matches || !Element.prototype.animate || hero.getBoundingClientRect().bottom <= 0) {
      finish();
      return;
    }
    views.forEach(view => {
      view.dataset.assemblyState = 'animating';
      // Reveal promptly so the assembling parts stay legible throughout the motion.
      play(view, [{opacity: .001}, {opacity: 1}], 'mavi-hero-fade', {
        duration: 220, delay: 100, easing: 'ease-out', fill: 'backwards'
      });
      play(view, [
        {transform: 'translateY(80px) rotate(10deg) scale(.8)'},
        {transform: 'translateY(0) rotate(0deg) scale(1)'}
      ], 'mavi-hero-enter');
      play(view.querySelector('.mavi-hero-character'), [
        {transform: 'translate3d(2%, -25%, 0) rotate(4deg) scale(.84)'},
        {transform: 'translate3d(-.75%, -4.909091%, 0) rotate(0deg) scale(.84)'}
      ], 'mavi-hero-assemble');
      view.querySelectorAll('.mavi-hero-dock').forEach(layer => {
        play(layer, [
          {transform: 'translateY(8px) rotate(-3deg)'},
          {transform: 'translateY(0) rotate(0deg)'}
        ], 'mavi-hero-dock-settle');
      });
    });
    Promise.all(animations.map(animation => animation.finished)).then(finish).catch(() => {});
  });
  reduced.addEventListener('change', () => { if (reduced.matches) finish(); });
  // Scrolling remains immediately available; no loading screen or scroll lock.
  addEventListener('pagehide', finish);
})();
