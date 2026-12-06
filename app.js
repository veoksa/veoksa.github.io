(function(){var s=document.createElement('script');s.src='pwa.js?v=2';s.defer=true;document.head.appendChild(s);})();
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NAV = [['index.html','الرئيسية','index'],['services.html','خدماتنا','services'],['works.html','أعمالنا','works'],['about.html','من نحن','about'],['contact.html','تواصل','contact']];
const page = document.body.dataset.page;
const NAVP = (d) => [['index.html','الرئيسية','index'],['index.html#about','من نحن','about'],['index.html#services','خدماتنا','services'],['index.html#works','أعمالنا','works'],['index.html#why','لماذا VEO؟','why'],['index.html#process','آلية العمل','process']].concat(d.testimonialsOn !== false && (d.testimonials || []).length ? [['index.html#testimonials','آراء العملاء','testimonials']] : []).concat([['index.html#faq','الأسئلة الشائعة','faq']]);
const FONTS = {
  cairo: "'Cairo','Tajawal',sans-serif",
  tajawal: "'Tajawal','Cairo',sans-serif",
  almarai: "'Almarai','Cairo',sans-serif",
  plex: "'IBM Plex Sans Arabic','Cairo',sans-serif",
  kufi: "'Noto Kufi Arabic','Cairo',sans-serif",
  veo: "'Inter','IBM Plex Sans Arabic','Tajawal',sans-serif",
};
const mix = (a, b, t) => { const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const TPL = {
  classic: { '--c1': '#0a1f44', '--c2': '#1d6fe0', '--accent': '#2b8cff', '--c3': '#eef4fc', '--ink': '#0f1b2e', '--mut': '#52607a', '--line': '#d6e1f2', '--hero-a': '#061a3a', '--hero-b': '#0d4bb0', '--hero-ink': '#ffffff', '--bg': '#ffffff', '--card': '#ffffff', '--btn-ink': '#ffffff' },
  elegant: { '--c1': '#0b1b2b', '--c2': '#0891b2', '--accent': '#06b6d4', '--c3': '#eef9fc', '--ink': '#0f1f2b', '--mut': '#4a6070', '--line': '#d5e8ef', '--hero-a': '#f7fcfe', '--hero-b': '#dcf1f8', '--hero-ink': '#0b1b2b', '--bg': '#ffffff', '--card': '#ffffff', '--btn-ink': '#031a22' },
  veo: { '--c1': '#0b1b4d', '--c2': '#1f5bff', '--accent': '#1f6bff', '--c3': '#eef3ff', '--ink': '#101a3a', '--mut': '#55618a', '--line': '#dbe3fb', '--hero-a': '#07123a', '--hero-b': '#2a2fd0', '--hero-ink': '#ffffff', '--bg': '#f7f9ff', '--card': '#ffffff', '--btn-ink': '#ffffff' },
  premium: { '--c1': '#0b1b4d', '--c2': '#1f5bff', '--accent': '#1f5bff', '--c3': '#f3f6ff', '--ink': '#0f1a3d', '--mut': '#56628a', '--line': '#e0e7fb', '--hero-a': '#07123a', '--hero-b': '#1f3fd0', '--hero-ink': '#ffffff', '--bg': '#ffffff', '--card': '#ffffff', '--btn-ink': '#ffffff' },
  bold: { '--c1': '#e6edf7', '--c2': '#3b82f6', '--accent': '#3b82f6', '--c3': '#12161d', '--ink': '#dfe6f0', '--mut': '#93a0b4', '--line': '#232b37', '--hero-a': '#07090d', '--hero-b': '#0b1f4a', '--hero-ink': '#ffffff', '--bg': '#0a0c10', '--card': '#11151c', '--btn-ink': '#ffffff' }
};
const lum = (h) => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
const applyTheme = (d) => {
  const r = document.documentElement;
  let name = new URLSearchParams(location.search).get('template') || d.template || 'veo'; if (name !== 'veo' && name !== 'premium') name = 'veo';
  if (!TPL[name]) name = 'classic';
  const t = Object.assign({}, TPL[name]);
  const m = (new URLSearchParams(location.search).get('color') ? '#' + new URLSearchParams(location.search).get('color') : (d.useCustomColor ? d.customColor : '')) || '';
  if (/^#[0-9a-fA-F]{6}$/.test(m)) {
    t['--c2'] = m;
    if (name === 'classic') Object.assign(t, { '--c1': mix(m, '#000000', 0.62), '--c3': mix(m, '#ffffff', 0.92), '--line': mix(m, '#ffffff', 0.82), '--hero-a': mix(m, '#000000', 0.62), '--hero-b': m });
    if (name === 'elegant') Object.assign(t, { '--accent': m, '--c1': mix(m, '#000000', 0.62), '--c3': mix(m, '#ffffff', 0.9), '--line': mix(m, '#ffffff', 0.78), '--hero-a': mix(m, '#ffffff', 0.9), '--hero-b': mix(m, '#ffffff', 0.74), '--bg': mix(m, '#ffffff', 0.97), '--hero-ink': mix(m, '#000000', 0.7) });
    if (name === 'veo') Object.assign(t, { '--accent': m, '--hero-b': m });
    if (name === 'bold') Object.assign(t, { '--accent': m, '--hero-a': mix(m, '#000000', 0.82), '--hero-b': mix(m, '#000000', 0.55) });
    t['--btn-ink'] = name === 'classic' ? (lum(t['--accent']) > 0.55 ? t['--c1'] : '#ffffff') : (lum(m) > 0.55 ? '#14181d' : '#ffffff');
  }
  const DARKO = { '--bg': '#0a0c10', '--card': '#11151c', '--c3': '#12161d', '--ink': '#dfe6f0', '--mut': '#93a0b4', '--line': '#232b37', '--c1': '#e6edf7', '--btn-ink': '#ffffff' };
  const LIGHTO = { '--bg': '#ffffff', '--card': '#ffffff', '--c3': '#eef3fc', '--ink': '#0f1b2e', '--mut': '#52607a', '--line': '#d6e1f2', '--c1': '#0b1b4d', '--btn-ink': '#ffffff' };
  const native = name === 'bold' ? 'dark' : 'light';
  let mode = new URLSearchParams(location.search).get('mode');
  try { mode = mode || localStorage.getItem('siteMode'); } catch (e) {}
  if (mode !== 'dark' && mode !== 'light') mode = d.defaultMode === 'dark' || d.defaultMode === 'light' ? d.defaultMode : native;
  if (mode !== native) {
    Object.assign(t, mode === 'dark' ? DARKO : LIGHTO);
    if (mode === 'dark' && name === 'elegant') Object.assign(t, { '--hero-a': '#0b1620', '--hero-b': '#0d2c38', '--hero-ink': '#ffffff' });
  }
  r.dataset.mode = mode;
  ['--c1', '--c2', '--accent', '--c3', '--ink', '--mut', '--line', '--hero-a', '--hero-b', '--hero-ink', '--bg', '--card', '--btn-ink'].forEach((k) => r.style.removeProperty(k));
  Object.entries(t).forEach(([k, v]) => r.style.setProperty(k, v));
  r.dataset.tpl = name;
  r.dataset.theme = mode;
};
const CATPAL = { classic: ['#0e8f8a', '#c8692c', '#5a4fc2', '#b0306a'], elegant: ['#a06f1c', '#8a3a2a', '#3f6b5a', '#4a4a8a'], bold: ['#3cc3bb', '#f0a24b', '#b48cf2', '#f06a8a'] };
const catColor = (c, ci) => { const t = document.documentElement.dataset.tpl || 'classic'; const p = CATPAL[t] || CATPAL.classic; return /^#[0-9a-fA-F]{6}$/.test(c.color || '') ? c.color : p[ci % p.length]; };
const catStyle = () => '';
const applyFont = (d) => { const q = new URLSearchParams(location.search).get('font'); const ff = FONTS[q] || FONTS[d.fontChoice] || FONTS.plex; document.documentElement.style.setProperty('--font', ff); document.documentElement.style.setProperty('--font-h', ff === FONTS.veo ? "'Alexandria','Inter','IBM Plex Sans Arabic',sans-serif" : ff); };
const ICO = {
  sc: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.2 2c2.6 0 4.6 1.9 4.6 4.7v2.1c.3.1.6.2 1 .1.4-.1.8.1.9.5.1.4-.2.7-.5.9-.4.2-1 .3-1.3.6-.1.2 0 .5.1.7.6 1.3 1.6 2.3 3 2.8.3.1.4.3.3.6-.2.5-1.2.7-1.7.8-.2.3-.1.9-.5 1.1-.5.2-1.2-.1-2 .1-1 .3-1.7 1.8-3.9 1.8s-2.9-1.5-3.9-1.8c-.8-.2-1.5.1-2-.1-.4-.2-.3-.8-.5-1.1-.5-.1-1.5-.3-1.7-.8-.1-.3 0-.5.3-.6 1.4-.5 2.4-1.5 3-2.8.1-.2.2-.5.1-.7-.3-.3-.9-.4-1.3-.6-.3-.2-.6-.5-.5-.9.1-.4.5-.6.9-.5.4.1.7 0 1-.1V6.7C7.5 3.900 9.600 2 12.200 2z"/></svg>',
  tt: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.2 6.2 0 1 0 5.3 6.2V8.7a7.5 7.5 0 0 0 4.4 1.4V6.8a4.4 4.4 0 0 1-4.4-4.8z"/></svg>',
  yt: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M18.9 2H22l-7.2 8.2L23.3 22h-6.6l-5.2-6.8L5.6 22H2.5l7.7-8.8L1.9 2h6.8l4.7 6.2L18.9 2zm-1.2 18h1.8L7.4 3.9H5.5L17.7 20z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.5 3.5A11 11 0 0 0 3.2 17.1L2 22l5-1.3A11 11 0 0 0 20.5 3.5zM12 20a9 9 0 0 1-4.6-1.3l-.3-.2-3 .8.8-2.9-.2-.3A9 9 0 1 1 12 20zm5-6.7c-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1a7.4 7.4 0 0 1-3.7-3.2c-.3-.5.3-.5.8-1.6.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.7 3.1.6.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z"/></svg>',
  tg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M21.9 4.6 18.6 20c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.4-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.4 13.7l-4.7-1.5c-1-.3-1-1 .2-1.5L20.3 3.6c.9-.3 1.6.2 1.6 1z"/></svg>',
};
const MODEBTN = '<button class="mode-btn" type="button" aria-label="تبديل الوضع الليلي والنهاري"><svg class="i-sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="i-moon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>';
const socials = (d, wa, tg) => `<div class="soc"><a href="${esc(d.contactFacebook || 'https://www.facebook.com/aslam19980')}" target="_blank" rel="noopener" aria-label="فيسبوك">${ICO.fb}</a><a href="${wa}" target="_blank" rel="noopener" aria-label="واتساب">${ICO.wa}</a><a href="https://t.me/${esc(tg)}" target="_blank" rel="noopener" aria-label="تيليجرام">${ICO.tg}</a>${d.contactSnapchat ? `<a href="${esc(d.contactSnapchat)}" target="_blank" rel="noopener" aria-label="سناب شات">${ICO.sc}</a>` : ''}${d.contactTiktok ? `<a href="${esc(d.contactTiktok)}" target="_blank" rel="noopener" aria-label="تيك توك">${ICO.tt}</a>` : ''}${d.contactYoutube ? `<a href="${esc(d.contactYoutube)}" target="_blank" rel="noopener" aria-label="يوتيوب">${ICO.yt}</a>` : ''}${d.contactInstagram ? `<a href="${esc(d.contactInstagram)}" target="_blank" rel="noopener" aria-label="انستغرام">${ICO.ig}</a>` : ''}${d.contactX ? `<a href="${esc(d.contactX)}" target="_blank" rel="noopener" aria-label="X">${ICO.x}</a>` : ''}</div>`;
const slider = (cls, slides) => `<div class="slider ${cls}" dir="rtl"><div class="sl-track">${slides.map((s, i) => `<div class="sl-slide${i === 0 ? ' on' : ''}">${s}</div>`).join('')}</div>${slides.length > 1 ? `<button class="sl-btn sl-next" aria-label="التالي">‹</button><button class="sl-btn sl-prev" aria-label="السابق">›</button><div class="sl-dots">${slides.map((_, i) => `<button class="sl-dot${i === 0 ? ' on' : ''}" data-i="${i}" aria-label="شريحة ${i + 1}"></button>`).join('')}</div>` : ''}</div>`;
const initSliders = () => document.querySelectorAll('.slider').forEach((el) => {
  const sl = [...el.querySelectorAll('.sl-slide')], dots = [...el.querySelectorAll('.sl-dot')]; let i = 0, t;
  if (sl.length < 2) return;
  const go = (n) => { i = (n + sl.length) % sl.length; sl.forEach((s, k) => s.classList.toggle('on', k === i)); dots.forEach((s, k) => s.classList.toggle('on', k === i)); };
  const play = () => { clearInterval(t); t = setInterval(() => go(i + 1), 5000); };
  el.querySelector('.sl-next').onclick = () => { go(i + 1); play(); };
  el.querySelector('.sl-prev').onclick = () => { go(i - 1); play(); };
  dots.forEach((b) => (b.onclick = () => { go(+b.dataset.i); play(); }));
  el.onmouseenter = () => clearInterval(t); el.onmouseleave = play; play();
});
fetch('data/site.json?v=' + Date.now()).then((r) => r.json()).then((d) => {
  applyFont(d);
  applyTheme(d);
  const ph = String(d.contactPhone || '').replace(/\D/g, '');
  const phShown = ph ? '+' + ph.replace(/^(\d{3})(\d{2})(\d{3})(\d{4})$/, '$1 $2 $3 $4') : '';
  const wa = ph ? `https://wa.me/${ph}` : 'https://www.facebook.com/aslam19980';
  const tg = String(d.contactTelegram || '').replace('@','');
  const PM = (document.documentElement.dataset.tpl === 'premium');
  const pgN = page === 'service' ? 'services' : page;
  const SLUGS = { '1-1': 'design-and-montage', '1-2': 'ad-campaigns', '1-3': 'social-media-management', '1-4': 'ad-copywriting', '1-5': 'voiceover' };
  const svcUrl = (ci, si) => (SLUGS[`${ci + 1}-${si + 1}`] ? `service-${SLUGS[`${ci + 1}-${si + 1}`]}.html` : `service.html?c=${ci + 1}&s=${si + 1}`);
  window.veoSvcUrl = svcUrl;
  const lp = ['right','center','left'].includes(d.logoPosition) ? d.logoPosition : 'right';
  let logoImg = d.logo ? `<img width="108" height="36" class="logo-img ll${d.logoDark ? ' has-d' : ''}" src="${esc(d.logo)}" alt="${esc(d.brand)}">` + (d.logoDark ? `<img width="108" height="36" class="logo-img ld" src="${esc(d.logoDark)}" alt="${esc(d.brand)}">` : '') : '';
  if (PM && d.logoFull) { logoImg = `<img width="200" height="69" class="logo-img lfull" src="${esc(d.logoFull)}" alt="${esc(d.brand)}">`; }
  const lonly = !!(d.logo || d.logoFull);
  const bTxt = lonly ? '' : `<span><bdi dir="rtl">${esc(d.brand)}</bdi></span>`;
  const bTxtB = lonly ? '' : `<b><bdi dir="rtl">${esc(d.brand)}</bdi></b>`;
  const subOf = (id) => {
    if (id === 'services') return d.categories.map((c, ci) => ({ st: catStyle(c, ci), h: `services.html#cat-${ci + 1}`, t: c.title, kids: (c.services || []).map((x, si) => ({ t: x.title, h: svcUrl(ci, si) })) }));
    if (id === 'works') return d.categories.filter((c) => (d.works || []).some((w) => w.category === c.title)).map((c) => ({ st: catStyle(c, d.categories.indexOf(c)), h: `works.html#wcat-${d.categories.indexOf(c) + 1}`, t: c.title, kids: [] }));
    return [];
  };
  const NAVX = PM ? NAVP(d) : NAV;
  const drawerLinks = NAVX.map(([h, t, id]) => {
    const subs = subOf(id);
    if (!subs.length) return `<a href="${h}"${id === pgN ? ' class="on"' : ''}>${t}</a>`;
    return `<div class="dr-grp${id === pgN ? ' open' : ''}"><div class="dr-row"><a href="${h}"${id === pgN ? ' class="on"' : ''}>${t}</a><button class="dr-chev" type="button" aria-label="القائمة الفرعية" aria-expanded="${id === pgN}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button></div><div class="dr-sub"><div class="dr-in">${subs.map((x) => `<a class="dr-cat" style="${x.st}" href="${x.h}">${esc(x.t)}</a>${x.kids.map((k) => `<a class="dr-svc" style="${x.st}" href="${typeof k === 'string' ? x.h : k.h}">${esc(typeof k === 'string' ? k : k.t)}</a>`).join('')}`).join('')}</div></div></div>`;
  }).join('');
  const linksHtml = NAVX.map(([h, t, id]) => `<a href="${h}"${id === pgN ? ' class="on"' : ''}>${t}</a>`).join('');
  const tpl = document.documentElement.dataset.tpl || 'classic';
  const tkItems = (d.tickerItems || []).map((x) => (typeof x === 'string' ? x : x.text)).filter(Boolean);
  const tkIn = tkItems.map((t) => `<span>${esc(t)}</span>`).join('');
  const tk = d.tickerOn !== false && tkItems.length ? `<div class="ticker"><span class="tk-label">${esc(d.tickerLabel || 'جديد')}</span><div class="tk-track"><div class="tk-move">${tkIn}${tkIn}</div></div></div>` : '';
  const head0 = `<header class="nav pos-${lp}"><div class="wrap nav-in"><a href="index.html" class="logo">${logoImg}${bTxt}</a>
    <nav class="links">${linksHtml}</nav>
    ${socials(d, wa, tg)}<a class="btn sm" href="${PM ? 'index.html#order' : 'contact.html'}">${esc(PM ? (d.navCta || 'اطلب خدمتك الآن') : d.cta)}</a>${d.showModeBtn === false ? '' : MODEBTN}<button class="burger" type="button" aria-label="القائمة" aria-expanded="false"><span></span><span></span><span></span></button></div></header>
    <div class="drawer-bg"></div><aside class="drawer" aria-hidden="true"><button class="drawer-x" type="button" aria-label="إغلاق">×</button><div class="drawer-brand">${logoImg}${bTxt}</div><nav>${drawerLinks}</nav><a class="btn dr-cta" href="${PM ? 'index.html#order' : 'contact.html'}">${esc(PM ? (d.navCta || 'اطلب خدمتك الآن') : d.cta)}</a></aside>`;
  const head = (tpl === 'classic' ? tk : '') + head0.replace('</header>', '</header>' + (tpl === 'classic' ? '' : tk));
  const svcLinks = d.categories.map((c, ci) => `<a href="services.html#cat-${ci + 1}">${esc(c.title)}</a>`).join('');
  const ftLinks = [['index.html', 'الرئيسية', 'home'], ['services.html', 'خدماتنا', 'services'], ['works.html', 'أعمالنا', 'works'], ['about.html', 'من نحن', 'about'], ['contact.html', 'تواصل معنا', 'contact']].map(([h, t, id]) => `<a href="${h}"${id === pgN ? ' class="on"' : ''}>${t}</a>`).join('');
  const ftP = `<section class="cta" id="cta"><div class="wrap"><h2>${esc(d.ctaTitle || d.closingTitle)}</h2><p class="lead">${esc(d.ctaText || d.closingText)}</p><p><a class="btn light" href="${wa}" target="_blank" rel="noopener">${esc(d.ctaBtn || d.closingBtn || d.cta)}</a></p></div></section><footer class="ft ft-p"><div class="wrap"><div class="ft-grid"><div class="ft-col ft-brand"><span class="ft-logo"><img class="logo-img lfull" width="200" height="69" src="${esc(d.logoFull || d.logo)}" alt="${esc(d.brand)}" loading="lazy"></span><p>${esc(d.footerAbout || d.homeIntroText)}</p><div class="ft-soc">${socials(d, wa, tg)}</div></div><div class="ft-col"><h4>روابط سريعة</h4><nav>${ftLinks}</nav></div><div class="ft-col"><h4>أقسام الخدمات</h4><nav class="ft-svc">${svcLinks}</nav></div></div><div class="ft-copy"><span>© <bdi dir="rtl">${esc(d.brand)}</bdi>. جميع الحقوق محفوظة.</span><span><a href="privacy.html">سياسة الخصوصية</a> · <a href="terms.html">شروط الاستخدام</a></span></div><p class="ft-credit">برمجة وتصميم | أسلم جعماني</p></div></footer><a class="wa-float" href="${wa}" target="_blank" rel="noopener" aria-label="واتساب">${ICO.wa}</a>`;
  const foot = PM ? ftP : `<section class="cta"><div class="wrap"><h2>${esc(d.closingTitle)}</h2><p class="lead">${esc(d.closingText)}</p>${d.closingBtn ? `<p><a class="btn light" href="contact.html">${esc(d.closingBtn)}</a></p>` : ''}</div></section><footer class="ft"><div class="wrap ft-in"><div class="ft-brand">${logoImg}${bTxtB}<span>${esc(d.tagline)}</span>${d.taglineEn ? `<small class="ft-en">${esc(d.taglineEn)}</small>` : ''}</div><nav class="ft-links">${ftLinks}</nav><div class="ft-soc">${socials(d, wa, tg)}</div></div><div class="ft-copy">© <bdi dir="rtl">${esc(d.brand)}</bdi>. جميع الحقوق محفوظة.</div><p class="ft-credit">برمجة وتصميم | أسلم جعماني</p></footer><a class="wa-float" href="${wa}" target="_blank" rel="noopener" aria-label="واتساب">${ICO.wa}</a>`;
  const orderBtn = (t) => `<a class="btn sm order" href="${ph ? 'https://wa.me/' + ph + '?text=' + encodeURIComponent(String(d.orderMsg || 'السلام عليكم، أرغب بطلب خدمة: {service}').replace('{service}', t)) : wa}" target="_blank" rel="noopener">${esc(d.orderBtnText || 'اطلب الخدمة الآن')}</a>`;
  const priceHtml = (s) => `<div class="price">${s.price ? `<small>${esc(d.priceLabel || 'يبدأ من')}</small> <b>${esc(s.price)}</b>` : `<small>${esc(d.priceNote || 'السعر حسب طلبك')}</small>`}</div>`;
  const svcImg = (s, cls) => s.image ? `<span class="${cls}"><img loading="lazy" decoding="async" src="${esc(s.image)}" alt="${esc(s.imageAlt || s.title)}"></span>` : '';
  const svcMini = (s, ci, si) => `<li><a class="sv-l sv-mini${s.image ? ' has-img' : ''}" href="${svcUrl(ci, si)}">${s.image ? svcImg(s, 'sv-t') : '<span class="ck" aria-hidden="true">✓</span>'}<span class="sv-n">${esc(s.title)}</span></a></li>`;
  const svcCards = (c, ci) => `<div class="grid g3">${c.services.map((s, i) => `<div class="card svc-c${s.image ? ' has-img' : ''}">${s.image ? svcImg(s, 'sv-th') : ''}<div class="sv-b">${s.image ? '' : `<span class="num">${i + 1}</span>`}<h3><a class="sv-l" href="${svcUrl(ci, i)}">${esc(s.title)}</a></h3>${s.text ? `<p>${esc(s.text)}</p>` : ''}<a class="sv-more" href="${svcUrl(ci, i)}">تفاصيل الخدمة ←</a></div></div>`).join('')}</div>`;
  const svcRows = (c, ci) => `<div class="rows">${c.services.map((s, i) => `<div class="row svc-r${s.image ? ' has-img' : ''}">${s.image ? svcImg(s, 'sv-th') : `<span class="num">${i + 1}</span>`}<div class="rt"><h3><a class="sv-l" href="${svcUrl(ci, i)}">${esc(s.title)}</a></h3>${s.text ? `<p>${esc(s.text)}</p>` : ''}<a class="sv-more" href="${svcUrl(ci, i)}">تفاصيل الخدمة ←</a></div></div>`).join('')}</div>`;
  const vtabs = (label, items) => `<div class="vt" data-vt><div class="vt-bar" role="tablist" aria-label="${esc(label)}">${items.map((it, i) => `<button type="button" role="tab" class="vt-b${i === 0 ? ' on' : ''}" aria-selected="${i === 0}">${esc(it.label)}</button>`).join('')}</div>${items.map((it, i) => `<div class="vt-p${i === 0 ? ' on' : ''}" role="tabpanel">${it.html}</div>`).join('')}</div>`;
  const svcTabItems = []; d.categories.forEach((c, ci) => c.services.forEach((s, si) => svcTabItems.push({ label: s.title, html: `<div class="card vt-card${s.image ? ' has-img' : ''}">${s.image ? svcImg(s, 'vt-img') : ''}<div class="vt-tx"><h3><a class="sv-l" href="${svcUrl(ci, si)}">${esc(s.title)}</a></h3>${s.text ? `<p>${esc(s.text)}</p>` : ''}${(s.points && s.points.length) ? `<ul class="pk-l">${s.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<div class="vt-act"><a class="sv-more" href="${svcUrl(ci, si)}">تفاصيل الخدمة ←</a>${orderBtn(s.title)}</div></div></div>` })));
  const services = vtabs('الخدمات', svcTabItems);
  const servicesOld = tpl === 'bold'
    ? `<div class="tabs"><div class="tab-bar">${d.categories.map((c) => `<button type="button">${esc(c.title)}</button>`).join('')}</div>${d.categories.map((c, ci) => `<div class="catblock tab-panel" id="cat-${ci + 1}"><p class="cat-p">${esc(c.text)}</p>${svcCards(c, ci)}</div>`).join('')}</div>`
    : `<nav class="cat-nav" aria-label="أقسام الخدمات">${d.categories.map((c, ci) => `<a href="#cat-${ci + 1}"><b>${ci + 1}</b>${esc(c.title)}</a>`).join('')}</nav><div class="cat-track">` + d.categories.map((c, ci) => `<section class="catblock catsec" id="cat-${ci + 1}"><header class="cat-hd"><span class="cat-no">${ci + 1}</span><div><h3 class="cat-h">${esc(c.title)}</h3>${c.text ? `<p class="cat-p">${esc(c.text)}</p>` : ''}<span class="cat-cnt">${c.services.length} خدمات</span></div></header>${tpl === 'elegant' ? svcRows(c, ci) : svcCards(c, ci)}</section>`).join('') + '</div>';
  const catCardsInner = d.categories.map((c, ci) => `<div class="card catcard"><h3><a class="sv-l" href="services.html#cat-${ci + 1}">${esc(c.title)}</a></h3>${c.text ? `<p>${esc(c.text)}</p>` : ''}<ul class="svc-l">${c.services.map((s, si) => svcMini(s, ci, si)).join('')}</ul><a class="more" href="services.html#cat-${ci + 1}">كل خدمات القسم ←</a></div>`).join('');
  const pkgOrder = (n) => `<a class="btn sm order" href="${ph ? 'https://wa.me/' + ph + '?text=' + encodeURIComponent('السلام عليكم، أرغب بالاشتراك في ' + n) : wa}" target="_blank" rel="noopener">اشترك الآن</a>`;
  const packagesSec = (d.packages && d.packages.length) ? `<section class="sec pk-sec" id="packages"><div class="wrap"><h2>${esc(d.packagesTitle || 'باقاتنا')}</h2>${d.packagesSub ? `<p class="sub">${esc(d.packagesSub)}</p>` : ''}${vtabs('الباقات', d.packages.map((p) => ({ label: p.name, html: `<div class="card pk"><h3>${esc(p.name)}</h3><div class="pk-price"><b>${esc(p.price)}</b>${p.priceNote ? `<small>${esc(p.priceNote)}</small>` : ''}</div><ul class="pk-l">${(p.items || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${p.gift ? `<p class="pk-gift">${esc(p.gift)}</p>` : ''}${pkgOrder(p.name)}</div>` })))}<p class="pk-note">ميزانية الإعلانات على العميل وغير مشمولة في سعر الباقة.</p></div></section>` : '';
  const storeSec = (d.storePackages && d.storePackages.length) ? `<section class="sec pk-sec" id="store-packages"><div class="wrap"><h2>${esc(d.storeTitle || 'باقات المتاجر')}</h2>${d.storeSub ? `<p class="sub">${esc(d.storeSub)}</p>` : ''}${vtabs('باقات المتاجر', d.storePackages.map((p) => ({ label: p.name, html: `<div class="card pk"><h3>${esc(p.name)}</h3><div class="pk-price"><b>${esc(p.price)}</b>${p.priceNote ? `<small>${esc(p.priceNote)}</small>` : ''}</div><ul class="pk-l">${(p.items || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${pkgOrder(p.name)}</div>` })))}${d.storeNote ? `<p class="pk-note">${esc(d.storeNote)}</p>` : ''}</div></section>` : '';
  const catCards = services;
  const cats = d.categories.map((c) => c.title);
  const workCard = (w) => `<article class="card work"><span class="tag">${esc(w.type)}</span>${w.video ? `<video controls playsinline preload="metadata" poster="${esc(w.image)}" src="${esc(w.video)}"></video>` : (w.image ? `<img loading="lazy" src="${esc(w.image)}" alt="${esc(w.title)}">` : '')}<h3>${esc(w.title)}</h3><p>${esc(w.note)}</p></article>`;
  const works = cats.filter((c) => d.works.some((w) => w.category === c)).map((c) => `<div class="catblock" id="wcat-${cats.indexOf(c) + 1}"><h3 class="cat-h">${esc(c)}</h3><div class="grid g3">${d.works.filter((w) => w.category === c).map(workCard).join('')}</div></div>`).join('');
  const faq = `<div class="faq">${d.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>`;
  const sec = (cls, title, sub, body) => `<section class="sec ${cls}"><div class="wrap"><h2>${esc(title)}</h2>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}${body}</div></section>`;
  const secNumbers = d.numbersOn !== false && (d.numbers || []).length ? `<section class="sec nums-sec"><div class="wrap"><h2>${esc(d.numbersTitle || 'إنجازاتنا')}</h2>${d.numbersSub ? `<p class="sub">${esc(d.numbersSub)}</p>` : ''}<div class="nums">${d.numbers.map((n) => `<div class="num-box"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('')}</div></div></section>` : '';
  const secWhy = d.whyOn !== false && (d.whyItems || []).length ? sec('', d.whyTitle || 'ليش VEO؟', d.whySub, `<div class="steps why">${d.whyItems.map((x) => `<div class="step"><span class="num">✓</span><div>${x.title ? `<h3>${esc(x.title)}</h3>` : ''}${x.text ? `<p>${esc(x.text)}</p>` : ''}</div></div>`).join('')}</div>`) : '';
  const procItems = (d.pmSteps && d.pmSteps.length ? d.pmSteps : d.steps || []).filter((x) => x && (x.title || x.text));
  const proc = (cls) => `<ol class="proc${cls ? ' ' + cls : ''}" style="--n:${procItems.length}">${procItems.map((x, i) => `<li class="rv"><span class="pn">${i + 1}</span><div class="pc"><small>الخطوة ${i + 1}</small><h3>${esc(x.title || x.text)}</h3>${x.title && x.text ? `<p>${esc(x.text)}</p>` : ''}</div></li>`).join('')}</ol>`;
  const secSteps = d.stepsOn !== false && procItems.length ? sec('tint steps-sec', d.stepsTitle || 'آلية العمل', d.stepsSub, proc('')) : '';
  const secTesti = d.testimonialsOn !== false && (d.testimonials || []).length ? sec('', d.testimonialsTitle || 'آراء عملائنا', d.testimonialsSub, slider('testi-sl', d.testimonials.map((x) => `<blockquote class="testi"><p>${esc(x.text)}</p><div class="tq-by"><b>${esc(x.name)}</b>${x.role ? `<span>${esc(x.role)}</span>` : ''}</div></blockquote>`))) : '';
  const allSvc = d.categories.flatMap((c) => c.services.map((x) => x.title));
  const secForm = d.formOn !== false ? sec('tint form-sec', d.formTitle || 'اطلب خدمتك الآن', d.formSub, `<form class="oform" id="oform" novalidate><label>الاسم<input name="name" type="text" autocomplete="name" placeholder="اسمك"></label><label>الخدمة<select name="service">${allSvc.map((t) => `<option>${esc(t)}</option>`).join('')}<option>أخرى</option></select></label><label>الميزانية (اختياري)<input name="budget" type="text" placeholder="مثال: ٥٠٠ ريال"></label><label>تفاصيل الطلب<textarea name="details" rows="4" placeholder="اكتب ما تحتاجه"></textarea></label><button class="btn" type="submit">إرسال الطلب عبر واتساب</button></form>`) : '';
  const svcPage = () => {
    const qs = new URLSearchParams(location.search); const ci = (+document.body.dataset.c || +qs.get('c') || 0) - 1, si = (+document.body.dataset.s || +qs.get('s') || 0) - 1;
    const c = d.categories[ci], s = c && c.services[si];
    if (!s) return sec('tint', 'الخدمة غير موجودة', '', '<p class="sub" style="text-align:center">ما لقينا هذي الخدمة. شوف كل خدماتنا.</p><p style="text-align:center"><a class="btn" href="services.html">كل الخدمات</a></p>');
    const intro = s.intro || s.text || c.text || '';
    const pts = (s.points || []).filter(Boolean);
    const stp = ((d.pmSteps && d.pmSteps.length ? d.pmSteps : d.steps) || []).filter((x) => x.title || x.text);
    const rel = [];
    c.services.forEach((x, k) => { if (k !== si) rel.push([ci, k, x]); });
    d.categories.forEach((cc, k) => { if (k !== ci) cc.services.forEach((x, j) => { if (rel.length < 5) rel.push([k, j, x]); }); });
    const head = `<section class="sec tint sv-hero"><div class="wrap"><nav class="sv-bc" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><i>‹</i><a href="services.html">خدماتنا</a><i>‹</i><a href="services.html#cat-${ci + 1}">${esc(c.title)}</a></nav><div class="sv-hg${s.image ? ' has-img' : ''}"><div class="sv-tx"><span class="chip">${esc(c.title)}</span><h1>${esc(s.title)}</h1>${intro ? `<p class="lead">${esc(intro)}</p>` : ''}${priceHtml(s)}<div class="sv-cta">${orderBtn(s.title)}<a class="btn ghost sm" href="services.html#cat-${ci + 1}">كل خدمات القسم</a></div></div>${s.image ? `<figure class="sv-img"><img src="${esc(s.image)}" alt="${esc(s.imageAlt || s.title)}" decoding="async"></figure>` : ''}</div></div></section>`;
    const inc = pts.length ? `<section class="sec"><div class="wrap"><h2>ما تشمله الخدمة</h2><ul class="sv-pts">${pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div></section>` : '';
    const bodyS = s.body ? `<section class="sec"><div class="wrap"><h2>عن الخدمة</h2><div class="sv-body">${String(s.body).split(/\n\s*\n/).filter((p) => p.trim()).map((p) => `<p>${esc(p.trim()).replace(/\n/g, '<br>')}</p>`).join('')}</div></div></section>` : '';
    const smp = (s.samples && s.samples.length ? s.samples : (s.audio ? [{ label: s.audioLabel || 'عينة', file: s.audio }] : [])).filter((x) => x && x.file);
    const wv = (k) => Array.from({ length: 32 }, (_, n) => { const h = 22 + Math.round(70 * Math.abs(Math.sin((n + 1) * 1.7 + k * 2.3) * Math.cos((n + 2) * 0.55 + k))); return `<i style="height:${h}%"></i>`; }).join('');
    const audS = smp.length ? `<section class="sec"><div class="wrap"><div class="sv-audio"><h2>استمع لأعمالنا الصوتية</h2>${smp.map((x, k) => `<div class="au-card"><button type="button" class="au-play" aria-label="تشغيل"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path class="ip" d="M8 5v14l11-7z" fill="currentColor"/><path class="ipa" d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg></button><div class="au-mid"><b class="au-t">${esc(x.label || 'صوت')}</b><div class="au-wave" aria-hidden="true">${wv(k)}</div><div class="au-bar" role="slider" aria-label="موضع التشغيل" tabindex="0"><i></i></div><div class="au-time" dir="ltr"><span class="au-cur">0:00</span><span class="au-dur">0:00</span></div></div><audio preload="metadata" src="${esc(x.file)}"></audio></div>`).join('')}</div></div></section>` : '';
    const aud = s.audience ? `<section class="sec tint"><div class="wrap"><h2>لمن تناسب هذي الخدمة</h2><p class="sv-aud">${esc(s.audience)}</p></div></section>` : '';
    const how = stp.length ? `<section class="sec${aud ? '' : ' tint'}"><div class="wrap"><h2>${esc(d.stepsTitle || 'كيف نعمل؟')}</h2>${proc('')}</div></section>` : '';
    const relh = rel.length ? `<section class="sec"><div class="wrap"><h2>خدمات ذات صلة</h2><div class="sv-rel">${rel.map(([a, b, x]) => `<a class="card sv-rc" href="${svcUrl(a, b)}"><h3>${esc(x.title)}</h3><span class="sv-more">تفاصيل الخدمة ←</span></a>`).join('')}</div></div></section>` : '';
    const end = `<section class="sec tint"><div class="wrap" style="text-align:center"><h2>${esc(d.ctaTitle || d.closingTitle || 'جاهز تبدأ؟')}</h2><p class="sub">${esc(d.ctaText || d.closingText || '')}</p><p>${orderBtn(s.title)}</p></div></section>`;
    return head + audS + bodyS + (bodyS ? inc.replace('<section class="sec">', '<section class="sec tint">') : inc) + aud + how + relh + end;
  };
  let body = '';
  if (page === 'index') {
    const heroSlides = (d.slides && d.slides.length ? d.slides : [{ title: d.heroTitle, text: d.heroText, button: d.cta, link: 'contact.html' }]).map((s) => `<span class="chip">${esc(d.tagline)}</span><h1>${esc(s.title)}</h1><p class="lead">${esc(s.text)}</p><a class="btn" href="${esc(s.link || 'contact.html')}">${esc(s.button || d.cta)}</a>`);
    const feat = d.works.map(workCard);
    body = `<section class="hero"><div class="wrap">${slider('hero-sl', heroSlides)}</div></section>` + sec('tint', d.servicesTitle, d.servicesSub, catCards) + packagesSec + storeSec + (feat.length ? sec('', d.worksTitle, d.worksSub, '@@GAL@@<p style="text-align:center;margin-top:18px"><a class="btn" href="works.html">كل الأعمال</a></p>') : '') + secSteps + sec('tint', d.homeIntroTitle, d.homeIntroText, '') + secWhy + secForm + sec('', 'الأسئلة الشائعة', '', faq);
  } else if (page === 'about') {
    const li = (arr) => `<div class="grid g3">${(arr || []).map((x, i) => `<div class="card"><span class="num">${i + 1}</span>${x.title ? `<h3>${esc(x.title)}</h3>` : ''}${x.text ? `<p>${esc(x.text)}</p>` : ''}</div>`).join('')}</div>`;
    const paras = String(d.aboutIntro || '').split(/\n\s*\n/).map((p) => `<p class="about-p">${esc(p.trim())}</p>`).join('');
    const vm = `<div class="grid g2"><div class="card vm"><h3>${esc(d.aboutVisionTitle || 'رؤيتنا')}</h3><p>${esc(d.aboutVision)}</p></div><div class="card vm"><h3>${esc(d.aboutMissionTitle || 'رسالتنا')}</h3><p>${esc(d.aboutMission)}</p></div></div>`;
    const stepsAbout = procItems.length ? sec('tint steps-sec', d.stepsTitle || 'آلية العمل', d.stepsSub, proc('')) : '';
    body = `<section class="sec"><div class="wrap"><h2>${esc(d.aboutTitle || 'من نحن')}</h2><div class="about-intro">${paras}</div></div></section>` + sec('tint', d.aboutWhyTitle || 'لماذا VEO؟', '', li(d.aboutWhy)) + sec('', 'الرؤية والرسالة', '', vm) + sec('tint', d.aboutValuesTitle || 'قيمنا', '', li(d.aboutValues)) + stepsAbout + `<section class="sec"><div class="wrap" style="text-align:center"><a class="btn" href="contact.html">${esc(d.cta)}</a></div></section>`;
  } else if (page === 'services') body = sec('tint', d.servicesTitle, d.servicesSub, services) + packagesSec + storeSec;
  else if (page === 'service') body = svcPage();
  else if (page === 'works') body = sec('tint', d.worksTitle, d.worksSub, d.works.length ? slider('work-sl', d.works.map(workCard)) + works : '<p class="sub" style="text-align:center">قريباً: نضيف هنا أعمالنا.</p>');
  else if (page === 'privacy' || page === 'terms') { const K = page === 'privacy' ? 'privacy' : 'terms'; body = `<section class="sec"><div class="wrap legal"><h2>${esc(d[K + 'Title'])}</h2>${String(d[K + 'Text'] || '').split(/\n\s*\n/).map((p) => `<p>${esc(p.trim())}</p>`).join('')}</div></section>`; }
  else if (page === 'contact') { const sh = d.showContactInfo === true; const cc = (cls, ico, title, sub, href, ext) => `<a class="cc ${cls}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}><span class="cc-ico">${ico}</span><span class="cc-tx"><b>${title}</b><small>${sub}</small></span><span class="cc-go">‹</span></a>`; body = sec('tint', d.contactTitle, d.closingText, `<div class="cc-list">${cc('wa', ICO.wa, 'واتساب', sh ? `<bdi>${esc(phShown)}</bdi>` : 'رد سريع على طلبك', wa, true)}${cc('tg', ICO.tg, 'تيليجرام', sh ? `<bdi>@${esc(tg)}</bdi>` : 'راسلنا في أي وقت', `https://t.me/${esc(tg)}`, true)}${cc('ph', '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>', 'اتصال مباشر', sh ? `<bdi>${esc(phShown)}</bdi>` : 'نرد عليك في أقرب وقت', `tel:+${ph}`, false)}${cc('fb', ICO.fb, 'فيسبوك', sh ? `<bdi>${esc(d.contactHandle)}</bdi>` : 'تابع صفحتنا', esc(d.contactFacebook || 'https://www.facebook.com/aslam19980'), true)}</div>`) + secForm + sec('', 'الأسئلة الشائعة', '', faq); }

  const PI = (n) => ({
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>', mega: '<path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a4 4 0 010 6M18 6a8 8 0 010 12"/>', pen: '<path d="M4 20l4-1 11-11a2.1 2.1 0 00-3-3L5 16l-1 4zM14 7l3 3"/>', tool: '<path d="M14.7 6.3a4 4 0 005 5L21 13l-8 8-4-4 8-8zM3 21l4-4"/>', star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>', layers: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>', zoom: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4M11 8v6M8 11h6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>'
  }[n] || '');
  const ico = (n) => `<svg class="pi" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PI(n)}</svg>`;

  const pmGal = (list) => {
    const cs = [...new Set(list.map((w) => w.category).filter(Boolean))];
    const tiles = list.map((w, i) => { const v = !!w.video; return `<button type="button" class="wk${v ? '' : ' st'}" data-i="${i}" data-cat="${esc(w.category)}" aria-label="${v ? 'تشغيل: ' : 'عرض: '}${esc(w.title)}"><span class="wk-cover">${w.image ? `<img loading="lazy" decoding="async" src="${esc(w.image)}" alt="${esc(w.title)}">` : ''}<span class="wk-play">${ico(v ? 'play' : 'zoom')}</span><span class="wk-type">${esc(w.type || '')}</span></span><span class="wk-t">${esc(w.title)}</span>${w.note ? `<span class="wk-n">${esc(w.note)}</span>` : ''}</button>`; }).join('');
    return `<div class="gal" id="gal">${cs.length > 1 ? `<div class="gal-f" role="tablist"><button type="button" class="on" data-f="">الكل</button>${cs.map((c) => `<button type="button" data-f="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : ''}<div class="gal-g">${tiles}</div></div>`;
  };
  if (body.includes('@@GAL@@')) body = body.replace('@@GAL@@', pmGal(d.works));
  if (page === 'works') body = sec('tint', d.worksTitle, d.worksSub, d.works.length ? pmGal(d.works) : '<p class="sub">قريباً: نضيف هنا أعمالنا.</p>');
  if (PM && page === 'index') {
    const wcta = (t) => `<a class="btn" href="${ph ? 'https://wa.me/' + ph : wa}" target="_blank" rel="noopener">${esc(t)}</a>`;
    const catIco = ['code', 'mega', 'pen', 'tool'];
    const heroPM = `<section class="hero hero-pm" id="top"><div class="wrap hero-grid"><div class="hero-tx rv"><span class="chip">${esc(d.pmChip || 'VEO | فيو · حلول رقمية')}</span><h1>${esc(d.pmHeroTitle || d.heroTitle)}</h1><p class="lead">${esc(d.pmHeroText || d.heroText)}</p><div class="hero-btns"><a class="btn" href="index.html#services">${esc(d.pmHeroBtn1 || 'اكتشف خدماتنا')}</a><a class="btn ghost" href="index.html#order">${esc(d.pmHeroBtn2 || 'اطلب خدمتك الآن')}</a></div></div><div class="hero-art rv" aria-hidden="true"><div class="mk mk-screen"><i></i><i></i><i></i><div class="mk-bar"></div><div class="mk-row"><span></span><span></span><span></span></div><div class="mk-chart"><b style="height:40%"></b><b style="height:65%"></b><b style="height:50%"></b><b style="height:85%"></b><b style="height:70%"></b></div></div><div class="mk mk-phone"><div class="mk-notch"></div><div class="mk-card"></div><div class="mk-card s"></div><div class="mk-card s"></div></div><div class="mk mk-store">${ico('layers')}<em></em><em class="s"></em></div><div class="mk mk-gear">${ico('tool')}</div><div class="mk mk-star">${ico('star')}</div></div></div></section>`;
    const aboutPM = `<section class="sec" id="about"><div class="wrap about-pm"><div class="about-tx rv"><h2>${esc(d.aboutTitle || 'من نحن')}</h2><p class="about-p">${esc(String(d.aboutIntro || d.homeIntroText).split(/\n\s*\n/)[0])}</p><p><a class="more-l" href="about.html">اقرأ المزيد عنا ${ico('arrow')}</a></p></div></div></section>`;
    const svcPM = `<section class="sec tint" id="services"><div class="wrap"><h2>${esc(d.servicesTitle)}</h2><p class="sub">${esc(d.servicesSub)}</p><div class="grid g4">${d.categories.map((c, ci) => `<div class="card catcard pmc rv"><span class="ico-b">${ico(catIco[ci % 4])}</span><h3>${esc(c.title)}</h3>${c.text ? `<p>${esc(c.text)}</p>` : ''}<ul class="svc-l">${c.services.map((s, si) => svcMini(s, ci, si)).join('')}</ul><a class="more" href="services.html#cat-${ci + 1}">كل خدمات القسم ${ico('arrow')}</a></div>`).join('')}</div></div></section>`;
    const feat = d.works.map(workCard);
    const worksPM = feat.length ? `<section class="sec" id="works"><div class="wrap"><h2>${esc(d.worksTitle)}</h2><p class="sub">${esc(d.worksSub)}</p>${pmGal(d.works)}<p style="text-align:center;margin-top:22px"><a class="btn ghost" href="works.html">صفحة الأعمال</a></p></div></section>` : '';
    const whyI = (d.pmWhy && d.pmWhy.length ? d.pmWhy : d.whyItems || []);
    const icoW = ['star', 'layers', 'eye', 'clock'];
    const whyPM = d.whyOn !== false && whyI.length ? `<section class="sec tint" id="why"><div class="wrap"><h2>${esc(d.whyTitle || 'لماذا VEO؟')}</h2>${d.whySub ? `<p class="sub">${esc(d.whySub)}</p>` : ''}<div class="grid g4">${whyI.map((x, i) => `<div class="card why-c rv"><span class="ico-b">${ico(icoW[i % 4])}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('')}</div></div></section>` : '';
    const stI = (d.pmSteps && d.pmSteps.length ? d.pmSteps : d.steps || []);
    const stPM = d.stepsOn !== false && procItems.length ? `<section class="sec" id="process"><div class="wrap"><h2>${esc(d.stepsTitle || 'آلية العمل')}</h2>${d.stepsSub ? `<p class="sub">${esc(d.stepsSub)}</p>` : ''}${proc('')}</div></section>` : '';
    const testiPM = d.testimonialsOn !== false && (d.testimonials || []).length ? `<section class="sec tint" id="testimonials"><div class="wrap"><h2>${esc(d.testimonialsTitle || 'آراء عملائنا')}</h2>${slider('testi-sl', d.testimonials.map((x) => `<blockquote class="testi"><div class="stars" aria-label="تقييم">★★★★★</div><p>${esc(x.text)}</p><div class="tq-by"><b>${esc(x.name)}</b>${x.role ? `<span>${esc(x.role)}</span>` : ''}</div></blockquote>`))}</div></section>` : '';
    const formPM = d.formOn !== false ? secForm.replace('<section class="sec tint form-sec">', '<section class="sec tint form-sec" id="order">') : '';
    const faqPM = `<section class="sec" id="faq"><div class="wrap"><h2>الأسئلة الشائعة</h2>${faq}</div></section>`;
    body = heroPM + svcPM + worksPM + stPM + testiPM + aboutPM + whyPM + formPM + faqPM;
  }
  document.getElementById('app').innerHTML = head + body + foot;
  (() => { const fm = (t) => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }; document.querySelectorAll('.au-card').forEach((c) => { const a = c.querySelector('audio'), b = c.querySelector('.au-play'), bar = c.querySelector('.au-bar'), fill = bar.firstElementChild, bars = c.querySelectorAll('.au-wave i'), cur = c.querySelector('.au-cur'), dur = c.querySelector('.au-dur'); const upd = () => { const r = a.duration ? a.currentTime / a.duration : 0; fill.style.width = (r * 100) + '%'; const n = Math.round(r * bars.length); bars.forEach((e, i) => e.classList.toggle('on', i < n)); cur.textContent = fm(a.currentTime); bar.setAttribute('aria-valuenow', Math.round(r * 100)); }; a.addEventListener('loadedmetadata', () => { dur.textContent = fm(a.duration); }); a.addEventListener('timeupdate', upd); a.addEventListener('play', () => { document.querySelectorAll('.au-card audio').forEach((o) => { if (o !== a) o.pause(); }); c.classList.add('playing'); b.setAttribute('aria-label', 'إيقاف مؤقت'); }); const stop = () => { c.classList.remove('playing'); b.setAttribute('aria-label', 'تشغيل'); }; a.addEventListener('pause', stop); a.addEventListener('ended', () => { stop(); a.currentTime = 0; upd(); }); b.addEventListener('click', () => { a.paused ? a.play() : a.pause(); }); bar.addEventListener('click', (e) => { const rc = bar.getBoundingClientRect(); if (!a.duration) return; const r = Math.min(1, Math.max(0, (rc.right - e.clientX) / rc.width)); a.currentTime = r * a.duration; upd(); }); }); })();
  (() => { document.querySelectorAll('.au-card').forEach((c) => { const a = c.querySelector('audio'), w = c.querySelector('.au-wave'); if (!w) return; w.addEventListener('click', (e) => { if (!a.duration) return; const rc = w.getBoundingClientRect(); const r = Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width)); a.currentTime = r * a.duration; a.dispatchEvent(new Event('timeupdate')); }); }); })();

  (() => { const tr = document.querySelector('.cat-track'), nav = document.querySelector('.cat-nav'); if (!tr || !nav) return; const mq = window.matchMedia('(max-width:699px)'); const secs = [...tr.querySelectorAll('.catsec')], chips = [...nav.querySelectorAll('a')]; const rtl = () => getComputedStyle(tr).direction === 'rtl'; let cur = -1; const fit = () => { if (!mq.matches) { tr.style.height = ''; return; } const s = secs[cur < 0 ? 0 : cur]; if (s) tr.style.height = s.offsetHeight + 4 + 'px'; }; const active = () => { const r = tr.getBoundingClientRect(), mid = r.left + r.width / 2; let b = 0, bd = 1e9; secs.forEach((s, i) => { const q = s.getBoundingClientRect(), dd = Math.abs(q.left + q.width / 2 - mid); if (dd < bd) { bd = dd; b = i; } }); if (b !== cur) { cur = b; chips.forEach((c, i) => c.classList.toggle('on', i === b)); const c = chips[b]; if (c) { const nr = nav.getBoundingClientRect(), cr = c.getBoundingClientRect(); nav.scrollBy({ left: (cr.left + cr.width / 2) - (nr.left + nr.width / 2), behavior: 'smooth' }); } fit(); } }; const go = (i) => { const s = secs[i]; if (!s) return; const r = tr.getBoundingClientRect(), q = s.getBoundingClientRect(); const dx = rtl() ? q.right - r.right : q.left - r.left; tr.scrollBy({ left: dx, behavior: 'smooth' }); }; chips.forEach((c, i) => c.addEventListener('click', (e) => { if (!mq.matches) return; e.preventDefault(); go(i); })); let t; tr.addEventListener('scroll', () => { if (!mq.matches) return; clearTimeout(t); t = setTimeout(active, 40); }, { passive: true }); window.addEventListener('resize', () => { fit(); }); mq.addEventListener && mq.addEventListener('change', () => { cur = -1; active(); fit(); }); if (mq.matches) { active(); } setTimeout(fit, 600); setTimeout(fit, 1800); })();
  document.querySelectorAll('[data-vt]').forEach((vt) => { const bs = [...vt.querySelectorAll(':scope>.vt-bar>.vt-b')], ps = [...vt.querySelectorAll(':scope>.vt-p')]; bs.forEach((b, i) => b.addEventListener('click', () => { bs.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-selected', String(i === j)); }); ps.forEach((p, j) => p.classList.toggle('on', i === j)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); })); });
  if (d.assistantOn !== false && (page === 'index' || page === 'services' || page === 'service' || page === 'works' || page === 'about' || page === 'contact')) { const sc = document.createElement('script'); sc.src = 'assistant.js?v=20261129zg'; sc.onload = () => window.VeoAssist && window.VeoAssist(d, wa); document.body.appendChild(sc); }
  const SW = ['.gal-g', '#services .grid', '#why .grid', '.catsec .grid'];
  const mq = window.matchMedia('(max-width: 699px)'), rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll(SW.join(',')).forEach((c) => { c.classList.add('swipe'); const dots = document.createElement('div'); dots.className = 'sw-dots'; dots.setAttribute('aria-hidden', 'true'); c.after(dots);
    const kids = () => [...c.children].filter((k) => !k.hidden && !k.classList.contains('sl-dots'));
    const ctr = (r) => r.left + r.width / 2;
    const fx = () => { const ks = kids(), cr = c.getBoundingClientRect(), mid = ctr(cr); ks.forEach((k) => { k.removeEventListener('animationend', k._ae); k._ae = () => k.classList.remove('pop'); k.addEventListener('animationend', k._ae); });
      c.querySelectorAll(':scope > *').forEach((k) => { if (!mq.matches || rm.matches || k.hidden) { k.style.transform = ''; k.style.opacity = ''; k.style.filter = ''; return; } const r = k.getBoundingClientRect(), o = Math.max(-1.6, Math.min(1.6, (ctr(r) - mid) / r.width)), a = Math.abs(o); k.style.transform = `perspective(800px) rotateY(${(-o * 14).toFixed(1)}deg) scale(${(1 - 0.14 * a).toFixed(3)})`; k.style.opacity = String(Math.max(0.55, 1 - 0.32 * a).toFixed(2)); k.style.zIndex = String(10 - Math.round(a * 3)); });
      if (mq.matches && !rm.matches) { let best = null, bd = 1e9; Array.from(c.children).forEach((k) => { if (k.hidden) return; const r = k.getBoundingClientRect(), dd = Math.abs(ctr(r) - mid); if (dd < bd) { bd = dd; best = k; } }); if (best) { const cs = getComputedStyle(c); c.style.height = (best.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom)) + 'px'; c.style.alignItems = 'flex-start'; } } else { c.style.height = ''; c.style.alignItems = ''; } };
    const upd = () => { const ks = kids(); if (dots.children.length !== ks.length) { dots.textContent = ''; ks.forEach((k, n) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => { const t = kids()[n]; if (t) t.scrollIntoView({ behavior: rm.matches ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); }); dots.append(b); }); }
      const mid = ctr(c.getBoundingClientRect()); let bi = 0, bd = 1e9; ks.forEach((k, n) => { const dd = Math.abs(ctr(k.getBoundingClientRect()) - mid); if (dd < bd - 1) { bd = dd; bi = n; } }); [...dots.children].forEach((b, n) => b.classList.toggle('on', n === bi)); fx(); };
    let tick = 0; c.addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; upd(); }); }, { passive: true }); c.addEventListener('swipe-refresh', upd); window.addEventListener('resize', upd); upd(); setTimeout(upd, 400); setTimeout(upd, 1200);
    let hold = 0, vis = false;
    const pause = (ms) => { hold = Date.now() + (ms || 6000); };
    ['pointerdown', 'touchstart', 'wheel', 'focusin', 'mouseenter'].forEach((ev) => c.addEventListener(ev, () => pause(7000), { passive: true })); c.addEventListener('touchend', () => pause(5000), { passive: true });
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { vis = es[0].isIntersecting; }, { threshold: 0.5 }).observe(c);
    setInterval(() => { const lbx = document.getElementById('lb'); if (rm.matches || !mq.matches || !vis || document.hidden || Date.now() < hold || (lbx && !lbx.hidden) || c.scrollWidth <= c.clientWidth + 4) return;
      const ks = kids(); if (ks.length < 2) return; if (Math.abs(c.scrollLeft) >= c.scrollWidth - c.clientWidth - 4) { c.scrollTo({ left: 0, behavior: 'smooth' }); return; }
      const mid = ctr(c.getBoundingClientRect()); let cur = 0, bd = 1e9; ks.forEach((k, n) => { const dd = Math.abs(ctr(k.getBoundingClientRect()) - mid); if (dd < bd - 1) { bd = dd; cur = n; } });
      const nx = ks[(cur + 1) % ks.length]; c.scrollBy({ left: ctr(nx.getBoundingClientRect()) - mid, behavior: 'smooth' }); }, 3800); });
  document.querySelectorAll('.gal').forEach((gl) => { const sc = gl.closest('section'); if (sc) sc.querySelectorAll('h2,.sub').forEach((x, k) => { x.classList.add('rv'); x.style.transitionDelay = (k * 120) + 'ms'; }); const gf = gl.querySelector('.gal-f'); if (gf) { gf.classList.add('rv'); gf.style.transitionDelay = '240ms'; } gl.querySelectorAll('.wk').forEach((w, k) => { w.classList.add('rv'); w.style.transitionDelay = (320 + (k % 2) * 90) + 'ms'; }); });
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 }); document.querySelectorAll('.rv').forEach((x) => io.observe(x)); } else document.querySelectorAll('.rv').forEach((x) => x.classList.add('in'));
  document.querySelectorAll('.work video').forEach((v) => { v.setAttribute('preload', 'none'); });
  if (document.getElementById('gal')) {
    const g = document.getElementById('gal'); let lb = document.getElementById('lb');
    if (!lb) { lb = document.createElement('div'); lb.id = 'lb'; lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.hidden = true; lb.innerHTML = '<button type="button" class="lb-x" aria-label="إغلاق">' + ico('x') + '</button><div class="lb-b"></div>'; document.body.appendChild(lb); }
    const lbb = lb.querySelector('.lb-b');
    const closeLb = () => { const v = lbb.querySelector('video'); if (v) v.pause(); lbb.innerHTML = ''; lb.hidden = true; document.body.classList.remove('lb-open'); };
    lb.querySelector('.lb-x').onclick = closeLb; lb.onclick = (e) => { if (e.target === lb || e.target === lbb) closeLb(); };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });
    g.querySelectorAll('.wk').forEach((b) => b.addEventListener('click', () => { const w = d.works[+b.dataset.i]; if (!w) return; lbb.innerHTML = w.video ? `<video controls autoplay playsinline poster="${esc(w.image)}" src="${esc(w.video)}"></video><p>${esc(w.title)}</p>` : `<img src="${esc(w.image)}" alt="${esc(w.title)}"><p>${esc(w.title)}</p>`; lb.hidden = false; document.body.classList.add('lb-open'); const v = lbb.querySelector('video'); if (v) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } }));
    const fb = [...g.querySelectorAll('.gal-f button')];
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; let ft = 0;
    const setF = (f) => { fb.forEach((x) => x.classList.toggle('on', x.dataset.f === f)); const tl = [...g.querySelectorAll('.wk')]; const show = (t) => !f || t.dataset.cat === f;
      if (reduce) { tl.forEach((t) => { t.hidden = !show(t); }); return; }
      clearTimeout(ft); tl.forEach((t) => { if (!show(t) && !t.hidden) t.classList.add('out'); });
      ft = setTimeout(() => { let k = 0; tl.forEach((t) => { t.classList.remove('out', 'pop'); if (show(t)) { t.hidden = false; void t.offsetWidth; t.style.setProperty('--pd', (k++ * 70) + 'ms'); t.classList.add('pop'); } else t.hidden = true; }); }, 200); };
    fb.forEach((x) => x.addEventListener('click', () => { setF(x.dataset.f); const gg = g.querySelector('.gal-g'); setTimeout(() => { gg.scrollTo({ left: 0 }); gg.dispatchEvent(new Event('swipe-refresh')); }, reduce ? 0 : 260); }));
    const hm = /^#wcat-(\d+)$/.exec(location.hash); if (hm && d.categories[hm[1] - 1]) setF(d.categories[hm[1] - 1].title);
  }

  if (page === 'service') { const qs = new URLSearchParams(location.search); const ci = (+document.body.dataset.c || +qs.get('c') || 0) - 1, si = (+document.body.dataset.s || +qs.get('s') || 0) - 1, c = d.categories[ci], sv = c && c.services[si];
    if (sv) { const tt = sv.seoTitle || `${sv.title} - ${d.brand}`, dd = sv.seoDesc || String(sv.intro || sv.text || c.text || (sv.points || []).join('، ')).slice(0, 155); const setM = (sel, v) => { const e = document.querySelector(sel); if (e && v) e.setAttribute('content', v); };
      document.title = tt; setM('meta[property="og:title"]', tt); setM('meta[name="description"]', dd); setM('meta[property="og:description"]', dd); } }
  else { const K = page.charAt(0).toUpperCase() + page.slice(1), tt = d['seo' + K + 'Title'], dd = d['seo' + K + 'Desc'];
    const setM = (sel, v) => { const e = document.querySelector(sel); if (e && v) e.setAttribute('content', v); };
    if (tt) { document.title = tt; setM('meta[property="og:title"]', tt); }
    const kk = d['seo' + K + 'Keywords']; if (kk) setM('meta[name="keywords"]', kk);
    if (dd) { setM('meta[name="description"]', dd); setM('meta[property="og:description"]', dd); } }
  document.querySelectorAll('.mode-btn').forEach((b) => b.addEventListener('click', () => { const nm = document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('siteMode', nm); } catch (e) {} applyTheme(d); }));
  const dr = document.querySelector('.drawer'), bg = document.querySelector('.drawer-bg'), bb = document.querySelector('.burger');
  const setDr = (o) => { dr.classList.toggle('open', o); bg.classList.toggle('open', o); bb.setAttribute('aria-expanded', o); dr.setAttribute('aria-hidden', !o); };
  bb.addEventListener('click', () => setDr(true));
  bg.addEventListener('click', () => setDr(false));
  dr.querySelector('.drawer-x').addEventListener('click', () => setDr(false));
  dr.querySelectorAll('nav a').forEach((x) => x.addEventListener('click', () => setDr(false)));
  dr.querySelectorAll('.dr-chev').forEach((b) => b.addEventListener('click', () => { const g = b.closest('.dr-grp'); const o = g.classList.toggle('open'); b.setAttribute('aria-expanded', o); }));
  const of = document.getElementById('oform');
  if (of) of.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(of), v = (k) => String(f.get(k) || '').trim();
    const budget = v('budget') ? 'الميزانية: ' + v('budget') + '\n' : '';
    const details = v('details') ? 'التفاصيل: ' + v('details') : '';
    const msg = String(d.formMsg || 'السلام عليكم، أنا {name}.\nأرغب بطلب: {service}\n{budget}{details}').replace('{name}', v('name') || 'عميل جديد').replace('{service}', v('service')).replace('{budget}', budget).replace('{details}', details).trim();
    window.open(ph ? `https://wa.me/${ph}?text=${encodeURIComponent(msg)}` : wa, '_blank', 'noopener');
  });
  const bar = document.querySelector('.tab-bar');
  if (bar) {
    const btns = [...bar.children], panels = [...document.querySelectorAll('.tab-panel')];
    const show = (n) => { btns.forEach((b, k) => b.classList.toggle('on', k === n)); panels.forEach((p, k) => p.classList.toggle('on', k === n)); };
    btns.forEach((b, k) => b.addEventListener('click', () => show(k)));
    const fromHash = () => { const m = location.hash.match(/^#cat-(\d+)/); show(m ? Math.min(+m[1] - 1, panels.length - 1) : 0); };
    window.addEventListener('hashchange', fromHash); fromHash();
  }
  initSliders();
});
