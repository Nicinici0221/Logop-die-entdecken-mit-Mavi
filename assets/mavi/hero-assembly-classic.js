/* Keep the one-second headphone entrance; assemble the existing Mavi layers.
   The outer product stage continues to own the original scroll movement. */
(() => {
  const views = [...document.querySelectorAll('#hero .mavi-hero-product-image[data-assembly-state]')];
  if (!views.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animations = [];
  const timing = {duration: 1000, delay: 100, easing: 'cubic-bezier(.69,0,.19,1)', fill: 'backwards'};
  // Use the exact same silhouette during motion and at rest. Restoring a
  // different mask at the last frame causes a visible edge/shadow jump.
  const characterMask = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1254 1254\"><!-- Header-only mask: smoothly trim the lower edge; keep the original product image unchanged. --><path fill=\"white\" d=\"M0 0 H1254 V627 L1252 627 L1248 627 L1244 627 L1240 627 L1236 627 L1232 627 L1228 627 L1224 627 L1220 627 L1216 627 L1212 627 L1208 627 L1204 627 L1200 627 L1196 627 L1192 627 L1188 627 L1184 627 L1180 627 L1176 627 L1172 627 L1168 627 L1164 627 L1160 627 L1156 627 L1152 627 L1148 627 L1144 627 L1140 627 L1136 627 L1132 627 L1128 627 L1124 773.5 L1120 801.5 L1116 818.5 L1112 835.5 L1108 849.5 L1104 861.5 L1100 872.5 L1096 883.5 L1092 893.5 L1088 902.5 L1084 910.5 L1080 918.5 L1076 926.5 L1072 934.5 L1068 941.5 L1064 947.5 L1060 954.5 L1056 960.5 L1052 966.5 L1048 972.5 L1044 978.5 L1040 983.5 L1036 988.5 L1032 994.5 L1028 999.5 C1017.333 1012.833 1006.667 1023.255 996 1033.43 C985.333 1043.605 974.667 1051.935 964 1060.551 C953.333 1069.167 942.667 1077.684 932 1085.127 C921.333 1092.571 910.667 1099.092 900 1105.212 C889.333 1111.332 878.667 1116.868 868 1121.847 C857.333 1126.825 846.667 1131.142 836 1135.083 C825.333 1139.025 814.667 1142.476 804 1145.495 C793.333 1148.514 782.667 1151.037 772 1153.199 C761.333 1155.36 750.667 1156.995 740 1158.465 C729.333 1159.934 718.667 1161.027 708 1162.017 C697.333 1163.007 686.667 1163.75 676 1164.403 C665.333 1165.055 654.667 1165.671 644 1165.932 C633.333 1166.193 622.667 1166.13 612 1165.969 C601.333 1165.809 590.667 1165.547 580 1164.969 C569.333 1164.392 558.667 1163.57 548 1162.503 C537.333 1161.436 526.667 1160.038 516 1158.567 C505.333 1157.096 494.667 1155.721 484 1153.677 C473.333 1151.633 462.667 1149.244 452 1146.301 C441.333 1143.359 430.667 1140 420 1136.019 C409.333 1132.038 398.667 1127.649 388 1122.413 C377.333 1117.178 366.667 1111.242 356 1104.605 C345.333 1097.969 334.667 1090.524 324 1082.595 C313.333 1074.666 302.667 1066.157 292 1057.031 C281.333 1047.904 270.667 1038.399 260 1027.836 C254.667 1022.555 249.333 1016.167 244 1009.5 L240 1004.5 L236 999.5 L232 994.5 L228 989.5 L224 983.5 L220 977.5 L216 972.5 L212 966.5 L208 959.5 L204 950.5 L200 946.5 L196 939.5 L192 931.5 L188 924.5 L184 912.5 L180 907.5 L176 898.5 L172 888.5 L168 879.5 L164 869.5 L160 858.5 L156 846.5 L152 832.5 L148 819.5 L144 801.5 L140 780.5 L136 752.5 L132 627 L128 627 L124 627 L120 627 L116 627 L112 627 L108 627 L104 627 L100 627 L96 627 L92 627 L88 627 L84 627 L80 627 L76 627 L72 627 L68 627 L64 627 L60 627 L56 627 L52 627 L48 627 L44 627 L40 627 L36 627 L32 627 L28 627 L24 627 L20 627 L16 627 L12 627 L8 627 L4 627 L0 627 Z\"/></svg>";
  const characterMaskUrl = 'url("data:image/svg+xml,' + encodeURIComponent(characterMask) + '")';
  views.forEach(view => {
    const character = view.querySelector('.mavi-hero-character img');
    if (!character) return;
    character.style.maskImage = characterMaskUrl;
    character.style.maskSize = '100% 100%';
    character.style.maskRepeat = 'no-repeat';
    character.style.webkitMaskImage = characterMaskUrl;
    character.style.webkitMaskSize = '100% 100%';
    character.style.webkitMaskRepeat = 'no-repeat';
  });
  let generation = 0;
  // Fade only the baked floor shadow; keep the dock and its motion intact.
  const shadowRegion = document.getElementById('mavi-hero-ground-shadow-region');
  const dockMasks = views.flatMap(view => [...view.querySelectorAll('.mavi-hero-dock')].map(layer => ({
    layer, image: layer.style.maskImage, composite: layer.style.maskComposite
  })));
  if (shadowRegion) {
    shadowRegion.style.opacity = '1';
    dockMasks.forEach(({layer}) => {
      const mask = getComputedStyle(layer).maskImage;
      layer.style.maskImage = (mask === 'none' ? '' : mask + ', ') + 'url(#mavi-hero-ground-shadow-mask)';
      layer.style.maskComposite = 'intersect';
    });
  }

  function finish() {
    generation += 1;
    animations.splice(0).forEach(animation => animation.cancel());
    if (shadowRegion) shadowRegion.style.opacity = '0';
    dockMasks.forEach(({layer, image, composite}) => {
      layer.style.maskImage = image;
      layer.style.maskComposite = composite;
    });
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
  const run = generation;
  Promise.all([...views[0].querySelectorAll('img')].map(imageReady)).then(() => {
    if (run !== generation) return;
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
    if (shadowRegion) play(shadowRegion, [{opacity: 1}, {opacity: 0}], 'mavi-hero-shadow-reveal', {
      ...timing, easing: 'ease-in-out', fill: 'both'
    });
    Promise.all(animations.map(animation => animation.finished)).then(() => {
      if (run === generation) finish();
    }).catch(() => {});
  });
  reduced.addEventListener('change', () => { if (reduced.matches) finish(); });
  // Scrolling remains immediately available; no loading screen or scroll lock.
  addEventListener('pagehide', finish);
})();
