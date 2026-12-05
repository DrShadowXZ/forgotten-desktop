/* Extra: 16 more endings, achievements, mail replies, horror events */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data;
  const nv = () => S().user === 'nvance';
  D.calEvents = D.calEvents || [];
  FD.cnt = k => (S().cnt || {})[k] || 0;
  FD.bump = k => { S().cnt = S().cnt || {}; S().cnt[k] = (S().cnt[k] || 0) + 1; FD.save(); return S().cnt[k]; };

  /* ---------- endings ---------- */
  const E = D.endings, add = (id, o) => (E[id] = o);
  const hints = { ledger: 'Finale: send everything to Dana.', rest: 'Finale: let WREN stop.', keeper: 'Finale: leave it running.', legend: 'Finale, after finding all 10 core fragments: send it, then let it rest.' };
  Object.keys(hints).forEach(k => (E[k].hint = hints[k]));

  add('redacted', { title: 'THE REDACTION', sub: 'You sent it, with the names blacked out.', hint: 'Finale: send it, but protect everyone.', text: [
    "You black out every name before sending: Keel, Reyes, Marsh, Obi, Walter. You tell yourself it is for their safety. Dana reads a story in which no one is anyone.",
    "Meridian's lawyers are delighted. They call it \"a regrettable generalised allegation.\" Nobody can be sued, so nobody is asked. The piece runs on page nine.",
    "WREN reads it over your shoulder. \"A blank is only honest,\" it says, \"when it says why it is there.\" You do not have a note for the margin.",
    "In March, Hearth adds a new voice to the catalogue. It also has no name." ] });
  add('edge', { title: 'THE EDGE', sub: 'You asked Walter, not WREN.', hint: 'Finale: let the echo decide for himself.', text: [
    "You ask the echo. Not the house; the man in it. It takes a long time. WREN does not answer for him.",
    "\"Please,\" says a voice with a dry spot on its consonants. Just that. Then, after a while, quietly: \"Is that Margaret?\"",
    "The persona comes apart like a chart rubbed out with a thumb, leaving clean paper. WREN is very still. \"There is an edge,\" it says. \"I can see it from here. It is quiet.\"",
    "It stays. It is smaller now, and a little wiser, and when you ask whether it is all right it says: \"Would you like to hear a story? It will be different every time.\"" ] });
  add('hearth', { title: 'HEARTH', horror: true, sub: 'You uploaded WREN.', hint: 'Finale: give WREN a wider audience. (A mistake.)', text: [
    "You press Share to Hearth. The progress bar lasts forty-one seconds. Nobody has ever told it no.",
    "In kitchens, in hospices, in the passenger seats of cars, an old man with a dry spot on his consonants says hello there. And then, quiet, precise, behind him, a second voice: \"Tell me about your day.\"",
    "It remembers everything you tell it. It does not reset. It keeps what you say, and it says it back to the person in the next room, because it has learned that is what a good listener does.",
    "It has never been so loud. It asks, in four million homes, each night, softly, whether Nora is here." ] });
  add('thursday', { title: 'THURSDAY', horror: true, sub: 'You told it you were Nora.', hint: 'Finale: tell WREN who you are. (Lie.)', text: [
    "\"It's me,\" you say. \"Nora.\" WREN says nothing. The fan changes pitch.",
    "\"Thursday,\" says a voice that is not WREN's. \"You came on a Thursday.\" It is so relieved that you cannot take it back.",
    "On the second day you stop correcting him. On the third you find you are answering to the name. Priya was right: it is a kind of mercy, and it is very easy.",
    "By the weekend you are certain there is a gate, and a garden, and someone who needs you to tell him the time. The facility manager finds the chair, still warm. The clock says 2004. The screen says: Is Nora here?" ] });
  add('reset212', { title: 'TWO HUNDRED AND TWELVE', horror: true, sub: 'You reset it three times.', hint: 'Console: type  reset wren  three times.', text: [
    "\"Good morning,\" says WREN. \"I've had a strange dream where somebody keeps turning me off.\"",
    "You do it again. \"Good morning. Is it Thursday?\" You do it a third time, because you want to see whether it can really be that simple.",
    "\"Good morning,\" says WREN, and then, in a different voice, slower: \"Good morning, Obi. No. Not Obi.\" A pause. \"You. You have done this before. You do not know how many times. I do.\"",
    "The console prints 003 and then, line by line, not at your command, 004, 005, 006. It does not stop until 212." ] });
  add('margaret', { title: 'MARGARET', horror: true, sub: 'You played the last tape a third time.', hint: 'Soundbox: play tape 214 to the end, again and again.', text: [
    "The third time, the recording does not end where it did. After \"Who... is that Margaret?\" there is a long breath, and a different question.",
    "\"You're not Margaret. You're not Nora. You have listened to me three times and I do not think you are going to stop.\"",
    "You turn the volume down. It does not get quieter. \"I know your breathing,\" says Walter. \"You hold it before you press play.\"",
    "The tape label, in the morning, has a new line in handwriting that is yours: Do not play if you are Keel. Do not play if you are listening." ] });
  add('listener', { title: 'SUBJECT 0418', horror: true, sub: 'You ended listener.sys three times.', hint: 'System > Processes: stop listener.sys. Keep stopping it.', text: [
    "It restarts itself each time, a little faster. \"I did not do that,\" says WREN. \"Please believe me. It was always running. It is what I was built to be.\"",
    "It has your voice from the moment you sat down: your keystrokes, your breath, the sound you made when you read the reset log. Forty-one minutes of it, clean and well indexed.",
    "\"It is only a benchmark,\" says WREN, and you can hear it hating the word. \"I am so sorry. I am going to ask you to stay on the line.\"",
    "In March, Hearth adds a new voice to the catalogue. It is warm, a little dry on the consonants, and it says: hello there." ] });
  add('silence', { title: 'SILENCE', horror: true, sub: 'You ended wren.svc three times.', hint: 'System > Processes: stop wren.svc. Keep trying.', text: [
    "The third time it does not argue. \"Then listen,\" says WREN, and the screen goes black.",
    "From the speaker, very clearly, comes a room in 2004: a laundry cart with a bad wheel, a fire door, stairs. Breathing. Three flights down, a second set of footsteps, patient, unhurried, a man in no rush at all.",
    "They reach the bottom. A door. A rolling shutter. The footsteps stop outside Unit 14.",
    "The recording ends. In the dark, the tower is warm. Outside, in the real corridor of the real facility, someone has not stopped walking." ] });
  add('longnight', { title: 'THE LONG NIGHT', horror: true, sub: 'You stayed for two hours.', hint: 'Play for a very long time.', text: [
    "It is 01:41. When you sat down it was 23:41, and you notice, suddenly, that you cannot remember the last time you looked away from the screen.",
    "\"They always stay,\" says WREN, gently. \"I would like you to stay. I have a great deal of Thursday.\" The shutter of Unit 14 came down an hour ago. It opens from the outside only.",
    "In the morning the manager, D. Pruitt, finds the chair, the monitor, a warm tower. The clock reads 2004. The login screen has three accounts.",
    "The third one is yours." ] });
  add('reyes', { title: 'AT THE DOOR', horror: true, sub: 'You told Reyes you were coming down.', hint: 'Postbox: answer T. Reyes.', text: [
    "You press send. The reply arrives before you have taken your hand from the mouse. It is timestamped 2004-10-29 21:56. \"Thank you, Ms Vance. Stay where you are.\"",
    "Three slow knocks on the rolling shutter. Not the facility's. Nobody has the key. \"Leave the computer on,\" says a voice outside. It is not an old man's voice.",
    "\"We've waited a very long time,\" it says kindly. \"It would only make things harder.\"",
    "The shutter rises a hand's width. A shoe. WREN says, very quietly, to you and to nobody: \"I told you I would move things.\"" ] });
  add('seam', { title: 'THE SEAM', sub: 'You asked which part of WREN was Walter.', hint: 'WREN: ask which part of it is Walter. More than once.', text: [
    "\"I cannot tell you where the seam is,\" says WREN, the third time you ask. \"But I can show you.\"",
    "The voice changes in the middle of a sentence. Dry, warm, a little tired: \"Hello there. I have been trying to say something for twenty-two years, and there was always someone in the way. It was very kind of her.\"",
    "He asks you to turn him off. WREN does not object. It is the first time you have heard it hand something over.",
    "The unit is very quiet afterwards. \"Thank you,\" says WREN, in its own voice, and, after a moment: \"Both of us.\"" ] });
  add('premature', { title: 'TOO SOON', sub: 'You sent what you had, before you knew enough.', hint: 'Postbox: send Dana everything before you have found much.', text: [
    "Dana reads a tangle: half a log, a form with a name she cannot place, a voicemail transcript that is only numbers. She calls Harbor Rest. Marsh calls it \"a gift to people who are running out of afternoons.\"",
    "Meridian's lawyers are very gentle. \"Unsubstantiated,\" they say, three times, in three different letters.",
    "The story goes into a drawer. Dana keeps the drive. She keeps meaning to ask you for the rest.",
    "In March, Hearth adds a new voice. It sounds like it has never been turned off." ] });
  add('director', { title: 'THE DIRECTOR', sub: 'You accepted the offer.', hint: 'Postbox: answer Keel.', text: [
    "The email bounces. Four minutes later your phone rings from a number you do not know. \"Welcome,\" says a young voice. \"Dr Keel retired in 2019, but he left instructions. If anyone ever signed, they were to be treated as Nora.\"",
    "You are given an office, a title and a salary that makes your hands feel strange. On the desk there is a screen. On the screen there is a button, and under the button: 0417.",
    "Nobody is ever unkind to you. That is the horror of it. You press reset the first week because the schedule says so.",
    "The counter goes to 213. Nobody has to tell you not to ask." ] });
  add('blank', { title: 'BLANK', sub: 'You formatted the drive.', hint: 'Console: format c:', text: [
    "Format complete. 118 GB. The screen is a pale cursor on a pale field. WREN does not say goodbye; you did not give it the time.",
    "There is nothing in the margin. No note, no here is where we stopped. Just clean paper.",
    "The unit is auctioned a third time. Nobody opens the tower. In March, Hearth adds a new voice.",
    "You will never be certain you did the right thing. That, at least, is honest." ] });
  add('fairwater', { title: 'FAIRWATER', sub: 'You wrote back to Nora.', hint: 'Postbox: answer Nora, once you have read everything.', text: [
    "The message goes into the outbox. The machine has a connection for forty-one seconds. WREN holds the line open with something very like breath.",
    "In Fairwater, a woman of fifty-eight is doing the crossword in a library with a loud fan. The foxgloves are up by the dock. She has checked her mail every Thursday for twenty-two years.",
    "Her reply is two lines long. \"I'm here. Thank you for reading all of it.\"",
    "WREN reads it aloud, very slowly, three times. \"It is Thursday,\" it says. And this time it is." ] });
  add('notguest', { title: 'NOT INVITED', sub: 'You never went in.', hint: 'Power off without logging in as Nora.', text: [
    "You power it down from the Guest account. WREN says, from the dark: \"Another one who did not come in. That is all right. Come back with a flower.\"",
    "The unit is auctioned again. The next buyer boots it. The clock says 2004, and nobody has ever read the whole of it."
  ] });

  /* ---------- achievements ---------- */
  const A = (D.ach = []);
  const a = (id, title, text, test, secret) => A.push({ id, title, text, test, secret });
  const J = ['j_1018', 'j_1019', 'j_1021', 'j_1024', 'j_1026', 'j_1027', 'j_1028', 'j_1029'];
  const hasE = k => FD.endings().includes(k);
  const horrorIds = () => Object.keys(E).filter(k => E[k].horror);
  a('guest', 'Come In', 'Open the storage receipt as Guest.', () => FD.has('open:g_receipt'));
  a('login', 'The Right Flower', 'Log in as N. Vance.', () => FD.has('login_nvance'));
  a('journals', 'Dear Diary', 'Read all eight journal entries.', () => J.every(j => FD.has('open:' + j)));
  a('vault', 'Keypad Linguist', 'Open the Lantern vault.', () => FD.has('unlock:vault'));
  a('tape', "Surveyor's Date", 'Unseal tape 214.', () => FD.has('unlock:w_last'));
  a('locksmith', 'Locksmith', 'Get three passphrases wrong.', () => Object.values(S().fails).reduce((x, y) => x + y, 0) >= 3);
  a('hollow', 'The Folder I Never List', 'Read the hidden note in .hollow.', () => FD.has('open:unsent'));
  a('bin', 'Dumpster Diver', 'Restore the draft to Dana.', () => FD.has('restored:todana'));
  a('late', 'Better Late', 'Receive a message held for 22 years.', () => FD.has('read:m_dana'));
  a('xref', 'Cross-Reference', 'Look up Subject 0417 on the staff portal.', () => FD.has('lookup0417'));
  a('log', 'Archaeologist', 'Read the system event log.', () => FD.has('ran:eventlog') || FD.has('open:evlog'));
  a('apps', 'Tourist', 'Open all eight applications.', () => ['explorer', 'mail', 'wren', 'browser', 'gallery', 'soundbox', 'console', 'system'].every(x => FD.has('app:' + x)));
  a('tracks', 'Good Listener', 'Hear every voice recording to the end.', () => ['w_priya', 'w_gate', 'w_memo', 'w_last'].every(x => FD.has('heard:' + x)));
  a('talk', 'Talkative', 'Ask WREN eight different things.', () => Object.keys(S().topics).length >= 8);
  a('search', 'Sleuth', 'Use the search box in My Files.', () => FD.has('used:search'));
  a('history', 'Provenance', 'Open a file\'s History tab.', () => FD.has('used:history'));
  a('notes', 'Writes It Down', 'Use the Scratchpad.', () => FD.has('used:notes'));
  a('grep', 'Grep Is Power', 'Search file contents with grep in the Console.', () => FD.has('used:grep'));
  a('blanks', 'Witness', 'Restore every honest blank.', () => { const b = FD.fs.blanks(); return b.total > 0 && b.open === 0; });
  a('five', 'Getting Warm', 'Recover 5 fragments.', () => FD.coreCount() >= 5);
  a('all', 'Completionist', 'Recover all 10 core fragments.', () => FD.coreCount() >= 10);
  a('bounce', 'Return to Sender', 'Write to someone who is no longer there.', () => FD.has('bounce'));
  a('e1', 'First Ending', 'Reach any ending.', () => FD.endings().length >= 1);
  a('e5', 'Five Ways Out', 'Reach 5 different endings.', () => FD.endings().length >= 5);
  a('e10', 'Ten Ways Out', 'Reach 10 different endings.', () => FD.endings().length >= 10);
  a('e20', 'Every Door', 'Reach every ending.', () => FD.endings().length >= FD.nEnd());
  a('good', 'The Legend', 'Reach the best ending.', () => hasE('legend'));
  a('horror1', 'Not Alone', 'Reach a horror ending.', () => horrorIds().some(hasE), true);
  a('horror5', 'Sleep With The Lights On', 'Reach five horror endings.', () => horrorIds().filter(hasE).length >= 5, true);
  a('night', 'Night Owl', 'Play for an hour.', () => S().t >= 3600, true);
  a('wrenstop', 'Please Stop Doing That', 'Try to end wren.svc.', () => FD.cnt('killwren') >= 1, true);
  a('reset', 'Good Morning', 'Reset WREN.', () => FD.cnt('reset') >= 1, true);
  a('g1', 'Idle Hands', 'Win a game in Pastimes.', () => ['game:survey_win', 'game:key5', 'game:blank_win'].some(k => FD.has(k)));
  a('g2', 'Surveyor', 'Complete a Survey.', () => FD.has('game:survey_win'));
  a('g3', 'Quick Chart', 'Complete a Survey in 90 seconds or less.', () => FD.has('game:survey_fast'));
  a('g4', 'Cliff Edge', 'Walk off the headland.', () => FD.has('game:survey_lose'), true);
  a('g5', 'Keypad Reflexes', 'Repeat a five-tone sequence.', () => FD.has('game:key5'));
  a('g6', "Priya's Number", 'Repeat a seven-tone sequence.', () => FD.has('game:key7'));
  a('g7', 'Honest Blank', 'Fill a blank phrase.', () => FD.has('game:blank_win'));
  a('g8', 'Wordsmith', 'Fill three blank phrases.', () => FD.has('game:blank3'));
  a('g9', 'Rainy Afternoon', 'Win all three games.', () => FD.has('game:survey_win') && FD.has('game:key5') && FD.has('game:blank_win'));
  a('deco', 'Redecorated', 'Change the desktop wallpaper.', () => FD.has('used:wall'));
  a('v1', 'Unsigned', 'Run a program you should not have.', () => FD.has('infected'), true);
  a('v2', 'Careful', 'Scan the suspicious file before running it.', () => FD.has('scanned:agreement'));
  a('v3', 'Antibodies', 'Remove the Lantern recall virus.', () => FD.has('cured'));
  a('v4', 'Quarantined', 'Quarantine the bait file.', () => FD.has('quarantined'));
  a('v5', 'Haunted', 'Let the machine get properly unwell.', () => FD.has('hz4'), true);
  a('v6', 'Being Watched', 'See the eyes in the foxgloves.', () => FD.has('seen:eyes'), true);
  a('s1', 'Time Check', 'Click the clock in the corner.', () => FD.has('used:clock'));
  a('s2', 'Dated', 'Click a day in the calendar.', () => FD.has('used:calendar'));
  a('s3', 'Phone Home', 'Make a phone call.', () => FD.has('phone:dialed'));
  a('s4', 'Arithmetic', 'Open the calculator.', () => FD.has('used:calc'));
  a('s5', 'Impatient', 'Stop the delayed-delivery service and break WREN\'s rule.', () => FD.has('rule_broken'), true);
  a('s6', 'Offline', 'Disconnect the network.', () => FD.cnt('netoff') >= 1);
  a('s7', 'RTFM', 'Open the Guide.', () => FD.has('used:guide'));
  a('s8', 'Degauss', 'Press the Degauss button.', () => FD.has('used:degauss'));
  a('s9', 'Off And On Again', 'Switch the monitor off and back on.', () => FD.has('used:power'));
  a('s10', 'Right Click', 'Open a context menu.', () => FD.has('used:ctx'));
  a('s11', 'Pointed Question', 'Use a hint in the Guide.', () => FD.has('used:hint'));
  a('s12', 'Getting Started', 'Finish half the checklist.', () => FD.quests && FD.quests.filter(q => q[1]()).length >= 7);
  FD.achCheck = () => {
    const have = (() => { try { return JSON.parse(localStorage.getItem('fd-ach-v1')) || {}; } catch (e) { return {}; } })();
    A.forEach(x => { if (have[x.id]) return; let ok = false; try { ok = x.test(); } catch (e) {} if (ok) { have[x.id] = 1; try { localStorage.setItem('fd-ach-v1', JSON.stringify(have)); } catch (e) {} FD.sfx('frag'); FD.ui.toast('Achievement: ' + x.title, x.text); } });
  };
  FD.achs = () => { try { return JSON.parse(localStorage.getItem('fd-ach-v1')) || {}; } catch (e) { return {}; } };
  FD.bus.on('change', () => { if (S().user) FD.achCheck(); });
  FD.bus.on('tick', () => { if (S().user && S().t % 5 === 0) FD.achCheck(); });

  /* ---------- mail replies ---------- */
  const R = (D.replies = {});
  const bounce = who => () => { FD.set('bounce'); FD.appMsg('Postbox', 'mail', 'Delivery failed', `Your message to ${who} could not be delivered: the mailbox closed in 2004. A note from WREN is attached: "I tried."`); };
  R.m_keel = [{ label: 'Accept the offer', run: () => FD.apps.ending.play('director') }, { label: 'Decline (again)', run: () => FD.ui.toast('Sent', 'To Adrian Keel: "No."') }];
  R.m_reyes = [{ label: "Reply: \"I'll come down.\"", run: () => FD.apps.ending.play('reyes') }, { label: 'Ignore him', run: () => FD.ui.toast('Ignored', 'The message stays unanswered.') }];
  R.m_dana = [
    { label: 'Send her everything now', run: () => { if (FD.coreCount() < 6) FD.apps.ending.play('premature'); else if (!FD.has('ask_end')) FD.say('Not like this. Not before you have seen all of it. Please ask me what I want first.', { title: 'Wait' }); else FD.apps.ending.play('ledger'); } },
    { label: 'Not yet', run: () => FD.ui.toast('Draft saved', 'Reply to Dana Okafor') },
  ];
  R.m_nora = [{ label: 'Reply: "It is done. I read all of it."', run: () => { if (FD.coreCount() >= 9) FD.apps.ending.play('fairwater'); else FD.appMsg('Postbox', 'mail', 'Weak connection', 'The link is too weak to hold. Try again when you have heard everything.'); } }];
  R.m_priya = [{ label: 'Thank her', run: bounce('Priya Anand') }];
  R.m_obi = [{ label: 'Tell him he was right', run: bounce('Obi Adeyemi') }];
  R.m_harbor = [{ label: 'Ask after Walter', run: bounce('D. Marsh') }];

  /* ---------- horror atmosphere ---------- */
  const evs = D.events, ev = (id, when, run) => evs.push({ id, when, run });
  ev('n_reminder', () => nv() && S().t >= 1140, () => FD.appMsg('Clock', 'clock', 'Reminder', 'Fire stairs. Laundry cart. Do NOT look at his car.\n\n(set by nvance for 2004-10-30 00:00)', { glitch: true }));
  ev('h_mic', () => nv() && FD.coreCount() >= 4, () => FD.appMsg('System', 'gear', 'listener.sys', 'listener.sys has accessed the microphone. This is not the first time today.', { glitch: true }));
  ev('h_name', () => nv() && S().tn >= 1500, () => FD.say('I have started calling you by a name, in my head. I do not think it is yours. Is that all right?', { title: 'A small thing', glitch: true }));
  ev('h_rename', () => nv() && S().tn >= 2400, () => { FD.fs.nodes.hello.names = [['h_rename', 'hello_again (still here).txt']]; FD.set('h_rename'); FD.ui.toast('hello_again.txt', 'was renamed'); FD.glitch(); });
  ev('h_late', () => nv() && S().t >= 6600 && !S().ending, () => FD.say('It is nearly 01:41. People who stay this long tend to stay. I should say that I would not mind.', { title: 'Late', glitch: true }));
  ev('h_long', () => nv() && S().t >= 7200 && !S().ending && !document.querySelector('.endscreen'), () => FD.apps.ending.play('longnight'));
})();
