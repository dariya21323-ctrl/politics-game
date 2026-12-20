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
const TIER_HEX = { prole: '#E0574F', bourgeois: '#5FBF77', ruler: '#5B9BE6', parliament: '#C9D1DA', elite: '#D9A84E' };   // צבע לכל דרגה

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
  ruler: `<path d="M9 46 5 17l14 11 13-17 13 17 14-11-4 29z"/><circle cx="5" cy="15" r="3.5"/><circle cx="32" cy="9" r="3.5"/><circle cx="59" cy="15" r="3.5"/><rect x="9" y="49" width="46" height="7" rx="2"/><circle cx="20" cy="52.5" r="2" fill="#00000066"/><circle cx="32" cy="52.5" r="2.4" fill="#ffffff88"/><circle cx="44" cy="52.5" r="2" fill="#00000066"/><path d="M32 30l4 6-4 6-4-6z" fill="#ffffff66"/>`,
  bourgeois: `<path d="M20 9q12-3 24 0l-2 31H22z"/><rect x="21.5" y="31" width="21" height="6" fill="#00000059"/><path d="M8 44c6-5 42-5 48 0 0 5-6 7-24 7S8 49 8 44z"/><path d="M25 12q2 12 0 18" stroke="#ffffff55" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  prole: `<g transform="rotate(-38 32 34)"><rect x="29" y="22" width="6" height="38" rx="2"/><path d="M29 50h6v3h-6zM29 55h6v3h-6z" fill="#00000040"/><path d="M16 10h30a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H16l-7-7z"/><path d="M18 13h26" stroke="#ffffff55" stroke-width="2" stroke-linecap="round"/></g>`
};
// ברק עדין על הסמל: אותן צורות בלבן שקוף שנעלם כלפי מטה
const SHINE = k => `<g fill="url(#shine)" style="mix-blend-mode:screen">${ICONS[k].replace(/ fill="[^"]*"/g, '')}</g>`;
const iconSvg = k => `<svg viewBox="0 0 64 64" fill="currentColor" stroke="currentColor" stroke-width="0"><defs><linearGradient id="shine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>${ICONS[k]}${SHINE(k)}</svg>`;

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
// צבע הבסיס של הממשק משתנה לפי התקופה, כדי להתאים לרקע. במסך הפתיחה ובסיכום: לבנדר (החלטה מ־12.12.2026)
const INTRO_ACCENT = '#C4B0F5';
// הצבעים לפי תקופה נדחו ("יותר מדי שינוי"). בכל התקופות: אפור חם, שונה מהכסף של דרגת פרלמנט
const ERA_ACCENTS = Array(9).fill('#BDB6AA');
let accentP = 0;
function setAccent(p) {
  if (p !== undefined) accentP = p;
  const b = document.body.classList, home = !started || b.contains('summary');
  const i = Math.max(0, Math.min(ERAS.length - 1, Math.round(accentP)));   // מחליפים צבע באמצע הדרך בין שתי סצנות
  if (!new URLSearchParams(location.search).get('accent'))
    document.documentElement.style.setProperty('--gold', home ? INTRO_ACCENT : ERA_ACCENTS[i]);
}
const eraAt = p => ERAS[Math.max(0, Math.min(Math.floor((p || 0) + 1e-9), ERAS.length - 1))].n;

// ---------- מצב ----------
const $ = id => document.getElementById(id);
{ const acc = new URLSearchParams(location.search).get('accent');   // לבדיקת צבעים בלבד
  if (/^[0-9a-f]{6}$/i.test(acc || '')) document.documentElement.style.setProperty('--gold', '#' + acc); }
let allSlots = [], courses = [], topic = 'all', allBonus = [], bonusQ = null, inBonus = false, bonusWon = false;
let slots = [], slotIdx = 0, isBackup = false, progress = 0, score = 0, log = [];
const CONFIRM_MS = 800;
let suggestAt = 0;   // מתי הוצגה ההצעה "התכוונת ל"
let tries = [];   // כל מה שהוקלד בשאלה הנוכחית (בשביל הדיווח)
let started = false, phase = 'idle', deadline = 0, tick = null, pending = null, lastSent = '';
const q = () => inBonus ? bonusQ : slots[slotIdx][isBackup ? 'backup' : 'main'];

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
  // מעבר רך בין שתי סצנות: התחתית של הסצנה העליונה נמסה אל צבע השמיים של הסצנה שמתחתיה
  let seams = '';
  for (let i = 0; i < ERAS.length - 1; i++) if (window.SCENES && SCENES[i] && SCENES[i + 1])
    seams += `<div class="seam" style="top:${(window.INTRO ? H : 0) + (i + 1) * H - H * 0.18}px;height:${H * 0.42}px;--sc:${(window.SCENE_TOP || {})[i + 1] || '#020403'}"></div>`;
  $('strata').insertAdjacentHTML('beforeend', seams);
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
  s.style.transform = document.body.classList.contains('summary') ? 'translateY(0px)' : `translateY(${-(p + off) * innerHeight}px)`;   // בסיכום: מסך הפתיחה
  pin.style.top = railPct(p) + '%';
  [...$('rail').children].forEach((t, i) => t.classList.toggle('near', Math.abs(p - i) < 0.6)); // תווית שהסמן מכסה
}
function showYear(p) { setAccent(p); const y = fmtYear(yearAt(p)); $('year').textContent = y; $('sinkYear').textContent = y; $('eraName').textContent = eraAt(p); $('hudYear').textContent = `${y} · ${eraAt(p)}`; }

// שורת הריבועים למעלה: ריבוע לכל שאלה. הנוכחית מהבהבת באדום, ושאלה שנענתה נצבעת בצבע הדרגה
// (אם עברת לשאלת גיבוי, הריבוע נצבע מחדש לפי התשובה לשאלת הגיבוי)
function renderPips() {
  $('pips').innerHTML = slots.map((_, i) => {
    const done = [...log].reverse().find(l => l.slot === i);
    const answering = started && i === slotIdx && !log.some(l => l.slot === i && l.backup === isBackup);
    return `<span class="pip${answering ? ' cur' : done ? ' t-' + done.tierKey : ''}"></span>`;
  }).join('');
}
function startQuestion() {
  const Q = q();
  $('result').hidden = true; $('qCard').hidden = false; $('dock').hidden = true; slideIn($('qCard'));
  renderPips();
  $('step').textContent = inBonus ? 'שאלת בונוס' : `שאלה ${slotIdx + 1} מתוך ${slots.length}${isBackup ? ' · שאלת גיבוי' : ''}`;
  $('qCard').classList.toggle('bonus-q', inBonus);
  $('qType').textContent = Q.type === 'מי טען' ? 'מי טען?' : 'מה המושג?';
  $('qText').textContent = Q.text;
  clearSuggest(); $('answer').value = ''; setInput(false); tries = [];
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
  if (tries[tries.length - 1] !== typed) tries.push(typed);
  // כשמוצגת הצעה "התכוונת ל", Enter לא מחליט: בוחרים בכפתור "כן" או "לא" (תיקון מ־20.12.2026)
  if (pending && typed === lastSent) { $('suggest').classList.remove('nudge'); void $('suggest').offsetWidth; $('suggest').classList.add('nudge'); return; }
  const r = check(q(), typed);
  if (r.kind === 'correct') return finish(r.ans);
  if (r.kind === 'suggest') {
    pending = r.ans; lastSent = typed;
    $('answer').classList.add('bad');
    const sg = $('suggest'); sg.innerHTML = '';
    const yes = Object.assign(document.createElement('button'), { type: 'button', className: 'sg-yes', textContent: 'כן' });
    const no = Object.assign(document.createElement('button'), { type: 'button', className: 'sg-no', textContent: 'לא, זו התשובה שלי' });
    yes.onclick = () => { if (pending && phase === 'answer' && Date.now() - suggestAt >= CONFIRM_MS) finish(pending); };
    no.onclick = () => { if (phase === 'answer') markWrong(); };
    const txt = document.createElement('span'); txt.append('התכוונת ל: ', Object.assign(document.createElement('b'), { textContent: r.ans.display }), '?');
    const btns = document.createElement('span'); btns.className = 'sg-btns'; btns.append(yes, no);
    sg.append(txt, btns); sg.hidden = false; suggestAt = Date.now(); return;
  }
  markWrong();
}
// תשובה שגויה: המילה והתיבה באדום לרגע, ואז המילה נמחקת
function markWrong() {
  clearSuggest();
  const inp = $('answer'); inp.classList.add('wrong'); inp.readOnly = true;
  setTimeout(() => { inp.classList.remove('wrong'); inp.readOnly = false; if (phase === 'answer') { inp.value = ''; inp.focus(); } }, WRONG_MS);
}

function finish(ans) {
  const typed = [...new Set(tries)].join(' · ');   // כל הניסיונות בשאלה הזאת, בשביל הדיווח
  clearInterval(tick); phase = 'reveal'; setInput(false); clearSuggest(); document.body.classList.remove('hurry');
  const tierKey = ans ? ans.tier : 'prole', T = TIERS[tierKey], Q = q();
  if (inBonus) return finishBonus(Q, tierKey, T, typed);
  log.push({ Q, tierKey, slot: slotIdx, backup: isBackup, typed }); renderPips();
  const from = progress, to = Math.min(MAX_NO_BONUS, progress + T.f);
  progress = to; score += T.p;
  if (T.f === 0) return showResult(T, from, to, tierKey);
  // תשובה נכונה: תיבת התשובה "שוקעת" עם העולם, והשנים נספרות עליה, עד שהיא מגיעה ליעד
  $('qCard').classList.remove('slide-in'); $('qCard').classList.add('out');
  const dock = $('dock'), box = dock.firstElementChild; $('answer').value = ans.display;
  const r = box.getBoundingClientRect();
  dock.style.setProperty('--dy', (innerHeight / 2 - (r.top + r.height / 2)) + 'px');   // מרחק עד קו האמצע
  // תווית קטנה בצד התיבה: כמה שנים התקדמת בתשובה הזאת
  const gain = Math.round(yearAt(to) - yearAt(from));
  $('sinkGain').innerHTML = `<svg viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>${gain.toLocaleString('en-US')} שנים`;
  dock.style.setProperty('--tc', `var(--t-${tierKey})`);   // התשובה בצבע של הדרגה שלה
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
  $('qCard').hidden = true; $('dock').hidden = true; $('result').hidden = false; resetReport();
  // קודם מופיע סמל הדרגה לבד, ורק אחריו הנתונים אחד אחרי השני
  $('result').classList.remove('staged'); void $('result').offsetWidth;
  const rc = $('result').getBoundingClientRect(), ic = $('rankIcon').getBoundingClientRect();
  $('result').style.setProperty('--iy', ((rc.top + rc.height / 2) - (ic.top + ic.height / 2)) + 'px');   // המרחק ממקום הסמל למרכז הכרטיס
  $('result').classList.add('staged');
  $('rankIcon').innerHTML = iconSvg(key); $('rankIcon').className = 'rank-icon ' + key;
  $('result').style.setProperty('--tc', `var(--t-${key})`);   // הסמל והתיבה בצבע הדרגה
  $('rank').textContent = T.n; $('rank').className = 'rank tc-' + key;
  $('pts').textContent = `+${T.p} נקודות`;
  $('moved').textContent = T.f > 0 ? `התקדמת מ־${fmtYear(yearAt(from))} ל־${fmtYear(yearAt(to))}` : 'נשארת במקום';
  const failedMain = T.f === 0 && !isBackup && !!slots[slotIdx].backup, last = slotIdx === slots.length - 1;
  // מי שענתה 7 אליטה ויש שאלת בונוס להיום: עוברת לשאלת הבונוס ולא ישר לסיכום
  const toBonus = last && !failedMain && !!bonusQ && log.every(l => l.tierKey === 'elite');
  $('next').textContent = toBonus ? 'לשאלת הבונוס' : last && !failedMain ? 'לסיכום' : 'לשאלה הבאה';   // גם כשעוברים לשאלת גיבוי רשום "לשאלה הבאה"
  $('next').classList.toggle('fail', T.f === 0);   // לא הצלחת: כפתור אפור
  $('next').onclick = () => {
    if (failedMain) { isBackup = true; return startQuestion(); }
    isBackup = false;
    if (toBonus) { inBonus = true; return startQuestion(); }
    if (last) return endGame();
    slotIdx++; startQuestion();
  };
  $('next').focus();
}
// שאלת הבונוס: תשובה נכונה בכל דרגה פותחת את שלב הבונוס. אין נקודות ואין שאלת גיבוי
function finishBonus(Q, tierKey, T, typed) {
  bonusWon = tierKey !== 'prole';
  log.push({ Q, tierKey, slot: slots.length, backup: false, bonus: true, typed });
  resetReport();
  $('qCard').hidden = true; $('dock').hidden = true; $('result').hidden = false;
  $('result').classList.remove('staged'); void $('result').offsetWidth; $('result').classList.add('staged');
  $('rankIcon').innerHTML = iconSvg(tierKey); $('rankIcon').className = 'rank-icon ' + tierKey;
  $('result').style.setProperty('--tc', `var(--t-${tierKey})`);
  $('rank').textContent = T.n; $('rank').className = 'rank tc-' + tierKey;
  $('pts').textContent = 'שאלת בונוס';
  $('moved').textContent = bonusWon ? 'פתחת את שלב הבונוס!' : 'הפעם לא. שלב הבונוס נשאר נעול';
  $('next').textContent = 'לסיכום'; $('next').classList.toggle('fail', !bonusWon);
  $('next').onclick = () => { inBonus = false; endGame(); };
  $('next').focus();
}

function endGame() {
  // בונוס: כל התשובות ברמת אליטה, וגם תשובה נכונה לשאלת הבונוס (אם אין שאלת בונוס היום: מספיקות 7 אליטה)
  const bonus = bonusQ ? bonusWon : log.every(l => l.tierKey === 'elite');
  const show = () => {
    $('result').hidden = true; $('final').hidden = false; $('step').textContent = 'סיכום';
    $('fDay').textContent = 'יום #1 הסתיים · ' + (topic === 'all' ? 'הכל מהכל' : (courses.find(c => c.id === topic) || {}).name);
    $('fScore').textContent = score;
    $('fYear').textContent = fmtYear(yearAt(progress)); $('fEra').textContent = eraAt(progress);
    let best = score; try { best = Math.max(score, +localStorage.getItem('mandate.best') || 0); localStorage.setItem('mandate.best', best); } catch (e) {}
    $('fBest').textContent = best;
    drawFinal();
    $('review').innerHTML = '';
    for (const l of log) {
      const d = document.createElement('details'), s = document.createElement('summary');
      const tag = Object.assign(document.createElement('span'), { className: 'tag tc-' + l.tierKey, textContent: TIERS[l.tierKey].n });
      s.append(`${l.bonus ? 'בונוס' : l.slot + 1}${l.backup ? ' (גיבוי)' : ''}. ${l.Q.text} · `, tag);
      const ul = Object.assign(document.createElement('ul'), { className: 'ans' });
      for (const a of [...l.Q.answers].sort((x, y) => TIER_ORDER.indexOf(x.tier) - TIER_ORDER.indexOf(y.tier))) {
        const li = document.createElement('li');
        li.append(Object.assign(document.createElement('span'), { className: 't tc-' + a.tier, textContent: TIERS[a.tier].n + ': ' }), a.display);
        ul.append(li);
      }
      d.append(s, ul, Object.assign(document.createElement('p'), { className: 'src', textContent: 'מקור: ' + l.Q.source }));
      $('review').append(d);
    }
  };
  // בסוף: העולם עולה בחזרה עד מסך הפתיחה, והוא הרקע של הסיכום
  const flyHome = () => {
    $('result').hidden = true; document.body.classList.add('summary'); setAccent();
    const st = $('strata'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    st.style.transition = reduce ? 'none' : 'transform 3.4s cubic-bezier(.55,0,.25,1)';
    st.style.transform = 'translateY(0px)';
    setTimeout(show, reduce ? 0 : 3300);
  };
  if (bonus) { const from = progress; progress = ERAS.length - 1; countYears(from, progress, flyHome); } else flyHome();
}

// ---------- מסך הסיום: התפלגות, יומן המסע ודרגות ----------
const MAX_SCORE = 700;
const BANDS = [   // [מינימום, דרגה, טקסט]. טיוטה: דריה מאשרת את הניסוחים
  [650, 'elite', 'אליטה. ההגמוניה בידייך.'],
  [500, 'parliament', 'פרלמנט. הקול שלך נשמע באולם.'],
  [350, 'ruler', 'שליט. הכתר כבד, אבל יושב טוב.'],
  [200, 'bourgeois', 'בורגני. כבר יש לך מה להפסיד.'],
  [0, 'prole', 'פרולטריון. כל ההיסטוריה עוד לפנייך.']
];
function drawFinal() {
  // התפלגות לדוגמה (פעמון), עד שיהיו נתונים אמיתיים מ־Firebase
  // רוחב הציורים לפי רוחב הכרטיס בפועל, כדי שהטקסט לא יתכווץ בטלפון
  const W = Math.max(300, Math.round($('final').clientWidth - 60) || 600);
  $('fDist').setAttribute('viewBox', `0 0 ${W} 170`); $('fLog').setAttribute('viewBox', `0 0 ${W} 260`);
  const MU = 330, SD = 120, x0 = 14, x1 = W - 14, base = 130;
  const X = v => x0 + (x1 - x0) * v / MAX_SCORE, pdf = v => Math.exp(-((v - MU) ** 2) / (2 * SD * SD));
  let line = '';
  for (let v = 0; v <= MAX_SCORE; v += 10) line += `${v ? 'L' : 'M'}${X(v).toFixed(1)} ${(base - pdf(v) * 105).toFixed(1)}`;
  const erf = z => { const t = 1 / (1 + 0.3275911 * Math.abs(z)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496735) * t + 0.254829592) * t * Math.exp(-z * z); return z < 0 ? -y : y; };
  const pct = Math.round(50 * (1 + erf((score - MU) / (SD * Math.SQRT2))));
  const sx = X(Math.min(score, MAX_SCORE)), sy = base - pdf(Math.min(score, MAX_SCORE)) * 105;
  let ticks = '';
  for (let v = 0; v <= MAX_SCORE; v += W < 420 ? 200 : 100) ticks += `<line x1="${X(v)}" x2="${X(v)}" y1="${base}" y2="${base + 5}" stroke="#ece7dc44"/><text x="${X(v)}" y="${base + 20}" class="ax">${v}</text>`;
  $('fDist').innerHTML = `<defs><linearGradient id="dfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--gold)" stop-opacity=".35"/><stop offset="1" style="stop-color:var(--gold)" stop-opacity="0"/></linearGradient></defs>
    <path d="${line}L${x1} ${base}L${x0} ${base}z" fill="url(#dfill)"/><path d="${line}" fill="none" style="stroke:var(--gold)" stroke-width="2.5"/>
    <line x1="${x0}" x2="${x1}" y1="${base}" y2="${base}" stroke="#ece7dc33"/>${ticks}
    <line x1="${sx}" x2="${sx}" y1="${sy}" y2="${base}" stroke="#e0574f" stroke-width="2"/><circle cx="${sx}" cy="${sy}" r="6" fill="#e0574f"/>
    <text x="${sx}" y="${base + 38}" class="you">את</text>`;
  $('fBetter').textContent = `טוב יותר מ־${Math.max(0, Math.min(99, pct))}% מהשחקנים היום`;

  // יומן המסע: שאלה 1 מימין, ככל שהתשובה מדויקת יותר הסמל עמוק יותר
  const levels = ['prole', 'bourgeois', 'ruler', 'parliament', 'elite'];
  const top = 26, gap = 50, lx1 = W - 84, lx0 = 10;
  let g = '';
  levels.forEach((k, i) => { const y = top + i * gap; g += `<line x1="${lx0}" x2="${lx1}" y1="${y}" y2="${y}" stroke="#ece7dc1a" stroke-dasharray="3 5"/><text x="${W - 2}" y="${y + 4}" class="lv tc-${k}">${TIERS[k].n}</text>`; });
  const n = Math.max(log.length, 7), colX = i => lx1 - 20 - i * (lx1 - lx0 - 40) / (n - 1);
  log.forEach((l, i) => {
    const x = colX(i), y = top + levels.indexOf(l.tierKey) * gap, prole = l.tierKey === 'prole';
    g += `<line x1="${x}" x2="${x}" y1="0" y2="${y}" stroke="${TIER_HEX[l.tierKey]}" stroke-opacity=".45" stroke-width="1.5"/>`;
    g += `<g transform="translate(${x - 15} ${y - 15}) scale(${30 / 64})" fill="${TIER_HEX[l.tierKey]}">${ICONS[l.tierKey]}${SHINE(l.tierKey)}</g>`;
  });
  for (let i = 0; i < n; i++) g += `<text x="${colX(i)}" y="${top + 4 * gap + 34}" class="ax">${i + 1}</text>`;
  $('fLog').innerHTML = g;

  // הדרגה של היום: טווחי ניקוד, והשורה שלך מודגשת
  const mine = BANDS.find(b => score >= b[0]);
  $('fBands').innerHTML = '';
  [...BANDS].reverse().forEach((b, i, arr) => {
    const hi = i ? arr[i - 1][0] - 1 : null;
    const range = b[0] === 0 ? `0–${arr[1][0] - 1}` : b === BANDS[0] ? `${b[0]}+` : `${b[0]}–${BANDS[BANDS.indexOf(b) - 1][0] - 1}`;
    const li = document.createElement('li'); if (b === mine) li.className = 'me';
    li.innerHTML = `<span class="bi ${b[1]}">${iconSvg(b[1])}</span><span class="br"></span><span class="bt"></span>`;
    li.querySelector('.br').textContent = range; li.querySelector('.br').classList.add('tc-' + b[1]); li.querySelector('.bt').textContent = b[2];
    $('fBands').append(li);
  });
}

function reset() {
  slotIdx = 0; isBackup = false; progress = 0; score = 0; log = []; inBonus = false; bonusWon = false;
  $('final').hidden = true; document.body.classList.remove('summary'); setPos(0, false); showYear(0); startQuestion();
}

// ---------- אירועים ----------
$('form').addEventListener('submit', e => { e.preventDefault(); submit(); });
$('answer').addEventListener('keydown', e => { if (e.key === 'Enter' && e.repeat) e.preventDefault(); });   // החזקת Enter לא שולחת שוב ושוב
$('answer').addEventListener('input', () => { if (pending && $('answer').value.trim() !== lastSent) clearSuggest(); });
$('again').addEventListener('click', reset);
addEventListener('resize', drawStrata);

$('start').addEventListener('click', () => {
  if (!slots.length) return;
  started = true; document.body.classList.remove('intro'); $('intro').hidden = true; setAccent(0);
  setPos(0, true);                       // יורדים מהקולאז' אל מצב הטבע
  setTimeout(startQuestion, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1700);
});
// ---------- דיווח על בעיה בשאלה (במסך הדרגה) ----------
// כרגע הדיווח נשמר בדפדפן בלבד. בשלב 8 הוא יישלח לגיליון של דריה (Apps Script)
function resetReport() {
  const l = log[log.length - 1];
  $('report').hidden = true; $('reportOpen').hidden = false; $('reportDone').hidden = true;
  $('reportText').value = ''; $('reportText').disabled = false; $('reportSend').hidden = false;
  $('reportTyped').textContent = l && l.typed ? `מה שהקלדת: ${l.typed}` : 'לא הוקלדה תשובה';
}
// באב הטיפוס (ב־Claude) הדיווחים נשלחים גם למאגר שClaude קורא. באתר האמיתי זה יוחלף ב־Apps Script (שלב 8)
let reportDb = null;
if (window.claude && claude.use) claude.use('db').then(d => { reportDb = d; flushReports(); }).catch(() => {});
async function flushReports() {
  if (!reportDb) return;
  let all = []; try { all = JSON.parse(localStorage.getItem('mandate.reports') || '[]'); } catch (e) { return; }
  for (const r of all) {
    if (r.sent) continue;
    try { await reportDb.doc('reports/r' + Date.parse(r.date) + '-' + (r.id || 'q')).set(r); r.sent = true; } catch (e) { break; }
  }
  try { localStorage.setItem('mandate.reports', JSON.stringify(all)); } catch (e) {}
}
$('reportOpen').addEventListener('click', () => { $('reportOpen').hidden = true; $('report').hidden = false; $('reportText').focus(); });
$('report').addEventListener('submit', e => {
  e.preventDefault();
  const note = $('reportText').value.trim(); if (!note) return $('reportText').focus();
  const l = log[log.length - 1];
  const rep = { date: new Date().toISOString(), id: l.Q.id, question: l.Q.text, typed: l.typed || '', tier: l.tierKey, note, topic };
  try { const all = JSON.parse(localStorage.getItem('mandate.reports') || '[]'); all.push(rep); localStorage.setItem('mandate.reports', JSON.stringify(all)); } catch (err) {}
  flushReports();
  $('reportText').disabled = true; $('reportSend').hidden = true; $('reportDone').hidden = false;
});

// ---------- בחירת נושא: קורס אחד, או "הכל מהכל". נושא שעוד אין בו שאלות מסומן "בקרוב" ----------
function renderTopics() {
  const has = id => id === 'all' || allSlots.some(s => s.course === id);
  const list = [{ id: 'all', name: 'הכל מהכל' }, ...courses];
  $('topics').innerHTML = list.map(c => `<button type="button" role="radio" class="topic${c.id === topic ? ' on' : ''}" data-id="${c.id}" aria-checked="${c.id === topic}"${has(c.id) ? '' : ' disabled'}>${c.name}${has(c.id) ? '' : '<small>בקרוב</small>'}</button>`).join('');
  $('topics').querySelectorAll('.topic:not([disabled])').forEach(b => b.onclick = () => applyTopic(b.dataset.id));
}
// בוחרים 7 מיקומים לפי התאריך והנושא: כולם מקבלים אותן שאלות באותו יום, בלי שרת
const DAY_SLOTS = 7;
function dailyPick(pool, id) {
  const d = new Date(), key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}|${id}`;
  let h = 2166136261; for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const a = pool.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, DAY_SLOTS);
}
function applyTopic(id) {
  if (id !== 'all' && !allSlots.some(s => s.course === id)) id = 'all';
  topic = id; try { localStorage.setItem('mandate.topic', id); } catch (e) {}
  slots = dailyPick(id === 'all' ? allSlots : allSlots.filter(s => s.course === id), id);
  // שאלת בונוס אחת ליום, מאותו נושא. אם אין לנושא שאלת בונוס, לוקחים מכל הנושאים
  const bp = allBonus.filter(b => id === 'all' || b.course === id);
  bonusQ = dailyPick((bp.length ? bp : allBonus).map(b => ({ b })), id + '|bonus').map(x => x.b)[0] || null;
  renderTopics(); renderPips();
}
fetch('questions.json').then(r => r.json()).then(d => {
  allSlots = d.slots; courses = d.courses || []; allBonus = d.bonus || [];
  let saved = 'all'; try { saved = localStorage.getItem('mandate.topic') || 'all'; } catch (e) {}
  applyTopic(saved); drawStrata(); showYear(0); $('step').textContent = '';
})
  .catch(() => { $('qText').textContent = 'לא הצלחתי לטעון את השאלות.'; });
}
