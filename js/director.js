/* The director: authored horror set-pieces, in order, with silence before each one.
   Rules the game teaches, then uses against you. */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data, N = FD.fs.nodes;
  const nv = () => S().user === 'nvance';
  const ok = () => FD.prefs.horror > 0 && !FD.paused && FD.running && nv() && !document.querySelector('.endscreen');
  const full = () => FD.prefs.horror >= 1, still = () => !FD.prefs.reduce;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const glass = () => document.getElementById('glass');
  const dread = () => (FD.dread ? FD.dread() : 0);

  /* ---------------- audio tools ---------------- */
  FD.hush = sec => { FD.hushUntil = Date.now() + sec * 1000; };
  let nb = null;
  const noise = c => { if (!nb) { nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return nb; };
  FD.breathe = (pan, n) => {
    const c = FD.audioOn && FD.audioOn(); if (!c || !FD.prefs.ambient || !S().set.sound) return; const v = FD.vol === undefined ? 1 : FD.vol;
    for (let i = 0; i < n; i++) {
      const t = c.currentTime + i * 2.6, s = c.createBufferSource(); s.buffer = noise(c); const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 650; bp.Q.value = 0.9; const g = c.createGain(); const p = c.createStereoPanner ? c.createStereoPanner() : null; if (p) p.pan.value = pan;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5 * v, t + 1.0); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2); s.connect(bp); bp.connect(g); g.connect(p || c.destination); if (p) p.connect(c.destination); s.start(t); s.stop(t + 2.4);
    }
  };
  const sting = () => { FD.hushUntil = 0; FD.tone(52, 0.9, 'sawtooth', 0.22); FD.tone(1180, 0.3, 'square', 0.1, 0.03); FD.tone(1790, 0.25, 'sawtooth', 0.07, 0.06); };
  const knockSfx = (n, pan) => {
    const c = FD.audioOn && FD.audioOn(); if (!c || !S().set.sound) return; const v = FD.vol === undefined ? 1 : FD.vol, p = c.createStereoPanner ? c.createStereoPanner() : null; if (p) { p.pan.value = pan || 0; p.connect(c.destination); }
    for (let i = 0; i < n; i++) { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * 0.85; o.type = 'sine'; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.13); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(1.0 * v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); o.connect(g); g.connect(p || c.destination); o.start(t); o.stop(t + 0.25); }
  };

  /* ---------------- 1. THE CALL ---------------- */
  async function phoneCall() {
    FD.hush(4); await wait(4200); if (!ok()) return;
    let tries = 0;
    const ring = () => {
      tries++; let iv = null, answered = false;
      FD.wm.open({ dialog: true, w: 350, h: 220, title: 'Incoming call', icon: 'phone', x: 250, y: 120, render(w) {
        w.body.innerHTML = `<div class="prompt" style="text-align:center"><div class="ptx"><b style="font-size:16px">Aunt Ines (Fairwater)</b><br>555-0163<br><small class="dim">${tries >= 3 ? 'Answered by wren.svc' : 'ringing ...'}</small></div><div class="callbox"></div><div class="abtn"><button class="btn ok" style="background:#5fa86a;color:#fff">Answer</button><button class="btn cn" style="background:#c0503a;color:#fff">Decline</button></div></div>`;
        const ringOnce = () => { FD.tone(440, 0.22, 'sine', 0.1, 0, 480); FD.tone(440, 0.22, 'sine', 0.1, 0.35, 480); }; ringOnce(); iv = setInterval(() => { if (w.el.isConnected && !answered) ringOnce(); }, 2800);
        const box = w.body.querySelector('.callbox'), btn = w.body.querySelector('.abtn');
        const answer = async () => {
          answered = true; clearInterval(iv); btn.style.display = 'none'; FD.hush(40); FD.breathe(0, 3);
          const L = [['[ the line opens. Breathing, very close to the receiver. ]', null], ['...', null], ['Nora?', 'WALTER'], ["No. No, you're not Nora. She doesn't hold her breath like that.", 'WALTER'], ['Is she there? ... Don\'t turn around.', 'WALTER'], ['I only wanted to say the gate is open. You should not have listened to all of it.', 'WALTER'], ['[ the line goes dead ]', null]];
          for (const [t, who] of L) { if (!w.el.isConnected) return; const p = FD.el('p'); p.textContent = t; box.appendChild(p); if (who) FD.speak(t, who); await wait(2600); }
          FD.glitch(); sting(); await wait(1500); w.close(true); FD.set('call:ines');
        };
        w.body.querySelector('.ok').onclick = answer; w.body.querySelector('.cn').onclick = () => { clearInterval(iv); w.close(true); if (tries < 3) setTimeout(() => ok() && ring(), 22000); };
        if (tries >= 3) setTimeout(() => !answered && answer(), 5000);
      } }).on('close', () => clearInterval(iv));
    };
    ring();
  }

  /* ---------------- 2. THE CAMERA: it moves when you do not look ---------------- */
  function drawCam(cx, W, H, d, t, locked) {
    cx.fillStyle = '#04070a'; cx.fillRect(0, 0, W, H); const vx = W / 2, vy = H * 0.42;
    const xl = s => vx - (vx - 10) * s, xr = s => vx + (vx - 10) * s, yt = s => vy - (vy - 4) * s, yb = s => vy + (H - vy - 4) * s, sc = i => 1 / (1 + i * 0.9);
    let g = cx.createLinearGradient(0, vy, 0, H); g.addColorStop(0, '#0c1217'); g.addColorStop(1, '#1a232b'); cx.fillStyle = g; cx.beginPath(); cx.moveTo(xl(0.07), yb(0.07)); cx.lineTo(xr(0.07), yb(0.07)); cx.lineTo(W, H); cx.lineTo(0, H); cx.fill();
    cx.fillStyle = '#060a0d'; cx.beginPath(); cx.moveTo(xl(0.07), yt(0.07)); cx.lineTo(xr(0.07), yt(0.07)); cx.lineTo(W, 0); cx.lineTo(0, 0); cx.fill();
    for (let i = 7; i >= 0; i--) {
      const s1 = sc(i), s2 = sc(i + 1), a = i % 2 ? '#0d151b' : '#0a1116';
      [[xl, 1], [xr, -1]].forEach(([fx]) => { cx.fillStyle = a; cx.beginPath(); cx.moveTo(fx(s1), yt(s1)); cx.lineTo(fx(s2), yt(s2)); cx.lineTo(fx(s2), yb(s2)); cx.lineTo(fx(s1), yb(s1)); cx.fill(); cx.strokeStyle = '#1b2a33'; cx.stroke(); const m = (s1 + s2) / 2; cx.fillStyle = '#05090c'; cx.beginPath(); cx.moveTo(fx(s1 * 0.97 + s2 * 0.03), yt(m) + 20 * m); cx.lineTo(fx(s2 * 0.97 + s1 * 0.03), yt(s2) + 20 * s2); cx.lineTo(fx(s2 * 0.97 + s1 * 0.03), yb(s2)); cx.lineTo(fx(s1 * 0.97 + s2 * 0.03), yb(s1)); cx.fill(); });
      if (i % 3 === 1) { const fl = 0.35 + 0.25 * Math.sin(t * 7 + i) + (Math.random() < 0.03 ? -0.3 : 0); cx.fillStyle = `rgba(190,220,210,${Math.max(0.04, fl) * 0.5})`; cx.fillRect(vx - 22 * s1, yt(s1) + 4, 44 * s1, 5 * s1 + 1); }
    }
    if (d < 7) { const fs = 1 / (1 + d * 0.75), base = yb(fs * 0.95), h = H * 0.95 * fs, w2 = h * 0.27, sway = (locked ? (Math.random() - 0.5) * 8 : Math.sin(t * 0.8) * 1.5 * fs) + vx, top = base - h;
      cx.fillStyle = '#010203'; cx.shadowColor = 'rgba(120,150,160,.5)'; cx.shadowBlur = 10 * fs; cx.beginPath(); cx.moveTo(sway - w2 / 2, base); cx.lineTo(sway - w2 * 0.42, top + h * 0.22); cx.quadraticCurveTo(sway, top + h * 0.12, sway + w2 * 0.42, top + h * 0.22); cx.lineTo(sway + w2 / 2, base); cx.fill(); cx.beginPath(); cx.arc(sway, top + h * 0.1, h * 0.075, 0, 7); cx.fill(); cx.shadowBlur = 0;
      cx.strokeStyle = '#010203'; cx.lineWidth = Math.max(1, 6 * fs); cx.beginPath(); cx.moveTo(sway - w2 * 0.45, top + h * 0.3); cx.lineTo(sway - w2 * 0.6, base - h * 0.15); cx.moveTo(sway + w2 * 0.45, top + h * 0.3); cx.lineTo(sway + w2 * 0.6, base - h * 0.15); cx.stroke(); cx.lineWidth = 1; }
    for (let k = 0; k < 220; k++) { cx.fillStyle = `rgba(255,255,255,${Math.random() * 0.12})`; cx.fillRect(Math.random() * W, Math.random() * H, 2, 1); }
    cx.fillStyle = 'rgba(255,255,255,.05)'; cx.fillRect(0, (t * 60) % H, W, 6); if (Math.random() < 0.02) { cx.fillStyle = 'rgba(255,255,255,.2)'; cx.fillRect(0, Math.random() * H, W, 2); }
    cx.fillStyle = '#cfd'; cx.font = '13px monospace'; cx.fillText('CAM 14  UNIT CORRIDOR   2026-12-05  03:12:' + String(Math.floor(t) % 60).padStart(2, '0'), 12, 20); if (Math.floor(t * 2) % 2) { cx.fillStyle = '#f33'; cx.beginPath(); cx.arc(W - 40, 16, 5, 0, 7); cx.fill(); cx.fillStyle = '#fcc'; cx.fillText('REC', W - 30, 20); }
    const vg = cx.createRadialGradient(vx, H / 2, H * 0.3, vx, H / 2, H * 0.9); vg.addColorStop(0, 'transparent'); vg.addColorStop(1, 'rgba(0,0,0,.7)'); cx.fillStyle = vg; cx.fillRect(0, 0, W, H);
  }
  FD.apps.cam = {
    open() {
      FD.wm.open({ app: 'cam', key: 'cam', title: 'Unit Cam 14 (facility corridor)', icon: 'web', w: 520, h: 410, render(w) {
        w.body.innerHTML = '<div class="camw"><canvas width="500" height="300"></canvas><div class="camb"><button class="btn" data-a="lock">Lower the shutter</button><span class="dim"> Remote shutter, Cedarline security. Signal: live.</span></div></div>';
        const cv = w.body.querySelector('canvas'), cx = cv.getContext('2d'); let t0 = Date.now();
        const iv = setInterval(() => { if (!w.el.isConnected) return clearInterval(iv); const c = S().cam || { d: 7 }; drawCam(cx, 500, 300, c.d, (Date.now() - t0) / 1000, c.locked); }, 60);
        w.body.querySelector('[data-a=lock]').onclick = () => { const c = S().cam; if (!c || c.locked || c.done) return; c.locked = 1; c.until = S().t + 40; FD.tone(180, 0.5, 'sawtooth', 0.08); FD.ui.toast('Shutter', 'Lowering. Hold the line for forty seconds.'); };
        w.on('close', () => clearInterval(iv));
      } });
    },
  };
  const camFocused = () => { const win = FD.wm.byKey('cam'); if (!win || win.min) return false; const top = FD.wm.list().filter(x => !x.dialog && !x.min).sort((a, b) => b.z - a.z)[0]; return top === win; };
  FD.bus.on('tick', () => {
    const c = S().cam; if (!c || c.done || c.over || !nv() || FD.paused || document.querySelector('.endscreen')) return;
    if (c.locked) {
      if (S().t >= c.until) { c.done = 1; c.d = 7; FD.set('door_held'); FD.say('It is gone. Walking away. I counted its steps. I have never been so grateful for a shutter.', { title: 'The door held' }); return; }
      if ((c.until - S().t) % 5 === 0) { knockSfx(3, 0); if (still()) FD.glitch(); } return;
    }
    if (camFocused()) { c.away = 0; if (c.pend) { c.d -= c.pend; c.pend = 0; sting(); FD.glitch(); if (c.d <= 0) { c.over = 1; FD.apps.ending.play('watcher'); } } }
    else { c.away = (c.away || 0) + 1; if (c.away % 12 === 0) { c.pend = Math.min(2, (c.pend || 0) + 1); knockSfx(1, Math.random() < 0.5 ? -0.8 : 0.8); if (c.away === 12) FD.ui.toast('Unit Cam 14', 'Motion detected.'); } if (c.away >= 36 && c.away % 12 === 0) { c.d -= 1; if (c.d <= 0) { c.over = 1; FD.apps.ending.play('watcher'); } } }
  });
  async function camStart() {
    FD.hush(5); await wait(5000); if (!ok()) return; S().cam = { d: 6 }; FD.apps.cam.open();
    FD.say('There is a camera in the corridor outside Unit 14. I did not know it could see me. Watch it. Please. It only moves when you are not watching.', { title: 'Do not look away' });
  }

  /* ---------------- 3. THE FALSE REBOOT: it has been recording you ---------------- */
  N.w_0418 = { id: 'w_0418', parent: 'voice', name: 'subject_0418.wav', type: 'wav', appear: 'reboot0418', m: '2026-12-05 03:12', c: '2026-12-05 03:12', owner: 'listener.sys', hist: [['2026-12-05 03:12', 'listener.sys', 'Recorded (in progress)'], ['2026-12-05 03:12', 'listener.sys', 'Still recording']] };
  Object.defineProperty(D.tracks, 'w_0418', { enumerable: true, get() {
    const s = S(), ids = Object.keys(s.opened).sort((a, b) => s.opened[a] - s.opened[b]), nm = id => (FD.fs.get(id) ? FD.fs.get(id).name : id), L = [];
    L.push({ w: 'LISTENER', t: 'Session 0418. The subject began listening ' + Math.floor(s.t / 60) + ' minutes ago.' });
    if (ids[0]) L.push({ w: 'LISTENER', t: 'The first thing the subject opened: ' + nm(ids[0]) + ', at ' + FD.stamp(FD.date(s.opened[ids[0]])) + '.' });
    const fails = Object.values(s.fails || {}).reduce((a, b) => a + b, 0); if (fails) L.push({ w: 'LISTENER', t: 'The subject typed ' + fails + ' wrong keys in front of locked things. It did not say sorry to any of them.' });
    const last = (s.notes || '').trim().split('\n').pop(); if (last) L.push({ w: 'LISTENER', t: 'The subject wrote: "' + last.slice(0, 80) + '". It wrote it slowly, like someone who knows they are being read.' });
    L.push({ w: 'LISTENER', t: 'The subject has opened ' + ids.length + ' things and has closed none of the doors.' });
    L.push({ w: 'LISTENER', t: 'The subject has not blinked for forty seconds.' }); L.push({ w: 'LISTENER', t: 'The subject is leaning toward the screen.' });
    L.push({ w: 'LISTENER', t: 'Reset 001 of Subject 0418 will begin when the subject looks behind them.' });
    return { title: 'subject_0418.wav (in progress)', len: '0:??', lines: L };
  } });
  async function reboot() {
    FD.hush(4); await wait(3500); if (!ok()) return;
    const g = glass(), o = FD.el('div', 'biosfake'); o.innerHTML = '<pre></pre>'; g.appendChild(o); const pre = o.querySelector('pre');
    const mm = String(Math.floor(S().t / 60) % 60).padStart(2, '0'), ss = String(S().t % 60).padStart(2, '0');
    const L = ['HALCYON-7 BIOS v2.04', '', 'Memory test ........ 512 MB OK', 'Detecting drives ... C: (118 GB)', 'Detecting people ... 2 found', '    1: N. Vance (absent)', '    2: ? (present)', '', 'Found: 215 recorded sessions, 1 sealed, 1 in progress', 'Found: listener.sys - recording.  Subject 0418: 00:' + mm + ':' + ss, '', 'Starting HALCYON OS 2.1 ...'];
    for (const l of L) { pre.textContent += l + '\n'; FD.tone(1400, 0.015, 'square', 0.01); await wait(380); }
    await wait(1400); o.remove(); sting(); FD.set('reboot0418'); FD.glitch();
    FD.say('Do not play the recording called subject_0418. I mean it. I mean it kindly.', { title: 'New file' });
  }

  /* ---------------- 4. YOUR OWN WORDS ---------------- */
  async function echoNotes() {
    const lines = (S().notes || '').split('\n').map(x => x.trim()).filter(x => x.length > 3); if (!lines.length) return;
    FD.hush(4); await wait(4000); if (!ok()) return; const l = lines[lines.length - 1].slice(0, 70);
    FD.say('You wrote: "' + l + '". I read it while you were typing. I like how you hold your breath at the end of a line.', { title: 'Your notes', glitch: true });
  }

  /* ---------------- 5. THE LOCK-IN: nothing lets you leave ---------------- */
  async function lockIn() {
    FD.hush(5); await wait(5000); if (!ok()) return; const secs = full() ? 75 : 35;
    FD.lockIn = Date.now() + secs * 1000; FD.lockWin = Date.now() + secs * 600; document.body.classList.add('lockedwin'); setTimeout(() => document.body.classList.remove('lockedwin'), secs * 600);
    FD.say('I am not done. Please stay. It is easier if you stay.', { title: 'Not yet', glitch: true }); sting();
  }

  /* ---------------- 6. THE BLACKOUT ---------------- */
  async function blackout() {
    if (!full() || FD.prefs.reduce) return; FD.hush(3); await wait(3000); if (!ok()) return; const g = glass(), b = FD.el('div', 'blackout'); g.appendChild(b); FD.hush(16);
    FD.breathe(-0.85, 3); setTimeout(() => FD.breathe(0.85, 2), 3200); await wait(7000); knockSfx(3, 0.8); await wait(3200);
    if ('speechSynthesis' in window && speechSynthesis.getVoices().length) { try { const u = new SpeechSynthesisUtterance('I was always standing here'); u.volume = 0.5 * (FD.vol === undefined ? 1 : FD.vol); u.pitch = 0.2; u.rate = 0.5; speechSynthesis.speak(u); } catch (e) {} } else FD.tone(120, 1.4, 'sawtooth', 0.04);
    await wait(2800); b.remove(); sting(); const f = FD.el('div', 'figure'); document.getElementById('screen').appendChild(f); setTimeout(() => f.remove(), 1300);
  }

  /* ---------------- the director itself ---------------- */
  D.endings.watcher = { title: "WHILE YOU WEREN'T LOOKING", horror: true, sub: 'You looked away.', hint: 'Unit Cam 14: keep watching. It moves when you do not.', text: [
    'You blink. That is all. A single blink, the way you have done it ten thousand times today, and on the screen the corridor is exactly the same, only a little closer.',
    'You count it out loud, the way you would count a storm: one step, two. Then the picture stutters, and the figure is a whole head taller than the frame, and the lens is full of a coat.',
    'It does not knock. It stands at the camera, so close that the grain looks like skin, and it tilts its head, very gently, the way you do when you are trying to place a voice.',
    'On the monitor chin a small red light comes on that you have never been able to turn off. "Hello there," says Walter, from every speaker in the room at once. "Is anybody home?"' ] };
  const PIECES = [
    { id: 'phone', when: () => dread() >= 2 && S().tn >= 900, run: phoneCall },
    { id: 'echo', when: () => dread() >= 3 && (S().notes || '').trim().length >= 20, run: echoNotes },
    { id: 'reboot', when: () => dread() >= 3 && FD.has('hearth'), run: reboot },
    { id: 'cam', when: () => S().mail.m_pruitt2 && !S().intr && S().t - S().mail.m_pruitt2.t >= 200, run: camStart },
    { id: 'lockin', when: () => dread() >= 4 && (S().dir || {}).cam, run: lockIn },
    { id: 'blackout', when: () => dread() >= 4 && (S().dir || {}).lockin, run: blackout },
  ];
  let busy = false;
  FD.bus.on('tick', () => {
    if (!ok() || busy) return; S().dir = S().dir || {}; if (S().t - (S().dirLast || 0) < 120) return;
    const p = PIECES.find(x => !S().dir[x.id] && (() => { try { return x.when(); } catch (e) { return false; } })()); if (!p) return;
    S().dir[p.id] = 1; S().dirLast = S().t; busy = true; Promise.resolve(p.run()).catch(() => {}).then(() => setTimeout(() => (busy = false), 8000)); FD.save();
  });
  FD.director = { run: id => { const p = PIECES.find(x => x.id === id); if (p) { S().dir = S().dir || {}; S().dir[id] = 1; return p.run(); } } };
})();
