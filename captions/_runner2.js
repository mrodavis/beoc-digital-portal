// Caption uploader for YouTube Studio, two phases. Runs from https://studio.youtube.com/robots.txt.
// Phase 1 uploads a batch of caption files as drafts. Phase 2 publishes drafts uploaded earlier.
// Each round stops after MAX_MS so the page can be reloaded to free memory.
(() => {
  const C = window.__C = {};
  C.RAW = 'https://raw.githubusercontent.com/mrodavis/beoc-digital-portal/captions-srt/captions/';
  C.MAX_MS = 11 * 60 * 1000; C.BATCH = 10; C.LS = '__capStatus';
  C.sleep = ms => new Promise(r => setTimeout(r, ms));
  C.get = () => JSON.parse(localStorage.getItem(C.LS) || '{}');
  C.set = (code, s) => { const st = C.get(); st[code] = s; localStorage.setItem(C.LS, JSON.stringify(st)); };
  C.fresh = () => { document.getElementById('__capframe')?.remove(); const f = document.createElement('iframe'); f.id = '__capframe'; f.style.cssText = 'position:fixed;left:0;top:0;width:1300px;height:850px;z-index:99999;background:#fff;border:2px solid red'; document.body.appendChild(f); C.f = f; return f; };
  C.btn = (d, label) => [...d.querySelectorAll('ytcp-button, button')].find(b => b.offsetParent && b.innerText.trim() === label);
  C.waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { let r = null; try { r = fn(); } catch (e) {} if (r) return r; await C.sleep(400); } return null; };
  C.load = async (vid) => {
    const f = C.fresh(); f.src = '/video/' + vid + '/translations'; let stable = 0;
    for (let i = 0; i < 45; i++) {
      await C.sleep(1000); const d = f.contentDocument; const t = d?.body?.innerText || '';
      if (/Upload manual/.test(t)) { await C.sleep(2500); return d; }
      if (/Set language/.test(t)) { stable++; if (stable >= 5) return d; } else stable = 0;
    }
    return null;
  };
  C.srt = async (code) => { const txt = await (await fetch(C.RAW + code + '.srt')).text(); return { txt, probe: txt.split('\n')[2].split(' ').slice(0, 3).join(' ') }; };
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
  // Phase 1: set the language and upload the caption file as a draft.
  C.upload = async (code, vid) => {
    const { txt } = await C.srt(code);
    const d = await C.load(vid); if (!d) return 'NOLOAD';
    if (!C.btn(d, 'Upload manual')) { const s = await C.setLang(d); if (s !== 'OK') return s; }
    else if (!/Video language: English/.test(d.body.innerText)) return 'OTHERLANG';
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
    return 'UP';
  };
  // Phase 2: open the editor and publish, only if it shows our caption text.
  C.publish = async (code, vid) => {
    const { probe } = await C.srt(code);
    const d = await C.load(vid); if (!d) return 'NOLOAD';
    const es = await C.waitFor(() => C.btn(d, 'Edit subtitles'), 10000); if (!es) return 'NOEDIT';
    es.click();
    const p = await C.waitFor(() => { const b = C.btn(d, 'Publish'); return b && d.body.innerText.includes(probe) ? b : null; }, 30000);
    if (!p) return 'NOPUB';
    await C.sleep(800); p.click();
    return (await C.waitFor(() => /subtitles published|Changes saved/i.test(d.body.innerText), 25000)) ? 'OK' : 'NOTOAST';
  };
  C.run = async () => {
    const start = Date.now(); const out = () => Date.now() - start > C.MAX_MS || window.__capStop;
    window.__capDone = false; window.__capTrace = []; window.__capStart = start;
    const list = await (await fetch(C.RAW + '_list.json?x=' + Date.now())).json();
    const ids = Object.fromEntries(list);
    while (!out()) {
      const st = C.get();
      // Phase 1: a batch of videos with no status yet.
      const batch = list.filter(([c]) => !st[c]).slice(0, C.BATCH);
      for (const [code, vid] of batch) {
        if (out()) break;
        const t0 = Date.now(); let s; try { s = await C.upload(code, vid); } catch (e) { s = 'ERR' ; }
        C.set(code, s === 'UP' ? 'UP:0' : 'F1:' + s);
        window.__capTrace.push(code + ' up ' + s + ' ' + Math.round((Date.now() - t0) / 1000) + 's');
      }
      // Phase 2: publish drafts (up to 4 attempts each across rounds).
      const st2 = C.get();
      const pend = Object.entries(st2).filter(([c, s]) => /^UP:[0-3]$/.test(s)).map(([c, s]) => [c, +s.split(':')[1]]);
      for (const [code, n] of pend) {
        if (out()) break;
        const t0 = Date.now(); let s; try { s = await C.publish(code, ids[code]); } catch (e) { s = 'ERR'; }
        C.set(code, s === 'OK' ? 'OK' : 'UP:' + (n + 1));
        window.__capTrace.push(code + ' pub ' + s + ' ' + Math.round((Date.now() - t0) / 1000) + 's');
      }
      if (!batch.length && !pend.length) break;
    }
    document.getElementById('__capframe')?.remove();
    window.__capDone = true;
  };
  window.__capStop = false;
  C.run();
})();
