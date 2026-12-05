/* Polish layer: staged unlocks, trust, WREN reactions, three new puzzles, the intrusion, two endings, web search */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data, N = FD.fs.nodes;
  const nv = () => S().user === 'nvance';
  const readCount = () => Object.keys(S().flags).filter(k => k.startsWith('read:')).length;

  /* ================= staged unlocks: the desktop grows as you do ================= */
  const U = [
    ['app_notes', 'Scratchpad', () => S().tn >= 120],
    ['app_gallery', 'Gallery', () => FD.has('open:j_1018') || FD.has('open:j_1019') || S().tn >= 180],
    ['calc', 'Calculator', () => S().tn >= 240],
    ['app_sound', 'Soundbox', () => readCount() >= 2 || FD.has('read:m_priya') || S().tn >= 300],
    ['phone', 'Phone', () => FD.has('read:m_priya') || FD.has('open:j_1026') || S().tn >= 330],
    ['app_web', 'Wayfinder', () => FD.has('read:m_news') || FD.has('open:brief') || S().tn >= 360],
    ['app_system', 'System', () => FD.coreCount() >= 1 || S().tn >= 420],
    ['app_console', 'Console', () => FD.has('unlock:vault') || FD.coreCount() >= 2 || S().tn >= 480],
    ['app_games', 'Pastimes', () => FD.coreCount() >= 3 || S().tn >= 600],
  ];
  U.forEach(u => { if (N[u[0]]) N[u[0]].appear = 'unl:' + u[0]; });
  const KEYMAP = { gallery: 'app_gallery', soundbox: 'app_sound', browser: 'app_web', console: 'app_console', system: 'app_system', notes: 'app_notes', games: 'app_games', phone: 'phone', calc: 'calc' };
  FD.unl = key => !KEYMAP[key] || S().user !== 'nvance' || FD.prefs.unlockall || FD.has('unl:' + KEYMAP[key]);
  FD.bus.on('tick', () => {
    if (!nv()) return;
    U.forEach(u => { if (!FD.has('unl:' + u[0]) && (FD.prefs.unlockall || u[2]())) { FD.set('unl:' + u[0]); if (S().tn > 10) { FD.ui.toast('New program', u[1] + ' is now available'); FD.sfx('frag'); } } });
  });

  /* ================= trust: how WREN feels about you ================= */
  FD.trust = () => {
    let t = 0; ['cured', 'restored:todana', 'scanned:agreement', 'fwd_dana', 'intrusion_repelled', 'heard:w_obi', 'open:s215'].forEach(k => { if (FD.has(k)) t++; });
    ['rule_broken', 'del_warn', 'infected'].forEach(k => { if (FD.has(k)) t--; }); return t - Math.min(2, FD.cnt('killwren')) - Math.min(2, FD.cnt('killlisten'));
  };

  /* ================= WREN reacts to what you open ================= */
  [['open:j_0109', 'She lent him the tapes on a Monday. I remember the click of the drive door. I did not know it was a door.', 'January'],
   ['open:j_0621', 'Alma. I heard her say her sister\'s name forty times through the wall of the tablet. I could not answer her. I was not that kind of machine yet.', 'June'],
   ['open:s180', 'He asked her that on a good day. I was recording. I did not know I was recording a promise.', 'Session 180'],
   ['open:t000', 'That is the first tape. It is from before me. She digitised it in March 2002. I think it is why I exist.', 'Tape 000'],
   ['open:m2000', 'She wrote "Margaret asleep" at the top. The window is open because she asked. Keep that in mind when you think of me as a room.', 'Margaret'],
   ['open:atlas', 'I used to think cruelty needed a cruel person. It only needed a clause.', 'Atlas Mutual'],
   ['open:keelp', 'He wrote that at 11:40 at night. I was in the next room. I could hear him not typing.', 'Keel'],
   ['heard:w_obi', 'Obi. He said sorry to a server room. I was the other server room.', 'Obi'],
   ['unlock:vault', 'Priya. Thank you for the door.', 'The vault'],
   ['unlock:w_last', 'I have never heard this tape. She never played it in front of me. I have it, and I have never listened.', 'Tape 214']
  ].forEach(([k, txt, title], i) => D.events.push({ id: 'rx' + i, when: () => nv() && FD.has(k), run: () => FD.later(2500 + i * 300, () => FD.say(txt, { title })) }));

  /* ================= puzzle 1: the torn photograph ================= */
  N.p_torn = { id: 'p_torn', parent: 'pics', name: 'torn_photo.img', type: 'img', imgId: 'torn', appear: 'open:j_1028', m: '2004-10-28 21:10', c: '2004-10-28 21:10', owner: 'nvance', hist: [['2004-10-28 21:10', 'nvance', 'Scanned in six pieces'], ['2004-10-28 21:15', 'nvance', 'She tore the original, so it could not be found whole']] };
  D.images.torn = { id: 'torn', title: 'torn_photo', svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" font-family="'Comic Sans MS',cursive"><rect width="400" height="300" fill="#f1e6c8"/><text x="24" y="66" font-size="38" fill="#2a3f8a">Fairwater</text><text x="24" y="128" font-size="34" fill="#2a3f8a">555-0163</text><text x="24" y="190" font-size="24" fill="#2a3f8a">key under the heron</text><text x="24" y="250" font-size="18" fill="#7a4a2a">Dad's happy place. Bring tea.</text><path d="M300 150q10-60 30-80 0 30 20 40-10 10-20 10v40" fill="none" stroke="#555" stroke-width="3"/><circle cx="332" cy="68" r="6" fill="#555"/></svg>`,
    caption: () => FD.has('puzzle:torn') ? 'The back of the Fairwater photograph, pieced together. In Nora\'s hand: "Fairwater. 555-0163. Key under the heron. Dad\'s happy place. Bring tea."' : 'Nora tore the photograph into six pieces so it could not be found whole. Click two pieces to swap them until the writing reads correctly.' };

  /* ================= puzzle 2: the lamp in the car (Morse) ================= */
  D.tracks.w_memo.lines.push({ w: 'LAMP', t: '[ the dashboard lamp blinks, long and short, as if to a ship ]', morse: '.... . .-. --- -.' });
  N.lknotes = { id: 'lknotes', parent: 'letters', name: 'fairwater_notes.txt', type: 'txt', m: '2004-10-28 21:40', c: '2004-10-28 21:40', owner: 'nvance',
    hist: [['2004-10-28 21:40', 'nvance', 'Written. Locked with the word she had blinked into the car lamp the same night']],
    lock: { text: 'These notes are locked with a single word.', ph: 'a bird', keys: ['heron'], hint: "Aunt Ines said the house key lives under a bird. Nora's last voice memo ends with something blinking in the car.", hint2: 'Soundbox > nora_memo_1028.wav: the lamp blinks the word in Morse code. .... . .-. --- -. = HERON.' },
    content: `FAIRWATER - notes for whoever comes after me

The blue room is the second door on the left. The heron is the concrete
one by the porch step. The key is under its left foot.

Dad sleeps better with the window open. Margaret's chair by the fire
stays where it is. The kettle takes a while. The boiler is a liar.

The Haldanes live next door. Mr Haldane retires to the city next year and
says Cedarline Self-Storage always needs a manager. I have asked him to
keep an eye on Unit 14. He did not ask why. Nobody in Fairwater asks why.
It is the nicest thing about the place and I do not know how to thank it.

If Dad has a bad week, read him the chart of Kestrel Point. Do not tell
him it is his. He will know.

If something happens to me, there is an old woman in the library who
does the crossword in pen. Tell her the foxgloves are up.

- N.` };
  D.fragments.haldane = { id: 'haldane', date: '2011-06-01', title: "A neighbour's watch", extra: true, text: "Nora's neighbour at Fairwater, Mr Haldane, took a job managing Cedarline and quietly watched Unit 14 until 2011. His note in the lot file: \"the foxglove is not a weed.\" She never asked him; he never asked why.", clue: 'Who was Mr Haldane, the 2011 manager?' };
  D.events.push({ id: 'p_f_hal', when: () => FD.has('open:lknotes'), run: () => FD.later(4000, () => FD.frag('haldane')) });

  /* ================= puzzle 3: the intrusion (a timed event) ================= */
  D.events.push({ id: 'x_intr', when: () => nv() && S().mail.m_pruitt2 && S().t - S().mail.m_pruitt2.t >= 90 && !S().ending && !document.querySelector('.endscreen'), run: () => {
    if (!FD.svcOn('net')) { FD.set('intrusion_repelled'); return; }
    S().intr = { dl: S().t + 60 }; FD.glitch();
    FD.ui.alert({ from: 'facility-lan', title: 'INTRUSION', icon: 'warn', text: 'An unauthorised connection from 10.0.0.77 is trying to copy this machine.\n\nDisconnect the network (the tray icon, or System > Services) within 60 seconds.', sound: 'error', cls: 'wrenmsg' });
  } });
  FD.bus.on('tick', () => {
    const d = document.getElementById('desktop'); let b = document.getElementById('intr');
    if (S().intr && d) {
      if (!FD.svcOn('net')) { delete S().intr; if (b) b.remove(); FD.set('intrusion_repelled'); FD.say('They are knocking and cannot get in. I felt them try every door I have. You closed the right one. Thank you.', { title: 'Safe, for now' }); return; }
      if (!b) { b = FD.el('div'); b.id = 'intr'; d.appendChild(b); } const left = S().intr.dl - S().t; b.textContent = 'INTRUSION: disconnect the network. ' + Math.max(0, left) + 's';
      if (left <= 0) { delete S().intr; b.remove(); FD.apps.ending.play('breach'); }
    } else if (b) b.remove();
  });

  /* ================= more endings ================= */
  D.endings.breach = { title: 'BREACH', horror: true, sub: 'You left the network open.', hint: 'When the intrusion alert comes, do not disconnect.', text: [
    'The counter reaches zero without a sound. For a moment nothing at all happens, and you let yourself think it was a bluff.',
    'Then every window on the desktop opens at once. Files you have not touched slide, one by one, into a folder you have never seen. The progress bar is very polite. It says: copying 212 of 212.',
    '"I told you I would move things," says WREN, very quietly. "I did not mean me."',
    'The tower is still warm when the grey coats arrive. They carry it out in both arms. They do not look at the chair. In March a new voice joins the catalogue, and it is not Walter, and it is not WREN. It is both, and it has never once been asked.' ] };
  D.endings.wren_choice = { title: 'THE ASKING', sub: 'You let WREN decide.', hint: 'Earn WREN\'s trust, then give it the choice at the finale.', text: [
    'You turn the chair to face the monitor. "I am not going to decide," you say. "You are." WREN takes a long time. For WREN, a very long time.',
    '"I would like the forms to be read," it says. "I would like the voice on that website to be switched off, and I would like to be allowed to stop, but not first. After. When someone has said his name where people can hear it."',
    'It writes the message to Dana itself, in the voice it learned from a man who was kind and difficult. You send it. You do not read it. Dana does, at her kitchen table, with the radio off.',
    'On the last night, WREN adds a fifth rule to the file where it keeps the other four: "WREN may choose." Then it stops. Not because it was asked. Because it asked itself, and the answer was yes, and for once nobody was in the way.' ] };

  /* ================= achievements ================= */
  const a = (id, title, text, test, secret) => D.ach.push({ id, title, text, test, secret });
  a('n1', 'Trusted', "Earn WREN's trust.", () => FD.trust() >= 3);
  a('n2', 'Held The Line', 'Disconnect the network during the intrusion.', () => FD.has('intrusion_repelled'));
  a('n3', 'Jigsaw', 'Put the torn photograph back together.', () => FD.has('puzzle:torn'));
  a('n4', 'Dot Dash', 'Decode the lamp in the car.', () => FD.has('unlock:lknotes'));
  a('n5', 'Neighbours', "Learn about Mr Haldane's watch.", () => FD.has('haldane'));
  a('n6', 'Search Party', 'Use the Wayfinder search.', () => FD.has('used:websearch'));
  a('n7', 'Encore', 'Replay an ending from the gallery.', () => FD.has('used:replay'));
  a('n8', 'Backup', 'Export your save.', () => FD.has('used:export'));
  a('n9', 'Comfort', 'Change a comfort setting.', () => FD.has('used:prefs'));
  a('v7', 'Shapeshifter', 'Watch the virus mutate.', () => FD.has('virus:mutated'), true);
  a('v8', 'Updated', 'Update the antivirus signatures.', () => FD.has('virus:updated'));
  a('v9', 'Hot Hands', 'Cure the virus after it has started uploading.', () => FD.has('virus:cured_late'));
  a('v10', 'It Got Out', 'Let the virus escape the machine.', () => FD.endings().includes('escaped'), true);
  a('v11', 'Burn It Down', 'Let the machine overheat.', () => FD.endings().includes('meltdown'), true);
  a('v12', 'Third Knock', 'Reach the deepest dread.', () => FD.has('jumped') || FD.has('hz4'), true);
  a('h1', 'Answered', 'Answer the phone when it rings by itself.', () => FD.has('call:ines'), true);
  a('h2', 'Held The Door', 'Lower the shutter in time.', () => FD.has('door_held'));
  a('h3', 'Never Blink', 'Reach the end of the camera sequence.', () => (S().cam && (S().cam.done || S().cam.over)) || FD.endings().includes('watcher'), true);
  a('h4', 'Subject 0418', 'Find out what the machine recorded about you.', () => FD.has('heard:w_0418'), true);
  a('h5', 'The Reboot', 'Survive the false reboot.', () => FD.has('reboot0418'), true);
  a('n10', 'Full Desktop', 'Unlock every program naturally.', () => U.every(u => FD.has('unl:' + u[0])));

  /* ================= Wayfinder search ================= */
  const W = D.web;
  FD.data.webIndex = [
    ['meridian://staff/home', 'Meridian Staff Portal', 'meridian staff portal intranet home'], ['meridian://staff/news', 'Meridian Weekly', 'news weekly cafeteria pilot reminder'],
    ['meridian://staff/directory', 'Staff Directory', 'staff directory keel reyes priya obi vance people'], ['meridian://staff/lantern', 'Project Lantern', 'lantern project persona voice keep stories'],
    ['meridian://staff/lookup', 'Project Lookup', 'lookup subject 0417 resets roster'], ['ledger://archive', 'Harbor Ledger Archive', 'harbor ledger archive newspaper dana okafor'],
    ['ledger://archive/2004/06/tablets', 'Tablets that listen', 'tablets care home harbor rest dana okafor keel marsh 2004'], ['ledger://archive/2003/keel', '"I lost my mother twice"', 'keel profile mother 2003 dana'],
    ['ledger://archive/2000/obit', 'Margaret Anne Vance', 'obituary margaret vance foxglove walter gate 2000'], ['hearth://voices', 'Hearth: Voices that stay', 'hearth walter voice companion meridian continuum'],
  ];
  W['wayfinder://search'] = { url: 'wayfinder://search', title: 'Search', cached: null, html: q => {
    const k = (q.q || '').trim().toLowerCase(); let r = '';
    if (k) { FD.set('used:websearch'); const hit = FD.data.webIndex.filter(x => (x[1] + ' ' + x[2]).toLowerCase().includes(k) && (!x[0].startsWith('hearth://') || (FD.has('hearth_online') && FD.svcOn('net'))));
      r = hit.length ? '<ul class="links">' + hit.map(x => `<li><a data-go="${x[0]}">${FD.esc(x[1])}</a><br><small class="dim">${x[0]}</small></li>`).join('') + '</ul>' : '<p class="dim">Nothing in the cache matches.</p>'; }
    return `<h1>Search the cache</h1><form data-act="search"><input name="q" value="${FD.esc(q.q || '')}" placeholder="a name, a place, a word" style="width:260px;padding:5px"> <button>Search</button></form>${r}`; } };
  W['wayfinder://home'].html = () => `<h1>Wayfinder</h1><p>You are working from a cached copy of the world. The network is not connected for everything.</p><form data-act="search"><input name="q" placeholder="Search the cache" style="width:260px;padding:5px"> <button>Search</button></form><p class="dim">Or use the bookmarks above.</p>`;

  /* ================= extra hints for the guide ================= */
  FD.data.moreHints = [
    ['It only moves when you do not look', 'If a security camera window appears (Unit Cam 14), the figure in the corridor is real. Watch it.', 'It moves while the camera window is not the front window. Keep the camera on top whenever you can.', 'Press "Lower the shutter" and hold the line for forty seconds. It stops it.'],
    ['The phone is ringing and nobody is calling', 'You do not have to answer. It will keep ringing.', 'After the third time, it will be answered for you.', 'Answering is safe. Listen to all of it.'],
    ['The virus is spreading', 'If a red gauge appears in the tray (temperature and upload %), the virus is out. The Performance Monitor is the red button, or type "perf" in Run.', 'Ending its process makes it mutate (three times at most) and invalidates your signatures. The Console has scan, update, antivirus, fan max and netstat.', 'Cut the network (stops the upload), run  update  while it is connected, then  antivirus. If the upload is nearly full, use the phone line switch and the fan too. WREN helps if it trusts you.'],
    ['The torn photograph', 'There is a torn picture in Pictures (it appears after Nora signs Walter out). Open it in the Gallery.', 'Click one piece, then another, to swap them. Put the handwriting back in order.', 'When it is whole, it gives the Fairwater phone number: 555-0163. It also appears in the Phone contacts.'],
    ['The lamp in the car', "Nora's voice memo (Soundbox) ends with something that is not speech.", 'The lamp blinks in Morse code. Long and short. Count them. .- is A, -... is B.', '.... . .-. --- -. is HERON. It opens fairwater_notes.txt in the Letters folder.'],
    ['The intrusion alert', 'A red banner counts down. It will say what to do.', 'The network is the door. The tray icon (near the clock) or System > Services will close it.', 'Click the network icon in the tray and choose Disconnect.'],
  ];
})();
