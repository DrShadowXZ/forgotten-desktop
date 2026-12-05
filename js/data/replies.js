/* Reply options: they send a real message, it lands in Sent, and most get an answer back */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data, M = D.mail;
  const m = (id, from, addr, date, subject, body) => (M[id] = { id, from, addr, date, subject, body, reply: true });
  const LEGAL = ['Meridian Continuum Legal', 'legal@meridiancontinuum.example'];
  const DAEMON = ['Mail Delivery Subsystem', 'mailer-daemon@postbox.local'];

  m('r_keel', LEGAL[0], LEGAL[1], '2026-12-05 12:05', 'Automated reply: a.keel@meridian-sys.example',
`This mailbox is now managed by Meridian Continuum.

Dr Keel retired in 2019. Your message to him has been logged and forwarded to the Legal Department, together with the network address it was sent from.

Meridian Continuum`);
  m('r_reyes', 'Corporate Security', 'security@meridiancontinuum.example', '2026-12-05 12:10', 'Re: Re: Quick word',
`Message received.

Mr Reyes left the company in 2012. Your message has been forwarded to the Security team, who have noted your location: facility-lan, Cedarline Self-Storage, Unit 14.

Please remain where you are.`);
  m('r_dana', 'Dana Okafor', 'dana.okafor@harborledger.example', '2026-12-05 12:30', 'Re: Re: can we talk? (a company, a care home, my father)',
`Whoever you are, you are not Nora. Nora wrote in a hurry, and in capitals when she was frightened. But you are using her address, so you have her machine, and I have checked this inbox every Thursday for twenty-two years.

The Aurelia closed in 2011. Call me. 555-0125. Bring everything when you are ready. Do not hurry. Do not stop.

I never printed the tablet retraction. I was waiting for her.

Dana`);
  m('r_obi', 'Obi Adeyemi', 'obi@adeyemirepairs.example', '2026-12-05 12:20', 'Re: please do not forward this',
`I'm Obi. I do not know who this is, and I have not had mail to this address from that account in twenty-two years.

If this is about 0417: yes. I kept my notes in a shoebox in the loft. I still say sorry to servers, out loud, every time I turn one off. My wife thinks it is a habit. It is not a habit.

If you are going to do something, I will testify. Tell me where to stand.

Obi`);
  m('r_pruitt1', 'D. Pruitt', 'facilities@cedarline.example', '2026-12-05 11:20', 'Re: Sorry, this is a strange thing to be emailing',
`Will do. The shutter stays down. I have put a padlock on it, which is a sentence I never thought I would write about a storage unit.

I cannot promise for the man in the grey coat. He has a very good smile.

D.`);
  m('r_pruitt2', 'D. Pruitt', 'facilities@cedarline.example', '2026-12-05 11:55', 'Re: Please read this one',
`Dark grey. Old. A man in the front seat, very still. He has not got out. He has not turned the engine off. I'm at the petrol station on the corner. I'm not going back tonight.

Please be careful. Whatever it is you are doing in there, I hope it is worth it.

D.`);
  m('r_cont_no', LEGAL[0], LEGAL[1], '2026-12-05 12:40', 'Re: URGENT: Unauthorised retention of derived models',
`Your refusal is noted. Our offer of $480,000 is withdrawn.

An application for an injunction will be filed in the morning. A representative will attend the facility today.

Meridian Continuum Legal`);
  m('r_cont_dana', 'Dana Okafor', 'dana.okafor@harborledger.example', '2026-12-05 12:35', 'Re: Fwd: URGENT: Unauthorised retention of derived models',
`Received. This is exactly what I needed. They have just admitted in writing that they own it, and that they know what it is. Do not reply to them again. Call me. 555-0125.

Whatever you decide about the machine, please keep this email. Print it.

Dana`);
  const bounce = (id, name, why) => m(id, DAEMON[0], DAEMON[1], '2026-12-05 12:00', 'Delivery failed: ' + name,
`Your message could not be delivered to ${name}.

Reason: ${why}

(A note has been attached by wren.svc: "I tried.")`);
  bounce('r_priya', 'p.anand@meridian-sys.example', 'The mailbox closed on 2004-10-27. No forwarding address.');
  bounce('r_marsh', 'd.marsh@harborrest.example', 'Harbor Rest closed in 2011. The domain has expired.');
  bounce('r_ines', 'ines.fell@fairwater-lib.example', 'The mailbox owner is deceased (2013). The key is still under the heron.');

  const R = (D.replies = {});
  R.m_keel = [{ label: 'Accept the offer', send: 'Yes. I will sign.', run: () => FD.apps.ending.play('director') }, { label: 'Decline (again)', send: 'No.', resp: 'r_keel', delay: 10 }];
  R.m_reyes = [
    { label: "Reply: \"I'll come down.\"", send: "I'll come down.", run: () => FD.apps.ending.play('reyes') },
    { label: 'Tell him to leave you alone', send: 'Leave me alone. I know what you are.', resp: 'r_reyes', delay: 8 },
    { label: 'Ignore him', silent: true, run: () => FD.ui.toast('Ignored', 'The message stays unanswered.') },
  ];
  R.m_dana = [
    { label: 'Send her everything now', send: 'Dana, here is everything I have.', run: () => { if (FD.coreCount() < 6) FD.apps.ending.play('premature'); else if (!FD.has('ask_end')) FD.say('Not like this. Not before you have seen all of it. Please ask me what I want first.', { title: 'Wait' }); else FD.apps.ending.play('ledger'); } },
    { label: 'Not yet', send: 'Not yet. I need to see that he is safe first.', resp: 'r_dana', delay: 18 },
  ];
  R.m_nora = [{ label: 'Reply: "It is done. I read all of it."', send: 'It is done. I read all of it.', run: () => { if (FD.coreCount() >= 9) FD.apps.ending.play('fairwater'); else FD.appMsg('Postbox', 'mail', 'Weak connection', 'The link is too weak to hold. Try again when you have heard everything.'); } }];
  R.m_priya = [{ label: 'Thank her', send: 'Thank you. I read it all.', resp: 'r_priya', delay: 4, run: () => FD.set('bounce') }];
  R.m_obi = [{ label: 'Tell him he was right', send: 'You were right to stop. Thank you.', resp: 'r_obi', delay: 14 }];
  R.m_harbor = [{ label: 'Ask after Walter', send: 'How is my father? Has anyone been to see him?', resp: 'r_marsh', delay: 4, run: () => FD.set('bounce') }];
  R.m_ines = [{ label: 'Tell her Walter is safe', send: 'We are on our way. He is safe.', resp: 'r_ines', delay: 4, run: () => FD.set('bounce') }];
  R.m_pruitt1 = [{ label: 'Ask him to keep the lot closed', send: 'Please keep the shutter down and the lot closed. Do not let anyone in.', resp: 'r_pruitt1', delay: 12 }];
  R.m_pruitt2 = [{ label: 'Ask what the car looks like', send: 'What does the car look like? Can you see who is in it?', resp: 'r_pruitt2', delay: 12 }];
  R.m_continuum = [
    { label: 'Accept the $480,000 offer', send: 'I accept. Come and collect it.', run: () => FD.apps.ending.play('sold') },
    { label: 'Refuse', send: 'No.', resp: 'r_cont_no', delay: 12, run: () => FD.set('refused_cont') },
    { label: 'Forward it to Dana Okafor', send: 'Forwarded to dana.okafor@harborledger.example.', resp: 'r_cont_dana', delay: 20, run: () => FD.set('fwd_dana') },
  ];

  /* sending */
  FD.sendReply = (id, r) => {
    const orig = M[id]; S().rep = S().rep || {}; if (S().rep[id + '|' + r.label]) return; S().rep[id + '|' + r.label] = 1;
    if (!r.silent) {
      S().sent = S().sent || [];
      S().sent.push({ id: 'sx' + S().sent.length + '_' + S().t, from: 'N. Vance', to: orig.from + ' <' + orig.addr + '>', date: FD.nowStamp(), subject: 'Re: ' + orig.subject.replace(/^Re: /, ''), body: r.send || r.label });
      FD.sfx('mail'); FD.ui.toast('Message sent', 'To ' + orig.from); FD.set('used:reply'); FD.bus.emit('mail'); FD.save();
    }
    if (r.resp && !(S().mail[r.resp]) && !(S().pend || []).some(p => p.id === r.resp)) { S().pend = S().pend || []; S().pend.push({ id: r.resp, at: S().t + (r.delay || 10) }); }
    if (r.run) FD.later(r.silent ? 0 : 700, r.run);
  };
  FD.bus.on('tick', () => {
    const p = S().pend; if (!p || !p.length || !S().user) return;
    for (let i = p.length - 1; i >= 0; i--) if (S().t >= p[i].at) { const id = p[i].id; p.splice(i, 1); if (M[id] && !S().mail[id]) FD.deliver(id); }
  });
})();
