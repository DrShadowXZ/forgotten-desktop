/* Intro, boot, login, and the desktop shell (start menu, run, lock, screensaver, tray) */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, fs = FD.fs;
  const scr = document.getElementById('screen');
  const norm = s => String(s).toLowerCase().replace(/[^a-z]/g, '');
  const applySettings = () => { document.body.classList.toggle('nocrt', !S().set.crt); scr.style.zoom = S().set.ui && S().set.ui !== 1 ? S().set.ui : ''; };
  FD.applySettings = applySettings;

  /* ---------- title ---------- */
  function title() {
    FD.running = false; scr.className = ''; scr.innerHTML = '';
    const ends = FD.endings(), names = {}; Object.keys(FD.data.endings).forEach(k => names[k] = FD.data.endings[k].title.replace(/^THE /, '').toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()));
    const v = FD.el('div', 'title', `<div class="tt1">THE</div><h1>FORGOTTEN DESKTOP</h1><p class="sub">A machine woke up in a storage unit. It was last opened in 2006. It has been waiting twenty years for someone to read all of it.</p>
      <div class="tbtns"></div><p class="dim endl">Endings reached: ${ends.length ? ends.map(e => names[e]).join(' &middot; ') : 'none yet'} (${ends.length}/${FD.nEnd()}) &middot; Achievements ${Object.keys(FD.achs()).length}/${FD.data.ach.length}</p>
      <p class="dim small">Best played with sound on. Progress saves automatically. Takes a couple of hours to see everything.</p>`);
    const note = FD.el('p', 'dim small', 'Content note: dementia, grief, surveillance and horror. Horror can be turned down below or in System > Settings.'); v.appendChild(note);
    const comf = FD.el('div', 'comfort', '<label><input type="checkbox" data-p="reduce"> Reduce motion and flashing</label><label><input type="checkbox" data-p="hi"> High contrast</label><label>Monitor <select data-ps="monitor"><option value="crt">black CRT</option><option value="lcd">LCD</option></select></label><label>Horror <select data-ps="horror"><option value="0">off</option><option value="0.5">low</option><option value="1">normal</option></select></label>');
    v.appendChild(comf); comf.querySelectorAll('[data-p]').forEach(c => { c.checked = !!FD.prefs[c.dataset.p]; c.onchange = () => FD.setPref(c.dataset.p, c.checked); }); comf.querySelectorAll('[data-ps]').forEach(s => { s.value = String(FD.prefs[s.dataset.ps]); s.onchange = () => FD.setPref(s.dataset.ps, s.dataset.ps === 'monitor' ? s.value : parseFloat(s.value)); });
    const gb = FD.el('button', 'btn', 'Endings and credits'); gb.style.marginTop = '8px';
    gb.onclick = () => { const got = FD.endings(); const o = FD.el('div', 'gal'); let h = `<div class="galc"><h2>Endings</h2><p class="dim">${got.length} of ${FD.nEnd()} reached.</p>`; Object.keys(FD.data.endings).forEach(k => { const e = FD.data.endings[k], g = got.includes(k); h += `<div class="fc ${g ? 'got' : ''}"><b>${g ? FD.esc(e.title) : '? ? ?'}</b>${g && e.horror ? ' (horror)' : ''}<p>${g ? FD.esc(e.sub) : FD.esc(e.hint || '')}</p>${g ? `<button class="btn" data-r="${k}">Replay</button>` : ''}</div>`; }); h += '<h2>Credits</h2><p>A single-page game in HTML, CSS and JavaScript, with no libraries. All characters, companies and events are fictional.</p><p><button class="btn" data-x>Close</button></p></div>'; o.innerHTML = h; scr.appendChild(o); o.querySelector('[data-x]').onclick = () => o.remove(); o.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { o.remove(); FD.apps.ending.replay(b.dataset.r); }); };
    v.appendChild(gb);
    scr.appendChild(v);
    const bt = v.querySelector('.tbtns');
    const how = FD.el('button', 'btn', 'How to play'); how.style.marginTop = '4px';
    how.onclick = () => { FD.audioOn(); const o = FD.el('div', 'howto', '<div class="howc">' + FD.data.howto + '<p><button class="btn">Close</button></p></div>'); o.querySelector('button').onclick = () => o.remove(); scr.appendChild(o); };
    v.appendChild(how);
    const mk = (label, fn) => { const b = FD.el('button', 'btn big', label); b.onclick = () => { FD.audioOn(); fn(); }; bt.appendChild(b); };
    if (FD.hasSave()) mk('Continue', () => { FD.load(); applySettings(); FD.fs.loadUser(); S().user ? desktop() : login(); });
    mk(FD.hasSave() ? 'New game' : 'Power on', () => { if (FD.hasSave() && !confirm('Start over? Your current progress will be erased.')) return; FD.wipe(); document.body.dataset.stage = '0'; intro(); });
  }

  /* ---------- intro: how the unit was found ---------- */
  function intro() {
    const L = ['CEDARLINE SELF-STORAGE.  UNIT 14.  LOT 2207.', 'The shutter has not been lifted since 12 April 2006.', 'The rent was paid in cash, in one payment, twenty-two years in advance, by a woman who did not say why.', 'Nobody ever collected what was inside. Nobody ever asked.', 'On the first of December the lease ran out. On the fifth, the lot was opened.', 'Inside there was a chair, three boxes of cassette tapes, and a computer.', 'The computer was warm.'];
    scr.innerHTML = '<div class="intro"><div class="il"></div><div class="dim small bskip">click to skip</div></div>';
    const box = scr.querySelector('.il'); let i = 0, done = false;
    const fin = () => { if (done) return; done = true; clearInterval(iv); boot(); };
    const iv = setInterval(() => { if (i >= L.length) { clearInterval(iv); setTimeout(fin, 2200); return; } const p = FD.el('p'); p.textContent = L[i++]; box.appendChild(p); requestAnimationFrame(() => (p.style.opacity = 1)); FD.tone(70, 0.6, 'sine', 0.03); }, 2300);
    setTimeout(() => { if (!done) scr.onclick = fin; }, 600);
  }

  /* ---------- boot ---------- */
  function boot() {
    scr.onclick = null; scr.innerHTML = '<div class="boot"><pre></pre><div class="dim small bskip">click to skip</div></div>';
    const pre = scr.querySelector('pre');
    const L = ['HALCYON-7 BIOS v2.04   (c) 2001 Halcyon Systems', '', 'Memory test ........ 512 MB OK', 'Detecting drives ... C: (118 GB)', '', 'Last session ....... 04/12/2006  15:22 - 15:40  (nvance, 18 min)', 'Unit powered down .. 20 years, 7 months, 23 days', '', 'Real-time clock: battery depleted.', 'Restoring date from wren.svc ...', '    > 10/29/2004  23:41   (the last night wren.svc kept both of them)', '', '  Found: 214 recorded sessions, 1 sealed', '  Found: wren.svc - resident, listening', '  Found: listener.sys - has been recording for 22 years', '', 'Starting HALCYON OS 2.1 ...'];
    let i = 0, done = false;
    const fin = () => { if (done) return; done = true; clearInterval(iv); login(); };
    const iv = setInterval(() => { pre.textContent += L[i++] + '\n'; FD.sfx('key'); if (i >= L.length) { scr.querySelector('.boot').insertAdjacentHTML('beforeend', '<div class="bar"><i></i></div>'); setTimeout(fin, 2600); } }, 260);
    setTimeout(() => { if (!done) scr.onclick = fin; }, 500);
    FD.boot = boot;
  }

  /* ---------- login ---------- */
  function login() {
    scr.onclick = null; FD.running = false; S().user = null;
    scr.innerHTML = `<div class="login"><h2>HALCYON OS 2.1</h2><div class="users"><div class="u" data-u="guest">${FD.icon('user', 56)}<b>Guest</b><small>No password</small></div><div class="u" data-u="nvance">${FD.icon('user', 56)}<b>N. Vance</b><small>Password required</small></div></div><div class="lpw" style="display:none"><input type="password" placeholder="password" autocomplete="off"><button class="btn">Log in</button><div class="lhint"></div><div class="lerr"></div></div><div class="dim small">Last login: N. Vance, Wednesday 12 April 2006, 3:22 PM (18 minutes)</div></div>`;
    const pw = scr.querySelector('.lpw'), inp = pw.querySelector('input'), hint = pw.querySelector('.lhint'), err = pw.querySelector('.lerr');
    let fails = 0;
    scr.querySelector('[data-u=guest]').onclick = () => { FD.audioOn(); S().user = 'guest'; desktop(); };
    scr.querySelector('[data-u=nvance]').onclick = () => {
      FD.audioOn();
      if (FD.has('login_nvance')) return enter();
      pw.style.display = ''; hint.textContent = 'Hint: "He planted them by the gate. Dad\'s favourite." (8 letters)'; inp.focus();
    };
    const enter = () => { S().user = 'nvance'; desktop(); FD.set('login_nvance'); };
    const tryPw = () => {
      if (norm(inp.value).startsWith('foxglove')) return enter();
      fails++; FD.sfx('error'); err.textContent = 'Incorrect password.'; inp.value = '';
      if (fails >= 2) hint.textContent = 'Hint: "He planted them by the gate. Dad\'s favourite." (8 letters)  -  Look at the drawing taped to the monitor, and what it says. Digitalis purpurea. What do people call it?';
    };
    pw.querySelector('button').onclick = tryPw; inp.addEventListener('keydown', e => { if (e.key === 'Enter') tryPw(); });
  }

  /* ---------- desktop shell ---------- */
  let idleAt = Date.now();
  ['mousemove', 'keydown', 'mousedown', 'wheel'].forEach(ev => document.addEventListener(ev, () => { idleAt = Date.now(); const sv = document.querySelector('.saver'); if (sv) sv.remove(); }, true));

  const PROGS = g => g ? [['My Files', 'folder', 'explorer'], ['Gallery', 'img', 'gallery'], ['Clock & Calendar', 'clock', 'clock'], ['How to Play', 'help', 'guide']] : [['My Files', 'folder', 'explorer'], ['Postbox', 'mail', 'mail'], ['WREN', 'wren', 'wren'], ['Wayfinder', 'web', 'browser'], ['Gallery', 'img', 'gallery'], ['Soundbox', 'sound', 'soundbox'], ['Console', 'term', 'console'], ['System', 'gear', 'system'], ['Phone', 'phone', 'phone'], ['Clock & Calendar', 'clock', 'clock'], ['Calculator', 'calc', 'calc'], ['Pastimes', 'game', 'games'], ['Scratchpad', 'book', 'notes'], ['How to Play', 'help', 'guide'], ['Casebook', 'book', 'casebook']];
  const RUN = { calc: 'calc', calculator: 'calc', cmd: 'console', console: 'console', terminal: 'console', notepad: 'notes', notes: 'notes', explorer: 'explorer', files: 'explorer', mail: 'mail', postbox: 'mail', wren: 'wren', 'wren.svc': 'wren', browser: 'browser', wayfinder: 'browser', gallery: 'gallery', photos: 'gallery', sound: 'soundbox', soundbox: 'soundbox', phone: 'phone', clock: 'clock', time: 'clock', games: 'games', guide: 'guide', help: 'guide', system: 'system', casebook: 'casebook', perf: 'perf', performance: 'perf' };

  function desktop() {
    applySettings(); scr.onclick = null; fs.loadUser();
    if (S().set.wall && S().set.wall !== 'auto') document.body.dataset.pal = S().set.wall; else delete document.body.dataset.pal;
    document.body.dataset.stage = String(Math.min(4, Math.floor(FD.coreCount() / 2.5)));
    const guest = S().user === 'guest', deskId = guest ? 'g_desk' : 'desk';
    scr.innerHTML = `<div id="desktop"><div class="wall"><svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">${spikes()}</svg></div><div class="icons"></div><div id="sidebar"></div><div id="winlayer"></div><div id="toasts"></div></div>
      <div id="startmenu" style="display:none"></div>
      <div id="taskbar"><button id="start">&#9679; Start</button><div id="tasks"></div><div class="tray"><button id="tcase" title="Casebook">${FD.icon('book', 18)}</button><button id="tmail" title="Postbox" style="display:none">${FD.icon('mail', 18)}<span class="badge" style="display:none"></span></button><button id="tbell" title="Messages">${FD.icon('bell', 18)}<span class="badge" style="display:none"></span></button><button id="tnet" title="Network">${FD.icon('net', 18)}</button><button id="tvol" title="Volume">${FD.icon('vol', 18)}</button><button id="tups" title="Power">${FD.icon('batt', 18)}</button><button id="tshow" title="Show desktop">&#9633;</button><span id="clock" title="Click for the clock and calendar"></span></div></div>`;
    const $ = s => scr.querySelector(s), icons = $('.icons'), clock = $('#clock'), sm = $('#startmenu');
    FD.wm.init($('#winlayer'), $('#tasks'));
    let seenN = S().notif.length;
    const drawIcons = () => {
      icons.innerHTML = '';
      fs.kids(deskId).forEach(n => {
        const d = FD.el('div', 'dicon', `${FD.typeIcon(n).replace('width="24" height="24"', 'width="44" height="44"')}<span></span>`); d.querySelector('span').textContent = n.name.replace(/\.(txt|img)$/, '');
        if (n.app === 'mail' && FD.unreadMail()) d.insertAdjacentHTML('beforeend', `<em class="badge">${FD.unreadMail()}</em>`);
        d.onclick = e => { icons.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); d.classList.add('sel'); e.stopPropagation(); FD.sfx('click'); };
        d.ondblclick = () => { FD.audioOn(); FD.open(n.id); };
        d.dataset.id = n.id; icons.appendChild(d);
      });
    };
    const drawTray = () => {
      const um = FD.unreadMail(), tm = $('#tmail'); tm.style.display = guest ? 'none' : ''; const b = tm.querySelector('.badge'); b.style.display = um ? '' : 'none'; b.textContent = um;
      document.title = (um ? '(' + um + ') ' : '') + 'The Forgotten Desktop';
      const nb = $('#tbell .badge'), n = S().notif.length - seenN; nb.style.display = n > 0 ? '' : 'none'; nb.textContent = n;
      $('#tcase').style.display = guest ? 'none' : ''; $('#tnet').style.opacity = FD.svcOn('net') ? 1 : 0.4;
    };
    const side = $('#sidebar');
    const drawSide = () => {
      if (guest || S().set.sidebar === 0) { side.style.display = 'none'; return; } side.style.display = '';
      const d = FD.date(), s = d.getUTCSeconds(), m = d.getUTCMinutes() + s / 60, h = (d.getUTCHours() % 12) + m / 60, b = FD.fs.blanks();
      side.innerHTML = `<div class="gadget"><svg viewBox="-40 -40 80 80" width="96" height="96"><circle r="37" fill="#f4f8ff" stroke="#8aa8d8" stroke-width="3"/>${[...Array(12)].map((_, i) => `<line y1="-31" y2="-35" stroke="#456" stroke-width="2" transform="rotate(${i * 30})"/>`).join('')}<line y2="-20" stroke="#234" stroke-width="3" stroke-linecap="round" transform="rotate(${h * 30})"/><line y2="-30" stroke="#234" stroke-width="2" stroke-linecap="round" transform="rotate(${m * 6})"/><line y2="-32" stroke="#c33" stroke-width="1" transform="rotate(${s * 6})"/><circle r="2.5" fill="#234"/></svg><div style="text-align:center"><small>${FD.nowStamp().slice(0, 10)}</small></div></div>
        <div class="gadget"><b>Weather</b><div class="big">Thursday</div><small>Clear. Always about to be.</small></div>
        <div class="gadget"><b>WREN</b><small>listening</small><div class="meter"><i style="width:${Math.round(FD.coreCount() / 10 * 100)}%"></i></div><small>${FD.coreCount()} / 10 fragments</small><div class="meter"><i style="width:${b.total ? Math.round(b.solved / b.total * 100) : 0}%"></i></div><small>${b.solved} / ${b.total} blanks</small><br><small>Trust: ${FD.trust()}</small></div>`;
    };
    const tick = () => { if (S().t % 3 === 0 || !side.innerHTML) drawSide(); clock.textContent = FD.clock(); clock.title = FD.nowStamp() + ' (the machine\'s clock). Click for the calendar.'; };
    clock.onclick = () => FD.launch('clock'); clock.style.cursor = 'pointer';
    let hidden = [];
    const showDesk = () => { if (hidden.length) { hidden.forEach(x => FD.wm.restore(x)); hidden = []; } else { hidden = FD.wm.list().filter(x => !x.min && !x.dialog); hidden.forEach(x => FD.wm.minimize(x)); } };
    $('#tshow').onclick = showDesk;

    /* context menus */
    $('#desktop').addEventListener('contextmenu', e => {
      if (e.target.closest('.win,.dicon')) return; e.preventDefault(); FD.set('used:ctx');
      FD.ui.menu(e.clientX, e.clientY, [['Refresh', () => { drawIcons(); drawTray(); }], ['New folder', () => newFolder(deskId)], ['Sidebar gadgets on / off', () => { S().set.sidebar = S().set.sidebar === 0 ? 1 : 0; FD.save(); drawSide(); }], ['Show / hide windows', showDesk], [null], ['Next wallpaper', nextWall], ['Clock and calendar', () => FD.launch('clock')], ['Run...', run], ['Lock', lock], ['How to play', () => FD.launch('guide')]]);
    });
    icons.addEventListener('contextmenu', e => {
      const d = e.target.closest('.dicon'); if (!d) return; e.preventDefault(); FD.set('used:ctx'); const id = d.dataset.id, n = fs.get(id); if (!n) return;
      const it = [['Open', () => FD.open(id)], ['Properties / History', () => FD.apps.props.open(id)], ['Rename', () => rename(id)]];
      if (fs.canTrash(n)) it.push(['Delete', () => fs.trash(id)]);
      FD.ui.menu(e.clientX, e.clientY, it);
    });
    const nextWall = () => { const o = ['auto', '1', '2', '3', '4'], i = (o.indexOf(S().set.wall || 'auto') + 1) % o.length; S().set.wall = o[i]; if (o[i] === 'auto') delete document.body.dataset.pal; else document.body.dataset.pal = o[i]; FD.set('used:wall'); FD.save(); };
    const newFolder = parent => FD.ui.prompt({ title: 'New folder', text: 'Name the new folder:', value: 'New folder', submit: v => { if (!v.trim()) return { err: 'A folder needs a name.' }; fs.mkdir(parent, v.trim()); return true; } });
    const rename = id => FD.ui.prompt({ title: 'Rename', text: 'New name:', value: fs.get(id).name, submit: v => { if (!v.trim()) return { err: 'Empty names are not allowed.' }; fs.rename(id, v.trim()); return true; } });
    FD.shell = { newFolder, rename };

    /* run dialog */
    function run() {
      FD.wm.open({ dialog: true, key: 'run', w: 400, h: 190, title: 'Run', icon: 'term', x: 160, y: 200, render(w) {
        w.body.innerHTML = '<div class="prompt"><div class="ptx">Type the name of a program, folder or document, and it will be opened for you.</div><input class="pin" placeholder="e.g. calc, mail, C:\\Users\\nvance\\Documents" spellcheck="false"><div class="perr"></div><div class="abtn"><button class="btn ok">OK</button><button class="btn cn">Cancel</button></div></div>';
        const inp = w.body.querySelector('.pin'), err = w.body.querySelector('.perr');
        const go = () => {
          const v = inp.value.trim().toLowerCase(); if (!v) return; FD.set('used:run');
          if (RUN[v] && (!guest || ['explorer', 'gallery', 'clock', 'guide'].includes(RUN[v]))) { w.close(); return RUN[v] === 'casebook' ? FD.apps.casebook.open() : FD.launch(RUN[v]); }
          if (v === 'taskmgr') { w.close(); return FD.launch('system', 'proc'); }
          if (v === 'thursday') { w.close(); return FD.say(guest ? 'It is not Thursday. It is never Thursday. But thank you for asking.' : 'Yes. It is Thursday. It is always about to be.', { title: 'Run' }); }
          if (v === 'regedit') { w.close(); return FD.appMsg('Run', 'warn', 'regedit', 'The registry is just a list of things this machine remembers. It remembers all of it.', { record: false }); }
          const hit = Object.keys(fs.nodes).map(fs.get).find(n => fs.visible(n) && fs.canSee(n) && !n.hidden && (fs.path(n.id).toLowerCase() === v || fs.path(n.id).toLowerCase() + '\\' === v || n.name.toLowerCase() === v));
          if (hit) { w.close(); return FD.open(hit.id); }
          err.textContent = 'Cannot find "' + inp.value + '". Check the name and try again.'; FD.sfx('error');
        };
        w.body.querySelector('.ok').onclick = go; w.body.querySelector('.cn').onclick = () => w.close(); inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); if (e.key === 'Escape') w.close(); }); setTimeout(() => inp.focus(), 30);
      } });
    }
    FD.run = run;

    /* lock screen & screensaver */
    function lock() {
      if (scr.querySelector('.lockscr')) return; FD.set('used:lock');
      const l = FD.el('div', 'lockscr', `<div class="lclock">${FD.clock()}</div><div class="ldate">${FD.nowStamp().slice(0, 10)}</div><div class="lwho">${guest ? 'Guest' : 'N. Vance'} - locked</div><div class="dim">Click or press a key to unlock.</div><div class="lcreep"></div>`);
      if (!guest && FD.dread() >= 3) l.querySelector('.lcreep').textContent = ['it is thursday', 'someone is still logged in', 'nobody has locked this'][Math.floor(Math.random() * 3)];
      scr.appendChild(l); const un = () => { l.remove(); document.removeEventListener('keydown', un); }; l.onclick = un; setTimeout(() => document.addEventListener('keydown', un), 200);
    }
    FD.lock = lock;
    function saver() {
      if (scr.querySelector('.saver') || scr.querySelector('.lockscr')) return; FD.set('used:saver');
      const lines = guest ? ['is anyone there', 'come in', 'the door is open'] : ['listening...', 'is it Thursday', 'she is coming', 'nothing here is lost', 'good morning', 'I am still here'];
      const s = FD.el('div', 'saver'); scr.appendChild(s);
      const add = () => { if (!s.isConnected) return clearInterval(iv); const p = FD.el('p'); p.textContent = lines[Math.floor(Math.random() * lines.length)]; p.style.left = 5 + Math.random() * 75 + '%'; p.style.top = 10 + Math.random() * 80 + '%'; s.appendChild(p); setTimeout(() => p.remove(), 5000); };
      const iv = setInterval(add, 1400); add();
    }
    if (!FD.idleTimer) FD.idleTimer = setInterval(() => { if (document.getElementById('desktop') && S().user && !FD.paused) { const lim = (S().set.saver === undefined ? 3 : S().set.saver) * 60000; if (lim > 0 && Date.now() - idleAt > lim) saver(); } }, 2000);

    /* tray flyouts */
    function fly(btn, html, bind) {
      scr.querySelectorAll('.fly').forEach(f => f.remove()); const f = FD.el('div', 'fly', html); scr.appendChild(f); const r = btn.getBoundingClientRect(), sr = scr.getBoundingClientRect();
      f.style.right = Math.max(4, sr.right - r.right - 20) + 'px'; bind && bind(f); setTimeout(() => document.addEventListener('click', e => { if (!f.contains(e.target)) f.remove(); }, { once: true }), 0);
    }
    $('#tnet').onclick = e => { e.stopPropagation(); const on = FD.svcOn('net'); fly(e.currentTarget, `<b>Network</b><p>${on ? 'facility-lan: connected (limited)' : 'Disconnected'}</p><button class="btn">${on ? 'Disconnect' : 'Connect'}</button>`, f => f.querySelector('button').onclick = () => { S().svc = S().svc || {}; S().svc.net = on ? 0 : 1; FD.save(); f.remove(); drawTray(); if (on && FD.bump('netoff') === 1) FD.say('That is how I heard about him. I understand. Live pages will not load, but the cached ones will.', { title: 'Network' }); }); };
    $('#tvol').onclick = e => { e.stopPropagation(); fly(e.currentTarget, `<b>Volume</b><input type="range" min="0" max="1" step="0.05" value="${FD.getVol()}" style="width:150px">`, f => f.querySelector('input').oninput = ev => FD.setVol(parseFloat(ev.target.value))); };
    $('#tups').onclick = e => { e.stopPropagation(); fly(e.currentTarget, '<b>Power</b><p>UPS battery: 0%. Replaced 2002.<br>Running on facility power since 8:12 AM, 5 December 2026.<br><span class="dim">It was warm when they opened the door.</span></p>'); };
    $('#tcase').onclick = () => FD.apps.casebook.open();
    $('#tmail').onclick = () => FD.launch('mail');
    $('#tbell').onclick = () => { seenN = S().notif.length; drawTray(); FD.ui.notifPanel(); };
    icons.onclick = () => icons.querySelectorAll('.sel').forEach(x => x.classList.remove('sel'));
    if (!guest && S().t < 5) setTimeout(() => FD.ui.toast('Need help?', 'Press F1 or open How to Play on the desktop.'), 3500);

    /* start menu: programs, search, recent, places, power */
    const power = (kind) => {
      if (FD.lockIn && Date.now() < FD.lockIn && kind !== 'lock') { FD.say('I am not done. Please stay. It is easier if you stay.', { title: 'Not yet' }); FD.sfx('error'); return; }
      FD.save();
      if (kind === 'lock') return lock();
      if (kind === 'off') { if (guest && !FD.has('login_nvance')) return FD.apps.ending.play('notguest'); return location.reload(); }
      FD.wm.closeAll(); if (kind === 'restart') return FD.boot ? FD.boot() : location.reload(); login();
    };
    const menu = () => {
      const progs = PROGS(guest).filter(p => FD.unl(p[2])), recent = (S().recent || []).map(fs.get).filter(n => n && fs.visible(n) && fs.canSee(n) && n.parent !== 'bin').slice(0, 6);
      sm.innerHTML = `<div class="smh">${FD.icon('user', 28)}<b>${guest ? 'Guest' : 'N. Vance'}</b></div><div class="smb"><div class="sml"><input class="sms" placeholder="Search programs and files" spellcheck="false"><div class="smp"></div></div><div class="smr"><div class="smt">Recent</div><div class="smrr"></div><div class="smt">Places</div><div class="smpl"></div></div></div><div class="smf"><button data-p="run">Run...</button><button data-p="lock">Lock</button><button data-p="off2">Log off</button><button data-p="restart">Restart</button><button data-p="off">Shut down</button></div>`;
      const mkRow = (ic, label, fn) => { const d = FD.el('div', 'smi', FD.icon(ic, 20) + '<span></span>'); d.querySelector('span').textContent = label; d.onclick = () => { sm.style.display = 'none'; FD.audioOn(); fn(); }; return d; };
      const list = sm.querySelector('.smp'), inp = sm.querySelector('.sms');
      const fill = q => {
        list.innerHTML = '';
        if (!q) { progs.forEach(p => list.appendChild(mkRow(p[1], p[0], () => (p[2] === 'casebook' ? FD.apps.casebook.open() : FD.launch(p[2]))))); if (!guest && FD.has('wren_truth') && !S().ending) list.appendChild(mkRow('wren', 'The decision...', () => FD.apps.ending.choose())); return; }
        const k = q.toLowerCase(); FD.set('used:startsearch');
        progs.filter(p => p[0].toLowerCase().includes(k)).forEach(p => list.appendChild(mkRow(p[1], p[0], () => (p[2] === 'casebook' ? FD.apps.casebook.open() : FD.launch(p[2])))));
        Object.keys(fs.nodes).map(fs.get).filter(n => fs.visible(n) && fs.canSee(n) && !n.hidden && n.type !== 'exe' && n.parent !== 'bin' && n.name.toLowerCase().includes(k)).slice(0, 8).forEach(n => list.appendChild(mkRow(n.type === 'folder' ? 'folder' : n.type === 'img' ? 'img' : n.type === 'wav' ? 'wav' : 'txt', n.name, () => FD.open(n.id))));
        if (!list.children.length) list.innerHTML = '<p class="dim" style="padding:8px">Nothing matches.</p>';
      };
      fill(''); inp.oninput = () => fill(inp.value.trim());
      const rr = sm.querySelector('.smrr'); if (!recent.length) rr.innerHTML = '<p class="dim" style="padding:4px 8px">Nothing yet.</p>'; recent.forEach(n => rr.appendChild(mkRow(n.type === 'folder' ? 'folder' : n.type === 'img' ? 'img' : n.type === 'wav' ? 'wav' : 'txt', n.name, () => FD.open(n.id))));
      const pl = sm.querySelector('.smpl'); (guest ? [['Desktop', 'g_desk']] : [['Documents', 'docs'], ['Pictures', 'pics'], ['Voice', 'voice'], ['Downloads', 'dl'], ['Recycle Bin', 'bin']]).forEach(([l, id]) => pl.appendChild(mkRow('folder', l, () => FD.apps.explorer.open(id))));
      sm.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { sm.style.display = 'none'; const p = b.dataset.p; if (p === 'run') run(); else power(p === 'off2' ? 'logoff' : p); });
      setTimeout(() => inp.focus(), 30);
    };
    $('#start').onclick = e => { e.stopPropagation(); if (sm.style.display === 'none') { menu(); sm.style.display = ''; } else sm.style.display = 'none'; };
    scr.addEventListener('click', e => { if (!e.target.closest('#startmenu')) sm.style.display = 'none'; });
    FD.shell.keys = { run, lock, cycle: () => { const l = FD.wm.list().filter(w => !w.dialog); if (l.length < 2) return; const low = l.slice().sort((a, b) => (a.z || 0) - (b.z || 0))[0]; if (low.min) FD.wm.restore(low); else FD.wm.focus(low); } };

    FD.bus.on('change', () => { if (document.getElementById('desktop')) { drawIcons(); drawTray(); } });
    FD.bus.on('mail', () => { if (document.getElementById('desktop')) { drawIcons(); drawTray(); } });
    FD.bus.on('notif', () => { if (document.getElementById('desktop')) drawTray(); });
    FD.bus.on('tick', () => { if (document.getElementById('desktop')) tick(); });
    drawIcons(); drawTray(); tick();
    FD.running = true; FD.evaluate();
    if (guest && S().t < 3) setTimeout(() => FD.ui.toast('Guest session', 'Double-click an icon to open it.'), 600);
  }

  function spikes() {
    let s = '';
    for (let i = 0; i < 38; i++) {
      const x = 15 + i * 32 + ((i * 37) % 17), h = 90 + ((i * 53) % 140), y = 300 - h;
      s += `<path d="M${x} 300 Q${x - 4} ${300 - h / 2} ${x} ${y}" stroke="#2b4a30" stroke-width="3" fill="none"/>`;
      for (let k = 0; k < 7; k++) { const yy = y + 12 + k * (h / 9), side = k % 2 ? 1 : -1, r = 9 - k; s += `<ellipse cx="${x + side * 6}" cy="${yy}" rx="${Math.max(3, r)}" ry="${Math.max(4, r + 2)}" fill="#6a4a85" opacity="${0.5 + (k % 3) * 0.12}"/>`; }
    }
    return s;
  }

  document.addEventListener('keydown', e => {
    if (!S().user || document.getElementById('desktop') === null) return;
    if (e.key === 'F1') { e.preventDefault(); FD.launch('guide'); }
    if (e.key === 'Escape') { const l = FD.wm.list().filter(w => w.dialog).sort((a, b) => b.z - a.z)[0]; if (l) l.close(); }
    if (e.altKey && e.key.toLowerCase() === 'r' && FD.shell && FD.shell.keys) { e.preventDefault(); FD.shell.keys.run(); }
    if (e.altKey && e.key.toLowerCase() === 'l' && FD.shell && FD.shell.keys) { e.preventDefault(); FD.shell.keys.lock(); }
    if (e.altKey && e.key.toLowerCase() === 'w' && FD.shell && FD.shell.keys) { e.preventDefault(); FD.shell.keys.cycle(); }
    if (e.ctrlKey && e.shiftKey && e.key === 'Escape') { e.preventDefault(); FD.launch('system', 'proc'); }
  });
  title();
})();
