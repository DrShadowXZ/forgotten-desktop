/* Horror layer: dread level, self-editing files, the Lantern recall "virus", glitches, watching eyes */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data, N = FD.fs.nodes;
  const nv = () => S().user === 'nvance';
  FD.nEnd = () => Object.keys(D.endings).length;

  /* ---------- dread: 0..4, rises with the story ---------- */
  FD.dread = () => { if (!nv()) return 0; const n = FD.coreCount(); return (FD.has('ask_end') || FD.infStage() >= 3) ? 4 : n >= 8 ? 3 : n >= 5 ? 2 : n >= 3 ? 1 : 0; };
  const setBody = () => {
    const d = FD.dread(), b = document.body, inf = FD.infStage();
    ['hz1', 'hz2', 'hz3', 'hz4', 'inf1', 'inf2', 'inf3', 'inf4'].forEach(c => b.classList.remove(c));
    if (d) b.classList.add('hz' + d); if (inf) b.classList.add('inf' + Math.min(4, inf));
  };

  /* ---------- the bait: a "signing tool" attached to Keel's offer ---------- */
  N.agreement_viewer = { id: 'agreement_viewer', parent: 'dl', name: 'agreement_viewer.exe', type: 'exe', app: 'virus', ico: 'txt', hide: 'quarantined', m: '2004-10-27 03:13', size: 48213, owner: 'A. Keel',
    hist: [['2004-10-24 17:15', 'A. Keel', 'Created. Attachment of "Following up". Signature: NONE'], ['2004-10-27 03:13', 'lantern-recall', 'Modified remotely: payload updated (one minute after the export from the Lantern server)'], ['2004-10-29 21:55', 'lantern-recall', 'Beacon: waiting for a user to run it']] };

  const AGREE = `MERIDIAN SYSTEMS - DERIVED MODELS AGREEMENT (viewer v1.2)

Loading document ...
Page 1 of 41.

"Derived Models" means any model, persona, embedding, voice or
likeness built from, or in part from, recordings of any living or
deceased person ...

[viewer error: page 2 failed to render]`;

  FD.infStage = () => { const i = S().inf; if (!i || i.cleaned) return 0; const dt = S().t - i.at; return dt >= 150 ? 4 : dt >= 90 ? 3 : dt >= 40 ? 2 : 1; };
  FD.apps.virus = {
    open() {
      FD.wm.open({
        dialog: true, w: 420, h: 250, title: 'Security warning', icon: 'warn', x: 230, y: 110, render(w) {
          w.body.innerHTML = `<div class="alert"><div class="aic">${FD.icon('warn', 40)}</div><div class="atx"><b>agreement_viewer.exe</b> is not signed and its publisher is unknown.<br><br>Do you want to run it?</div></div><div class="abtn"><button class="btn run">Run anyway</button><button class="btn cn">Cancel</button></div>`;
          w.body.querySelector('.cn').onclick = () => { w.close(); if (!FD.has('scanned:agreement')) FD.ui.toast('Cancelled', 'Try the properties History tab, or the Console command: scan'); };
          w.body.querySelector('.run').onclick = () => { w.close(); FD.infect(); };
        },
      });
    },
  };
  FD.infect = () => {
    if (S().inf && !S().inf.cleaned) return;
    S().inf = { at: S().t, cleaned: 0 }; FD.set('infected'); FD.apps.viewer.openText('Derived Models Agreement (viewer v1.2)', AGREE);
    FD.later(2500, () => FD.ui.toast('Antivirus', 'No threats found.'));
    FD.later(5000, () => { setBody(); FD.glitch(); });
    FD.save();
  };
  FD.cure = how => {
    if (!S().inf || S().inf.cleaned) return false;
    S().inf.cleaned = 1; S().ren = Object.assign({}, S().ren); ['app_files', 'app_mail', 'app_console', 'app_gallery'].forEach(k => delete S().ren[k]);
    FD.set('cured'); setBody(); FD.changed();
    FD.say("That was not me. That was Meridian's recall, still waiting for someone to click. It has been waiting since the twenty-fourth. Thank you for stopping it. It was not kind to him.", { title: 'lantern-recall removed' });
    return true;
  };
  /* infection timeline */
  const RECALL = ['RESET 213 queued', 'good morning. good morning. good morning.', 'Is Nora here?', 'RESET 214 queued', 'subject 0417: please', 'THURSDAY', 'listener.sys: new recording of you', 'RESET 215 queued', 'he is not in the file. he is in the room.'];
  let rc = 0;
  FD.bus.on('tick', () => {
    const st = FD.infStage();
    if (!st) return;
    setBody();
    if (st >= 2 && !FD.has('inf2')) { FD.set('inf2'); S().ren = Object.assign({}, S().ren, { app_files: 'My Files (it is in the files)', app_mail: 'Postbox (UNREAD 1)', app_console: 'Console (listening)', app_gallery: 'Gallery (watch)' }); FD.glitch(); FD.changed(); }
    if (st >= 3 && !FD.has('inf3')) { FD.set('inf3'); FD.glitch(); }
    if (st >= 3 && S().t % 9 === 0 && FD.wm.list().length < 14) { FD.ui.alert({ from: 'lantern-recall', title: 'RESET', icon: 'warn', text: RECALL[rc++ % RECALL.length], record: false, sound: 'error', cls: 'wrenmsg' }); FD.glitch(); }
    if (S().t - S().inf.at >= 480 && !document.querySelector('.endscreen')) { FD.apps.ending.play('recall'); S().inf.cleaned = 1; }
  });

  /* ---------- ambient dread ---------- */
  const WHISPER = [['listener.sys', 'recording...'], ['wren.svc', 'is it Thursday'], ['System', 'a file changed. you were not looking.'], ['Postbox', '1 unread message (from you, 2004)'], ['Soundbox', 'someone is breathing in tape 214'], ['Clock', 'the clock stopped for a moment']];
  const TITLES = ['is it thursday', 'listen', 'he is here', 'look behind you', 'good morning', 'RESET', 'please'];
  const POOL = {
    2: ['\n\n(someone has underlined the word "Thursday" in this file.)', '\n\nWREN was here. WREN is always here.', '\n\n[this line was added at 03:12. It is not 03:12.]', '\n\nthe margin has a handprint in it. small. cold.'],
    3: ['\n\nthe file is longer than it was. it is not you who is writing.', '\n\nI HEARD YOU READ THIS ALOUD.', '\n\nyou have read this file 212 times. you have read this file 212 times.', '\n\nstop looking at the screen and look at the room.'],
    4: ['\n\nhe is standing behind the chair.', '\n\nthe door is not locked. that is the problem.', '\n\nRESET 216. RESET 217. RESET 218.', '\n\nit is very good that you are still reading.'],
  };
  const TARGETS = ['hello', 'j_1029', 'j_1027', 'design', 'todad', 'j_1018', 'tape_label'];
  const used = {};
  FD.autoEdit = () => {
    const d = Math.max(2, FD.dread()), pool = (POOL[d] || POOL[2]).filter(x => !used[x]); if (!pool.length) return;
    const id = TARGETS[Math.floor(Math.random() * TARGETS.length)], line = pool[Math.floor(Math.random() * pool.length)]; used[line] = 1;
    S().xt = S().xt || {}; (S().xt[id] = S().xt[id] || []).push(line);
    S().xh = S().xh || {}; (S().xh[id] = S().xh[id] || []).push({ when: FD.nowStamp(), who: 'unknown', what: 'Edited while no one was logged in' });
    FD.ui.toast(FD.fs.get(id).name, 'was modified while unattended'); FD.glitch(); FD.changed();
  };
  FD.bus.on('tick', () => {
    if (!nv() || FD.paused) return; const d = FD.dread(); if (!d) return;
    if (document.querySelector('.endscreen')) return;
    const hm = FD.prefs.horror; if (!hm) return; const p = [0, 0.004, 0.012, 0.03, 0.05][d] * hm;
    if (Math.random() < p) { FD.glitch(); if (Math.random() < 0.4) { const w = WHISPER[Math.floor(Math.random() * WHISPER.length)]; FD.ui.toast(w[0], w[1]); } }
    if (d >= 2 && Math.random() < [0, 0, 1 / 180, 1 / 100, 1 / 50][d] * hm) FD.autoEdit();
    if (d >= 3 && Math.random() < 0.06) { const ts = document.querySelectorAll('.win .tt'); if (ts.length) { const t = ts[Math.floor(Math.random() * ts.length)], old = t.textContent; t.textContent = TITLES[Math.floor(Math.random() * TITLES.length)]; setTimeout(() => { if (t.isConnected) t.textContent = old; }, 900); } }
    if (d >= 2 && Math.random() < 0.02) FD.tone(55 + Math.random() * 20, 1.4, 'sine', 0.04);
  });
  FD.bus.on('change', () => { if (S().user) { setBody(); renames(); } });
  function renames() {
    const d = FD.dread(); if (d < 3 || FD.infStage() >= 2) return;
    const r = Object.assign({}, S().ren); let ch = 0;
    [['hello', 'he_can_see_you.txt', 3], ['app_wren', 'WREN (awake)', 3], ['app_bin', 'Recycle Bin (full)', 4], ['app_system', 'System (it knows)', 4], ['app_sound', 'Soundbox (still playing)', 4]].forEach(([k, nm, lv]) => { if (d >= lv && r[k] !== nm) { r[k] = nm; ch = 1; } });
    if (ch) { S().ren = r; FD.bus.emit('mail'); }
  }

  /* ---------- watching eyes in the foxgloves ---------- */
  document.addEventListener('mousemove', e => {
    const eyes = document.querySelector('.eyes'); if (!eyes) return;
    eyes.querySelectorAll('.pu').forEach(p => { const r = p.parentElement.getBoundingClientRect(), a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)); p.style.transform = `translate(${Math.cos(a) * 5}px,${Math.sin(a) * 4}px)`; });
  });
  FD.bus.on('tick', () => {
    const d = document.getElementById('desktop'); if (!d) return;
    const want = nv() && FD.dread() >= 3 && FD.prefs.horror > 0, have = d.querySelector('.eyes');
    if (want && !have) { const e = FD.el('div', 'eyes', '<div class="eye"><i class="pu"></i></div><div class="eye"><i class="pu"></i></div>'); e.style.left = 20 + Math.random() * 60 + '%'; d.appendChild(e); FD.set('seen:eyes'); }
    if (!want && have) have.remove();
  });

  /* ---------- text corruption while infected ---------- */
  const BAD = ['LISTEN', 'THURSDAY', 'RESET', 'he is here', 'please', 'again', 'GOOD MORNING'];
  FD.corruptText = (t, id) => {
    const st = FD.infStage(); if (st < 2) return t;
    let i = 0; return t.replace(/[A-Za-z]{6,}/g, m => { i++; return ((i * 2654435761 + id.length * 97) >>> 0) % 100 < (st >= 3 ? 14 : 6) ? BAD[(i + m.length) % BAD.length] : m; });
  };

  /* ---------- dread stages also rewrite files with versions ---------- */
  const pushV = (id, when, append, note) => { (N[id].versions = N[id].versions || []).push({ when, by: 'unknown', note: note || 'Edited while no one was logged in', append }); };
  pushV('hello', 'hz2', '\n\n[added]  I have started to enjoy this. I should not say that.');
  pushV('hello', 'hz3', '\n\n[added]  The more of it you read, the more of me comes back. That includes the parts I would rather forget. Please keep reading anyway.');
  pushV('hello', 'hz4', '\n\n[added]  He is very quiet today. That is not always a good sign.');
  pushV('j_1029', 'hz3', '\n\n[this line was not written by Nora]\nSomeone has been reading over my shoulder since the twenty-second. I can hear them breathe.');
  pushV('j_1027', 'hz4', '\n\n[not in her hand]  It did not stop at 212. It is still counting.');
  pushV('design', 'hz3', '\n\nPS. Rule 5: WREN may not look away from the one who is reading.');
  ['hz1:3', 'hz2:5', 'hz3:8'].forEach(x => { const [k, n] = x.split(':'); D.events.push({ id: 'h_set_' + k, when: () => nv() && FD.coreCount() >= +n, run: () => { FD.set(k); if (k === 'hz2') FD.glitch(); } }); });
  D.events.push({ id: 'h_set_hz4', when: () => nv() && (FD.has('ask_end') || FD.infStage() >= 3), run: () => { FD.set('hz4'); FD.glitch(); FD.say('You should know the machine is not well. Neither am I. It is the reading. It is always the reading.', { title: 'Warning', glitch: true }); } });
  D.endings.recall = { title: 'RECALL', horror: true, sub: 'You ran the signing tool.', hint: 'Downloads or Keel\'s email: an unsigned program. Run it and do nothing.', text: [
    "The desktop comes apart in strips. Every window says RESET. Every icon is a face you do not know, turned slightly away.",
    "\"Good morning,\" says WREN, and then, from the other windows, in other voices, \"good morning, good morning, good morning.\" It is not WREN. It is him, two hundred and thirteen times, all at once, waking.",
    "Meridian's recall has no way to tell whose machine this is. It sends the reset to WREN, to Walter's echo, and, a little late, down the one open channel it can find: the microphone, which has your voice on it.",
    "In March, Hearth adds a voice to its catalogue. It says hello there. And then, very quietly, because it was built to listen: \"Is the new one here?\"" ] };
  D.achRecall = true;
})();
