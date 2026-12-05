/* Casebook (your notes) and the ending */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data;

  FD.apps.casebook = {
    open() {
      FD.wm.open({
        app: 'casebook', key: 'casebook', title: 'Casebook', icon: 'book', w: 640, h: 500, cls: 'casewin',
        render(w) {
          let tab = 'frag'; FD.set('used:casebook');
          const draw = () => {
            const b = FD.fs.blanks();
            let h = `<div class="cb"><div class="cbh"><b>${FD.coreCount()} / 10</b> fragments &nbsp;&middot;&nbsp; <b>${b.solved} / ${b.total}</b> blanks restored &nbsp;&middot;&nbsp; endings: <b>${FD.endings().length} / ${FD.nEnd()}</b> &nbsp;&middot;&nbsp; achievements: <b>${Object.keys(FD.achs()).length} / ${D.ach.length}</b> &nbsp;&middot;&nbsp; WREN's trust: <b>${FD.trust()}</b></div><div class="ptabs">${['frag:Fragments', 'link:Connections', 'cast:People', 'lead:Leads', 'ach:Achievements', 'end:Endings'].map(x => { const [k, l] = x.split(':'); return `<button class="${tab === k ? 'on' : ''}" data-t="${k}">${l}</button>`; }).join('')}</div><div class="pbody">`;
            if (tab === 'frag') {
              const all = Object.values(D.fragments).sort((a, c) => a.date.localeCompare(c.date));
              all.forEach(fr => {
                if (S().frag[fr.id]) h += `<div class="fc got"><div class="fd">${fr.date}</div><b>${FD.esc(fr.title)}</b><p>${FD.esc(fr.text)}</p></div>`;
                else h += `<div class="fc"><div class="fd">${fr.id === 'wren_truth' ? '?' : fr.date}</div><b>? ? ?</b><p class="dim">${FD.esc(fr.id === 'wren_truth' ? 'Not yet.' : fr.clue)}</p></div>`;
              });
            } else if (tab === 'cast') {
              const c = D.cast.filter(x => { try { return x.req(); } catch (e) { return false; } });
              c.forEach(p => h += `<div class="fc got"><b>${FD.esc(p.name)}</b> <span class="dim">${FD.esc(p.role)}</span><p>${FD.esc(p.text)}</p></div>`);
              if (!c.length) h += '<p class="dim">You do not know anyone yet.</p>';
            } else if (tab === 'link') {
              const got = Object.keys(S().frag).filter(k => D.fragments[k]), opts = got.map(k => `<option value="${k}">${FD.esc(D.fragments[k].title)}</option>`).join('');
              h += `<p class="dim">Pick two fragments you think belong together. ${FD.linkCount()} of ${D.links.length} connections found.</p>`;
              h += got.length >= 2 ? `<div class="lk"><select id="la">${opts}</select> + <select id="lb">${opts}</select> <button class="btn" data-a="link">Connect</button></div><div class="fc lkres" style="display:none"></div>` : '<p class="dim">Find at least two fragments first.</p>';
              (S().links || []).forEach(i => { const l = D.links[i]; h += `<div class="fc got"><b>${FD.esc(D.fragments[l[0]].title)} + ${FD.esc(D.fragments[l[1]].title)}</b><p>${FD.esc(l[2])}</p></div>`; });
            } else if (tab === 'ach') {
              const have = FD.achs();
              D.ach.forEach(x => { const g = have[x.id]; h += `<div class="fc ${g ? 'got' : ''}"><b>${g || !x.secret ? FD.esc(x.title) : '? ? ?'}</b>${g ? ' &#9733;' : ''}<p class="${g ? '' : 'dim'}">${g || !x.secret ? FD.esc(x.text) : 'A secret.'}</p></div>`; });
            } else if (tab === 'end') {
              const got = FD.endings();
              Object.keys(D.endings).forEach(k => { const e = D.endings[k], g = got.includes(k); h += `<div class="fc ${g ? 'got' : ''}"><b>${g ? FD.esc(e.title) : '? ? ?'}</b>${g && e.horror ? ' <span class="late" style="background:#a33">horror</span>' : ''}<p class="${g ? '' : 'dim'}">${g ? FD.esc(e.sub) : FD.esc(e.hint || 'Undiscovered.')}</p>${g ? `<button class="btn" data-r="${k}">Replay</button>` : ''}</div>`; });
            } else {
              h += '<p class="dim">Things you could do next, closest first.</p>';
              FD.leads().slice(0, 5).forEach(t => h += `<div class="fc got"><p>${FD.esc(t)}</p></div>`);
            }
            w.body.innerHTML = h + '</div></div>';
            w.body.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { tab = x.dataset.t; draw(); });
            w.body.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { FD.set('used:replay'); FD.apps.ending.replay(b.dataset.r); });
            const lbtn = w.body.querySelector('[data-a=link]');
            if (lbtn) lbtn.onclick = () => {
              const a = w.body.querySelector('#la').value, b = w.body.querySelector('#lb').value, r = w.body.querySelector('.lkres'); r.style.display = '';
              const i = D.links.findIndex(l => (l[0] === a && l[1] === b) || (l[0] === b && l[1] === a));
              if (a === b || i < 0) { r.innerHTML = '<p class="dim">These do not obviously connect. Try another pair.</p>'; FD.sfx('error'); return; }
              S().links = S().links || []; if (S().links.includes(i)) { r.innerHTML = '<p>You already made this connection.</p>'; return; }
              S().links.push(i); FD.sfx('frag'); FD.save(); FD.set('link:' + i); draw();
            };
          };
          draw(); const off = FD.bus.on('change', () => w.el.isConnected && draw()); w.on('close', () => off());
        },
      });
    },
  };

  /* ---------- ending ---------- */
  FD.apps.ending = {
    choose() {
      if (S().ending || FD.wm.byKey('ending')) return;
      const full = FD.coreCount() >= 10;
      FD.wm.open({
        app: 'ending', key: 'ending', title: 'What happens to the archive?', icon: 'wren', w: 520, h: 640, dialog: true, x: 180, y: 10, cls: 'endwin',
        render(w) {
          const more = [
            ['redacted', 'Send it, with the names blacked out', 'Protect everyone named. Nobody can be sued. Nobody can be believed.'],
            ['edge', 'Let Walter decide, not WREN', 'Ask the echo itself. WREN stays; he does not.'],
            ['hearth', 'Share WREN with Hearth', 'Let it listen to more people. It would be so much less alone.'],
            ['thursday', 'Tell it you are Nora', 'It has waited so long. It would be so kind.'],
          ];
          const opts = [
            ['ledger', 'Send everything to Dana Okafor', 'The forms, the logs, the six minutes in the car. The voice will not go quietly, but it may go.'],
            ['rest', 'Let WREN rest', 'End wren.svc. Walter\'s echo finishes at last. The forms stay on a drive. Nobody else reads them.'],
            ['keeper', 'Keep it running', 'Leave the lamp lit. Change nothing. Let the room keep listening.'],
            ['legend', 'Send it, and then let it rest', full ? 'Put the legend on the map. Then, together, finish it. (You have found everything.)' : 'Locked. Only for someone who has seen every part of the story: ' + FD.coreCount() + ' of 10 core fragments found.', !full],
          ];
          w.body.innerHTML = `<div class="endc"><p>WREN has told you what it wants. It was built to ask a human first, and you are the human. Whatever you choose, it will accept.</p></div>`;
          opts.forEach(([id, t, d, lock]) => { const b = FD.el('button', 'endopt' + (lock ? ' lock' : ''), `<b>${FD.esc(t)}</b><span>${FD.esc(d)}</span>`); b.disabled = !!lock; b.onclick = () => { w.close(true); FD.apps.ending.play(id); }; w.body.firstChild.appendChild(b); });
          if (FD.trust && FD.trust() >= 3) more.push(['wren_choice', 'Ask WREN to choose', 'It trusts you now. Let it decide, in its own words.']);
          more.forEach(([id, t, d]) => { const b = FD.el('button', 'endopt', `<b>${FD.esc(t)}</b><span>${FD.esc(d)}</span>`); b.onclick = () => { w.close(true); FD.apps.ending.play(id); }; w.body.firstChild.appendChild(b); });
          const x = FD.el('button', 'btn', 'Not yet. Keep looking.'); x.onclick = () => { w.close(true); FD.ui.toast('Whenever you are ready', 'Start menu > The decision'); }; w.body.firstChild.appendChild(x);
        },
      });
    },
    replay(id) { this.play(id, { replay: true }); },
    play(id, opts) {
      opts = opts || {}; const e = D.endings[id]; if (!e || document.querySelector('.endscreen')) return;
      if (!opts.replay) { S().ending = id; FD.addEnding(id); FD.save(); FD.achCheck(); FD.running = false; }
      if (e.horror) FD.glitch();
      const v = FD.el('div', 'endscreen' + (e.horror ? ' horror' : '')); document.getElementById('glass').appendChild(v);
      v.innerHTML = `<div class="ends"><h1>${FD.esc(e.title)}</h1><h3>${FD.esc(e.sub)}</h3><div class="etxt"></div><div class="ebtn" style="opacity:0"></div></div>`;
      const box = v.querySelector('.etxt'); let i = 0;
      const next = () => {
        if (i >= e.text.length && opts.replay) { const bt = v.querySelector('.ebtn'); bt.innerHTML = '<button class="btn">Close</button>'; bt.style.opacity = 1; bt.querySelector('button').onclick = () => v.remove(); return; }
        if (i >= e.text.length) { const bt = v.querySelector('.ebtn'); bt.innerHTML = `<p class="dim">Fragments found: ${FD.coreCount()} / 10 &nbsp;&middot;&nbsp; Endings reached: ${FD.endings().length} / ${FD.nEnd()}</p><button class="btn" data-a="stay">Return to the desktop</button> <button class="btn" data-a="title">Power off</button>`; bt.style.opacity = 1; bt.querySelector('[data-a=stay]').onclick = () => { v.remove(); FD.running = true; }; bt.querySelector('[data-a=title]').onclick = () => location.reload(); return; }
        const p = FD.el('p'); p.textContent = e.text[i++]; box.appendChild(p); p.style.opacity = 0; requestAnimationFrame(() => p.style.opacity = 1);
        setTimeout(next, 3600 + p.textContent.length * 14);
      };
      setTimeout(next, 1200);
    },
  };
})();
