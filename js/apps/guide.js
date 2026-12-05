/* Guide: how to play, a checklist that ticks itself, and graded hints */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state;
  FD.fs.nodes.g_guide = { id: 'g_guide', parent: 'g_desk', name: 'How to Play', type: 'exe', app: 'guide', ico: 'help', sort: 0, m: '2026-12-05 08:13', hist: [['2026-12-05 08:13', 'WREN', 'Written for strangers']] };
  FD.fs.nodes.app_guide = { id: 'app_guide', parent: 'desk', name: 'How to Play', type: 'exe', app: 'guide', ico: 'help', sort: 0, m: '2026-12-05 08:13', hist: [['2026-12-05 08:13', 'WREN', 'Written for strangers']] };

  FD.data.howto = `<h3>The idea</h3><p>You have bought a storage unit and found an old computer that is still running. Its owner, <b>Nora Vance</b>, vanished in 2004. Her computer has a listening program called <b>WREN</b>. Your job is to read everything, piece together what happened, and then decide what to do with the truth.</p>
  <p>There is <b>no game over</b>. You cannot lose your progress by exploring. The goal is to recover 10 story fragments, then answer WREN's question at the end.</p>
  <h3>How to use the computer</h3><ul><li><b>Double-click</b> icons and files to open them. Right-click for menus.</li><li>Drag windows by their title bar. Resize from the bottom-right corner.</li><li>The <b>Start</b> menu lists every program. The <b>clock</b> in the corner opens a calendar.</li><li><b>F1</b> opens this guide any time.</li></ul>
  <h3>Where to begin</h3><ol><li>Log in as <b>Guest</b>. Read the receipt. Look at the drawing.</li><li>Work out Nora's password (a flower).</li><li>Read her journal, then open Postbox.</li></ol>`;

  const QUESTS = [
    ['Look at the drawing taped to the monitor', () => FD.has('seen:drawing')],
    ['Log in as N. Vance', () => FD.has('login_nvance')],
    ['Read a journal entry', () => FD.has('open:j_1018') || FD.has('open:j_1019')],
    ['Read an email in Postbox', () => Object.keys(S().flags).some(k => k.startsWith('read:'))],
    ['Ask WREN a question', () => FD.has('met_wren')],
    ['Play a voice recording', () => Object.keys(S().flags).some(k => k.startsWith('open:w_'))],
    ['Open the vault', () => FD.has('unlock:vault')],
    ['Find your first fragment (Casebook)', () => FD.fragCount() >= 1],
    ['Check a file\'s History tab', () => FD.has('used:history')],
    ['Open the Clock and click a calendar day', () => FD.has('used:calendar')],
    ['Find 5 fragments', () => FD.fragCount() >= 5],
    ['Find all 10 core fragments', () => FD.coreCount() >= 10],
    ['Reach an ending', () => FD.endings().length >= 1],
  ];
  FD.quests = QUESTS;

  const HINTS = [
    ['Nora\'s password', 'Look at the drawing in Gallery, and the note in the receipt. The login screen hint says the flowers were by the gate.', 'The flowers are tall, purple and bell-shaped. The plant is Digitalis purpurea, known by a common name that ends in "-glove".', 'The password is  foxglove'],
    ['The sealed vault', 'Priya\'s email says the key is in her voicemail. Voicemails are in the Voice folder, or attached to her email.', 'Play the voicemail in Soundbox. It plays seven phone-keypad tones. Phone keys have letters on them. The Phone app shows which.', 'The tones are 5-2-6-8-3-7-6, which spells LANTERN. Type lantern or 5268376.'],
    ['Tape 214 is sealed', 'Nora left a label in Documents > Walter.', 'The label says Walter wrote his birthday the way a surveyor does: day.month.year in two digits. His date of birth is in the consent forms inside the vault, or in the Desktop folder "what_i_kept".', 'He was born 11 March 1931. The key is 11.03.31 (or 110331).'],
    ['What happened at 03:12?', 'The Console has an eventlog command. The journal entry for October 27 is also very relevant.', 'Read the October 27 journal slowly. Parts of it appear after you have read other things. Subject lookups on the staff portal also mention it.', 'Nora copied the last stable state of Subject 0417 into WREN. That is the "echo".'],
    ['What is Hearth?', 'After you find the echo, WREN adds a bookmark in Wayfinder.', 'The Network service must be running (System > Services). Open the bookmark called "Look at this".', 'Hearth sells Walter\'s voice. The page is live. Visit it to get the fragment.'],
    ['Nothing new is happening', 'Open the Casebook > Leads tab, or ask WREN "I\'m stuck."', 'Check the Recycle Bin, the Downloads folder, and tick "Show hidden" in My Files. Search with the box in My Files, or use grep in the Console.', 'Fragments missing? Casebook > Fragments gives a clue for each grey card.'],
    ['How do I reach the ending?', 'You need fragments from the tape, the delayed email, and the Hearth page. Then WREN will bring it up.', 'Ask WREN: "What do you want, WREN?" once it appears. That starts the finale.', 'After the finale, a dialog offers many choices. Only one needs all 10 core fragments. Casebook > Endings tells you how to find the others.'],
    ['A suspicious file', 'Not everything in Downloads is a document. Keel\'s email has an attachment you can run.', 'Open its Properties > History tab, or use  scan agreement_viewer.exe  in the Console. Unsigned programs are not harmless.', 'It is Meridian\'s recall payload. If you run it, the machine gets worse. Cure: Console  antivirus, or System > Processes > End task on svchost32.exe.'],
    ['Phone numbers', 'The Phone app has Recents and Contacts that fill in as you learn things.', 'One number rings out until you have found nearly everything.', 'Call Aunt Ines (Fairwater) once you have 9 or more core fragments.'],
  ];

  FD.apps.guide = {
    open(tab) {
      FD.wm.open({
        app: 'guide', key: 'guide', title: 'How to Play', icon: 'help', w: 600, h: 520,
        render(w) {
          FD.set('used:guide'); let cur = tab || 'start'; const shown = {};
          const draw = () => {
            let h = `<div class="gd"><div class="ptabs">${['start:Start here', 'list:Checklist', 'apps:Programs', 'tips:Tips', 'help:Stuck?', 'end:Endings'].map(x => { const [k, l] = x.split(':'); return `<button class="${cur === k ? 'on' : ''}" data-t="${k}">${l}</button>`; }).join('')}</div><div class="pbody gdb">`;
            if (cur === 'start') h += FD.data.howto;
            else if (cur === 'list') {
              const done = QUESTS.filter(q => q[1]()).length; h += `<p><b>${done} / ${QUESTS.length}</b> done. These tick themselves as you play.</p>`;
              QUESTS.forEach(q => { const ok = q[1](); h += `<div class="qrow ${ok ? 'ok' : ''}"><span>${ok ? '&#10003;' : '&#9675;'}</span>${FD.esc(q[0])}</div>`; });
            } else if (cur === 'apps') {
              h += `<table class="ptab">${[
                ['My Files', 'Browse folders. Search names and contents. "Show hidden" reveals secret folders. Right-click for Properties; the History tab shows every change.'],
                ['Postbox', 'Email. Some messages arrive late. Some have attachments and a Reply row.'],
                ['WREN', 'The program that talks. Pick questions from the side. "I\'m stuck" gives a hint.'],
                ['Wayfinder', 'An offline browser. Pages are cached copies. The staff portal has a Subject lookup.'],
                ['Gallery', 'Photos. Zoom in for small writing. Captions change as you learn things.'],
                ['Soundbox', 'Voice recordings. Press Play and read the transcript. Some are sealed.'],
                ['Console', 'Command line: ls, cd, cat, decrypt, grep, eventlog, wren. Type help.'],
                ['System', 'Processes, services you can stop and start, the event log, disk and settings.'],
                ['Phone', 'Recents, contacts, a keypad that spells words, and numbers you can dial.'],
                ['Clock', 'The clock, a calendar of discovered events, Nora\'s reminders, and a timer.'],
                ['Calculator', 'A calculator with Nora\'s old calculations on the tape.'],
                ['Pastimes', 'Three small games: Survey, Keypad, Fill the Blank.'],
                ['Scratchpad', 'Your own notes. They are saved automatically.'],
                ['Casebook', 'Your investigation: fragments, people, leads, achievements and endings. Book icon in the corner.'],
                ['The desktop itself', 'Start menu with search, recent files and places. Run (Alt+R). Lock (Alt+L). Task Manager (Ctrl+Shift+Esc). Alt+W cycles windows. Drag a window to a screen edge to snap it. Right-click everywhere. The tray has network, volume and power. Create, rename and delete files (deleted files go to the Recycle Bin).'],
                ['Casebook: Connections', 'Pick two fragments you think belong together. Twelve connections are hidden in the story.'],
              ].map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</table>`;
            } else if (cur === 'tips') {
              h += `<ul class="tips"><li><b>Black bars</b> in documents are "honest blanks". Read other files and they fill themselves in.</li><li>Files can <b>change while you read</b>. A yellow note appears.</li><li>Anything you can <b>double-click</b> is probably worth it. Things in the Recycle Bin need <b>Restore</b> first.</li><li>Locked things show a <b>padlock</b>. The prompt gives a hint after two wrong tries, and a stronger one after four.</li><li>The <b>Phone</b> shows the letters on each key. The <b>Calendar</b> highlights days you have uncovered.</li><li>Some choices are <b>irreversible</b>: endings. After an ending you can keep exploring.</li><li>The game uses your <b>real time</b>: events and messages arrive as minutes pass.</li><li>Use the <b>monitor controls</b> under the screen: Brightness, Contrast, Volume, Degauss (shake the picture), and the Power button (pauses the game).</li><li>Programs appear on the desktop as you progress. System > Settings can show them all at once, and has comfort options: reduce motion, high contrast, horror intensity.</li><li>Your progress is saved in this browser. System > Settings can export and import it, or erase it.</li></ul>`;
            } else if (cur === 'help') {
              h += '<p class="dim">Each puzzle has three levels. Click to reveal one at a time. Spoilers!</p>';
              HINTS.concat(FD.data.moreHints || []).forEach((p, i) => { h += `<div class="fc got"><b>${FD.esc(p[0])}</b>`; for (let l = 1; l <= 3; l++) { const k = i + ':' + l; h += shown[k] ? `<p>${FD.esc(p[l])}</p>` : (l === 1 || shown[i + ':' + (l - 1)]) ? `<button data-h="${k}" class="btn" style="margin:4px 4px 0 0">${['Nudge', 'Hint', 'Answer'][l - 1]}</button>` : ''; } h += '</div>'; });
            } else {
              h += `<p>There are <b>${FD.nEnd()} endings</b>. ${Object.values(FD.data.endings).filter(e => e.horror).length} of them are horror. You will not be punished for finding one; each is recorded and counted.</p><ul class="tips"><li><b>Main endings</b> come from the final dialog after WREN asks what it wants.</li><li><b>Hidden endings</b> come from doing unusual things: replying to certain emails, using the Console, stopping services, or staying too long. The <b>Casebook > Endings</b> tab gives a hint for each one you have not found.</li><li>There are <b>${FD.data.ach.length} achievements</b>. Some are secret.</li><li>The best ending needs all 10 core fragments.</li></ul>`;
            }
            w.body.innerHTML = h + '</div></div>';
            w.body.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { cur = b.dataset.t; draw(); });
            w.body.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { shown[b.dataset.h] = 1; FD.set('used:hint'); draw(); });
          };
          draw(); const off = FD.bus.on('change', () => { if (w.el.isConnected && cur === 'list') draw(); }); w.on('close', () => off());
        },
      });
    },
  };
})();
