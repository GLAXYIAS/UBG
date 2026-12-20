/* Loader shim. The start hint moved to glaxyias.github.io/UBG/JS/nx-start-hint.js.
 * Old game pages that still ask for it at the root address get the real script
 * from the UBG site through this small file. */
(function () {
  'use strict';
  if (window.__nxStartHint || window.__nxStartHintShim) return;
  window.__nxStartHintShim = true;
  try {
    var s = document.createElement('script');
    s.src = '/UBG/JS/nx-start-hint.js';
    s.async = false;
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();
