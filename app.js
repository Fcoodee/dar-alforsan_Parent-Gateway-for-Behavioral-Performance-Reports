/* بوابة ولي الأمر — واجهة الاستعلام. لا بيانات حقيقية هنا؛ كل شيء يُجلب من الخادم بعد التحقق. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), URL_ = (window.GW_URL || '').trim(), DEMO_MODE = !URL_;
  const PER = { S1P1: ['الفترة الأولى', 'الفصل الدراسي الأول'], S1P2: ['الفترة الثانية', 'الفصل الدراسي الأول'], S2P1: ['الفترة الأولى', 'الفصل الدراسي الثاني'], S2P2: ['الفترة الثانية', 'الفصل الدراسي الثاني'] };
  const AR = t => String(t).replace(/[٠-٩۰-۹]/g, c => c.charCodeAt(0) < 0x6F0 ? c.charCodeAt(0) - 0x660 : c.charCodeAt(0) - 0x6F0);
  let last = null;

  /* ───── مربع الانتظار (مطابق لمنصة التقارير: أيقونتا البنت والولد وشريط وعدّاد) ───── */
  const Busy = (() => {
    let el = null, iv = null, t0 = 0;
    const mk = () => {
      if (el) return el; el = document.createElement('dialog'); el.className = 'busy'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-label', 'فضلا الانتظار'); el.addEventListener('cancel', e => e.preventDefault());
      const ic = '<div class="bic" aria-hidden="true"><span class="b1" style="color:#1d5a8a">' + ICON_SVG.b + '</span><span class="b2" style="color:#8a3b6b">' + ICON_SVG.g + '</span></div>';
      el.innerHTML = '<div class="bx">' + ic + '<div class="bt">بوابة ولي الأمر لتقارير الأداء السلوكي — مدارس دار الفرسان الأهلية للعام الدراسي 1448 - 1449 هـ</div><div class="bj" aria-live="polite"><b class="bk"></b></div><div class="ind" role="progressbar" aria-busy="true"><i></i></div><div class="tm" role="timer" dir="ltr">0.00 ث</div></div>';
      document.body.appendChild(el); return el;
    };
    const tick = () => { const m = el && el.querySelector('.tm'); if (m) m.textContent = ((performance.now() - t0) / 1000).toFixed(2) + ' ث'; };
    return {
      start(l) { mk(); t0 = performance.now(); el.querySelector('.bk').textContent = l; el.classList.add('on'); if (!el.open) { try { el.showModal(); } catch (e) { el.setAttribute('open', ''); } } clearInterval(iv); iv = setInterval(tick, 50); },
      set(l) { if (el) el.querySelector('.bk').textContent = l; },
      end() { clearInterval(iv); if (el) { el.classList.remove('on'); try { el.close(); } catch (e) { el.removeAttribute('open'); } } }
    };
  })();
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  /* تسجيل حدث تصدير للإحصاءات (بلا انتظار ولا أثر على المستخدم عند الفشل) */
  const track = k => { try { if (last && last.tok) call('evt', [last.tok, k]).catch(() => {}); } catch (e) {} };
  window.GW = { call: (f, a) => call(f, a), Busy };
  const MSG = { ok: 'تم اعتماد التقرير — جاري تحميل المعاينة…', none: 'لم يبدأ تقييم الطالب بعد. الرجاء مراجعة موجّه المرحلة.', wip: 'التقرير قيد المراجعة أو التحديث ولم يُعتمد بعد. سيظهر هنا فور اعتماده. للاستفسار راجع موجّه المرحلة.' };
  const stateMsg = c => c.state === 'NONE' || !c.state ? MSG.none : MSG.wip;

  /* ───── الخادم ───── */
  async function call(fn, args) {
    if (DEMO_MODE) return demo(fn, args);
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), fn === 'sync' ? 100000 : 30000);
    try {
      const r = await fetch(URL_, { method: 'POST', body: JSON.stringify({ fn, args }), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: ctl.signal, redirect: 'follow' });
      const j = await r.json(); if (!j.ok) throw new Error(j.error || 'تعذّر الاستعلام.'); return j.value;
    } catch (e) { throw new Error(e.name === 'AbortError' ? 'انتهت المهلة. حاول مرة أخرى.' : (/Failed to fetch|NetworkError|Load failed/i.test(e.message) ? 'تعذّر الاتصال. تحقق من الإنترنت وحاول مرة أخرى.' : e.message)); }
    finally { clearTimeout(t); }
  }
  function demo(fn, a) {
    if (fn === 'evt') return true;
    if (fn === 'sync') { if (a[0] !== '202700') throw new Error('الرمز غير صحيح.'); return { count: 7 }; }
    if (fn === 'stats') { if (a[0] !== '202700') throw new Error('الرمز غير صحيح.'); const R = [['الثالث الابتدائي أ', 10, 7, 12, 6, 3, 2, 1], ['الرابع الابتدائي ب', 10, 4, 5, 2, 1, 0, 1], ['الخامس الابتدائي أ', 10, 9, 15, 8, 5, 2, 0]];
      const rows = R.map((r, i) => ({ cls: r[0], enrolled: r[1], visited: r[2], viewOnly: [3, 2, 4][i], opens: r[3], opensReady: r[3], pdf: r[4], img: r[5], share: r[6], print: r[7] })), S = k => rows.reduce((x, r) => x + r[k], 0);
      return { version: 'demo', since: '2026-12-20', partial: false, rows, days: Array.from({ length: 14 }, (_, i) => ({ d: '2026-12-' + String(17 + i).padStart(2, '0'), opens: (i * 3) % 7, evt: (i * 2) % 5 })), total: { enrolled: S('enrolled'), visited: S('visited'), viewOnly: S('viewOnly'), notVisited: S('enrolled') - S('visited'), opens: S('opens'), opensReady: S('opens'), fails: 3, pdf: S('pdf'), img: S('img'), share: S('share'), print: S('print') } }; }
    if (fn === 'info') return { open: true, year: '1448-1449', period: 'S1P1', classes: ['الثالث الابتدائي أ', 'الرابع الابتدائي ب', 'الخامس الابتدائي أ', 'السادس الابتدائي ب'] };
    if (a[0] === '1000000016') return { children: [{ ready: false, state: 'NONE', classLabel: a[1], items: [] }] };
    if (a[0] === '1000000024') return { children: [{ ready: false, state: 'DRAFT', classLabel: a[1], items: [] }] };
    if (a[0] !== '1000000008') throw new Error('البيانات غير صحيحة.');
    return { children: [{ ready: true, name: 'طالب تجريبي', name_en: '', gender: 'm', branch: 'salamah-b', department: 'ahli', stage: 'primary', classLabel: a[1], lang: '', period: 'S1P1', year: '1448-1449', status: 'APPROVED',
      approvedAt: '2026-12-28T09:30:00.000Z', rev: 2, items: [{ category: 'strength', text: 'يلتزم بتعليمات المعلم (نص تجريبي).' }, { category: 'strength', text: 'يشارك بإيجابية في الحصة (نص تجريبي).' }, { category: 'improve', text: 'يحتاج إلى تنظيم أدواته (نص تجريبي).' }, { category: 'recommend', text: 'متابعة الواجبات يومياً (نص تجريبي).' }] }] };
  }

  /* ───── العرض ───── */
  function setPeriod(code) { const p = PER[code] || PER.S1P1; S.user.period = { code: code || 'S1P1', label: p[0], semester: p[1] }; }
  function sheetOf(c) {
    setPeriod(c.period); S.user.signatures = c.signs || {}; S.user.approval = c.approvedAt ? { at: c.approvedAt, rev: c.rev || 1 } : null;
    return sheetHtml(rn(c), c.items || [], c.classLabel, rd(c), c.stage, c.gender, c.branch, c.status || 'APPROVED');
  }
  function fit() {
    document.querySelectorAll('.stage').forEach(st => { const w = st.querySelector('.wrap'); if (!w) return; const k = Math.min(1, (st.clientWidth || 794) / 794); w.style.transform = 'scale(' + k + ')'; st.style.height = Math.ceil(1123 * k) + 'px'; });
  }
  function show(res) {
    last = res; const v = $('#view'); v.innerHTML = '';
    res.children.forEach((c, i) => {
      if (!c.ready) { v.insertAdjacentHTML('beforeend', '<div class="pend card"><b>' + stateMsg(c) + '</b></div>'); return; }
      v.insertAdjacentHTML('beforeend', '<div class="bar row" style="width:100%;max-width:560px"><button class="btn" data-a="pdf" data-i="' + i + '">تنزيل PDF</button><button class="btn" data-a="img" data-i="' + i + '">تنزيل صورة</button><button class="btn" data-a="share" data-i="' + i + '">مشاركة</button><button class="btn" data-a="print" data-i="' + i + '">طباعة</button></div><div class="stage" style="width:100%"><div class="wrap" style="width:794px">' + sheetOf(c) + '</div></div><div class="note bar" id="m' + i + '" role="status"></div>');
    });
    v.insertAdjacentHTML('beforeend', '<button class="btn bar" id="back" type="button">استعلام جديد</button>');
    v.style.display = 'flex'; $('#form').style.display = 'none'; fit(); window.scrollTo(0, 0);
    $('#back').onclick = reset;
  }
  function reset() { $('#view').style.display = 'none'; $('#view').innerHTML = ''; $('#form').style.display = ''; last = null; $('#e').textContent = ''; window.scrollTo(0, 0); }

  /* ───── الطباعة على الأجهزة اللمسية (iOS/أندرويد/آيباد) ─────
     طباعة الصفحة نفسها من الجوال تُصغّر التقرير (عرض الشاشة الضيق يجعل المتصفح يقلّص المحتوى العريض 794px).
     الحل (كما في منصة التقارير): نافذة مستقلة بعرض صفحة 794 فيها التقرير وزر «طباعة / حفظ PDF» كبير؛ وسطح المكتب يطبع مباشرة.
     تُفتح النافذة داخل النقرة قبل أي await كي لا يحجبها المتصفح. */
  const isTouchDev = () => { try { return /Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform || navigator.userAgent)); } catch (e) { return false; } };
  function prepWin() {
    if (!isTouchDev()) return null; let w = null; try { w = window.open('', '_blank'); } catch (e) {}
    if (w) { try { w.document.open(); w.document.write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:600 18px Tahoma,sans-serif;text-align:center;padding:40px;direction:rtl">جاري تجهيز التقرير للطباعة …</body>'); w.document.close(); } catch (e) {} }
    return w;
  }
  function fillWin(w, html) {
    /* نسخ قواعد الأنماط نصياً (لا روابط): تضمن ظهور التنسيق فوراً في النافذة الجديدة دون انتظار تحميل ملفات أو اختلاف المسارات؛ وروابط الخطوط الخارجية فقط تبقى روابط. */
    let css = ''; [...document.styleSheets].forEach(s => { try { css += '<style>' + [...s.cssRules].map(r => r.cssText).join('\n') + '</style>'; } catch (e) { if (s.href) css += '<link rel="stylesheet" href="' + s.href + '">'; } });
    const doc = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><base href="' + location.href.split('#')[0].replace(/"/g, '') + '"><meta name="viewport" content="width=794"><title>تقرير الأداء السلوكي</title>' + css +
      '<style>html,body{margin:0!important;padding:0!important;background:#dfe6ec!important;height:auto!important;width:794px!important;max-width:794px;overflow-x:hidden}#printArea{display:block!important;width:794px;margin:0 auto}.sheet{margin:0 0 14px!important;box-shadow:0 2px 10px rgba(0,0,0,.25)}' +
      '.pbar{position:sticky;top:0;z-index:9;background:#14577a;color:#fff;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:center;padding:18px 16px;width:794px;max-width:794px;box-sizing:border-box;margin:0 auto;font:700 24px Tajawal,Tahoma,sans-serif;text-align:center}.pbar button{font:800 32px Tajawal,Tahoma,sans-serif;padding:14px 40px;border-radius:16px;border:0;background:#fff;color:#14577a}' +
      '@media print{.pbar{display:none!important}html,body{background:#fff!important}.sheet{margin:0!important;box-shadow:none!important}@page{size:A4;margin:0}}</style></head><body>' +
      '<div class="pbar"><button type="button" onclick="window.print()">طباعة / حفظ PDF</button><span>اختر الورق A4 وأوقف «الرؤوس والتذييلات»</span></div><div id="printArea">' + html + '</div></body></html>';
    /* مستند Blob: يُحمَّل كصفحة حقيقية فتُحمَّل الصور والخطوط بشكل طبيعي (document.write في نافذة فارغة قد تعلق صورها على بعض المتصفحات) */
    w.location.href = URL.createObjectURL(new Blob([doc], { type: 'text/html;charset=utf-8' })); w.focus();
  }
  const isIOS = () => { try { return /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform || navigator.userAgent)); } catch (e) { return false; } };
  /* آيفون/آيباد: طباعة صفحة الويب في Safari لا تملأ الورقة بشكل موثوق (تتجاهل @page وتعتمد عرض الشاشة)؛
     لذا نولّد ملف PDF بمقاس A4 الدقيق ونفتحه في عارض PDF الأصلي، ومنه «مشاركة ← طباعة» تملأ الصفحة. وإن تعذّر التوليد نرجع لنافذة الطباعة العادية. */
  async function printOne(c, w) {
    if (w && isIOS()) {
      try { const blob = await pdfBlob(c); w.location.href = URL.createObjectURL(blob); w.focus(); return; } catch (e) { /* رجوع لنافذة الطباعة */ }
    }
    if (w) { try { fillWin(w, sheetOf(c)); return; } catch (e) { try { w.close(); } catch (_) {} } }
    window.print();
  }

  /* ───── PDF / مشاركة / طباعة ───── */
  const fname = c => 'تقرير-الأداء-السلوكي-' + (c.period || '') + '.pdf';
  async function pdfBlob(c) { const j = await Exp.toJpeg(sheetOf(c)); return new Blob([Exp.pdf(j)], { type: 'application/pdf' }); }
  function save(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-a]'); if (!b || !last) return;
    const c = last.children[+b.dataset.i], m = $('#m' + b.dataset.i), act = b.dataset.a, win0 = act === 'print' ? prepWin() : null; b.disabled = true;
    try {
      if (act === 'print') { await printOne(c, win0); track('print'); }
      else if (act === 'img') { m.textContent = 'جاري تجهيز الصورة…'; const j = await Exp.toJpeg(sheetOf(c), 'image/png'); save(j.blob, fname(c).replace(/\.pdf$/i, '') + '.png'); track('img'); m.textContent = 'تم تنزيل الصورة.'; }
      else {
        m.textContent = 'جاري تجهيز الملف…'; const blob = await pdfBlob(c), f = new File([blob], fname(c), { type: 'application/pdf' });
        if (act === 'share' && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'تقرير الأداء السلوكي' }); track('share'); m.textContent = ''; }
        else { save(blob, fname(c)); track('pdf'); m.textContent = act === 'share' ? 'المشاركة المباشرة غير متاحة في هذا المتصفح؛ نُزّل الملف لمشاركته يدوياً.' : 'تم التنزيل.'; }
      }
    } catch (x) { m.textContent = x.name === 'AbortError' ? '' : 'تعذّر تجهيز الملف في هذا المتصفح. استخدم «طباعة» ثم «حفظ كـ PDF».'; }
    b.disabled = false;
  });

  /* ───── النموذج ───── */
  $('#f').addEventListener('submit', e => {
    e.preventDefault(); const er = $('#e'), cls = $('#cls').value; er.textContent = '';
    if (!cls) { er.textContent = 'اختر صف الطالب.'; $('#cls').focus(); return; }
    PinPad.pad({
      label: 'رقم هوية الطالب', title: 'رقم هوية الطالب', sub: 'أدخل 10 أرقام — ' + cls, color: '#14577a', icon: ICON_SVG.b, max: 10, okLabel: 'عرض التقرير',
      async verify(v) {
        const nid = AR(v).replace(/\D/g, ''); if (!/^\d{10}$/.test(nid)) return { ok: false, msg: 'رقم الهوية يتكوّن من 10 أرقام.' };
        Busy.start('جاري الاستعلام عن تقرير الطالب…');
        try {
          const res = await call('view', [nid, cls]), c = res.children[0] || {};
          Busy.set(c.ready ? MSG.ok : stateMsg(c)); await sleep(c.ready ? 900 : 2400);
          Busy.end(); show(res); return { ok: true };
        } catch (x) { Busy.end(); return { ok: false, msg: x.message }; }
      }
    });
  });
  window.addEventListener('resize', fit);
  window.addEventListener('beforeprint', () => { document.querySelectorAll('.stage .wrap').forEach(w => w.style.transform = 'none'); });
  window.addEventListener('afterprint', fit);
  (async () => {
    if (DEMO_MODE) $('#demo').hidden = false;
    const sel0 = $('#cls'), go0 = $('#go'); if (sel0) { sel0.disabled = true; sel0.innerHTML = '<option value="">جاري تحميل قوائم الفصول…</option>'; } if (go0) go0.disabled = true;
    Busy.start('جاري تحميل قوائم الفصول…');
    try {
      const i = await call('info', []); if (!i.open) { $('#f').innerHTML = '<div class="pend">البوابة مغلقة مؤقتاً.</div>'; return; }
      const p = PER[i.period]; $('#periodLine').textContent = 'تقرير الأداء السلوكي — ' + (i.periodLabel || (p ? p[0] + ' - ' + p[1] : '')) + ' — ' + i.year + 'هـ'; $('#yrChip').textContent = 'العام الدراسي ' + i.year + 'هـ';
      const s = $('#cls'); s.innerHTML = '<option value="">اختر صف الطالب</option>'; (i.classes || []).forEach(c => { const o = document.createElement('option'); o.textContent = c; o.value = c; s.appendChild(o); });
    } catch (x) { $('#e').textContent = x.message; if (sel0) sel0.innerHTML = '<option value="">تعذّر التحميل — أعد تحديث الصفحة</option>'; }
    finally { Busy.end(); if (sel0) sel0.disabled = false; if (go0) go0.disabled = false; }
  })();
})();
