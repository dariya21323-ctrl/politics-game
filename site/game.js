{
// ---------- הגדרות המשחק (מתוך docs/GAME_DESIGN.md) ----------
const READ_MS = 3000, ANSWER_MS = 30000, HURRY_MS = 5000, WRONG_MS = 500, MAX_NO_BONUS = 7;
const ERAS = [
  { n: 'מצב הטבע', y: -12000, c: '#16261a' },
  { n: 'שבט', y: -9000, c: '#4a2614' },
  { n: 'כפר', y: -6000, c: '#4b4120' },
  { n: 'עיר', y: -3500, c: '#5a4630' },
  { n: 'ממלכה', y: 1000, c: '#3b3e48' },
  { n: 'דיקטטורה', y: 1930, c: '#2b2c2e' },
  { n: 'פרלמנט', y: 1950, c: '#1e4057' },
  { n: 'ראש ממשלה', y: 1990, c: '#22305e' },
  { n: 'השליט הקפיטליסטי', y: 2026, c: '#3c1352' }
];
const TIERS = {
  elite: { n: 'אליטה', f: 1, p: 100 },
  parliament: { n: 'פרלמנט', f: 5 / 6, p: 80 },
  ruler: { n: 'שליט', f: 2 / 3, p: 65 },
  bourgeois: { n: 'בורגני', f: 1 / 2, p: 50 },
  prole: { n: 'פרולטריון', f: 0, p: 0 }
};
const TIER_ORDER = ['elite', 'parliament', 'ruler', 'bourgeois'];

// סמל לכל דרגה (SVG מקורי, בצבע זהב)
const laurel = (() => {   // זר דפנה: שני ענפים שעולים מלמטה ונפתחים למעלה
  let l = '';
  for (let i = 0; i < 7; i++) {
    const th = 110 + i * 19, r = th * Math.PI / 180;
    const x = 32 + Math.cos(r) * 23, y = 36 + Math.sin(r) * 23;
    l += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.4" ry="7" transform="rotate(${th} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    l += `<ellipse cx="${(64 - x).toFixed(1)}" cy="${y.toFixed(1)}" rx="3.4" ry="7" transform="rotate(${-th} ${(64 - x).toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return l;
})();
const ICONS = {
  elite: `${laurel}<path d="M32 22l3 6.2 6.8 1-4.9 4.8 1.2 6.8L32 37.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1z"/>`,
  parliament: `<rect x="31" y="3" width="2" height="8"/><path d="M33 3h7v4h-7z"/><path d="M16 22a16 13 0 0 1 32 0z"/><rect x="10" y="23" width="44" height="4" rx="1"/><rect x="14" y="29" width="5" height="20"/><rect x="24" y="29" width="5" height="20"/><rect x="35" y="29" width="5" height="20"/><rect x="45" y="29" width="5" height="20"/><rect x="8" y="51" width="48" height="6" rx="1.5"/>`,
  ruler: `<path d="M9 46 5 17l14 11 13-17 13 17 14-11-4 29z"/><circle cx="5" cy="15" r="3.5"/><circle cx="32" cy="9" r="3.5"/><circle cx="59" cy="15" r="3.5"/><rect x="9" y="49" width="46" height="7" rx="2"/>`,
  bourgeois: `<path d="M21 10h22l-1 30H22z"/><rect x="21.5" y="33" width="21" height="5" fill="#6b4f22"/><path d="M8 44c6-4 42-4 48 0 0 4-6 6-24 6S8 48 8 44z"/>`,
  prole: `<g transform="rotate(-38 32 34)"><rect x="29" y="22" width="6" height="38" rx="2"/><path d="M16 10h30a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H16l-7-7z"/></g>`
};
const iconSvg = k => `<svg viewBox="0 0 64 64" fill="currentColor" stroke="currentColor" stroke-width="0">${ICONS[k]}</svg>`;

// אנימציית כניסה מלמטה
function slideIn(el) { el.classList.remove('slide-in'); void el.offsetWidth; el.classList.add('slide-in'); }

// ---------- ניקוי איות ----------
const FINALS = { 'ם': 'מ', 'ן': 'נ', 'ץ': 'צ', 'ף': 'פ', 'ך': 'כ' };
function norm(s) {
  return String(s).toLowerCase()
    .replace(/[֑-ׇ]/g, '')            // ניקוד וטעמים
    .replace(/[׳״'"`]/g, '')                     // גרשיים
    .replace(/[-־–—_.,;:!?()\[\]]/g, ' ')        // מקפים ופיסוק
    .replace(/[םןץףך]/g, ch => FINALS[ch])       // אותיות סופיות
    .replace(/וו/g, 'ו').replace(/יי/g, 'י')     // כתיב מלא/חסר
    .split(/\s+/).filter(Boolean)
    .map(w => (w.length > 3 && w[0] === 'ה') ? w.slice(1) : w) // ה' הידיעה
    .join(' ');
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
const allowed = s => { const L = s.replace(/ /g, '').length; return L >= 9 ? 2 : L >= 5 ? 1 : 0; };

// מחזיר: {kind:'correct', ans} | {kind:'suggest', ans} | {kind:'wrong'}
function check(q, typed) {
  const t = norm(typed); if (!t) return { kind: 'wrong' };
  const list = [];
  for (const a of q.answers) for (const v of [a.display, ...a.variants]) list.push({ n: norm(v), a });
  const exact = list.filter(x => x.n === t).sort((x, y) => TIER_ORDER.indexOf(x.a.tier) - TIER_ORDER.indexOf(y.a.tier))[0];
  if (exact) return { kind: 'correct', ans: exact.a };
  for (const nb of q.neighbors || []) { const nn = norm(nb); if (lev(t, nn) <= allowed(nn)) return { kind: 'wrong' }; }
  let best = null;
  for (const x of list) { const d = lev(t, x.n); if (d <= allowed(x.n) && (!best || d < best.d)) best = { d, a: x.a }; }
  return best ? { kind: 'suggest', ans: best.a } : { kind: 'wrong' };
}

// ---------- שנים ----------
function yearAt(p) {
  if (!(p > 0)) p = 0;   // הגנה מערך לא תקין
  if (p >= ERAS.length - 1) return ERAS[ERAS.length - 1].y;
  const i = Math.floor(p), f = p - i;
  return Math.round(ERAS[i].y + f * (ERAS[i + 1].y - ERAS[i].y));
}
const fmtYear = y => y < 0 ? `${Math.abs(y).toLocaleString('he-IL')} לפנה״ס` : y < 1500 ? `${y} לספירה` : String(y);
const eraAt = p => ERAS[Math.max(0, Math.min(Math.floor((p || 0) + 1e-9), ERAS.length - 1))].n;

// ---------- מצב ----------
const $ = id => document.getElementById(id);
let slots = [], slotIdx = 0, isBackup = false, progress = 0, score = 0, log = [];
let started = false, phase = 'idle', deadline = 0, tick = null, pending = null, lastSent = '';
const q = () => slots[slotIdx][isBackup ? 'backup' : 'main'];

const railPct = p => 5 + 90 * Math.min(p, ERAS.length - 1) / (ERAS.length - 1);
function drawStrata() {
  const H = innerHeight;
  const intro = window.INTRO ? `<div class="layer" style="height:${H}px;background:#04060b">${INTRO()}</div>` : '';
  $('strata').innerHTML = intro + ERAS.map((e, i) => {
    const nxt = (ERAS[i + 1] || e).c;
    const scene = window.SCENES && SCENES[i];
    return scene ? `<div class="layer" style="height:${H}px;background:${e.c}">${scene()}</div>`
      : `<div class="layer" style="height:${H}px;background:linear-gradient(${e.c},${nxt})"><b>${e.n}</b></div>`;
  }).join('');
  // קווי שנים אופקיים ("זום"): קו כל רבע תקופה. הקו של המיקום הנוכחי נמצא תמיד באמצע המסך
  const top0 = (window.INTRO ? H : 0) + H / 2;
  let marks = '';
  for (let k = 0; k <= (ERAS.length - 1) * 4; k++) {
    const pp = k / 4, major = k % 4 === 0;
    const label = (major ? ERAS[pp].n + ' · ' : '') + fmtYear(yearAt(pp));
    marks += `<div class="mark${major ? ' major' : ''}" style="top:${pp * H}px"><span></span></div>`.replace('<span></span>', `<span>${label}</span>`);
  }
  $('strata').insertAdjacentHTML('beforeend', `<div class="marks" style="top:${top0}px">${marks}</div>`);
  $('rail').innerHTML = ERAS.map((e, i) => `<div class="tick" style="top:${railPct(i) - 5}%"><span>${e.n}</span></div>`).join('');
  setPos(progress, false);
}
function setPos(p, animate) {
  const s = $('strata'), pin = $('pin');
  s.style.transition = pin.style.transition = animate ? '' : 'none';
  const off = started && window.INTRO ? 1 : 0;   // שכבת הפתיחה נמצאת מעל מצב הטבע
  s.style.transform = `translateY(${-(p + off) * innerHeight}px)`;
  pin.style.top = railPct(p) + '%';
  [...$('rail').children].forEach((t, i) => t.classList.toggle('near', Math.abs(p - i) < 0.6)); // תווית שהסמן מכסה
}
function showYear(p) { const y = fmtYear(yearAt(p)); $('year').textContent = y; $('sinkYear').textContent = y; $('eraName').textContent = eraAt(p); }

function startQuestion() {
  const Q = q();
  $('result').hidden = true; $('qCard').hidden = false; $('dock').hidden = true; slideIn($('qCard'));
  $('step').textContent = `שאלה ${slotIdx + 1} מתוך ${slots.length}${isBackup ? ' · שאלת גיבוי' : ''}`;
  $('qType').textContent = Q.type === 'מי טען' ? 'מי טען?' : 'מה המושג?';
  $('qText').textContent = Q.text;
  clearSuggest(); $('answer').value = ''; setInput(false);
  phase = 'read'; deadline = Date.now() + READ_MS;   // 3 שניות קריאה: בלי טיימר ובלי תיבת תשובה
  runTimer();
}
function setInput(on) { $('answer').classList.remove('wrong'); $('answer').readOnly = false; $('answer').disabled = !on; $('send').disabled = !on; if (on) $('answer').focus(); }
function runTimer() {
  clearInterval(tick);
  tick = setInterval(() => {
    const left = deadline - Date.now();
    if (phase === 'answer') {
      $('bar').style.transform = `scaleX(${Math.max(0, left / ANSWER_MS)})`;
      $('phase').textContent = `נשארו ${Math.max(0, Math.ceil(left / 1000))} שניות`;
      document.body.classList.toggle('hurry', left <= HURRY_MS);   // 5 השניות האחרונות: המסך מהבהב באדום
    }
    if (left > 0) return;
    if (phase === 'read') {
      phase = 'answer'; deadline = Date.now() + ANSWER_MS;
      $('bar').style.transform = 'scaleX(1)'; $('phase').textContent = `נשארו ${ANSWER_MS / 1000} שניות`;
      $('dock').hidden = false; slideIn($('dock').firstElementChild); setInput(true);
    }
    else { clearInterval(tick); finish(null); }
  }, 100);
}

function clearSuggest() { pending = null; $('suggest').hidden = true; $('answer').classList.remove('bad'); }
function submit() {
  if (phase !== 'answer') return;
  const typed = $('answer').value.trim(); if (!typed) return;
  if (pending && typed === lastSent) return finish(pending);  // Enter שני מאשר את ההצעה
  const r = check(q(), typed);
  if (r.kind === 'correct') return finish(r.ans);
  if (r.kind === 'suggest') {
    pending = r.ans; lastSent = typed;
    $('answer').classList.add('bad');
    $('suggest').innerHTML = '';
    $('suggest').append('התכוונת ל: ', Object.assign(document.createElement('b'), { textContent: r.ans.display }), '? (Enter שוב לאישור)');
    $('suggest').hidden = false; return;
  }
  // תשובה שגויה: המילה והתיבה באדום לרגע, ואז המילה נמחקת
  clearSuggest();
  const inp = $('answer'); inp.classList.add('wrong'); inp.readOnly = true;
  setTimeout(() => { inp.classList.remove('wrong'); inp.readOnly = false; if (phase === 'answer') { inp.value = ''; inp.focus(); } }, WRONG_MS);
}

function finish(ans) {
  clearInterval(tick); phase = 'reveal'; setInput(false); clearSuggest(); document.body.classList.remove('hurry');
  const tierKey = ans ? ans.tier : 'prole', T = TIERS[tierKey], Q = q();
  log.push({ Q, tierKey, slot: slotIdx, backup: isBackup });
  const from = progress, to = Math.min(MAX_NO_BONUS, progress + T.f);
  progress = to; score += T.p;
  if (T.f === 0) return showResult(T, from, to, tierKey);
  // תשובה נכונה: תיבת התשובה "שוקעת" עם העולם, והשנים נספרות עליה, עד שהיא מגיעה ליעד
  $('qCard').classList.remove('slide-in'); $('qCard').classList.add('out');
  const dock = $('dock'), box = dock.firstElementChild; $('answer').value = ans.display;
  const r = box.getBoundingClientRect();
  dock.style.setProperty('--dy', (innerHeight / 2 - (r.top + r.height / 2)) + 'px');   // מרחק עד קו האמצע
  dock.classList.add('sinking'); document.body.classList.add('diving');
  countYears(from, to, () => setTimeout(() => { dock.classList.remove('sinking'); document.body.classList.remove('diving'); $('qCard').classList.remove('out'); showResult(T, from, to, tierKey); }, 450));
}
function countYears(from, to, done) {
  setPos(to, true);
  const t0 = performance.now(), dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1800;
  (function step() {
    const k = Math.max(0, Math.min(1, (performance.now() - t0) / dur)) || 0, e = 1 - Math.pow(1 - k, 3);
    showYear(from + (to - from) * e);
    if (k < 1) requestAnimationFrame(step); else { showYear(to); done(); }
  })();
}
function showResult(T, from, to, key) {
  $('qCard').hidden = true; $('dock').hidden = true; $('result').hidden = false;
  $('rankIcon').innerHTML = iconSvg(key); $('rankIcon').className = 'rank-icon ' + key;
  $('rank').textContent = T.n;
  $('pts').textContent = `+${T.p} נקודות`;
  $('moved').textContent = T.f > 0 ? `התקדמת מ־${fmtYear(yearAt(from))} ל־${fmtYear(yearAt(to))}` : 'נשארת במקום';
  const failedMain = T.f === 0 && !isBackup, last = slotIdx === slots.length - 1;
  $('next').textContent = failedMain ? 'לשאלת הגיבוי' : last ? 'לסיכום' : 'לשאלה הבאה';
  $('next').onclick = () => {
    if (failedMain) { isBackup = true; return startQuestion(); }
    isBackup = false;
    if (last) return endGame();
    slotIdx++; startQuestion();
  };
  $('next').focus();
}

function endGame() {
  const bonus = log.every(l => l.tierKey === 'elite');   // בונוס: כל התשובות ברמת אליטה
  const show = () => {
    $('result').hidden = true; $('final').hidden = false; $('step').textContent = 'סיכום';
    $('fScore').textContent = score;
    $('fYear').textContent = fmtYear(yearAt(progress)); $('fEra').textContent = eraAt(progress);
    let best = score; try { best = Math.max(score, +localStorage.getItem('hegemon.best') || 0); localStorage.setItem('hegemon.best', best); } catch (e) {}
    $('fBest').textContent = best;
    $('review').innerHTML = '';
    for (const l of log) {
      const d = document.createElement('details'), s = document.createElement('summary');
      const tag = Object.assign(document.createElement('span'), { className: 'tag', textContent: TIERS[l.tierKey].n });
      s.append(`${l.slot + 1}${l.backup ? ' (גיבוי)' : ''}. ${l.Q.text} · `, tag);
      const ul = Object.assign(document.createElement('ul'), { className: 'ans' });
      for (const a of [...l.Q.answers].sort((x, y) => TIER_ORDER.indexOf(x.tier) - TIER_ORDER.indexOf(y.tier))) {
        const li = document.createElement('li');
        li.append(Object.assign(document.createElement('span'), { className: 't', textContent: TIERS[a.tier].n + ': ' }), a.display);
        ul.append(li);
      }
      d.append(s, ul, Object.assign(document.createElement('p'), { className: 'src', textContent: 'מקור: ' + l.Q.source }));
      $('review').append(d);
    }
  };
  if (bonus) { const from = progress; progress = ERAS.length - 1; countYears(from, progress, show); } else show();
}

function reset() {
  slotIdx = 0; isBackup = false; progress = 0; score = 0; log = [];
  $('final').hidden = true; setPos(0, false); showYear(0); startQuestion();
}

// ---------- אירועים ----------
$('form').addEventListener('submit', e => { e.preventDefault(); submit(); });
$('suggest').addEventListener('click', () => { if (pending && phase === 'answer') finish(pending); });
$('answer').addEventListener('input', () => { if (pending && $('answer').value.trim() !== lastSent) clearSuggest(); });
$('again').addEventListener('click', reset);
addEventListener('resize', drawStrata);

$('start').addEventListener('click', () => {
  if (!slots.length) return;
  started = true; document.body.classList.remove('intro'); $('intro').hidden = true;
  setPos(0, true);                       // יורדים מהקולאז' אל מצב הטבע
  setTimeout(startQuestion, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1700);
});
fetch('questions.sample.json').then(r => r.json()).then(d => { slots = d.slots; drawStrata(); showYear(0); $('step').textContent = ''; })
  .catch(() => { $('qText').textContent = 'לא הצלחתי לטעון את השאלות.'; });
}
