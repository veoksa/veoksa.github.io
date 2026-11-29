/* VEO assistant: rule-based, no server, answers come only from site data */
window.VeoAssist = function (d, wa) {
  if (document.getElementById('as-fab')) return;
  const cats = d.categories || [], faqs = d.faqs || [], steps = (d.pmSteps && d.pmSteps.length ? d.pmSteps : d.steps) || [];
  const qa = (d.assistantQA || []).filter((x) => x && x.q && x.a);
  const norm = (s) => String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\u0621-\u064Aa-z0-9\s]/g, ' ');
  const STOP = new Set('في من على الى عن هل ما ماذا وش ايش كيف كم هو هي هذا هذه ان او ثم مع لو يا انا ابي ابغي اريد عندكم عندك تقدمون تقدم لكم لي لك بعد قبل خدمه خدمات خدم خدماتكم خدماتنا عليكم سلام تبون تسوون تعملون تسون'.split(' '));
  const toks = (s) => norm(s).split(/\s+/).map((w) => w.replace(/^(وال|بال|لل|ال|و)(?=.{3,})/, '')).filter((w) => w.length > 1 && !STOP.has(w));
  const title = d.assistantTitle || 'مساعد VEO';
  const welcome = d.assistantWelcome || 'أهلاً بك في VEO. أقدر أجاوبك عن خدماتنا وطريقة الطلب. اختر سؤالاً أو اكتب سؤالك.';
  const orderMsg = String(d.orderMsg || 'السلام عليكم، أرغب بطلب خدمة: {service}');
  const hasText = /wa\.me/.test(wa);
  const waLink = (t) => hasText ? wa + (wa.includes('?') ? '&' : '?') + 'text=' + encodeURIComponent(t) : wa;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const fab = el('button', 'as-fab'); fab.id = 'as-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'فتح ' + title); fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h6M9 14h4"/></svg><span>اسألني</span>';
  const box = el('section', 'as-box'); box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', title);
  const hd = el('header', 'as-hd'); const ht = el('b', '', title); const hx = el('button', 'as-x', '×'); hx.type = 'button'; hx.setAttribute('aria-label', 'إغلاق'); hd.append(ht, hx);
  const log = el('div', 'as-log'); log.setAttribute('aria-live', 'polite');
  const chips = el('div', 'as-chips');
  const form = el('form', 'as-form'); const inp = el('input'); inp.type = 'text'; inp.placeholder = 'اكتب سؤالك'; inp.setAttribute('aria-label', 'اكتب سؤالك'); inp.maxLength = 200; const sb = el('button', '', 'إرسال'); sb.type = 'submit'; form.append(inp, sb);
  const note = el('p', 'as-note', 'مساعد آلي يجاوب من محتوى الموقع فقط. لأي تفصيل ثاني تواصل معنا عبر واتساب.');
  box.append(hd, log, chips, form, note); document.body.append(fab, box);
  const say = (txt, who, extra) => { const m = el('div', 'as-m ' + who); txt.split('\n').forEach((l, i) => { if (i) m.append(document.createElement('br')); m.append(document.createTextNode(l)); }); if (extra) m.append(extra); log.append(m); log.scrollTop = log.scrollHeight; return m; };
  const waBtn = (label, text) => { const a = el('a', 'as-wa', label); a.href = waLink(text); a.target = '_blank'; a.rel = 'noopener'; return a; };
  const price = (s) => s.price ? 'السعر: ' + s.price : (d.priceNote || 'السعر حسب طلبك');
  const showCats = () => { say('خدماتنا مقسمة إلى ' + cats.length + ' أقسام:\n' + cats.map((c, i) => (i + 1) + '. ' + c.title).join('\n') + '\nاختر قسماً لتشوف خدماته.', 'bot'); setChips(cats.map((c) => [c.title, () => showCat(c)])); };
  const showCat = (c) => { say(c.title + (c.text ? ': ' + c.text : '') + '\n' + (c.services || []).map((s) => '• ' + s.title).join('\n'), 'bot'); setChips((c.services || []).map((s) => [s.title, () => showSvc(s)]).concat([['كل الأقسام', showCats]])); };
  const showSvc = (s, lead) => { const pts = (s.points || []).map((p) => '• ' + p).join('\n'); let ci = -1, si = -1; cats.forEach((c, i) => (c.services || []).forEach((x, j) => { if (x === s) { ci = i; si = j; } }));
    const box2 = document.createElement('div'); if (ci >= 0 && window.veoSvcUrl) { const pg = el('a', 'as-wa as-pg', 'صفحة الخدمة كاملة'); pg.href = window.veoSvcUrl(ci, si); box2.append(pg); } box2.append(waBtn('اطلب هذه الخدمة عبر واتساب', orderMsg.replace('{service}', s.title)));
    say((lead ? lead + '\n\n' : '') + s.title + (s.text ? '\n' + s.text : '') + (pts ? '\n' + pts : '') + '\n' + price(s), 'bot', box2); setChips(base()); };
  const showSteps = () => { const l = steps.map((s, i) => (i + 1) + '. ' + (s.title || s.text)).filter(Boolean); say(l.length ? 'خطوات العمل معنا:\n' + l.join('\n') : 'تواصل معنا وبنوضح لك الخطوات.', 'bot', waBtn('ابدأ طلبك عبر واتساب', 'السلام عليكم، أرغب بطلب خدمة')); setChips(base()); };
  const faqChip = (re) => faqs.find((f) => re.test(norm(f.q)));
  function base() {
    const o = [['ما هي خدماتكم؟', showCats], ['كيف أطلب خدمة؟', showSteps]];
    [['التكلفة', /تكلفه|سعر/], ['مدة التنفيذ', /مده/], ['طرق الدفع', /دفع/]].forEach(([l, re]) => { const f = faqChip(re); if (f) o.push([l, () => { say(f.q, 'me'); say(f.a, 'bot', waBtn('اسأل فريقنا عبر واتساب', f.q)); setChips(base()); }]); });
    o.push(['تحدث مع فريقنا', () => { say('تقدر تكلمنا مباشرة وتشرح طلبك.', 'bot', waBtn('فتح واتساب', 'السلام عليكم، عندي استفسار')); }]);
    return o;
  }
  function setChips(list) { chips.textContent = ''; list.forEach(([l, f]) => { const b = el('button', '', l); b.type = 'button'; b.addEventListener('click', () => { say(l, 'me'); f(); }); chips.append(b); }); }
  const score = (qt, text, boost) => { const t = new Set(toks(text)); let n = 0; qt.forEach((w) => { if (t.has(w)) n += 1; else if (w.length > 3 && [...t].some((x) => x.length > 3 && (x.startsWith(w) || w.startsWith(x)))) n += 0.6; }); return n * (boost || 1); };

  const svcBy = (re) => { const out = []; cats.forEach((c) => (c.services || []).forEach((s) => { if (re.test(norm(s.title))) out.push(s); })); return out; };
  const NOG = 'ما نقدر نضمن نتائج محددة، لكن هذا اللي نشتغل عليه:';
  const INTENTS = [
    [/(حساب|صفحه|قناه).*(محظور|حظر|مقيد|تقييد|معلق|موقوف|مغلق|اغلاق|هاك|اختراق|انسرق|سرق|تعطل)|محظور|مقيد|انحظر|انحظرت|حظروا|تقييد|اختراق|هاك|استعاده|ارجاع حساب|ما اقدر ادخل/, /دعم الحسابات|القيود/, 'تواجه مشكلة في حسابك؟ نساعدك بتقديم طلبات المراجعة عبر الإجراءات الرسمية للمنصات. ' + NOG],
    [/مشاهد|متابع|تفاعل|ريتش|انتشار|وصول|لايك|مشتركين|حسابي.*(يزيد|يكبر|واقف|ضعيف|ميت)|ما يزيد|لا يزيد|ماتزيد|ما يتفاعل|حسابي ضعيف/, /تعزيز الحسابات|الحضور الرقمي/, 'لو حسابك ما يكبر أو مشاهداته ضعيفة، خدمة تعزيز الحسابات والحضور الرقمي هي الأقرب. ' + NOG],
    [/(كتابه|كتاب|نص|اكتب|محتوي|كابشن|عبارات).*(اعلان|تسويق|منتج)|نص اعلاني|محتوي اعلاني|كابشن/, /المحتوي الاعلاني|كتابه/, 'نكتب لك المحتوى الإعلاني والتسويقي:'],
    [/اعلان|حمله|حملات|اعلن|ممول|ترويج|ابي اسوق|تسويق منتج|اسوق/, /الحملات الاعلانيه/, 'لو تبي تعلن أو تسوّق لمنتجك، خدمة الحملات الإعلانية والتسويق الرقمي تناسبك:'],
    [/متجر|متاجر|ابيع|اونلاين|بيع منتجات|بيع على الانترنت|سله|ابي افتح محل/, /المتاجر/, 'لو تبي تبيع أونلاين، نجهز لك متجرك الإلكتروني:'],
    [/تطبيق|ابلكيشن|ابليكيشن|app/, /التطبيقات/, 'لو تبي تطبيق جوال، هذي خدمتنا:'],
    [/موقع|ويب|صفحه هبوط|صفحه تعريفيه/, /المتاجر/, 'لإنشاء موقع أو متجر إلكتروني، هذي الخدمة الأقرب:'],
    [/شعار|لوجو|هويه|تصميم|مونتاج|ريل|ريلز|فيديو|بوست|بنر|مونتير|مصمم/, /التصميم الجرافيكي|المونتاج/, 'للتصميم والمونتاج وفيديوهات الريلز:'],
    [/صوت|تعليق|فويس|تسجيل صوتي|راوي|مقدم صوت/, /الصوتي/, 'للتعليق الصوتي:'],
    [/ادير|اداره|ادارة حساب|مدير حسابات|سوشيال|ينشر|نشر|جدوله/, /ادارة حسابات|اداره حسابات/, 'لإدارة حساباتك على التواصل الاجتماعي:'],
  ];
  const showWhy = (q) => { const f = faqs.find((x) => /سعر|تكلفه|كم/.test(norm(x.q))); return f; };
  function answer(q) {
    const nq = norm(q), qt = toks(q);
    if (/^(السلام|سلام|مرحبا|اهلا|هلا|hi|hello)/.test(nq.trim()) && qt.length < 3) { say('وعليكم السلام ورحمة الله. كيف أقدر أساعدك؟', 'bot'); return setChips(base()); }
    if (/واتس|تواصل|رقم|كلم|اتصال/.test(nq) && !/خدم/.test(nq)) { say('تقدر تتواصل معنا مباشرة عبر واتساب.', 'bot', waBtn('فتح واتساب', 'السلام عليكم، عندي استفسار')); return setChips(base()); }

    if (!qa.some((x) => score(qt, x.q + ' ' + (x.keywords || ''), 1) >= 1.5)) {
      for (const [rq, rs, lead] of INTENTS) {
        if (rq.test(nq)) { const l = svcBy(rs); if (l.length) { showSvc(l[0], lead); return; } }
      }
      if (/كم (يكلف|تكلف|السعر|الكلفه|تاخذ)|بكم|اسعار|سعر|تكلفه|كلفه/.test(nq)) { const f = faqChip(/تكلفه|سعر/); say(f ? f.a : (d.priceNote || 'السعر يختلف حسب نوع الخدمة وتفاصيل طلبك.'), 'bot', waBtn('اسأل عن السعر عبر واتساب', q)); return setChips(base()); }
      if (/كم (ياخذ|تاخذ|تستغرق|مده|يوم)|متي (يجهز|يخلص|ينتهي|استلم)|مده التنفيذ|وقت التنفيذ/.test(nq)) { const f = faqChip(/مده/); say(f ? f.a : 'مدة التنفيذ تختلف حسب الخدمة، ونحددها معك بعد معرفة تفاصيل طلبك.', 'bot', waBtn('اسأل عن المدة عبر واتساب', q)); return setChips(base()); }
      if (/كيف (ادفع|الدفع)|طريقه الدفع|طرق الدفع|ادفع/.test(nq)) { const f = faqChip(/دفع/); if (f) { say(f.a, 'bot', waBtn('اسأل فريقنا عبر واتساب', q)); return setChips(base()); } }
    }
    const intent = [[/سعر|اسعار|كلف|بكم|ثمن|تكلفه/, /تكلفه|سعر/], [/مده|متي|كم يوم|كم ياخذ|وقت/, /مده/], [/دفع|ادفع|تحويل/, /دفع/], [/تعديل|تعديلات/, /تعديل/]];
    for (const [rq, rf] of intent) { if (rq.test(nq) && !qa.some((x) => score(qt, x.q + ' ' + (x.keywords || ''), 1) >= 1.5)) { const f = faqChip(rf); if (f) { say(f.a, 'bot', waBtn('اسأل فريقنا عبر واتساب', q)); return setChips(base()); } } }
    let best = null, bs = 0;
    const cand = (sc, fn) => { if (sc > bs) { bs = sc; best = fn; } };
    qa.forEach((x) => cand(score(qt, x.q + ' ' + (x.keywords || ''), 1.6), () => say(x.a, 'bot', waBtn('اسأل فريقنا عبر واتساب', q))));
    cats.forEach((c) => { cand(score(qt, c.title, 1.2), () => showCat(c)); (c.services || []).forEach((s) => cand(score(qt, s.title + ' ' + (s.points || []).join(' ') + ' ' + c.title, 1.3) + (qt.some((w) => toks(s.title).includes(w)) ? 0.5 : 0), () => showSvc(s))); });
    faqs.forEach((f) => cand(score(qt, f.q, 1.5) + score(qt, f.a, 0.3), () => say(f.a, 'bot', waBtn('اسأل فريقنا عبر واتساب', q))));
    if (/خدمات|ماذا تقدمون|وش تقدمون/.test(nq) || /^(وش|ايش|ما)\s*(هي)?\s*خدمات/.test(nq.trim())) { cand(3, showCats); }
    if (/طلب|اطلب|ابدا|ابدأ/.test(nq) && /كيف|طريق|خطو/.test(nq)) cand(2, showSteps);
    const vocab = new Set(toks([cats.map((c) => c.title + ' ' + (c.text || '') + ' ' + (c.services || []).map((s) => s.title + ' ' + (s.points || []).join(' ')).join(' ')).join(' '), faqs.map((f) => f.q + ' ' + f.a).join(' '), qa.map((x) => x.q + ' ' + x.a + ' ' + (x.keywords || '')).join(' '), 'طلب كلفه سعر مده دفع عمل']. join(' ')));
    const known = (w) => vocab.has(w) || (w.length > 3 && [...vocab].some((x) => x.length > 3 && (x.startsWith(w) || w.startsWith(x))));
    const unknown = qt.filter((w) => !known(w));
    if (unknown.length && bs < 2.2) best = null;
    if (best && bs >= 1.2) { best(); if (!chips.children.length) setChips(base()); setChips(base()); return; }
    say('ما لقيت جواب مؤكد على سؤالك في محتوى الموقع، وما أبي أخمّن. أرسل سؤالك لفريقنا عبر واتساب وبيجاوبونك.', 'bot', waBtn('أرسل سؤالي عبر واتساب', 'السلام عليكم، عندي سؤال: ' + q)); setChips(base());
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); const q = inp.value.trim(); if (!q) return; inp.value = ''; say(q, 'me'); answer(q); });
  let first = true;
  const open = (v) => { box.hidden = !v; fab.setAttribute('aria-expanded', String(v)); document.documentElement.classList.toggle('as-open', v); if (v && first) { first = false; say(welcome, 'bot'); setChips(base()); } if (v) setTimeout(() => inp.focus({ preventScroll: true }), 50); else fab.focus({ preventScroll: true }); };
  fab.addEventListener('click', () => open(box.hidden)); hx.addEventListener('click', () => open(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) open(false); });
};
