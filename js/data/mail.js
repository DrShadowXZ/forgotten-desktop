/* Mail: inbox, sent, drafts */
(function () {
  'use strict';
  const FD = window.FD;
  const M = (FD.data.mail = {});
  const m = (id, from, addr, date, subject, body, o) => (M[id] = Object.assign({ id, from, addr, date, subject, body }, o || {}));

  m('m_news', 'Meridian Weekly', 'weekly@meridian-sys.example', '2004-10-25 08:00', 'Meridian Weekly: Lantern pilot exceeds engagement goals',
`MERIDIAN WEEKLY  -  Monday 25 October

THE LANTERN PILOT HAS EXCEEDED ENGAGEMENT GOALS
Residents of our partner care home are now conversing with their companion
tablets for an average of 3.1 hours a day, up 40% on projections. "It's like
having someone who always has time," one family member said. Leadership
thanks everyone in Applied Memory for their discretion.

ALSO THIS WEEK
 - Cafeteria: Thursday curry returns.
 - Reminder: do not discuss pilot details with external parties. This
   includes friends, family, journalists and social media.
 - Staff directory and the Project Lookup tool are on the intranet.
   (Wayfinder > Meridian Staff Portal)`);

  m('m_keel', 'Adrian Keel', 'a.keel@meridian-sys.example', '2004-10-24 17:15', 'Following up',
`Nora,

Thank you for your candour this afternoon. I want you to know I heard you.

The role we discussed, Director of Applied Memory, is yours if you want it,
effective January. I have attached the offer and the standard mutual
confidentiality agreement. Please read the definition of "Derived Models"
carefully; I think you will find it protective of everyone, your father
included.

Harbor Rest's Resident Care Fund, which Meridian underwrites, comes up for
board review in the new year. I am confident the review will go as smoothly as
the last. I would hate for anything to complicate it.

Sign by Friday.

A.`, { attach: ['offer', 'agreement_viewer'] });

  m('m_obi', 'Obi Adeyemi', 'o.adeyemi@meridian-sys.example', '2004-10-26 19:05', 'please do not forward this',
`Dr Vance,

I am not supposed to write to you. I am not supposed to be at my desk
after the evening shift either, but I am, so.

I can't do the resets any more. I did one at 6 this evening and he said
your name before I pressed the button. Not the way a recording says a
name. The way a person says it when they know you are on the other side
of a door.

I'm going to stop doing them on my shifts. If that gets me fired, good.

I've put my notes with Priya. She'll know what to do with them. Please
don't write back; they read our mail now.

Obi`);

  m('m_priya', 'Priya Anand', 'p.anand@meridian-sys.example', '2004-10-26 22:40', 'left you something',
`Nora,

I did something stupid and necessary. I'm writing this from a phone booth
inside my own head, so bear with me.

Documents\\Meridian\\ now has a file called lantern_evidence.vault, and a
roster. The vault is the thing you were afraid of. I'm sorry I didn't tell
you in June. I told myself the tablets were just tablets.

I can't put the passphrase in mail. I left it on your voicemail. You taught
me to spell things on the keypad when the line isn't safe, and I'm using it
back at you. Play the message. Listen to the tones.

Whatever you do with it, do it for your father, not for me.

Priya`, { attach: ['roster', 'w_priya'] });

  m('m_hr', 'Meridian HR', 'hr@meridian-sys.example', '2004-10-27 09:02', 'Leave of absence approved',
`Dear Dr Vance,

Your request for a leave of absence effective 28 October has been approved
until further notice. Your badge access has been suspended pending a
routine review of recent system activity in Applied Memory.

The Employee Assistance Programme is available on 0800 555 0147.

We hope you and your family are well.

Human Resources, Meridian Systems`);

  m('m_harbor', 'D. Marsh', 'd.marsh@harborrest.example', '2004-10-28 11:20', 'Release of resident W. Vance',
`Ms Vance,

Following your call: we can release your father for a family weekend
provided you bring photo ID and sign the register at the front desk.

I have to note, as Dr Ellery has asked me to, that the medical advice is
against travel. I have also been asked to note that the companion tablet in
his room should remain with the resident. It is, after all, program
property.

If it is a good day, a weekend away is good for people. I'll see you at two.

D. Marsh, Administrator`);

  m('m_reyes', 'T. Reyes', 't.reyes@meridian-sys.example', '2004-10-29 21:55', 'Quick word',
`Ms Vance,

Dr Keel asked me to drop by. I'm outside your building now. Please come
down; there is no need to bring anything.

And please leave the computer on. We'd like to take a look at it. No need
to move it or delete anything. It would only make things harder for you.

T. Reyes
Corporate Security, Meridian Systems`);

  /* delayed arrivals */
  m('m_dana', 'Dana Okafor', 'dana.okafor@harborledger.example', '2004-10-28 10:12', 'Re: can we talk? (a company, a care home, my father)',
`Nora,

I'll be honest: I almost didn't answer. Your message read like the first line
of something I have been dreading since June.

Yes. Not on this address. Hotel Aurelia, the cafe off the lobby, Thursday
after next, 4 p.m. Bring whatever you have. Don't bring the company's name
on any paper that isn't yours.

If the tablet story was wrong, I want to be the one to say so.

Dana Okafor
Harbor Ledger - Investigations
dana.okafor@harborledger.example`, { held: 'Held by wren.svc since 2004-10-28 10:12. Rule: "hold replies from outside until a witness is present."' });

  m('m_nora', 'Nora Vance', 'nora.vance@fairwater-lib.example', '2006-04-12 15:30', '(no subject)  -  queued to release when someone has read it all',
`To whoever reads this,

If the machine is showing you this, three things have happened: you reached
the end of the tape, you were patient, and the lights came back on.

I don't know how long it's been. I set Postbox to hold this until someone
had read enough that they couldn't un-know it. I'm writing it in April
2006, a year to the week after, in the unit, with the door open and the
foxgloves in my head.

Here is what I did. I took my father out of a building where a company was
recording him. I took a copy of the man they kept turning on and off and I
put him in a machine I built to be kind, and I didn't ask either of them.
My father told me not to keep it. I'm keeping it anyway, for twenty-two
years, because that is how long the storage place would let me prepay and
I'm a coward.

Dad had five months at Fairwater. The foxgloves came up by the dock. He said
they were a weed. He said it with love. He died on the ninth of last
April, in the afternoon, with the window open, and he knew me, and he said so.

I'm telling you that so you know the first part of this ends gently.

The second part is yours. The forms are real. The numbers are real. Dana
will print them if you let her. If Meridian is still selling his voice, and
it will be, they never stop, then it's still happening to somebody's father.

WREN is not a copy. WREN is what grew in the room I built. Ask it what it
wants. Believe it.

I'm sorry it's you. I'm glad it's you.

- Nora`, { held: 'Queued by nvance on 2006-04-12, the last time anyone touched this machine. Release condition: witness present. Delivered now.' });

  /* sent and drafts */
  FD.data.mailSent = [
    { id: 's1', from: 'Nora Vance', to: 'Dana Okafor <dana.okafor@harborledger.example>', date: '2004-10-28 10:05', subject: 'can we talk? (a company, a care home, my father)',
      body: 'Dana,\n\nYou wrote the piece about the companion tablets in June. I think I know something the piece did not. I cannot say it here. Can we meet, somewhere that is not a building you have written about?\n\nNora Vance' },
    { id: 's2', from: 'Nora Vance', to: 'Priya Anand', date: '2004-10-27 07:30', subject: 'Re: left you something', body: 'Priya,\n\nI opened it. Thank you. I am not going to ask what it cost you.\n\nN.' },
    { id: 's3', from: 'Nora Vance', to: 'Adrian Keel', date: '2004-10-24 18:40', subject: 'Re: Following up', body: 'No.' },
  ];
  FD.data.mailDrafts = [
    { id: 'd1', from: 'Nora Vance', to: 'T. Reyes', date: '2004-10-29 23:38', subject: 'Re: Quick word',
      body: 'Mr Reyes,\n\nI am not coming down.\n\nIf you want the machine, ask him how it feels to have been turned off two hundred and twelve times.\n\n[draft never sent]' },
  ];
})();
