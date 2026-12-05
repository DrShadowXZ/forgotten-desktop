/* The monitor around the game: brightness, contrast, volume, degauss, power */
(function () {
  'use strict';
  const FD = window.FD, K = 'fd-mon';
  const m = { br: 1, ct: 1.05, vol: 0.8 };
  try { Object.assign(m, JSON.parse(localStorage.getItem(K)) || {}); } catch (e) {}
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  FD.vol = m.vol; FD.paused = false;
  const apply = () => { root.style.setProperty('--br', m.br); root.style.setProperty('--ct', m.ct); FD.vol = m.vol; try { localStorage.setItem(K, JSON.stringify(m)); } catch (e) {} };
  [['kbr', 'br'], ['kct', 'ct'], ['kvol', 'vol']].forEach(([id, k]) => { const e = $(id); e.value = m[k]; e.oninput = () => { m[k] = parseFloat(e.value); apply(); if (k === 'vol') FD.sfx('click'); }; e.ondblclick = () => { m[k] = { br: 1, ct: 1.05, vol: 0.8 }[k]; e.value = m[k]; apply(); }; });
  apply();
  FD.getVol = () => m.vol; FD.setVol = v => { m.vol = v; $('kvol').value = v; apply(); };
  const flag = k => { if (FD.state && FD.state.user) FD.set(k); };
  $('kdeg').onclick = () => { FD.glitch(); FD.tone(60, 0.5, 'sawtooth', 0.05); flag('used:degauss'); };
  let off = false;
  const power = () => {
    if (!off && FD.lockIn && Date.now() < FD.lockIn) { FD.tone(100, 0.3, 'sawtooth', 0.06); FD.ui && FD.ui.toast('Power', 'It will not switch off.'); return; }
    if (!off && FD.infStage && FD.infStage() >= 4) { FD.tone(100, 0.3, 'sawtooth', 0.06); FD.ui && FD.ui.toast('Power', 'The button does nothing.'); return; }
    off = !off; FD.paused = off;
    $('offlayer').className = off ? 'on' : 'warm'; $('led').classList.toggle('off', off);
    FD.tone(off ? 200 : 400, 0.25, 'sine', 0.04);
    if (!off) { setTimeout(() => { if (!off) $('offlayer').className = ''; }, 1400); flag('used:power'); }
  };
  $('kpow').onclick = power;
  FD.monitorOff = () => off;
  /* keep desktop windows inside the glass if the browser is resized */
  window.addEventListener('resize', () => { if (FD.wm.list) FD.wm.list().forEach(w => { if (w.el.offsetLeft > window.innerWidth - 80) w.el.style.left = '20px'; }); });
})();
