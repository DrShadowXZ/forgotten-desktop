/* Pastimes: three small games that live on the machine */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state;
  FD.fs.nodes.app_games = { id: 'app_games', parent: 'desk', name: 'Pastimes', type: 'exe', app: 'games', ico: 'game', sort: 11, m: '2003-05-01 20:00', hist: [['2003-05-01 20:00', 'nvance', 'Installed. Three games, written on a Sunday for Dad. He liked the survey one.'], ['2004-10-29 21:40', 'nvance', 'Best Survey time: 00:58. Played once, angrily.']] };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  FD.apps.games = {
    open(tab) {
      FD.wm.open({
        app: 'games', key: 'games', title: 'Pastimes', icon: 'game', w: 470, h: 520,
        render(w) {
          let cur = tab || 'survey', stop = null;
          const draw = () => {
            if (stop) stop();
            w.body.innerHTML = `<div class="gm"><div class="ptabs">${['survey:Survey', 'keypad:Keypad', 'blank:Fill the Blank'].map(x => { const [k, l] = x.split(':'); return `<button class="${cur === k ? 'on' : ''}" data-t="${k}">${l}</button>`; }).join('')}</div><div class="gmb"></div></div>`;
            w.body.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { cur = b.dataset.t; draw(); });
            stop = { survey, keypad, blank }[cur](w.body.querySelector('.gmb'));
          };
          w.on('close', () => { if (stop) stop(); });
          draw();
        },
      });
    },
  };

  /* ----- Survey: walk the headland, avoid the cliffs (minesweeper) ----- */
  function survey(box) {
    const N = 9, M = 10; let cells, over, started, flags, t0, timer, flagMode = false;
    box.innerHTML = `<p class="dim gmh">Chart the headland. Numbers show how many cliff edges touch a square. Right-click (or Flag mode) marks a cliff.</p><div class="gbar2"><span class="sf"></span><span class="st">00:00</span><button class="fm">Flag mode: off</button><button class="nw">New survey</button></div><div class="sgrid"></div><div class="smsg"></div>`;
    const grid = box.querySelector('.sgrid'), msg = box.querySelector('.smsg');
    const nb = (i) => { const x = i % N, y = Math.floor(i / N), o = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const a = x + dx, b = y + dy; if (a >= 0 && a < N && b >= 0 && b < N) o.push(b * N + a); } return o; };
    function init() { cells = Array.from({ length: N * N }, () => ({ m: 0, r: 0, f: 0, n: 0 })); over = false; started = false; flags = 0; clearInterval(timer); box.querySelector('.st').textContent = '00:00'; msg.textContent = ''; draw(); }
    function place(safe) { let k = 0; while (k < M) { const i = Math.floor(Math.random() * N * N); if (i === safe || cells[i].m || nb(safe).includes(i)) continue; cells[i].m = 1; k++; } cells.forEach((c, i) => c.n = nb(i).filter(j => cells[j].m).length); }
    function reveal(i) { const c = cells[i]; if (c.r || c.f) return; c.r = 1; if (!c.n && !c.m) nb(i).forEach(reveal); }
    function end(win) {
      over = true; clearInterval(timer); cells.forEach(c => { if (c.m) c.r = 1; }); draw();
      const s = Math.floor((Date.now() - t0) / 1000);
      if (win) { msg.textContent = `Surveyed in ${s}s. Nobody fell.`; FD.set('game:survey_win'); if (s <= 90) FD.set('game:survey_fast'); FD.sfx('frag'); if (!FD.has('game:wren_survey') && S().user === 'nvance') { FD.set('game:wren_survey'); FD.later(1500, () => FD.say('He liked that one. He always drew the cliff last, in pencil, very faintly.', { title: 'Pastimes' })); } }
      else { msg.textContent = 'You walked off the edge. Pell would say a surveyor guesses.'; FD.set('game:survey_lose'); FD.sfx('error'); }
    }
    function click(i, flag) {
      if (over) return; const c = cells[i];
      if (flag || flagMode) { if (!c.r) { c.f = c.f ? 0 : 1; flags += c.f ? 1 : -1; draw(); } return; }
      if (c.f || c.r) return;
      if (!started) { started = true; place(i); t0 = Date.now(); timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); box.querySelector('.st').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }, 500); }
      if (c.m) return end(false);
      reveal(i); if (cells.every(x => x.m || x.r)) end(true); else draw();
    }
    function draw() {
      box.querySelector('.sf').textContent = 'Cliffs left: ' + (M - flags); grid.innerHTML = '';
      cells.forEach((c, i) => { const b = FD.el('button', 'sc' + (c.r ? ' r' : '') + (c.r && c.m ? ' mine' : '') + ' n' + c.n); b.textContent = c.r ? (c.m ? '▲' : c.n || '') : c.f ? '⚑' : ''; b.onclick = () => click(i); b.oncontextmenu = e => { e.preventDefault(); click(i, true); }; grid.appendChild(b); });
    }
    box.querySelector('.fm').onclick = e => { flagMode = !flagMode; e.target.textContent = 'Flag mode: ' + (flagMode ? 'on' : 'off'); };
    box.querySelector('.nw').onclick = init; init();
    return () => clearInterval(timer);
  }

  /* ----- Keypad: Priya's game. Repeat the tones ----- */
  function keypad(box) {
    let seq = [], pos = 0, busy = false, alive = true;
    box.innerHTML = `<p class="dim gmh">Watch and listen, then repeat the tones. Priya's code was seven long.</p><div class="gbar2"><span class="kl">Length: 0</span><span class="kb">Best: ${FD.cnt('keybest')}</span><button class="ks">Start</button></div><div class="kgrid"></div><div class="smsg"></div>`;
    const grid = box.querySelector('.kgrid'), msg = box.querySelector('.smsg');
    for (let d = 1; d <= 9; d++) { const b = FD.el('button', 'kk', String(d)); b.dataset.d = d; b.onclick = () => press(d); grid.appendChild(b); }
    const lit = async d => { const b = grid.querySelector(`[data-d="${d}"]`); b.classList.add('lit'); FD.dtmf(d, 0.25); await wait(320); b.classList.remove('lit'); await wait(120); };
    async function play() { busy = true; msg.textContent = 'Listen...'; await wait(500); for (const d of seq) { if (!alive) return; await lit(d); } busy = false; pos = 0; msg.textContent = 'Your turn.'; }
    function next() { seq.push(1 + Math.floor(Math.random() * 9)); box.querySelector('.kl').textContent = 'Length: ' + seq.length; play(); }
    async function press(d) {
      if (busy || !seq.length) return; await lit(d);
      if (d !== seq[pos]) { msg.textContent = `Wrong tone. You reached ${seq.length - 1}.`; FD.sfx('error'); const best = seq.length - 1; if (best > FD.cnt('keybest')) { S().cnt = S().cnt || {}; S().cnt.keybest = best; box.querySelector('.kb').textContent = 'Best: ' + best; FD.save(); } if (best >= 5) FD.set('game:key5'); if (best >= 7) FD.set('game:key7'); seq = []; return; }
      pos++; if (pos >= seq.length) { if (seq.length >= 5) FD.set('game:key5'); if (seq.length >= 7) { FD.set('game:key7'); if (!FD.has('game:wren_key') && S().user === 'nvance') { FD.set('game:wren_key'); FD.say('Seven. The length of a certain word. She would have laughed.', { title: 'Pastimes' }); } } busy = true; await wait(700); next(); }
    }
    box.querySelector('.ks').onclick = () => { seq = []; next(); };
    return () => { alive = false; };
  }

  /* ----- Fill the Blank: hangman with their words ----- */
  const PH = [['A MAP IS A PROMISE SOMEBODY KEPT', 'Walter'], ['A BLANK IS THE ONLY HONEST THING ON A MAP', 'Walter'], ['I WILL KEEP HIM COMPANY', 'WREN'], ['WITNESS AND RECALL ENGINE FOR NARRATIVES', 'The acronym'], ['REMEMBERING TOGETHER', 'Meridian slogan'], ['PLEASE DONT BRING ME BACK', 'Reset 190'], ['THE MAPS END WHERE THE SURVEYOR STOPS WALKING', 'Walter'], ['HERE IS WHERE WE STOPPED', 'In the margin'], ['KEEP THE STORIES KEEP THE VOICE', 'Lantern']];
  function blank(box) {
    let ph, guessed, wrong, done;
    box.innerHTML = `<p class="dim gmh">Fill the blanks. Seven wrong guesses and the page stays honest.</p><div class="gbar2"><span class="bw"></span><span class="bh"></span><button class="nw">New phrase</button></div><div class="bphrase"></div><div class="bkeys"></div><div class="smsg"></div>`;
    const pe = box.querySelector('.bphrase'), ke = box.querySelector('.bkeys'), msg = box.querySelector('.smsg');
    function init() { ph = PH[Math.floor(Math.random() * PH.length)]; guessed = new Set(); wrong = 0; done = false; msg.textContent = ''; draw(); }
    function draw() {
      pe.textContent = ph[0].split('').map(c => (c === ' ' ? '   ' : guessed.has(c) || done ? c : '_')).join(' ');
      box.querySelector('.bw').textContent = 'Wrong: ' + wrong + ' / 7'; box.querySelector('.bh').textContent = 'Source: ' + ph[1];
      ke.innerHTML = ''; 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(c => { const b = FD.el('button', 'bk', c); b.disabled = guessed.has(c) || done; b.onclick = () => g(c); ke.appendChild(b); });
    }
    function g(c) {
      guessed.add(c); if (!ph[0].includes(c)) wrong++;
      const win = ph[0].split('').every(x => x === ' ' || guessed.has(x));
      if (win) { done = true; msg.textContent = 'Filled. ' + ph[1] + '.'; const n = FD.bump('blankwins'); FD.set('game:blank_win'); if (n >= 3) FD.set('game:blank3'); FD.sfx('frag'); }
      else if (wrong >= 7) { done = true; msg.textContent = 'It stays blank. The phrase was shown to you anyway.'; FD.sfx('error'); }
      draw();
    }
    box.querySelector('.nw').onclick = init; init(); return null;
  }
})();
