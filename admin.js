/* لوحة إحصاءات الإدارة: تُفتح بضغطة مطوّلة (1.5 ث) على أيقونة البوابة في الصفحة الرئيسية، ثم رمز من 6 أرقام.
   لا رمز ولا بيانات هنا: التحقق وحساب الأرقام في الخادم فقط، والمعروض أعداد مجمّعة بلا أسماء ولا هويات. */
(function () {
  'use strict';
  const G = window.GW || {}, $ = s => document.querySelector(s), ADM_LEN = 6, HOLD = 1500;
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const css = '.admd{border:0;border-radius:16px;padding:0;width:min(980px,96vw);max-height:92vh;background:#f4f8fb;color:#12384f;font-family:inherit;box-shadow:0 20px 60px rgba(0,0,0,.45)}.admd::backdrop{background:rgba(8,40,59,.66)}' +
    '.admd .ah{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;background:#14577a;color:#fff;padding:16px 20px 14px;border-bottom:5px solid #7cc4e4}.admd .ah .ic{flex:0 0 auto;width:76px;height:76px;border-radius:16px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.25)}.admd .ah .ic img{width:62px;height:62px;object-fit:contain}.admd .ah .tx{flex:1 1 300px;display:flex;flex-direction:column;gap:3px}.admd .ah h2{margin:0;font-size:20px;line-height:1.5;color:#fff}.admd .ah .pr{font-size:15px;font-weight:700;color:#e3f3fb}.admd .ah .sc{display:inline-block;align-self:flex-start;margin-top:3px;background:#fff;color:#14577a;border-radius:10px;padding:4px 12px;font-size:14px;font-weight:800;line-height:1.6}.admd .ah .ts{flex:1 1 100%;display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:space-between;font-size:13.5px;color:#d6ecf7;border-top:1px solid rgba(255,255,255,.3);padding-top:8px}' +
    '.admd .ab{padding:16px 20px 20px;overflow:auto;max-height:calc(92vh - 150px)}.admd .tl{display:grid;grid-template-columns:repeat(auto-fit,minmax(138px,1fr));gap:10px;margin-bottom:16px}' +
    '.admd .t{background:#fff;border:1.5px solid #cfdde7;border-radius:12px;padding:10px 12px}.admd .t b{display:block;font-size:26px;color:#0d3047;line-height:1.2}.admd .t span{font-size:13.5px;color:#3d6178;font-weight:700}.admd .t.g b{color:#0a7a3e}.admd .t.r b{color:#a3361f}.admd .t.v{background:#fff4df;border-color:#e6b866}.admd .t.v b{color:#8a5200}.admd td.vo{background:#fff4df;font-weight:800;color:#8a5200}' +
    '.admd table{width:100%;border-collapse:collapse;background:#fff;border-radius:10px;overflow:hidden;font-size:14px}.admd th{background:#14577a;color:#fff;padding:8px 6px;font-weight:800;white-space:nowrap}.admd td{padding:7px 6px;border-bottom:1px solid #e1eaf0;text-align:center}.admd td:first-child{text-align:right;font-weight:700}' +
    '.admd tr.tot td{background:#0d3047;color:#fff;font-weight:800;border:0}.admd .pc{position:relative;min-width:90px;background:#e4eef4;border-radius:999px;height:20px;overflow:hidden}.admd .pc i{position:absolute;inset:0 auto 0 0;background:#2f9e5f}.admd .pc em{position:relative;font-style:normal;font-size:12.5px;font-weight:800;color:#06301a;line-height:20px}' +
    '.admd h3{margin:18px 0 8px;font-size:16px;color:#14577a}.admd .dy{display:flex;gap:4px;align-items:flex-end;height:90px;background:#fff;border-radius:10px;padding:8px 8px 4px;border:1px solid #d6e3ec}.admd .dy div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px;height:100%}' +
    '.admd .dy i{display:block;width:100%;background:#2d7fb0;border-radius:3px 3px 0 0;min-height:1px}.admd .dy small{font-size:10.5px;color:#4b6b80}.admd .nt{font-size:13px;color:#4b6b80;margin-top:10px;line-height:1.7}' +
    '.admd .af{display:flex;gap:10px;justify-content:flex-end;padding:12px 20px;border-top:1px solid #d6e3ec;background:#fff;border-radius:0 0 16px 16px}.admd .af button{font:inherit;font-weight:800;font-size:15px;min-height:42px;padding:0 20px;border-radius:10px;border:1.5px solid #14577a;background:#fff;color:#14577a;cursor:pointer}.admd .af .sm{margin-inline-end:auto;font-size:13px;font-weight:700;color:#14577a;align-self:center}.admd .af button:disabled{opacity:.6;cursor:wait}.admd .af button.p{background:#14577a;color:#fff}';
  const css2 = '.admd[open]{display:flex;flex-direction:column}.admd .ah,.admd .af{flex:0 0 auto}.admd .ab{flex:1 1 auto;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}.admd .tw{overflow-x:auto}.admd .cds{display:none}' +
    'html.admopen{overflow:hidden}' +
    '@media (max-width:1040px){.admd .tw{display:none}.admd .cds{display:flex;flex-direction:column;gap:10px}' +
    '.admd{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border-radius:0;-webkit-text-size-adjust:100%;text-size-adjust:100%}.admd .ah{border-radius:0;padding:max(12px,env(safe-area-inset-top)) 14px 10px;gap:8px 12px}' +
    '.admd .ah .ic{width:54px;height:54px;border-radius:12px}.admd .ah .ic img{width:44px;height:44px}.admd .ah h2{font-size:16px}.admd .ah .pr{font-size:13px}.admd .ah .sc{font-size:12.5px;padding:3px 10px;margin-top:2px}.admd .ah .ts{font-size:12px;padding-top:6px;gap:2px 10px}' +
    '.admd{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}.admd .ab{padding:12px 12px 16px;max-height:none;overflow:visible;flex:0 0 auto}.admd .af{position:sticky;bottom:0;margin-top:auto;z-index:2}.admd .tl{grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:8px;margin-bottom:12px}.admd .t{padding:8px 9px;border-radius:10px}.admd .t b{font-size:21px}.admd .t span{font-size:11.5px;line-height:1.35;display:block}' +
    '.admd .af{flex-wrap:wrap;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-radius:0;box-shadow:0 -4px 14px rgba(0,0,0,.12)}.admd .af .sm{flex:1 1 100%;margin:0;font-size:12.5px;order:-1}.admd .af button{flex:1 1 28%;min-width:0;min-height:46px;padding:4px 8px;font-size:14.5px;white-space:normal;line-height:1.3}' +
    '.admd *{overflow-wrap:anywhere}.admd .ah h2{line-height:1.45}.admd h3{font-size:15px}.admd .dy{height:80px;gap:2px;padding:6px 4px 3px}.admd .dy small{font-size:9.5px}.admd .nt{font-size:12px}' +
    '.admd .cd{background:#fff;border:1.5px solid #cfdde7;border-radius:12px;padding:9px 11px}.admd .cd.tot{background:#0d3047;color:#fff;border-color:#0d3047}.admd .cd .hd{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800;font-size:15px}.admd .cd .hd em{font-style:normal;font-size:13px;color:#0a7a3e}.admd .cd.tot .hd em{color:#9be3b5}' +
    '.admd .cd .pc{margin:7px 0 8px;min-width:0}.admd .cd .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(62px,1fr));gap:6px 4px;text-align:center}.admd .cd .g div{font-size:11px;color:#4b6b80;font-weight:700;line-height:1.3}.admd .cd.tot .g div{color:#c9e3f1}.admd .cd .g b{display:block;font-size:17px;color:#0d3047}.admd .cd.tot .g b{color:#fff}.admd .cd .g .vo b{color:#8a5200}.admd .cd.tot .g .vo b{color:#ffd48a}}';
  const st = document.createElement('style'); st.textContent = css + css2; document.head.appendChild(st);
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  function csv(d) {
    const h = ['الصف', 'المسجلون', 'دخلوا', 'لم يدخلوا', 'اطلاع ولقطة شاشة', 'مرات الفتح', 'PDF', 'صورة', 'مشاركة', 'طباعة'];
    const r = d.rows.map(x => [x.cls, x.enrolled, x.visited, Math.max(0, x.enrolled - x.visited), x.viewOnly || 0, x.opens, x.pdf, x.img, x.share, x.print]), T = d.total;
    r.push(['الإجمالي', T.enrolled, T.visited, T.notVisited, T.viewOnly || 0, T.opens, T.pdf, T.img, T.share, T.print]);
    return '\ufeff' + [h].concat(r).map(a => a.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
  }
  /* تاريخ ووقت فتح الإحصائية (هجري وميلادي، بتوقيت الرياض) */
  function stamp() {
    const n = new Date(), f = (loc, o) => { try { return n.toLocaleDateString(loc, Object.assign({ timeZone: 'Asia/Riyadh' }, o)); } catch (e) { return ''; } };
    const h = f('ar-SA-u-ca-islamic-umalqura-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), g = f('en-GB-u-nu-latn', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-');
    let t = ''; try { t = n.toLocaleTimeString('ar-SA-u-nu-latn', { timeZone: 'Asia/Riyadh', hour: 'numeric', minute: '2-digit', hour12: true }); } catch (e) {}
    return 'فُتحت الإحصائية: ' + h + ' الموافق ' + g + 'م — الساعة ' + t;
  }
  function cards(d) {
    const T = d.total, g = (x, l, c) => '<div' + (c ? ' class="' + c + '"' : '') + '><b>' + x + '</b>' + l + '</div>';
    const one = (x, tot) => '<div class="cd' + (tot ? ' tot' : '') + '"><div class="hd"><span>' + esc(x.cls) + '</span><em>' + pct(x.visited, x.enrolled) + '% دخول</em></div><div class="pc"><i style="width:' + pct(x.visited, x.enrolled) + '%"></i></div><div class="g">' +
      g(x.enrolled, 'المسجّلون') + g(x.visited, 'دخلوا') + g(Math.max(0, x.enrolled - x.visited), 'لم يدخلوا') + g(x.viewOnly || 0, 'اطّلاع ولقطة', 'vo') + g(x.opens, 'مرات الفتح') + g(x.pdf, 'PDF') + g(x.img, 'صورة') + g(x.share, 'مشاركة') + '</div></div>';
    return '<div class="cds">' + d.rows.map(x => one(x)).join('') + one({ cls: 'الإجمالي', enrolled: T.enrolled, visited: T.visited, viewOnly: T.viewOnly, opens: T.opens, pdf: T.pdf, img: T.img, share: T.share }, true) + '</div>';
  }
  function render(d) {
    const T = d.total, mx = Math.max(1, ...d.days.map(x => x.opens + x.evt));
    const tile = (n, l, c) => '<div class="t ' + (c || '') + '"><b>' + n + '</b><span>' + l + '</span></div>';
    const rows = d.rows.map(x => '<tr><td>' + esc(x.cls) + '</td><td>' + x.enrolled + '</td><td>' + x.visited + '</td><td>' + Math.max(0, x.enrolled - x.visited) + '</td><td><div class="pc"><i style="width:' + pct(x.visited, x.enrolled) + '%"></i><em>' + pct(x.visited, x.enrolled) + '%</em></div></td><td class="vo">' + (x.viewOnly || 0) + '</td><td>' + x.opens + '</td><td>' + x.pdf + '</td><td>' + x.img + '</td><td>' + x.share + '</td><td>' + x.print + '</td></tr>').join('');
    const dy = d.days.map(x => '<div title="' + esc(x.d) + ': فتح ' + x.opens + '، تصدير ' + x.evt + '"><i style="height:' + Math.round(70 * (x.opens + x.evt) / mx) + 'px"></i><small>' + esc(x.d.slice(8)) + '</small></div>').join('');
    return '<div class="tl">' + tile(T.enrolled, 'طالب مسجّل') + tile(T.visited, 'ولي أمر دخل (' + pct(T.visited, T.enrolled) + '%)', 'g') + tile(T.notVisited, 'لم يدخل بعد', 'r') + tile(T.viewOnly || 0, 'اطّلاع ولقطة شاشة', 'v') + tile(T.opens, 'مرة فتح تقرير') + tile(T.pdf, 'تنزيل PDF') + tile(T.img, 'تنزيل صورة') + tile(T.share, 'مشاركة') + tile(T.print, 'طباعة') + tile(T.fails, 'محاولة دخول فاشلة', 'r') + '</div>' +
      '<div class="tw"><table><thead><tr><th>الصف</th><th>المسجّلون</th><th>دخلوا</th><th>لم يدخلوا</th><th>نسبة الدخول</th><th>اطّلاع ولقطة شاشة</th><th>مرات الفتح</th><th>PDF</th><th>صورة</th><th>مشاركة</th><th>طباعة</th></tr></thead><tbody>' + rows +
      '<tr class="tot"><td>الإجمالي</td><td>' + T.enrolled + '</td><td>' + T.visited + '</td><td>' + T.notVisited + '</td><td>' + pct(T.visited, T.enrolled) + '%</td><td>' + (T.viewOnly || 0) + '</td><td>' + T.opens + '</td><td>' + T.pdf + '</td><td>' + T.img + '</td><td>' + T.share + '</td><td>' + T.print + '</td></tr></tbody></table></div>' + cards(d) +
      '<h3>آخر 14 يوماً (فتح + تصدير)</h3><div class="dy">' + dy + '</div>' +
      '<p class="nt">أعداد مجمّعة فقط بلا أسماء ولا هويات. «دخل» = ولي أمر فتح الاستعلام بنجاح مرة واحدة على الأقل (يُحصى الطالب مرة واحدة). «اطّلاع ولقطة شاشة» = طلاب فُتح تقريرهم الجاهز ولم يُسجَّل لهم أي تنزيل أو مشاركة أو طباعة منذ بدء التسجيل؛ المتصفح لا يكشف لقطة الشاشة، فهذا استنتاج (قراءة فقط أو لقطة) لا قياس مباشر. «مشاركة» تُسجَّل عند اكتمال نافذة المشاركة في المتصفح، و«طباعة» عند فتح نافذة الطباعة أو ملف الـPDF (لا يعرف المتصفح إن طُبع فعلاً).' + (d.since ? ' السجل منذ ' + esc(d.since) + '.' : '') + (d.partial ? ' <b>تنبيه:</b> السجل طويل فعُرضت آخر 30 ألف حركة فقط.' : '') + '</p>';
  }
  function show(d, pin) {
    const dl = document.createElement('dialog'); dl.className = 'admd'; dl.setAttribute('aria-label', 'إحصائيات بوابة ولي الأمر');
    const per = (($('#periodLine') || {}).textContent || '').replace(/^\s*تقرير الأداء السلوكي\s*[—-]\s*/, '').trim() || 'الفترة الأولى - الفصل الدراسي الأول — 1448-1449هـ', sc = ($('.scope') || {}).innerHTML || 'السلامة - مسار التعليم الأهلي - بنين<br>المرحلة الابتدائية';
    dl.innerHTML = '<div class="ah"><div class="ic"><img src="assets/favicon.png?v=123" alt=""></div><div class="tx"><h2>إحصائيات بوابة ولي الأمر لتقارير الأداء السلوكي</h2><div class="pr">' + esc(per) + '</div><div class="sc">' + sc + '</div></div><div class="ts"><span>' + esc(stamp()) + '</span><span dir="ltr">' + esc(d.version || '') + '</span></div></div><div class="ab">' + render(d) + '</div><div class="af"><span class="sm" id="admMsg" role="status" aria-live="polite"></span><button type="button" id="admSync">↻ مزامنة الآن</button><button type="button" id="admCsv">تصدير CSV</button><button type="button" class="p" id="admX">إغلاق</button></div>';
    document.body.appendChild(dl); const done = () => { pin = ''; document.documentElement.classList.remove('admopen'); try { dl.close(); } catch (e) {} dl.remove(); };
    dl.querySelector('#admSync').onclick = async function () {
      const b = this, m = dl.querySelector('#admMsg'); b.disabled = true; m.textContent = 'جاري المزامنة مع المنصة…';
      try { const r = await G.call('sync', [pin]); const nd = await G.call('stats', [pin]); dl.querySelector('.ab').innerHTML = render(nd); m.textContent = 'تمت المزامنة: ' + r.count + ' تقرير معتمد في البوابة.'; }
      catch (x) { m.textContent = 'تعذّرت المزامنة: ' + x.message; }
      b.disabled = false;
    };
    dl.querySelector('#admX').onclick = done; dl.addEventListener('cancel', done);
    dl.addEventListener('click', e => { if (e.target === dl) done(); });
    dl.querySelector('#admCsv').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv(d)], { type: 'text/csv;charset=utf-8' })); a.download = 'gateway-stats.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000); };
    document.documentElement.classList.add('admopen'); try { dl.showModal(); } catch (e) { dl.setAttribute('open', ''); }
  }
  let open = false;
  async function ask() {
    if (open || !G.call) return; open = true; let data = null, pinV = '';
    try {
      await PinPad.pad({
        label: 'رمز الإدارة', title: 'الإدارة', sub: 'أدخل رمز الإدارة (' + ADM_LEN + ' أرقام)', color: '#14577a', max: ADM_LEN, okLabel: 'عرض الإحصاءات',
        async verify(v) {
          G.Busy.start('جاري جلب الإحصاءات…');
          try { pinV = v.replace(/\D/g, ''); data = await G.call('stats', [pinV]); G.Busy.end(); return { ok: true }; } catch (x) { G.Busy.end(); return { ok: false, msg: x.message }; }
        }
      });
    } finally { open = false; }
    if (data) show(data, pinV);
  }
  /* ضغطة مطوّلة صامتة على أيقونة البوابة (بجانب مربع النطاق، لا شعار المدرسة): لا تلميح ولا تغيّر ظاهر؛ اهتزاز خفيف عند الفتح */
  const lg = document.querySelector('.scopeic'); if (!lg) return; let tm = 0, x0 = 0, y0 = 0;
  const stop = () => { clearTimeout(tm); tm = 0; };
  lg.addEventListener('pointerdown', e => { stop(); x0 = e.clientX; y0 = e.clientY; tm = setTimeout(() => { tm = 0; try { navigator.vibrate && navigator.vibrate(30); } catch (_) {} ask(); }, HOLD); });
  lg.addEventListener('pointermove', e => { if (tm && Math.hypot(e.clientX - x0, e.clientY - y0) > 12) stop(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => lg.addEventListener(n, stop));
  lg.addEventListener('contextmenu', e => e.preventDefault()); lg.setAttribute('draggable', 'false');
})();
