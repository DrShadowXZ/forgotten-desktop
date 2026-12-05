/* Core: state, save/load, clock, flags, fragments, event engine, sound */
(function () {
  'use strict';
  const FD = (window.FD = { data: {}, apps: {}, ui: {}, fs: {}, wm: {}, bus: null });
  const SAVE = 'fd-save-v1', ENDS = 'fd-endings-v1';
  const START = Date.UTC(2004, 9, 29, 23, 41, 0);

  /* ---------- comfort preferences (global, not per save) ---------- */
  const PK = 'fd-prefs-v1';
  FD.prefs = Object.assign({ reduce: false, horror: 1, hi: false, ambient: true, unlockall: false, monitor: 'crt' }, (() => { try { return JSON.parse(localStorage.getItem(PK)) || {}; } catch (e) { return {}; } })());
  FD.applyPrefs = () => { document.body.classList.toggle('mon-crt', FD.prefs.monitor !== 'lcd'); document.body.classList.toggle('reduce', !!FD.prefs.reduce); document.body.classList.toggle('hi', !!FD.prefs.hi); };
  FD.setPref = (k, v) => { FD.prefs[k] = v; try { localStorage.setItem(PK, JSON.stringify(FD.prefs)); } catch (e) {} FD.applyPrefs(); if (FD.state && FD.state.user && FD.set) FD.set('used:prefs'); };
  setTimeout(() => FD.applyPrefs(), 0);

  /* ---------- bus ---------- */
  const subs = {};
  FD.bus = {
    on(e, fn) { (subs[e] = subs[e] || []).push(fn); return () => { subs[e] = subs[e].filter(f => f !== fn); }; },
    emit(e, a) { (subs[e] || []).slice().forEach(f => { try { f(a); } catch (x) { console.error(x); } }); },
  };

  /* ---------- state ---------- */
  FD.fresh = () => ({
    v: 1, user: null, flags: {}, frag: {}, order: [], opened: {}, openCount: {}, mail: {}, fs: {}, vt: {},
    notif: [], wlog: [], t: 0, tn: 0, fired: {}, ending: null, unlocked: {}, fails: {},
    set: { crt: false, sound: true, speak: true }, topics: {}, nav: {},
  });
  FD.state = FD.fresh();
  const S = () => FD.state;

  FD.hasSave = () => { try { return !!localStorage.getItem(SAVE); } catch (e) { return false; } };
  FD.load = () => {
    try { const s = JSON.parse(localStorage.getItem(SAVE)); if (s && s.v === 1) { FD.state = Object.assign(FD.fresh(), s); return true; } } catch (e) {}
    return false;
  };
  let saveT = null;
  FD.save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(SAVE, JSON.stringify(FD.state)); } catch (e) {} }, 400); };
  FD.wipe = () => { try { localStorage.removeItem(SAVE); } catch (e) {} FD.state = FD.fresh(); };
  FD.endings = () => { try { return JSON.parse(localStorage.getItem(ENDS)) || []; } catch (e) { return []; } };
  FD.addEnding = id => { const e = FD.endings(); if (!e.includes(id)) { e.push(id); try { localStorage.setItem(ENDS, JSON.stringify(e)); } catch (x) {} } };

  /* ---------- time ---------- */
  const p2 = n => String(n).padStart(2, '0');
  FD.date = (secs) => new Date(START + (secs === undefined ? S().t : secs) * 1000);
  FD.stamp = d => `${d.getUTCFullYear()}-${p2(d.getUTCMonth() + 1)}-${p2(d.getUTCDate())} ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`;
  FD.clock = d => { d = d || FD.date(); let h = d.getUTCHours(), a = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${p2(d.getUTCMinutes())} ${a}`; };
  FD.nowStamp = () => FD.stamp(FD.date());

  /* ---------- flags & fragments ---------- */
  FD.has = k => !!(S().flags[k] || S().frag[k]);
  FD.set = k => { if (S().flags[k]) return false; S().flags[k] = 1; changed(); return true; };
  FD.fragCount = () => S().order.length;
  FD.CORE = ['wren_origin', 'diagnosis', 'lantern', 'consent', 'subject0417', 'echo', 'threat', 'lastmemo', 'hearth', 'nora_fate'];
  FD.coreCount = () => FD.CORE.filter(k => S().frag[k]).length;
  FD.frag = id => {
    if (S().frag[id] || !FD.data.fragments[id]) return;
    S().frag[id] = S().t; S().order.push(id);
    FD.sfx('frag');
    FD.ui.toast('Casebook updated', FD.data.fragments[id].title);
    changed();
  };
  FD.later = (ms, fn) => setTimeout(() => { try { fn(); } catch (e) { console.error(e); } }, ms);

  function stage() { const n = FD.coreCount(); document.body.dataset.stage = String(Math.min(4, Math.floor(n / 2.5))); }
  function changed() { stage(); FD.bus.emit('change'); FD.evaluate(); FD.save(); }
  FD.changed = changed;

  /* ---------- event engine ---------- */
  let ev = false, again = false;
  FD.evaluate = () => {
    if (!S().user) return;
    if (ev) { again = true; return; }
    ev = true;
    try {
      do {
        again = false;
        for (const e of FD.data.events || []) {
          if (S().fired[e.id]) continue;
          let ok = false;
          try { ok = e.when(); } catch (x) { console.error(e.id, x); }
          if (ok) { S().fired[e.id] = 1; try { e.run(); } catch (x) { console.error(e.id, x); } }
        }
      } while (again);
    } finally { ev = false; }
  };

  /* ---------- tick ---------- */
  FD.running = false;
  setInterval(() => {
    if (!FD.running || FD.paused || !S().user || document.hidden) return;
    S().t++; if (S().user === 'nvance') S().tn++;
    FD.bus.emit('tick');
    FD.evaluate();
    if (S().t % 10 === 0) FD.save();
  }, 1000);

  /* ---------- sound ---------- */
  let ac = null;
  const ctx = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (ac && ac.state === 'suspended') ac.resume(); return ac; };
  FD.audioOn = () => ctx();
  FD.tone = (f, dur = 0.1, type = 'sine', vol = 0.05, when = 0, f2) => {
    if (!S().set.sound || FD.paused) return; vol = vol * (FD.vol === undefined ? 1 : FD.vol); if (vol < 0.0005) return;
    const c = ctx(); if (!c) return;
    const t0 = c.currentTime + when, g = c.createGain();
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    g.connect(c.destination);
    [f, f2].filter(Boolean).forEach(fr => { const o = c.createOscillator(); o.type = type; o.frequency.value = fr; o.connect(g); o.start(t0); o.stop(t0 + dur + 0.02); });
  };
  FD.sfx = n => {
    const T = FD.tone;
    if (n === 'click') T(900, 0.03, 'square', 0.015);
    else if (n === 'alert') { T(660, 0.12, 'sine', 0.05); T(495, 0.25, 'sine', 0.05, 0.12); }
    else if (n === 'mail') { T(523, 0.1, 'triangle', 0.05); T(659, 0.1, 'triangle', 0.05, 0.1); T(784, 0.2, 'triangle', 0.05, 0.2); }
    else if (n === 'frag') { T(392, 0.15, 'sine', 0.05); T(587, 0.3, 'sine', 0.05, 0.12); }
    else if (n === 'error') T(150, 0.2, 'sawtooth', 0.04);
    else if (n === 'key') T(1500, 0.012, 'square', 0.008);
    else if (n === 'glitch') { T(80, 0.3, 'sawtooth', 0.05); T(3000, 0.05, 'square', 0.02, 0.1); }
  };
  const DT = { 1: [697, 1209], 2: [697, 1336], 3: [697, 1477], 4: [770, 1209], 5: [770, 1336], 6: [770, 1477], 7: [852, 1209], 8: [852, 1336], 9: [852, 1477], '*': [941, 1209], 0: [941, 1336], '#': [941, 1477] };
  FD.dtmf = (d, dur = 0.28, when = 0) => { const p = DT[d]; if (p) FD.tone(p[0], dur, 'sine', 0.06, when, p[1]); };

  /* ---------- voices: real speech if the browser has voices, otherwise a synthesised murmur ---------- */
  const PITCH = { WALTER: 0.55, NORA: 1.1, PRIYA: 1.25, OBI: 0.8, WREN: 0.95, DANA: 1.15, MARSH: 0.9 };
  const BASE = { WALTER: 105, NORA: 210, PRIYA: 250, OBI: 140, WREN: 175, DANA: 230, MARSH: 130 };
  const voiceFor = who => {
    const vs = ('speechSynthesis' in window ? speechSynthesis.getVoices() : []).filter(v => /^en/i.test(v.lang)); if (!vs.length) return null;
    const male = vs.filter(v => /male|david|daniel|george|mark|james|alex|fred|ryan|guy|oliver|arthur|\+m/i.test(v.name) && !/female/i.test(v.name)), fem = vs.filter(v => /female|samantha|zira|susan|karen|moira|fiona|linda|\+f/i.test(v.name));
    const lowVoice = who === 'WALTER' || who === 'OBI' || who === 'MARSH';
    const pool = lowVoice && male.length ? male : !lowVoice && fem.length ? fem : vs;
    return pool[(who || 'x').charCodeAt(0) % pool.length];
  };
  FD.mumble = (text, who, done) => {
    const base = BASE[who] || 190; let t = 0; const rate = 15;
    text.split('').forEach((c, i) => {
      if (/[a-z]/i.test(c)) { const v = 'aeiou'.includes(c.toLowerCase()); FD.tone(base * (v ? 1.3 : 1) + (c.charCodeAt(0) % 7) * 12, 0.07, v ? 'triangle' : 'square', v ? 0.05 : 0.02, t); t += 1 / rate; }
      else if (/[,;]/.test(c)) t += 0.18; else if (/[.?!]/.test(c)) t += 0.35; else t += 0.04;
    });
    setTimeout(() => done && done(), t * 1000 + 150); return true;
  };
  let primed = false;
  FD.speak = (text, who, done) => {
    if (!S().set.speak || FD.paused) return false;
    const clean = text.replace(/\[[^\]]*\]/g, '').trim(); if (!clean) return false;
    const finish = (() => { let d = false; return () => { if (!d) { d = true; done && done(); } }; })();
    if (!('speechSynthesis' in window)) return FD.mumble(clean, who, finish);
    const go = () => {
      const voice = voiceFor(who); if (!voice) return FD.mumble(clean, who, finish);
      try {
        const u = new SpeechSynthesisUtterance(clean); u.voice = voice; u.lang = voice.lang; u.rate = who === 'WALTER' ? 0.82 : 0.95; u.pitch = PITCH[who] || 1; u.volume = Math.min(1, (FD.vol === undefined ? 1 : FD.vol) + 0.2);
        u.onend = finish; u.onerror = () => FD.mumble(clean, who, finish); speechSynthesis.speak(u);
      } catch (e) { FD.mumble(clean, who, finish); }
    };
    const vs = speechSynthesis.getVoices();
    if (vs.length) go();
    else { let ran = false; const once = () => { if (!ran) { ran = true; go(); } }; speechSynthesis.onvoiceschanged = once; setTimeout(once, 700); }
    return true;
  };

  FD.glitch = () => { FD.sfx('glitch'); if (FD.prefs.reduce) return; const d = document.getElementById('screen'); d.classList.add('glitch'); setTimeout(() => d.classList.remove('glitch'), 700); };
})();
