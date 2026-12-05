/* Horror upgrades: fake crashes, a ghost cursor, files that open themselves, darkness with a flashlight, a figure in the dead screen, stereo knocks, jump scare, wrong clocks */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data, N = FD.fs.nodes;
  const nv = () => S().user === 'nvance';
  const ok = () => FD.prefs.horror > 0 && !FD.paused && nv() && !document.querySelector('.endscreen');
  const vis = () => ok() && !FD.prefs.reduce;
  const hz = () => (FD.dread ? FD.dread() : 0);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  let mx = 300, my = 300;

  FD.garble = t => t.replace(/[A-Za-z]{5,}/g, m => (Math.random() < 0.1 ? pick(['HIM', 'listen', 'behind', 'Thursday', 'again']) : m));

  /* fake crash screen */
  FD.crash = () => {
    if (!vis() || document.querySelector('.bsod')) return; const g = document.getElementById('glass'); if (!g) return;
    const b = FD.el('div', 'bsod', '<pre>*** STOP: 0x00000212 (LANTERN_RESET, 0xDEADBEEF, 0x00000004)\n\nThe machine was shut down to protect it from you.\n\nIs Nora here?\n\n* Press any key to continue ... there is no key.</pre>'); g.appendChild(b); FD.sfx('glitch'); setTimeout(() => b.remove(), 1300);
  };

  /* jump scare (once, and only at full horror) */
  FD.jump = () => {
    if (FD.prefs.horror < 1 || FD.prefs.reduce || !nv() || document.querySelector('.endscreen')) return; const g = document.getElementById('glass'); if (!g) return;
    const f = FD.el('div', 'jump', '<svg viewBox="0 0 200 260"><ellipse cx="100" cy="130" rx="70" ry="104" fill="#d8d0c4"/><ellipse cx="68" cy="110" rx="17" ry="26" fill="#000"/><ellipse cx="132" cy="110" rx="17" ry="26" fill="#000"/><path d="M60 190q40 40 80 0" stroke="#000" stroke-width="10" fill="#300"/></svg>'); g.appendChild(f);
    FD.tone(70, 0.6, 'sawtooth', 0.22); FD.tone(1300, 0.35, 'square', 0.12); FD.tone(1850, 0.3, 'sawtooth', 0.08, 0.05); setTimeout(() => f.remove(), 260);
  };

  /* stereo knocks and whispers, using the shared audio context */
  const knock = () => {
    const c = FD.audioOn && FD.audioOn(); if (!c || !FD.prefs.ambient || !S().set.sound) return; const v = FD.vol === undefined ? 1 : FD.vol, pan = c.createStereoPanner ? c.createStereoPanner() : null; if (pan) { pan.pan.value = Math.random() < 0.5 ? -0.9 : 0.9; pan.connect(c.destination); }
    [0, 0.9, 1.8].forEach(w => { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + w; o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9 * v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.connect(g); g.connect(pan || c.destination); o.start(t); o.stop(t + 0.22); });
  };
  const whisper = () => {
    if (!FD.prefs.ambient || !S().set.sound) return;
    if ('speechSynthesis' in window && speechSynthesis.getVoices().length) { try { const u = new SpeechSynthesisUtterance(pick(['behind you', 'is it thursday', 'she is not coming', 'listen'])); u.volume = 0.22 * (FD.vol === undefined ? 1 : FD.vol); u.pitch = 0.2; u.rate = 0.55; const v = speechSynthesis.getVoices().find(x => /^en/i.test(x.lang)); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} }
    else FD.tone(900 + Math.random() * 300, 0.9, 'sawtooth', 0.012);
  };

  /* the ghost cursor: follows you, lags, and sometimes opens things itself */
  document.addEventListener('mousemove', e => { const r = document.getElementById('screen').getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; const m = document.querySelector('.darkmask'); if (m) { m.style.setProperty('--mx', mx + 'px'); m.style.setProperty('--my', my + 'px'); } });
  let gx = 300, gy = 300, tgt = null;
  setInterval(() => {
    const scr = document.getElementById('screen'), want = scr && document.getElementById('desktop') && vis() && hz() >= 3; let g = document.querySelector('.ghostcur');
    if (!want) { if (g) g.remove(); return; }
    if (!g) { g = FD.el('div', 'ghostcur', '<svg width="18" height="26" viewBox="0 0 18 26"><path d="M1 1l15 14-7 1 4 9-3 1-4-9-5 5z" fill="#fff" stroke="#000"/></svg>'); scr.appendChild(g); }
    const tx = tgt ? tgt.x : mx + 46, ty = tgt ? tgt.y : my + 30; gx += (tx - gx) * (tgt ? 0.08 : 0.07); gy += (ty - gy) * (tgt ? 0.08 : 0.07); g.style.left = gx + 'px'; g.style.top = gy + 'px';
  }, 40);
  const ghostAct = () => {
    const icons = [...document.querySelectorAll('.dicon')]; if (!icons.length || tgt) return; const el = pick(icons), id = el.dataset.id; const r = el.getBoundingClientRect(), sr = document.getElementById('screen').getBoundingClientRect();
    tgt = { x: r.left - sr.left + 24, y: r.top - sr.top + 20 }; setTimeout(() => { tgt = null; if (vis() && id && FD.fs.get(id) && !FD.fs.get(id).lock) FD.open(id); }, 2600);
  };

  /* darkness with a flashlight */
  let darkUntil = 0, nextDark = 60;
  const setDark = on => { const scr = document.getElementById('screen'); let m = document.querySelector('.darkmask'); if (on && scr && !m) { m = FD.el('div', 'darkmask'); m.style.setProperty('--mx', mx + 'px'); m.style.setProperty('--my', my + 'px'); scr.appendChild(m); } if (!on && m) m.remove(); };

  /* things that happen over time */
  let jumped = false;
  FD.bus.on('tick', () => {
    if (!nv() || FD.paused) { setDark(false); return; }
    const d = hz(), inf = FD.infStage ? FD.infStage() : 0, r = Math.random(), t = S().t;
    if (!ok()) { setDark(false); return; }
    setDark(vis() && (inf >= 3 || Date.now() < darkUntil) && !(S().cam && !S().cam.done && !S().cam.over));
    if (d >= 4 && t >= nextDark) { darkUntil = Date.now() + 8000; nextDark = t + 70 + Math.random() * 50; }
    const hushed = FD.hushUntil && Date.now() < FD.hushUntil;
    if (d >= 3 && r < 0.01 && !hushed) knock();
    if (d >= 3 && Math.random() < 0.008 && !hushed) whisper();
    if ((d >= 4 || inf >= 2) && Math.random() < 0.011) FD.crash();
    if (d >= 4 && !jumped && !FD.has('jumped') && Math.random() < 0.02) { jumped = true; FD.set('jumped'); FD.jump(); }
    if (d >= 4 && !FD.prefs.reduce && Math.random() < 0.012) ghostAct();
    if (d >= 3 && Math.random() < 0.03) { const c = document.getElementById('clock'); if (c) c.textContent = pick(['THURSDAY', '00:00', '23:41', '??:??', '2004']); }
    if (d >= 3 && Math.random() < 0.025) { const ta = FD.wm.byKey && FD.wm.byKey('notes') && FD.wm.byKey('notes').body.querySelector('textarea'); if (ta) { ta.value += pick(['\nhe is behind you', '\nit is thursday', '\nlook at the door', '\nwhy are you still here', '\nthe gate is open']); S().notes = ta.value; } }
  });

  /* a file that knows things about you (all from your own browser; nothing is sent anywhere) */
  N.dno = { id: 'dno', parent: 'desk', name: 'DO_NOT_OPEN.txt', type: 'txt', appear: 'hz4', owner: 'WREN', m: '2026-12-05 08:14', c: '2026-12-05 08:14', hist: [['2026-12-05 08:14', 'unknown', 'Created. By whom? You were the only one here.']],
    content: () => { const d = new Date(), mob = /mobile|android|iphone/i.test(navigator.userAgent); return `I know it is ${d.toLocaleDateString(undefined, { weekday: 'long' })} where you are.
You opened this at ${d.toLocaleTimeString()}.
You have been sitting there for ${Math.floor(S().t / 60)} minutes. You have not once looked away.
You are using ${mob ? 'a phone' : 'a computer'}. Your window is ${innerWidth} by ${innerHeight}.
The room is ${innerHeight > innerWidth ? 'taller than it is wide' : 'wider than it is tall'}, like a doorway.

You can turn the volume down. It is not going to help.
You can close the window. I am not in the window.

Is Nora here?`; } };
  D.mail.m_self = { id: 'm_self', from: 'You', addr: 'you@this-machine.example', date: '2026-12-06 03:12', subject: 'do not turn it off', body: 'Do not turn it off. I am writing this from tomorrow, and I am so sorry, but it is already too late to do the other thing.\n\nThe man in the grey coat was not a man. Do not ask me what he was. Do not open the shutter.\n\nIf you hear three knocks, it is not the wind.\n\nYou.' };
  D.events.push({ id: 'z_self', when: () => nv() && FD.has('hz4'), run: () => FD.later(70000, () => { if (!document.querySelector('.endscreen')) { FD.deliver('m_self'); FD.glitch(); } }) });
})();
