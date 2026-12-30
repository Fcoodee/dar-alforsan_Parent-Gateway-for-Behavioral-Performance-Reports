/* لوحة إحصاءات الإدارة: تُفتح بضغطة مطوّلة (1.5 ث) على أيقونة البوابة في الصفحة الرئيسية، ثم رمز من 6 أرقام.
   لا رمز ولا بيانات هنا: التحقق وحساب الأرقام في الخادم فقط، والمعروض أعداد مجمّعة بلا أسماء ولا هويات. */
(function () {
  'use strict';
  const G = window.GW || {}, $ = s => document.querySelector(s), ADM_LEN = 6, HOLD = 1500;
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const css = '.admd{border:0;border-radius:16px;padding:0;width:min(980px,96vw);max-height:92vh;background:#f4f8fb;color:#12384f;font-family:inherit;box-shadow:0 20px 60px rgba(0,0,0,.45)}.admd::backdrop{background:rgba(8,40,59,.66)}' +
    '.admd .ah{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;background:#14577a;color:#fff;padding:16px 20px;border-bottom:5px solid #7cc4e4}.admd .ah h2{margin:0;font-size:20px;color:#fff}.admd .ah small{color:#d6ecf7;font-size:13.5px}' +
    '.admd .ab{padding:16px 20px 20px;overflow:auto;max-height:calc(92vh - 150px)}.admd .tl{display:grid;grid-template-columns:repeat(auto-fit,minmax(138px,1fr));gap:10px;margin-bottom:16px}' +
    '.admd .t{background:#fff;border:1.5px solid #cfdde7;border-radius:12px;padding:10px 12px}.admd .t b{display:block;font-size:26px;color:#0d3047;line-height:1.2}.admd .t span{font-size:13.5px;color:#3d6178;font-weight:700}.admd .t.g b{color:#0a7a3e}.admd .t.r b{color:#a3361f}' +
    '.admd table{width:100%;border-collapse:collapse;background:#fff;border-radius:10px;overflow:hidden;font-size:14px}.admd th{background:#14577a;color:#fff;padding:8px 6px;font-weight:800;white-space:nowrap}.admd td{padding:7px 6px;border-bottom:1px solid #e1eaf0;text-align:center}.admd td:first-child{text-align:right;font-weight:700}' +
    '.admd tr.tot td{background:#0d3047;color:#fff;font-weight:800;border:0}.admd .pc{position:relative;min-width:90px;background:#e4eef4;border-radius:999px;height:20px;overflow:hidden}.admd .pc i{position:absolute;inset:0 auto 0 0;background:#2f9e5f}.admd .pc em{position:relative;font-style:normal;font-size:12.5px;font-weight:800;color:#06301a;line-height:20px}' +
    '.admd h3{margin:18px 0 8px;font-size:16px;color:#14577a}.admd .dy{display:flex;gap:4px;align-items:flex-end;height:90px;background:#fff;border-radius:10px;padding:8px 8px 4px;border:1px solid #d6e3ec}.admd .dy div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px;height:100%}' +
    '.admd .dy i{display:block;width:100%;background:#2d7fb0;border-radius:3px 3px 0 0;min-height:1px}.admd .dy small{font-size:10.5px;color:#4b6b80}.admd .nt{font-size:13px;color:#4b6b80;margin-top:10px;line-height:1.7}' +
    '.admd .af{display:flex;gap:10px;justify-content:flex-end;padding:12px 20px;border-top:1px solid #d6e3ec;background:#fff;border-radius:0 0 16px 16px}.admd .af button{font:inherit;font-weight:800;font-size:15px;min-height:42px;padding:0 20px;border-radius:10px;border:1.5px solid #14577a;background:#fff;color:#14577a;cursor:pointer}.admd .af button.p{background:#14577a;color:#fff}';
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  function csv(d) {
    const h = ['الصف', 'المسجلون', 'دخلوا', 'لم يدخلوا', 'مرات الفتح', 'PDF', 'صورة', 'مشاركة', 'طباعة'];
    const r = d.rows.map(x => [x.cls, x.enrolled, x.visited, Math.max(0, x.enrolled - x.visited), x.opens, x.pdf, x.img, x.share, x.print]), T = d.total;
    r.push(['الإجمالي', T.enrolled, T.visited, T.notVisited, T.opens, T.pdf, T.img, T.share, T.print]);
    return '\ufeff' + [h].concat(r).map(a => a.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
  }
  function render(d) {
    const T = d.total, mx = Math.max(1, ...d.days.map(x => x.opens + x.evt));
    const tile = (n, l, c) => '<div class="t ' + (c || '') + '"><b>' + n + '</b><span>' + l + '</span></div>';
    const rows = d.rows.map(x => '<tr><td>' + esc(x.cls) + '</td><td>' + x.enrolled + '</td><td>' + x.visited + '</td><td>' + Math.max(0, x.enrolled - x.visited) + '</td><td><div class="pc"><i style="width:' + pct(x.visited, x.enrolled) + '%"></i><em>' + pct(x.visited, x.enrolled) + '%</em></div></td><td>' + x.opens + '</td><td>' + x.pdf + '</td><td>' + x.img + '</td><td>' + x.share + '</td><td>' + x.print + '</td></tr>').join('');
    const dy = d.days.map(x => '<div title="' + esc(x.d) + ': فتح ' + x.opens + '، تصدير ' + x.evt + '"><i style="height:' + Math.round(70 * (x.opens + x.evt) / mx) + 'px"></i><small>' + esc(x.d.slice(8)) + '</small></div>').join('');
    return '<div class="tl">' + tile(T.enrolled, 'طالب مسجّل') + tile(T.visited, 'ولي أمر دخل (' + pct(T.visited, T.enrolled) + '%)', 'g') + tile(T.notVisited, 'لم يدخل بعد', 'r') + tile(T.opens, 'مرة فتح تقرير') + tile(T.pdf, 'تنزيل PDF') + tile(T.img, 'تنزيل صورة') + tile(T.share, 'مشاركة') + tile(T.print, 'طباعة') + tile(T.fails, 'محاولة دخول فاشلة', 'r') + '</div>' +
      '<table><thead><tr><th>الصف</th><th>المسجّلون</th><th>دخلوا</th><th>لم يدخلوا</th><th>نسبة الدخول</th><th>مرات الفتح</th><th>PDF</th><th>صورة</th><th>مشاركة</th><th>طباعة</th></tr></thead><tbody>' + rows +
      '<tr class="tot"><td>الإجمالي</td><td>' + T.enrolled + '</td><td>' + T.visited + '</td><td>' + T.notVisited + '</td><td>' + pct(T.visited, T.enrolled) + '%</td><td>' + T.opens + '</td><td>' + T.pdf + '</td><td>' + T.img + '</td><td>' + T.share + '</td><td>' + T.print + '</td></tr></tbody></table>' +
      '<h3>آخر 14 يوماً (فتح + تصدير)</h3><div class="dy">' + dy + '</div>' +
      '<p class="nt">أعداد مجمّعة فقط بلا أسماء ولا هويات. «دخل» = ولي أمر فتح الاستعلام بنجاح مرة واحدة على الأقل (يُحصى الطالب مرة واحدة). «مشاركة» تُسجَّل عند اكتمال نافذة المشاركة في المتصفح، و«طباعة» عند فتح نافذة الطباعة أو ملف الـPDF (لا يعرف المتصفح إن طُبع فعلاً).' + (d.since ? ' السجل منذ ' + esc(d.since) + '.' : '') + (d.partial ? ' <b>تنبيه:</b> السجل طويل فعُرضت آخر 30 ألف حركة فقط.' : '') + '</p>';
  }
  function show(d) {
    const dl = document.createElement('dialog'); dl.className = 'admd'; dl.setAttribute('aria-label', 'إحصاءات بوابة ولي الأمر');
    dl.innerHTML = '<div class="ah"><h2>إحصاءات بوابة ولي الأمر</h2><small dir="ltr">' + esc(d.version || '') + '</small></div><div class="ab">' + render(d) + '</div><div class="af"><button type="button" id="admCsv">تصدير CSV</button><button type="button" class="p" id="admX">إغلاق</button></div>';
    document.body.appendChild(dl); const done = () => { try { dl.close(); } catch (e) {} dl.remove(); };
    dl.querySelector('#admX').onclick = done; dl.addEventListener('cancel', done);
    dl.addEventListener('click', e => { if (e.target === dl) done(); });
    dl.querySelector('#admCsv').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv(d)], { type: 'text/csv;charset=utf-8' })); a.download = 'gateway-stats.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000); };
    try { dl.showModal(); } catch (e) { dl.setAttribute('open', ''); }
  }
  let open = false;
  async function ask() {
    if (open || !G.call) return; open = true; let data = null;
    try {
      await PinPad.pad({
        label: 'رمز الإدارة', title: 'الإدارة', sub: 'أدخل رمز الإدارة (' + ADM_LEN + ' أرقام)', color: '#14577a', max: ADM_LEN, okLabel: 'عرض الإحصاءات',
        async verify(v) {
          G.Busy.start('جاري جلب الإحصاءات…');
          try { data = await G.call('stats', [v.replace(/\D/g, '')]); G.Busy.end(); return { ok: true }; } catch (x) { G.Busy.end(); return { ok: false, msg: x.message }; }
        }
      });
    } finally { open = false; }
    if (data) show(data);
  }
  /* ضغطة مطوّلة صامتة على أيقونة البوابة (بجانب مربع النطاق، لا شعار المدرسة): لا تلميح ولا تغيّر ظاهر؛ اهتزاز خفيف عند الفتح */
  const lg = document.querySelector('.scopeic'); if (!lg) return; let tm = 0, x0 = 0, y0 = 0;
  const stop = () => { clearTimeout(tm); tm = 0; };
  lg.addEventListener('pointerdown', e => { stop(); x0 = e.clientX; y0 = e.clientY; tm = setTimeout(() => { tm = 0; try { navigator.vibrate && navigator.vibrate(30); } catch (_) {} ask(); }, HOLD); });
  lg.addEventListener('pointermove', e => { if (tm && Math.hypot(e.clientX - x0, e.clientY - y0) > 12) stop(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => lg.addEventListener(n, stop));
  lg.addEventListener('contextmenu', e => e.preventDefault()); lg.setAttribute('draggable', 'false');
})();
