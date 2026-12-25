// Caption uploader for YouTube Studio. Runs from https://studio.youtube.com/robots.txt.
// Each cycle works for at most MAX_MS, then stops cleanly so the page can be reloaded.
(() => {
  const C = window.__C = {};
  C.RAW = 'https://raw.githubusercontent.com/mrodavis/beoc-digital-portal/captions-srt/captions/';
  C.MAX_MS = 11 * 60 * 1000;
  C.sleep = ms => new Promise(r => setTimeout(r, ms));
  C.fresh = () => { document.getElementById('__capframe')?.remove(); const f = document.createElement('iframe'); f.id = '__capframe'; f.style.cssText = 'position:fixed;left:0;top:0;width:1300px;height:850px;z-index:99999;background:#fff;border:2px solid red'; document.body.appendChild(f); C.f = f; return f; };
  C.btn = (d, label) => [...d.querySelectorAll('ytcp-button, button')].find(b => b.offsetParent && b.innerText.trim() === label);
  C.waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { let r = null; try { r = fn(); } catch (e) {} if (r) return r; await C.sleep(400); } return null; };
  C.dialogs = (d) => [...d.querySelectorAll('ytcp-dialog, tp-yt-paper-dialog')].filter(x => x.offsetParent && x.innerText.trim()).map(x => x.innerText.replace(/\s+/g, ' ').slice(0, 50)).join(' | ');
  C.load = async (vid) => {
    const f = C.fresh(); f.src = '/video/' + vid + '/translations'; let stable = 0;
    for (let i = 0; i < 45; i++) {
      await C.sleep(1000); const d = f.contentDocument; const t = d?.body?.innerText || '';
      if (/Upload manual/.test(t)) { await C.sleep(2500); return d; }
      if (/Set language/.test(t)) { stable++; if (stable >= 5) return d; } else stable = 0;
    }
    return null;
  };
  C.published = (d) => C.waitFor(() => /subtitles published|Changes saved/i.test(d.body.innerText), 20000);
  C.setLang = async (d) => {
    for (let a = 0; a < 3; a++) {
      const tr = await C.waitFor(() => { const t = d.querySelector('ytcp-form-language-input ytcp-dropdown-trigger'); return t && t.offsetParent ? t : null; }, 8000);
      if (!tr) return C.btn(d, 'Upload manual') ? 'OK' : 'NOSETLANG';
      if (tr.innerText.trim() !== 'English (United States)') {
        tr.click();
        const it = await C.waitFor(() => d.querySelector('tp-yt-paper-item[test-id="en-US"]'), 6000);
        if (!it) { await C.sleep(1500); continue; }
        await C.sleep(700); it.scrollIntoView({ block: 'center' }); await C.sleep(500); it.click();
        if (!(await C.waitFor(() => tr.innerText.trim() === 'English (United States)', 4000))) { await C.sleep(1000); continue; }
      }
      // Leave the channel-wide default language as it is.
      const cb = [...d.querySelectorAll('ytcp-checkbox-lit')].find(x => x.offsetParent && /default for my channel/i.test((x.closest('div') || x).innerText));
      if (cb && cb.querySelector('[aria-checked]')?.getAttribute('aria-checked') === 'true') { (cb.querySelector('[role=checkbox]') || cb).click(); await C.sleep(500); }
      const c = await C.waitFor(() => { const b = C.btn(d, 'Confirm'); return b && b.getAttribute('aria-disabled') !== 'true' && !b.hasAttribute('disabled') ? b : null; }, 5000);
      if (!c) continue;
      c.click();
      if (await C.waitFor(() => C.btn(d, 'Upload manual'), 20000)) { await C.sleep(1500); return 'OK'; }
    }
    return 'NOLANG';
  };
  // Open the editor; publish only if it shows our caption text.
  C.publishExisting = async (d, probe) => {
    const es = await C.waitFor(() => C.btn(d, 'Edit subtitles'), 8000); if (!es) return false;
    es.click();
    const p = await C.waitFor(() => { const b = C.btn(d, 'Publish'); return b && d.body.innerText.includes(probe) ? b : null; }, 25000); if (!p) return false;
    await C.sleep(800); p.click();
    return !!(await C.published(d));
  };
  C.one = async (code, vid, retry) => {
    const txt = await (await fetch(C.RAW + code + '.srt')).text();
    const probe = txt.split('\n')[2].split(' ').slice(0, 3).join(' ');
    let d = await C.load(vid); if (!d) return 'NOLOAD';
    if (!C.btn(d, 'Upload manual')) { const s = await C.setLang(d); if (s !== 'OK') return s; }
    else if (!/Video language: English/.test(d.body.innerText)) return 'OTHERLANG!';
    if (retry) { if (await C.publishExisting(d, probe)) return 'OK'; d = await C.load(vid); if (!d) return 'NOLOAD'; }
    const W = C.f.contentWindow;
    let dlg = null;
    for (let k = 0; k < 3 && !dlg; k++) { const ub = C.btn(d, 'Upload manual'); if (ub) ub.click(); dlg = await C.waitFor(() => [...d.querySelectorAll('ytcp-dialog')].find(x => x.offsetParent && /Select subtitles file type/.test(x.innerText)), 12000); }
    if (!dlg) return 'NODLG';
    const r = [...dlg.querySelectorAll('tp-yt-paper-radio-button')].find(x => x.getAttribute('name') === 'with-timing'); if (r && r.getAttribute('aria-checked') !== 'true') r.click(); await C.sleep(300);
    [...dlg.querySelectorAll('ytcp-button, button')].find(b => b.innerText.trim() === 'Continue').click();
    const inp = await C.waitFor(() => d.querySelector('ytve-captions-editor-upload-dialog input#captions-file-loader'), 10000);
    if (!inp) return 'NOINPUT';
    const file = new W.File([txt], code + '.srt', { type: 'application/x-subrip' });
    const dt = new W.DataTransfer(); dt.items.add(file); inp.files = dt.files; inp.dispatchEvent(new W.Event('change', { bubbles: true }));
    await C.waitFor(() => /subtitles uploaded/i.test(d.body.innerText), 15000);
    await C.sleep(1500);
    d = await C.load(vid); if (!d) return 'NORELOAD';
    return (await C.publishExisting(d, probe)) ? 'OK' : 'NOPUBLISH';
  };
  C.run = async () => {
    const LS = '__capStatus'; const start = Date.now();
    window.__capDone = false; window.__capTrace = []; window.__capStart = start;
    const list = await (await fetch(C.RAW + '_list.json?x=' + Date.now())).json();
    for (const [code, vid] of list) {
      if (window.__capStop || Date.now() - start > C.MAX_MS) break;
      const status = JSON.parse(localStorage.getItem(LS) || '{}');
      if (status[code]) continue; // done, or set aside for a later pass
      const t0 = Date.now(); let s = '';
      for (let tries = 1; tries <= 2; tries++) {
        try { s = await C.one(code, vid, tries > 1); } catch (e) { s = 'ERR ' + e.message; }
        window.__capTrace.push(code + ':' + s + ':' + Math.round((Date.now() - t0) / 1000));
        if (s === 'OK' || s.endsWith('!')) break;
        await C.sleep(2000);
      }
      status[code] = s; localStorage.setItem(LS, JSON.stringify(status));
    }
    document.getElementById('__capframe')?.remove();
    window.__capDone = true;
  };
  window.__capStop = false;
  C.run();
})();
