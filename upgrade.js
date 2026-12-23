// Sort the Story add-on: extra Learn slides + "My Cards" mode.
// Add <script src="upgrade.js"></script> just before </body>.
(() => {
document.head.insertAdjacentHTML('beforeend', `<style>
.q{margin:14px 0}.q .btn{min-height:44px}.q .ok{background:var(--ok);color:#fff}.q .no{background:var(--bad);color:#fff}
.tbl{width:100%;max-width:480px;margin:auto;border-collapse:collapse;text-align:center}.tbl td,.tbl th{border-bottom:2px solid var(--line);padding:8px}
.mv{display:flex;gap:12px;align-items:center;flex-wrap:wrap;justify-content:center;border-bottom:2px solid var(--panel);padding:8px}.code{display:inline-block;margin:6px 10px;white-space:nowrap}.sheet .circ{width:34px;height:34px;margin:2px;padding:0}.mv input{width:60px;font:inherit}
#custom{text-align:center}#cv{border:3px solid var(--navy);border-radius:12px;background:#fff;touch-action:none;cursor:crosshair}
.field{font:inherit;padding:8px;border:2px solid var(--navy);border-radius:8px;max-width:320px;width:100%}
.cx{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:12px;margin:16px 0}.cx .card{transition:transform .5s}
.face{position:relative;aspect-ratio:223/250;container-type:inline-size;background:#fff}
.face img,.cx .card .face img{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;image-rendering:auto}
.cap{position:absolute;inset:0;display:grid;place-content:center;padding:4cqw;text-align:center;font-family:var(--hand);font-weight:700;line-height:1.1;overflow-wrap:anywhere;pointer-events:none}
.cap.low{top:auto}
#custom .face{width:min(100%,320px);margin:auto}#custom .cx .face{width:100%}#cv{width:100%;height:100%;display:block}
nav{flex-wrap:wrap}.dl{position:relative}.dl summary{list-style:none;cursor:pointer}.dl div{position:absolute;right:0;top:52px;background:#fff;border:3px solid var(--navy);border-radius:12px;min-width:230px;z-index:40}.dl a{display:block;padding:12px 16px;color:var(--navy);text-decoration:none;font-weight:700}.dl a:hover{background:var(--panel)}.cx .pun i.hot{background:#9a6a3a}
.pop{position:fixed;inset:0;background:#1F3F5299;display:grid;place-items:center;z-index:60;padding:16px}.pop>div{background:var(--cream);border:3px solid var(--navy);border-radius:18px;padding:24px;text-align:center}
.mk{display:flex;flex-wrap:wrap;gap:20px;justify-content:center;align-items:flex-start}.ed{flex:0 1 340px}.side{flex:0 1 240px}
.made{display:grid;grid-template-columns:1fr 1fr;gap:10px}.made .card.now{box-shadow:0 0 0 4px var(--teal)}
</style>`);

// Size typed text to fit its card
const fit = (el, text, img) => {
  const n = text.length, size = n <= 2 ? 50 : n <= 6 ? 22 : n <= 14 ? 15 : 11;
  el.textContent = text; el.style.fontSize = (img ? Math.min(size, 12) : size) + 'cqw'; el.classList.toggle('low', !!img);
};

// ---- Downloads
document.querySelector('nav').insertAdjacentHTML('beforeend', `<details class="dl"><summary class="tab"><svg class="ic"><use href="#i-down"/></svg><span>Downloads</span></summary><div><a href="chapter.pdf" download="Sort-the-Story-Chapter.pdf">Download Chapter PDF</a><a href="template.pdf" download="Sort-the-Story-Template.pdf">Download Template PDF</a></div></details>`);
document.addEventListener('click', e => { const d = document.querySelector('.dl'); if (!e.target.closest('summary')) d.open = false });

// ---- Learn
window.ans = (b, ok) => { b.classList.add(ok ? 'ok' : 'no'); b.parentNode.querySelector('output').textContent = ok ? 'Correct!' : 'Try again.' };
const q = (text, opts, right) => `<div class="q"><b>${text}</b><br>${opts.map((o, i) => `<button class="btn" onclick="ans(this,${i == right})">${o}</button>`).join('')}<br><output aria-live="polite"></output></div>`;
const slide = (title, body) => () => `<div class="hand">${title}</div>${body}`;
const panel = (h, p) => `<div class="panel"><h2>${h}</h2>${p}</div>`;

const history = slide('Cards that talk to computers',
  `<p>Computers collect names, pictures, songs, messages and maps. They <b>organise</b> them so they are easier to find and use.</p><p>Long before screens and keyboards, punch cards were one way to give early computers information and instructions.</p>`
  + q('How many choices does each punch position have?', ['1', '2', '3'], 1)
  + q('What is the code for O U O?', ['101', '010', '001'], 1));

const ready = slide('Get ready: make your cards',
  `<div class="flow">${['Find the Story Cards on page 131 of your book.', 'Cut out the eight cards along the outside lines.', 'Punch the cards. Your teacher will show you where and how.', 'Keep them in one stack. Ask for the sorting stick.'].map((t, i) => `<div><span class="n">${i + 1}</span>${t}</div>`).join('')}</div>`
  + panel('Look at the codes', `<table class="tbl"><tr><th>Punch</th><th>Looks like</th><th>Code</th></tr><tr><td>O</td><td>a round hole</td><td>0</td></tr><tr><td>U</td><td>an opening at the top</td><td>1</td></tr></table>`)
  + q('How many different patterns can three positions make?', ['3', '6', '8'], 2));

const patterns = slide('Be a pattern detective',
  `<p><b>Pattern recognition</b> means noticing things that repeat or follow a rule. People and computers use patterns to find clues and solve problems.</p>`
  + q('What happens to the number of codes when you add one circle?', ['It grows by 1', 'It doubles', 'It stays the same'], 1)
  + q('How can you list codes so none is repeated?', ['Colour at random', 'Change them in a fixed order and check each one', 'Use only white'], 1)
  + panel('The big idea', '<p>A pattern can help you make a careful guess about what might come next.</p><p><b>Think:</b> Which of your codes look alike? Which details make them different?</p>'));

const shapes = { A: 'md', B: 'mmd', C: 'mdd', D: 'dmd', E: 'mmmmddd', F: 'dmdd', G: 'mdmmmd', H: 'dmdmdm', I: 'mmmdmmd', J: 'ddmmddddm' };
window.chk = b => { const r = b.parentNode, s = shapes[r.dataset.k], [m, v] = r.querySelectorAll('input'); r.querySelector('output').textContent = +m.value == s.split('m').length - 1 && +v.value == s.split('d').length - 1 ? 'Correct!' : 'Count again.' };
const wave = s => `<svg viewBox="0 0 ${s.length * 40} 44" style="width:${s.length * 30}px;max-width:100%;height:44px" role="img" aria-label="Zigzag pattern"><path fill="none" stroke="currentColor" stroke-width="3" d="M0 22${[...s].map(c => `h10l10 ${c == 'm' ? -18 : 18}l10 ${c == 'm' ? 18 : -18}h10`).join('')}"/></svg>`;

const dots = slide('White and black dots',
  `<p>Each circle can be white or black: two choices, just like O and U.</p><p class="big">1 circle: <i class="d" role="img" aria-label="white"></i> <i class="d b" role="img" aria-label="black"></i> = 2 codes<br>2 circles: <i class="d" role="img" aria-label="white"></i><i class="d" role="img" aria-label="white"></i> <i class="d" role="img" aria-label="white"></i><i class="d b" role="img" aria-label="black"></i> <i class="d b" role="img" aria-label="black"></i><i class="d" role="img" aria-label="white"></i> <i class="d b" role="img" aria-label="black"></i><i class="d b" role="img" aria-label="black"></i> = 4 codes</p><p>Every new circle <b>doubles</b> the codes: all the old codes with a white circle, then all of them again with a black one. Order matters, so <i class="d" role="img" aria-label="white"></i><i class="d b" role="img" aria-label="black"></i> and <i class="d b" role="img" aria-label="black"></i><i class="d" role="img" aria-label="white"></i> are different.</p>`
  + q('How many codes can 3 circles make?', ['6', '8', '9'], 1)
  + q('Which code is different from <i class="d b" role="img" aria-label="black"></i><i class="d" role="img" aria-label="white"></i>?', ['<i class="d b" role="img" aria-label="black"></i><i class="d" role="img" aria-label="white"></i>', '<i class="d" role="img" aria-label="white"></i><i class="d b" role="img" aria-label="black"></i>', 'Neither'], 1));

const hills = slide('Mountains and valleys',
  `<p>A line that goes <b>up</b> to a point makes a <b>mountain</b>. A line that goes <b>down</b> to a point makes a <b>valley</b>. Count each shape, one at a time, from left to right.</p><p style="text-align:center">${wave('m')} Mountain &nbsp; ${wave('d')} Valley</p>`
  + q(`How many mountains? <br>${wave('mmd')}<br>`, ['1', '2', '3'], 1)
  + q(`Which is there more of? <br>${wave('dmd')}<br>`, ['Mountains', 'Valleys', 'Both the same'], 1)
  + `<div style="text-align:center"><button class="btn alt" onclick="go('practice')">Go to Practice</button></div>`);

const talk = slide('Talk about it',
  q('We sorted right, middle, left. What is such a set of ordered steps called?', ['A guess', 'An algorithm', 'A punch'], 1)
  + panel('Discuss with a partner', '<ol><li>Why did the mixed-up cards not tell a clear story?</li><li>What might happen if we sorted from left to right?</li><li>Where do you see organised information at school or home?</li><li>How do you know that no two codes are the same?</li></ol>')
  + panel('Challenge', `<p><b>Spell and sort:</b> write one letter of your name or a favourite word on each card.</p><p><b>Sketch and sort:</b> draw one event of your own story on each card.</p><button class="btn alt" onclick="myCards()">Make my own cards</button>`));

L.splice(1, 0, history);
L.splice(3, 0, ready, patterns);
L.splice(3, 0, dots);
L.push(hills, talk);

// ---- Practice
document.querySelector('.tab[data-v="try"]').insertAdjacentHTML('beforebegin', `<button class="tab" data-v="practice" aria-selected="false" onclick="go('practice')"><svg class="ic"><use href="#i-check"/></svg><span>Practice</span></button>`);
const sheet = n => `<div class="sheet" data-n="${n}">${Array.from({ length: 2 ** n }, (_, i) => `<span class="code"><small>${i + 1}</small>${`<button class="circ" aria-label="Circle" aria-pressed="false" onclick="flip(this)"></button>`.repeat(n)}</span>`).join('')}<p><output aria-live="polite">Tap a circle to colour it.</output></p></div>`;
window.flip = b => {
  b.setAttribute('aria-pressed', b.classList.toggle('b'));
  const box = b.closest('.sheet'), codes = [...box.querySelectorAll('.code')].map(c => [...c.querySelectorAll('.circ')].map(x => +x.classList.contains('b')).join(''));
  const found = new Set(codes).size;
  box.querySelector('output').textContent = found == codes.length ? `Well done! All ${found} codes are different.` : `${found} different codes so far, out of ${codes.length}.`;
};
const detective = [
  ['What happens to the number of possible codes when you add one more circle?', 'It doubles.'],
  ['How can you change just one circle to make a new code?', 'Turn one white circle black, or one black circle white.'],
  ['Which codes look alike? Which details make them different?', 'For example, <i class="d b" role="img" aria-label="black"></i><i class="d" role="img" aria-label="white"></i> and <i class="d" role="img" aria-label="white"></i><i class="d b" role="img" aria-label="black"></i> both have one black circle, but in different places.'],
  ['Can you find a way to list your codes so that none is repeated?', 'Write all the codes for one circle less, once ending in white and once ending in black.']];
document.querySelector('main').insertAdjacentHTML('beforeend', `<section class="view" id="practice"><h2 style="font-size:3rem">Practice</h2>
${panel('See and solve', `<p>Colour the circles to make every code different.</p>${[1, 2, 3].map(n => `<h3>${n} circle${n > 1 ? 's' : ''}</h3>${sheet(n)}`).join('')}${q('So how many codes do 3 circles make?', ['6', '8', '12'], 1)}`)}
${panel('Four circles', `<p>Four circles can make 16 codes. Tip: change one circle at a time.</p>${sheet(4)}`)}
${panel('Be a pattern detective', detective.map(([t, a], i) => `<div class="q"><b>${i + 1}. ${t}</b><input class="field" style="display:block;max-width:100%" aria-label="Answer ${i + 1}"><details><summary>See a sample answer</summary>${a}</details></div>`).join(''))}
${panel('Mountains and valleys', '<p>Count them. Which can you see more of?</p>' + Object.entries(shapes).map(([k, s]) => `<div class="mv" data-k="${k}"><b>${k}</b>${wave(s)}<label>Mountains <input type="number" min="0"></label><label>Valleys <input type="number" min="0"></label><button class="btn" onclick="chk(this)">Check</button><output></output></div>`).join(''))}
</section>`);

// ---- My Cards
// My cards lives inside Try It, with a switch between the two activities
const tryView = $('try'), story = document.createElement('div');
story.append(...tryView.childNodes);
tryView.innerHTML = '<div class="spd" role="group" aria-label="Choose an activity"><button class="btn sp2" aria-pressed="true">Story cards</button><button class="btn sp2" aria-pressed="false">My cards</button></div>';
tryView.append(story);
tryView.insertAdjacentHTML('beforeend', '<div id="custom" hidden></div>');
const swaps = tryView.querySelectorAll('.sp2');
const mode = mine => {
  story.hidden = mine; $('custom').hidden = !mine;
  swaps.forEach((x, i) => { const on = i == +mine; x.setAttribute('aria-pressed', on); x.classList.toggle('alt', on) });
  if (!mine) layout();
};
swaps.forEach((x, i) => x.onclick = () => mode(i == 1));
swaps[0].classList.add('alt');
window.myCards = () => { go('try'); mode(true) };
document.querySelector('#home .btn:not(.alt)').insertAdjacentHTML('beforebegin', `<button class="btn" onclick="go('practice')"><svg class="ic"><use href="#i-check"/></svg>Practice</button>`);
document.head.insertAdjacentHTML('beforeend', `<style>
.mine{max-width:326px;margin:0 auto 10px}#custom .num{width:36px;height:36px;line-height:32px;font-size:1.2rem}#custom .mine #cv{border:0;border-radius:0}
#printArea{display:none}
@page{size:A4 portrait;margin:10mm}
@media print{
html,body{background:#fff!important;padding:0!important;margin:0!important;min-height:0!important}
body::before,body>*:not(#printArea){display:none!important}
#printArea{display:grid;grid-template-columns:repeat(3,60mm);gap:4mm;justify-content:center;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pc{width:60mm;border:.5mm solid #000;break-inside:avoid;position:relative;color:#000}
.pc>svg{display:block;width:100%;border-bottom:.3mm solid #999}
.pc>b{position:absolute;left:2mm;top:14mm;width:9mm;height:9mm;border:.5mm solid #000;border-radius:50%;background:#fff;display:grid;place-items:center;font:700 16pt sans-serif}}
</style>`);
document.body.insertAdjacentHTML('beforeend', '<div id="printArea"></div>');

const box = $('custom'), TOTAL = 8, NAMES = ['Left', 'Middle', 'Right'];
let cards = [], at = 0, ord = [], lock = false;

// Card 1 = OOO, 2 = OOU ... 8 = UUU (0 = O, 1 = U)
const bin = s => s.toString(2).padStart(3, '0');
const punch = s => `<div class="pun">${[...bin(s)].map(b => `<i class="${b == '1' ? 'U' : 'O'}"></i>`).join('')}</div><span class="num">${s + 1}</span>`;
const face = (c, i) => `<div class="face">${c.img ? `<img alt="Card ${i + 1} drawing" src="${c.img}">` : ''}<div class="cap"></div></div>`;
const printBtn = '<button class="btn" id="print">Print cards / Save as PDF</button>';

// Real-size hole strip (60 x 12 mm), same hole positions on every card
const holeSvg = s => `<svg viewBox="0 0 60 12" fill="none" stroke="#000" stroke-width=".5">${[...bin(s)].map((b, i) => {
  const x = 12 + i * 18;
  return b == '1' ? `<path d="M${x - 3} 0V7a3 3 0 0 0 6 0V0"/>` : `<circle cx="${x}" cy="7" r="3"/>`;
}).join('')}</svg>`;

async function printCards() {
  const area = $('printArea'); area.innerHTML = '';
  cards.forEach((c, i) => {
    const d = document.createElement('div'); d.className = 'pc';
    d.innerHTML = `${holeSvg(i)}${face(c, i)}<b>${i + 1}</b>`;
    fit(d.querySelector('.cap'), c.text, c.img); area.append(d);
  });
  await Promise.all([...area.querySelectorAll('img')].map(im => im.decode().catch(() => {})));
  window.print();
}

function setup() {
  box.innerHTML = `<h2>Make my cards</h2><p>Make ${TOTAL} cards of your own, then shuffle and sort them.</p><button class="btn alt" id="start">Start drawing</button>`;
  $('start').onclick = () => { cards = Array.from({ length: TOTAL }, () => ({ img: '', text: '' })); at = 0; edit() };
}

function edit() {
  const c = cards[at], last = at == TOTAL - 1;
  box.innerHTML = `<div class="mk"><div class="ed"><h2>Card ${at + 1} of ${TOTAL}</h2><p>Draw, type, or both.</p><div class="card mine">${punch(at)}<div class="face"><canvas id="cv" width="223" height="250"></canvas><div class="cap" id="pre"></div></div></div><input class="field" id="txt" maxlength="40" placeholder="Type a letter or sentence"><br><button class="btn" id="clr">Clear drawing</button><br><button class="btn" id="bk" ${at ? '' : 'disabled'}>Back</button><button class="btn alt" id="fw">${last ? 'Finish and shuffle' : 'Next card'}</button><br>${printBtn}</div><aside class="side"><h2>My cards so far</h2><div class="made" id="made"></div></aside></div>`;
  const cv = $('cv'), x = cv.getContext('2d'); let down = false;
  $('txt').value = c.text;
  const preview = () => { fit($('pre'), c.text, c.img); showMade() }; preview();
  if (c.img) { const im = new Image(); im.onload = () => x.drawImage(im, 0, 0); im.src = c.img }
  x.lineWidth = 4; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#1F3F52';
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 223 / r.width, (e.clientY - r.top) * 250 / r.height] };
  cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); x.beginPath(); x.moveTo(...pt(e)); x.lineTo(...pt(e)); x.stroke() };
  cv.onpointermove = e => { if (down) { x.lineTo(...pt(e)); x.stroke() } };
  cv.onpointerup = cv.onpointercancel = () => { if (!down) return; down = false; c.img = cv.toDataURL(); preview() };
  $('clr').onclick = () => { x.clearRect(0, 0, 223, 250); c.img = ''; preview() };
  $('txt').oninput = e => { c.text = e.target.value; preview() };
  $('bk').onclick = () => { at--; edit() };
  $('fw').onclick = () => { if (last) play(); else { at++; edit() } };
  $('print').onclick = printCards;
}

function showMade() {
  const list = $('made'); list.innerHTML = '';
  cards.forEach((c, i) => {
    if (!c.img && !c.text) return;
    const d = document.createElement('div'); d.className = i == at ? 'card now' : 'card';
    d.innerHTML = punch(i) + face(c, i);
    fit(d.querySelector('.cap'), c.text, c.img); list.append(d);
  });
  if (!list.children.length) list.textContent = 'Nothing yet.';
}

const sorted = () => ord.every((s, i) => s == i);

function play() {
  lock = false;
  box.innerHTML = `<h2>Sort my cards</h2><p>Choose a hole for the stick. Tip: start at the right and move left.</p><div>Put the stick in hole: ${NAMES.map(n => `<button class="btn alt hole">${n}</button>`).join('')}</div><small>The first card is the front of the stack.</small><div class="spd" role="group" aria-label="Stick speed"><span class="hand">Speed</span>${[[2, 'Slow'], [1, 'Normal'], [0.4, 'Fast']].map(([v, t]) => `<button class="btn sp" data-s="${v}" aria-pressed="${sp == v}" onclick="setSpd(${v})">${t}</button>`).join('')}</div><div class="cx" id="row"></div><button class="btn" id="mix">Shuffle again</button><button class="btn" id="new">Make new cards</button>${printBtn}`;
  const els = cards.map((c, s) => {
    const d = document.createElement('div'); d.className = 'card';
    d.innerHTML = punch(s) + face(c, s);
    fit(d.querySelector('.cap'), c.text, c.img); return d;
  });
  const row = $('row'), show = () => ord.forEach(s => row.append(els[s]));
  const mix = () => {
    ord = cards.map((_, i) => i);
    do { for (let i = ord.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [ord[i], ord[j]] = [ord[j], ord[i]] } } while (sorted());
    show();
  };
  mix();
  let asked = false;
  $('mix').onclick = () => { if (!lock) mix() };
  $('new').onclick = () => { if (lock) return; if (asked) return setup(); asked = true; $('new').textContent = 'Tap again to erase these cards' };
  $('print').onclick = printCards;
  box.querySelectorAll('.hole').forEach((btn, p) => btn.onclick = () => {
    if (lock) return; lock = true;
    const up = s => bin(s)[p] == '0';
    els.forEach((e, s) => { e.querySelectorAll('.pun i')[p].classList.add('hot'); e.classList.toggle('lift', up(s)) });
    setTimeout(() => {
      const old = els.map(e => e.getBoundingClientRect());
      ord = [...ord.filter(up), ...ord.filter(s => !up(s))]; show();
      els.forEach((e, s) => { const r = e.getBoundingClientRect(); e.animate([{ transform: `translate(${old[s].x - r.x}px,${old[s].y - r.y}px)` }, { transform: 'none' }], 600 * sp) });
      setTimeout(() => {
        els.forEach(e => { e.classList.remove('lift'); e.querySelectorAll('.hot').forEach(h => h.classList.remove('hot')) });
        lock = false; if (sorted()) popup(mix);
      }, 700 * sp);
    }, 900 * sp);
  });
}

function popup(mix) {
  const d = document.createElement('div'); d.className = 'pop';
  d.innerHTML = `<div role="dialog" aria-modal="true" aria-label="Sorted"><h2>It is sorted!</h2><p>Your story is back in order.</p><button class="btn alt">Shuffle again</button><button class="btn">See my cards</button></div>`;
  const [again, see] = d.querySelectorAll('button');
  again.onclick = () => { d.remove(); mix() }; see.onclick = () => d.remove();
  document.body.append(d); again.focus();
}
setup();
// ---- Collapsible navbar for phones
document.querySelector('svg defs').insertAdjacentHTML('beforeend', '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol><symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol><symbol id="i-down" viewBox="0 0 24 24"><path d="M12 3v12M7 11l5 5 5-5M4 21h16"/></symbol>');
document.head.insertAdjacentHTML('beforeend', `<style>
.d{display:inline-block;width:.7em;height:.7em;margin:0 1px;border:2px solid var(--navy);border-radius:50%;background:#fff}.d.b{background:var(--navy)}
#menu{display:none}
@media(max-width:760px){
#menu{display:grid;place-items:center;margin-left:auto;width:46px;height:46px;border:2px solid var(--navy);border-radius:12px;background:#fff;cursor:pointer}
header nav{display:none;position:absolute;top:100%;left:0;right:0;margin:0;padding:8px 16px;flex-direction:column;flex-wrap:nowrap;max-height:70vh;overflow-y:auto;background:var(--cream);border-bottom:3px solid var(--navy)}
header nav.open{display:flex}
nav .tab{width:100%;justify-content:flex-start;flex:none}nav .tab span{display:inline}
.dl div{position:static;margin-top:4px}}
</style>`);
const nav = document.querySelector('nav');
nav.id = 'mainnav';
nav.insertAdjacentHTML('beforebegin', '<button id="menu" aria-controls="mainnav"></button>');
const menu = open => {
  nav.classList.toggle('open', open);
  $('menu').setAttribute('aria-expanded', open); $('menu').setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  $('menu').innerHTML = `<svg class="ic"><use href="#i-${open ? 'close' : 'menu'}"/></svg>`;
};
menu(false);
$('menu').onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!e.composedPath().includes($('menu')) && (!e.composedPath().includes(nav) || e.target.closest('button.tab, a'))) menu(false) });
document.addEventListener('keydown', e => { if (e.key == 'Escape') menu(false) });
})();