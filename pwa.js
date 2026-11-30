/* VEO PWA: manifest, service worker, install prompt */
(function () {
  'use strict';
  var head = document.head;
  function add(tag, attrs) {
    var el = document.createElement(tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    head.appendChild(el);
  }
  if (!document.querySelector('link[rel=manifest]')) {
    add('link', { rel: 'manifest', href: 'manifest.webmanifest' });
    add('meta', { name: 'theme-color', content: '#0a1f44' });
    add('meta', { name: 'mobile-web-app-capable', content: 'yes' });
    add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    add('meta', { name: 'apple-mobile-web-app-title', content: 'VEO فيو' });
    add('link', { rel: 'apple-touch-icon', href: 'images/favicon.png' });
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  var SNOOZE_KEY = 'veoInstallSnoozeUntil';
  var deferredPrompt = null;
  var banner = null;

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }
  function isIOS() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function snoozed() {
    try { return Date.now() < parseInt(localStorage.getItem(SNOOZE_KEY) || '0', 10); } catch (e) { return false; }
  }
  function snooze(days) {
    try { localStorage.setItem(SNOOZE_KEY, String(Date.now() + days * 86400000)); } catch (e) {}
  }
  function hide() {
    if (!banner) return;
    banner.style.transform = 'translateY(140%)';
    var b = banner; banner = null;
    setTimeout(function () { b.remove(); }, 400);
  }
  function show(iosMode) {
    if (banner || isStandalone() || snoozed() || !document.body) return;
    banner = document.createElement('div');
    banner.setAttribute('dir', 'rtl');
    banner.style.cssText = 'position:fixed;right:12px;left:12px;bottom:84px;z-index:9999;background:#fff;border-radius:20px;' +
      'box-shadow:0 12px 40px rgba(10,31,68,.28);border:1px solid #d6e1f2;padding:14px;display:flex;align-items:center;gap:12px;' +
      'font-family:inherit;transform:translateY(160%);transition:transform .45s ease;max-width:520px;margin:0 auto;';
    var img = document.createElement('img');
    img.src = 'images/favicon.png'; img.alt = 'VEO';
    img.style.cssText = 'width:52px;height:52px;border-radius:14px;border:1px solid #eef4fc;flex-shrink:0;';
    var mid = document.createElement('div');
    mid.style.cssText = 'flex:1;min-width:0;';
    var title = document.createElement('div');
    title.textContent = 'تطبيق VEO | فيو';
    title.style.cssText = 'font-weight:700;font-size:15px;color:#0a1f44;';
    var sub = document.createElement('div');
    sub.textContent = iosMode ? 'من زر المشاركة في المتصفح اختر "إضافة إلى الشاشة الرئيسية"' : 'ثبّته على جهازك لفتحه مباشرة بدون متصفح';
    sub.style.cssText = 'font-size:13px;color:#52607a;line-height:1.6;';
    mid.appendChild(title); mid.appendChild(sub);
    var actions = document.createElement('div');
    actions.style.cssText = 'display:flex;flex-direction:column;gap:6px;flex-shrink:0;';
    if (!iosMode) {
      var ib = document.createElement('button');
      ib.type = 'button'; ib.textContent = 'تثبيت';
      ib.style.cssText = 'background:linear-gradient(135deg,#1f5bff,#7a3cf0);color:#fff;border:0;border-radius:999px;padding:9px 22px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;';
      ib.addEventListener('click', function () {
        if (!deferredPrompt) { hide(); return; }
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function () { deferredPrompt = null; hide(); });
      });
      actions.appendChild(ib);
    }
    var lb = document.createElement('button');
    lb.type = 'button'; lb.textContent = iosMode ? 'تم' : 'لاحقاً';
    lb.style.cssText = 'background:transparent;color:#52607a;border:0;font-size:13px;cursor:pointer;padding:2px;font-family:inherit;text-decoration:underline;';
    lb.addEventListener('click', function () { snooze(7); hide(); });
    actions.appendChild(lb);
    banner.appendChild(img); banner.appendChild(mid); banner.appendChild(actions);
    document.body.appendChild(banner);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (banner) banner.style.transform = 'translateY(0)'; }); });
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferredPrompt = e;
    setTimeout(function () { show(false); }, 4000);
  });
  window.addEventListener('appinstalled', hide);
  window.addEventListener('load', function () {
    if (isIOS() && !isStandalone()) setTimeout(function () { show(true); }, 6000);
  });
})();
