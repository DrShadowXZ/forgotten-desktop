/* My Files */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, fs = FD.fs, N = fs.nodes;

  FD.apps.explorer = {
    open(start) {
      const guest = S().user === 'guest';
      FD.wm.open({
        app: 'explorer', title: 'My Files', icon: 'folder', w: 780, h: 470,
        render(w) {
          let cur = start && N[start] ? start : (guest ? 'g_desk' : 'desk'), back = [], sel = null, q = '', hid = false;
          w.body.innerHTML = `<div class="xp"><div class="xtb"><button data-a="back" title="Back">&#9664;</button><button data-a="up" title="Up one level">&#9650;</button><input class="addr" readonly><input class="srch" placeholder="Search names and contents..."><label class="chk"><input type="checkbox" class="hid"> Show hidden</label></div>
            <div class="xtb2"><button data-a="nf">New folder</button><button data-a="rn">Rename</button><button data-a="del">Delete</button><span class="dim">Deleted things go to the Recycle Bin and can be restored.</span></div>
            <div class="xmain"><div class="xside"></div><div class="xlist"></div></div>
            <div class="xbar"><span class="st"></span><span class="acts"><button data-a="open">Open</button><button data-a="prop">Properties</button><button data-a="restore" style="display:none">Restore</button></span></div></div>`;
          const $ = s => w.body.querySelector(s), list = $('.xlist'), side = $('.xside');
          const places = guest ? [['Desktop', 'g_desk', 'folder'], ['C:\\', 'c', 'comp']] : [['Desktop', 'desk', 'folder'], ['Documents', 'docs', 'folder'], ['Journal', 'journal', 'folder'], ['Pictures', 'pics', 'img'], ['Voice', 'voice', 'wav'], ['Downloads', 'dl', 'folder'], ['Recycle Bin', 'bin', 'bin'], ['C:\\', 'c', 'comp']];
          const go = id => { if (id === cur) return; back.push(cur); cur = id; q = ''; $('.srch').value = ''; sel = null; draw(); };
          const activate = id => {
            const n = fs.get(id); if (!n) return;
            const target = n.id === 'app_bin' ? 'bin' : id;
            if (n.type === 'vault') { if (S().unlocked[id]) { S().opened[id] = S().opened[id] === undefined ? S().t : S().opened[id]; go(id); } else fs.unlockPrompt(id, () => go(id)); return; }
            if (n.type === 'folder' || n.type === 'bin') return go(target);
            FD.open(id);
          };
          const found = () => {
            const k = q.toLowerCase(), out = [];
            Object.keys(N).forEach(id => {
              const n = fs.get(id);
              if (!fs.visible(n) || !fs.canSee(n) || n.hidden || fs.isContainer(n) || n.type === 'exe' || n.parent === 'bin') return;
              let p = N[n.parent]; while (p) { if (p.type === 'vault' && !S().unlocked[p.id]) return; p = N[p.parent]; }
              const hay = (n.type === 'txt' || n.type === 'csv') ? fs.render(fs.text(n), false).plain.toLowerCase() : '';
              if (n.name.toLowerCase().includes(k) || hay.includes(k)) out.push(n);
            });
            return out;
          };
          function draw() {
            side.innerHTML = '';
            places.forEach(([lbl, id, ic]) => { const b = FD.el('div', 'place' + (id === cur ? ' on' : ''), FD.icon(ic, 16) + '<span>' + FD.esc(lbl) + '</span>'); b.onclick = () => go(id); side.appendChild(b); });
            const rows = q ? found() : fs.kids(cur, { hidden: hid });
            $('.addr').value = q ? `Search results for "${q}"` : fs.path(cur);
            let h = `<table class="ftab"><thead><tr><th>Name</th><th>Type</th><th>Modified</th><th>Size</th></tr></thead><tbody>`;
            rows.forEach(n => { h += `<tr data-id="${n.id}" class="${sel === n.id ? 'sel' : ''}${n.hidden ? ' ghost' : ''}"><td>${FD.typeIcon(n)} <span>${FD.esc(n.name)}</span>${q ? ` <em class="dim">${FD.esc(fs.path(n.parent))}</em>` : ''}</td><td>${fs.typeName(n)}</td><td>${fs.modified(n) || ''}</td><td>${fs.size(n)}</td></tr>`; });
            if (!rows.length) h += `<tr><td colspan="4" class="dim" style="padding:20px">${q ? 'Nothing found.' : cur === 'bin' ? 'The Recycle Bin is empty.' : N[cur] && N[cur].type === 'vault' ? 'This vault is empty.' : 'This folder is empty.'}</td></tr>`;
            list.innerHTML = h + '</tbody></table>';
            list.querySelectorAll('tr[data-id]').forEach(tr => { tr.onclick = () => { sel = tr.dataset.id; list.querySelectorAll('tr.sel').forEach(x => x.classList.remove('sel')); tr.classList.add('sel'); status(); FD.sfx('click'); }; tr.ondblclick = () => activate(tr.dataset.id); tr.oncontextmenu = e => { e.preventDefault(); sel = tr.dataset.id; FD.set('used:ctx'); const n = fs.get(sel), it = [['Open', () => activate(sel)], ['Properties / History', () => FD.apps.props.open(sel)]]; if (n.parent === 'bin') it.push(['Restore', () => { fs.restore(sel); sel = null; }]); FD.ui.menu(e.clientX, e.clientY, it); draw(); }; });
            status();
          }
          function status() {
            const n = sel && fs.get(sel); const rc = $('[data-a=restore]');
            rc.style.display = n && n.parent === 'bin' ? '' : 'none';
            $('.st').textContent = n ? `${n.name}  -  ${fs.typeName(n)}${n.lock && !S().unlocked[n.id] ? '  -  locked' : ''}` : (q ? '' : `${fs.kids(cur, { hidden: hid }).length} item(s)`);
          }
          list.addEventListener('contextmenu', e => { if (e.target.closest('tr[data-id]')) return; e.preventDefault(); FD.ui.menu(e.clientX, e.clientY, [['New folder', () => { if (cur === 'bin' || cur === 'root') return; FD.shell.newFolder(cur); }], ['Refresh', draw]]); });
          w.body.addEventListener('click', e => {
            const a = e.target.dataset && e.target.dataset.a; if (!a) return;
            if (a === 'back' && back.length) { cur = back.pop(); q = ''; $('.srch').value = ''; sel = null; draw(); }
            if (a === 'up') { const p = N[cur] && N[cur].parent; if (p && fs.canSee(fs.get(p))) go(p); }
            if (a === 'open' && sel) activate(sel);
            if (a === 'prop' && sel) FD.apps.props.open(sel);
            if (a === 'restore' && sel) { fs.restore(sel); sel = null; }
            if (a === 'nf') { if (cur === 'bin' || cur === 'root' || (N[cur] && N[cur].type === 'vault')) return FD.ui.toast('Cannot create here', 'Pick an ordinary folder.'); FD.shell.newFolder(cur); }
            if (a === 'rn' && sel) FD.shell.rename(sel);
            if (a === 'del' && sel) { const n = fs.get(sel); if (!fs.canTrash(n)) return FD.ui.toast('Cannot delete', 'Programs and system folders stay.'); fs.trash(sel); sel = null; }
          });
          $('.srch').addEventListener('input', e => { q = e.target.value.trim(); sel = null; if (q.length > 2) FD.set('used:search'); draw(); });
          $('.hid').addEventListener('change', e => { hid = e.target.checked; draw(); });
          const off = FD.bus.on('change', () => { if (w.el.isConnected) draw(); });
          w.on('close', () => { off(); });
          draw();
        },
      });
    },
  };
})();
