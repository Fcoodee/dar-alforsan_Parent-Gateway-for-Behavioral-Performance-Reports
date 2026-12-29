/* لوحة إدخال رقم هوية الطالب — الشكل والسلوك نفسهما في لوحة رموز العبور بمنصة التقارير (نقاط + لوحة أرقام + اهتزاز عند الخطأ).
   لا يُحفظ الرقم في أي مكان؛ يُمرَّر إلى verify ثم يُمسح. */
window.PinPad = (() => {
  const AR2 = t => String(t).replace(/[٠-٩۰-۹]/g, c => c.charCodeAt(0) < 0x6F0 ? c.charCodeAt(0) - 0x660 : c.charCodeAt(0) - 0x6F0);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function pad(o) {
    return new Promise(res => {
      const col = o.color || '#14577a', max = o.max || 10, ov = document.createElement('div'); ov.className = 'pinov';
      ov.innerHTML = '<div class="pinbx" role="dialog" aria-modal="true" aria-label="' + esc(o.label) + '" style="--c:' + col + '">' + (o.icon ? '<div class="pinic" aria-hidden="true" style="color:' + col + '">' + o.icon + '</div>' : '') +
        '<div class="pint">' + esc(o.title) + '</div><div class="pins">' + esc(o.sub || '') + '</div><div class="pind" dir="ltr" role="button" tabindex="-1" aria-label="اضغط للكتابة بلوحة مفاتيح الجهاز"></div><input class="pinin" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" autocapitalize="off" enterkeyhint="done" aria-label="رقم الهوية"><div class="pinh">أو المس النقاط للكتابة بلوحة مفاتيح جهازك</div><div class="pine" role="alert" aria-live="assertive"></div><div class="pinp" dir="ltr">' +
        [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '<button type="button" data-k="' + n + '">' + n + '</button>').join('') +
        '<button type="button" class="pk2" data-k="x">إلغاء</button><button type="button" data-k="0">0</button><button type="button" class="pk2" data-k="b" aria-label="حذف">⌫</button>' +
        '<button type="button" class="pkc" data-k="ok" disabled>' + esc(o.okLabel || 'دخول') + '</button></div></div>';
      document.body.appendChild(ov); const prevOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
      let v = '', busy = false; const bx = ov.querySelector('.pinbx'), okb = ov.querySelector('.pkc');
      const dots = () => { ov.querySelector('.pind').innerHTML = Array.from({ length: max }, (_, k) => '<i' + (k < v.length ? ' class="on"' : '') + '></i>').join(''); okb.disabled = busy || v.length !== max; };
      dots();
      const err = m => { ov.querySelector('.pine').textContent = m || ''; };
      const close = r => { document.removeEventListener('keydown', kd, true); document.documentElement.style.overflow = prevOverflow; v = ''; ov.remove(); res(r); };
      const bad = m => { err(m); bx.classList.remove('shake'); void ov.offsetWidth; bx.classList.add('shake'); v = ''; busy = false; dots(); };
      async function submit() {
        if (v.length !== max || busy) return; busy = true; err(''); dots(); let r;
        try { r = await o.verify(v); } catch (e) { r = { ok: false, msg: e.message }; }
        if (r && r.ok) return close(true); bad((r && r.msg) || 'تعذّر الاستعلام.');
      }
      const key = k => {
        if (busy) return; if (k === 'x') return close(false);
        if (k === 'b') { v = v.slice(0, -1); dots(); err(''); return; }
        if (k === 'ok') return submit();
        if (/^\d$/.test(k) && v.length < max) { v += k; dots(); err(''); }
      };
      /* لوحة مفاتيح الجهاز (أندرويد/آيباد…): لمس النقاط يفتح لوحة الأرقام الأصلية، ويُقرأ الإدخال واللصق عبر حدث input (لا keydown الذي لا يصل من لوحات الجوال) */
      const inp = ov.querySelector('.pinin'), sync = () => { const d = AR2(inp.value).replace(/\D/g, '').slice(0, max); inp.value = ''; if (busy || !d) return; v = (v + d).slice(0, max); dots(); err(''); };
      inp.addEventListener('input', sync); inp.addEventListener('paste', () => setTimeout(sync, 0));
      ov.querySelector('.pind').addEventListener('click', () => { if (!busy) inp.focus(); });
      const kd = e => { if (e.key === 'Escape') return close(false); if (/^\d$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('b'); else if (e.key === 'Enter') { e.preventDefault(); key('ok'); } };
      let lastPtr = 0;
      ov.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('[data-k]'); if (b && e.pointerType !== 'mouse' && !b.disabled) { lastPtr = Date.now(); e.preventDefault(); key(b.dataset.k); } });
      ov.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-k]'); if (b) { if (Date.now() - lastPtr < 700) return; key(b.dataset.k); } else if (e.target === ov) close(false); });
      document.addEventListener('keydown', kd, true); const f = ov.querySelector('[data-k="1"]'); if (f) f.focus();
    });
  }
  return { pad };
})();
