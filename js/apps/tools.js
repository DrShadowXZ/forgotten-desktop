/* Clock & Calendar, Calculator, Phone. Each one holds a little of Nora's last week. */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state, D = FD.data;
  const p2 = n => String(n).padStart(2, '0');

  /* ================= CLOCK ================= */
  const EV0 = [
    ['1931-03-11', 'Walter Vance is born. (He wrote it on every map: 11.03.31.)', () => FD.has('open:consent')],
    ['1958-03-02', 'Kestrel Point chart finished. A quarter-mile blank left honest.', () => FD.has('seen:map')],
    ['2002-03-14', 'Session 001. Walter names the recorder WREN.', () => FD.has('diagnosis')],
    ['2002-09-14', 'WREN v0.1 installed.', () => FD.has('wren_origin')],
    ['2004-01-09', 'Keel asks for the tapes as a "benchmark."', () => FD.has('lantern')],
    ['2004-04-19', 'Session 143. Walter does not know Nora; WREN answers for her.', () => FD.has('open:s143')],
    ['2004-06-03', 'Lantern brief v3 written.', () => FD.has('open:brief')],
    ['2004-06-18', 'Walter\'s consent form is "signed" by Keel.', () => FD.has('consent')],
    ['2004-09-03', 'Reset 001 of Subject 0417.', () => FD.has('open:resetlog')],
    ['2004-10-17', 'Reset 190. Walter asks to finish. Denied.', () => FD.has('subject0417')],
    ['2004-10-18', 'The Lantern review. Nora hears a "composite."', () => FD.has('open:j_1018')],
    ['2004-10-19', 'Priya warns Nora by the vending machines.', () => FD.has('open:j_1019')],
    ['2004-10-24', 'Keel offers a directorship (and a threat).', () => FD.has('read:m_keel') || FD.has('open:j_1024')],
    ['2004-10-26', 'Priya copies the evidence at 02:41. Voicemail at 03:58.', () => FD.has('read:m_priya')],
    ['2004-10-27', 'Reset 212. At 03:12 Nora copies stable_212 into WREN. Priya resigns; Obi is fired.', () => FD.has('echo')],
    ['2004-10-28', 'Nora signs Walter out of Harbor Rest. Six lucid minutes in the car.', () => FD.has('open:j_1028')],
    ['2004-10-29', 'Reyes outside her building. Nora rents Unit 14 by phone.', () => FD.has('threat')],
    ['2004-10-30', 'The machine goes down the fire stairs in a laundry cart.', () => FD.has('open:g_receipt')],
    ['2005-04-09', 'Walter dies at Fairwater, with the window open.', () => FD.has('nora_fate')],
    ['2006-04-12', 'Nora visits Unit 14 for 18 minutes.', () => FD.has('open:g_receipt')],
    ['2026-12-01', 'Unit 14 lapses and goes to auction.', () => FD.has('open:g_receipt')],
    ['2026-12-05', 'The power returns. WREN reads Hearth sixty-one times.', () => FD.has('hearth') || FD.has('open:evlog')],
  ];
  const EV = FD.data.calEvents = FD.data.calEvents || [];
  EV.unshift.apply(EV, EV0);
  const REM = D.reminders = [
    { at: '2004-10-29 16:00', text: 'Sign by Friday (Keel). Do not.', req: () => true },
    { at: '2004-10-29 23:30', text: 'Move the machine. Cart is in the hall.', req: () => true },
    { at: '2004-10-30 00:00', text: 'Fire stairs. Laundry cart. Do NOT look at his car.', req: () => true, fire: true },
    { at: '2004-10-30 05:00', text: 'Fairwater by sunrise. Check Dad is warm.', req: () => true },
    { at: '2004-11-11 16:00', text: 'Hotel Aurelia cafe, Dana Okafor. Bring everything. Do not bring the company name.', req: () => FD.has('read:m_dana') },
    { at: 'Every Thursday', text: 'Harbor Rest. Bring tea. He likes the blue cup.', req: () => FD.has('open:j_1019') },
    { at: 'Every Thursday  (added by WREN)', text: 'Nora is coming.', req: () => FD.has('echo'), by: 'WREN' },
  ];

  FD.apps.clock = {
    open(tab) {
      FD.wm.open({
        app: 'clock', key: 'clock', title: 'Clock & Calendar', icon: 'clock', w: 520, h: 470,
        render(w) {
          FD.set('used:clock'); let cur = tab || 'clock', sw = null, cd = null;
          const d0 = FD.date(); let y = d0.getUTCFullYear(), mo = d0.getUTCMonth(), sel = null;
          const stopAll = () => { clearInterval(sw); clearInterval(cd); sw = cd = null; };
          const draw = () => {
            stopAll();
            let h = `<div class="ck"><div class="ptabs">${['clock:Clock', 'cal:Calendar', 'rem:Reminders', 'timer:Timer'].map(x => { const [k, l] = x.split(':'); return `<button class="${cur === k ? 'on' : ''}" data-t="${k}">${l}</button>`; }).join('')}</div><div class="pbody">`;
            if (cur === 'clock') {
              h += `<div class="ckface"><svg viewBox="-80 -80 160 160" width="190" height="190"><circle r="76" fill="#f7f2e2" stroke="#223" stroke-width="3"/>${[...Array(12)].map((_, i) => `<line x1="0" y1="-66" x2="0" y2="-72" stroke="#223" stroke-width="3" transform="rotate(${i * 30})"/>`).join('')}<line class="hh" y2="-40" stroke="#223" stroke-width="5" stroke-linecap="round"/><line class="mh" y2="-60" stroke="#223" stroke-width="3" stroke-linecap="round"/><line class="sh" y2="-66" stroke="#b9382a" stroke-width="1.5"/><circle r="4" fill="#223"/></svg>
                <div><div class="ckbig"></div><div class="ckdate"></div><p class="dim">This is what the machine believes. Your real clock says <b>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</b>, ${new Date().toLocaleDateString()}.</p><p class="dim">${FD.has('hearth_online') ? 'The network gave the real date. The machine kept its own anyway.' : 'The clock service was stopped by nvance at 23:41. WREN restarted it so you could see time pass.'}</p></div></div>`;
            } else if (cur === 'cal') {
              const first = new Date(Date.UTC(y, mo, 1)).getUTCDay(), dim = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate(), today = FD.stamp(FD.date()).slice(0, 10);
              const evOf = ds => EV.filter(e => e[0] === ds && e[2]());
              h += `<div class="calh"><button data-m="-12">&laquo;</button><button data-m="-1">&lsaquo;</button><b>${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][mo]} ${y}</b><button data-m="1">&rsaquo;</button><button data-m="12">&raquo;</button><button data-m="today">Today</button></div><div class="calg">${'SMTWTFS'.split('').map(c => `<i>${c}</i>`).join('')}`;
              for (let i = 0; i < first; i++) h += '<span></span>';
              for (let d = 1; d <= dim; d++) { const ds = `${y}-${p2(mo + 1)}-${p2(d)}`, ev = evOf(ds).length; h += `<button class="cd${ds === today ? ' today' : ''}${ev ? ' ev' : ''}${sel === ds ? ' sel' : ''}" data-d="${ds}">${d}</button>`; }
              h += '</div>';
              if (sel) { const e = evOf(sel); h += `<div class="calev"><b>${sel}</b>${e.length ? e.map(x => `<p>${FD.esc(x[1])}</p>`).join('') : '<p class="dim">Nothing you know of happened on this day.</p>'}</div>`; }
              else h += '<p class="dim">Days with a dot hold something you have uncovered. Try October 2004. The calendar fills in as you learn things.</p>';
            } else if (cur === 'rem') {
              h += '<p class="dim">Nora\'s reminders, exactly as she left them.</p>'; const now = FD.stamp(FD.date());
              REM.filter(r => r.req()).forEach(r => { const past = /^\d/.test(r.at) && r.at <= now; h += `<div class="fc got ${past ? 'past' : ''}"><div class="fd">${FD.esc(r.at)}${past ? ' (passed)' : ''}</div><b>${r.by ? FD.esc(r.by) + ':' : 'Nora:'}</b><p>${FD.esc(r.text)}</p></div>`; });
            } else {
              h += `<div class="tm"><div class="tmbig" id="swd">00:00.0</div><div><button data-a="sws">Start</button><button data-a="swr">Reset</button></div><hr><div class="tmbig" id="cdd">--:--</div><div>Minutes: <input id="cdm" type="number" min="1" max="120" value="5" style="width:60px"> <button data-a="cds">Start countdown</button></div><p class="dim">The machine keeps its own time, so the countdown does too.</p></div>`;
            }
            w.body.innerHTML = h + '</div></div>';
            w.body.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { cur = b.dataset.t; draw(); });
            w.body.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const v = b.dataset.m; if (v === 'today') { y = d0.getUTCFullYear(); mo = d0.getUTCMonth(); } else { const t = y * 12 + mo + +v; y = Math.floor(t / 12); mo = t % 12; } draw(); });
            w.body.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { sel = b.dataset.d; FD.set('used:calendar'); draw(); });
            if (cur === 'clock') {
              const up = () => { const d = FD.date(), s = d.getUTCSeconds(), m = d.getUTCMinutes() + s / 60, hh = (d.getUTCHours() % 12) + m / 60; const q = c => w.body.querySelector(c); if (!q('.hh')) return; q('.hh').setAttribute('transform', `rotate(${hh * 30})`); q('.mh').setAttribute('transform', `rotate(${m * 6})`); q('.sh').setAttribute('transform', `rotate(${s * 6})`); q('.ckbig').textContent = FD.clock(d); q('.ckdate').textContent = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getUTCDay()] + ' ' + FD.stamp(d).slice(0, 10); };
              up(); w.tickOff && w.tickOff(); w.tickOff = FD.bus.on('tick', () => w.el.isConnected && cur === 'clock' && up());
            }
            if (cur === 'timer') {
              let t0 = 0, run = false; const swd = w.body.querySelector('#swd'), cdd = w.body.querySelector('#cdd');
              w.body.querySelector('[data-a=sws]').onclick = e => { if (run) { run = false; clearInterval(sw); e.target.textContent = 'Start'; } else { run = true; const base = Date.now() - t0; e.target.textContent = 'Stop'; sw = setInterval(() => { t0 = Date.now() - base; swd.textContent = p2(Math.floor(t0 / 60000)) + ':' + p2(Math.floor(t0 / 1000) % 60) + '.' + Math.floor(t0 / 100) % 10; }, 100); } };
              w.body.querySelector('[data-a=swr]').onclick = () => { t0 = 0; swd.textContent = '00:00.0'; };
              w.body.querySelector('[data-a=cds]').onclick = () => { const end = Date.now() + (+w.body.querySelector('#cdm').value || 1) * 60000; clearInterval(cd); cd = setInterval(() => { const l = Math.max(0, end - Date.now()); cdd.textContent = p2(Math.floor(l / 60000)) + ':' + p2(Math.floor(l / 1000) % 60); if (!l) { clearInterval(cd); FD.sfx('alert'); FD.appMsg('Clock', 'clock', 'Time', 'Your countdown has ended.', { record: false }); } }, 250); };
            }
          };
          w.on('close', () => { stopAll(); w.tickOff && w.tickOff(); });
          draw();
        },
      });
    },
  };

  /* ================= CALCULATOR ================= */
  const TAPE = [
    ['212 x 6', '1272', 'hours. I keep doing the sum.'], ['1272 / 24', '53', 'days. Fifty-three days of being turned off.'],
    ['61 - 4', '57', 'forms he signed himself for, nobody.'], ['214 - 212', '2', 'sessions he remembers. Tape 213, and the car.'],
    ['31 x 0', '0', 'requests granted.'], ['2004 + 22', '2026', 'as long as they would let me prepay.'], ['6 x 60', '360', 'seconds. Dad had six minutes.'],
  ];
  FD.apps.calc = {
    open() {
      FD.wm.open({
        app: 'calc', key: 'calc', title: 'Calculator', icon: 'calc', w: 330, h: 520, fixed: false,
        render(w) {
          FD.set('used:calc'); let cur = '0', acc = null, op = null, fresh = true;
          w.body.innerHTML = `<div class="cl"><div class="ctape"></div><div class="cdisp">0</div><div class="cpad"></div></div>`;
          const tape = w.body.querySelector('.ctape'), disp = w.body.querySelector('.cdisp'), pad = w.body.querySelector('.cpad');
          tape.innerHTML = '<div class="dim" style="font-size:11px">Paper tape. The first lines are not yours.</div>' + TAPE.map(t => `<div class="old"><span>${t[0]} = ${t[1]}</span><em>${FD.esc(t[2])}</em></div>`).join('');
          const log = s => { const d = FD.el('div', '', FD.esc(s)); tape.appendChild(d); tape.scrollTop = tape.scrollHeight; };
          const calc = (a, b, o) => ({ '+': a + b, '-': a - b, 'x': a * b, '/': b === 0 ? NaN : a / b }[o]);
          const show = () => { disp.textContent = cur.length > 14 ? (+cur).toPrecision(10) : cur; };
          const press = k => {
            FD.sfx('key');
            if (/\d/.test(k)) { cur = fresh || cur === '0' ? k : cur + k; fresh = false; }
            else if (k === '.') { if (fresh) { cur = '0.'; fresh = false; } else if (!cur.includes('.')) cur += '.'; }
            else if (k === 'C') { cur = '0'; acc = null; op = null; fresh = true; }
            else if (k === '⌫') { cur = cur.length > 1 ? cur.slice(0, -1) : '0'; }
            else if (k === '=') { if (op !== null) { const r = calc(acc, +cur, op); log(`${acc} ${op} ${cur} = ${isNaN(r) ? 'error' : +r.toPrecision(12)}`); cur = isNaN(r) ? 'Error' : String(+r.toPrecision(12)); acc = null; op = null; fresh = true; if (cur === '1272') FD.set('calc:1272'); } }
            else { if (op !== null && !fresh) { const r = calc(acc, +cur, op); cur = String(+r.toPrecision(12)); } acc = +cur; op = k; fresh = true; }
            show();
          };
          ['C', '⌫', '/', 'x', '7', '8', '9', '-', '4', '5', '6', '+', '1', '2', '3', '=', '0', '.'].forEach(k => { const b = FD.el('button', 'cb' + (/\d|\./.test(k) ? '' : ' op') + (k === '=' ? ' eq' : '') + (k === '0' ? ' z' : ''), k); b.onclick = () => press(k); pad.appendChild(b); });
          w.body.tabIndex = 0; w.body.addEventListener('keydown', e => { const m = { '*': 'x', Enter: '=', Backspace: '⌫', Escape: 'C' }; const k = m[e.key] || e.key; if ('0123456789.+-/x=C⌫'.includes(k) && k.length === 1) { press(k); e.preventDefault(); } });
          setTimeout(() => w.body.focus(), 30);
        },
      });
    },
  };

  /* ================= PHONE ================= */
  const T9 = { 2: 'ABC', 3: 'DEF', 4: 'GHI', 5: 'JKL', 6: 'MNO', 7: 'PQRS', 8: 'TUV', 9: 'WXYZ' };
  const t9 = word => word.toUpperCase().split('').map(c => Object.keys(T9).find(k => T9[k].includes(c)) || '').join('');
  const WORDS = 'LANTERN FOXGLOVE WALTER THURSDAY WREN NORA PRIYA KEEL REYES OBI HEARTH MARGARET FAIRWATER KESTREL HARBOR LEGEND SILENCE SURVEY SECRET PASSWORD HELLO TAPE MAP DAD MERIDIAN DANA WITNESS BLANK HONEST ECHO VAULT'.split(' ');
  const NUMS = {
    '5550177': { name: 'Priya Anand (mobile)', lines: ['...', 'The number you have dialled has been disconnected.'] },
    '5550142': { name: 'Harbor Rest (front desk)', lines: ['Ring. Ring. Click.', 'MARSH: "You have reached Harbor Rest. Our office is closed. For resident enquiries, please wait for a member of staff."', 'MARSH: "Room 12B is currently away for a family weekend. The companion tablet remains in the room. It is, after all, program property."'] },
    '5550198': { name: 'Cedarline Self-Storage', lines: ['Ring. Click.', 'RECORDING: "Cedarline Self-Storage. Unit 14 is closed, the lot has been sold, and the account is paid in full. Thank you, Ms Vance. Please do not call again."'] },
    '5550100': { name: 'Meridian Corporate Security', lines: ['Ring. Ring.', 'RECORDING: "Corporate Security. Leave your name and the name of the system you are concerned about."', '(A very long pause. Someone is listening, and does not say so.)'] },
    '5550125': { name: 'Dana Okafor (Harbor Ledger)', lines: ['Ring. Click.', 'DANA: "Okafor. If you are who I think you are, don\'t say it. Email. Not on a phone."'] },
    '5550163': { name: 'Aunt Ines (Fairwater)', fairwater: true },
  };
  const CALLS = [
    ['2004-10-29 22:50', 'Cedarline Self-Storage', 'out 3:12', '5550198', () => true],
    ['2004-10-29 21:58', 'Meridian Security', 'missed x3', '5550100', () => true],
    ['2004-10-28 15:38', 'Aunt Ines (Fairwater)', 'out 0:41', '5550163', () => FD.has('lastmemo')],
    ['2004-10-28 11:05', 'Harbor Rest', 'out 4:02', '5550142', () => true],
    ['2004-10-26 03:58', 'Priya (voicemail)', 'in 0:31', '5550177', () => true],
  ];
  const CONTACTS = [['Priya Anand', '5550177', () => true], ['Harbor Rest', '5550142', () => true], ['Dana Okafor', '5550125', () => FD.has('read:m_dana') || FD.has('open:priyanote')], ['Meridian Security', '5550100', () => true], ['Cedarline Self-Storage', '5550198', () => FD.has('open:g_receipt')], ['Aunt Ines (Fairwater)', '5550163', () => FD.has('lastmemo') || FD.has('read:m_ines') || FD.has('puzzle:torn')]];
  const fmt = n => n.replace(/\D/g, '').replace(/^(\d{3})(\d{0,4}).*/, (m, a, b) => b ? a + '-' + b : a);

  FD.apps.phone = {
    open(dial) {
      FD.wm.open({
        app: 'phone', key: 'phone', title: 'Phone', icon: 'phone', w: 380, h: 520,
        render(w) {
          FD.set('used:phone'); let tab = 'pad', num = dial || '';
          const draw = () => {
            let h = `<div class="ph"><div class="ptabs">${['pad:Keypad', 'rec:Recents', 'con:Contacts'].map(x => { const [k, l] = x.split(':'); return `<button class="${tab === k ? 'on' : ''}" data-t="${k}">${l}</button>`; }).join('')}</div><div class="pbody">`;
            if (tab === 'pad') {
              const d = num.replace(/\D/g, ''); const m = d.length >= 3 ? WORDS.filter(x => t9(x) === d) : [];
              h += `<div class="pdisp">${fmt(num) || '&nbsp;'}</div><div class="pletters">${d.split('').map(c => `<span>${c}<small>${T9[c] || ''}</small></span>`).join('')}</div><div class="pwords">${d.length >= 3 ? (m.length ? 'Spells: <b>' + m.join(', ') + '</b>' : '<span class="dim">Spells no word you know.</span>') : '<span class="dim">Every key has letters. People used to spell things with them.</span>'}</div><div class="pkeys">${'123456789*0#'.split('').map(k => `<button data-k="${k}">${k}<small>${T9[k] || ''}</small></button>`).join('')}</div><div class="pact"><button data-a="del">&#9003;</button><button class="pcall" data-a="call">Call</button></div><div class="pcallbox"></div>`;
            } else if (tab === 'rec') {
              CALLS.filter(c => c[4]()).forEach(c => h += `<div class="mi" data-n="${c[3]}"><b>${FD.esc(c[1])}</b><div>${c[2]}</div><small>${c[0]}  -  ${fmt(c[3])}</small></div>`);
            } else {
              CONTACTS.filter(c => c[2]()).forEach(c => h += `<div class="mi" data-n="${c[1]}"><b>${FD.esc(c[0])}</b><small>${fmt(c[1])}</small></div>`);
              if (!CONTACTS.filter(c => c[2]()).length) h += '<p class="dim">No contacts.</p>';
            }
            w.body.innerHTML = h + '</div></div>';
            w.body.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
            w.body.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (num.replace(/\D/g, '').length < 10) { num += b.dataset.k; FD.dtmf(b.dataset.k, 0.12); draw(); } });
            w.body.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { num = b.dataset.n; tab = 'pad'; draw(); call(); });
            const del = w.body.querySelector('[data-a=del]'); if (del) del.onclick = () => { num = num.slice(0, -1); draw(); };
            const cl = w.body.querySelector('[data-a=call]'); if (cl) cl.onclick = call;
          };
          function call() {
            const d = num.replace(/\D/g, ''); const box = w.body.querySelector('.pcallbox'); if (!box) return; box.innerHTML = '';
            const n = NUMS[d]; FD.set('phone:dialed'); FD.sfx('alert');
            const say = (t, ms) => setTimeout(() => { if (!box.isConnected) return; const p = FD.el('p'); p.textContent = t; box.appendChild(p); }, ms);
            if (!n) { say('Dialling ' + fmt(d) + ' ...', 200); say('The number you have dialled is not in service.', 1600); return; }
            say('Calling ' + n.name + ' ...', 200);
            if (n.fairwater) {
              if (FD.coreCount() >= 9) { say('Ring. Ring. Ring.', 1400); say('"...Hello?"', 3200); say('"Is that... is that the machine? Thursday. Of course it is Thursday. I am here."', 4800); setTimeout(() => FD.apps.ending.play('fairwater'), 8500); }
              else { say('Ring. Ring. Ring. Ring. Ring.', 1400); say('Nobody answers. It is a lake house at 4 a.m. Come back when you have heard all of it.', 3600); }
              return;
            }
            n.lines.forEach((l, i) => say(l, 1300 + i * 1800));
          }
          w.body.addEventListener('keydown', e => { if (tab === 'pad' && /^[0-9*#]$/.test(e.key) && num.replace(/\D/g, '').length < 10) { num += e.key; draw(); w.body.focus(); } });
          w.body.tabIndex = 0; draw();
        },
      });
    },
  };
})();
