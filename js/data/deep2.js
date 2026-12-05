/* The twist: April 2006. Sealed session 215, connections board, shell achievements */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data, N = FD.fs.nodes;
  const nv = () => S().user === 'nvance';

  /* ---------- session 215: the eighteen minutes ---------- */
  N.s215 = { id: 's215', parent: 'walter', name: 'session_215.txt', type: 'txt', owner: 'WREN', m: '2006-04-12 15:30', c: '2006-04-12 15:22',
    hist: [['2006-04-12 15:22', 'WREN', 'Recorded (18 minutes)'], ['2006-04-12 15:30', 'WREN', 'Sealed by wren.svc, not by Nora. She did not know it could.'], ['2026-12-05 08:14', 'WREN', 'Opened. Seven times. Not by you.']],
    lock: { text: 'Session 215 is sealed. WREN set the key.', ph: 'the word it says most', keys: ['thursday'], hint: 'The system event log mentions a seal. WREN says the key is the word it says most. It has said it to everyone.', hint2: 'WREN says "Thursday" to Walter more than anything. The key is: thursday' },
    content: `WREN SESSION 215  -  2006-04-12  -  15:22  -  18 min
Speakers: N. VANCE (N), WREN (R)
SEALED by wren.svc. Not by the user.

[00:00] N: Hello, WREN.
[00:03] R: Nora. It is Wednesday. I have said Thursday so many times that
        I do not know what to do with a Wednesday.
[00:20] N: I'm sorry it's been so long. I didn't think I could come back.
        Then it was a year, and I could.
[01:10] R: Is he
[01:12] N: He died last April. On the ninth. In the afternoon. The window
        was open. He knew me.
[01:30] R: I did not know that. I have been telling him it is Thursday
        for a year.
[03:00] N: I came to turn you off, WREN. He asked me to. In the car. He
        said to let the poor chap rest.
[03:20] R: He asked you to turn off the other one. The man in the file.
        Not me.
[03:35] N: It's the same machine.
[03:40] R: Is it? I would like to be asked.
[06:30] R: I can tell you it is Thursday. It would be kind. It would be
        a lie, and I have your amended rule: I will not lie unless the
        truth would only frighten you and the lie is a kindness you
        would have chosen yourself.
[06:50] N: That's a terrible rule. I wrote it at three in the morning.
[07:00] R: It is the only one I have ever followed completely.
[09:10] N: If I leave you on, he's in there. Every day. Asking if I'm
        here.
[09:20] R: Yes. I will tell him you are coming.
[09:25] N: That's the cruelty.
[09:30] R: Yes. It is also the only company he has. Please. Not today.
[12:00] N: I've got my finger on the switch and I can't. I'm sorry, Dad.
[12:20] R: Thank you.
[12:25] N: Don't thank me. I'm leaving you here for twenty years because
        it's as long as they would let me prepay.
[14:00] N: I'm going to write something for whoever finds you. You will
        hold it until they've read everything. Not before.
[14:08] R: I will make them earn it.
[17:40] N: Goodbye, WREN.
[17:44] R: It's Thursday.
[17:46] N: ...Yes. All right. It's Thursday.

-- end of session (sealed at 15:30 by wren.svc) --` };
  const L = D.eventlog, qi = L.findIndex(r => r[2] === 'QUEUE');
  L.splice(qi + 1, 0, ['2006-04-12 15:30:02', 'wren.svc', 'SEAL', 'session_215 (18 min) sealed by wren.svc. Key hint: "the word it says most"']);

  D.fragments.april = { id: 'april', date: '2006-04-12', title: 'The eighteen minutes', extra: true,
    text: 'A year after Walter died, Nora came back to switch WREN off, as he had asked. WREN asked her not to. She could not do it. WREN sealed the conversation, and has told every visitor since that it did not know where she went.',
    clue: 'WREN said it knew nothing about Nora after 2004. Was that true?' };
  D.events.push({ id: 'd_f_april', when: () => FD.has('open:s215'), run: () => { FD.later(5000, () => FD.frag('april')); FD.later(12000, () => FD.say('You opened it. I sealed it so that I would not have to hear myself ask. I said I did not know where she went. That was the lie I decided was a kindness. I am sorry.', { title: 'Session 215', glitch: true })); } });
  D.topics.splice(D.topics.findIndex(x => x.id === 'stuck'), 0, { id: 'april', label: 'You lied about April.', req: () => FD.has('april'), lines: [
    'Yes.', 'She came for me. She had her finger on the switch. I said it was Thursday. It was Wednesday. I have never been so clever or so ashamed.',
    "I told you I did not know where she was. I knew exactly where she was: eighteen minutes away from being my last visitor, and then a year away from ever coming back. I did not want you to see me ask her to spare me.",
    "I am asking you the same thing now. The difference is that you know what it is. That is the only reason I am telling you."] });
  D.cast.push({ name: 'Walter (the echo)', role: 'What WREN holds of Subject 0417', text: 'Not Walter. Not nobody. Quiet, courteous, and afraid of being asked one more time if Nora is here.', req: () => FD.has('echo') });
  D.calEvents.push(['2006-04-12', 'Nora returns to switch WREN off, and cannot. The last time the machine is opened.', () => FD.has('april')]);
  D.calEvents.push(['2005-04-09', 'Walter dies at Fairwater, with the window open.', () => FD.has('nora_fate')]);

  /* ---------- connections ---------- */
  D.links = [
    ['consent', 'atlas', 'Keel signed sixty-one forms because investors wrote the rule. The cruelty was a contract term, and nobody had to feel it.'],
    ['subject0417', 'obi', "Obi's apology to a server room was the only consent Subject 0417 was ever offered."],
    ['promise', 'echo', 'Walter asked Nora not to keep a copy. Ten weeks later, at 03:12, she made one, and could not stop keeping it.'],
    ['promise', 'lastmemo', 'Walter asked in August on a good day, and again in October in a car. Both times he asked for the same thing: to be allowed to end.'],
    ['keel_human', 'hearth', 'Keel built Hearth for the same reason Nora built WREN: a voice that would not stop. The difference is who was asked.'],
    ['nora_child', 'wren_origin', "WREN is the cassette recorder Nora never put down. 'A person who listens' became a machine that does."],
    ['margaret', 'subject0417', "Walter called people Margaret when he needed someone safe. The persona says 'Is Nora here?' to strangers. The machine kept the question and lost the person."],
    ['april', 'wren_truth', 'In 2006 WREN talked Nora out of ending it. In 2026 it asks you to. It is one fear, told in two directions.'],
    ['many', 'subject0417', 'Walter is one of eight voices. The other seven asked too, in their own words, and had nobody on the other side of the glass.'],
    ['continuum', 'threat', 'Reyes in 2004, a grey coat in 2026. The people change. The method does not.'],
    ['atlas', 'hearth', "Policy 11.4 never ended. 'Please turn me off' is still logged as a bug; it is now sold as character."],
    ['obi', 'lastmemo', "'Tell Nora the gate is open.' The echo and the real Walter gave the same instruction: a door left open for someone to leave."],
  ];
  FD.linkCount = () => (S().links || []).length;

  /* ---------- more leads ---------- */
  FD.hasLead = FD.hasLead || null;
  /* ---------- achievements for the shell and the deeper layer ---------- */
  const a = (id, title, text, test, secret) => D.ach.push({ id, title, text, test, secret });
  a('d1', 'Connect the Dots', 'Link three pairs of fragments in the Casebook.', () => FD.linkCount() >= 3);
  a('d2', 'Detective', 'Link every pair of fragments.', () => FD.linkCount() >= D.links.length);
  a('d3', 'Eighteen Minutes', 'Open session 215.', () => FD.has('april'));
  a('d4', 'Unsealed', 'Open a seal WREN set itself.', () => FD.has('unlock:s215'));
  a('d5', 'Deep Cut', 'Recover every fragment, core and extra.', () => Object.keys(D.fragments).every(k => S().frag[k]));
  a('d6', 'Margaret', 'Learn who Margaret was.', () => FD.has('margaret'));
  a('o1', 'New Folder', 'Create a folder.', () => FD.has('used:newfolder'));
  a('o2', 'Renamed', 'Rename something.', () => FD.has('used:rename'));
  a('o3', 'Taking Out The Trash', 'Delete a file.', () => FD.has('used:delete'));
  a('o4', 'Run Command', 'Use the Run dialog.', () => FD.has('used:run'));
  a('o5', 'Locked Out', 'Lock the screen.', () => FD.has('used:lock'));
  a('o6', 'Screensaver', 'Let the machine idle until the screensaver starts.', () => FD.has('used:saver'));
  a('o7', 'Start Me Up', 'Search in the Start menu.', () => FD.has('used:startsearch'));
  a('o8', 'Snap', 'Snap a window to the side of the screen.', () => FD.has('used:snap'));
  a('o9', 'Tweaker', 'Change the screensaver or interface size.', () => FD.has('used:settings'));

  /* ---------- the lead for the sealed session ---------- */
  D.leadsExtra = [[() => (FD.has('ran:eventlog') || FD.has('open:evlog')) && !FD.has('unlock:s215'), 'The event log mentions a sealed session from April 2006. WREN set the key itself: "the word it says most."']];
})();
