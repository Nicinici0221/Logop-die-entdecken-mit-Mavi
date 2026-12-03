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
  const characterMask = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1254 1254\"><!-- Lower silhouette mask: separate the baked floor shadow from the unchanged product image. --><path fill=\"white\" d=\"M0 0 H1254 V627 L1252 627 L1248 627 L1244 627 L1240 627 L1236 627 L1232 627 L1228 627 L1224 627 L1220 627 L1216 627 L1212 627 L1208 627 L1204 627 L1200 627 L1196 627 L1192 627 L1188 627 L1184 627 L1180 627 L1176 627 L1172 627 L1168 627 L1164 627 L1160 627 L1156 627 L1152 627 L1148 627 L1144 627 L1140 627 L1136 627 L1132 627 L1128 627 L1124 773.5 L1120 801.5 L1116 818.5 L1112 835.5 L1108 849.5 L1104 861.5 L1100 872.5 L1096 883.5 L1092 893.5 L1088 902.5 L1084 910.5 L1080 918.5 L1076 926.5 L1072 934.5 L1068 941.5 L1064 947.5 L1060 954.5 L1056 960.5 L1052 966.5 L1048 972.5 L1044 978.5 L1040 983.5 L1036 988.5 L1032 994.5 L1028 999.5 L1024 1004.5 L1020 1008.5 L1016 1013.5 L1012 1018.5 L1008 1022.5 L1004 1026.5 L1000 1031.5 L996 1035.5 L992 1039.5 L988 1043.5 L984 1046.5 L980 1050.5 L976 1054.5 L972 1057.5 L968 1061.5 L964 1064.5 L960 1068.5 L956 1069.5 L952 1072.5 L948 1077.5 L944 1080.5 L940 1083.5 L936 1086.5 L932 1089.5 L928 1091.5 L924 1094.5 L920 1095.5 L916 1099.5 L912 1102.5 L908 1104.5 L904 1105.5 L900 1109.5 L896 1111.5 L892 1113.5 L888 1115.5 L884 1117.5 L880 1119.5 L876 1121.5 L872 1123.5 L868 1125.5 L864 1127.5 L860 1129.5 L856 1131.5 L852 1132.5 L848 1134.5 L844 1135.5 L840 1137.5 L836 1138.5 L832 1140.5 L828 1141.5 L824 1142.5 L820 1144.5 L816 1145.5 L812 1146.5 L808 1147.5 L804 1149.5 L800 1150.5 L796 1151.5 L792 1152.5 L788 1153.5 L784 1154.5 L780 1155.5 L776 1156.5 L772 1156.5 L768 1157.5 L764 1158.5 L760 1158.5 L756 1159.5 L752 1160.5 L748 1160.5 L744 1161.5 L740 1161.5 L736 1162.5 L732 1163.5 L728 1164.5 L724 1164.5 L720 1164.5 L716 1165.5 L712 1165.5 L708 1165.5 L704 1165.5 L700 1165.5 L696 1166.5 L692 1166.5 L688 1167.5 L684 1167.5 L680 1167.5 L676 1167.5 L672 1168.5 L668 1168.5 L664 1168.5 L660 1169.5 L656 1169.5 L652 1169.5 L648 1169.5 L644 1169.5 L640 1169.5 L636 1169.5 L632 1169.5 L628 1169.5 L624 1169.5 L620 1169.5 L616 1169.5 L612 1169.5 L608 1169.5 L604 1169.5 L600 1169.5 L596 1169.5 L592 1169.5 L588 1168.5 L584 1168.5 L580 1168.5 L576 1168.5 L572 1168.5 L568 1167.5 L564 1167.5 L560 1167.5 L556 1166.5 L552 1166.5 L548 1166.5 L544 1165.5 L540 1165.5 L536 1164.5 L532 1164.5 L528 1163.5 L524 1162.5 L520 1162.5 L516 1162.5 L512 1161.5 L508 1161.5 L504 1160.5 L500 1159.5 L496 1159.5 L492 1158.5 L488 1158.5 L484 1157.5 L480 1156.5 L476 1155.5 L472 1154.5 L468 1154.5 L464 1153.5 L460 1152.5 L456 1151.5 L452 1149.5 L448 1148.5 L444 1147.5 L440 1146.5 L436 1145.5 L432 1143.5 L428 1142.5 L424 1141.5 L420 1139.5 L416 1138.5 L412 1136.5 L408 1135.5 L404 1133.5 L400 1131.5 L396 1129.5 L392 1127.5 L388 1126.5 L384 1124.5 L380 1122.5 L376 1120.5 L372 1117.5 L368 1115.5 L364 1113.5 L360 1111.5 L356 1109.5 L352 1106.5 L348 1103.5 L344 1097.5 L340 1095.5 L336 1095.5 L332 1092.5 L328 1089.5 L324 1086.5 L320 1083.5 L316 1080.5 L312 1077.5 L308 1074.5 L304 1070.5 L300 1067.5 L296 1063.5 L292 1060.5 L288 1056.5 L284 1052.5 L280 1049.5 L276 1044.5 L272 1041.5 L268 1037.5 L264 1032.5 L260 1028.5 L256 1023.5 L252 1018.5 L248 1014.5 L244 1009.5 L240 1004.5 L236 999.5 L232 994.5 L228 989.5 L224 983.5 L220 977.5 L216 972.5 L212 966.5 L208 959.5 L204 950.5 L200 946.5 L196 939.5 L192 931.5 L188 924.5 L184 912.5 L180 907.5 L176 898.5 L172 888.5 L168 879.5 L164 869.5 L160 858.5 L156 846.5 L152 832.5 L148 819.5 L144 801.5 L140 780.5 L136 752.5 L132 627 L128 627 L124 627 L120 627 L116 627 L112 627 L108 627 L104 627 L100 627 L96 627 L92 627 L88 627 L84 627 L80 627 L76 627 L72 627 L68 627 L64 627 L60 627 L56 627 L52 627 L48 627 L44 627 L40 627 L36 627 L32 627 L28 627 L24 627 L20 627 L16 627 L12 627 L8 627 L4 627 L0 627 Z\"/></svg>";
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


  function finish() {
    generation += 1;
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
    Promise.all(animations.map(animation => animation.finished)).then(() => {
      if (run === generation) finish();
    }).catch(() => {});
  });
  reduced.addEventListener('change', () => { if (reduced.matches) finish(); });
  // Scrolling remains immediately available; no loading screen or scroll lock.
  addEventListener('pagehide', finish);
})();
