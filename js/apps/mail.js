/* Postbox */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data;
  FD.unreadMail = () => Object.keys(S().mail).filter(id => !S().mail[id].read).length;

  FD.apps.mail = {
    open(focus) {
      FD.wm.open({
        app: 'mail', key: 'mail', title: 'Postbox', icon: 'mail', w: 820, h: 500,
        reuse: w => { if (focus && w.pick) w.pick('Inbox', focus); },
        render(w) {
          let folder = 'Inbox', cur = null;
          w.body.innerHTML = `<div class="ml"><div class="mfold"></div><div class="mlist"></div><div class="mread"><p class="dim" style="padding:20px">Select a message.</p></div></div>`;
          const fold = w.body.querySelector('.mfold'), list = w.body.querySelector('.mlist'), read = w.body.querySelector('.mread');
          const items = () => {
            if (folder === 'Inbox') return Object.keys(S().mail).map(id => ({ id, m: D.mail[id], st: S().mail[id] })).sort((a, b) => b.m.date.localeCompare(a.m.date));
            const src = folder === 'Sent' ? D.mailSent.concat(S().sent || []).sort((a, b) => b.date.localeCompare(a.date)) : D.mailDrafts;
            return src.map(m => ({ id: m.id, m, st: { read: true }, sent: true }));
          };
          function draw() {
            fold.innerHTML = '';
            [['Inbox', FD.unreadMail()], ['Drafts', D.mailDrafts.length], ['Sent', D.mailSent.length + (S().sent || []).length]].forEach(([f, c]) => { const b = FD.el('div', 'mf' + (f === folder ? ' on' : ''), `${f}${c ? ` <span class="badge">${c}</span>` : ''}`); b.onclick = () => { folder = f; cur = null; read.innerHTML = '<p class="dim" style="padding:20px">Select a message.</p>'; draw(); }; fold.appendChild(b); });
            list.innerHTML = '';
            items().forEach(it => {
              const r = FD.el('div', 'mi' + (it.st.read ? '' : ' unread') + (cur === it.id ? ' on' : ''), `<b>${FD.esc(it.m.from)}${it.m.to && it.sent ? '' : ''}</b>${it.m.held ? ' <span class="late">late</span>' : ''}<div>${FD.esc(it.m.subject)}</div><small>${it.m.date}</small>`);
              r.onclick = () => show(it); list.appendChild(r);
            });
            if (!list.children.length) list.innerHTML = '<p class="dim" style="padding:14px">Empty.</p>';
          }
          function show(it) {
            cur = it.id; const m = it.m;
            if (!it.sent && !S().mail[it.id].read) { S().mail[it.id].read = true; FD.bus.emit('mail'); }
            FD.set('read:' + it.id);
            let h = `<div class="mh"><div class="ms">${FD.esc(m.subject)}</div><div><b>From:</b> ${FD.esc(m.from)} ${m.addr ? '&lt;' + FD.esc(m.addr) + '&gt;' : ''}</div>${m.to ? `<div><b>To:</b> ${FD.esc(m.to)}</div>` : ''}<div><b>Date:</b> ${m.date}${!it.sent && m.held ? ` &nbsp; <b>Delivered:</b> ${FD.stamp(FD.date(S().mail[it.id].t))} (your clock)` : ''}</div>${m.held && !it.sent ? `<div class="held">${FD.esc(m.held)}</div>` : ''}</div><pre class="mb">${FD.esc(m.body)}</pre>`;
            if (m.attach) { h += '<div class="att"><b>Attachments:</b> '; m.attach.forEach(a => { const n = FD.fs.get(a); h += `<button data-open="${a}">${n ? FD.esc(n.name) : a}</button>`; }); h += '</div>'; }
            read.innerHTML = h;
            const rp = !it.sent && D.replies[it.id];
            if (rp) { const bx = FD.el('div', 'att', '<b>Reply:</b> '); rp.forEach(r => { const done = (S().rep || {})[it.id + '|' + r.label]; const b = FD.el('button', '', (done ? '&#10003; ' : '') + FD.esc(r.label)); b.disabled = !!done; b.onclick = () => { FD.sendReply(it.id, r); setTimeout(() => show(it), 80); }; bx.appendChild(b); }); read.appendChild(bx); }
            read.querySelectorAll('[data-open]').forEach(b => b.onclick = () => FD.open(b.dataset.open));
            draw();
          }
          w.pick = (f, id) => { folder = f; draw(); const it = items().find(x => x.id === id); if (it) show(it); };
          const offs = [FD.bus.on('mail', () => w.el.isConnected && draw()), FD.bus.on('change', () => w.el.isConnected && draw())];
          w.on('close', () => offs.forEach(o => o()));
          draw(); if (focus) w.pick('Inbox', focus);
        },
      });
    },
  };
})();
