/* System: about, processes, services, event viewer, disk, settings */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, fs = FD.fs;
  FD.svcOn = k => !S().svc || S().svc[k] !== 0;

  function endTask(k) {
    if (k === 'shell') return FD.appMsg('System', 'gear', 'Access denied', 'Ending the shell would end the session. Use Start > Log off.', { record: false });
    if (k === 'virus') { FD.virusKill(); return; }
    if (k === 'wren') {
      const n = FD.bump('killwren'), L = ['That is me. You can, I suppose. But I would rather you asked me what I want first.', 'Please stop doing that.'];
      return n < 3 ? FD.say(L[n - 1], { title: 'End task', glitch: n === 2 }) : FD.apps.ending.play('silence');
    }
    const n = FD.bump('killlisten'), L = ['That is the microphone. It is how I hear you. I would rather you left it, though I will understand if you do not.', 'It has restarted itself. I did not do that. I would tell you if I had.'];
    return n < 3 ? FD.say(L[n - 1], { title: 'listener.sys', glitch: n === 2 }) : FD.apps.ending.play('listener');
  }

  FD.apps.system = {
    open(tab) {
      FD.wm.open({
        app: 'system', key: 'system', title: 'System', icon: 'gear', w: 620, h: 470,
        render(w) {
          let tab0 = tab || 'about', evf = 'all';
          const draw = () => {
            const T = [['about', 'About'], ['proc', 'Processes'], ['svc', 'Services'], ['ev', 'Event Viewer'], ['disk', 'Disk'], ['set', 'Settings']];
            let h = `<div class="sy"><div class="ptabs">${T.map(([k, l]) => `<button class="${tab0 === k ? 'on' : ''}" data-t="${k}">${l}</button>`).join('')}</div><div class="pbody">`;
            if (tab0 === 'about') {
              const b = fs.blanks();
              h += `<table class="ptab"><tr><td>System</td><td>HALCYON OS 2.1 on HALCYON-7</td></tr><tr><td>Installed</td><td>2001-11-02</td></tr><tr><td>Clock</td><td>${FD.nowStamp()}  (stopped 2004-10-29 23:41 by nvance; restarted by WREN)</td></tr>
                <tr><td>Uptime</td><td>${Math.floor(S().t / 60)} min, ${S().t % 60} s since the lights came back</td></tr><tr><td>Disk</td><td>118 GB, 214 recorded sessions, 1 sealed</td></tr>
                <tr><td>Network</td><td>${FD.svcOn('net') ? 'facility-lan (link detected 2026-12-05 08:13)' : 'disconnected by you'}</td></tr>
                <tr><td>Honest blanks</td><td>${b.solved} of ${b.total} restored</td></tr><tr><td>Fragments</td><td>${FD.fragCount()} of ${Object.keys(FD.data.fragments).length} recovered</td></tr>
                <tr><td>Files opened</td><td>${Object.keys(S().opened).length}</td></tr><tr><td>Achievements</td><td>${Object.keys(FD.achs()).length} of ${FD.data.ach.length}</td></tr><tr><td>Endings</td><td>${FD.endings().length} of ${FD.nEnd()}</td></tr></table>
                <p class="dim">This machine was shut down twice: once by Nora in 2004, once on 12 April 2006, for eighteen minutes: the last time it was opened.</p>`;
            } else if (tab0 === 'proc') {
              const sys = [['halcyon.shell', 'Shell. Started with the session.', 'shell'], ['wren.svc', 'Started 2002-09-14 by nvance. Restarted 2,119 times. Last restart: when the power returned.', 'wren'], ['listener.sys', 'Microphone driver. Has been recording ambient sound since 2004. Nobody asked it to.', 'listener']];
              if (FD.infStage()) sys.push([FD.infName(), 'Windows service host. Started by: lantern-recall (remote). Parent process: agreement_viewer.exe. Memory use is rising.', 'virus']);
              h += `<table class="ftab"><thead><tr><th>Process</th><th>History</th><th></th></tr></thead><tbody>`;
              sys.forEach(p => h += `<tr><td><b>${p[0]}</b></td><td>${FD.esc(p[1])}</td><td><button data-end="${p[2]}">End task</button></td></tr>`);
              FD.wm.list().forEach((x, i) => { if (!x.dialog && !['system', 'props'].includes(x.app)) h += `<tr><td>${FD.esc(x.app)}.exe</td><td>Window: ${FD.esc(x.title)}</td><td><button data-win="${i}">End task</button></td></tr>`; });
              h += '</tbody></table>';
            } else if (tab0 === 'svc') {
              const rows = [
                ['net', 'Network (facility-lan)', 'Lets Wayfinder load live pages. WREN found Hearth through it.', 'Running since 2026-12-05 08:13'],
                ['hold', 'Postbox delayed delivery', 'Holds incoming messages until "a witness is present." Patched in by WREN on 2004-10-28.', 'Running since 2004-10-28 04:50'],
                ['line', 'Phone line (modem)', 'Lets the machine dial out. Nora used it to collect voicemail.', 'Running since 2001-11-02'],
              ];
              h += `<p class="dim">Background services you may start or stop. Some were set up by Nora; some by WREN. Stopping one may have consequences.</p><table class="ftab"><thead><tr><th>Service</th><th>Description</th><th></th></tr></thead><tbody>`;
              rows.forEach(r => h += `<tr><td><b>${r[1]}</b><br><small>${FD.svcOn(r[0]) ? r[3] : 'Stopped'}</small></td><td>${FD.esc(r[2])}</td><td><button data-svc="${r[0]}">${FD.svcOn(r[0]) ? 'Stop' : 'Start'}</button></td></tr>`);
              h += `<tr><td><b>wren.svc</b><br><small>Running</small></td><td>The listener. Cannot be stopped politely.</td><td><button data-end="wren">Stop</button></td></tr><tr><td><b>listener.sys</b><br><small>Running</small></td><td>Microphone driver.</td><td><button data-end="listener">Stop</button></td></tr></tbody></table>`;
            } else if (tab0 === 'ev') {
              const L = FD.data.eventlog, src = ['all'].concat([...new Set(L.map(r => r[1]))]);
              h += `<div class="xtb"><label>Source <select id="evf">${src.map(s => `<option ${s === evf ? 'selected' : ''}>${s}</option>`).join('')}</select></label><span class="dim">Click a row to inspect it.</span></div><table class="ftab"><thead><tr><th>Time</th><th>Source</th><th>Action</th><th>Detail</th></tr></thead><tbody>`;
              L.forEach((r, i) => { if (evf === 'all' || evf === r[1]) h += `<tr data-ev="${i}" class="evr"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td style="white-space:normal">${FD.esc(r[3])}</td></tr>`; });
              h += '</tbody></table><div class="calev evd"></div>';
            } else if (tab0 === 'disk') {
              const folders = [['desk', 'Desktop'], ['journal', 'Journal'], ['walter', 'Walter'], ['meridian', 'Meridian'], ['wrenf', 'WREN'], ['letters', 'Letters'], ['pics', 'Pictures'], ['voice', 'Voice'], ['dl', 'Downloads'], ['sys', 'System'], ['hollow', '(unlisted)'], ['kept', 'what_i_kept']];
              h += '<p class="dim">Disk usage by folder.</p>';
              folders.forEach(([id, nm]) => { const n = fs.get(id); if (!fs.visible(n)) return; const k = fs.kids(id, { hidden: true }), sz = k.reduce((a, x) => a + (x.size || (typeof x.content === 'string' ? x.content.length : 400) || 100), 0); h += `<div class="drow"><span>${FD.esc(nm)}</span><div class="dbar"><i style="width:${Math.min(100, sz / 90)}%"></i></div><small>${k.length} items, ${(sz / 1024).toFixed(1)} KB</small></div>`; });
              h += `<p class="dim">Free space: 117.9 GB. Unaccounted for: <b>1 folder</b> that no listing shows.</p>`;
            } else {
              const WP = ['auto:Follows the story', '1:Midnight', '2:Lake', '3:Dusk', '4:Dawn'];
              h += `<label class="chk big"><input type="checkbox" data-s="crt" ${S().set.crt ? 'checked' : ''}> Retro scanlines (old CRT look)</label><label class="chk big"><input type="checkbox" data-s="sound" ${S().set.sound ? 'checked' : ''}> Sound</label><label class="chk big"><input type="checkbox" data-s="speak" ${S().set.speak ? 'checked' : ''}> Voices for recordings (your browser's speech voices, or a murmur if it has none)</label>
                <div class="chk big" style="flex-wrap:wrap">Wallpaper: ${WP.map(x => { const [k, l] = x.split(':'); return `<button class="btn" data-wall="${k}" style="margin:2px 0 2px 6px">${l}</button>`; }).join('')}</div>
                <div class="chk big">Screensaver after: <select data-sel="saver"><option value="0">never</option><option value="1">1 min</option><option value="3">3 min</option><option value="5">5 min</option></select> &nbsp; Interface size: <select data-sel="ui"><option value="0.9">small</option><option value="1">normal</option><option value="1.15">large</option></select></div>
                <hr><b>Comfort</b>
                <label class="chk big"><input type="checkbox" data-pref="reduce"> Reduce motion and flashing</label><label class="chk big"><input type="checkbox" data-pref="hi"> High contrast</label><label class="chk big"><input type="checkbox" data-pref="ambient"> Ambient sound</label><label class="chk big"><input type="checkbox" data-pref="unlockall"> Show every program straight away</label>
                <div class="chk big">Monitor: <select data-prefsel="monitor"><option value="crt">Black CRT (2000s)</option><option value="lcd">Widescreen LCD (2006)</option></select></div>
                <div class="chk big">Horror intensity: <select data-prefsel="horror"><option value="0">Off</option><option value="0.5">Low</option><option value="1">Normal</option></select></div>
                <hr><b>Save data</b><div style="margin:6px 0"><button class="btn" data-a="export">Export save</button> <button class="btn" data-a="import">Import save</button><input type="file" id="imp" accept=".json" style="display:none"></div>
                <hr><p class="dim">Your progress is saved automatically in this browser.</p><button data-a="reset" class="btn danger">Erase everything and start again</button>`;
            }
            w.body.innerHTML = h + '</div></div>';
            const $$ = (s, f) => w.body.querySelectorAll(s).forEach(f);
            $$('[data-t]', b => b.onclick = () => { tab0 = b.dataset.t; draw(); });
            $$('[data-s]', c => c.onchange = () => { S().set[c.dataset.s] = c.checked; document.body.classList.toggle('nocrt', !S().set.crt); FD.save(); });
            $$('[data-win]', b => b.onclick = () => { const x = FD.wm.list()[+b.dataset.win]; if (x) x.close(true); draw(); });
            $$('[data-end]', b => b.onclick = () => endTask(b.dataset.end));
            $$('[data-wall]', b => b.onclick = () => { S().set.wall = b.dataset.wall; if (b.dataset.wall === 'auto') delete document.body.dataset.pal; else document.body.dataset.pal = b.dataset.wall; FD.set('used:wall'); FD.save(); });
            $$('[data-sel]', s => { const k = s.dataset.sel, cur = S().set[k] === undefined ? (k === 'saver' ? 3 : 1) : S().set[k]; s.value = String(cur); s.onchange = () => { S().set[k] = parseFloat(s.value); FD.applySettings(); FD.set('used:settings'); FD.save(); }; });
            $$('[data-pref]', c => { c.checked = !!FD.prefs[c.dataset.pref]; c.onchange = () => FD.setPref(c.dataset.pref, c.checked); });
            $$('[data-prefsel]', s => { s.value = String(FD.prefs[s.dataset.prefsel]); s.onchange = () => FD.setPref(s.dataset.prefsel, s.dataset.prefsel === 'monitor' ? s.value : parseFloat(s.value)); });
            $$('[data-a=export]', b => b.onclick = () => { const blob = new Blob([JSON.stringify({ state: S(), endings: FD.endings(), ach: FD.achs(), prefs: FD.prefs })], { type: 'application/json' }), u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = 'forgotten-desktop-save.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); FD.set('used:export'); });
            $$('[data-a=import]', b => b.onclick = () => w.body.querySelector('#imp').click());
            const imp = w.body.querySelector('#imp'); if (imp) imp.onchange = () => { const f = imp.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (!d.state || d.state.v !== 1) throw 0; localStorage.setItem('fd-save-v1', JSON.stringify(d.state)); localStorage.setItem('fd-endings-v1', JSON.stringify(d.endings || [])); localStorage.setItem('fd-ach-v1', JSON.stringify(d.ach || {})); FD.running = false; location.reload(); } catch (e) { FD.ui.toast('Import failed', 'That file is not a Forgotten Desktop save.'); } }); };
            $$('[data-svc]', b => b.onclick = () => {
              const k = b.dataset.svc; S().svc = S().svc || {}; S().svc[k] = FD.svcOn(k) ? 0 : 1; FD.save();
              if (k === 'net' && S().svc.net === 0 && FD.bump('netoff') === 1) FD.say('That is how I heard about him. I understand. Live pages will not load, but the cached ones will.', { title: 'Network' });
              if (k === 'hold' && S().svc.hold === 0) { FD.set('rule_broken'); FD.deliver('m_dana'); FD.deliver('m_nora'); FD.say('You have broken my rule. Everything I was holding is now yours. I will not hold it against you. I will remember it.', { title: 'delayed_delivery', glitch: true }); }
              draw();
            });
            const ef = w.body.querySelector('#evf'); if (ef) ef.onchange = () => { evf = ef.value; draw(); };
            $$('.evr', r => r.onclick = () => { const x = FD.data.eventlog[+r.dataset.ev]; FD.set('ran:eventlog'); w.body.querySelector('.evd').innerHTML = `<b>${x[0]}</b><p>${FD.esc(x[1])} ${FD.esc(x[2])}: ${FD.esc(x[3])}</p>`; });
            const rs = w.body.querySelector('[data-a=reset]');
            if (rs) rs.onclick = () => { if (confirm('Erase all progress and start over? (Endings and achievements you have earned are kept.)')) { FD.running = false; FD.wipe(); location.reload(); } };
          };
          draw(); const off = FD.bus.on('tick', () => { if (w.el.isConnected && tab0 === 'about' && S().t % 5 === 0) draw(); }); w.on('close', () => off());
        },
      });
    },
  };
})();
