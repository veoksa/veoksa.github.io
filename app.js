const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NAV = [['index.html','الرئيسية','index'],['services.html','خدماتنا','services'],['works.html','أعمالنا','works'],['contact.html','تواصل','contact']];
const page = document.body.dataset.page;
const FONTS = {
  cairo: "'Cairo','Tajawal',sans-serif",
  thmanyah: "'Thmanyah','Vesterbro','Cairo',serif",
  vesterbro: "'Vesterbro','Thmanyah','Cairo',serif",
  gess: "'GE SS Two','Cairo',sans-serif",
};
const applyFont = (d) => document.documentElement.style.setProperty('--font', FONTS[d.fontChoice] || FONTS.cairo);
fetch('data/site.json?v=' + Date.now()).then((r) => r.json()).then((d) => {
  applyFont(d);
  const ph = String(d.contactPhone || '').replace(/\D/g, '');
  const phShown = ph ? '+' + ph.replace(/^(\d{3})(\d{2})(\d{3})(\d{4})$/, '$1 $2 $3 $4') : '';
  const wa = ph ? `https://wa.me/${ph}` : 'https://www.facebook.com/aslam19980';
  const tg = String(d.contactTelegram || '').replace('@','');
  const head = `<header class="nav"><div class="wrap nav-in"><a href="index.html" class="logo">${esc(d.brand)}</a>
    <nav class="links">${NAV.map(([h, t, id]) => `<a href="${h}"${id === page ? ' class="on"' : ''}>${t}</a>`).join('')}</nav>
    <a class="btn sm" href="contact.html">${esc(d.cta)}</a></div></header>`;
  const foot = `<section class="cta"><div class="wrap"><h2>${esc(d.closingTitle)}</h2><p class="lead">${esc(d.closingText)}</p>
    <a class="btn light" href="${wa}" target="_blank" rel="noopener">واتساب: <bdi>${esc(phShown)}</bdi></a> <a class="btn light" href="https://t.me/${esc(tg)}" target="_blank" rel="noopener">تيليجرام</a></div></section><footer>© ${esc(d.brand)}. جميع الحقوق محفوظة.</footer>`;
  const services = d.categories.map((c, ci) => `<div class="catblock" id="cat-${ci + 1}"><h3 class="cat-h">${esc(c.title)}</h3><p class="cat-p">${esc(c.text)}</p>
    <div class="grid g3">${c.services.map((s, i) => `<div class="card"><span class="num">${i + 1}</span><h3>${esc(s.title)}</h3>${s.text ? `<p>${esc(s.text)}</p>` : ''}</div>`).join('')}</div></div>`).join('');
  const catCards = `<div class="grid g3">${d.categories.map((c, ci) => `<a class="card catcard" href="services.html#cat-${ci + 1}"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><span class="more">${c.services.length} خدمات ←</span></a>`).join('')}</div>`;
  const cats = d.categories.map((c) => c.title);
  const workCard = (w) => `<article class="card work"><span class="tag">${esc(w.type)}</span>${w.video ? `<video controls playsinline preload="metadata" poster="${esc(w.image)}" src="${esc(w.video)}"></video>` : (w.image ? `<img loading="lazy" src="${esc(w.image)}" alt="${esc(w.title)}">` : '')}<h3>${esc(w.title)}</h3><p>${esc(w.note)}</p></article>`;
  const works = cats.filter((c) => d.works.some((w) => w.category === c)).map((c) => `<div class="catblock"><h3 class="cat-h">${esc(c)}</h3><div class="grid g3">${d.works.filter((w) => w.category === c).map(workCard).join('')}</div></div>`).join('');
  const faq = `<div class="faq">${d.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>`;
  const sec = (cls, title, sub, body) => `<section class="sec ${cls}"><div class="wrap"><h2>${esc(title)}</h2>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}${body}</div></section>`;
  let body = '';
  if (page === 'index') {
    body = `<section class="hero"><div class="wrap"><span class="chip">${esc(d.tagline)}</span><h1>${esc(d.heroTitle)}</h1><p class="lead">${esc(d.heroText)}</p>
      <a class="btn" href="contact.html">${esc(d.cta)}</a></div></section>` + sec('tint', d.servicesTitle, d.servicesSub, catCards) + sec('', d.homeIntroTitle, d.homeIntroText, '') + sec('tint', 'الأسئلة الشائعة', '', faq);
    document.title = d.brand + ' | ' + d.heroTitle;
  } else if (page === 'services') body = sec('tint', d.servicesTitle, d.servicesSub, services);
  else if (page === 'works') body = sec('tint', d.worksTitle, d.worksSub, works);
  else if (page === 'contact') body = sec('tint', d.contactTitle, d.closingText, `<div class="grid g3"><div class="card book"><h3>واتساب</h3><b><bdi>${esc(phShown)}</bdi></b><p><a class="btn" href="${wa}" target="_blank" rel="noopener">راسلنا على واتساب</a></p></div><div class="card book"><h3>تيليجرام</h3><b><bdi>@${esc(tg)}</bdi></b><p><a class="btn" href="https://t.me/${esc(tg)}" target="_blank" rel="noopener">راسلنا على تيليجرام</a></p></div><div class="card book"><h3>اتصال</h3><b><bdi>${esc(phShown)}</bdi></b><p><a class="btn" href="tel:+${ph}">اتصل الآن</a></p></div><div class="card book"><h3>فيسبوك</h3><b><bdi>${esc(d.contactHandle)}</bdi></b><p><a class="btn" href="https://www.facebook.com/${esc(String(d.contactHandle).replace('@', ''))}" target="_blank" rel="noopener">صفحتنا</a></p></div></div>`) + sec('', 'الأسئلة الشائعة', '', faq);
  document.getElementById('app').innerHTML = head + body + foot;
});
