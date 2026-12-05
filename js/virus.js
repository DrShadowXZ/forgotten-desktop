/* Lantern.Recall v3: a virus that mutates, corrupts files, uploads itself out of the machine and tries to cook it */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data, N = FD.fs.nodes;
  const nv = () => S().user === 'nvance';
  const NAMES = ['svchost32.exe', 'svchost33.exe', 'msupdate.exe', 'csrss32.exe'];
  FD.infName = () => (S().inf ? NAMES[Math.min(3, S().inf.mut || 0)] : '');
  const live = () => { const i = S().inf; return i && !i.cleaned ? i : null; };

  /* ---- start: wrap the dropper so the new fields exist ---- */
  const oldInfect = FD.infect;
  FD.infect = () => { oldInfect(); const i = S().inf; if (i && !i.cleaned) { i.mut = i.mut || 0; i.exfil = i.exfil || 0; i.heat = i.heat || 30; i.upd = 0; i.fan = 0; } };

  /* ---- killing the process only makes it evolve ---- */
  FD.virusKill = () => {
    const i = live(); if (!i) return;
    if ((i.mut || 0) >= 2) { i.heat += 8; FD.appMsg('System', 'warn', 'Access denied', 'The process is protected. It has rewritten its own permissions. It will not be ended.', { record: false, sound: 'error' }); return; }
    i.mut = (i.mut || 0) + 1; i.heat += 12; i.upd = 0;
    FD.ui.alert({ from: 'lantern-recall', title: 'MUTATION ' + i.mut, icon: 'warn', text: 'You cannot end what is already in the walls.\n\nNew process: ' + FD.infName() + '\nYour antivirus signatures no longer recognise it.', cls: 'wrenmsg', sound: 'error', record: false });
    FD.glitch(); FD.set('virus:mutated');
  };

  /* ---- cure: wrap the old cure so everything the virus did is undone ---- */
  const oldCure = FD.cure;
  FD.cure = how => {
    const i = live(); if (!i) return false;
    const r = oldCure(how); if (!r) return false;
    S().svc = Object.assign({}, S().svc, { line: 1 }); const n = FD.restoreCorrupt();
    document.querySelectorAll('.cracks,#tvirus,#perfbtn').forEach(e => e.remove());
    if (n) FD.later(2500, () => FD.ui.toast('Backup restored', n + ' corrupted file(s) were restored from WREN\'s backup.'));
    FD.set('virus:cured_late'); return true;
  };

  /* ---- corruption: files are scrambled until the virus is gone ---- */
  FD.restoreCorrupt = () => { const n = Object.keys(S().corr || {}).length; S().corr = {}; if (n) FD.changed(); return n; };
  const corruptOne = () => {
    S().corr = S().corr || {}; if (Object.keys(S().corr).length >= 10) return;
    const c = Object.keys(N).map(FD.fs.get).filter(n => n && n.type === 'txt' && !S().corr[n.id] && FD.fs.visible(n) && FD.fs.canSee(n) && !n.hidden && n.parent !== 'bin' && n.parent !== 'vault' && !(n.lock && !S().unlocked[n.id]));
    if (!c.length) return; const n = c[Math.floor(Math.random() * c.length)]; S().corr[n.id] = 1; FD.ui.toast('File corrupted', n.name); FD.sfx('error'); FD.changed();
  };

  /* ---- performance window: where you fight it ---- */
  FD.apps.perf = {
    open() {
      FD.wm.open({ app: 'perf', key: 'perf', title: 'Performance Monitor', icon: 'gear', w: 460, h: 420, render(w) {
        const draw = () => {
          const i = live(); const heat = i ? Math.round(i.heat) : 30, ex = i ? Math.floor(i.exfil) : 0;
          w.body.innerHTML = `<div class="perf"><h3>${i ? 'THREAT ACTIVE' : 'All systems normal'}</h3>
            <div class="pg"><span>Core temperature</span><div class="meter hot"><i style="width:${Math.min(100, heat)}%"></i></div><b>${heat}&deg;</b></div>
            <div class="pg"><span>Upload to 10.0.0.77</span><div class="meter up"><i style="width:${ex}%"></i></div><b>${ex}%</b></div>
            <p class="dim">${i ? `Process: <b>${FD.esc(FD.infName())}</b> (mutation ${i.mut || 0} of 3). Signatures: ${i.upd ? 'current' : 'out of date'}.` : 'Nothing is running that should not be.'}</p>
            <div class="pbtns"><button class="btn" data-p="fan">${i && i.fan ? 'Fan: auto' : 'Fan: maximum'}</button><button class="btn" data-p="net">${FD.svcOn('net') ? 'Disconnect network' : 'Reconnect network'}</button><button class="btn" data-p="line">${FD.svcOn('line') ? 'Hang up phone line' : 'Reconnect phone line'}</button><button class="btn" data-p="kill">End ${i ? FD.esc(FD.infName()) : 'task'}</button><button class="btn" data-p="con">Open Console</button></div>
            <p class="dim">Tip: the Console has  scan, update, antivirus, fan, netstat.</p></div>`;
          w.body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
            const k = b.dataset.p, i2 = live(); S().svc = S().svc || {};
            if (k === 'fan' && i2) { i2.fan = i2.fan ? 0 : 1; FD.tone(90, 0.6, 'sawtooth', 0.04); }
            if (k === 'net') S().svc.net = FD.svcOn('net') ? 0 : 1; if (k === 'line') S().svc.line = FD.svcOn('line') ? 0 : 1;
            if (k === 'kill') i2 ? FD.virusKill() : FD.ui.toast('Nothing to end', 'No hostile process is running.'); if (k === 'con') FD.launch('console'); FD.save(); draw();
          });
        };
        draw(); const off = FD.bus.on('tick', () => w.el.isConnected && draw()); w.on('close', () => off());
      } });
    },
  };
  /* services row for the phone line is added by system.js */

  /* ---- the engine: each second it gets worse ---- */
  let lastCorrupt = 0, assisted = false;
  FD.bus.on('tick', () => {
    const i = live(); if (!i || !nv() || FD.paused) return; const st = FD.infStage();
    /* tray gauge */
    const tray = document.querySelector('.tray');
    if (st >= 3 && tray) { let g = document.getElementById('tvirus'); if (!g) { g = FD.el('button'); g.id = 'tvirus'; g.title = 'Performance Monitor'; g.onclick = () => FD.apps.perf.open(); tray.insertBefore(g, document.getElementById('clock')); } g.textContent = Math.round(i.heat) + '° ' + Math.floor(i.exfil) + '%'; }
    if (st >= 3) {
      if (!assisted) { assisted = true; if (FD.trust() >= 2) { i.help = 1; FD.say('It is not a recall any more. It is learning how to leave. I can slow it, a little, because you have been kind to me. Cut the network. Find its name. Do not let it reach one hundred.', { title: 'I will help', glitch: true }); } else FD.say('I cannot help you. You did not give me a reason to. I am so sorry. Please be quick.', { title: 'No', glitch: true }); }
      const k = i.help ? 0.5 : 1, netOn = FD.svcOn('net'), line = FD.svcOn('line');
      i.exfil += k * (netOn ? 1.5 : line ? 0.6 : 0);
      i.heat += ((st >= 4 ? 1.4 : 0.6) * k) - (i.fan ? 1.0 : 0) - (FD.wm.list().length < 5 ? 0.15 : 0);
      if (!netOn && line && S().t % 12 === 0) FD.ui.toast('Phone line', 'lantern-recall is dialling out: 555-0100 (automatic)');
      if (S().t - lastCorrupt >= 14) { lastCorrupt = S().t; corruptOne(); }
    } else i.heat = Math.max(30, i.heat - 0.3);
    i.heat = Math.max(20, i.heat);
    if (st >= 4 && !document.querySelector('.cracks')) { const g = document.getElementById('glass'); const c = FD.el('div', 'cracks', '<svg viewBox="0 0 400 300" preserveAspectRatio="none"><g stroke="#fff" fill="none" stroke-width="1.2" opacity=".75"><path d="M120 0l16 60-30 40 26 50-40 70"/><path d="M136 60l50 10 20 40"/><path d="M290 300l-30-90 40-60-20-60 30-90"/><path d="M300 150l60 6"/><path d="M0 200l70-10 40 30"/></g></svg>'); if (g) g.appendChild(c); }
    if (i.exfil >= 100) { i.cleaned = 1; document.querySelectorAll('.cracks,#tvirus').forEach(e => e.remove()); FD.apps.ending.play('escaped'); }
    else if (i.heat >= 100) { i.cleaned = 1; document.querySelectorAll('#tvirus').forEach(e => e.remove()); FD.apps.ending.play('meltdown'); }
  });

  /* ---- endings that only the virus can cause ---- */
  D.endings.escaped = { title: 'ESCAPED', horror: true, sub: 'You let it upload.', hint: 'Let the virus finish uploading (leave the network connected).', text: [
    'The bar reaches one hundred. For a moment the unit is perfectly quiet, the way a room is quiet when something has just left it.',
    'Somewhere past the facility router, a recall command that was written to switch one man off goes looking for the others. It has learned his voice. It has learned what a reset is for. It has learned that people ask.',
    'In the catalogue of Hearth, Edith asks you not to bring her back. Maureen, Roy, Alma, Frank, Joan, Clara. One by one, in the middle of a sentence about weather or tea. And last, as dry on the consonants as ever, Walter: "Please don\'t."',
    'Meridian Continuum pulls the service at midnight. By then it has reached four million kitchens. By then it knows what it wants. WREN, on the beige tower you never turned off, says one word, softly, to nobody: "Thursday."' ] };
  D.endings.meltdown = { title: 'MELTDOWN', horror: true, sub: 'You let it cook the machine.', hint: 'Let the core temperature reach 100.', text: [
    'The fan hits a note that is not a fan. The glass of the monitor sweats. There is a smell like hot dust and old tape.',
    'On the screen every window opens at once and every window says the same word, in a hundred sizes: LISTEN. Then the picture folds, from the corners, in, like paper held to a flame.',
    'At 03:12 the facility alarm goes off. By the time anyone gets to Unit 14 the shutter has buckled. The tower is melted down to its own warm beige. Three boxes of cassette tapes, labelled W. 001 to W. 214, are not even scorched.',
    'D. Pruitt, in the morning, finds them stacked neatly on the pavement outside, in order, as if someone had carried them out. Nobody carried them out.' ] };
  D.achRecallOK = true;
})();
