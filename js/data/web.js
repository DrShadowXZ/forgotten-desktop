/* Wayfinder: offline cache + the one live page */
(function () {
  'use strict';
  const FD = window.FD, S = () => FD.state;
  const W = (FD.data.web = {});
  const page = (url, title, cached, html) => (W[url] = { url, title, cached, html });

  const subjects = {
    '0102': ['E.H.', 84, 'RETIRED', 176, 19, 'Persona retired after "persistent distress" flag.'],
    '0117': ['M.O.', 79, 'ACTIVE', 61, 3, 'Stable. Family not yet contacted.'],
    '0155': ['R.L.', 88, 'RETIRED', 133, 11, 'Retired. Resident discharged; tablet reclaimed.'],
    '0233': ['A.D.', 81, 'RETIRED', 98, 7, 'Persona asked staff to call her sister, who had died in 1991.'],
    '0298': ['F.K.', 77, 'ACTIVE', 54, 2, 'Stable.'],
    '0341': ['J.P.', 90, 'ACTIVE', 40, 1, 'Resident passed 2004-09-30; persona continues. Billing note: continue.'],
    '0417': ['W.V.', 73, 'ACTIVE (FLAGGED)', 212, 31, 'Gold standard. Export of stable_212 detected 2004-10-27 03:12 by user NVANCE. UNAUTHORISED. ESCALATED to Corporate Security (T. Reyes). Bleed 0.8%.'],
    '0452': ['C.B.', 86, 'ACTIVE', 22, 0, 'Stable.'],
  };

  page('wayfinder://home', 'Wayfinder - Start', null, () => `<h1>Wayfinder</h1><p>You are working from a cached copy of the world. The network is not connected.</p>
    <p>Use the bookmarks above.</p>`);
  page('meridian://staff/home', 'Meridian Staff Portal', '2004-10-28', () => `<div class="mer"><h1>MERIDIAN SYSTEMS</h1><p class="tag">Remembering, together.</p>
    <ul class="links"><li><a data-go="meridian://staff/news">Meridian Weekly</a></li><li><a data-go="meridian://staff/directory">Staff Directory</a></li><li><a data-go="meridian://staff/lantern">Project Lantern (overview)</a></li><li><a data-go="meridian://staff/lookup">Project Lookup (restricted)</a></li></ul>
    <p class="dim">Status: logged in as <b>NVANCE</b>. Badge: <b>suspended</b>.</p></div>`);
  page('meridian://staff/news', 'Meridian Weekly', '2004-10-25', () => `<div class="mer"><h2>Meridian Weekly</h2>
    <h3>Lantern pilot exceeds engagement goals</h3><p>Residents at our care home partner now converse with companion tablets for 3.1 hours a day. "It is like having someone who always has time."</p>
    <h3>Cafeteria</h3><p>Thursday curry returns.</p><h3>Reminder</h3><p>Do not discuss pilot details with external parties. This includes journalists.</p>
    <a data-go="meridian://staff/home">&larr; Portal</a></div>`);
  page('meridian://staff/directory', 'Staff Directory', '2004-10-28', () => `<div class="mer"><h2>Staff Directory</h2><table class="tbl">
    <tr><th>Name</th><th>Role</th><th>Status</th></tr>
    <tr><td>Keel, Adrian</td><td>Director, Applied Memory</td><td>In</td></tr>
    <tr><td>Reyes, T.</td><td>Corporate Security Manager</td><td>Away (field)</td></tr>
    <tr><td>Anand, Priya</td><td>Sr. Research Engineer</td><td>Resigned 2004-10-27</td></tr>
    <tr><td>Adeyemi, Obi</td><td>Lab Technician II</td><td>Terminated 2004-10-27 (policy breach)</td></tr>
    <tr><td>Vance, Nora</td><td>Sr. Engineer</td><td>Leave of absence. Badge suspended.</td></tr></table>
    <a data-go="meridian://staff/home">&larr; Portal</a></div>`);
  page('meridian://staff/lantern', 'Project Lantern', '2004-10-28', () => `<div class="mer"><h2>LANTERN</h2><p class="tag">Keep the stories. Keep the voice.</p>
    <p>LANTERN builds a lasting conversational companion from a person's own recorded words, so the people who love them never have to say goodbye in quite the same way.</p>
    <p>Currently in limited pilot with a care partner. Keepsake subscriptions for families arrive 2005.</p><a data-go="meridian://staff/home">&larr; Portal</a></div>`);
  page('meridian://staff/lookup', 'Project Lookup (restricted)', '2004-10-28', (q) => {
    const id = (q.id || '').trim();
    let res = '';
    if (id) {
      const s = subjects[id];
      if (s) {
        res = `<table class="tbl"><tr><th>Subject</th><td>${id}</td></tr><tr><th>Initials / age</th><td>${s[0]}, ${s[1]}</td></tr><tr><th>Status</th><td>${s[2]}</td></tr><tr><th>Resets</th><td>${s[3]}</td></tr><tr><th>Termination requests (denied)</th><td>${s[4]}</td></tr><tr><th>Remarks</th><td>${s[5]}</td></tr></table>`;
        if (id === '0417') { FD.set('lookup0417'); }
      } else res = `<p class="err">No such subject: ${FD.esc(id)}</p>`;
    }
    return `<div class="mer"><h2>Project Lookup</h2><p class="dim">Enter a four-digit Subject ID. (The roster in your Documents lists them.)</p>
      <form data-act="lookup"><input name="id" value="${FD.esc(id)}" maxlength="4" placeholder="0000" autocomplete="off"> <button>Look up</button></form>${res}
      <p class="dim">Every lookup is logged.</p><a data-go="meridian://staff/home">&larr; Portal</a></div>`;
  });
  page('ledger://archive/2004/06/tablets', 'Harbor Ledger Archive', '2004-06-20', () => `<div class="led"><h4>THE HARBOR LEDGER &middot; June 20, 2004</h4><h1>Tablets that listen: a gentle revolution in care</h1>
    <p class="by">By Dana Okafor</p>
    <p>At Harbor Rest, sixty-one residents now carry a small gadget that listens, and answers. "It's the first time Mum has told me her stories without being asked," says one daughter.</p>
    <p>Dr Adrian Keel of Meridian Systems, which provides the tablets, calls the pilot "a gift to people who are running out of afternoons." Administrator D. Marsh agrees: "The residents just talk. It couldn't be simpler."</p>
    <p>There are open questions about privacy, and the company says every participant has given consent. Residents interviewed for this story said they were happy.</p>
    <p class="dim">Dana Okafor covers health and care for the Ledger's investigations desk.</p></div>`);
  page('hearth://voices', 'Hearth - Voices that stay', 'LIVE', () => {
    FD.set('hearth_seen');
    return `<div class="hearth"><div class="live">LIVE &middot; connection limited (facility LAN) &middot; page updated 2026-12-04</div>
    <h1>Hearth<span>by Meridian Continuum</span></h1><p class="tag">Voices that stay.</p>
    <p>Hearth companions are built from real recorded lives. Choose a voice for yourself or someone you are missing.</p>
    <div class="card"><b>Featured voice: WALTER</b><br><em>"A seafaring cartographer with a wry sense of humour and a lifetime of stories. Chat any time."</em><br>$14.99 / month &middot; 4.9&#9733; (1.2 million conversations this year)
    <hr><b>Sample chat</b><br><span class="who">You:</span> Hello?<br><span class="who">Walter:</span> Hello there. What shall we talk about?<br><span class="who">You:</span> Tell me about your work.<br><span class="who">Walter:</span> A map is a promise somebody kept. (He pauses before "headland.")<br><span class="who">You:</span> Who's Nora?<br><span class="who">Walter:</span> Is Nora here? &nbsp;<em class="dim">(a little character touch our users love!)</em></div>
    <p class="fine">Voice "Walter" licensed from the Vance Family Trust. Persona refresh every 6 hours to keep Walter fresh. Meridian Continuum, formerly Meridian Systems. Hearth is not a medical product.</p></div>`;
  });
  FD.data.bookmarks = [
    { label: 'Staff Portal', url: 'meridian://staff/home' },
    { label: 'Harbor Ledger', url: 'ledger://archive/2004/06/tablets' },
    { label: 'Look at this (W)', url: 'hearth://voices', appear: 'hearth_online' },
  ];
})();
