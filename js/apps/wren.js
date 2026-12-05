/* WREN: the conversation */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data;
  let busy = false;

  FD.apps.wren = {
    open() {
      FD.wm.open({
        app: 'wren', key: 'wren', title: 'WREN', icon: 'wren', w: 660, h: 500, cls: 'wrenwin',
        render(w) {
          w.body.innerHTML = `<div class="wr"><div class="wlog"></div><div class="wside"><div class="wh">Ask WREN</div><div class="wtop"></div><div class="wch"></div></div></div>`;
          const log = w.body.querySelector('.wlog'), top = w.body.querySelector('.wtop'), ch = w.body.querySelector('.wch');
          const line = (e, anim) => {
            const d = FD.el('div', 'wl ' + (e.w === 'U' ? 'u' : 'w')); log.appendChild(d);
            if (e.w === 'U' || !anim) { d.textContent = (e.w === 'U' ? '> ' : '') + e.text; }
            else { let i = 0; const iv = setInterval(() => { if (!d.isConnected) return clearInterval(iv); i += 2; d.textContent = e.text.slice(0, i); log.scrollTop = log.scrollHeight; if (i >= e.text.length) clearInterval(iv); }, 14); }
            log.scrollTop = log.scrollHeight;
          };
          if (!S().wlog.length) { S().wlog.push({ w: 'W', text: 'wren.svc online. Listening. Take your time.' }); }
          S().wlog.forEach(e => line(e, false));
          let shown = S().wlog.length;
          const offLog = FD.bus.on('wlog', () => { if (!w.el.isConnected) return; while (shown < S().wlog.length) line(S().wlog[shown++], true); });
          function drawTopics() {
            top.innerHTML = ''; ch.innerHTML = '';
            D.topics.filter(t => { try { return t.req(); } catch (e) { return false; } }).forEach(t => {
              const b = FD.el('button', 'tp' + (S().topics[t.id] ? ' seen' : ''), FD.esc(t.label)); b.disabled = busy; b.onclick = () => run(t); top.appendChild(b);
            });
          }
          function speak(lines, done) {
            let i = 0; busy = true; drawTopics();
            const next = () => {
              if (i >= lines.length) { busy = false; if (done) done(); if (w.el.isConnected) drawTopics(); return; }
              const text = lines[i++]; S().wlog.push({ w: 'W', text }); shown = Math.min(shown, S().wlog.length - 1); FD.bus.emit('wlog'); FD.sfx('key');
              setTimeout(next, 900 + text.length * 22);
            };
            next();
          }
          function run(t) {
            if (busy) return;
            S().wlog.push({ w: 'U', text: t.label }); FD.bus.emit('wlog');
            S().topics[t.id] = 1;
            const lines = typeof t.lines === 'function' ? t.lines() : t.lines;
            speak(lines, () => {
              if (t.then) t.then();
              if (t.choices) {
                ch.innerHTML = '';
                t.choices.forEach(c => { const b = FD.el('button', 'tp ask', FD.esc(c.label)); b.onclick = () => { ch.innerHTML = ''; S().wlog.push({ w: 'U', text: c.label }); FD.bus.emit('wlog'); speak(c.lines, () => { if (c.then) c.then(); }); }; ch.appendChild(b); });
              }
              FD.save();
            });
          }
          const offCh = FD.bus.on('change', () => { if (w.el.isConnected && !busy) drawTopics(); });
          w.on('close', () => { offLog(); offCh(); });
          drawTopics();
        },
      });
    },
  };
})();
