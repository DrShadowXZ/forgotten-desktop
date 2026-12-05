/* Gallery and Soundbox */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data, fs = FD.fs;

  /* ---------- Gallery ---------- */
  FD.apps.gallery = {
    open(imgId) {
      FD.wm.open({
        app: 'gallery', key: 'gallery', title: 'Gallery', icon: 'img', w: 720, h: 500,
        reuse: w => { if (imgId && w.show) w.show(imgId); },
        render(w) {
          w.body.innerHTML = `<div class="gl"><div class="gthumbs"></div><div class="gmain"><div class="gimg"></div><div class="gcap"></div><div class="gbar"><button data-a="zoom">Zoom</button><button data-a="prop">Properties / History</button></div></div></div>`;
          const thumbs = w.body.querySelector('.gthumbs'), view = w.body.querySelector('.gimg'), cap = w.body.querySelector('.gcap');
          let cur = null, zoom = false;
          const nodes = () => Object.keys(fs.nodes).map(fs.get).filter(n => n.type === 'img' && fs.visible(n) && fs.canSee(n));
          function show(id) {
            cur = id; const im = D.images[id]; if (!im) return;
            if (id === 'torn' && !FD.has('puzzle:torn')) { const n0 = nodes().find(x => x.imgId === id); if (n0) { if (S().opened[n0.id] === undefined) S().opened[n0.id] = S().t; FD.set('open:' + n0.id); } renderTorn(); draw(); return; }
            view.innerHTML = im.svg(); view.classList.toggle('zoom', zoom); cap.textContent = im.caption();
            const n = nodes().find(x => x.imgId === id); if (n) { if (S().opened[n.id] === undefined) S().opened[n.id] = S().t; S().openCount[n.id] = (S().openCount[n.id] || 0) + 1; FD.set('open:' + n.id); }
            FD.set('seen:' + id); draw();
          }
          function draw() {
            thumbs.innerHTML = '';
            nodes().forEach(n => { const im = D.images[n.imgId]; const t = FD.el('div', 'th' + (cur === n.imgId ? ' on' : ''), im.svg() + `<span>${FD.esc(n.name)}</span>`); t.onclick = () => show(n.imgId); thumbs.appendChild(t); });
          }
          function renderTorn() {
            const svg = D.images.torn.svg(); cap.textContent = D.images.torn.caption();
            if (!S().torn) { let o; do { o = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - 0.5); } while (o.every((v, i) => v === i)); S().torn = o; }
            let pick = -1;
            const paint = () => {
              view.innerHTML = '<div class="torn"></div>'; const g = view.firstChild;
              S().torn.forEach((pc, pos) => {
                const c = FD.el('div', pos === pick ? 'pick' : ''); c.innerHTML = svg.replace('viewBox="0 0 400 300"', `viewBox="${(pc % 3) * 133.34} ${Math.floor(pc / 3) * 150} 133.34 150"`);
                c.onclick = () => { if (pick < 0) { pick = pos; paint(); return; } const t = S().torn[pick]; S().torn[pick] = S().torn[pos]; S().torn[pos] = t; pick = -1; FD.sfx('click'); if (S().torn.every((v, i) => v === i)) { FD.set('puzzle:torn'); FD.sfx('frag'); show('torn'); return; } FD.save(); paint(); };
                g.appendChild(c);
              });
            };
            paint();
          }
          w.show = show;
          w.body.addEventListener('click', e => {
            const a = e.target.dataset && e.target.dataset.a;
            if (a === 'zoom') { zoom = !zoom; view.classList.toggle('zoom', zoom); }
            if (a === 'prop') { const n = nodes().find(x => x.imgId === cur); if (n) FD.apps.props.open(n.id); }
          });
          const off = FD.bus.on('change', () => { if (w.el.isConnected && cur && !(cur === 'torn' && !FD.has('puzzle:torn'))) { cap.textContent = D.images[cur].caption(); view.innerHTML = D.images[cur].svg(); view.classList.toggle('zoom', zoom); } });
          w.on('close', () => off());
          const first = imgId || (nodes()[0] && nodes()[0].imgId);
          draw(); if (first) show(first);
        },
      });
    },
  };

  /* ---------- Soundbox ---------- */
  FD.apps.soundbox = {
    open(nodeId) {
      FD.wm.open({
        app: 'soundbox', key: 'soundbox', title: 'Soundbox', icon: 'sound', w: 760, h: 500,
        reuse: w => { if (nodeId && w.load) w.load(nodeId); },
        render(w) {
          w.body.innerHTML = `<div class="sb"><div class="stk"></div><div class="splay"><div class="stitle">Choose a recording.</div><div class="sviz"></div><div class="skeys" style="display:none"></div><div class="lamp" style="display:none"></div><div class="sbar"><button data-a="play">&#9654; Play</button><button data-a="stop">&#9632; Stop</button><button data-a="all">Show whole transcript</button><label class="chk"><input type="checkbox" class="spk"> Voices (speech, or a murmur if your browser has none)</label></div><div class="strans"></div></div></div>`;
          const $ = s => w.body.querySelector(s), tk = $('.stk'), trans = $('.strans'), viz = $('.sviz'), keys = $('.skeys'), title = $('.stitle'), lampEl = $('.lamp');
          for (let i = 0; i < 28; i++) viz.appendChild(FD.el('i'));
          '123456789*0#'.split('').forEach(k => keys.appendChild(FD.el('b', '', k)));
          $('.spk').checked = !!S().set.speak; $('.spk').onchange = e => { S().set.speak = e.target.checked; FD.save(); };
          let cur = null, timer = null, tok = 0, vz = null, shown = 0, playing = false;
          const nodes = () => Object.keys(fs.nodes).map(fs.get).filter(n => n.type === 'wav' && fs.visible(n) && fs.canSee(n));
          const tok2 = () => tok;
          function stop() { tok++; clearTimeout(timer); clearInterval(vz); playing = false; viz.classList.remove('on'); [...viz.children].forEach(b => b.style.height = '4px'); keys.querySelectorAll('.lit').forEach(k => k.classList.remove('lit')); if ('speechSynthesis' in window) try { speechSynthesis.cancel(); } catch (e) {} }
          function draw() {
            tk.innerHTML = '';
            nodes().forEach(n => { const locked = n.lock && !S().unlocked[n.id]; const t = FD.el('div', 'tk' + (cur === n.id ? ' on' : ''), `${FD.icon(locked ? 'lock' : 'wav', 18)}<span>${FD.esc(n.name)}</span><small>${locked ? 'sealed' : D.tracks[n.id].len}</small>`); t.onclick = () => load(n.id); tk.appendChild(t); });
          }
          function load(id) {
            const n = fs.get(id); if (!n) return;
            const go = () => { stop(); cur = id; shown = 0; trans.innerHTML = ''; title.textContent = D.tracks[id].title; keys.style.display = D.tracks[id].lines.some(l => l.tones) ? '' : 'none'; lampEl.style.display = D.tracks[id].lines.some(l => l.morse) ? '' : 'none'; if (S().opened[id] === undefined) S().opened[id] = S().t; S().openCount[id] = (S().openCount[id] || 0) + 1; FD.set('open:' + id); draw(); };
            if (n.lock && !S().unlocked[id]) return fs.unlockPrompt(id, () => { go(); play(); });
            go();
          }
          function addLine(ln) {
            const d = FD.el('div', 'tl ' + ln.w.toLowerCase(), `<b>${FD.esc(ln.w)}</b> <span></span>`); d.querySelector('span').textContent = ln.t; trans.appendChild(d); trans.scrollTop = trans.scrollHeight;
          }
          function finish() {
            playing = false; viz.classList.remove('on'); clearInterval(vz); FD.set('heard:' + cur);
            if (FD.dread && FD.dread() >= 3 && FD.prefs.horror > 0 && Math.random() < 0.6 && cur !== 'w_0418') { addLine({ w: '???', t: 'I can hear you listening.' }); FD.glitch(); }
            if (cur === 'w_last' && FD.bump('last') >= 3) { addLine({ w: 'WALTER', t: "You're not Margaret. You're not Nora. Who keeps turning me on?" }); FD.glitch(); FD.later(6000, () => FD.apps.ending.play('margaret')); }
          }
          function play() {
            if (!cur) return; stop(); const id = cur, tr = D.tracks[id]; shown = 0; trans.innerHTML = ''; playing = true; const my = ++tok; viz.classList.add('on');
            vz = setInterval(() => [...viz.children].forEach(b => b.style.height = 4 + Math.random() * 38 + 'px'), 120);
            const step = () => {
              if (my !== tok) return;
              if (shown >= tr.lines.length) return finish();
              const ln = tr.lines[shown++]; addLine(ln); let d = Math.max(2000, ln.t.length * 48);
              if (ln.morse) {
                let tt = 0.5; ln.morse.split(' ').filter(Boolean).forEach(tok => { tok.split('').forEach(ch => { const dur = ch === '.' ? 0.14 : 0.42, at = tt; FD.tone(720, dur, 'sine', 0.06, at); setTimeout(() => { if (my !== tok2()) return; lampEl.classList.add('lit'); setTimeout(() => lampEl.classList.remove('lit'), dur * 1000); }, at * 1000); tt += dur + 0.16; }); tt += 0.45; });
                d = tt * 1000 + 800;
              } else if (ln.tones) {
                const ds = ln.tones.split(''); d = ds.length * 520 + 900;
                ds.forEach((c, i) => { FD.dtmf(c, 0.32, 0.5 + i * 0.52); setTimeout(() => { if (my !== tok) return; keys.querySelectorAll('.lit').forEach(k => k.classList.remove('lit')); const k = [...keys.children].find(x => x.textContent === c); if (k) k.classList.add('lit'); setTimeout(() => k && k.classList.remove('lit'), 360); }, 500 + i * 520); });
              } else if (ln.w !== 'ROAD' && ln.w !== 'MACHINE') {
                let adv = false;
                const spoke = FD.speak(ln.t, ln.w, () => { if (my !== tok || adv) return; adv = true; clearTimeout(timer); timer = setTimeout(step, 500); });
                if (spoke) d += 15000;
              }
              clearTimeout(timer); timer = setTimeout(step, d);
            };
            step();
          }
          w.load = id => { load(id); if (cur === id && !playing) play(); };
          w.body.addEventListener('click', e => {
            const a = e.target.dataset && e.target.dataset.a; if (!a) return;
            if (a === 'play') play(); if (a === 'stop') stop();
            if (a === 'all' && cur) { stop(); trans.innerHTML = ''; D.tracks[cur].lines.forEach(addLine); finish(); }
          });
          w.on('close', () => stop());
          draw(); if (nodeId) { load(nodeId); if (cur) play(); }
        },
      });
    },
  };
})();
