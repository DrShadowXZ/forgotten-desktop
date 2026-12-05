/* Wayfinder */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data;

  FD.apps.browser = {
    open(url) {
      FD.wm.open({
        app: 'browser', key: 'browser', title: 'Wayfinder', icon: 'web', w: 780, h: 520,
        reuse: w => { if (url && w.nav) w.nav(url); },
        render(w) {
          w.body.innerHTML = `<div class="br"><div class="btb"><button data-a="back">&#9664;</button><button data-a="fwd">&#9654;</button><input class="burl" spellcheck="false"><button data-a="go">Go</button></div><div class="bmk"></div><div class="bban"></div><div class="bpage"></div></div>`;
          const $ = s => w.body.querySelector(s), page = $('.bpage'), ban = $('.bban'), urlIn = $('.burl'), mk = $('.bmk');
          let hist = [], idx = -1;
          const bm = () => { mk.innerHTML = ''; D.bookmarks.filter(b => !b.appear || FD.has(b.appear)).forEach(b => { const a = FD.el('button', 'bm', FD.esc(b.label)); a.onclick = () => nav(b.url); mk.appendChild(a); }); };
          function load(u) {
            const q = {}; let base = u.trim();
            if (base.includes('?')) { const [b, s] = base.split('?'); base = b; s.split('&').forEach(p => { const [k, v] = p.split('='); q[k] = decodeURIComponent(v || ''); }); }
            if (!/^[a-z]+:\/\//.test(base)) base = 'wayfinder://' + base.replace(/^\/+/, '');
            const pg = D.web[base];
            urlIn.value = u; ban.className = 'bban'; ban.textContent = '';
            if (!pg || (base.startsWith('hearth://') && (!FD.has('hearth_online') || !FD.svcOn('net')))) {
              w.setTitle('Wayfinder - no connection');
              page.innerHTML = `<div class="err"><h2>Cannot reach that page</h2><p>${FD.esc(base)} is not in the cache, and the network is not connected.</p></div>`; return;
            }
            w.setTitle('Wayfinder - ' + pg.title);
            if (pg.cached === 'LIVE') { ban.className = 'bban live'; ban.textContent = 'LIVE (connection limited). This page is not from your cache. It arrived while the machine was awake.'; }
            else if (pg.cached) { ban.className = 'bban cache'; ban.textContent = 'Cached copy from ' + pg.cached + '. This is how the page looked the last time anyone saw it.'; }
            page.innerHTML = pg.html(q); page.scrollTop = 0;
            const scheme = base.split(':')[0]; FD.set('visit:' + scheme); if (scheme === 'ledger') FD.set('visit:ledger');
            page.querySelectorAll('[data-go]').forEach(a => a.onclick = () => nav(a.dataset.go));
            page.querySelectorAll('form[data-act=lookup]').forEach(f => f.onsubmit = e => { e.preventDefault(); nav('meridian://staff/lookup?id=' + encodeURIComponent(f.id.value)); });
            page.querySelectorAll('form[data-act=search]').forEach(f => f.onsubmit = e => { e.preventDefault(); nav('wayfinder://search?q=' + encodeURIComponent(f.q.value)); });
            if (base.startsWith('hearth://')) FD.set('hearth_seen');
          }
          function nav(u) { hist = hist.slice(0, idx + 1); hist.push(u); idx++; load(u); }
          w.nav = nav;
          w.body.addEventListener('click', e => {
            const a = e.target.dataset && e.target.dataset.a;
            if (a === 'back' && idx > 0) load(hist[--idx]);
            if (a === 'fwd' && idx < hist.length - 1) load(hist[++idx]);
            if (a === 'go') nav(urlIn.value);
          });
          urlIn.addEventListener('keydown', e => { if (e.key === 'Enter') nav(urlIn.value); });
          const off = FD.bus.on('change', () => { if (w.el.isConnected) bm(); });
          w.on('close', () => off());
          bm(); nav(url || 'wayfinder://home');
        },
      });
    },
  };
})();
