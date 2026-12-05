/* Ambient sound: a room tone that darkens with the story, creaks, whispers, a heartbeat */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state;
  let c = null, master = null, built = false, nextCreak = 20, nextWhisper = 50, lastBeat = 0, noiseBuf = null;

  const noise = ctx => { if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return noiseBuf; };
  const burst = (ctx, f0, f1, dur, vol, q) => {
    const s = ctx.createBufferSource(); s.buffer = noise(ctx); const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = q || 6;
    const g = ctx.createGain(), t = ctx.currentTime; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(b); b.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.1);
  };
  function build(ctx) {
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 190; lp.connect(master);
    [[55, 'sawtooth', 0.06], [55.7, 'sawtooth', 0.06], [82.4, 'sine', 0.05], [110.3, 'sine', 0.02]].forEach(([f, ty, v]) => { const o = ctx.createOscillator(); o.type = ty; o.frequency.value = f; const g = ctx.createGain(); g.gain.value = v; o.connect(g); g.connect(lp); o.start(); });
    const s = ctx.createBufferSource(); s.buffer = noise(ctx); s.loop = true; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = 0.6; const ng = ctx.createGain(); ng.gain.value = 0.035; s.connect(bp); bp.connect(ng); ng.connect(master); s.start();
    built = true;
  }
  const thump = (ctx, when) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + when; o.type = 'sine'; o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.6, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.25); };

  FD.bus.on('tick', () => {
    if (!S().user) return; const on = FD.prefs.ambient && S().set.sound && !FD.paused && FD.running && !(FD.hushUntil && Date.now() < FD.hushUntil);
    c = c || (FD.audioOn && FD.audioOn()); if (!c) return;
    if (!built) { if (c.state !== 'running') return; build(c); }
    const d = FD.dread ? FD.dread() : 0, inf = FD.infStage ? FD.infStage() : 0, v = FD.vol === undefined ? 1 : FD.vol, hm = FD.prefs.horror;
    const lvl = on ? (0.03 + 0.03 * Math.min(4, d + inf) * Math.max(0.3, hm)) * v : 0;
    master.gain.setTargetAtTime(lvl, c.currentTime, 1.2);
    if (!on || hm === 0) return;
    const t = S().t;
    if (d >= 1 && t >= nextCreak) { burst(c, 340, 170, 0.5 + Math.random() * 0.5, 0.35 * v, 9); nextCreak = t + 25 + Math.random() * 40 / Math.max(1, d); }
    if (d >= 2 && t >= nextWhisper) { burst(c, 1700 + Math.random() * 500, 1300, 0.9, 0.22 * v, 14); nextWhisper = t + 40 + Math.random() * 60 / d; }
    if ((d >= 4 || inf >= 2) && t - lastBeat >= 1) { lastBeat = t; thump(c, 0); thump(c, 0.28); }
  });
})();
