/* VEO is a plain website. The install prompt and offline app were turned off.
   This only cleans up the old service worker and caches for returning visitors. */
(function () {
  'use strict';
  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); }).catch(function () {});
    }
    if (window.caches) {
      caches.keys().then(function (ks) { ks.forEach(function (k) { if (k.indexOf('veo-pwa-') === 0) caches.delete(k); }); }).catch(function () {});
    }
    document.querySelectorAll('link[rel=manifest]').forEach(function (el) { el.remove(); });
  } catch (e) {}
})();
