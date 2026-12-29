/* بوابة ولي الأمر — واجهة الاستعلام. لا بيانات حقيقية هنا؛ كل شيء يُجلب من الخادم بعد التحقق. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), URL_ = (window.GW_URL || '').trim(), DEMO_MODE = !URL_;
  const PER = { S1P1: ['الفترة الأولى', 'الفصل الدراسي الأول'], S1P2: ['الفترة الثانية', 'الفصل الدراسي الأول'], S2P1: ['الفترة الأولى', 'الفصل الدراسي الثاني'], S2P2: ['الفترة الثانية', 'الفصل الدراسي الثاني'] };
  const AR = t => String(t).replace(/[٠-٩۰-۹]/g, c => c.charCodeAt(0) < 0x6F0 ? c.charCodeAt(0) - 0x660 : c.charCodeAt(0) - 0x6F0);
  let last = null;

  /* ───── الخادم ───── */
  async function call(fn, args) {
    if (DEMO_MODE) return demo(fn, args);
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 30000);
    try {
      const r = await fetch(URL_, { method: 'POST', body: JSON.stringify({ fn, args }), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: ctl.signal, redirect: 'follow' });
      const j = await r.json(); if (!j.ok) throw new Error(j.error || 'تعذّر الاستعلام.'); return j.value;
    } catch (e) { throw new Error(e.name === 'AbortError' ? 'انتهت المهلة. حاول مرة أخرى.' : (/Failed to fetch|NetworkError|Load failed/i.test(e.message) ? 'تعذّر الاتصال. تحقق من الإنترنت وحاول مرة أخرى.' : e.message)); }
    finally { clearTimeout(t); }
  }
  function demo(fn, a) {
    if (fn === 'info') return { open: true, year: '1448-1449', period: 'S1P1', classes: ['الثالث الابتدائي أ', 'الرابع الابتدائي ب', 'الخامس الابتدائي أ', 'السادس الابتدائي ب'] };
    if (a[0] !== '1000000008') throw new Error('البيانات غير صحيحة.');
    return { children: [{ ready: true, name: 'طالب تجريبي', name_en: '', gender: 'm', branch: 'salamah-b', department: 'ahli', stage: 'primary', classLabel: a[1], lang: '', period: 'S1P1', year: '1448-1449', status: 'APPROVED',
      items: [{ category: 'strength', text: 'يلتزم بتعليمات المعلم (نص تجريبي).' }, { category: 'strength', text: 'يشارك بإيجابية في الحصة (نص تجريبي).' }, { category: 'improve', text: 'يحتاج إلى تنظيم أدواته (نص تجريبي).' }, { category: 'recommend', text: 'متابعة الواجبات يومياً (نص تجريبي).' }] }] };
  }

  /* ───── العرض ───── */
  function setPeriod(code) { const p = PER[code] || PER.S1P1; S.user.period = { code: code || 'S1P1', label: p[0], semester: p[1] }; }
  function sheetOf(c) {
    setPeriod(c.period); S.user.signatures = c.signs || {};
    return sheetHtml(rn(c), c.items || [], c.classLabel, rd(c), c.stage, c.gender, c.branch, c.status || 'APPROVED');
  }
  function fit() {
    document.querySelectorAll('.stage').forEach(st => { const w = st.querySelector('.wrap'); if (!w) return; const k = Math.min(1, (st.clientWidth || 794) / 794); w.style.transform = 'scale(' + k + ')'; st.style.height = Math.ceil(1123 * k) + 'px'; });
  }
  function show(res) {
    last = res; const v = $('#view'); v.innerHTML = '';
    res.children.forEach((c, i) => {
      if (!c.ready) { v.insertAdjacentHTML('beforeend', '<div class="pend card"><b>لم يصدر تقرير هذه الفترة بعد.</b><br>سيظهر هنا فور اعتماده من المدرسة.</div>'); return; }
      v.insertAdjacentHTML('beforeend', '<div class="bar row" style="width:100%;max-width:560px"><button class="btn" data-a="pdf" data-i="' + i + '">تنزيل PDF</button><button class="btn" data-a="share" data-i="' + i + '">مشاركة</button><button class="btn" data-a="print" data-i="' + i + '">طباعة</button></div><div class="stage" style="width:100%"><div class="wrap" style="width:794px">' + sheetOf(c) + '</div></div><div class="note bar" id="m' + i + '" role="status"></div>');
    });
    v.insertAdjacentHTML('beforeend', '<button class="btn bar" id="back" type="button">استعلام جديد</button>');
    v.style.display = 'flex'; $('#form').style.display = 'none'; fit(); window.scrollTo(0, 0);
    $('#back').onclick = reset;
  }
  function reset() { $('#view').style.display = 'none'; $('#view').innerHTML = ''; $('#form').style.display = ''; $('#nid').value = ''; last = null; $('#e').textContent = ''; window.scrollTo(0, 0); }

  /* ───── PDF / مشاركة / طباعة ───── */
  const fname = c => 'تقرير-الأداء-السلوكي-' + (c.period || '') + '.pdf';
  async function pdfBlob(c) { const j = await Exp.toJpeg(sheetOf(c)); return new Blob([Exp.pdf(j)], { type: 'application/pdf' }); }
  function save(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-a]'); if (!b || !last) return;
    const c = last.children[+b.dataset.i], m = $('#m' + b.dataset.i), act = b.dataset.a; b.disabled = true;
    try {
      if (act === 'print') { window.print(); }
      else {
        m.textContent = 'جاري تجهيز الملف…'; const blob = await pdfBlob(c), f = new File([blob], fname(c), { type: 'application/pdf' });
        if (act === 'share' && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'تقرير الأداء السلوكي' }); m.textContent = ''; }
        else { save(blob, fname(c)); m.textContent = act === 'share' ? 'المشاركة المباشرة غير متاحة في هذا المتصفح؛ نُزّل الملف لمشاركته يدوياً.' : 'تم التنزيل.'; }
      }
    } catch (x) { m.textContent = x.name === 'AbortError' ? '' : 'تعذّر تجهيز الملف في هذا المتصفح. استخدم «طباعة» ثم «حفظ كـ PDF».'; }
    b.disabled = false;
  });

  /* ───── النموذج ───── */
  $('#f').addEventListener('submit', async e => {
    e.preventDefault(); const er = $('#e'), nid = AR($('#nid').value).replace(/\D/g, ''), cls = $('#cls').value; er.textContent = '';
    if (!cls) { er.textContent = 'اختر صف الطالب.'; return; }
    if (!/^\d{10}$/.test(nid)) { er.textContent = 'رقم الهوية يتكوّن من 10 أرقام.'; return; }
    const go = $('#go'); go.disabled = true; go.textContent = 'جاري الاستعلام…';
    try { show(await call('view', [nid, cls])); } catch (x) { er.textContent = x.message; }
    go.disabled = false; go.textContent = 'عرض التقرير';
  });
  window.addEventListener('resize', fit);
  window.addEventListener('beforeprint', () => { document.querySelectorAll('.stage .wrap').forEach(w => w.style.transform = 'none'); });
  window.addEventListener('afterprint', fit);
  (async () => {
    if (DEMO_MODE) $('#demo').hidden = false;
    try {
      const i = await call('info', []); if (!i.open) { $('#f').innerHTML = '<div class="pend">البوابة مغلقة مؤقتاً.</div>'; return; }
      const p = PER[i.period]; $('#periodLine').textContent = 'تقرير الأداء السلوكي — ' + (i.periodLabel || (p ? p[0] + ' - ' + p[1] : '')) + ' — ' + i.year + 'هـ'; $('#yrChip').textContent = 'العام الدراسي ' + i.year + 'هـ';
      const s = $('#cls'); (i.classes || []).forEach(c => { const o = document.createElement('option'); o.textContent = c; o.value = c; s.appendChild(o); });
    } catch (x) { $('#e').textContent = x.message; }
  })();
})();
