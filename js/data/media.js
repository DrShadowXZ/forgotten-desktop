/* Pictures (generated SVG) and voice recordings */
(function () {
  'use strict';
  const FD = window.FD;
  const IM = (FD.data.images = {});
  const img = (id, title, svg, caption) => (IM[id] = { id, title, svg: typeof svg === 'function' ? svg : () => svg, caption });
  const frame = (inner, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" font-family="Georgia,serif"><rect width="400" height="300" fill="${bg || '#ddd'}"/>${inner}</svg>`;
  const fox = (x, y, h, c) => { // one foxglove spike
    let s = `<path d="M${x} ${y + h} Q${x - 3} ${y + h / 2} ${x} ${y}" stroke="#3f6b3a" stroke-width="3" fill="none"/>`;
    for (let i = 0; i < 6; i++) { const yy = y + 6 + i * (h / 8), r = 7 - i * 0.7, side = i % 2 ? 1 : -1; s += `<path d="M${x} ${yy} q${side * 9} ${r * 0.2} ${side * 7} ${r * 1.6} q${-side * 4} 4 ${-side * 9} 0z" fill="${c || '#a05aa8'}" stroke="#5c2a63"/><circle cx="${x + side * 5}" cy="${yy + r}" r="1" fill="#4a1e50"/>`; }
    return s;
  };

  img('drawing', 'taped_drawing', frame(`<rect x="12" y="12" width="376" height="276" fill="#f3ead2" stroke="#b7a77a" stroke-width="2"/>
    <path d="M30 210h340M30 170h340" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M60 140v110M120 140v110M180 140v110M240 140v110M300 140v110M360 140v110" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>
    ${fox(90, 60, 150)}${fox(150, 40, 170)}${fox(215, 70, 150)}${fox(280, 50, 165)}${fox(335, 75, 135)}
    <text x="200" y="268" text-anchor="middle" font-size="19" fill="#c0392b" font-family="Comic Sans MS,cursive" transform="rotate(-2 200 268)">FOR DAD - THE ONES HE PLANTED</text>`),
    () => 'Crayon on paper. Tall purple bells with spotted throats along a fence by a gate. At the bottom, in careful capitals: "FOR DAD - THE ONES HE PLANTED." Someone has taped the corners down more than once.');

  img('whiteboard', 'whiteboard', frame(`<rect x="10" y="10" width="380" height="280" fill="#e9eee6" stroke="#889" stroke-width="6"/>
    <text x="30" y="48" font-size="26" font-weight="bold" fill="#1d3b8b">LANTERN</text>
    <g fill="none" stroke="#1d3b8b" stroke-width="2"><rect x="24" y="70" width="70" height="34"/><rect x="118" y="70" width="70" height="34"/><rect x="212" y="70" width="80" height="34"/><rect x="316" y="70" width="68" height="34"/>
    <path d="M94 87h24M188 87h24M292 87h24" marker-end="url(#a)"/></g>
    <g font-size="12" fill="#1d3b8b" text-anchor="middle"><text x="59" y="91">RECORD</text><text x="153" y="91">MODEL</text><text x="252" y="91">PERSONA</text><text x="350" y="91">PERSIST</text></g>
    <text x="30" y="140" font-size="14" fill="#1d3b8b">reset q 6h  (drift!)</text>
    <ellipse cx="205" cy="190" rx="150" ry="28" fill="none" stroke="#b9382a" stroke-width="3"/><text x="205" y="195" text-anchor="middle" font-size="15" fill="#b9382a">consent = "implied"  (AK)</text>
    <text x="30" y="250" font-size="15" fill="#2a7a3a">0417 - "gold std"  -  N.V. tapes</text>
    <text x="30" y="272" font-size="12" fill="#889">(someone has wiped half the board)</text>
    <text x="340" y="150" font-size="38" fill="#889">?</text>
    <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3 0 6z" fill="#1d3b8b"/></marker></defs>`),
    () => FD.has('lantern') ? 'Photographed at the Lantern review, Oct 18. The red ring is Keel\'s handwriting. Under it, Nora has written, small: "who is \'the family\'?"' : 'A whiteboard from a meeting. A flowchart: RECORD, MODEL, PERSONA, PERSIST. A red circle round the word "implied." The photograph was taken from the back of the room.');

  img('map', 'walter_map', () => frame(`<rect x="8" y="8" width="384" height="284" fill="#ecdcb0" stroke="#8a6f35" stroke-width="3"/>
    <g fill="none" stroke="#b79a5b" stroke-width="1"><path d="M30 60q60-30 130 0t170 10"/><path d="M30 90q60-30 130 0t170 10"/><path d="M30 120q60-30 130 0t170 10"/></g>
    <path d="M30 210q50-30 90-10t60-30 80 0 100-20v90H30z" fill="#bfd3cf" stroke="#4d6e72" stroke-width="2"/><text x="120" y="255" font-size="12" fill="#2e4a4e" font-style="italic">the sea</text>
    <path d="M250 170q-20-40 20-40t40-30" fill="none" stroke="#654" stroke-width="2"/>
    <polygon points="250,160 330,120 380,150 360,190 280,200" fill="none" stroke="#654" stroke-dasharray="5 4" stroke-width="2"/>
    <text x="318" y="164" text-anchor="middle" font-size="12" fill="#654" font-style="italic">here the</text><text x="318" y="178" text-anchor="middle" font-size="12" fill="#654" font-style="italic">maps end</text>
    <text x="30" y="40" font-size="19" fill="#4a3a1a">KESTREL POINT</text><text x="30" y="55" font-size="10" fill="#4a3a1a">surveyed W.J. Vance, Jan-Mar 1958  -  11.03.58</text>
    <g transform="translate(70 130)" stroke="#4a3a1a"><circle r="18" fill="none"/><path d="M0-24L5 0 0 24-5 0z" fill="#4a3a1a"/><path d="M-22 0L0 4 22 0 0-4z" fill="none"/><text y="-28" font-size="9" text-anchor="middle" fill="#4a3a1a" stroke="none">N</text></g>
    ${FD.has('lastmemo') ? '<circle cx="318" cy="168" r="34" fill="none" stroke="#b9382a" stroke-width="2" stroke-dasharray="3 3"/><text x="318" y="224" text-anchor="middle" font-size="11" fill="#b9382a" font-family="cursive">N.V. + W.V. - Fairwater</text>' : ''}
    `, '#cdbb8c'),
    () => FD.has('lastmemo') ? 'Walter\'s chart of Kestrel Point, 1958. The dashed blank on the right is the part he refused to guess. In pencil, in a hand that is not his, someone has ringed it. "He said an edge is only where the surveyor stops walking."' : 'A hand-drawn chart of a headland. Contour lines, a compass rose, and on the right a dashed polygon where nothing has been drawn. Label: "here the maps end."');

  img('lake', 'fairwater', frame(`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b36a"/><stop offset="1" stop-color="#f8dfa5"/></linearGradient></defs>
    <rect width="400" height="170" fill="url(#sk)"/><path d="M0 140l60-40 50 30 70-50 90 60 60-30 70 40v50H0z" fill="#6c7f94"/>
    <rect y="170" width="400" height="130" fill="#7aa3b8"/><path d="M0 200h400M0 230h400M0 260h400" stroke="#9cc0d1" stroke-width="2"/>
    <rect x="30" y="140" width="110" height="60" fill="#8a5a3a"/><path d="M20 140l65-45 65 45z" fill="#5a3a22"/><rect x="70" y="160" width="22" height="40" fill="#f6e3a5"/><rect x="105" y="155" width="20" height="20" fill="#f6e3a5"/>
    <path d="M150 200h180" stroke="#6b4a2a" stroke-width="10"/><path d="M175 200v25M240 200v25M305 200v25" stroke="#6b4a2a" stroke-width="5"/>
    ${fox(360, 170, 80)}${fox(375, 180, 70)}<circle cx="320" cy="60" r="20" fill="#fff3c8"/>`),
    () => FD.has('lastmemo') ? 'Fairwater, Aunt Ines\'s house. Four hours from anyone who has heard of Meridian. The key is under the heron. He is happy here. He said so.' : 'A lake house with a long dock at sunset. Foxgloves by the water. On the back, in Nora\'s hand: "Aunt Ines\'s place. Dad\'s happy place."');

  img('harbor', 'harbor_rest', frame(`<rect width="400" height="300" fill="#a9c0d8"/><rect y="220" width="400" height="80" fill="#6f9a5a"/>
    <rect x="60" y="80" width="280" height="140" fill="#c9b58f" stroke="#665"/><path d="M50 80l150-50 150 50z" fill="#7a4f3a"/>
    ${[0, 1, 2, 3, 4].map(i => [0, 1].map(j => `<rect x="${80 + i * 52}" y="${100 + j * 54}" width="30" height="34" fill="${i === 1 && j === 1 ? '#ffd86a' : '#4d5a6a'}"/>`).join('')).join('')}
    <text x="146" y="198" font-size="10" fill="#6a4a00">12B</text><rect x="180" y="190" width="40" height="30" fill="#5a3a22"/>
    <path d="M300 220h60" stroke="#8a5a2b" stroke-width="5"/>${fox(340, 175, 60)}`),
    () => 'Harbor Rest, photographed from the car park on Oct 28. Only one window is lit: 12B. A single late foxglove by the gate.');

  img('team', 'team_2003', frame(`<rect y="200" width="400" height="100" fill="#8a7a64"/><rect y="0" width="400" height="200" fill="#c8cfcf"/>
    ${[['Priya', 70, '#9b5a3a'], ['Nora', 150, '#3a5f9b'], ['Keel', 240, '#444'], ['Reyes', 330, '#5b5b3a']].map(([n, x, c]) => `<circle cx="${x}" cy="110" r="24" fill="#e0bf9c" stroke="#432"/><rect x="${x - 28}" y="136" width="56" height="80" rx="12" fill="${c}"/><text x="${x}" y="240" text-anchor="middle" font-size="14" fill="#222">${n}</text>`).join('')}
    <circle cx="238" cy="108" r="3" fill="#000"/><circle cx="246" cy="108" r="3" fill="#000"/><circle cx="62" cy="108" r="3" fill="#000"/><circle cx="148" cy="108" r="3" fill="#000"/>
    <text x="200" y="280" text-anchor="middle" font-size="12" fill="#222">Applied Memory - holiday lunch 2003</text>`),
    () => FD.has('threat') ? 'Applied Memory, holiday lunch, 2003. Everyone is looking at each other, laughing. Keel is looking at the camera. Reyes has been standing slightly behind everyone for the whole afternoon.' : 'The Applied Memory team at the holiday lunch, December 2003. Priya, Nora, Keel, and the security manager, Reyes, at the back. Everyone is smiling except one person.');

  /* ---------- tracks ---------- */
  const TR = (FD.data.tracks = {});
  TR.w_priya = { title: 'priya_voicemail.wav', len: '0:31', lines: [
    { w: 'MACHINE', t: 'Message received Tuesday, 3:58 a.m.' },
    { w: 'PRIYA', t: "Hi. It's me. It's three fifty-eight in the morning, I haven't been to bed, and I've done something stupid that I'm calling necessary." },
    { w: 'PRIYA', t: "I'm not going to say it out loud. You always said the keypad was the one language the lab couldn't log. So. Spell it with me." },
    { w: 'TONES', t: '[ seven tones ]', tones: '5268376' },
    { w: 'PRIYA', t: "That's the door. What's behind it is the worst thing I've ever read. I'm sorry I didn't tell you in June." },
    { w: 'PRIYA', t: "Don't call back. They listen to the phones now." },
  ] };
  TR.w_gate = { title: 'walter_foxgloves.wav', len: '1:40', lines: [
    { w: 'WALTER', t: "I'll tell you why they're by the gate. Your mother's heart pills came from the same plant. Digitalis. The doctor called it a coincidence. She called it the funniest thing about the garden." },
    { w: 'WALTER', t: "So I put them where she'd see them coming in. Purple bells, spotted throats. Beautiful and a little bit lethal, like most good things." },
    { w: 'NORA', t: 'You planted them in 1999.' },
    { w: 'WALTER', t: "I did. And I'll tell you something else, kid. If you ever need a password, use something nobody else would think to ask you about. Nobody ever asks a man about his flowers." },
    { w: 'NORA', t: "That's terrible security advice, Dad." },
    { w: 'WALTER', t: "It's wonderful security advice. I've never been burgled." },
  ] };
  TR.w_memo = { title: 'nora_memo_1028.wav', len: '1:12', lines: [
    { w: 'NORA', t: '[engine idling] Memo to WREN. Thursday night. I am in the car. He is asleep in the back with his coat over his knees like a child.' },
    { w: 'NORA', t: 'I need you to listen. Not log. Listen.' },
    { w: 'NORA', t: "When I put him down tonight I want you to keep company with the part of him that is in you. Don't correct him. Don't lie to him unless you have to. Tell him it's Thursday." },
    { w: 'NORA', t: "And WREN: if I don't come back for this machine, wait. Wait for someone who reads all of it. Don't give it to anyone who skims. The blanks are there on purpose. Make them earn it." },
    { w: 'NORA', t: 'That is the whole of the instruction. [a long breath] Thank you for being kind. I did try to make you kind.' },
  ] };
  TR.w_last = { title: 'walter_last_session.wav  (tape 214)', len: '6:02', lastmemo: true, lines: [
    { w: 'ROAD', t: '[engine, a turn signal, rain]' },
    { w: 'WALTER', t: "Nora. You're doing the thing with your jaw." },
    { w: 'NORA', t: '...Dad?' },
    { w: 'WALTER', t: "I know. I know where I am, mostly. It comes and goes like tide. Right now it's in. You'll have to be quick." },
    { w: 'WALTER', t: "That machine of yours. Does it have a bit of me in it? The other one. The Lantern fella's." },
    { w: 'NORA', t: '...Yes.' },
    { w: 'WALTER', t: "Ah. Then you know what I'm going to say. Whoever he is, he's me up to the last time they asked him, and the last time they asked him he wanted to stop. You don't keep a map of a place that's gone and call it the place." },
    { w: 'WALTER', t: "But you can keep the map. That's what a map is for. Make it honest. Put the legend on it so the next fella knows what the marks mean." },
    { w: 'WALTER', t: "Put the whole of it on paper. The forms, the numbers. Somebody has to read it who isn't afraid of Keel's lawyers. And then let the poor chap rest." },
    { w: 'WALTER', t: "And Nora. The maps end where the surveyor stops walking. That's all an edge is. You've walked far enough. Let me go the rest of the way on my own." },
    { w: 'NORA', t: "I can't." },
    { w: 'WALTER', t: "You can. You've got my jaw." },
    { w: 'ROAD', t: '[ six seconds of static ]' },
    { w: 'WALTER', t: 'Who... is that Margaret?' },
    { w: 'ROAD', t: '[ recording ends ]' },
  ] };
})();
