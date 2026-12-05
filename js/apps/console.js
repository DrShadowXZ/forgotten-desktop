/* Console */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, fs = FD.fs, N = fs.nodes;

  FD.apps.console = {
    open() {
      FD.wm.open({
        app: 'console', key: 'console', title: 'Console', icon: 'term', w: 680, h: 420, cls: 'conwin',
        render(w) {
          w.body.innerHTML = `<div class="con"><div class="cout"></div><div class="cin"><span class="cp"></span><input spellcheck="false" autocomplete="off"></div></div>`;
          const out = w.body.querySelector('.cout'), inp = w.body.querySelector('input'), cp = w.body.querySelector('.cp');
          let cwd = S().user === 'guest' ? 'guest' : 'nv', hist = [], hi = 0, pending = null;
          const print = (t, cls) => { const d = FD.el('div', cls || ''); d.textContent = t; out.appendChild(d); out.scrollTop = out.scrollHeight; };
          const prompt = () => { cp.textContent = fs.path(cwd).replace(/^C:\\/, 'C:\\') + '> '; };
          const find = name => { const k = name.toLowerCase().replace(/^\.\\/, ''); return fs.kids(cwd, { hidden: true }).find(n => n.name.toLowerCase() === k); };
          const cmds = {
            help() { print('Commands: help  ls [-a]  cd <folder|..>  cat <file>  open <file>  decrypt <file> <key>  grep <text>  scan [file]  update  quarantine <file>  antivirus  fan <max|auto>  restore  netstat  eventlog  ps  wren  whoami  date  clear'); },
            ls(a) { const all = a[0] === '-a'; const k = fs.kids(cwd, { hidden: all }); if (!k.length) print('(empty)'); k.forEach(n => print(`${fs.isContainer(n) ? '<DIR> ' : '      '} ${n.name}${n.lock && !S().unlocked[n.id] ? '   [locked]' : ''}`)); },
            cd(a) {
              const t = a.join(' '); if (!t) return print(fs.path(cwd));
              if (t === '..') { const p = N[cwd].parent; if (p && fs.canSee(fs.get(p))) cwd = p; return; }
              if (t === '\\' || t.toLowerCase() === 'c:\\') { cwd = 'c'; return; }
              const n = find(t);
              if (!n || !fs.isContainer(n)) return print('The system cannot find that folder.');
              if (n.type === 'vault' && !S().unlocked[n.id]) return print('That vault is locked. Try: decrypt ' + n.name + ' <key>');
              cwd = n.id === 'app_bin' ? 'bin' : n.id;
            },
            cat(a) {
              const n = find(a.join(' ')); if (!n) return print('File not found.');
              if (n.type !== 'txt' && n.type !== 'csv') return print('That is not a text file. Try: open ' + n.name);
              if (n.lock && !S().unlocked[n.id]) return print('Locked.');
              if (n.parent === 'bin') return print('Restore it first.');
              FD.set('open:' + n.id); if (S().opened[n.id] === undefined) S().opened[n.id] = S().t; S().openCount[n.id] = (S().openCount[n.id] || 0) + 1;
              print(fs.render(fs.text(n), false).plain);
            },
            open(a) { const n = find(a.join(' ')); if (!n) return print('File not found.'); FD.open(n.id); },
            decrypt(a) {
              if (a.length < 2) return print('usage: decrypt <file> <key>');
              const key = a.pop(), n = find(a.join(' ')); if (!n) return print('File not found.'); if (!n.lock) return print('That is not encrypted.');
              if (S().unlocked[n.id]) return print('Already unlocked.');
              const r = fs.tryUnlock(n.id, key); print(r === true ? 'Decrypted: ' + n.name : (r.err + (r.hint ? '  Hint: ' + r.hint : '')), r === true ? 'ok' : 'bad');
            },
            eventlog() { print(fs.eventlogText()); FD.set('ran:eventlog'); },
            ps() { print('halcyon.shell  wren.svc  listener.sys' + FD.wm.list().filter(x => !x.dialog).map(x => '  ' + x.app + '.exe').join('')); },
            wren() { const b = fs.blanks(); print(`wren.svc: listening. witnesses: 1 (you). honest blanks: ${b.open} of ${b.total} remain. next_visitor: ${S().user}.`); },
            whoami() { print(S().user === 'guest' ? 'guest' : 'nvance (N. Vance)  [you are not N. Vance]'); },
            date() { print(FD.date().toUTCString().replace('GMT', '(the machine believes this)')); },
            clear() { out.innerHTML = ''; },
            scan(a) {
              const t = a.join(' ');
              if (!t) { print('Scanning memory ...'); if (FD.infStage()) { print('THREAT: ' + FD.infName() + '  (Lantern.Recall, mutation ' + (S().inf.mut || 0) + ')', 'bad'); print(S().inf.upd ? 'Signatures are current. Run: antivirus' : 'Signatures are from 2004 and cannot see this version. Run: update (needs the network), then antivirus.', 'ok'); } else print('No active threats. Scan a file: scan <file>'); return; }
              const n = find(t); if (!n) return print('File not found.');
              if (n.id === 'agreement_viewer') { FD.set('scanned:agreement'); print('THREAT: Lantern.Recall (Meridian remote reset payload). Unsigned. Beacon: waiting for a user to run it.', 'bad'); print('Remove it with: quarantine agreement_viewer.exe', 'ok'); } else print(n.name + ': clean.');
            },
            update() { if (!FD.infStage()) return print('Signatures are up to date.'); if (!FD.svcOn('net')) return print('The network is disconnected. Updates need the network. (Reconnect, update, then disconnect again.)', 'bad'); S().inf.upd = 1; FD.set('virus:updated'); print('Downloading signatures ... Lantern.Recall (all known mutations) added. Done.', 'ok'); },
            quarantine(a) { const n = find(a.join(' ')); if (!n) return print('File not found.'); if (n.id !== 'agreement_viewer') return print('Nothing to quarantine: ' + n.name + ' is clean.'); FD.set('quarantined'); if (FD.infStage()) print('Dropper removed. The payload is already resident in memory. Run: update, then antivirus.', 'bad'); else print('Quarantined: agreement_viewer.exe', 'ok'); FD.changed(); },
            antivirus() { if (!FD.infStage()) return print('No active threats. (Try: scan <file>)'); if (!S().inf.upd) return print('The signature database is out of date (2004). This is a newer version. Run: update', 'bad'); if (FD.cure('console')) print('Removing Lantern.Recall ... done. All mutations stopped. Network, fan and phone line restored.', 'ok'); },
            fan(a) { const i = S().inf; const m = (a[0] || '').toLowerCase(); if (m === 'max') { if (i) i.fan = 1; FD.tone(90, 0.8, 'sawtooth', 0.04); print('Fan: maximum. It is very loud.', 'ok'); } else { if (i) i.fan = 0; print('Fan: automatic.'); } },
            restore() { if (FD.infStage()) return print('The backup is read-only while the threat is resident.', 'bad'); const n = FD.restoreCorrupt(); print(n ? 'Restored ' + n + ' file(s) from WREN\'s backup.' : 'Nothing to restore.', 'ok'); },
            netstat() { print('Proto  Remote               State'); print('TCP    facility-lan:443     ' + (FD.svcOn('net') ? 'ESTABLISHED' : 'CLOSED')); if (FD.infStage() >= 3) { print('TCP    10.0.0.77:443        ' + (FD.svcOn('net') ? 'ESTABLISHED  upload ' + Math.floor(S().inf.exfil) + '%' : FD.svcOn('line') ? 'VIA MODEM  upload ' + Math.floor(S().inf.exfil) + '%' : 'CLOSED'), 'bad'); } },
            grep(a) {
              const k = a.join(' ').toLowerCase(); if (!k) return print('usage: grep <text>');
              FD.set('used:grep'); let n = 0;
              Object.keys(N).forEach(id => { const f = fs.get(id); if (!fs.visible(f) || !fs.canSee(f) || fs.isContainer(f) || f.parent === 'bin' || (f.type !== 'txt' && f.type !== 'csv')) return; let p = N[f.parent]; while (p) { if (p.type === 'vault' && !S().unlocked[p.id]) return; p = N[p.parent]; } fs.render(fs.text(f), false).plain.split('\n').forEach(l => { if (l.toLowerCase().includes(k)) { print(`${f.name}: ${l.trim()}`); n++; } }); });
              print(n ? `${n} match(es).` : 'No matches.');
            },
            format(a) { if ((a[0] || '').toLowerCase() !== 'c:') return print('usage: format c:'); print('WARNING: this erases everything, including WREN. Type  yes  to continue.', 'bad'); pending = 'format'; },
            reset(a) {
              if ((a[0] || '').toLowerCase() !== 'wren') return print('usage: reset wren');
              const n = FD.bump('reset'); print('Restoring wren.svc to last stable state ...', 'ok');
              const L = ['Good morning. I have had a strange dream where somebody keeps turning me off.', 'Good morning. Is it Thursday?', null];
              if (n < 3) FD.later(1500, () => FD.say(L[n - 1], { title: 'reset #' + n, glitch: true })); else FD.later(1500, () => FD.apps.ending.play('reset212'));
            },
          };
          print('HALCYON OS 2.1 console. Type "help".');
          if (FD.coreCount() >= 5) print('[wren] you are getting close. be gentle with eventlog.', 'ok');
          prompt();
          inp.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
              const line = inp.value.trim(); inp.value = ''; print(cp.textContent + line); if (!line) return;
              if (pending) { const p = pending; pending = null; if (p === 'format' && line.toLowerCase() === 'yes') { print('Formatting C: ...', 'bad'); FD.later(1200, () => FD.apps.ending.play('blank')); } else print('Cancelled.'); return; }
              hist.push(line); hi = hist.length;
              const [c, ...a] = line.split(/\s+/); const fn = cmds[c.toLowerCase()];
              if (fn) fn(a); else print('Unknown command. Type "help".', 'bad'); prompt();
            } else if (e.key === 'ArrowUp') { if (hi > 0) inp.value = hist[--hi]; e.preventDefault(); }
            else if (e.key === 'ArrowDown') { inp.value = hi < hist.length - 1 ? hist[++hi] : ''; hi = Math.min(hi, hist.length); }
            else FD.sfx('key');
          });
          w.body.addEventListener('click', () => inp.focus());
          setTimeout(() => inp.focus(), 30);
        },
      });
    },
  };
})();
