/* Text viewer + Properties (the history of a thing) */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, fs = FD.fs;

  FD.apps.viewer = {
    open(id) {
      const n0 = fs.get(id);
      FD.wm.open({
        app: 'viewer', key: 'v:' + id, title: n0.name, icon: 'txt', w: 600, h: 480,
        render(w) {
          w.body.innerHTML = `<div class="vw"><div class="vbar"><span class="vp"></span><button data-a="prop">Properties / History</button></div><div class="vnote"></div><pre class="doc"></pre></div>`;
          const doc = w.body.querySelector('.doc'), note = w.body.querySelector('.vnote');
          w.body.querySelector('.vp').textContent = fs.path(id);
          let last = null;
          const draw = () => {
            const n = fs.get(id), r = fs.render(fs.text(n));
            if (last !== null && last !== r.html) { note.textContent = 'This file changed while you were reading it.'; note.classList.add('show'); FD.sfx('glitch'); setTimeout(() => note.classList.remove('show'), 6000); }
            if (last !== r.html) { const top = doc.scrollTop; doc.innerHTML = r.html; doc.scrollTop = top; }
            last = r.html; w.setTitle(n.name);
          };
          w.body.querySelector('[data-a=prop]').onclick = () => FD.apps.props.open(id);
          const off = FD.bus.on('change', () => { if (w.el.isConnected) draw(); });
          w.on('close', () => off());
          draw();
        },
      });
    },
    openText(title, text) {
      FD.wm.open({ app: 'viewer', title, icon: 'txt', w: 560, h: 440, render(w) { w.body.innerHTML = `<div class="vw"><div class="vnote show">A previous version, as it was. It cannot be edited.</div><pre class="doc"></pre></div>`; w.body.querySelector('.doc').innerHTML = fs.render(text).html; } });
    },
  };

  FD.apps.props = {
    open(id) {
      FD.wm.open({
        app: 'props', key: 'p:' + id, title: 'Properties', icon: 'gear', w: 460, h: 470, fixed: true,
        render(w) {
          const draw = (tab) => {
            const n = fs.get(id), lock = n.lock ? (S().unlocked[id] ? 'Unlocked' : 'Locked') : 'No';
            const kids = fs.isContainer(n) ? fs.kids(id, { hidden: true }).length : null;
            w.setTitle(n.name + ' - Properties');
            let h = `<div class="pr"><div class="ptabs"><button class="${tab === 'g' ? 'on' : ''}" data-t="g">General</button><button class="${tab === 'h' ? 'on' : ''}" data-t="h">History</button></div><div class="pbody">`;
            if (tab === 'g') {
              h += `<div class="phead">${FD.typeIcon(n).replace('width="24" height="24"', 'width="40" height="40"')}<b>${FD.esc(n.name)}</b></div><table class="ptab">
                <tr><td>Type</td><td>${fs.typeName(n)}</td></tr><tr><td>Location</td><td>${FD.esc(n.parent ? fs.path(n.parent) : '')}</td></tr>
                ${kids !== null ? `<tr><td>Contains</td><td>${kids} item(s)</td></tr>` : `<tr><td>Size</td><td>${fs.size(n) || '-'}</td></tr>`}
                <tr><td>Created</td><td>${n.c || (n.hist && n.hist[0] ? n.hist[0][0] : '-')}</td></tr><tr><td>Modified</td><td>${fs.modified(n) || '-'}</td></tr>
                <tr><td>Owner</td><td>${FD.esc(n.owner || 'nvance')}</td></tr><tr><td>Locked</td><td>${lock}</td></tr>
                <tr><td>Opened by you</td><td>${S().openCount[id] ? S().openCount[id] + ' time(s)' : 'never'}</td></tr></table>`;
            } else {
              const hs = fs.history(n);
              h += `<p class="dim">Everything this item remembers about itself.</p>`;
              hs.forEach(e => { h += `<div class="hrow"><span class="hw">${e.when}</span><b>${FD.esc(e.who)}</b> ${FD.esc(e.what)}${e.ver !== undefined ? ` <a class="hv" data-v="${e.ver}">view version</a>` : ''}</div>`; });
              if (!hs.length) h += '<p class="dim">Nothing is recorded.</p>';
            }
            w.body.innerHTML = h + '</div></div>';
            w.body.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (b.dataset.t === 'h') FD.set('used:history'); draw(b.dataset.t); });
            w.body.querySelectorAll('[data-v]').forEach(b => b.onclick = () => FD.apps.viewer.openText(n.name + ' (version ' + (+b.dataset.v + 2) + ')', fs.versionText(n, +b.dataset.v)));
          };
          draw('g');
          const off = FD.bus.on('change', () => { if (w.el.isConnected) { const on = w.body.querySelector('.ptabs .on'); draw(on && on.dataset.t || 'g'); } });
          w.on('close', () => off());
        },
      });
    },
  };
})();
