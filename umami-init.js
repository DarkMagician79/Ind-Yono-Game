/* Umami analytics (D-112). Same pattern as /gtm-init.js (D-096): a same-origin file, live host only, so local builds,
   tests and audits never send data. data-exclude-search keeps search terms and ?query rewrites out of the statistics. */
(function () {
  if (location.hostname !== 'indyonogame.com') return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://stats.ind1top.com/script.js';
  s.setAttribute('data-website-id', 'd66bbdc3-8c11-4bd3-b995-cbd1ab928c7c');
  s.setAttribute('data-auto-buttons', 'true');
  s.setAttribute('data-exclude-search', 'true');
  s.setAttribute('data-exclude-hash', 'true'); // category filters rewrite #hash; they are not page views
  document.head.appendChild(s);
})();
