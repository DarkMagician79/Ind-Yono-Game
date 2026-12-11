/* Google Tag Manager (D-096). Owner-supplied snippet, served as a same-origin file so the CSP can stay strict
   (no 'unsafe-inline'). Runs only on the live host: local builds, tests and audits never load GTM or send data.
   The 'gtm.start' push is Google's standard GTM bootstrap; without it, "All Pages" triggers do not fire. */
(function () {
  if (location.hostname !== 'indyonogame.com') return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NR2HKZPW';
  document.head.appendChild(s);
})();
