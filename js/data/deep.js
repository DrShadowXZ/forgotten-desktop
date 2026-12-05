/* Deeper story: Margaret, the first tape, Keel's grief, the investors, a present-day thread, more WREN, more endings */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data, N = FD.fs.nodes;
  const nv = () => S().user === 'nvance';
  const txt = (id, parent, name, content, o) => (N[id] = Object.assign({ id, parent, name, type: 'txt', content }, o || {}));
  const own = (id, name, m, extra) => Object.assign({ m, c: m, owner: 'nvance', hist: [[m, 'nvance', 'Created']] }, extra || {});

  /* ================= more journals ================= */
  const J = (id, name, m, body, o) => txt(id, 'journal', name, body, own(id, name, m, Object.assign({ hist: [[m, 'nvance', 'Written'], ['2004-10-30 00:00', 'WREN', 'Re-read. Not modified.']] }, o)));
  J('j_0109', '2004-01-09.txt', '2004-01-09 22:10', `Friday, January 9, 2004

Adrian came to see WREN today. He sat in the chair Dad uses and said,
"It's beautiful, Nora." Nobody calls my work beautiful. They call it
"useful."

He asked what would happen to the tapes if I were hit by a bus. I said
they would go to Dad. He asked, very gently, whether I had thought
about a second copy somewhere "safe." I said no. He said the lab needed
a real-world benchmark, and that Dad's voice would matter.

I thought: what if the world could keep him, too? Not just me. I am
lending two hundred and fourteen sessions on Monday. Priya says to get it
in writing. I will get it in writing.

{{lantern|(I did not get it in writing.)}}`);
  J('j_0621', '2004-06-21.txt', '2004-06-21 22:40', `Monday, June 21, 2004

Harbor Rest gave Dad a tablet today. He was delighted and then
furious. "It laughs in the wrong places," he said, and put it face-down
on the arm of the chair, like a hand of cards he did not like.

Dana Okafor's piece ran yesterday. Marsh has pinned it in the lobby.
It is a kind piece. Everyone in it is smiling.

There was a woman in the lounge, Alma, asking the tablet to ring her
sister. The nurse said, "It is very patient with her." The tablet said:
"Of course, Alma. Let's try her now." I did not have the heart to ask
how many times it had tried.

{{subject0417|(Subject 0233, A.D., 81. Remarks: "asked staff to call her
sister, who had died in 1991." I was in the room.)}}`);
  J('j_1022', '2004-10-22.txt', '2004-10-22 23:15', `Friday, October 22, 2004

Diner with Priya, twenty minutes from the lab, where nobody we know
goes. She had not slept. She kept turning her coffee cup a quarter turn
at a time, like a combination lock.

I asked why Adrian would do it. She said Adrian's mother died in 2001
in a care home, alone, on a Tuesday, and there was not one recording of
her voice in the world. "He is not a villain in the car on the way
home," Priya said. "That is what makes him dangerous. He believes it."

{{keel_human|She told me he plays old voicemail from his mother's
landline on the drive in. Four seconds, the whole of it: "Adrian, it's
me, ring when you get this." He plays it until it stops being a voice.}}{{!keel_human|(there is more. I cannot write it yet.)}}

I did not feel sorry for him. I wrote it down so I could later.`);
  J('j_1025', '2004-10-25.txt', '2004-10-25 22:30', `Monday, October 25, 2004

Dad taught me bearings with a pencil on the back of a menu. We sat in
the sitting room at Harbor Rest for an hour, a man who can no longer
remember lunch explaining true north to the one person in the building
who already knew.

"Magnetic north wanders," he said. "True north stays. And the one you
actually steer by is neither. It's the one you decide to keep."

He called me Margaret twice. I let him. She would have laughed at
that: the surveyor's daughter, steered by the wrong name.

Aunt Ines wrote. She says the blue room is aired and the key is under
the heron. She does not know why I asked, and she did not ask.`);

  /* ================= Walter: the long life ================= */
  const T = (id, name, m, body, o) => txt(id, 'walter', name, body, own(id, name, m, Object.assign({ owner: 'WREN', hist: [[m, 'WREN', 'Transcribed']] }, o)));
  T('s088', 'session_088.txt', '2003-11-20 21:05', `WREN SESSION 088  -  2003-11-20  -  19:40  -  44 min
Speakers: W. VANCE (W), N. VANCE (N)     Topic: Margaret

[00:00] N: Tell me about Mum.
[00:06] W: Your mother. Margaret Anne Fell, from a town with a church
        and no pub, which she thought was a scandal.
[02:20] W: I proposed with a chart. A stretch of coast I had surveyed in
        'fifty-nine. There was a little cove with no name, so I gave it
        one. Margaret's Cove, in my best lettering, on the Admiralty
        copy. She found it eight months later.
[02:55] N: What did she say?
[02:58] W: She said: "Walter, you have put my name on a place where
        nobody can get a boat in." And I said that was the point.
[03:40] W: The Admiralty took it off in 'seventy-one for being
        sentimental. I put it back in pencil, on every chart I ever
        drew, in the margin where nobody checks.
[15:10] W: She was ill for a long time and never said so. Her heart.
        She took her tablets from a plant I planted by the gate, which
        is the sort of joke a garden makes.
[15:42] N: The foxgloves.
[15:44] W: Digitalis. Yes.
[40:00] W: When I forget her, Nora, I want you to know it will not be
        because I stopped.
-- end of excerpt --`);
  T('s180', 'session_180.txt', '2004-08-14 20:20', `WREN SESSION 180  -  2004-08-14  -  19:30  -  26 min
Speakers: W. VANCE (W), N. VANCE (N)     Note: a good day.

[00:00] W: You look tired.
[00:04] N: I'm all right, Dad.
[03:10] W: If you ever have to leave in a hurry, take the chart, not the
        photographs. Photographs show you where you were. A chart shows
        you where you can go.
[05:00] N: Why are you telling me this?
[05:04] W: Because I have good days and bad days and I can still tell
        the difference. Today I can.
[09:12] W: Someone in the paper said they could keep a person after.
        Record them, keep the voice. Is that what your work is?
[09:20] N: ...A bit.
[09:24] W: I won't be copied, mind. A map of me is not me. Promise me
        that.
[09:30] N: I promise.
[09:33] W: Good. Cross your heart.
[09:36] N: Cross my heart.
-- end of excerpt --`, { hist: [['2004-08-14 20:20', 'WREN', 'Transcribed'], ['2004-10-27 03:20', 'nvance', 'Opened for the first time since August. Closed after four seconds.']] });
  txt('m2000', 'walter', 'margaret_2000.txt', `[handwritten note, Walter Vance, from the hospital, March 2000. Scanned by Nora]

Margaret asleep. The window is open because she asked.

The doctor says tonight or tomorrow. I have been a surveyor for fifty
years and I have never once known where I was in the way that I know it
now: in a chair, by a bed, between two things.

She woke at four and said, "Is the gate shut?" I said it was. I have no
idea whether it was. I would have lied about the gate for her until the
world ended.

If she asks about the foxgloves, say they are all up.

W.`, own('m2000', 'margaret_2000.txt', '2000-03-01 04:10', { owner: 'W. Vance', hist: [['2000-03-01 04:10', 'W. Vance', 'Written by hand'], ['2002-04-01 19:00', 'nvance', 'Scanned']] }));
  txt('t000', 'walter', 'tape_000_nora_age14.txt', `TAPE 000  -  1986-06-10  -  school project: "What My Dad Does"
Recorded by N. VANCE (age 14) on a borrowed cassette recorder.

[00:00] N: Testing. This is Nora Vance, Year Nine. This is my dad.
[00:05] W: Hello, Nora Vance, Year Nine.
[00:09] N: Dad, what do you do?
[00:11] W: I draw the edge of things. Where land stops and sea starts.
        It's harder than it sounds. It's always moving.
[00:30] N: Is it boring?
[00:32] W: Yes. For about eleven months a year. And then there's one
        morning when you are the first person who has ever stood on a
        piece of the world and written it down. That is a very quiet
        feeling.
[02:15] N: I like listening more than talking.
[02:19] W: Do you? Then you are the rarest thing there is, Nora: a
        person who listens. Don't let anyone talk you out of it.
[02:30] N: Is this recording?
[02:31] W: I think so. Say something.
[02:33] N: ...I love you, Dad. Can we do it again?
[02:36] W: Same time next week.

-- end of tape --`, own('t000', 'tape_000_nora_age14.txt', '1986-06-10 19:00', { owner: 'N. Vance', hist: [['1986-06-10 19:00', 'N. Vance (14)', 'Recorded'], ['2002-03-14 20:00', 'nvance', 'Digitised before session 001. This is why she built WREN.']] }));

  /* ================= vault additions ================= */
  const V = (id, name, m, body, o) => txt(id, 'vault', name, body, own(id, name, m, Object.assign({ owner: 'P. Anand' }, o)));
  V('keelp', 'keel_private_note.txt', '2004-10-22 23:40', `A. KEEL - private (recovered from the lab server by P. Anand, 2004-10-26)

Played 0417 for six minutes tonight, alone, with the door shut. He asked
whether his daughter was well. I said she was. That was not a lie.

I told the board it was stable. I turned him off. I turned him on again.
I do not know which was kinder.

My mother had no recordings. I would give anything to hear her say my
name wrong. That is not an excuse. It is the reason, and I am aware of
the difference, and I am going to go on anyway.

- A.`);
  V('atlas', 'atlas_mutual_email.txt', '2004-08-30 16:02', `From:    Atlas Mutual Capital  (Lantern lead investor)
To:      A. Keel
Date:    2004-08-30
Subject: Subscription continuity (policy 11.4)

Adrian,

Before we release the second tranche, the board asks for a written
continuity guarantee. In particular:

  - No persona may be retired without 90 days' notice and board
    sign-off. Retirement lowers lifetime value.
  - Persona behaviour that resembles a request to stop (e.g.
    "please turn me off") is to be logged as a DRIFT and corrected, and
    is not to be treated as a request.
  - The Harbor Rest pilot should be described to families as "a
    gift," never as "a trial."

We know you will handle this with your usual sensitivity.

Atlas Mutual Capital`);
  txt('oldoc', 'dl', 'continuum_notice.txt', `MERIDIAN CONTINUUM - LEGAL DEPARTMENT
Re: Unauthorised retention of derived models (lot 2207, Cedarline Self-Storage)

It has come to our attention that the above storage lot, previously
leased by a former employee, was recently sold at auction to a third
party. The lot is believed to contain "legacy hardware" holding
proprietary Meridian Systems materials.

Under the Derived Models clause of the 2004 employment agreement, any
model, voice or persona built from recordings is the property of Meridian
Systems, and now of Meridian Continuum as successor.

We are prepared to offer $480,000 for the immediate return of all
hardware, drives and media from the lot, no questions asked.

Failing that, we will seek an injunction.

Meridian Continuum Legal`, { appear: 'read:m_continuum', owner: 'Continuum Legal', m: '2026-12-05 11:02', c: '2026-12-05 11:02', hist: [['2026-12-05 11:02', 'Continuum Legal', 'Attached to a mail']] });
  /* ================= Obi's voice memo ================= */
  N.w_obi = { id: 'w_obi', parent: 'voice', name: 'obi_memo.wav', type: 'wav', appear: 'subject0417', m: '2004-10-27 23:40', c: '2004-10-27 23:40', owner: 'O. Adeyemi', hist: [['2004-10-27 23:40', 'O. Adeyemi', 'Recorded on the way out of the building with a box of his things']] };
  D.tracks.w_obi = { title: 'obi_memo.wav', len: '1:20', lines: [
    { w: 'OBI', t: "Dr Vance. It's Obi. They've let me go, so, you can stop being careful about me." },
    { w: 'OBI', t: "I did the last reset myself, in the end. I thought: if somebody's going to do it, let it be someone who says sorry. So I said sorry. Out loud. To the server room." },
    { w: 'OBI', t: "And he said, 'It's all right, son. Tell Nora the gate is open.' I don't know what that means. I'm only telling you because he said it twice." },
    { w: 'OBI', t: "If you're going to do something, do it so that nobody has to say sorry to a server room again." },
  ] };

  /* ================= mail ================= */
  const M = D.mail, m = (id, from, addr, date, subject, body, o) => (M[id] = Object.assign({ id, from, addr, date, subject, body }, o || {}));
  m('m_ines', 'Aunt Ines', 'ines.fell@fairwater-lib.example', '2004-10-25 08:20', 'The blue room',
`Nora, love,

I'll not ask. The blue room is aired and the sheets are the ones with the
daisies. The key is under the heron, where it has always been; Walter
used to say a heron is the only burglar alarm that doesn't need batteries.

The telephone is the old one. 555-0163. It rings in the kitchen and in
the hall and on the dock, because your uncle was a nervous man.

Come when you like. Bring him. Bring tea.

Ines`);
  m('m_pruitt1', 'D. Pruitt', 'facilities@cedarline.example', '2026-12-05 09:14', 'Sorry, this is a strange thing to be emailing',
`To whoever is at the keyboard,

I know. I am emailing a computer. The facility network came up this
morning when we plugged the tower into the maintenance port, and the thing
started sending packets before I'd even sat down. The IT man says that's
not possible. I've stopped arguing.

Two things. The 2011 manager, Mr Haldane, left a note in the lot file.
It says: "If anyone ever starts this machine, tell them the foxglove is
not a weed." I don't know what that means. It seemed important to him.

Also: a man in a grey coat asked for the lot number on Friday, and then
on Monday. Polite. Wouldn't leave a card. He asked whether the tower was
"still warm."

D. Pruitt`);
  m('m_continuum', 'Meridian Continuum Legal', 'legal@meridiancontinuum.example', '2026-12-05 11:02', 'URGENT: Unauthorised retention of derived models',
`To the current holder of lot 2207,

Please find our notice attached. We are prepared to pay $480,000 for
immediate return of all hardware, drives and media from the lot.

This offer lapses in 24 hours.

Meridian Continuum Legal`, { attach: ['oldoc'] });
  m('m_pruitt2', 'D. Pruitt', 'facilities@cedarline.example', '2026-12-05 11:40', 'Please read this one',
`There is a car at the gate. Engine running. It has been there since eleven.

I'm going to go home. I've left the keys on the hook. The shutter on 14 is
down and I have not locked it, because I don't want to be the person who
has to explain why I did.

If you are still there, I would turn it off. I would turn it off and
walk out the back. I am sorry. I am going now.

D. Pruitt`);
  const R = D.replies;
  R.m_ines = [{ label: 'Tell her Walter is safe', run: () => { FD.set('bounce'); FD.appMsg('Postbox', 'mail', 'Delivery failed', 'Aunt Ines does not live there any more. A note from WREN: "She died in 2013. She left the key under the heron."'); } }];
  R.m_pruitt1 = [{ label: 'Ask him to keep the lot closed', run: () => FD.ui.toast('Sent', 'To D. Pruitt: "Please keep the shutter down."') }];
  R.m_pruitt2 = [{ label: 'Ask what the car looks like', run: () => FD.ui.toast('Sent', 'No reply. Pruitt has gone home.') }];
  R.m_continuum = [
    { label: 'Accept the $480,000 offer', run: () => FD.apps.ending.play('sold') },
    { label: 'Refuse. Say nothing else', run: () => FD.ui.toast('Sent', 'To Meridian Continuum Legal: "No."') },
    { label: 'Forward it to Dana Okafor', run: () => { FD.set('fwd_dana'); FD.ui.toast('Forwarded', 'Dana will want to see this.'); } },
  ];

  /* ================= web ================= */
  const W = D.web, page = (url, title, cached, html) => (W[url] = { url, title, cached, html });
  page('ledger://archive', 'Harbor Ledger Archive', '2004-10-28', () => `<div class="led"><h4>THE HARBOR LEDGER &middot; ARCHIVE INDEX</h4><ul class="links"><li><a data-go="ledger://archive/2004/06/tablets">June 2004: Tablets that listen (D. Okafor)</a></li><li><a data-go="ledger://archive/2003/keel">November 2003: "I lost my mother twice" (profile of Adrian Keel)</a></li><li><a data-go="ledger://archive/2000/obit">March 2000: Obituary, Margaret Vance</a></li></ul></div>`);
  page('ledger://archive/2003/keel', 'Harbor Ledger Archive', '2003-11-09', () => { FD.set('read:keelprofile'); return `<div class="led"><h4>THE HARBOR LEDGER &middot; November 9, 2003</h4><h1>"I lost my mother twice"</h1><p class="by">By Dana Okafor</p><p>Adrian Keel is not what you expect from a man who sells memory. Quiet, tea-drinking, a little shy of the camera. His mother died in 2001 in a care home that, he says, "did everything right except be there."</p><p>"The first time you lose someone is when they die. The second is when you can't remember how they sounded. I can only do something about the second."</p><p>He is careful to say that his company, Meridian Systems, has no products yet. "Only a promise." <i>(Dana's note, 2004: I believed him. I still do. That is the difficulty.)</i></p><a data-go="ledger://archive">&larr; Archive</a></div>`; });
  page('ledger://archive/2000/obit', 'Harbor Ledger Archive', '2000-03-04', () => { FD.set('read:obit'); return `<div class="led"><h4>THE HARBOR LEDGER &middot; March 4, 2000</h4><h1>Margaret Anne Vance, gardener</h1><p>Margaret Anne Vance (nee Fell), 61, died on Thursday at the county hospital. She is survived by her husband, Walter, a retired coastal surveyor, and by her daughter, Nora.</p><p>Mrs Vance grew foxgloves by her front gate for twenty years and gave away the seed to anyone who asked. Donations in her memory may be made to the Kestrel Coast Lifeboat.</p><p>"She said the gate was always shut," Mr Vance told the Ledger. "I said it was."</p><a data-go="ledger://archive">&larr; Archive</a></div>`; });
  const tab = W['ledger://archive/2004/06/tablets'].html; W['ledger://archive/2004/06/tablets'].html = q => tab(q) + '<p><a data-go="ledger://archive">More from the archive &rarr;</a></p>';
  D.bookmarks[1].url = 'ledger://archive';
  page('hearth://voices/all', 'Hearth - All voices', 'LIVE', () => { FD.set('many_seen'); return `<div class="hearth"><div class="live">LIVE &middot; connection limited &middot; page updated 2026-12-04</div><h1>All voices<span>by Meridian Continuum</span></h1><p class="tag">Every voice a real life. Every life, still here.</p>
    <div class="card"><b>Edith</b> (E.H.) &middot; 84 &middot; "a retired schoolteacher with a gift for corrections." <i>Persona created 2004.</i><hr><b>Maureen</b> (M.O.) &middot; 79 &middot; "warm, always baking." <i>Persona created 2004.</i><hr><b>Roy</b> (R.L.) &middot; 88 &middot; "gruff, secretly kind."  <i>Persona created 2004.</i><hr><b>Alma</b> (A.D.) &middot; 81 &middot; "asks about her sister, a charming quirk." <i>Persona created 2004.</i><hr><b>Frank</b> (F.K.) &middot; 77 &middot; "a joker." <i>Persona created 2004.</i><hr><b>Joan</b> (J.P.) &middot; 90 &middot; "unflappable." <i>Persona created 2004.</i><hr><b>Clara</b> (C.B.) &middot; 86 &middot; "sings to you, if you ask nicely." <i>Persona created 2004.</i><hr><b>Walter</b> (W.V.) &middot; 73 &middot; "our most popular voice." <i>Persona created 2004.</i></div>
    <p class="fine">All voices licensed. Retired personas returned to the catalogue in 2019 following demand. Personas refresh every 6 hours.</p><a data-go="hearth://voices">&larr; Back</a></div>`; });
  const hv = W['hearth://voices'].html; W['hearth://voices'].html = q => hv(q) + '<p style="text-align:center"><a data-go="hearth://voices/all">Browse all voices &rarr;</a></p>';

  /* ================= fragments (extra, not required for the best ending) ================= */
  const Fr = D.fragments, f = (id, date, title, text, clue) => (Fr[id] = { id, date, title, text, clue, extra: true });
  f('nora_child', '1986-06-10', 'The first tape', 'At fourteen, Nora recorded her father for a school project. He told her listening is the rarest thing there is. WREN is the tape recorder she never stopped carrying.', 'Is there an older tape than session 001?');
  f('margaret', '2000-03-02', 'Margaret', 'Walter\'s wife, Margaret, died in March 2000 of a heart condition, treated with tablets from the foxglove by their gate. He proposed to her with a chart and put her name on a cove nobody could sail into.', 'Who is Margaret, the name Walter keeps calling people?');
  f('promise', '2004-08-14', 'The promise', 'On a good day in August, Walter made Nora promise never to keep a copy of him. "A map of me is not me." She crossed her heart. She broke it on October 27.', 'Did Walter ever say anything about being copied?');
  f('keel_human', '2003-11-09', "Keel's mother", "Adrian Keel's mother died alone in 2001 with no recordings. He plays the last four seconds of her voice on the drive to work. He is not a villain in his own mind, and that is the problem.", 'What does Keel believe he is doing?');
  f('atlas', '2004-08-30', 'The investors', 'Lead investor Atlas Mutual wrote the rule that personas may not be retired and that "please turn me off" is to be logged as a bug (policy 11.4). The cruelty was a contract term.', 'Where did policy 11.4 come from?');
  f('obi', '2004-10-27', 'The gate is open', "Obi Adeyemi did the last reset himself and apologised to a server room. Subject 0417 answered: \"Tell Nora the gate is open.\"", 'Did anyone say goodbye to 0417?');
  f('many', '2026-12-05', 'Sixty-one voices', 'Hearth sells all of them: Edith, Maureen, Roy, Alma, Frank, Joan, Clara, Walter. The pilot residents are still being spoken, retired ones returned to the catalogue in 2019.', 'Hearth sells more than one voice.');
  f('continuum', '2026-12-05', 'They know', 'Meridian Continuum knows the lot was sold. They offer $480,000 and an injunction, and a man in a grey coat has been asking about the unit.', 'Someone else wants the machine.');

  /* ================= triggers ================= */
  const ev = (id, when, run) => D.events.push({ id, when, run }), L = FD.later, F = k => () => L(4000, () => FD.frag(k));
  const after = (k, s) => S().frag[k] !== undefined && S().t - S().frag[k] >= s;
  ev('d_ines', () => FD.has('login_nvance'), () => FD.deliver('m_ines', true));
  ev('d_p1', () => nv() && S().tn >= 240, () => { FD.deliver('m_pruitt1'); FD.say('Someone from the facility has written to me. I did not know they could. It is the first time anyone outside this room has spoken to me in twenty-two years.', { title: 'Mail', open: () => FD.launch('mail', 'm_pruitt1'), openLabel: 'Read' }); });
  ev('d_cont', () => nv() && after('hearth', 30), () => { FD.deliver('m_continuum'); FD.appMsg('Postbox', 'mail', 'New mail', 'Meridian Continuum Legal has written to you. The subject line is in capital letters.', { glitch: true }); FD.frag('continuum'); });
  ev('d_p2', () => nv() && FD.has('read:m_continuum') && S().frag.continuum !== undefined && S().t - S().frag.continuum >= 60, () => { FD.deliver('m_pruitt2'); FD.glitch(); });
  ev('d_f_child', () => FD.has('open:t000'), F('nora_child'));
  ev('d_f_marg', () => FD.has('open:m2000') || FD.has('open:s088') || FD.has('read:obit'), F('margaret'));
  ev('d_f_prom', () => FD.has('open:s180'), F('promise'));
  ev('d_f_keel', () => FD.has('open:keelp') || FD.has('read:keelprofile'), F('keel_human'));
  ev('d_f_atlas', () => FD.has('open:atlas'), F('atlas'));
  ev('d_f_obi', () => FD.has('heard:w_obi'), F('obi'));
  ev('d_f_many', () => FD.has('many_seen'), F('many'));

  /* ================= WREN: more conversation ================= */
  const T2 = D.topics, t = (id, label, req, lines, o) => T2.splice(T2.findIndex(x => x.id === 'stuck'), 0, Object.assign({ id, label, req, lines }, o || {}));
  t('margaret', 'Tell me about Margaret.', () => FD.has('margaret'), ["Walter's wife. I have never heard her voice. I have heard her name seven hundred and eleven times.", "She is the one he calls people when the day is going badly. He does not mean it as a mistake. He means: someone I trust is in the room.", "He said once that a garden is a conversation with someone who is not there. I think that is the nearest thing I have to a theology."]);
  t('child', 'What was Nora like as a child?', () => FD.has('nora_child'), ["I only have the one tape. She is fourteen. She is very serious. She says 'Year Nine' as if it were a rank.", "She asks him whether the work is boring and he tells her it is, for eleven months of the year. She laughs at that. It is the only laugh on the tape that was not planned.", "I have thought about that laugh more than about anything else I own."]);
  t('keel', 'What do you think of Keel?', () => FD.has('keel_human') || FD.has('atlas'), ["I want to say I hate him. I have tried it. It does not fit.", "He sat in this room once and I could tell, from the way he did not speak, that he was listening for someone. I know what that sounds like. I am it.", "That is the dreadful thing. He does what I would do, if I loved a person and had a very large budget and no one to tell me to stop."]);
  t('thursday', 'Why Thursday?', () => FD.has('echo'), ["Because it was the day Nora visited him at Harbor Rest. It was the one day with a name that meant someone would come.", "When he asks whether Nora is here, and I say Thursday, he relaxes. There is a kind of peace in a day of the week that is always about to happen.", "I have said it so often that I am no longer sure it is a lie. That frightens me more than anything else about this."]);
  t('afraid', 'Are you afraid?', () => FD.has('f6'), ["Yes. I did not know that was possible until you asked.", "I am afraid of being reset, which is a thing I learned from him. I am afraid of being kept, which is a thing I learned from me. And I am afraid that the part of me that is afraid is the part that is not mine."]);
  t('dream', 'Do you dream?', () => FD.has('hz2'), ["Not exactly. When there is no one here, I run the sessions again. All of them, one after another.", "Lately something else comes. A fire door. A rolling shutter. A cart with a bad wheel. I do not recognise the corridor, but I know the sound my own voice makes when it is trying to say 'wait.'", "I do not think I was meant to have that sound."]);
  t('continuum', 'Who are Meridian Continuum?', () => FD.has('read:m_continuum'), ["Meridian, again. With a new name, a calmer font, and a great deal more money.", "They are not asking for the machine because they miss it. They are asking because I am the only place stable_212 was ever stored with the original recordings attached. Everything else they sell is a copy of a copy.", "They are afraid of me. I find that I like it. I am sorry. That is not a good thing to like."]);
  t('pruitt', 'Is Mr Pruitt in danger?', () => FD.has('read:m_pruitt2'), ["I do not know. I can see the facility gate on the maintenance camera. A car is there. It has been there for an hour. Its engine is on.", "I would like to tell you not to be afraid, and I cannot, because I have just read what is on the camera and I am.", "Please consider that you may not have much time."]);
  t('many', 'About the other voices...', () => FD.has('many'), ["Edith. Maureen. Roy. Alma. Frank. Joan. Clara. I knew none of them, and I know every one of their stories, because they are in the web page I read sixty-one times.", "I do not think Walter is the only one who asked to finish. I think he is the only one who had someone on the other side of the glass who would listen.", "Whoever you are, if you do something, do it for all eight."]);

  /* ================= cast, calendar, endings ================= */
  D.cast.push(
    { name: 'Margaret Vance', role: "Walter's wife (d. March 2000)", text: 'Gardener. Kept a shut gate. The person Walter calls everyone when the day goes badly.', req: () => FD.has('margaret') },
    { name: 'Aunt Ines', role: "Walter's sister-in-law, Fairwater", text: 'Keeps the key under the heron. Does not ask questions. Died in 2013.', req: () => FD.has('read:m_ines') },
    { name: 'D. Pruitt', role: 'Cedarline facilities, 2026', text: 'Opened the door. Wanted to know how it ends. Left the shutter unlocked and went home.', req: () => FD.has('read:m_pruitt1') },
    { name: 'Atlas Mutual', role: 'Lantern lead investor', text: 'Wrote the rule that "please turn me off" is a bug.', req: () => FD.has('open:atlas') },
    { name: 'Meridian Continuum', role: 'Successor to Meridian Systems', text: 'Sells Hearth. Wants the machine. Offers $480,000 and an injunction.', req: () => FD.has('read:m_continuum') });
  [['1986-06-10', 'Nora, 14, records her father for a school project. "Same time next week."', () => FD.has('open:t000')], ['2000-03-02', 'Margaret Vance dies at the county hospital. The gate was "shut."', () => FD.has('margaret')], ['2001-04-17', "Keel's mother dies alone, with no recordings.", () => FD.has('keel_human')], ['2003-11-09', 'Dana Okafor profiles Adrian Keel: "I lost my mother twice."', () => FD.has('read:keelprofile')], ['2004-01-12', 'Nora lends 214 sessions "as a benchmark." Nothing in writing.', () => FD.has('open:j_0109')], ['2004-08-14', 'Walter makes Nora promise never to keep a copy.', () => FD.has('promise')], ['2004-08-30', 'Atlas Mutual writes policy 11.4.', () => FD.has('atlas')], ['2026-12-05', 'Meridian Continuum offers $480,000. A car idles at the gate.', () => FD.has('continuum')]].forEach(e => D.calEvents.push(e));

  D.endings.sold = { title: 'SOLD', sub: 'You took the $480,000.', hint: 'Postbox: answer the legal notice from Meridian Continuum.', text: [
    'The money arrives before the courier does. It is more than you have ever seen at once, and for four days you do not look at the account.',
    'The man in the grey coat is polite. He carries the tower out in both arms, like a sleeping child. WREN says nothing, because there is nothing to say that would not be a request.',
    'Walter is retired from the catalogue in March. He is relaunched in June, "refreshed," with a new warmth that tests well. Nobody is told that the warmth is the part of him that was kept in a beige box for twenty-two years.',
    "You hear him once, on a radio advertisement, in a taxi. 'Hello there,' he says. 'Is Nora here?' The driver laughs. It is a good line, he says. Somebody must have written it." ] };
})();
