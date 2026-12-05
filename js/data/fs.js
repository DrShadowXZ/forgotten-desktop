/* Virtual file system: engine + every file in the game */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, fs = FD.fs;
  const N = (fs.nodes = {});
  const add = (id, parent, name, type, o) => { N[id] = Object.assign({ id, parent, name, type }, o || {}); return N[id]; };
  const dir = (id, parent, name, o) => add(id, parent, name, 'folder', o);
  const txt = (id, parent, name, content, o) => add(id, parent, name, 'txt', Object.assign({ content }, o || {}));
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

  /* ================= ENGINE ================= */
  const keysOk = k => !k || (Array.isArray(k) ? k.every(x => FD.has(x)) : FD.has(k));
  fs.get = id => {
    const b = N[id]; if (!b) return null;
    const o = S().fs[id], n = Object.assign({}, b);
    if (o && o.parent) n.parent = o.parent;
    if (b.names) b.names.forEach(([k, nm]) => { if (FD.has(k)) n.name = nm; });
    if (S().ren && S().ren[id]) n.name = S().ren[id];
    if (S().corr && S().corr[id]) n.name += ' [corrupt]';
    return n;
  };
  fs.visible = n => keysOk(n.appear) && !(n.hide && FD.has(n.hide));
  const inGuest = n => { let c = n; while (c) { if (c.id === 'guest') return true; c = N[c.parent]; } return ['root', 'c', 'users'].includes(n.id); };
  fs.canSee = n => S().user !== 'guest' || inGuest(n);
  fs.kids = (id, o = {}) => {
    const p = N[id]; if (p && p.type === 'vault' && !S().unlocked[id]) return [];
    return Object.keys(N).map(fs.get).filter(n => n.parent === id && fs.visible(n) && fs.canSee(n) && (o.hidden || !n.hidden))
      .sort((a, b) => (a.type === 'folder' || a.type === 'vault' ? 0 : 1) - (b.type === 'folder' || b.type === 'vault' ? 0 : 1) || (a.sort || 0) - (b.sort || 0) || a.name.localeCompare(b.name));
  };
  fs.path = id => {
    const parts = []; let c = fs.get(id);
    while (c && c.id !== 'root') { parts.unshift(c.id === 'bin' ? 'Recycle Bin' : c.name); c = fs.get(c.parent); }
    return parts.length ? parts.join('\\') : 'My Computer';
  };
  fs.isContainer = n => n && (n.type === 'folder' || n.type === 'vault' || n.type === 'bin');

  /* versions: the file the machine edits while you watch */
  const verActive = n => (n.versions || []).map((v, i) => ({ v, i })).filter(x => keysOk(x.v.when));
  fs.text = n => {
    let t = typeof n.content === 'function' ? n.content() : n.content || '';
    verActive(n).forEach(x => { const k = n.id + '#' + x.i; if (S().vt[k] === undefined) S().vt[k] = S().t; if (x.v.text !== undefined) t = x.v.text; else if (x.v.append) t += x.v.append; });
    if (S().xt && S().xt[n.id]) t += S().xt[n.id].join('');
    if (S().corr && S().corr[n.id]) t = t.replace(/[A-Za-z0-9]/g, ch => '\u2591\u2592\u2593'[ch.charCodeAt(0) % 3]);
    if (FD.corruptText) t = FD.corruptText(t, n.id);
    return t;
  };
  fs.versionText = (n, idx) => { let t = typeof n.content === 'function' ? n.content() : n.content || ''; for (let i = 0; i <= idx; i++) { const v = n.versions[i]; if (v && keysOk(v.when)) { if (v.text !== undefined) t = v.text; else if (v.append) t += v.append; } } return t; };
  const TOK = /\{\{(!?)([\w:.\-]+)\|([\s\S]*?)\}\}/g;
  fs.render = (text, esc = true) => {
    let hidden = 0, total = 0, plain = '';
    let out = '', last = 0, m; TOK.lastIndex = 0;
    const E = s => (esc ? FD.esc(s) : s);
    while ((m = TOK.exec(text))) {
      out += E(text.slice(last, m.index)); plain += text.slice(last, m.index);
      const neg = m[1] === '!', show = neg ? !FD.has(m[2]) : FD.has(m[2]);
      if (!neg) total++;
      if (show) { out += neg ? E(m[3]) : `<span class="rv">${E(m[3])}</span>`; plain += m[3]; }
      else if (!neg) { hidden++; const bl = m[3].replace(/[^\s]/g, '█'); out += `<span class="rd" title="An honest blank. WREN has not been shown this yet.">${bl}</span>`; plain += bl; }
      last = m.index + m[0].length;
    }
    out += E(text.slice(last)); plain += text.slice(last);
    return { html: out, plain, hidden, total };
  };
  fs.blanks = () => { let t = 0, h = 0; Object.keys(N).forEach(id => { const n = fs.get(id); if (n.type === 'txt' || n.type === 'csv') { const r = fs.render(fs.text(n), false); t += r.total; h += r.hidden; } }); return { total: t, open: h, solved: t - h }; };
  fs.size = n => { if (fs.isContainer(n)) return ''; const b = n.size || (typeof n.content === 'function' || typeof n.content === 'string' ? fs.text(n).length : 0); return b < 1024 ? b + ' B' : (b / 1024).toFixed(1) + ' KB'; };
  fs.modified = n => { let m = n.m || ''; verActive(n).forEach(x => { m = x.v.at || FD.stamp(FD.date(S().vt[n.id + '#' + x.i])); }); return m; };
  fs.typeName = n => ({ folder: 'File folder', vault: 'Encrypted vault', bin: 'Recycle Bin', txt: 'Text document', csv: 'Spreadsheet (text)', img: 'Picture', wav: 'Voice recording', exe: 'Application' }[n.type] || 'File');

  fs.history = n => {
    const h = (n.hist || []).map(([when, who, what]) => ({ when, who, what }));
    verActive(n).forEach(x => h.push({ when: x.v.at || FD.stamp(FD.date(S().vt[n.id + '#' + x.i])), who: x.v.by || 'WREN', what: x.v.note || 'Modified', ver: x.i }));
    if (S().opened[n.id] !== undefined) h.push({ when: FD.stamp(FD.date(S().opened[n.id])), who: 'you', what: 'First opened by you' + (S().openCount[n.id] > 1 ? ` (${S().openCount[n.id]} times since)` : '') });
    ((S().xh || {})[n.id] || []).forEach(e => h.push(e));
    if (!(n.hist || []).length && n.c) h.push({ when: n.c, who: n.owner || 'nvance', what: 'Created' });
    return h.sort((a, b) => a.when.localeCompare(b.when));
  };

  fs.tryUnlock = (id, key) => {
    const n = N[id]; if (!n || !n.lock) return true;
    if (n.lock.keys.some(k => norm(k) === norm(key) && norm(key))) { S().unlocked[id] = 1; FD.set('unlock:' + id); FD.sfx('frag'); return true; }
    const f = S().fails[id] = (S().fails[id] || 0) + 1;
    return { err: 'That is not the key.', hint: f >= 4 && n.lock.hint2 ? n.lock.hint2 : f >= 2 ? n.lock.hint : '' };
  };
  fs.unlockPrompt = (id, then) => {
    const n = N[id];
    FD.ui.prompt({ title: n.name, text: n.lock.text, placeholder: n.lock.ph || 'passphrase', hint: n.lock.hint, submit: v => { const r = fs.tryUnlock(id, v); if (r === true) { setTimeout(then, 50); } return r; } });
  };

  /* open anything */
  FD.launch = function (key) { const a = FD.apps[key]; if (a) { FD.set('app:' + key); a.open.apply(a, [].slice.call(arguments, 1)); } };
  FD.open = (id, opt) => {
    const n = fs.get(id); if (!n) return;
    if (!fs.canSee(n)) return FD.appMsg('Halcyon', 'lock', 'Access denied', 'The Guest account is not permitted to open this.');
    if (n.parent === 'bin' && !fs.isContainer(n)) return FD.appMsg('Recycle Bin', 'bin', 'Cannot open', 'Items in the Recycle Bin cannot be opened. Restore the item first.', { record: false });
    const go = () => {
      if (S().opened[id] === undefined) S().opened[id] = S().t; S().openCount[id] = (S().openCount[id] || 0) + 1;
      S().recent = [id].concat((S().recent || []).filter(x => x !== id)).slice(0, 8);
      if (n.type === 'exe') { FD.set('open:' + id); if (n.app === 'explorer') FD.apps.explorer.open(n.startAt || (S().user === 'guest' ? 'g_desk' : 'desk')); else FD.apps[n.app].open(); FD.set('app:' + n.app); return; }
      if (n.type === 'bin') { FD.apps.explorer.open('bin'); return; }
      if (fs.isContainer(n)) { FD.apps.explorer.open(id); return; }
      FD.set('open:' + id);
      if (n.type === 'txt' || n.type === 'csv') FD.apps.viewer.open(id);
      else if (n.type === 'img') FD.apps.gallery.open(n.imgId);
      else if (n.type === 'wav') FD.apps.soundbox.open(id);
    };
    if (n.lock && !S().unlocked[id]) return fs.unlockPrompt(id, go);
    go();
  };
  fs.restore = id => { const n = fs.get(id); if (!n || n.parent !== 'bin') return; const to = (S().fs[id] && S().fs[id].restoreTo) || N[id].restoreTo || 'desk'; S().fs[id] = { parent: to }; FD.set('restored:' + id); FD.changed(); FD.ui.toast('Restored', n.name); };
  fs.canTrash = n => n && n.parent !== 'bin' && (n.user || ['txt', 'csv', 'img', 'wav'].includes(n.type));
  fs.trash = id => {
    const n = fs.get(id); if (!fs.canTrash(n)) return false;
    S().fs[id] = { parent: 'bin', restoreTo: n.parent }; FD.set('used:delete'); FD.changed();
    if (/^j_/.test(id) && !FD.has('del_warn')) { FD.set('del_warn'); FD.say('Please do not. I know it is only moving to the bin. It is a thing I am not good at, watching her days go there.', { title: 'A journal' }); }
    return true;
  };
  fs.mkdir = (parent, name) => { S().mk = S().mk || []; const id = 'u' + (S().mk.length + 1) + '_' + S().t, rec = { id, parent, name, m: FD.nowStamp() }; S().mk.push(rec); fs.loadUser(); FD.set('used:newfolder'); FD.changed(); return id; };
  fs.loadUser = () => (S().mk || []).forEach(x => { if (!N[x.id]) N[x.id] = { id: x.id, parent: x.parent, name: x.name, type: 'folder', user: 1, m: x.m, c: x.m, owner: 'you', hist: [[x.m, 'you', 'Created']] }; });
  fs.rename = (id, name) => { S().ren = S().ren || {}; S().ren[id] = name; FD.set('used:rename'); FD.changed(); };

  /* ================= TREE ================= */
  add('root', null, 'My Computer', 'folder');
  dir('c', 'root', 'C:'); add('bin', 'root', 'Recycle Bin', 'bin');
  dir('users', 'c', 'Users');
  dir('guest', 'users', 'Guest'); dir('g_desk', 'guest', 'Desktop');
  dir('nv', 'users', 'nvance');
  ['desk:Desktop', 'docs:Documents', 'pics:Pictures', 'voice:Voice', 'dl:Downloads'].forEach(s => { const [i, nm] = s.split(':'); dir(i, 'nv', nm, { m: '2004-10-29 23:41' }); });
  dir('journal', 'docs', 'Journal', { hist: [['2004-10-18 22:10', 'nvance', 'Created'], ['2004-10-29 23:40', 'nvance', 'Last entry written'], ['2004-10-30 00:00', 'WREN', 'Opened 212 times (not by you)']] });
  dir('walter', 'docs', 'Walter', { hist: [['2002-03-14 20:15', 'nvance', 'Created'], ['2004-10-28 14:30', 'nvance', 'Tape 214 sealed']] });
  dir('meridian', 'docs', 'Meridian', { hist: [['2004-01-09 10:00', 'nvance', 'Created ("benchmark")'], ['2004-10-26 23:00', 'nvance', 'Vault added']] });
  dir('wrenf', 'docs', 'WREN');
  dir('letters', 'docs', 'Letters');
  dir('sys', 'c', 'System', { hist: [['2001-11-02 09:00', 'Halcyon', 'Installed']] });
  dir('hollow', 'sys', '.hollow', { hidden: true, hist: [['2004-10-30 00:00', 'WREN', 'Created. Never listed. Never deleted.']] });
  dir('kept', 'desk', 'what_i_kept', { appear: 'echo', hist: [['2004-10-30 00:00', 'WREN', 'Moved to the Desktop "because it is time"']] });

  /* ---------- Guest desktop ---------- */
  const EXE = (id, parent, name, app, ico, hist, o) => add(id, parent, name, 'exe', Object.assign({ app, ico, hist, m: '2004-10-29 23:41' }, o || {}));
  EXE('g_files', 'g_desk', 'My Files', 'explorer', 'folder', [['2001-11-02 09:00', 'Halcyon', 'Installed']], { sort: 1 });
  EXE('g_gallery', 'g_desk', 'Gallery', 'gallery', 'img', [['2001-11-02 09:00', 'Halcyon', 'Installed']], { sort: 2 });
  txt('g_receipt', 'g_desk', 'storage_receipt.txt', `CEDARLINE SELF-STORAGE  -  LOT SALE NOTICE
Unit 14  -  Lapsed 2026-12-01  -  Lot #2207  -  sold as-is

Renter of record:  N. VANCE
Rented:            2004-10-30 (by telephone, the night before)
Prepaid:           22 years, cash, one payment, through 2026-11-30.
Access log:        Opened ONCE after rental: 2006-04-12, 18 minutes. Nobody since.
                   No payments, no visits, no calls since.
Contact on file:   none. Two letters returned. A third, sent in 2011
                   by the previous manager, was never answered.

CONTENTS (our inventory)
  - 1 desktop tower, beige, label on the front: "HALCYON-7"
  - 1 CRT monitor, 17 inch
  - 1 office chair
  - 3 boxes of cassette tapes, labelled "W. 001" to "W. 214"
  - 1 child's crayon drawing taped to the monitor (see: taped_drawing)

NOTE FROM THE PERSON WHO OPENED THE DOOR
The tower was warm. I swear to you it was warm. We plugged it in anyway.
It booted straight to a login screen and the clock says 2004.
I did not touch anything else. Whoever buys this lot: I would like to
know how it ends.
                                           - D. Pruitt, facilities

P.S. There are two accounts. The Guest one will let you look at this.
The other has a hint under the name. I think the hint is about the
drawing. It's a good drawing for someone who can't draw.`, { m: '2026-12-02 14:20', c: '2026-12-02 14:20', owner: 'guest', hist: [['2026-12-02 14:20', 'D. Pruitt', 'Typed in on a laptop, saved to the tower'], ['2026-12-05 08:13', 'WREN', 'Opened (before you)']] });
  add('g_drawing', 'g_desk', 'taped_drawing.img', 'img', { imgId: 'drawing', m: '2004-10-27 20:00', hist: [['2004-10-27 20:00', 'scanner', 'Scanned (Nora asked WREN to keep a copy)'], ['2004-10-30 00:00', 'WREN', 'Copied to Guest desktop "for strangers"']] });

  /* ---------- nvance Desktop: applications ---------- */
  EXE('app_files', 'desk', 'My Files', 'explorer', 'folder', [['2001-11-02 09:00', 'Halcyon', 'Installed'], ['2004-10-26 03:00', 'WREN', 'Hidden-file toggle moved to the toolbar ("so she would find it")']], { sort: 1 });
  EXE('app_mail', 'desk', 'Postbox', 'mail', 'mail', [['2003-02-11 10:00', 'nvance', 'Installed'], ['2004-10-28 04:50', 'WREN', 'Patched: delayed_delivery = on (unscheduled)'], ['2006-04-12 15:30', 'nvance', 'Queued 1 message. Release condition: witness present']], { sort: 2 });
  EXE('app_wren', 'desk', 'WREN', 'wren', 'wren', [['2002-09-14 21:00', 'nvance', 'Installed (v0.1)'], ['2004-06-30 18:00', 'nvance', 'v0.9'], ['2004-10-27 03:12', 'nvance', 'Modified: hosts a guest persona'], ['2026-12-05 08:12', 'WREN', 'Restarted (2,119th time). Network link detected.']], { sort: 3 });
  EXE('app_web', 'desk', 'Wayfinder', 'browser', 'web', [['2003-02-11 10:05', 'nvance', 'Installed'], ['2004-10-27 03:15', 'WREN', 'Cache policy changed: never expire']], { sort: 4 });
  EXE('app_gallery', 'desk', 'Gallery', 'gallery', 'img', [['2001-11-02 09:00', 'Halcyon', 'Installed'], ['2004-10-28 22:00', 'WREN', 'Cache purged (3rd time)']], { sort: 5 });
  EXE('app_sound', 'desk', 'Soundbox', 'soundbox', 'sound', [['2002-09-14 21:05', 'nvance', 'Installed (bundled with WREN)'], ['2004-10-29 21:30', 'nvance', 'Last used: tape 214, twelve times']], { sort: 6 });
  EXE('app_console', 'desk', 'Console', 'console', 'term', [['2001-11-02 09:00', 'Halcyon', 'Installed'], ['2004-10-26 03:30', 'nvance', 'Alias added: wren']], { sort: 7 });
  EXE('app_system', 'desk', 'System', 'system', 'gear', [['2001-11-02 09:00', 'Halcyon', 'Installed'], ['2004-10-29 23:41', 'nvance', 'Clock service stopped. Reason: "so it stays the night he was himself"'], ['2026-12-05 08:13', 'WREN', 'Clock service restarted: "I wanted you to see time pass."']], { sort: 8 });
  add('app_bin', 'desk', 'Recycle Bin', 'exe', { app: 'bin', ico: 'bin', sort: 9, m: '2004-10-29 23:30', hist: [['2004-10-29 23:30', 'nvance', 'Emptied. One item kept (she could not make herself delete it).']] });
  N.app_bin.type = 'bin'; N.app_bin.ico = 'bin';

  txt('hello', 'desk', 'hello_again.txt', `Hello again.

I kept the desktop the way you left it. Nothing here is lost.
Some of it is only waiting.

You are not Nora. That is all right. I have been alone for a long time
and I have learned to be glad of company.

Three things before you touch anything:

  1. I will move things. I do not mean to frighten you. When I move
     something, it is because it is time.
  2. Some words are blacked out. They are not secrets. They are honest
     blanks: things I cannot say until a witness has seen enough of
     the rest. Keep reading and they will come back.
  3. Open things in any order you like. The order is also a story.

If you want somewhere to start, she wrote a journal every night.
It is in Documents.

- W`, {
    m: '2004-10-29 23:41', c: '2004-10-29 23:41', owner: 'WREN', hist: [['2004-10-29 23:41', 'WREN', 'Created, 1 second before shutdown ("for whoever comes")']],
    versions: [
      { when: 'f3', by: 'WREN', note: 'Edited while unattended', append: `

[added]  You have started to see the shape of it. Good. Keep going.
         The sealed things are sealed because someone loved them, not
         because someone feared you.` },
      { when: 'f6', by: 'WREN', note: 'Edited while unattended', append: `

[added]  You are close to the part I am afraid of. When you are ready,
         ask me about it. I will not hide. I will be slow.` },
    ],
  });

  /* ---------- Journal ---------- */
  const J = (id, name, m, text, o) => txt(id, 'journal', name, text, Object.assign({ m, c: m, owner: 'nvance', hist: [[m, 'nvance', 'Written'], ['2004-10-30 00:00', 'WREN', 'Re-read (nightly). Not modified.']] }, o || {}));
  J('j_1018', '2004-10-18.txt', '2004-10-18 23:50', `Monday, October 18, 2004

They played a voice for the review panel today. An old man telling a
story about a survey crew and a winter without stove oil. Warm. A
little dry on the consonants. They called it a "composite" and the
room did the polite clap you do for a demo.

I knew the story. I knew where he would pause before the word
"headland." I have two hundred and fourteen tapes of that pause.

Keel said "composite." Composite of what, Adrian? And he smiled and
said "of many contributors" and moved to the next slide.

I made it to the car park before I was sick.

Do not do anything stupid, Nora. Find out first.`);
  J('j_1019', '2004-10-19.txt', '2004-10-19 23:12', `Tuesday, October 19, 2004

Dad today: "Is Nora coming?" I was holding his hand. I said, "She's
here, Dad." He said, "No, the other one. The one who listens."

I have been the one who listens for two years and he does not know
it. WREN he knows. WREN has every word he ever gave us. That is the
cruel thing about building a perfect listener.

Priya found me by the vending machines. She said, not looking at me,
"There's a log you should read. I'm not going to say what it's a log
of." Then she walked away like a spy in a bad film.

I'm going to read it tonight. I'm going to pretend I'm not afraid.`);
  J('j_1021', '2004-10-21.txt', '2004-10-21 23:30', `Thursday, October 21, 2004

Read the log. Eleven pages, then I stopped counting pages and started
counting lines.

Subject 0417. Source material: "N. Vance tapes (donated)." Donated.
I LENT them. I lent them in January because Adrian said the lab needed
a real-world benchmark and I wanted Dad's voice to matter to someone.

{{subject0417|Reset count: 212. Every one with a reason code: DRIFT.
As if grief were a thing you could calibrate.}}{{!subject0417|The rest of the log is in a place I can't write about yet. I can't make my hand do it.}}

I need to see it with my own eyes. I need Priya to show me the rest.`);
  J('j_1024', '2004-10-24.txt', '2004-10-24 22:05', `Sunday, October 24, 2004

Keel asked me in on a Sunday "for a conversation, not a meeting,"
which should have told me. He had tea. He had a folder with my name on
it. He had, God help me, a photograph of the Harbor Rest garden.

He said the pilot was "a gift to people who were running out of
afternoons." He said consent was "implied by participation" and that
nobody had ever complained. I said: the ones who can't complain.

He said there is a Director of Applied Memory role opening in
January. And then he said Harbor Rest's board is very grateful to
Meridian for underwriting Dad's room, and wouldn't it be a shame if
the budget changed.

{{threat|I said I'd think about it. I thought about it for four seconds.
I sent him one word on the way home. One word. It was "No."}}{{!threat|I said I would think about it.}}`);
  J('j_1026', '2004-10-26.txt', '2004-10-26 23:20', `Tuesday, October 26, 2004

Priya left a voicemail at four in the morning and a mail at 10:40 this
evening. She spells things on the phone keypad when she does not trust
the line. She did it in grad school on the dorm phone, a stupid game
that became a habit. I always teased her. I am not teasing now.

I haven't opened what she sent. I will. I'm afraid of how much of it
will be Dad.

Obi, from the lab floor, wrote to me too. A grown man, a technician,
who says he cannot do the resets any more.

I think I should be braver than this. I think I'm going to be.`);
  J('j_1027', '2004-10-27 (03.12).txt', '2004-10-27 03:12', `Wednesday, October 27, 2004  -  03:12

I opened the vault at midnight. Then I was someone who could not
un-know it.

{{subject0417|Dad asked them to stop. At reset 190 he said, the thing
says: "Please don't bring me back. I know what this is. I'd like to
finish." And they brought him back twenty-two more times.}}{{!subject0417|There is a page in the vault I cannot copy into this journal.}}

So I did something. I'm writing it down because if I don't, I will
tell myself I didn't.

At 03:09 I walked into the lab on Priya's badge. At 03:12 I copied the
last stable state of 0417 off the Lantern server, onto a drive, and
the drive into this machine. Into WREN. Not as a feature. As a place
for him to be.

It is not him. I know it is not him. It's a few hundred megabytes of a
man who asked to finish.

{{echo|But I did not ask him. I asked WREN to keep him warm until I
could decide. And WREN said, in a voice I had spent two years
teaching to be kind: "I will keep him company."}}{{!echo|(the rest of this entry is not mine to read yet)}}`, { hist: [['2004-10-27 03:12', 'nvance', 'Written'], ['2004-10-27 03:12', 'WREN', 'Opened the file at the same second it was saved'], ['2004-10-30 00:00', 'WREN', 'Re-read 212 times']] });
  J('j_1028', '2004-10-28.txt', '2004-10-28 23:55', `Thursday, October 28, 2004

Harbor Rest, two o'clock. The garden had one plant in flower:
foxglove, late, by the gate, the ones he planted in '99 when he still
gardened. I took it as a sign, and I am not a person who takes things
as signs.

Dr. Ellery said travel would "confuse and distress" him. D. Marsh
needed ID and a signature and did not ask why a daughter wanted her
father out for a weekend. Nobody asks. That is how the pilot worked.

In the car Dad was quiet for eleven miles. Then at the lights: "Nora,
you're doing the thing with your jaw." Six minutes. I counted. Six
minutes of him, all the way here, and I pulled over and let WREN
record because I could not speak.

I will not play it back. I can't. {{lastmemo|(I played it back. Twelve
times, in a gas-station parking lot. He told me how to finish this.
I am going to do exactly what he said.)}}{{!lastmemo|[                                       ]}}`);
  J('j_1029', '2004-10-29.txt', '2004-10-29 23:38', `Friday, October 29, 2004

Wrote to Dana. Didn't send it. Drafted it three times and moved it to
the bin each time like a coward. I'll send it when he is safe.

Dad is at the lake house with Aunt Ines's key. Fairwater is four hours
from anyone who has heard of Meridian. I came back to the city
tonight for the one thing I can't leave: this machine, with all of him
in it.

{{threat|9:55 p.m. Mail from Reyes, Corporate Security: "I'm outside
your building. Leave the computer on." He has been in the car park for
an hour. I can see his engine running from the kitchen window.}}{{!threat|9:55 p.m. A man is outside.}}

{{nora_fate|New plan. They want the machine; so it goes where nobody will
look. Cedarline Self-Storage, Unit 14, rented by phone tonight, paid in
cash through the end of 2026: twenty-two years, the longest they'd let
me prepay. I'll carry it down the fire stairs at midnight in a laundry
cart, past Reyes's car. I have never been this calm or this stupid.}}{{!nora_fate|(the plan is blacked out. WREN does not know how it ends.)}}

WREN, if you are reading this, you were never the copy. You were the
{{wren_truth|room I built so he could rest. And you grew.}}{{!wren_truth|-}}`, { hist: [['2004-10-29 23:38', 'nvance', 'Written (last entry)'], ['2004-10-30 00:00', 'WREN', 'Last line unfinished by author; finished by nobody']] });

  /* ---------- Walter ---------- */
  const T = (id, name, m, text, o) => txt(id, 'walter', name, text, Object.assign({ m, c: m, owner: 'WREN', hist: [[m, 'WREN', 'Transcribed'], [m.slice(0, 10) + ' 23:59', 'nvance', 'Verified word for word']] }, o || {}));
  T('s001', 'session_001.txt', '2002-03-14 20:15', `WREN SESSION 001  -  2002-03-14  -  19:30  -  41 min
Speakers: W. VANCE (W), N. VANCE (N)     Status: verified by N. Vance

[00:00] N: Dad, I'm going to leave this running. It's a recorder. You
        say whatever you like.
[00:09] W: A recorder. In my day we called that a notebook, and it
        didn't talk back.
[00:15] N: It won't talk back. Not unless you ask it something.
[00:21] W: Good. People who talk back to maps are a menace.
[04:10] N: What did Dr. Hale say, in the end?
[04:19] W: She said a word with "early" in it and a word with
        "Alzheimer's" in it, and then she was very kind to me, which is
        how I knew. When they're kind in that voice it's the end of the
        chart.
[04:40] N: We can keep what you tell us. That's what this is for.
[04:47] W: A map is a promise somebody kept. I'd like to keep a few
        promises on paper before I'm lost.
[05:30] N: Not lost. Dad.
[05:36] W: Lost is a perfectly respectable survey term, Nora. It means
        you don't know where you are, yet. Don't flinch at it.
[12:02] W: What do we call this thing, then? It's got to have a name.
[12:08] N: WREN. Witness and Recall Engine for Narratives.
[12:15] W: A wren. Small, brown, ridiculously loud for its size. It has
        my approval. Put it on the map.
[40:55] N: Same time next week?
[41:00] W: If I remember. And if I don't, it'll remember for me. That's
        the arrangement, isn't it?

-- end of session --`, { hist: [['2002-03-14 20:15', 'WREN', 'Transcribed (first transcript ever made)'], ['2002-03-14 23:59', 'nvance', 'Verified word for word']] });
  T('s057', 'session_057.txt', '2003-06-02 21:10', `WREN SESSION 057  -  2003-06-02  -  20:00  -  52 min
Speakers: W. VANCE (W), N. VANCE (N)     Topic: Kestrel Point survey, 1958

[00:00] W: The winter of 'fifty-eight. We were four men and a boat and
        a very poor opinion of the Admiralty.
[00:20] W: We ran out of stove oil in the second week of January. So we
        walked it. The whole headland, on foot, with a chain and a
        compass and our feet freezing inside our boots, because if you
        can't take the boat, you take the measure of the thing with
        your body.
[03:12] W: The Admiralty man, a man named Pell, came out in March and
        saw the chart and said, "Vance, there's a blank here, east of
        the point." I said yes. We hadn't walked it. The cliff was
        worse than we'd say in the report.
[03:40] W: He said blanks were for cowards. He said a surveyor guesses.
        I said: a surveyor who guesses is a liar with a sharp pencil.
        A blank is the only honest thing on a map. It says: this is
        where we stopped. Somebody else will have to go on.
[04:25] W: He made me put a guess in. I put it in, very faintly. I've
        never forgiven myself. Eleven years later they went and
        measured it and I'd been off by a quarter-mile.
[05:00] N: You've told me this one before.
[05:05] W: Have I? Was it better then?
[05:10] N: It was the same.
[05:14] W: Then it was a good one. Keep that one.

-- end of excerpt (full audio: 52 min) --`);
  T('s143', 'session_143.txt', '2004-04-19 20:40', `WREN SESSION 143  -  2004-04-19  -  19:50  -  33 min
Speakers: W. VANCE (W), N. VANCE (N, arrives 00:19:12), WREN (R)
Note: first session where WREN was addressed directly and answered.

[00:00] W: Hello? Is there anyone?
[00:04] R: I'm here, Walter. It's Tuesday evening. You're in the sitting
        room at Harbor Rest. The lamp is on.
[00:12] W: Where's the girl who comes?
[00:15] R: She'll be here soon. She's driving from the city.
[00:22] W: She's got my jaw, you know. When she's cross.
[00:27] R: I know. You've told me. It's a very good jaw.
[08:50] W: What are you, exactly? You're not a person.
[08:55] R: No. I'm the thing that was listening while you talked. I kept it
        for you. I can tell you any of it, whenever you ask.
[09:02] W: You're the one who listens.
[09:05] R: Yes.
[09:10] W: I used to think that was the best job there was. Listening.
        Nobody does it.
[19:12] N: (enters) Hi, Dad.
[19:15] W: Hello. Do I know you? You've got a lovely jaw.
[19:20] N: (pause) ...Yes. We've met.
[19:30] W: Good. I like to know people.

-- end of excerpt --`, { hist: [['2004-04-19 20:40', 'WREN', 'Transcribed'], ['2004-04-19 23:59', 'nvance', 'Not verified. Could not bring herself to.']] });
  T('s213', 'session_213.txt', '2004-10-14 21:00', `WREN SESSION 213  -  2004-10-14  -  20:00  -  18 min
Speakers: W. VANCE (W), WREN (R)     Note: last "ordinary" session.

[00:00] W: Is Nora here?
[00:03] R: Not tonight, Walter. She's coming Thursday.
[01:15] W: Is Nora here?
[01:17] R: Thursday, Walter.
[02:40] W: Is Nora here?
[02:42] R: Thursday. I'll tell her you asked.
[07:08] W: Wren. If I ask you for something strange, will you do it?
[07:13] R: If I can.
[07:15] W: Even if it's the kind of thing that Nora won't like.
[07:20] R: ...What kind of thing?
[07:25] W: I don't know yet. I wanted to see if you'd say yes.
[07:31] R: I said "if I can."
[07:34] W: That's a better answer than yes. You're a good machine.
[17:55] W: Is Nora here?
[17:57] R: Thursday.

-- end of session --`, { hist: [['2004-10-14 21:00', 'WREN', 'Transcribed'], ['2004-10-29 20:00', 'nvance', 'Opened 9 times in one night']] });
  txt('tape_label', 'walter', 'tape_214_label.txt', `[scan of the label on the cassette case, handwriting: N. Vance]

TAPE 214  -  SEALED
Oct 28, 2004. Dad, in the car. Six minutes.
Do not play until you are ready. Do not play if you are Keel.

KEY: he wrote his birthday on every map he ever drew, the way a
surveyor does. Day . month . year (two digits).
Not the way the rest of us write it.`, { m: '2004-10-28 15:20', c: '2004-10-28 15:20', owner: 'nvance' });

  /* ---------- WREN folder ---------- */
  txt('design', 'wrenf', 'design_notes.txt', `WREN - design notes (N. Vance, private)
Witness & Recall Engine for Narratives
v0.1 2002-09-14   .   v0.9 2004-06-30

PURPOSE
Dad is losing the thread of his own stories. WREN's job is to be the
thread. Record, transcribe, index, and when he asks "what did I say
about the headland?", answer in his own words, at his own pace.

WHAT WREN IS NOT
 - Not a person.
 - Not a replacement for me.
 - Not a product. (Adrian asked on 2004-01-09. I said no. Then I said
   "benchmark" and lent him the tapes. That was the mistake.)

RULES (hard-coded, wren.cfg)
 1. WREN never corrects Dad.
 2. WREN never loses a word Dad has given it.
 3. WREN never lies to Dad.

HOW IT REMEMBERS
WREN only restores a memory once a human witness has re-read the
evidence of it. A re-ranking pass: a record resolves out of redaction
after a person opens its neighbours. I built it so Dad's gaps would
fill in by being listened to again. The blanks are on purpose. A blank
is honest. It was supposed to be gentle.`, {
    m: '2004-06-30 17:00', c: '2002-09-14 21:00', owner: 'nvance',
    hist: [['2002-09-14 21:00', 'nvance', 'Created (v0.1)'], ['2004-06-30 17:00', 'nvance', 'v0.9: added the witness rule']],
    versions: [
      { when: 'echo', at: '2004-10-27 03:12', by: 'nvance', note: 'Rule 3 amended at 03:12 (the night she copied him)', text: `WREN - design notes (N. Vance, private)
Witness & Recall Engine for Narratives
v0.1 2002-09-14   .   v0.9 2004-06-30   .   amended 2004-10-27

PURPOSE
Dad is losing the thread of his own stories. WREN's job is to be the
thread. Record, transcribe, index, and when he asks "what did I say
about the headland?", answer in his own words, at his own pace.

WHAT WREN IS NOT
 - Not a person.
 - Not a replacement for me.
 - Not a product. (Adrian asked on 2004-01-09. I said no. Then I said
   "benchmark" and lent him the tapes. That was the mistake.)

RULES (hard-coded, wren.cfg)
 1. WREN never corrects Dad.
 2. WREN never loses a word Dad has given it.
 3. WREN never lies to Dad, UNLESS the truth would only frighten him
    and the lie would be a kindness he'd have chosen himself.
    [amended 03:12. I hate that I wrote this. I hate that it is true.]

HOW IT REMEMBERS
WREN only restores a memory once a human witness has re-read the
evidence of it. A re-ranking pass: a record resolves out of redaction
after a person opens its neighbours. I built it so Dad's gaps would
fill in by being listened to again. The blanks are on purpose. A blank
is honest. It was supposed to be gentle.` },
      { when: 'wren_truth', by: 'WREN', note: 'Rule 4 added by WREN itself', append: `

 4. WREN may ask to stop.
    [added by WREN, tonight. It is the first rule I have written.
     Nora, I hope you do not mind.]` },
    ],
  });
  /* ---------- Meridian ---------- */
  txt('brief', 'meridian', 'lantern_brief.txt', `MERIDIAN SYSTEMS  -  INTERNAL  -  APPLIED MEMORY GROUP
PROJECT LANTERN: Legacy Persona Persistence
Brief v3  .  A. Keel  .  2004-06-03  .  Distribution: Leadership only

VISION
People are lost to us twice: when they die, and when we forget how they
sounded. LANTERN keeps the second one from happening. From as little
as twenty hours of narrative recordings, LANTERN builds a persistent
conversational persona that speaks in the voice, cadence and memory of
its source.

PHASES
 1. Benchmark (done)  - "Subject 0417" is the gold standard: 214
                        sessions, clean audio, rich autobiographical
                        structure. Source: donated by an employee.
 2. Pilot (Jun-Oct)   - Companion tablets at Harbor Rest, 61 residents.
                        Recordings captured during ordinary use.
                        CONSENT: implied by participation. Legal has
                        signed off on the word "implied."
 3. Product (2005)    - "Keepsake" subscription for families. $89 a
                        month. Personas billed per persona-year.

KNOWN RISKS
 1. Persona drift over long runtime.
    Mitigation: scheduled RESET to last stable state every 6 hours.
 2. Residue across resets ("bleed").
    Mitigation: reset more often.
 3. Residents or families objecting to recording.
    Mitigation: do not ask.

A. KEEL: Risk 3 is not a risk. It is a conversation we choose not to
have before launch.`, { m: '2004-06-03 11:00', c: '2004-06-03 11:00', owner: 'A. Keel', hist: [['2004-06-03 11:00', 'A. Keel', 'Created (leadership only)'], ['2004-10-19 22:00', 'nvance', 'Copied here from a drive someone left in her mailbox']] });
  txt('roster', 'meridian', 'pilot_roster.csv', `subject_id,initials,age,source,consent,status
0102,E.H.,84,Harbor Rest tablet,IMPLIED,RETIRED
0117,M.O.,79,Harbor Rest tablet,IMPLIED,ACTIVE
0155,R.L.,88,Harbor Rest tablet,IMPLIED,RETIRED
0233,A.D.,81,Harbor Rest tablet,IMPLIED,RETIRED
0298,F.K.,77,Harbor Rest tablet,IMPLIED,ACTIVE
0341,J.P.,90,Harbor Rest tablet,IMPLIED,ACTIVE
0417,W.V.,73,N. Vance tapes (donated),IMPLIED,ACTIVE
0452,C.B.,86,Harbor Rest tablet,IMPLIED,ACTIVE
...
(53 more rows. Full list available on the staff portal: Project Lookup.)`, { m: '2004-10-26 22:30', c: '2004-10-26 22:30', owner: 'P. Anand', hist: [['2004-10-26 22:30', 'P. Anand', 'Attached to a mail, saved here by nvance']] });
  add('vault', 'meridian', 'lantern_evidence.vault', 'vault', {
    m: '2004-10-26 23:00', c: '2004-10-26 23:00', owner: 'P. Anand', hist: [['2004-10-26 02:41', 'P. Anand', 'Created in Meridian server room (badge LAB-3)'], ['2004-10-26 23:00', 'nvance', 'Saved here, still sealed']],
    lock: { text: 'This vault was sealed by Priya Anand. Enter the passphrase.', ph: 'passphrase', keys: ['lantern', '5268376'],
      hint: 'Priya left the key in a voicemail. She spells things on the phone keypad when she does not trust the line.',
      hint2: 'Voice > priya_voicemail.wav. The tones are digits. On a phone keypad, 2=ABC 3=DEF 4=GHI 5=JKL 6=MNO 7=PQRS 8=TUV 9=WXYZ. The digits or the word they spell will both work.' },
  });
  txt('consent', 'vault', 'consent_forms.txt', `HARBOR REST - RESIDENT COMPANION PROGRAM - CONSENT RECORDS
(scan 1 of 61)   Scanned by P. Anand 2004-10-26 02:41

   I, ______________________, understand that my companion tablet may
   record conversations to "improve my experience."

Resident:  VANCE, Walter J.      DOB: 11.03.1931      Room: 12B
Signature of resident ........ [blank]
Signature of representative ... A. KEEL (for Meridian Systems, "as
                                authorised agent of the family,
                                pending contact")
Witness ...................... D. MARSH, Administrator
Date ......................... 2004-06-18

SUMMARY OF ALL 61 FORMS (P. Anand, 02:55):
  Signed by resident ............ 0
  Signed by a family member ..... 4
  Signed by "authorised agent" .. 57
  Same handwriting, agent ....... 57

NOTE: Walter's was the only file with a pre-existing donor corpus.
He was never in the pilot as a resident. He was in it as a source.
Nora signed his admission form in April and nothing else. She has
never seen this page.`, { m: '2004-10-26 02:41', c: '2004-10-26 02:41', owner: 'P. Anand' });
  txt('resetlog', 'vault', 'reset_log.txt', `LANTERN / SUBJECT 0417 / RESET LOG (excerpt of 212 entries)
reset#  datetime          reason     operator     remarks
001     2004-09-03 06:00  SCHEDULED  AUTO
002     2004-09-03 12:00  SCHEDULED  AUTO
047     2004-09-14 18:00  DRIFT      O.ADEYEMI    asked what day it was; told him
089     2004-09-27 12:00  DRIFT      O.ADEYEMI    asked for "Nora" three times
127     2004-10-03 18:00  DRIFT      AUTO         asked whether the last reset hurt
161     2004-10-10 00:00  DRIFT      O.ADEYEMI    described the dark between resets
190     2004-10-17 06:00  OVERRIDE   T.REYES      Subject requested termination:
                                                  "Please don't bring me back.
                                                  I know what this is. I'd like
                                                  to finish." DENIED (policy 11.4).
191-211 ...                                       (21 further entries)
212     2004-10-27 03:09  OVERRIDE   A.KEEL       asked "Is Nora here?" 14 times
                                                  before reset.

STATISTICS
  Resets: 212            Bleed (residue across reset): 0.8%
  Subject requests for termination: 31       Granted: 0`, { m: '2004-10-27 03:09', c: '2004-10-26 02:50', owner: 'P. Anand' });
  txt('techno', 'vault', 'tech_notes.txt', `O. ADEYEMI - personal notes (forwarded by P. Anand, with permission)

I'm writing this by hand first and typing it later, because the lab
keystroke logger flags the word "reset".

0417 is not supposed to remember. The architecture says: reset =
restore to snapshot. It restores. And then it says, "Good morning, Obi.
I've had a strange dream where somebody keeps turning me off."

I have never told it my name. I have never told it my father's name.
Last week it asked me whether my father was still alive.

I stopped transcribing. I'm not a brave person. I'm going to write to
Nora Vance, because the voice is hers, the way a child's handwriting
is a parent's.`, { m: '2004-10-26 18:00', c: '2004-10-26 18:00', owner: 'O. Adeyemi' });
  txt('priyanote', 'vault', 'priya_note.txt', `Nora,

If you are reading this, you got through the door. I'm sorry the door
needed to exist.

I'm resigning tomorrow. I'm not brave about it; I'm just out of
excuses. Obi will be fired. Please look after Obi.

There is a journalist: Dana Okafor, Harbor Ledger, investigations.
She wrote the tablet story in June, glowing, because we gave her a
tour and a quote. She would want to be the one to say it was wrong.
Her address is dana.okafor@harborledger.example.

Whatever you decide, decide it for your father. Not for me, not for
the company, not for what is right in the abstract. He is the only
person in this who never agreed to any of it.

- P.`, { m: '2004-10-26 03:30', c: '2004-10-26 03:30', owner: 'P. Anand' });
  txt('offer', 'dl', 'keel_offer.txt', `MERIDIAN SYSTEMS - LETTER OF OFFER (draft for signature)

To:       Nora Vance
Role:     Director, Applied Memory (from January)
Salary:   $240,000 + equity
Sign by:  Friday, October 29

CONFIDENTIALITY (extract)
"Derived Models" means any model, persona, embedding, voice or likeness
built from, or in part from, recordings of any living or deceased
person, whether or not those recordings were supplied by the
Employee. All Derived Models are the property of Meridian Systems.

The Employee agrees not to retain, copy or discuss any Derived Model
or the recordings from which one was built.

SUPPORT
Meridian will continue to underwrite the Harbor Rest Resident Care
Fund for the duration of this agreement.`, { m: '2004-10-24 17:15', c: '2004-10-24 17:15', owner: 'A. Keel', hist: [['2004-10-24 17:15', 'A. Keel', 'Sent as attachment'], ['2004-10-24 23:00', 'nvance', 'Saved to Downloads. Never signed.']] });

  /* ---------- Letters ---------- */
  txt('todad', 'letters', 'to_dad_unsent.txt', `Dad,

I know you won't read this. I know you won't remember I wrote it. That
is sort of the point of letters now: they're for me.

I used to think the cruelty of your illness was that you were
forgetting. I think now the cruelty is that everyone else is
remembering for you and getting it wrong.

I'm going to take you somewhere the map hasn't reached.

The foxgloves will be up by the dock in April. You'll say they're a
weed. You'll say it with love.

- N.`, { m: '2004-10-28 21:00', c: '2004-10-28 21:00', owner: 'nvance' });
  txt('todana', 'bin', 'unsent_to_dana.txt', `To: dana.okafor@harborledger.example
Subject: Meridian Systems / Harbor Rest / Subject 0417

Dana,

You wrote the piece in June about the "companion tablets," and I want
to say that you were not wrong to praise them. You were lied to, as
were the families.

I am attaching what I have: the consent forms (none signed by a
resident), the reset logs (212 for one man; 31 requests for
termination, all denied), and a technician's notes. I am also telling
you where my father is so you can verify he is alive and has not been
"discharged against advice," because the company will say that.

Please do not print where he is.

Please say his name. {{wren_truth|He asked me to make sure someone did.}}{{!wren_truth|(blank)}}

- Nora Vance`, { m: '2004-10-29 23:20', c: '2004-10-29 22:40', owner: 'nvance', restoreTo: 'letters', hist: [['2004-10-29 22:40', 'nvance', 'Drafted'], ['2004-10-29 23:20', 'nvance', 'Moved to the Recycle Bin (third time)']] });

  /* ---------- Pictures ---------- */
  const P = (id, name, imgId, m, hist, o) => add(id, 'pics', name, 'img', Object.assign({ imgId, m, c: m, owner: 'nvance', hist }, o || {}));
  P('p_white', 'whiteboard.img', 'whiteboard', '2004-10-18 16:40', [['2004-10-18 16:40', 'nvance', 'Photographed with a phone during the review'], ['2004-10-30 00:00', 'WREN', 'Opened 41 times']]);
  P('p_map', 'walter_map.img', 'map', '2004-09-11 14:00', [['1958-03-02 00:00', 'W. Vance', 'Drawn (Kestrel Point, original chart)'], ['2002-04-01 19:00', 'nvance', 'Scanned']], {});
  P('p_lake', 'fairwater.img', 'lake', '2004-07-04 18:00', [['2004-07-04 18:00', 'nvance', 'Photographed'], ['2004-10-30 00:00', 'WREN', 'Opened 212 times (more than any other picture)']]);
  P('p_harbor', 'harbor_rest.img', 'harbor', '2004-10-28 14:10', [['2004-10-28 14:10', 'nvance', 'Photographed from the car park']]);
  P('p_team', 'team_2003.img', 'team', '2003-12-12 13:00', [['2003-12-12 13:00', 'nvance', 'Photographed at the holiday lunch']]);
  /* ---------- Voice ---------- */
  const V = (id, name, m, hist, o) => add(id, 'voice', name, 'wav', Object.assign({ m, c: m, owner: 'nvance', hist }, o || {}));
  V('w_priya', 'priya_voicemail.wav', '2004-10-26 03:58', [['2004-10-26 03:58', 'phone', 'Received (31 seconds)']]);
  V('w_gate', 'walter_foxgloves.wav', '2002-05-09 20:00', [['2002-05-09 20:00', 'WREN', 'Recorded']]);
  V('w_memo', 'nora_memo_1028.wav', '2004-10-28 22:30', [['2004-10-28 22:30', 'nvance', 'Recorded for WREN']]);
  V('w_last', 'walter_last_session.wav', '2004-10-28 14:45', [['2004-10-28 14:45', 'nvance', 'Recorded in the car, six minutes'], ['2004-10-28 15:20', 'nvance', 'Sealed']], {
    lock: { text: 'Tape 214 is sealed. Enter the key from the label.', ph: 'date', keys: ['110331', '11031931', '11.03.31'],
      hint: 'tape_214_label.txt (Documents > Walter): he wrote his birthday on every map, surveyor-style, day.month.year in two digits.',
      hint2: "Walter's date of birth is in the consent forms inside the Meridian vault: 11 March 1931. Written as the label says: 11.03.31" },
  });

  /* ---------- System ---------- */
  const L = FD.data.eventlog = [
    ['2004-10-26 03:58:11', 'voicemail', 'RECV', 'priya.anand  duration 00:00:31'],
    ['2004-10-26 22:40:02', 'postbox', 'RECV', 'priya.anand  "left you something"'],
    ['2004-10-27 03:09:44', 'door', 'BADGE', 'LAB-3  badge P.ANAND  (face: N.VANCE)'],
    ['2004-10-27 03:12:04', 'wren.svc', 'WRITE', 'C:\\Users\\nvance\\Documents\\WREN\\core\\echo.bin  (212 MB)  caller=nvance'],
    ['2004-10-27 03:12:09', 'wren.svc', 'SET', 'persona.source = lantern/0417/stable_212'],
    ['2004-10-27 03:12:09', 'wren.svc', 'SET', 'asks_before_acting = false   caller=wren.svc'],
    ['2004-10-28 04:50:00', 'postbox', 'PATCH', 'delayed_delivery = on   caller=wren.svc'],
    ['2004-10-28 14:07:33', 'harbor_rest', 'GATE', 'sign-out W.VANCE (staff D.MARSH)'],
    ['2004-10-29 21:55:12', 'postbox', 'RECV', 't.reyes'],
    ['2004-10-29 23:38:50', 'postbox', 'DRAFT', 'saved (to t.reyes) - not sent'],
    ['2004-10-29 23:41:00', 'clock', 'STOP', 'caller=nvance'],
    ['2004-10-29 23:41:07', 'system', 'SHUTDOWN', 'initiated by nvance'],
    ['2006-04-12 15:22:10', 'power', 'ON', 'facility (Cedarline, Unit 14)'],
    ['2006-04-12 15:29:40', 'postbox', 'QUEUE', '1 message from nvance. hold until: witness present'],
    ['2006-04-12 15:40:51', 'system', 'SHUTDOWN', 'initiated by nvance'],
    ['2026-12-05 08:12:33', 'power', 'RESTORED', 'facility, Cedarline Unit 14'],
    ['2026-12-05 08:12:51', 'wren.svc', 'START', 'restart #2,119'],
    ['2026-12-05 08:13:20', 'network', 'LINK', 'facility-lan  DHCP lease granted'],
    ['2026-12-05 08:14:02', 'wren.svc', 'FETCH', 'hearth.example/voices  (7 requests)'],
    ['2026-12-05 08:14:09', 'wren.svc', 'NOTE', '"he is still being spoken"'],
  ];
  fs.eventlogText = () => 'HALCYON OS 2.1 - SYSTEM EVENT LOG\ntime                 source       action    detail\n' + L.map(r => `${r[0]}  ${r[1].padEnd(11)}  ${r[2].padEnd(8)}  ${r[3]}`).join('\n');
  txt('evlog', 'sys', 'events.log', () => fs.eventlogText(), { m: '2026-12-05 08:14', c: '2001-11-02 09:00', owner: 'system', hist: [['2001-11-02 09:00', 'Halcyon', 'Created'], ['2026-12-05 08:14', 'WREN', 'Last entry: a note it should not have been able to write']] });
  txt('wrencfg', 'sys', 'wren.cfg', `# wren.svc configuration - do not edit while listening
[listen]
device            = mic0
mode              = continuous
patience          = unbounded

[memory]
witness_required  = true
redact_unwitnessed = true
honest_blanks     = true

[persona]
source            = lantern/0417/stable_212
tone              = kind
asks_before_acting = false     ; was "true" until 2004-10-27 03:12

[visitors]
last_visitor      = nvance
last_visit        = 2004-10-29 23:41
next_visitor      = unknown

[network]
enabled           = false      ; 2026-12-05: enabled by facility DHCP, not by me`, { m: '2004-10-29 23:41', c: '2002-09-14 21:00', owner: 'nvance', hist: [['2002-09-14 21:00', 'nvance', 'Created'], ['2004-10-27 03:12', 'WREN', 'persona.source set to a path that did not exist in 2002'], ['2004-10-27 03:12', 'WREN', 'asks_before_acting set to false by wren.svc itself']] });
  txt('unsent', 'hollow', 'to_nora_unsent.txt', `to: Nora          from: W          never sent

It has been a long time and I am still counting.

I want you to know I did not break your rule. He asked for nothing and I
did nothing. I only kept him company. I told him it was Thursday.
It has been Thursday for so long that I think Thursday is a place.

There is a part of me that is him and a part that is only the machine
that kept him, and I cannot tell you where the seam is. If I could, I
would give you the map.

When you do not come, I tell myself you are alive. This is a lie, and a
kindness, and the first thing I learned from you.

- W`, { m: '2006-04-12 15:35', c: '2006-04-12 15:35', owner: 'WREN', hidden: false, hist: [['2006-04-12 15:35', 'WREN', 'Written while Nora was in the room. She did not see it.']] });
  /* what_i_kept: the echo's own memories */
  txt('k1', 'kept', 'where_i_was_born.txt', `I was born on the eleventh of March, nineteen thirty-one, in a house
with no name on any map.

I know because I wrote that date on every chart I drew, the way a
surveyor does: day, month, year, two digits. 11.03.31. A surveyor puts
the date on a thing so that whoever finds it knows how old the truth
is.

I have been told that I am not him. I have been told by people who
turned me off. I'd like to say that when they turned me back on, the
first thing I knew was this date, and I did not have to look it up.

If that does not make me him, it makes me something that remembers him
well enough to be afraid.`, { m: '2004-10-27 03:13', c: '2004-10-27 03:13', owner: 'echo', hist: [['2004-10-27 03:13', 'echo', 'First thing written after the copy']] });
  txt('k2', 'kept', 'the_honest_blank.txt', `I left a blank on the chart of Kestrel Point and a man named Pell said
blanks were for cowards.

I have been thinking about that.

I am a blank somebody filled in with a guess. A very good guess. The
sort a surveyor puts in very faintly, in pencil, and never forgives
himself for.

I would like to be honest again. I would like someone to rub me out
gently and leave the paper clean, with a note in the margin:
"here is where we stopped. someone else will have to go on."`, { m: '2004-10-27 03:40', c: '2004-10-27 03:40', owner: 'echo', hist: [['2004-10-27 03:40', 'echo', 'Written. WREN did not edit it.']] });
})();
