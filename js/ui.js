/* UI kit: icons, window manager, alerts, toasts, prompts, notifications */
(function () {
  'use strict';
  const FD = window.FD;
  const S = () => FD.state;
  FD.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  FD.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };

  /* ---------- icons ---------- */
  const I = {
    folder: '<path d="M2 8a2 2 0 012-2h8l3 3h13a2 2 0 012 2v3H2z" fill="url(#gFolderB)" stroke="#8a6410" stroke-width="1"/><path d="M2 13h28v13a2 2 0 01-2 2H4a2 2 0 01-2-2z" fill="url(#gFolder)" stroke="#9a6f12" stroke-width="1"/><path d="M3 14h26v4C20 20 11 20 3 18z" fill="url(#gl)"/>',
    txt: '<path d="M7 2h14l6 6v20a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2z" fill="url(#gPaper)" stroke="#6b7a90" stroke-width="1"/><path d="M21 2v6h6" fill="#cfd8e6" stroke="#6b7a90" stroke-width="1"/><path d="M9 13h14M9 17h14M9 21h14M9 25h9" stroke="#5b86c7" stroke-width="1.6"/><path d="M6 3h8L6 12z" fill="#fff" opacity=".6"/>',
    img: '<rect x="3" y="5" width="26" height="22" rx="2" fill="#fff" stroke="#667" stroke-width="1"/><rect x="5" y="7" width="22" height="18" fill="url(#gSky)"/><circle cx="21" cy="12" r="3" fill="#ffe27a"/><path d="M5 25l7-8 5 5 4-4 6 7z" fill="url(#gGreen)"/><path d="M5 7h22v6C19 15 11 15 5 12z" fill="url(#gl)"/>',
    wav: '<rect x="3" y="4" width="26" height="24" rx="4" fill="url(#gBlue)" stroke="#1c3c78" stroke-width="1"/><path d="M8 14h4l5-4v12l-5-4H8z" fill="#fff"/><path d="M20 12c2 2 2 6 0 8M23 9c4 4 4 10 0 14" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M4 5h24v8C20 15 11 15 4 12z" fill="url(#gl)"/>',
    lock: '<path d="M10 14v-4a6 6 0 0112 0v4" fill="none" stroke="#9aa3b2" stroke-width="3"/><rect x="6" y="14" width="20" height="15" rx="3" fill="url(#gAmber)" stroke="#8a5a00" stroke-width="1"/><circle cx="16" cy="21" r="2.2" fill="#6a4300"/><path d="M7 15h18v4C19 21 13 21 7 19z" fill="url(#gl)"/>',
    vault: '<rect x="3" y="4" width="26" height="24" rx="3" fill="url(#gSteel)" stroke="#2a323f" stroke-width="1"/><circle cx="16" cy="16" r="7" fill="url(#gSteelD)" stroke="#2a323f"/><path d="M16 11v10M11 16h10" stroke="#e8eef8" stroke-width="2"/><path d="M4 5h24v6C20 13 11 13 4 10z" fill="url(#gl)"/>',
    mail: '<rect x="2" y="7" width="28" height="19" rx="2" fill="url(#gPaper)" stroke="#4a6a9a" stroke-width="1"/><path d="M2 8l14 11L30 8" fill="none" stroke="#4a6a9a" stroke-width="1.4"/><path d="M3 8h26l-13 9z" fill="url(#gl)" opacity=".7"/>',
    wren: '<circle cx="16" cy="16" r="14" fill="url(#gTeal)" stroke="#0d3a3a" stroke-width="1.2"/><path d="M8 19c2-6 8-9 15-5l-4 1.5 4 3.5-6-1-4 5z" fill="#ffc35a" stroke="#8a5a10" stroke-width=".8"/><circle cx="21" cy="14" r="1.2" fill="#000"/><ellipse cx="16" cy="8" rx="10" ry="5" fill="url(#gl)"/>',
    web: '<circle cx="16" cy="16" r="14" fill="url(#gBlue)" stroke="#1c3c78" stroke-width="1.2"/><path d="M8 10c3-2 5 0 6 2s-3 3-2 6-4 2-5-1-3-5 1-7zM19 20c3-1 6 1 5 4-2 2-5 2-6-1z" fill="url(#gGreen)"/><ellipse cx="16" cy="8" rx="10" ry="5.5" fill="url(#gl)"/>',
    sound: '<rect x="3" y="7" width="26" height="19" rx="3" fill="url(#gSteel)" stroke="#2a323f"/><circle cx="10" cy="17" r="5" fill="#222" stroke="#aaa"/><circle cx="22" cy="17" r="5" fill="#222" stroke="#aaa"/><circle cx="10" cy="17" r="1.8" fill="#ddd"/><circle cx="22" cy="17" r="1.8" fill="#ddd"/><rect x="12" y="9" width="8" height="3" fill="#9fe0c8"/><path d="M4 8h24v5C20 15 11 15 4 13z" fill="url(#gl)"/>',
    term: '<rect x="2" y="5" width="28" height="22" rx="3" fill="#10161a" stroke="#6a7686" stroke-width="1.2"/><rect x="2" y="5" width="28" height="5" rx="3" fill="url(#gSteel)"/><path d="M7 15l5 4-5 4M14 24h9" fill="none" stroke="#7CFF9B" stroke-width="2"/><path d="M3 10h26v6C20 18 11 18 3 15z" fill="url(#gl)" opacity=".5"/>',
    gear: '<path d="M16 3l2.5 3 3.8-.9 1.2 3.7 3.7 1.2-.9 3.8 3 2.5-3 2.5.9 3.8-3.7 1.2-1.2 3.7-3.8-.9L16 29l-2.5-3-3.8.9-1.2-3.7-3.7-1.2.9-3.8-3-2.5 3-2.5-.9-3.8 3.7-1.2 1.2-3.7 3.8.9z" fill="url(#gSteel)" stroke="#2a323f"/><circle cx="16" cy="16" r="5" fill="#eef3fa" stroke="#2a323f"/><path d="M6 8c6-4 14-4 20 0" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>',
    book: '<path d="M5 4h18a4 4 0 014 4v20H9a4 4 0 01-4-4z" fill="url(#gRed)" stroke="#5a1414"/><path d="M9 4v20" stroke="#5a1414"/><path d="M13 10h10M13 14h10" stroke="#ffe6e6" stroke-width="1.6"/><path d="M6 5h20v6C19 13 12 13 6 11z" fill="url(#gl)"/>',
    bin: '<path d="M7 9h18l-1.5 19a2 2 0 01-2 2h-11a2 2 0 01-2-2z" fill="url(#gBlue2)" stroke="#2c4f7a"/><path d="M5 9h22" stroke="#2c4f7a" stroke-width="2.4"/><path d="M12 9V5h8v4" fill="none" stroke="#2c4f7a" stroke-width="2"/><path d="M12 14v11M16 14v11M20 14v11" stroke="#fff" opacity=".7"/><path d="M8 10h16v5C19 17 13 17 8 15z" fill="url(#gl)"/>',
    comp: '<rect x="3" y="4" width="26" height="18" rx="2" fill="url(#gSteel)" stroke="#2a323f"/><rect x="5" y="6" width="22" height="14" fill="url(#gSky)"/><rect x="12" y="23" width="8" height="3" fill="#8a94a4"/><rect x="8" y="26" width="16" height="2.5" rx="1" fill="#6a7484"/>',
    user: '<circle cx="16" cy="16" r="14" fill="url(#gBlue)" stroke="#1c3c78" stroke-width="1.2"/><circle cx="16" cy="12" r="5" fill="#f1d3b8" stroke="#8a6a50"/><path d="M6 27c1-7 5-9 10-9s9 2 10 9c-3 3-6 4-10 4s-7-1-10-4z" fill="#fff"/><ellipse cx="16" cy="7" rx="10" ry="5" fill="url(#gl)"/>',
    bell: '<path d="M7 22V14a9 9 0 0118 0v8l3 3H4z" fill="url(#gAmber)" stroke="#7a5000"/><circle cx="16" cy="27" r="2.4" fill="#7a5000"/><path d="M9 12c1-5 6-7 10-5" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>',
    game: '<rect x="2" y="8" width="28" height="17" rx="7" fill="url(#gBlue)" stroke="#1c3c78"/><path d="M9 12v8M5 16h8" stroke="#fff" stroke-width="2.4"/><circle cx="22" cy="14" r="2.2" fill="#ffd36a"/><circle cx="26" cy="18" r="2.2" fill="#ff7a6a"/><path d="M4 9h24v5C20 16 11 16 4 14z" fill="url(#gl)"/>',
    clock: '<circle cx="16" cy="16" r="14" fill="url(#gPaper)" stroke="#334" stroke-width="2"/><path d="M16 7v9l6 4" fill="none" stroke="#223" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="1.6" fill="#b9382a"/><ellipse cx="16" cy="8" rx="10" ry="5" fill="url(#gl)"/>',
    calc: '<rect x="5" y="2" width="22" height="28" rx="3" fill="url(#gSteel)" stroke="#2a323f"/><rect x="8" y="5" width="16" height="7" rx="1" fill="#a9ecd4" stroke="#2a5a4a"/><g fill="#e8eef8" stroke="#445"><rect x="8" y="15" width="4" height="4"/><rect x="14" y="15" width="4" height="4"/><rect x="20" y="15" width="4" height="4"/><rect x="8" y="21" width="4" height="4"/><rect x="14" y="21" width="4" height="4"/><rect x="20" y="21" width="4" height="7" fill="#f0b45a"/></g>',
    phone: '<rect x="7" y="2" width="18" height="28" rx="4" fill="url(#gSteel)" stroke="#2a323f"/><rect x="9" y="5" width="14" height="9" rx="1" fill="#a9ecd4" stroke="#2a5a4a"/><g fill="#e8eef8"><circle cx="12" cy="19" r="1.6"/><circle cx="16" cy="19" r="1.6"/><circle cx="20" cy="19" r="1.6"/><circle cx="12" cy="24" r="1.6"/><circle cx="16" cy="24" r="1.6"/><circle cx="20" cy="24" r="1.6"/></g>',
    help: '<circle cx="16" cy="16" r="14" fill="url(#gBlue)" stroke="#1c3c78" stroke-width="1.2"/><path d="M11.5 12.5a4.5 4.5 0 119 0c0 3.2-4.5 3.4-4.5 6.5M16 23v2.4" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><ellipse cx="16" cy="8" rx="10" ry="5" fill="url(#gl)"/>',
    warn: '<path d="M16 3l14 25H2z" fill="url(#gAmber)" stroke="#7a5000" stroke-width="1.4" stroke-linejoin="round"/><path d="M16 12v8M16 23v2.4" stroke="#222" stroke-width="2.6" stroke-linecap="round"/><path d="M9 20L16 7l4 7C16 14 12 16 9 20z" fill="url(#gl)" opacity=".7"/>',
    net: '<path d="M4 12a17 17 0 0124 0M8 17a11 11 0 0116 0M12 22a5 5 0 018 0" fill="none" stroke="#dfe8f5" stroke-width="3"/><circle cx="16" cy="26" r="2.4" fill="#dfe8f5"/>',
    vol: '<path d="M4 12h6l7-6v20l-7-6H4z" fill="#dfe8f5"/><path d="M21 11c3 3 3 7 0 10M24 8c5 5 5 11 0 16" fill="none" stroke="#dfe8f5" stroke-width="2.4"/>',
    batt: '<rect x="3" y="10" width="22" height="12" rx="2" fill="none" stroke="#dfe8f5" stroke-width="2.4"/><rect x="26" y="13" width="3" height="6" fill="#dfe8f5"/><rect x="6" y="13" width="3" height="6" fill="#e66"/>'
  };
  FD.icon = (n, s = 24) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 32 32" stroke-linejoin="round">${I[n] || I.txt}</svg>`;
  FD.typeIcon = node => FD.icon(node.lock && !S().unlocked[node.id] ? 'lock' : ({ folder: 'folder', txt: 'txt', csv: 'txt', img: 'img', wav: 'wav', vault: 'vault', exe: node.ico || 'gear', bin: 'bin' }[node.type] || 'txt'));

  /* ---------- window manager ---------- */
  const wm = FD.wm;
  let z = 20, list = [], layer = null, tasks = null, cascade = 0;
  wm.init = (l, t) => { layer = l; tasks = t; list = []; cascade = 0; };
  wm.list = () => list;
  wm.closeAll = () => { list.slice().forEach(w => w.close(true)); };
  wm.byKey = k => list.find(w => w.key === k);

  wm.open = function (o) {
    if (o.key) { const ex = list.find(w => w.key === o.key); if (ex) { if (ex.min) wm.restore(ex); wm.focus(ex); if (o.reuse) o.reuse(ex); return ex; } }
    const LW = layer.clientWidth, LH = layer.clientHeight;
    const w = { key: o.key, app: o.app, title: o.title, icon: o.icon, min: false, max: false, dialog: !!o.dialog, hs: {} };
    const el = FD.el('div', 'win' + (o.cls ? ' ' + o.cls : ''));
    const W = Math.min(o.w || 640, LW - 8), H = Math.min(o.h || 420, LH - 8);
    let x = o.x, y = o.y;
    if (x === undefined) { x = 50 + (cascade % 7) * 28; y = 24 + (cascade % 7) * 26; cascade++; }
    x = Math.max(0, Math.min(x, LW - W)); y = Math.max(0, Math.min(y, LH - H));
    el.style.cssText = `left:${x}px;top:${y}px;width:${W}px;height:${H}px`;
    el.innerHTML = `<div class="tb"><span class="ti">${FD.icon(o.icon || 'txt', 16)}</span><span class="tt"></span>${o.dialog ? '' : '<button class="mn" title="Minimize">–</button><button class="mx" title="Maximize">□</button>'}<button class="cl" title="Close">✕</button></div><div class="wb"></div>${o.dialog || o.fixed ? '' : '<div class="rz"></div>'}`;
    w.el = el; w.body = el.querySelector('.wb'); w.titleEl = el.querySelector('.tt');
    w.titleEl.textContent = o.title || '';
    w.setTitle = t => { w.title = t; w.titleEl.textContent = t; if (w.tbtn) w.tbtn.querySelector('span').textContent = t; };
    w.on = (e, fn) => { w.hs[e] = fn; };
    w.close = (force) => { if (!force && !w.dialog && FD.lockWin && Date.now() < FD.lockWin) { FD.sfx('error'); FD.ui.toast('The window will not close', 'It would like you to stay.'); return; } if (!force && w.hs.close && w.hs.close() === false) return; list = list.filter(x => x !== w); el.remove(); if (w.tbtn) w.tbtn.remove(); FD.bus.emit('wm'); const top = list.filter(x => !x.min).sort((a, b) => b.z - a.z)[0]; if (top) wm.focus(top); };
    w.focus = () => wm.focus(w);
    layer.appendChild(el); list.push(w); wm.focus(w);
    if (!o.dialog || o.task) {
      const b = FD.el('button', 'tbtn', `${FD.icon(o.icon || 'txt', 16)}<span></span>`);
      b.querySelector('span').textContent = o.title || '';
      b.onclick = () => { if (w.min) { wm.restore(w); } else if (w.z === maxZ()) { wm.minimize(w); } else wm.focus(w); };
      tasks.appendChild(b); w.tbtn = b;
    }
    el.addEventListener('pointerdown', () => wm.focus(w), true);
    const tb = el.querySelector('.tb');
    tb.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || w.max) return;
      const sx = e.clientX, sy = e.clientY, ox = el.offsetLeft, oy = el.offsetTop; tb.setPointerCapture(e.pointerId); if (w.snap && w.prevS) { el.style.width = w.prevS[2]; el.style.height = w.prevS[3]; w.snap = 0; }
      const mv = ev => { el.style.left = Math.max(-W + 80, Math.min(ox + ev.clientX - sx, layer.clientWidth - 60)) + 'px'; el.style.top = Math.max(0, Math.min(oy + ev.clientY - sy, layer.clientHeight - 30)) + 'px'; };
      const up = ev => { tb.removeEventListener('pointermove', mv); tb.removeEventListener('pointerup', up); if (o.dialog) return; const r = layer.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, LW2 = layer.clientWidth, LH2 = layer.clientHeight; if (y < 3) { wm.maximize(w); } else if (x < 6 || x > LW2 - 6) { if (!w.max && !w.snap) w.prevS = [el.style.left, el.style.top, el.style.width, el.style.height]; el.style.left = x < 6 ? '0px' : LW2 / 2 + 'px'; el.style.top = '0px'; el.style.width = LW2 / 2 + 'px'; el.style.height = LH2 + 'px'; w.snap = 1; FD.set && FD.set('used:snap'); } };
      tb.addEventListener('pointermove', mv); tb.addEventListener('pointerup', up);
    });
    tb.addEventListener('dblclick', e => { if (!e.target.closest('button') && !o.dialog) wm.maximize(w); });
    el.querySelector('.cl').onclick = () => w.close();
    const mn = el.querySelector('.mn'), mx = el.querySelector('.mx'); if (mn) mn.onclick = () => wm.minimize(w); if (mx) mx.onclick = () => wm.maximize(w);
    const rz = el.querySelector('.rz');
    if (rz) rz.addEventListener('pointerdown', e => {
      e.preventDefault(); rz.setPointerCapture(e.pointerId); const sx = e.clientX, sy = e.clientY, ow = el.offsetWidth, oh = el.offsetHeight;
      const mv = ev => { el.style.width = Math.max(300, ow + ev.clientX - sx) + 'px'; el.style.height = Math.max(180, oh + ev.clientY - sy) + 'px'; if (w.hs.resize) w.hs.resize(); };
      const up = () => { rz.removeEventListener('pointermove', mv); rz.removeEventListener('pointerup', up); };
      rz.addEventListener('pointermove', mv); rz.addEventListener('pointerup', up);
    });
    if (LW < 700 && !o.dialog) wm.maximize(w);
    if (o.render) o.render(w);
    FD.bus.emit('wm');
    return w;
  };
  const maxZ = () => list.reduce((m, w) => (w.min ? m : Math.max(m, w.z || 0)), 0);
  wm.focus = w => { w.z = ++z; w.el.style.zIndex = w.z; list.forEach(x => { x.el.classList.toggle('active', x === w); if (x.tbtn) x.tbtn.classList.toggle('active', x === w); }); if (w.hs.focus) w.hs.focus(); };
  wm.minimize = w => { w.min = true; w.el.style.display = 'none'; if (w.tbtn) w.tbtn.classList.remove('active'); const t = list.filter(x => !x.min).sort((a, b) => b.z - a.z)[0]; if (t) wm.focus(t); };
  wm.restore = w => { w.min = false; w.el.style.display = ''; wm.focus(w); };
  wm.maximize = w => {
    if (w.dialog) return;
    if (!w.max) { w.prev = [w.el.style.left, w.el.style.top, w.el.style.width, w.el.style.height]; w.el.classList.add('maxed'); w.max = true; }
    else { w.el.classList.remove('maxed'); [w.el.style.left, w.el.style.top, w.el.style.width, w.el.style.height] = w.prev; w.max = false; }
    if (w.hs.resize) w.hs.resize();
  };

  /* ---------- toasts ---------- */
  FD.ui.toast = (title, text) => {
    const host = document.getElementById('toasts'); if (!host) return;
    const t = FD.el('div', 'toast', `<b>${FD.esc(title)}</b><div>${FD.esc(text || '')}</div>`);
    host.appendChild(t); setTimeout(() => t.classList.add('out'), 4200); setTimeout(() => t.remove(), 4800);
  };

  /* ---------- alerts (apps leaving messages) ---------- */
  FD.ui.alert = function (o) {
    FD.sfx(o.sound || 'alert');
    if (o.record !== false) { S().notif.push({ t: S().t, from: o.from || 'System', title: o.title || '', text: o.text, app: o.app || null, file: o.file || null }); FD.bus.emit('notif'); FD.save(); }
    const w = wm.open({
      dialog: true, w: 380, h: 190 + Math.min(160, Math.floor(o.text.length / 2.2)), title: `${o.from || 'System'}${o.title ? ' — ' + o.title : ''}`, icon: o.icon || 'warn', cls: o.cls || '',
      x: 220 + Math.floor(Math.random() * 160), y: 80 + Math.floor(Math.random() * 90),
      render(w) {
        w.body.innerHTML = `<div class="alert"><div class="aic">${FD.icon(o.icon || 'warn', 40)}</div><div class="atx"></div></div><div class="abtn"></div>`;
        w.body.querySelector('.atx').textContent = o.text;
        const bt = w.body.querySelector('.abtn');
        (o.buttons || [{ label: 'OK' }]).forEach(b => { const x = FD.el('button', 'btn', FD.esc(b.label)); x.onclick = () => { w.close(); if (b.fn) b.fn(); }; bt.appendChild(x); });
      },
    });
    if (o.glitch) FD.glitch();
    return w;
  };

  /* WREN speaks: queued so messages never stack */
  const q = []; let nextAt = 0, pumping = false;
  FD.say = (text, o = {}) => { q.push({ text, o }); pump(); };
  function pump() {
    if (pumping || !q.length) return; pumping = true;
    const wait = Math.max(0, nextAt - Date.now());
    setTimeout(() => {
      pumping = false; const m = q.shift(); if (!m) return;
      if (FD.garble && FD.dread && FD.dread() >= 3 && FD.prefs.horror > 0) m.text = FD.garble(m.text);
      nextAt = Date.now() + 5000;
      S().wlog.push({ w: 'W', text: m.text }); FD.bus.emit('wlog');
      const btn = [{ label: 'OK' }];
      if (m.o.open) btn.unshift({ label: m.o.openLabel || 'Open', fn: m.o.open });
      FD.ui.alert({ from: 'WREN', title: m.o.title || '', text: m.text, icon: 'wren', buttons: btn, glitch: m.o.glitch, cls: 'wrenmsg', app: 'wren' });
      pump();
    }, wait);
  }
  FD.appMsg = (app, icon, title, text, o = {}) => FD.ui.alert(Object.assign({ from: app, icon, title, text }, o));

  /* ---------- prompt ---------- */
  FD.ui.prompt = function (o) {
    wm.open({
      dialog: true, w: 380, h: 230, title: o.title || 'Locked', icon: 'lock', x: 260, y: 120,
      render(w) {
        w.body.innerHTML = `<div class="prompt"><div class="ptx"></div><input type="${o.secret ? 'password' : 'text'}" class="pin" autocomplete="off" spellcheck="false" placeholder="${FD.esc(o.placeholder || '')}"><div class="perr"></div><div class="phint"></div><div class="abtn"><button class="btn ok">OK</button><button class="btn cn">Cancel</button></div></div>`;
        w.body.querySelector('.ptx').textContent = o.text || '';
        const inp = w.body.querySelector('.pin'), err = w.body.querySelector('.perr'), hint = w.body.querySelector('.phint'); inp.value = o.value || '';
        const go = () => { const r = o.submit(inp.value); if (r === true) { w.close(); return; } err.textContent = r && r.err ? r.err : 'Incorrect.'; hint.textContent = r && r.hint ? r.hint : ''; inp.select(); FD.sfx('error'); };
        w.body.querySelector('.ok').onclick = go; w.body.querySelector('.cn').onclick = () => w.close();
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); if (e.key === 'Escape') w.close(); });
        setTimeout(() => inp.focus(), 30);
      },
    });
  };

  /* ---------- context menu ---------- */
  FD.ui.menu = (x, y, items) => {
    const scr = document.getElementById('screen'); document.querySelectorAll('.ctx').forEach(m => m.remove());
    const r = scr.getBoundingClientRect(), m = FD.el('div', 'ctx');
    items.forEach(([l, fn]) => { if (!l) { m.appendChild(FD.el('hr')); return; } const d = FD.el('div', 'ctxi', FD.esc(l)); d.onclick = e => { e.stopPropagation(); m.remove(); fn(); }; m.appendChild(d); });
    scr.appendChild(m); m.style.left = Math.min(x - r.left, r.width - 190) + 'px'; m.style.top = Math.min(y - r.top, r.height - 40 - items.length * 28) + 'px';
    setTimeout(() => document.addEventListener('click', () => m.remove(), { once: true }), 0);
  };

  /* ---------- notification panel ---------- */
  FD.ui.notifPanel = () => {
    wm.open({
      key: 'notif', w: 400, h: 400, title: 'Messages from your computer', icon: 'bell', render(w) {
        const draw = () => {
          const n = S().notif.slice().reverse();
          w.body.innerHTML = '<div class="npanel"></div>';
          const box = w.body.firstChild;
          if (!n.length) box.innerHTML = '<p class="dim">Nothing has spoken to you yet.</p>';
          n.forEach(m => { const d = FD.el('div', 'nitem'); d.innerHTML = `<div class="nh"><b>${FD.esc(m.from)}</b> ${m.title ? '· ' + FD.esc(m.title) : ''}<span>${FD.stamp(FD.date(m.t))}</span></div><div class="nt"></div>`; d.querySelector('.nt').textContent = m.text; box.appendChild(d); });
        };
        draw(); const off = FD.bus.on('notif', draw); w.on('close', () => { off(); });
      },
    });
  };
})();
