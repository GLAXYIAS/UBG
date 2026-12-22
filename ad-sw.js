/* Old service worker retirer.
 *
 * Returning players may still have the old /UBG/ service worker registered at
 * /UBG/ad-sw.js with scope "/UBG/". When their browser checks for an update it
 * gets this file, which removes itself, so the old worker cannot keep
 * controlling these old pages. The new site's worker lives at
 * https://glaeesas.github.io/UBG/ad-blocker-service-worker.js with scope "/UBG/". */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil(self.registration.unregister());
});
