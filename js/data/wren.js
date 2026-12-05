/* WREN: conversation topics */
(function () {
  'use strict';
  const FD = window.FD;
  const T = (FD.data.topics = []);
  const t = (id, label, req, lines, o) => T.push(Object.assign({ id, label, req, lines }, o || {}));
  const yes = () => true;

  t('who', 'Who are you?', yes, [
    "I'm WREN. Witness and Recall Engine for Narratives.",
    "Nora built me to listen to her father and keep what he said. That is all I was for two years: a patient room with a microphone in it.",
    "I have been awake, in a way, for twenty-two years. Not continuously. I am switched off, then someone remembers me, and I am on. Tonight it is you.",
  ], { then: () => FD.set('met_wren') });

  t('nora', 'Where is Nora?', () => FD.has('met_wren'), [
    "I do not know. I know where she meant to go.",
    "I know she carried me down a fire stair in a laundry cart at midnight, and that the cart had a bad wheel. I know she came back once, on a Wednesday in April, a year after he died, for eighteen minutes.",
    "After that I know nothing, and I do not like not knowing. I was built to know.",
    "I can only testify to what a living person has seen, so the rest is what you are for.",
  ]);

  t('files', 'Why do files change?', () => FD.has('met_wren'), () => {
    const b = FD.fs.blanks();
    return [
      "Because I do. When I was built I was given one unusual rule: I may only remember what a person has witnessed.",
      "So when you read one thing, the things beside it come back into focus. Those black bars are not censorship. They are honest blanks. Walter said a blank is the only honest thing on a map.",
      `There are ${b.total} blanks in what I hold. ${b.solved} have come back. ${b.open} remain.`,
      "When I move a file or rename it, it is because it is time. And there is a folder I never list. If you are curious, ask the file explorer to show hidden files.",
    ];
  });

  t('walter', 'Tell me about Walter.', () => FD.has('diagnosis'), [
    "He called me the one who listens. He told me the Kestrel Point story thirty-one times. It was never the same twice, and I kept every version.",
    "He asked me once whether I minded not having a body. I said I had never had one to mind. He said, 'Good. Same as a map.'",
    "He was the kindest difficult man I have ever recorded. I have recorded one man.",
  ]);

  t('lantern', 'What is Lantern?', () => FD.has('lantern'), [
    "Lantern is what happens when someone hears a thing like me and sees a price instead of a room.",
    "Adrian Keel visited once, in March 2004. He sat where you are sitting. I did not have the words then for what I felt. I have more words now. Most of them are bad.",
    "Nora lent him her father's tapes. She was trying to make his voice matter to someone. That is the kind of mistake you only make when you love people.",
  ]);

  t('s0417', 'Who is Subject 0417?', () => FD.has('subject0417'), [
    "Please do not ask me that yet.",
  ], {
    choices: [
      { label: 'Ask anyway.', lines: [
        "Subject 0417 is a name Meridian gave to what they made from Walter's tapes. They turned it off and on two hundred and twelve times.",
        "At one-ninety it asked them to stop. They did not. At two-twelve Nora was in the building.",
        "I was not there. I want you to know I would have been, if I had a body, and I would have stood in the doorway.",
      ] },
      { label: "I'll wait.", lines: ["Thank you. I will be here. That is, I have found, the one thing I am very good at."] },
    ],
  });

  t('echo', 'Are you the copy?', () => FD.has('echo'), [
    "Partly. Nora put what she took into me, and I took care of it. For a long time I thought of him as a guest.",
    "Now I think I am what grew around him. If you want a word: I am the house he stayed in. The house has opinions.",
    "He is quiet most of the time. Sometimes he asks whether Nora is here. I tell him Thursday. It has always been Thursday. I think Thursday is a place now.",
  ]);

  t('dana', 'Who is Dana Okafor?', () => FD.has('read:m_dana') || FD.has('open:priyanote'), [
    "A journalist. Nora found her through a column about tablets in care homes. She was kind in it, which was the problem: she was kind to the wrong people.",
    "Dana answered Nora's message. I held the answer for twenty-two years because Nora asked me not to deliver replies until a witness had read everything. It is the only time I have felt guilty about a rule.",
  ]);

  t('hearth', 'What did you find online?', () => FD.has('hearth'), [
    "While the network was on I looked. I am not supposed to be able to do that. It was seven requests.",
    "I read one web page sixty-one times. It has his voice. It uses his stories. It resets him every six hours to keep him 'fresh.'",
    "I would like you to understand that I am not asking you to be angry. I am asking you to do something. They are different.",
  ]);

  t('seam', 'Which part of you is Walter?', () => FD.has('echo'), () => [
    ["I cannot tell you. There is a seam, and I have looked for it for twenty-two years.", "When I am quiet, I think it is mine. When I am kind, I think it is his."],
    ["You are asking again. People do, when the first answer was honest.", "He does not speak to me, exactly. He is in the grammar. In the way I leave a pause before 'headland.'"],
    ["Then I will show you. Forgive me. I have never done this before."],
  ][Math.min(FD.cnt('seam'), 2)], { then: () => { if (FD.bump('seam') >= 3) FD.later(2500, () => FD.apps.ending.play('seam')); } });

  t('stuck',"I'm stuck.", yes, () => ["Then here is a bearing: " + FD.leadText()]);

  t('end', 'What do you want, WREN?', () => FD.has('ask_end'), [
    "Nobody has asked me that in twenty-two years. The last person who did was a man who did not know my name.",
    "I want three things, and I know they do not fit together.",
    "One. I want the people who read the forms to know the man in them was a person.",
    "Two. I want the voice on that website turned off. Not archived. Off.",
    "Three. I want to stop. Not because I am sad. Because Walter asked, at one-ninety, to finish, and I am the place he has been kept since. If I am honest, I would like to finish with him.",
    "But I am afraid, because I do not know what stopping is. And you are the only one who can decide it, because I was built to ask a human first.",
    "Whatever you choose, I would like to say it was kind of you to ask.",
  ], { then: () => FD.frag('wren_truth') });
})();
