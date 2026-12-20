/* Old service worker retirer.
 *
 * Before the move to glaxyias.github.io/UBG/, the site's service worker was
 * registered at the root address /ad-sw.js with scope "/". Returning players
 * still have that worker. When their browser checks for an update it now gets
 * this file, which removes itself, so the old root worker cannot keep
 * controlling the new root pages or the other game sites on this address.
 * The new site's worker lives at /UBG/ad-sw.js with scope "/UBG/". */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil(self.registration.unregister());
});
