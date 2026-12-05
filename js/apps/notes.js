/* Scratchpad: your own notes, saved */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state;
  FD.fs.nodes.app_notes = { id: 'app_notes', parent: 'desk', name: 'Scratchpad', type: 'exe', app: 'notes', ico: 'book', sort: 10, m: '2026-12-05 08:13', hist: [['2026-12-05 08:13', 'WREN', 'Installed. "For the person who will need to write things down."']] };
  FD.apps.notes = {
    open() {
      FD.wm.open({
        app: 'notes', key: 'notes', title: 'Scratchpad', icon: 'book', w: 440, h: 360,
        render(w) {
          w.body.innerHTML = '<div class="np"><textarea spellcheck="false" placeholder="Your own notes. Passwords, dates, bearings. Saved automatically. WREN says it will not read them."></textarea><div class="npf dim"></div></div>';
          const ta = w.body.querySelector('textarea'), ft = w.body.querySelector('.npf');
          ta.value = S().notes || ''; const upd = () => { ft.textContent = ta.value.length + ' characters'; };
          ta.addEventListener('input', () => { S().notes = ta.value; upd(); FD.save(); if (ta.value.length > 15) FD.set('used:notes'); });
          upd(); setTimeout(() => ta.focus(), 30);
        },
      });
    },
  };
})();
