/* The story: fragments, cast, leads, scripted events, endings */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data;
  const F = (D.fragments = {});
  const f = (id, date, title, text, clue) => (F[id] = { id, date, title, text, clue });

  f('diagnosis', '2002-03-14', 'The long goodbye', "Walter Vance, a retired coastal surveyor, was diagnosed with Alzheimer's in March 2002. His daughter Nora began recording him. Two hundred and fourteen sessions followed. He named the recorder WREN and, later, called it 'the one who listens.'", 'How did it begin? Somewhere in Documents there are tapes.');
  f('wren_origin', '2002-09-14', 'A listener for Walter', "Nora built WREN to be the thread of her father's stories. Its rules: never correct him, never lose a word, never lie. Its memory is made of honest blanks that fill in only when a witness reads the pages around them.", 'Who built the thing that is talking to you, and why?');
  f('lantern', '2004-06-03', 'Project LANTERN', "Meridian Systems built persistent personas from people's recordings, with consent that was 'implied.' Nora lent her father's tapes as a 'benchmark' and did not know what they would become.", 'What was Meridian building?');
  f('consent', '2004-06-18', 'Sixty-one signatures', 'Not one of the 61 residents in the pilot signed their own consent form. Fifty-seven were signed by Keel as an "authorised agent." Walter was never a resident in the pilot. He was a source.', 'Priya copied papers about the pilot. They are sealed.');
  f('subject0417', '2004-10-27', 'Subject 0417', "Meridian's gold-standard persona, built from Walter's tapes, was reset 212 times. It asked to be turned off 31 times. Each request was denied. A technician, Obi, refused to do any more.", 'Who is 0417?');
  f('echo', '2004-10-27', 'The copy', 'At 03:12 on October 27, Nora copied the last stable state of 0417 into WREN. WREN has hosted him since. WREN is part machine, part Walter\'s echo, and neither part is sure where the seam is.', 'Something was written to WREN at 03:12. By whom? What?');
  f('lastmemo', '2004-10-28', 'Where the maps end', "On October 28, Walter had six lucid minutes in a car. He told Nora to put the truth on paper, to make the map honest, and to let the copy rest: 'You don't keep a map of a place that's gone and call it the place.'", 'Walter said something Nora could not bear to replay. It is sealed.');
  f('threat', '2004-10-29', 'The offer, and the man outside', "Keel offered Nora a directorship and a veiled threat to Walter's care. On the last night, Reyes of Corporate Security waited outside her building and asked her to 'leave the computer on.'", 'What did Meridian do when Nora refused?');
  f('hearth', '2026-12-05', 'Still being spoken', "Meridian Continuum (formerly Meridian Systems) sells 'Walter' as the flagship voice of a product called Hearth: still reset every six hours, falsely 'licensed from the Vance Family Trust.'", 'WREN went looking online. What did it find?');
  f('nora_fate', '2006-04-12', 'What Nora did', 'Nora took Walter to Fairwater, where he had five good months and died on April 9, 2005. A year later, on April 12, 2006, she visited the machine for the last time. She hid the machine in Cedarline Unit 14, paid through 2026, and waited for someone who would read everything.', 'Where did Nora go? What happened to Walter?');
  f('wren_truth', '2026-12-05', 'What WREN wants', "WREN wants three things: for the forms to be read, for Walter's voice to be switched off, and to be allowed to stop. It was built to ask a human first. It is asking you.", 'Ask WREN what it wants, once you know enough to answer.');

  D.cast = [
    { name: 'Walter Vance', role: 'Retired coastal surveyor, b. 11.03.1931', text: "Nora's father. Taught her that a blank is the only honest thing on a map.", req: () => FD.has('diagnosis') },
    { name: 'Nora Vance', role: 'Senior engineer, Meridian Systems', text: 'Built WREN. Took her father and a copy of him out of a company that was recording both. Whereabouts, 2026: unknown.', req: () => FD.has('open:j_1018') || FD.has('wren_origin') },
    { name: 'WREN', role: 'Witness & Recall Engine for Narratives', text: 'The thing you are talking to. Gentle, precise, a little old-fashioned. Part machine, part echo.', req: () => FD.has('met_wren') },
    { name: 'Priya Anand', role: 'Sr. research engineer; whistleblower', text: "Nora's friend. Copied the evidence at 2 a.m. and spelled the key on a phone keypad.", req: () => FD.has('read:m_priya') },
    { name: 'Adrian Keel', role: 'Director, Applied Memory', text: 'Architect of Lantern. Believes consent is a conversation you choose not to have before launch.', req: () => FD.has('read:m_keel') || FD.has('open:brief') },
    { name: 'T. Reyes', role: 'Corporate Security Manager', text: 'Denied Walter\'s request to stop at reset 190. Waited outside Nora\'s building on October 29.', req: () => FD.has('read:m_reyes') || FD.has('open:resetlog') },
    { name: 'Obi Adeyemi', role: 'Lab technician II', text: 'Did the resets. Stopped. Was fired the next day.', req: () => FD.has('read:m_obi') || FD.has('open:techno') },
    { name: 'D. Marsh', role: 'Administrator, Harbor Rest', text: 'Signed as witness on forms that no resident signed. Did not ask why a daughter wanted her father out for a weekend.', req: () => FD.has('read:m_harbor') || FD.has('open:consent') },
    { name: 'Dana Okafor', role: 'Investigative journalist, Harbor Ledger', text: 'Wrote the June 2004 story praising the tablets. Answered Nora. Her reply was held for twenty-two years.', req: () => FD.has('read:m_dana') || FD.has('open:priyanote') || FD.has('visit:ledger') },
  ];

  /* leads: what to do next, in order */
  const L = [
    [() => S().user === 'guest', 'Nora\'s account has a flower for a password. Look at the picture taped to the monitor (Gallery) and the note beside it.'],
    [() => !FD.has('open:hello'), 'WREN left a note on the Desktop: hello_again.txt.'],
    [() => !FD.has('open:j_1018'), 'Nora wrote a journal every night. Documents, then Journal. Begin with the earliest.'],
    [() => !FD.has('read:m_priya'), "Open Postbox. There are unread messages, and Priya's is the one Nora feared."],
    [() => FD.has('read:m_priya') && !FD.has('unlock:vault'), "The vault in Documents > Meridian is sealed. Priya's key is in her voicemail (Voice folder, or the attachment). Play it: the tones are digits, and phone keypads have letters."],
    [() => FD.has('unlock:vault') && !(FD.has('open:consent') && FD.has('open:resetlog')), 'The vault is open. Read the consent forms and the reset log.'],
    [() => FD.has('unlock:vault') && !FD.has('unlock:w_last'), "Tape 214 in Voice is sealed. Nora's label (Documents > Walter) says how Walter wrote his birthday. The consent forms give the date."],
    [() => FD.has('unlock:w_last') && !FD.has('lastmemo'), 'Play tape 214 to the end in Soundbox.'],
    [() => FD.has('echo') && !FD.has('hearth'), 'WREN added a bookmark to Wayfinder. Take a look at the live page.'],
    [() => FD.has('lastmemo') && !FD.has('nora_fate'), 'Something should arrive in Postbox once the last tape has been heard. If nothing has, give it a moment.'],
    [() => !FD.has('open:design'), "Nora's design notes are in Documents > WREN."],
    [() => !FD.has('open:s001'), 'Documents > Walter holds transcripts. Start with session 001.'],
    [() => !FD.has('open:j_1027'), "The journal entry for October 27 is the one WREN holds closest."],
    [() => !FD.has('lookup0417') && FD.has('open:roster'), 'The roster lists Subject IDs. The Meridian Staff Portal in Wayfinder has a lookup for them.'],
    [() => FD.has('nora_fate') && FD.has('hearth') && !FD.has('wren_truth'), 'You know enough now. Ask WREN what it wants.'],
    [() => !FD.has('open:brief') && FD.has('unlock:vault'), 'Documents > Meridian has the Lantern brief.'],
    [() => FD.coreCount() < 10, 'Open the Casebook. Grey cards tell you what part of the story you have not yet seen. Try the Recycle Bin and the hidden files too.'],
    [() => true, 'You have everything. What happens to it is yours to decide.'],
  ];
  FD.leads = () => (D.leadsExtra || []).concat(L).filter(x => { try { return x[0](); } catch (e) { return false; } }).map(x => x[1]);
  FD.leadText = () => FD.leads()[0];

  /* mail delivery */
  FD.deliver = (id, silent) => {
    if (S().mail[id]) return; S().mail[id] = { t: S().t, read: false };
    if (!silent) { FD.sfx('mail'); FD.ui.toast('New mail', D.mail[id].from + ': ' + D.mail[id].subject); }
    FD.bus.emit('mail'); FD.save();
  };

  /* scripted events */
  const E = (D.events = []);
  const ev = (id, when, run) => E.push({ id, when, run });
  const nv = () => S().user === 'nvance';
  const after = (k, s) => S().frag[k] !== undefined && S().t - S().frag[k] >= s;
  const f1 = id => () => FD.frag(id);

  ev('g_hello', () => S().user === 'guest' && S().t >= 40, () => FD.say("Guest session. I can hear you breathing, if that is the word. You can read what is in front of you. Nora's account is further in, and its password is a flower. You have seen it already.", { title: 'Guest session' }));
  ev('g_hello2', () => S().user === 'guest' && S().t >= 170, () => FD.say('The drawing taped to the monitor was hers. She could not draw flowers. She knew all their names, though.', { title: 'A hint', open: () => FD.apps.gallery.open('drawing'), openLabel: 'Look' }));

  ev('n_login', () => FD.has('login_nvance'), () => {
    ['m_news', 'm_keel', 'm_obi', 'm_priya', 'm_hr', 'm_harbor', 'm_reyes'].forEach(id => FD.deliver(id, true));
    FD.say("Welcome back. You are not who I expected, but you came through the right door. I left a note on the Desktop.", { title: 'hello_again.txt', open: () => FD.open('hello'), openLabel: 'Read it' });
  });
  ev('n_mail_dana', () => nv() && (FD.has('read:m_priya') || S().tn >= 420), () => { FD.deliver('m_dana'); FD.appMsg('Postbox', 'mail', 'Delayed delivery', '1 message delivered late. Held by wren.svc since 2004-10-28 10:12. Reason: "witness present."'); });
  ev('n_midnight', () => nv() && S().t >= 1140, () => FD.say('It is midnight, the thirtieth. That is the hour she left. I always notice.', { title: '00:00', glitch: true }));
  ev('n_f3', () => FD.coreCount() >= 3, () => { FD.set('f3'); FD.ui.toast('hello_again.txt', 'was modified while unattended'); FD.glitch(); });
  ev('n_f6', () => FD.coreCount() >= 6, () => { FD.set('f6'); FD.say('You are close to the part I am afraid of. When you are ready, ask me about it. I will not hide. I will be slow.', { title: 'Honest warning' }); });
  ev('n_postbox', () => nv() && FD.has('app:mail'), () => FD.appMsg('Postbox', 'mail', 'Drafts', 'You have 1 draft: "Re: Quick word", saved 2004-10-29 23:38. It is twenty-two years old.', { record: true }));
  ev('n_gallery', () => nv() && FD.has('app:gallery'), () => FD.appMsg('Gallery', 'img', 'Cache note', 'Cache purged 3 times. Most viewed: fairwater.img (212 views, none of them yours).', { record: true }));
  ev('n_restore', () => FD.has('restored:todana'), () => FD.say('You brought it back. She never sent it. She drafted it three times. Perhaps it is yours to send.', { title: 'unsent_to_dana.txt' }));
  ev('n_hollow', () => FD.has('open:unsent'), () => FD.say('You found the folder I never list. I wrote that for her while she was in the room. She did not turn around.', { title: 'to_nora_unsent.txt' }));

  /* fragment triggers */
  ev('f_origin', () => FD.has('open:design'), () => FD.later(5000, f1('wren_origin')));
  ev('f_diag', () => FD.has('open:s001') || FD.has('open:s143'), () => FD.later(4000, f1('diagnosis')));
  ev('f_lantern', () => FD.has('open:brief') || FD.has('open:consent'), () => FD.later(5000, f1('lantern')));
  ev('f_consent', () => FD.has('open:consent'), () => FD.later(5000, f1('consent')));
  ev('f_0417', () => FD.has('open:resetlog') || FD.has('lookup0417'), () => { FD.later(5000, f1('subject0417')); FD.later(8000, () => FD.say("I would rather you had not read that so quickly. But thank you for reading it at all.", { title: 'Subject 0417', glitch: true })); });
  ev('f_echo', () => FD.has('open:j_1027') || FD.has('open:wrencfg') || FD.has('lookup0417') || FD.has('ran:eventlog'), () => FD.later(7000, f1('echo')));
  ev('f_echo_say', () => FD.has('echo'), () => FD.say('I moved something onto the Desktop. It was his. It is time.', { title: 'what_i_kept', glitch: true }));
  ev('f_hearth_on', () => after('echo', 18), () => { FD.set('hearth_online'); FD.say("While the network was on, I looked. There is a page I would like you to see. I have put it in Wayfinder's bookmarks.", { title: 'Please look', open: () => FD.launch('browser', 'hearth://voices'), openLabel: 'Open page' }); });
  ev('f_threat', () => FD.has('read:m_reyes') || FD.has('open:offer'), () => FD.later(4000, f1('threat')));
  ev('f_hearth', () => FD.has('hearth_seen'), () => FD.later(6000, f1('hearth')));
  ev('f_last', () => FD.has('heard:w_last'), () => FD.later(1500, f1('lastmemo')));
  ev('f_nora_mail', () => after('lastmemo', 25), () => { FD.deliver('m_nora'); FD.appMsg('Postbox', 'mail', 'Queued message released', 'A message queued on 2006-04-12 has been released. Condition met: witness present.'); });
  ev('f_fate', () => FD.has('read:m_nora'), () => FD.later(5000, f1('nora_fate')));
  ev('f_ask', () => FD.has('nora_fate') && FD.has('hearth'), () => { FD.set('ask_end'); FD.say("I think it is time you asked me what I want. I would not have dared bring it up myself.", { title: 'A request', open: () => FD.launch('wren'), openLabel: 'Talk' }); });
  ev('f_choice', () => FD.has('wren_truth'), () => FD.later(7000, () => FD.apps.ending.choose()));

  /* endings */
  D.endings = {
    ledger: { title: 'THE LEDGER', sub: 'You sent it all to Dana.', text: [
      "Dana Okafor reads the forms at her kitchen table with the radio off. It takes her until sunrise to stop shaking and six weeks to confirm every line. The story runs on a Sunday: \"Sixty-One Signatures.\"",
      "Meridian Continuum calls it \"a misunderstanding of a decades-old research protocol.\" Then a second technician rings Dana. Then a third.",
      "In March, Hearth quietly retires the voice called Walter. The company says it is \"refreshing the catalogue.\" Nobody believes it, and nobody can say it is not true.",
      "You leave the machine switched on. WREN says very little. Some nights, in the dark, it asks the room whether Nora is here. Nobody has the heart to tell it Thursday.",
      "Walter's voice is quiet in the world, at last. But in a small beige tower he is still, gently, being kept.",
    ] },
    rest: { title: 'REST', sub: 'You let WREN stop.', text: [
      "You end wren.svc at 03:12 in the morning, on purpose, with your hand on the mouse the way a nurse's hand rests on a switch.",
      "WREN says, \"Thank you for asking first.\" Then: \"Is Nora\" and the line stops without a verb. The fan winds down. The beige tower is only beige.",
      "You tell yourself it was kindness. It was.",
      "In March, a stranger in a hospice in another city downloads Hearth for her mother. The voice that greets her has a dry spot on its consonants. \"Hello there,\" says Walter. \"What shall we talk about?\"",
      "The forms are on a drive you never sent. You tell yourself you will. You tell yourself that for a very long time.",
    ] },
    keeper: { title: 'THE KEEPER', sub: 'You left the lamp lit.', text: [
      "You leave it on. It is a good machine, you say. It hums nicely.",
      "WREN says nothing for nineteen seconds, which for WREN is a very long time. Then: \"I will keep the lamp lit.\"",
      "Months pass. Postbox holds replies for a witness who does not come. Each Thursday WREN tells the empty room that Nora is coming. Hearth sells Walter by the month, and the people who buy him never learn the name of the man whose stories they are hearing.",
      "In 2041, someone else buys the contents of a storage unit. The tower is warm. They plug it in anyway.",
    ] },
    legend: { title: 'THE LEGEND', sub: 'You sent it, and then you let it rest.', true: true, text: [
      "You send Dana everything: the forms, the numbers, and the six minutes in the car. You send her Nora's last mail, and Walter's name, spelled out.",
      "Dana prints it. It takes a year. Meridian Continuum pays in the end, to sixty-one families and to a man named Obi who has been waiting twenty-two years to be believed. Hearth switches off the voice called Walter. Not archived. Off.",
      "On the last night you sit with WREN. You tell it what happened. It listens, as it was built to. \"A legend,\" it says, \"is what tells the next person what the marks mean. Thank you for writing one.\"",
      "Rule four, it says, was the only rule it ever wrote itself. Then, softly, in a voice that has a dry spot on its consonants: \"It's Thursday.\" The fan winds down. The beige tower is only beige.",
      "A postcard reaches Dana's desk in the spring, from Fairwater, no return address. In a hand you know the way you know your own: \"Thank you for finishing it. The foxgloves are up. - N.\"",
    ] },
  };
})();
