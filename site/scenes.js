// סצנות התקופות: כל סצנה היא ציור SVG שממלא את הרקע של התקופה.
// סצנות מלאות: מצב הטבע (0), שבט (1), כפר (2), עיר (3), ממלכה (4), דיקטטורה (5) ופרלמנט (6). לשאר התקופות יש בינתיים תמונה זמנית.
window.SCENES = {};
// הצבע בראש כל סצנה (השמיים). התחתית של הסצנה שמעליה נמסה אל הצבע הזה, כדי שהמעבר יהיה חלק
window.SCENE_TOP = { 0: '#04060b', 1: '#173a6e', 2: '#3f78b8', 3: '#3a2a5a', 4: '#0a1430', 5: '#141418', 6: '#3a78c0', 7: '#142250', 8: '#6a1420' };
{
  // מספרים "אקראיים" קבועים, כדי שהיער ייראה אותו דבר בכל טעינה
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // עץ מחט: גזע ושש קומות של ענפים משוננים ומעט לא סימטריים
  function pine(x, base, h, fill) {
    const w = h * 0.38, tiers = 6;
    let d = `M${x - w * 0.05} ${base}h${w * 0.1}v${-h * 0.14}h${-w * 0.1}z`;
    for (let t = 0; t < tiers; t++) {
      const k = t / tiers, bot = base - h * (0.1 + k * 0.78), top = bot - h * 0.26;
      const ww = w * (1 - k * 0.82) * (0.9 + rnd() * 0.2), j = ww * 0.12, lean = (rnd() - 0.5) * ww * 0.08;
      d += `M${x + lean} ${top}L${x + ww / 2} ${bot}L${x + ww / 2 - j} ${bot - j * 0.5}L${x + ww * 0.25} ${bot + j * 0.3}L${x} ${bot - j * 0.4}L${x - ww * 0.25} ${bot + j * 0.3}L${x - ww / 2 + j} ${bot - j * 0.5}L${x - ww / 2} ${bot}z`;
    }
    return `<path d="${d}" fill="${fill}"/>`;
  }
  // שורת עצים. gap: [מ, עד] אזור ריק לקרחת היער
  function forest(n, base, hMin, hMax, fill, gap, xMin = -80, xMax = 1680) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = xMin + (i + rnd() * 0.9) * (xMax - xMin) / n;
      if (gap && x > gap[0] && x < gap[1]) continue;
      s += pine(x, base + rnd() * 40, hMin + rnd() * (hMax - hMin), fill);
    }
    return s;
  }
  // דמות יושבת, מוארת מצד המדורה. flip=1 פונה ימינה (אל האש)
  function sitter(x, base, s, flip) {
    return `<g transform="translate(${x} ${base}) scale(${s * flip} ${s})" fill="url(#rim)">
      <circle cx="6" cy="-92" r="15"/>
      <path d="M-14 -76c-10 18-14 40-10 62l-12 14h78c4-10 2-18-6-22l-22-6c2-16 0-34-8-48c-6-6-14-6-20 0z"/>
      <path d="M8 -58c14 8 26 20 32 34l-8 4c-8-12-18-20-28-26z"/>
    </g>`;
  }

  // שיח: כמה עיגולים, מואר מהצד שפונה אל המדורה (flip=-1 כשהשיח מימין לאש)
  function bush(x, y, sc, flip) {
    let c = '';
    for (let i = 0; i < 14; i++) { const a = rnd() * Math.PI, d = rnd() * 34; c += `<circle cx="${Math.cos(a) * d * 1.4}" cy="${-8 - Math.sin(a) * d}" r="${7 + rnd() * 9}"/>`; }
    return `<g transform="translate(${x} ${y}) scale(${sc * flip} ${sc})" fill="url(#leaf)">${c}</g>`;
  }
  // גבעולי עשב ושרך: להבים דקים ומעוקלים
  function tuft(x, y, sc, flip) {
    let d = '';
    for (let i = 0; i < 7; i++) {
      const a = (i - 3) * 9 + (rnd() - 0.5) * 8, h = 26 + rnd() * 34, bx = (i - 3) * 2.5;
      const tx = bx + Math.sin(a * Math.PI / 180) * h, ty = -Math.cos(a * Math.PI / 180) * h;
      d += `M${bx - 1.6} 0Q${(bx + tx) / 2 - 2} ${ty / 2} ${tx} ${ty}Q${(bx + tx) / 2 + 2} ${ty / 2} ${bx + 1.6} 0z`;
    }
    return `<path transform="translate(${x} ${y}) scale(${sc * flip} ${sc})" d="${d}" fill="url(#leaf)"/>`;
  }
  function fern(x, y, sc, flip, rot) {
    let d = 'M0 0Q20 -60 70 -110';
    for (let i = 1; i < 9; i++) { const t = i / 9, px = 70 * t * t * 0.9 + 20 * t * 0.3, py = -110 * t; d += `M${px} ${py}l${-24 * (1 - t) - 6} ${-6}l${24 * (1 - t) + 6} ${2}l${18 * (1 - t) + 5} ${-16}z`; }
    return `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${sc * flip} ${sc})" d="${d}" stroke="#0a1a10" stroke-width="2" fill="#0b1a10"/>`;
  }

  SCENES[0] = () => {
    seed = 7;
    let stars = '';
    for (let i = 0; i < 70; i++) stars += `<circle cx="${rnd() * 1600}" cy="${rnd() * 260}" r="${0.6 + rnd() * 1.3}" fill="#fff" opacity="${0.2 + rnd() * 0.55}"/>`;
    const FX = 800, FY = 742; // מיקום המדורה
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#04060b"/><stop offset=".4" stop-color="#0a121b"/><stop offset="1" stop-color="#0d1912"/>
    </linearGradient>
    <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b3d36" stop-opacity="0"/><stop offset=".5" stop-color="#2b3d36" stop-opacity=".28"/><stop offset="1" stop-color="#2b3d36" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="glow" cx="${FX}" cy="${FY}" r="560" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ff9a3c" stop-opacity=".6"/><stop offset=".3" stop-color="#d4541c" stop-opacity=".22"/><stop offset="1" stop-color="#d4541c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="leaf" x1="0" x2="1"><stop offset=".4" stop-color="#07120b"/><stop offset="1" stop-color="#5a3a18"/></linearGradient>
    <linearGradient id="rim" x1="0" x2="1"><stop offset=".45" stop-color="#06080b"/><stop offset="1" stop-color="#a8501f"/></linearGradient>
    <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#ff8a2a"/><stop offset="1" stop-color="#c2361a" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#sky)"/>
  ${stars}
  <circle cx="1180" cy="120" r="28" fill="#e8e2cf" opacity=".45"/>
  <g>${forest(70, 430, 200, 320, '#132420')}</g>
  <rect y="300" width="1600" height="240" fill="url(#fog)"/>
  <g>${forest(60, 530, 260, 400, '#0e1c16')}</g>
  <rect y="420" width="1600" height="220" fill="url(#fog)" opacity=".7"/>
  <g>${forest(48, 640, 320, 480, '#0a140f')}</g>
  <g>${forest(34, 720, 380, 560, '#07100b', [560, 1040])}</g>
  <path d="M0 700Q420 690 800 705T1600 700V1000H0z" fill="#050a07"/>
  <rect width="1600" height="1000" fill="url(#glow)" class="glow"/>
  <ellipse cx="${FX}" cy="${FY + 2}" rx="230" ry="38" fill="#ff8a3a" opacity=".13"/>
  ${bush(FX - 330, FY - 4, 1.3, 1)}${bush(FX + 320, FY - 8, 1.4, -1)}${bush(FX - 460, FY + 10, 1.6, 1)}${bush(FX + 470, FY + 6, 1.7, -1)}
  ${tuft(FX - 250, FY + 4, 1, 1)}${tuft(FX + 230, FY + 2, 1.1, -1)}${tuft(FX - 60, FY - 6, 0.7, 1)}${tuft(FX + 70, FY - 4, 0.75, -1)}
  ${sitter(FX - 150, FY + 10, 1.12, 1)}
  ${tuft(FX - 120, FY + 34, 1.2, 1)}${tuft(FX + 140, FY + 40, 1.3, -1)}${tuft(FX - 330, FY + 50, 1.5, 1)}${tuft(FX + 340, FY + 56, 1.6, -1)}${tuft(FX + 10, FY + 62, 1.1, -1)}
  <g class="fire" transform="translate(${FX} ${FY})">
    <path d="M-46 4l88-18M-40-14l84 16" stroke="#2a1a10" stroke-width="10" stroke-linecap="round"/>
    <path class="f1" d="M0 0C-34-4-30-40-12-62C-14-40 0-36 2-56C10-38 28-30 22-12C18 0 10 2 0 0z" fill="url(#flame)"/>
    <path class="f2" d="M-4 0C-22-6-18-28-6-40C-4-26 6-24 8-34C16-20 18-8 10-2z" fill="#ffe3a0"/>
    <circle class="e1" cx="6" cy="-70" r="2" fill="#ffb15c"/><circle class="e2" cx="-10" cy="-60" r="1.6" fill="#ffb15c"/><circle class="e3" cx="14" cy="-54" r="1.4" fill="#ffd27a"/>
  </g>
  <g>${forest(5, 1010, 760, 980, '#020403', null, -260, 420)}${forest(5, 1010, 760, 980, '#020403', null, 1180, 1860)}</g>
  <path d="M0 860Q500 830 800 850T1600 845V1000H0z" fill="#020403"/>
  ${fern(FX - 520, 900, 1.6, 1, -10)}${fern(FX - 430, 905, 1.3, 1, 5)}${fern(FX + 520, 900, 1.6, -1, 10)}${fern(FX + 420, 905, 1.3, -1, -5)}
  ${tuft(FX - 250, 880, 2.2, 1)}${tuft(FX + 260, 885, 2.3, -1)}${tuft(FX - 40, 900, 1.8, 1)}${tuft(FX + 600, 870, 2.4, -1)}${tuft(FX - 620, 872, 2.4, 1)}
</svg>`;
  };

  // ---------- שבט (9,000 לפנה״ס): שחר בעמק, מחנה של אוהלי עור, מעגל סביב מדורה ומנהיג עם מטה ----------
  // דמות עומדת, מוארת מצד המדורה. pose: 0 רגילה, 1 מנהיג עם מטה מורם, 2 מחזיקה חנית
  function stander(x, base, s, flip, pose = 0) {
    const extra = pose === 1
      ? `<path d="M10 -112l30 -40 5 4 -28 40z"/><rect x="38" y="-230" width="5" height="234" fill="#2a1a10"/><circle cx="40" cy="-232" r="7" fill="#3a2414"/><path d="M36 -224q-10 14 -4 30M44 -224q10 14 4 30" stroke="#6b4a2a" stroke-width="3" fill="none"/>`
      : pose === 2 ? `<rect x="22" y="-200" width="3.5" height="204" fill="#1e140c"/><path d="M23.7 -214l-6 16h12z" fill="#4a4a4a"/><path d="M8 -100l14 -2 1 6 -14 3z"/>` : `<path d="M8 -100c8 14 10 30 8 46l-6 0c0-14-2-28-8-40z"/>`;
    return `<g transform="translate(${x} ${base}) scale(${s * flip} ${s})" fill="url(#rim)">
      <circle cx="0" cy="-150" r="15"/>
      <path d="M-16 -132c-8 30-12 70-10 132h14l4-60 6 60h14c2-60-2-100-10-132z"/>
      <path d="M-22 -128c-14 40-16 80-12 110l12-2c-2-30 0-66 10-100z" opacity=".85"/>
      ${extra}
    </g>`;
  }
  // אוהל עור: חרוט של מוטות, עם תפרים ופתח שמואר מבפנים
  function hut(x, base, w, h, lit) {
    let poles = '';
    for (const dx of [-0.18, -0.06, 0.06, 0.16]) poles += `<path d="M${x + dx * w * 0.6} ${base - h + 6}l${dx * w * 0.9} ${-h * 0.18}" stroke="#2a1c12" stroke-width="5" stroke-linecap="round"/>`;
    let seams = '';
    for (let k = 1; k < 4; k++) seams += `<path d="M${x - w / 2 * (k / 4)} ${base - h + h * (k / 4)}L${x + w / 2 * (k / 4)} ${base - h + h * (k / 4)}" stroke="#2c2016" stroke-width="2" opacity=".6"/>`;
    return `${poles}<path d="M${x} ${base - h}L${x + w / 2} ${base}H${x - w / 2}z" fill="url(#hide)"/>${seams}
      <path d="M${x - w * 0.09} ${base}L${x} ${base - h * 0.36}L${x + w * 0.09} ${base}z" fill="${lit ? '#ffb257' : '#120c08'}" opacity="${lit ? 0.85 : 1}"/>
      ${lit ? `<ellipse cx="${x}" cy="${base + 4}" rx="${w * 0.22}" ry="8" fill="#ff9a3c" opacity=".25"/>` : ''}`;
  }
  // הרים רחוקים: קו רכס חלק עם גבהים אקראיים
  function ridge(base, amp, fill, n = 9) {
    let d = `M-20 ${base}`;
    for (let i = 0; i <= n; i++) { const x = -20 + i * 1640 / n, y = base - amp * (0.4 + rnd() * 0.6); d += `Q${x - 1640 / n / 2} ${y - amp * 0.3} ${x} ${y}`; }
    return `<path d="${d}V1000H-20z" fill="${fill}"/>`;
  }



  // ---------- כפר, אפשרות א (6,000 לפנה״ס): בוקר, בתי בוץ, שדות חיטה, ממגורה, ומועצת זקנים מתחת לעץ ----------
  // דמות ביום: גלימה פשוטה בצבע אדמה. pose: 0 עומדת, 1 מעדר, 2 כד על הראש, 3 יושבת, 4 מדברת (יד מורמת)
  function villager(x, base, s, flip, c, pose = 0) {
    const skin = '#8a5a3a', sh = '#00000030';
    let body;
    if (pose === 3) body = `<circle cx="0" cy="-58" r="10" fill="${skin}"/><path d="M-12 -48h24l8 30h18v18h-54z" fill="${c}"/><path d="M-12 -48h8l-6 48h-8z" fill="${sh}"/>`;
    else body = `<circle cx="0" cy="-100" r="11" fill="${skin}"/><path d="M-13 -88h26l6 74h-38z" fill="${c}"/><path d="M-13 -88h9l-8 74h-7z" fill="${sh}"/><rect x="-8" y="-14" width="5" height="14" fill="${skin}"/><rect x="3" y="-14" width="5" height="14" fill="${skin}"/>`;
    const extra = pose === 1 ? `<path d="M10 -80l22 70" stroke="#4a3220" stroke-width="4"/><path d="M28 -14l14 -4 2 8z" fill="#5a5a5a"/><path d="M8 -84l10 24" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>`
      : pose === 2 ? `<path d="M-12 -112q12 -26 24 0z" fill="#b5653a"/><ellipse cx="0" cy="-112" rx="12" ry="3" fill="#7a3f22"/><path d="M10 -86l6 -24" stroke="${skin}" stroke-width="5" stroke-linecap="round"/>`
      : pose === 4 ? `<path d="M10 -84l18 -28" stroke="${skin}" stroke-width="6" stroke-linecap="round"/><path d="M-12 -84l-8 70" stroke="#5a4028" stroke-width="4"/>` : '';
    return `<g transform="translate(${x} ${base}) scale(${s * flip} ${s})">${body}${extra}</g>`;
  }
  function goat(x, base, s, flip, c = '#e8e0d0') {
    return `<g transform="translate(${x} ${base}) scale(${s * flip} ${s})" fill="${c}"><ellipse cx="0" cy="-24" rx="22" ry="12"/><path d="M16 -30l14 -12 6 4 -8 14z"/><path d="M30 -42l4 -10M26 -42l-2 -10" stroke="#5a4a3a" stroke-width="2.5"/><rect x="-16" y="-16" width="4" height="16"/><rect x="-6" y="-16" width="4" height="16"/><rect x="6" y="-16" width="4" height="16"/><rect x="14" y="-16" width="4" height="16"/></g>`;
  }
  // בית בוץ עם גג שטוח, פתח, וסולם לגג
  function mudHouse(x, base, w, h, c, ladder) {
    return `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x - 4}" y="${base - h - 8}" width="${w + 8}" height="10" fill="#7a5a3a"/>
      <rect x="${x}" y="${base - h}" width="${w * 0.18}" height="${h}" fill="#00000022"/>
      <path d="M${x + w * 0.42} ${base}v${-h * 0.5}a${w * 0.08} ${w * 0.08} 0 0 1 ${w * 0.16} 0v${h * 0.5}z" fill="#2a1a10"/>
      <rect x="${x + w * 0.72}" y="${base - h * 0.72}" width="${w * 0.1}" height="${h * 0.14}" fill="#2a1a10"/>
      ${ladder ? `<path d="M${x + w + 6} ${base}l10 ${-h - 22}M${x + w + 22} ${base}l10 ${-h - 22}${[0.2, 0.4, 0.6, 0.8].map(t => `M${x + w + 6 + 10 * t} ${base - (h + 22) * t}h16`).join('')}" stroke="#5a3a22" stroke-width="3"/>` : ''}`;
  }
  function roundHut(x, base, r, c) {
    return `<rect x="${x - r}" y="${base - r * 0.9}" width="${r * 2}" height="${r * 0.9}" fill="${c}"/><path d="M${x - r * 1.2} ${base - r * 0.85}L${x} ${base - r * 2.1}L${x + r * 1.2} ${base - r * 0.85}z" fill="#b8913e"/>
      <path d="M${x - r * 1.2} ${base - r * 0.85}L${x} ${base - r * 2.1}L${x + r * 1.2} ${base - r * 0.85}" stroke="#8a6a2a" stroke-width="3" fill="none"/>${[0.3, 0.55, 0.8].map(t => `<path d="M${x - r * 1.2 * t} ${base - r * 2.1 + r * 1.25 * t}h${r * 2.4 * t}" stroke="#9a7a32" stroke-width="2"/>`).join('')}
      <path d="M${x - r * 0.2} ${base}v${-r * 0.55}h${r * 0.4}v${r * 0.55}z" fill="#2a1a10"/>`;
  }
  function grass(x, y, sc, fill) {
    let d = '';
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 10 + (rnd() - 0.5) * 8, h = 22 + rnd() * 26, bx = (i - 3) * 2.5, tx = bx + Math.sin(a * Math.PI / 180) * h, ty = -Math.cos(a * Math.PI / 180) * h; d += `M${bx - 1.5} 0Q${(bx + tx) / 2} ${ty / 2} ${tx} ${ty}Q${(bx + tx) / 2 + 2} ${ty / 2} ${bx + 1.5} 0z`; }
    return `<path transform="translate(${x} ${y}) scale(${sc})" d="${d}" fill="${fill}"/>`;
  }

  SCENES['2a'] = () => {   // אפשרות א (בוקר). לא בשימוש כרגע
    seed = 53;
    // שדות: רצועות חיטה בפרספקטיבה
    let fields = '';
    const bands = ['#c9a24a', '#a8873a', '#d6b45a', '#8f9a48', '#c29a40'];
    for (let r = 0; r < 5; r++) {
      const y0 = 650 + r * 22, y1 = y0 + 22;
      fields += `<path d="M-20 ${y0}L1620 ${y0 - 6}L1620 ${y1 - 6}L-20 ${y1}z" fill="${bands[r]}"/>`;
      for (let k = 0; k < 30; k++) fields += `<path d="M${k * 56 + (r % 2) * 20} ${y0 + 4}l4 ${14}" stroke="#00000020" stroke-width="2"/>`;
    }
    // עץ גדול לשמאל: צמרת של עיגולים ירוקים
    let crown = '';
    for (let k = 0; k < 26; k++) { const a = rnd() * Math.PI * 2, d = rnd() * 120; crown += `<circle cx="${300 + Math.cos(a) * d * 1.4}" cy="${430 + Math.sin(a) * d * 0.7}" r="${40 + rnd() * 34}" fill="${['#3f6a32', '#4c7a3a', '#35592b', '#5a8a44'][k % 4]}"/>`; }
    // מועצת הזקנים מתחת לעץ
    const council = villager(190, 800, 0.95, 1, '#7a5a8a', 3) + villager(250, 812, 0.95, 1, '#6b4a2a', 3) + villager(420, 812, 0.95, -1, '#4a5a7a', 3) + villager(470, 800, 0.95, -1, '#8a4a3a', 3) + villager(330, 800, 1.05, 1, '#c9b48b', 4);
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#020403"/><stop offset=".14" stop-color="#1c2c4a"/><stop offset=".32" stop-color="#4f7aa8"/><stop offset=".52" stop-color="#a9c4d6"/><stop offset=".64" stop-color="#f2d9a8"/>
    </linearGradient>
    <radialGradient id="vsun" cx="1240" cy="560" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff2c8" stop-opacity=".9"/><stop offset=".12" stop-color="#ffe2a0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
    <linearGradient id="vsmoke" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9a948a" stop-opacity=".38"/><stop offset=".6" stop-color="#b8b2a8" stop-opacity=".16"/><stop offset="1" stop-color="#b8b2a8" stop-opacity="0"/></linearGradient>
    <linearGradient id="vground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a3a"/><stop offset="1" stop-color="#5a4226"/></linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#vsky)"/>
  <rect width="1600" height="1000" fill="url(#vsun)"/>
  <circle cx="1240" cy="560" r="34" fill="#fff6dc"/>
  <g fill="#ffffff" opacity=".55"><ellipse cx="520" cy="330" rx="110" ry="18"/><ellipse cx="600" cy="318" rx="70" ry="16"/><ellipse cx="1000" cy="260" rx="140" ry="16"/><ellipse cx="1080" cy="250" rx="80" ry="14"/></g>
  ${ridge(600, 90, '#7d97a8', 7)}
  ${ridge(625, 60, '#6a8a6a', 10)}
  <path d="M-20 640Q500 628 800 636T1620 632V1000H-20z" fill="#7a8a48"/>
  ${fields}
  <path d="M-20 760Q500 748 800 756T1620 752V1000H-20z" fill="url(#vground)"/>
  <!-- ממגורת תבואה: העודף שנשמר הוא תחילת העושר והכוח -->
  <rect x="1060" y="650" width="70" height="80" fill="#b8865a"/><path d="M1052 652L1095 600L1138 652z" fill="#b8913e"/><rect x="1086" y="690" width="18" height="40" fill="#2a1a10"/>
  ${mudHouse(760, 760, 130, 90, '#c49466', true)}${mudHouse(880, 750, 110, 74, '#b88a5c', false)}${mudHouse(1150, 762, 150, 100, '#c99c6c', true)}
  ${roundHut(660, 770, 46, '#b07a4e')}${roundHut(1380, 772, 52, '#b47e52')}${roundHut(1000, 768, 40, '#aa7648')}
  <path class="smoke" d="M812 668q-40 -60 0 -130t-20 -150h60q-10 80 20 150t-30 130z" fill="url(#vsmoke)"/>
  <path class="smoke" d="M1212 658q-40 -60 0 -130t-20 -140h60q-10 70 20 140t-30 130z" fill="url(#vsmoke)" style="animation-delay:-3s"/>
  <!-- גדר אבנים נמוכה -->
  ${Array.from({ length: 22 }, (_, k) => `<ellipse cx="${560 + k * 46}" cy="${790 + (k % 2) * 3}" rx="26" ry="11" fill="${k % 3 ? '#8a8270' : '#a09a88'}"/>`).join('')}
  <!-- עץ ומועצה -->
  <path d="M286 820q-6 -150 14 -300l24 0q-6 120 18 300z" fill="#4a3220"/><path d="M300 600l-60 -70M320 580l70 -60" stroke="#4a3220" stroke-width="16" stroke-linecap="round"/>
  ${crown}
  <ellipse cx="330" cy="822" rx="230" ry="30" fill="#00000026"/>
  ${council}
  <!-- שביל, ואנשים בעבודה -->
  <path d="M640 1000Q760 880 900 840T1100 820" stroke="#a88a5a" stroke-width="60" fill="none" opacity=".45"/>
  ${villager(560, 690, 0.7, 1, '#7a6a4a', 1)}${villager(1460, 684, 0.62, -1, '#6a5a3a', 1)}
  ${villager(980, 860, 1.1, -1, '#9a4a3a', 2)}${villager(1060, 870, 0.8, -1, '#4a6a8a', 0)}
  ${goat(1260, 850, 1.1, -1)}${goat(1330, 870, 1, 1, '#9a8a7a')}${goat(1200, 880, 0.9, 1, '#d8d0c0')}
  ${grass(80, 960, 1.6, '#5a6a2a')}${grass(520, 975, 1.3, '#6a7a32')}${grass(1500, 965, 1.7, '#5a6a2a')}${grass(1180, 980, 1.2, '#6a7a32')}${grass(40, 880, 1, '#6a7a32')}
</svg>`;
  };

  // ---------- כפר, אפשרות ב: שקיעה. כפר בתים צפופים על גבעה, חלונות מוארים, אלומות חיטה, ומועצה סביב מדורה ----------
  function sheaf(x, base, s) {
    return `<g transform="translate(${x} ${base}) scale(${s})"><path d="M-6 0L-3 -34L-16 -76Q0 -86 16 -76L3 -34L6 0z" fill="#7a4a1e"/><path d="M3 -34L16 -76Q8 -82 0 -82L1 -34z" fill="#d08a3a" opacity=".75"/><rect x="-6" y="-38" width="12" height="5" fill="#2a1a0c"/></g>`;
  }
  SCENES[2] = () => {   // אפשרות ב (שקיעה)
    seed = 71;
    // הכפר על הגבעה: בתים מלבניים צפופים בשכבות, עם פתחים מוארים
    let town = '';
    const rows = [[560, 1180, 600, 46], [600, 1240, 650, 52], [520, 1290, 700, 58]];
    rows.forEach(([x0, x1, base, hMax], r) => {
      let x = x0;
      while (x < x1) {
        const w = 50 + rnd() * 50, h = hMax * (0.6 + rnd() * 0.5), c = ['#3a2418', '#432a1c', '#4c301e', '#35211a'][(rnd() * 4) | 0];
        town += `<rect x="${x}" y="${base - h}" width="${w}" height="${h + 40}" fill="${c}"/><rect x="${x - 3}" y="${base - h - 5}" width="${w + 6}" height="6" fill="#2a1a10"/>`;
        town += `<rect x="${x}" y="${base - h}" width="${w}" height="${h + 40}" fill="url(#sunside)"/>`;
        if (rnd() < 0.6) town += `<rect x="${x + w * 0.4}" y="${base - h * 0.55}" width="${w * 0.18}" height="${h * 0.3}" fill="#ffb24f"/><circle cx="${x + w * 0.49}" cy="${base - h * 0.4}" r="${w * 0.5}" fill="url(#vglw)"/>`;
        if (rnd() < 0.3) town += `<path d="M${x + w * 0.7} ${base - h - 4}l6 -30M${x + w * 0.7 + 12} ${base - h - 4}l6 -30M${x + w * 0.7 + 2} ${base - h - 14}h14M${x + w * 0.7 + 4} ${base - h - 24}h14" stroke="#24160c" stroke-width="2.5"/>`;
        if (rnd() < 0.18) town += `<g transform="translate(${x + w * 0.3} ${base - h - 4}) scale(.42)" fill="#1a100a"><circle cy="-62" r="9"/><path d="M-11-50h22l4 50h-30z"/></g>`;
        x += w + 2;
      }
    });
    let birds = '';
    for (let k = 0; k < 9; k++) { const bx = 300 + rnd() * 900, by = 200 + rnd() * 160, sc = 0.6 + rnd() * 0.8; birds += `<path d="M${bx} ${by}q${8 * sc} ${-7 * sc} ${16 * sc} 0q${8 * sc} ${-7 * sc} ${16 * sc} 0" stroke="#2a1420" stroke-width="2" fill="none"/>`; }
    let sheaves = '';
    for (let k = 0; k < 9; k++) sheaves += sheaf(60 + k * 58 + rnd() * 20, 840 + (k % 2) * 18, 0.9 + rnd() * 0.3);
    for (let k = 0; k < 6; k++) sheaves += sheaf(1180 + k * 66 + rnd() * 20, 850 + (k % 2) * 16, 0.9 + rnd() * 0.3);
    const FX = 860, FY = 790;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="v2sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#020403"/><stop offset=".15" stop-color="#241a3a"/><stop offset=".34" stop-color="#5e2f4e"/><stop offset=".5" stop-color="#b8573a"/><stop offset=".62" stop-color="#f0a050"/>
    </linearGradient>
    <radialGradient id="v2sun" cx="1010" cy="560" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd690" stop-opacity=".85"/><stop offset=".18" stop-color="#ff9a50" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a50" stop-opacity="0"/></radialGradient>
    <linearGradient id="sunside" x1="1" x2="0"><stop offset="0" stop-color="#ff9a50" stop-opacity=".28"/><stop offset=".5" stop-color="#ff9a50" stop-opacity="0"/></linearGradient>
    <radialGradient id="vglw"><stop offset="0" stop-color="#ffb24f" stop-opacity=".35"/><stop offset="1" stop-color="#ffb24f" stop-opacity="0"/></radialGradient>
    <radialGradient id="v2fire" cx="${FX}" cy="${FY}" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
    <linearGradient id="v2smoke" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3a2a30" stop-opacity=".5"/><stop offset="1" stop-color="#3a2a30" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#v2sky)"/>
  <rect width="1600" height="1000" fill="url(#v2sun)"/>
  <circle cx="1010" cy="580" r="70" fill="#ffdc96"/>
  <g fill="#c86a5a" opacity=".45"><ellipse cx="420" cy="380" rx="180" ry="10"/><ellipse cx="1180" cy="420" rx="220" ry="9"/><ellipse cx="760" cy="300" rx="140" ry="7"/></g>
  ${birds}
  ${ridge(610, 80, '#4a2a40', 8)}
  ${ridge(640, 50, '#38202e', 11)}
  <!-- הגבעה של הכפר -->
  <path d="M420 760Q560 600 900 580T1440 760z" fill="#2a1810"/>
  <path class="smoke" d="M760 560q-30 -60 0 -120t-16 -130h44q-8 70 16 130t-24 120z" fill="url(#v2smoke)"/>
  <path class="smoke" d="M1090 600q-30 -60 0 -120t-16 -120h44q-8 60 16 120t-24 120z" fill="url(#v2smoke)" style="animation-delay:-3s"/>
  ${town}
  <!-- ממגורה גבוהה בקצה הכפר -->
  <rect x="1300" y="620" width="60" height="120" fill="#3a2418"/><path d="M1292 622L1330 570L1368 622z" fill="#2a1810"/><rect x="1300" y="620" width="60" height="120" fill="url(#sunside)"/>
  <path d="M-20 740Q500 720 800 734T1620 728V1000H-20z" fill="#1e1410"/>
  <rect width="1600" height="1000" fill="url(#v2fire)" class="glow"/>
  ${sheaves}
  <!-- מועצת הכפר סביב מדורה, מתחת לגבעה -->
  ${stander(FX + 150, FY + 10, 0.8, -1, 1)}
  ${stander(FX - 120, FY - 6, 0.66, 1, 0)}${stander(FX + 60, FY - 10, 0.62, -1, 0)}
  <g class="fire" transform="translate(${FX} ${FY}) scale(1.1)">
    <path d="M-46 4l88-18M-40-14l84 16" stroke="#2a1a10" stroke-width="10" stroke-linecap="round"/>
    <path class="f1" d="M0 0C-34-4-30-40-12-62C-14-40 0-36 2-56C10-38 28-30 22-12C18 0 10 2 0 0z" fill="url(#flame)"/>
    <path class="f2" d="M-4 0C-22-6-18-28-6-40C-4-26 6-24 8-34C16-20 18-8 10-2z" fill="#ffe3a0"/>
    <circle class="e1" cx="6" cy="-70" r="2" fill="#ffb15c"/><circle class="e2" cx="-10" cy="-60" r="1.6" fill="#ffb15c"/>
  </g>
  ${sitter(FX - 200, FY + 40, 0.9, 1)}${sitter(FX - 80, FY + 52, 0.85, 1)}${sitter(FX + 90, FY + 50, 0.85, -1)}
  <path d="M-20 900Q500 870 800 886T1620 878V1000H-20z" fill="#0c0806"/>
  ${tuft(120, 910, 2.2, 1)}${tuft(460, 920, 1.8, -1)}${tuft(1120, 915, 2, 1)}${tuft(1480, 905, 2.4, -1)}${tuft(820, 930, 1.6, 1)}
</svg>`;
  };

  // ---------- תמונות זמניות (placeholders) לכל התקופות אחרי מצב הטבע ----------
  // הציורים של השבט והכפר נשמרו ב־SCENE_DRAFTS, אבל דריה לא אהבה אותם, אז בינתיים יש תמונה זמנית.
  window.SCENE_DRAFTS = { villageA: SCENES['2a'], villageB: SCENES[2] };
  delete SCENES['2a'];
  const ERA_PH = [
    null,
    ['שבט', '#4a2614', '#d9773a', `<path d="M640 760L800 520L960 760z"/><path d="M780 520l-30 -40M820 520l30 -40M800 520v-44" stroke="currentColor" stroke-width="10"/><path d="M1060 760q-30-60 10-110q-4 40 20 50q10-30 0-60q50 50 30 120z"/>`],
    ['כפר', '#4b4120', '#e0b050', `<path d="M520 760v-120h150v120zM690 760v-160h180v160zM890 760v-110h140v110z"/><path d="M500 640l95-70 95 70zM1050 650l-80-80-80 80z"/><rect x="1060" y="620" width="60" height="140"/><path d="M1050 622L1090 570L1130 622z"/>`],
    ['עיר', '#5a4630', '#e0a060', `<path d="M480 760V600h60v-40h40v40h80v-40h40v40h80v-40h40v40h80v-40h40v40h60v160z"/><path d="M700 600l100-80 100 80z" opacity=".7"/><rect x="760" y="440" width="80" height="80" opacity=".7"/><path d="M745 440h110l-55-50z" opacity=".7"/>`],
    ['ממלכה', '#3b3e48', '#c9b27a', `<path d="M560 760V560h60v-40h30v40h30v-40h30v40h30v-40h30v40h60v200z"/><path d="M640 520V380h-20l40-60 40 60h-20v140z"/><path d="M880 520V420h-20l40-60 40 60h-20v100z"/><rect x="760" y="660" width="80" height="100" rx="40" fill="#00000066"/><path d="M790 330v-60l40 14-40 14" />`],
    ['דיקטטורה', '#2b2c2e', '#c0392b', `<rect x="520" y="440" width="560" height="320"/><rect x="600" y="460" width="70" height="260" fill="#8e1d18"/><rect x="930" y="460" width="70" height="260" fill="#8e1d18"/><rect x="700" y="600" width="200" height="30"/><path d="M800 600v-80" stroke="currentColor" stroke-width="14"/><circle cx="800" cy="500" r="22"/><path d="M812 520l40-50" stroke="currentColor" stroke-width="12" stroke-linecap="round"/>`],
    ['פרלמנט', '#1e4057', '#8fbfdf', `<path d="M640 560a160 120 0 0 1 320 0z"/><rect x="600" y="556" width="400" height="22"/>${[620, 690, 760, 830, 900, 950].map(x => `<rect x="${x}" y="584" width="30" height="150"/>`).join('')}<rect x="570" y="734" width="460" height="26"/><path d="M800 440v-60l40 14-40 14"/>`],
    ['ראש ממשלה', '#22305e', '#9fb4ff', `<rect x="620" y="400" width="360" height="360"/>${Array.from({ length: 24 }, (_, k) => `<rect x="${650 + (k % 6) * 54}" y="${430 + Math.floor(k / 6) * 70}" width="30" height="40" fill="#00000055"/>`).join('')}<rect x="740" y="660" width="120" height="100" fill="#00000077"/><path d="M800 400v-80l50 18-50 18"/>`],
    ['השליט הקפיטליסטי', '#3c1352', '#ff6bd5', `${[[480, 140, 320], [620, 120, 460], [740, 150, 560], [890, 120, 420], [1010, 130, 500]].map(([x, w, h]) => `<rect x="${x}" y="${760 - h}" width="${w}" height="${h}"/>`).join('')}<path d="M815 200v-60" stroke="currentColor" stroke-width="8"/>`]
  ];
  for (let k = 1; k < ERA_PH.length; k++) {
    const [name, c, light, art] = ERA_PH[k];
    SCENES[k] = () => `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="ph${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020403"/><stop offset=".3" stop-color="${c}" stop-opacity=".7"/><stop offset=".72" stop-color="${c}"/><stop offset="1" stop-color="#020403"/></linearGradient>
    <radialGradient id="phl${k}" cx="800" cy="620" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${light}" stop-opacity=".28"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#ph${k})"/>
  <rect width="1600" height="1000" fill="url(#phl${k})"/>
  <g fill="#0a0c12" color="#0a0c12" opacity=".85">${art}</g>
  <path d="M-20 760Q500 748 800 756T1620 752V1000H-20z" fill="#08090c"/>
  <text x="800" y="880" text-anchor="middle" font-family="Frank Ruhl Libre, serif" font-weight="900" font-size="120" fill="#ffffff" opacity=".07">${name}</text>
  <text x="800" y="930" text-anchor="middle" font-family="Assistant, sans-serif" font-size="22" fill="#ffffff" opacity=".35">תמונה זמנית</text>
</svg>`;
  }

  // ---------- שבט (9,000 לפנה״ס), בסגנון היער: דמדומים, אוהלי עור מוארים מבפנים, מדורה גדולה,
  // ודמויות שזזות: ילדים רצים, כלב, צייד חוזר עם שלל, עשן עולה ----------
  // עץ רחב (לא מחט): גזע וצמרת עגולה מכמה עיגולים. כדי שהשבט ייראה שונה מהיער
  function oak(x, base, h, fill) {
    let c = `<path d="M${x - h * 0.03} ${base}l${h * 0.01} ${-h * 0.5}h${h * 0.04}l${h * 0.01} ${h * 0.5}z" fill="${fill}"/>`;
    for (let k = 0; k < 9; k++) { const a = rnd() * Math.PI, d = rnd() * h * 0.22; c += `<circle cx="${x + Math.cos(a) * d * 1.3}" cy="${base - h * 0.62 - Math.sin(a) * d * 0.8 + h * 0.1}" r="${h * (0.12 + rnd() * 0.1)}" fill="${fill}"/>`; }
    return c;
  }
  function rock(x, base, w, fill) { return `<path d="M${x - w / 2} ${base}Q${x - w * 0.45} ${base - w * 0.45} ${x - w * 0.1} ${base - w * 0.55}Q${x + w * 0.35} ${base - w * 0.5} ${x + w / 2} ${base}z" fill="${fill}"/>`; }
  function tbTipi(x, base, h, lit) {
    const w = h * 0.78;
    return `<g transform="translate(${x} ${base})">
      <path d="M${-w / 2} 0L0 ${-h}L${w / 2} 0z" fill="url(#tbHide)"/>
      <path d="M${-w / 2} 0L0 ${-h}L${-w * 0.08} 0z" fill="#000" opacity=".28"/>
      <path d="M${-w * 0.05} ${-h * 0.98}l${-w * 0.12} ${-h * 0.16}M${w * 0.04} ${-h * 0.98}l${w * 0.12} ${-h * 0.17}M0 ${-h}v${-h * 0.15}" stroke="#1a0f08" stroke-width="${h * 0.025}" stroke-linecap="round"/>
      ${lit ? `<path d="M${-w * 0.1} 0Q0 ${-h * 0.36} ${w * 0.1} 0z" fill="url(#tbDoor)"/>` : `<path d="M${-w * 0.09} 0Q0 ${-h * 0.32} ${w * 0.09} 0z" fill="#0b0604"/>`}
      <path d="M${-w * 0.36} ${-h * 0.28}q${w * 0.1} ${-h * 0.06} ${w * 0.2} 0M${w * 0.16} ${-h * 0.4}q${w * 0.1} ${-h * 0.06} ${w * 0.2} 0" stroke="#e8a060" stroke-opacity=".25" stroke-width="${h * 0.02}" fill="none"/>
    </g>`;
  }
  // ילד רץ (פונה ימינה). הרגליים והידיים מתנדנדות
  function tbKid(s) {
    return `<g transform="scale(${s})" fill="url(#rimT)">
      <g class="tb-leg"><path d="M-3 -30l-3 30h7l2-30z"/></g><g class="tb-leg tb-alt"><path d="M-1 -30l3 30h7l-3-30z"/></g>
      <path d="M-9 -58q9-6 18 0l3 30h-24z"/><circle cx="2" cy="-68" r="9"/>
      <g class="tb-leg tb-alt"><path d="M-6 -54l-10 20l5 3l10-19z"/></g><g class="tb-leg"><path d="M6 -54l12 18l-5 4l-11-17z"/></g>
    </g>`;
  }
  function tbDog(s) {
    return `<g transform="scale(${s})" fill="url(#rimT)">
      <path d="M-30 -30q20-8 44-2l10-12l6 2l-2 12q6 4 4 10l-12 0l-4 4q-20 6-42 2l-10 8l-2-4l8-8z"/>
      <g class="tb-leg"><path d="M-24 -20l-4 20h5l5-20z"/></g><g class="tb-leg tb-alt"><path d="M8 -20l4 20h5l-3-20z"/></g>
    </g>`;
  }
  // צייד הולך שמאלה, עם חנית ושלל על הכתף
  function tbHunter(s) {
    return `<g transform="scale(${-s} ${s})" fill="url(#rimT)">
      <g class="tb-step"><path d="M-6 -60l-8 60h9l7-60z"/></g><g class="tb-step tb-alt"><path d="M0 -60l6 60h9l-7-60z"/></g>
      <path d="M-16 -112q16-10 32 0l4 54h-40z"/><circle cx="2" cy="-126" r="13"/>
      <path d="M-30 -150l70 150" stroke="#140b06" stroke-width="4"/>
      <path d="M-22 -118q-20-14-6-30q18-6 34 8q4 10-6 18z" fill="#2a1a10"/>
    </g>`;
  }
  const TB_SITTERS = (FX, FY) => `${sitter(FX - 170, FY + 6, 1, 1)}${sitter(FX + 175, FY + 8, 1.05, -1)}${sitter(FX - 95, FY + 40, 1.15, 1)}`;

  const tribeEvening = () => {
    seed = 31;
    let stars = '';
    for (let i = 0; i < 40; i++) stars += `<circle cx="${rnd() * 1600}" cy="${rnd() * 180}" r="${0.6 + rnd() * 1.1}" fill="#fff" opacity="${0.15 + rnd() * 0.45}"/>`;
    const FX = 800, FY = 752;
    const ridge = (y, amp, fill, step) => { let d = `M-20 ${y}`; for (let x = 0; x <= 1660; x += step) { const pk = y - amp * (0.35 + rnd() * 0.65); d += `L${x - step * (0.3 + rnd() * 0.4)} ${pk}L${x} ${y - amp * rnd() * 0.25}`; } return `<path d="${d}V1000H-20z" fill="${fill}"/>`; };
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="tbSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#070a16"/><stop offset=".25" stop-color="#1c1836"/><stop offset=".4" stop-color="#4a2a4a"/><stop offset=".5" stop-color="#a24e36"/><stop offset=".58" stop-color="#e3954a"/>
    </linearGradient>
    <linearGradient id="tbFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0704a" stop-opacity="0"/><stop offset=".5" stop-color="#c0704a" stop-opacity=".22"/><stop offset="1" stop-color="#c0704a" stop-opacity="0"/></linearGradient>
    <radialGradient id="tbGlow" cx="${FX}" cy="${FY}" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".55"/><stop offset=".35" stop-color="#d4541c" stop-opacity=".2"/><stop offset="1" stop-color="#d4541c" stop-opacity="0"/></radialGradient>
    <linearGradient id="tbHide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1810"/><stop offset=".6" stop-color="#4a2c18"/><stop offset="1" stop-color="#7a4422"/></linearGradient>
    <radialGradient id="tbDoor" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#ffd38a"/><stop offset=".6" stop-color="#e07a2a"/><stop offset="1" stop-color="#7a2a10"/></radialGradient>
    <filter id="tbBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
    <linearGradient id="rimT" x1="0" x2="1"><stop offset=".5" stop-color="#07080b"/><stop offset="1" stop-color="#9a4a1e"/></linearGradient>
    <linearGradient id="leaf" x1="0" x2="1"><stop offset=".4" stop-color="#0a0d0b"/><stop offset="1" stop-color="#5a3418"/></linearGradient>
    <linearGradient id="rim" x1="0" x2="1"><stop offset=".45" stop-color="#06080b"/><stop offset="1" stop-color="#a8501f"/></linearGradient>
    <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#ff8a2a"/><stop offset="1" stop-color="#c2361a" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#tbSky)"/>
  ${stars}
  <path d="M1250 120a26 26 0 1 0 22 40a22 22 0 1 1 -22 -40z" fill="#f2e6c8" opacity=".7"/>
  ${ridge(560, 170, '#3a2638', 140)}
  <rect y="460" width="1600" height="200" fill="url(#tbFog)"/>
  ${ridge(630, 110, '#24172a', 110)}
  <g>${oak(140, 668, 170, '#1a1220')}${oak(300, 676, 130, '#1a1220')}${oak(1330, 672, 150, '#1a1220')}${oak(1480, 664, 180, '#1a1220')}</g>
  <rect y="560" width="1600" height="160" fill="url(#tbFog)" opacity=".8"/>
  <path d="M-20 700Q400 680 800 690T1620 696V1000H-20z" fill="#120c0c"/>
  <g>${oak(120, 780, 420, '#0b0809')}${oak(1500, 784, 460, '#0b0809')}${rock(300, 772, 160, '#0d0a0a')}${rock(1300, 770, 120, '#0d0a0a')}</g>
  <rect width="1600" height="1000" fill="url(#tbGlow)" class="glow"/>
  ${tbTipi(640, 712, 130, false)}${tbTipi(980, 708, 140, true)}${tbTipi(490, 738, 210, true)}${tbTipi(1110, 734, 230, true)}
  <g filter="url(#tbBlur)"><path class="smoke" d="M1120 512q-40-40 -10-90q-40-40 0-100q50 40 30 100q40 50 -20 90z" fill="#b8a4a0" opacity=".16"/>
  <path class="smoke" style="animation-delay:-3s" d="M490 534q-36-36 -8-80q-36-36 0-90q46 36 26 90q36 46 -18 80z" fill="#b8a4a0" opacity=".14"/>
  <path class="smoke" style="animation-delay:-5s" d="M980 570q-26-30 -6-60q-26-26 0-64q34 26 18 64q26 34 -12 60z" fill="#b8a4a0" opacity=".12"/></g>
  <g transform="translate(1290 740)"><path d="M0 0v-90M70 0v-90M-6 -84h82" stroke="#1a0f08" stroke-width="6"/><path d="M6 -80h56l-6 50h-44z" fill="#5a3420" opacity=".9"/></g>
  <path d="M560 744l40 -120M572 744l20 -118" stroke="#1a0f08" stroke-width="4"/>
  <ellipse cx="${FX}" cy="${FY + 4}" rx="260" ry="40" fill="#ff8a3a" opacity=".14"/>
  ${bush(FX - 380, FY - 2, 1.1, 1)}${bush(FX + 390, FY - 4, 1.2, -1)}
  
  ${TB_SITTERS(FX, FY)}
  <g class="fire" transform="translate(${FX} ${FY}) scale(1.35)">
    <path d="M-46 4l88-18M-40-14l84 16" stroke="#2a1a10" stroke-width="10" stroke-linecap="round"/>
    <path class="f1" d="M0 0C-34-4-30-40-12-62C-14-40 0-36 2-56C10-38 28-30 22-12C18 0 10 2 0 0z" fill="url(#flame)"/>
    <path class="f2" d="M-4 0C-22-6-18-28-6-40C-4-26 6-24 8-34C16-20 18-8 10-2z" fill="#ffe3a0"/>
    <circle class="e1" cx="6" cy="-70" r="2" fill="#ffb15c"/><circle class="e2" cx="-10" cy="-60" r="1.6" fill="#ffb15c"/><circle class="e3" cx="14" cy="-54" r="1.4" fill="#ffd27a"/>
  </g>
  <g transform="translate(1010 786)"><g class="tb-walk">${tbHunter(1.25)}</g></g>
  <g transform="translate(560 838)"><g class="tb-run">${tbKid(1.7)}</g></g>
  <g transform="translate(600 852)"><g class="tb-run tb-run2">${tbKid(1.45)}</g></g>
  <g transform="translate(520 856)"><g class="tb-run tb-run3">${tbDog(1.5)}</g></g>
  <path d="M-20 860Q500 830 800 850T1620 845V1000H-20z" fill="#050303"/>
  ${rock(80, 900, 420, '#030202')}${rock(1540, 905, 460, '#030202')}${rock(330, 880, 140, '#050303')}
  ${tuft(FX - 260, 880, 2.1, 1)}${tuft(FX + 270, 885, 2.2, -1)}${tuft(FX - 30, 905, 1.7, 1)}${tuft(FX + 600, 872, 2.3, -1)}${tuft(FX - 620, 874, 2.3, 1)}
</svg>`;
  };
  window.SCENE_DRAFTS.tribeEvening = tribeEvening;   // גרסת הערב: דריה רצתה שונה יותר מהיער

  // דייג עומד בנהר עם חנית (הידיים והחנית זזות)
  function tbFisher(s) {
    return `<g transform="scale(${s})" fill="url(#rimT)">
      <path d="M-8 -62l-6 62h9l5-62zM2 -62l6 62h9l-7-62z"/>
      <path d="M-16 -114q16-10 32 0l4 54h-40z"/><circle cx="2" cy="-128" r="13"/>
      <g class="tb-fish"><path d="M-2 -104l40 26l-4 6l-40-24z"/><path d="M8 -160l60 190" stroke="#2a1a10" stroke-width="4"/></g>
    </g>`;
  }
  // אישה ליד אש בישול, כורעת
  function tbCook(s) {
    return `<g transform="scale(${s})" fill="url(#rimT)"><circle cx="-6" cy="-70" r="12"/><path d="M-20 -58q14-8 28 2l12 40l-20 16h-30l6-22z"/><path d="M4 -44l26 14l-3 6l-26-12z"/></g>`;
  }

  SCENES[1] = () => {
    seed = 31;
    const ridge = (y, amp, fill, step) => { let d = `M-20 ${y}`; for (let x = 0; x <= 1660; x += step) { const pk = y - amp * (0.35 + rnd() * 0.65); d += `L${x - step * (0.3 + rnd() * 0.4)} ${pk}L${x} ${y - amp * rnd() * 0.25}`; } return `<path d="${d}V1000H-20z" fill="${fill}"/>`; };
    const hills = (y, amp, fill, step) => { let d = `M-20 ${y}`; for (let x = 0; x <= 1700; x += step) d += `Q${x - step / 2} ${y - amp * (0.5 + rnd() * 0.5)} ${x} ${y - amp * rnd() * 0.3}`; return `<path d="${d}V1000H-20z" fill="${fill}"/>`; };
    const reeds = (x, y, sc, flip) => { let d = ''; for (let k = 0; k < 9; k++) { const bx = (k - 4) * 5, h = 70 + rnd() * 70, tx = bx + (rnd() - 0.3) * 30; d += `M${bx - 2} 0Q${(bx + tx) / 2} ${-h / 2} ${tx} ${-h}Q${(bx + tx) / 2 + 3} ${-h / 2} ${bx + 2} 0z`; } return `<path transform="translate(${x} ${y}) scale(${sc * flip} ${sc})" d="${d}" fill="#2c4422"/>`; };
    let shim = '';
    for (let k = 0; k < 14; k++) { const y = 700 + k * 22 + rnd() * 10, w = 20 + k * 5, x = 790 + (rnd() - 0.5) * (80 + k * 30); shim += `<path class="tb-shim" style="animation-delay:${(-rnd() * 4).toFixed(2)}s" d="M${x} ${y}h${w}" stroke="#eaf6ff" stroke-width="${1.5 + k * 0.2}" stroke-linecap="round"/>`; }
    const bird = (x, y, sc, delay) => `<g transform="translate(${x} ${y}) scale(${sc})"><g class="tb-bird" style="animation-delay:${delay}s"><path class="tb-flap" d="M0 0q9-9 18 0q9-9 18 0" stroke="#22303e" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="tbSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#173a6e"/><stop offset=".18" stop-color="#2f66a6"/><stop offset=".38" stop-color="#78b2dc"/><stop offset=".52" stop-color="#c4e2ec"/><stop offset=".6" stop-color="#f6e4a8"/>
    </linearGradient>
    <radialGradient id="tbSun" cx="1120" cy="520" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d0"/><stop offset=".12" stop-color="#ffe9a0" stop-opacity=".9"/><stop offset=".45" stop-color="#ffd27a" stop-opacity=".25"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <linearGradient id="tbRiver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8eef4"/><stop offset=".4" stop-color="#7fb6d6"/><stop offset="1" stop-color="#2f6a94"/></linearGradient>
    <linearGradient id="tbHide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a4426"/><stop offset=".55" stop-color="#a8774a"/><stop offset="1" stop-color="#d8a870"/></linearGradient>
    <radialGradient id="tbDoor" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#2a1a10"/><stop offset="1" stop-color="#1a0f08"/></radialGradient>
    <linearGradient id="rimT" x1="0" x2="1"><stop offset=".3" stop-color="#2a1a12"/><stop offset="1" stop-color="#7a5236"/></linearGradient>
    <linearGradient id="tbMeadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8aa64a"/><stop offset="1" stop-color="#4e6a2c"/></linearGradient>
    <filter id="tbBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
    <linearGradient id="tbHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef6fa" stop-opacity="0"/><stop offset=".6" stop-color="#eef6fa" stop-opacity=".45"/><stop offset="1" stop-color="#eef6fa" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#tbSky)"/>
  <rect width="1600" height="1000" fill="url(#tbSun)" class="glow"/>
  <circle cx="1120" cy="520" r="44" fill="#fff8de"/>
  ${bird(1700, 200, 1, -4)}${bird(1760, 236, 0.8, -4.4)}${bird(1730, 270, 0.9, -3.7)}${bird(1700, 330, 0.7, -16)}
  ${ridge(590, 190, '#8aa6c8', 150)}
  <rect y="470" width="1600" height="160" fill="url(#tbHaze)"/>
  ${ridge(620, 120, '#6f8eb4', 120)}
  <rect y="540" width="1600" height="130" fill="url(#tbHaze)" opacity=".8"/>
  ${hills(650, 70, '#6e8f5c', 220)}
  <g>${oak(180, 660, 150, '#4a6a3c')}${oak(330, 668, 110, '#4a6a3c')}${oak(1360, 664, 140, '#4a6a3c')}${oak(1500, 656, 170, '#4a6a3c')}</g>
  ${hills(690, 40, 'url(#tbMeadow)', 260)}
  <path d="M760 668Q700 720 740 780T640 1000H1040Q900 880 900 790T860 668z" fill="url(#tbRiver)"/>
  <g opacity=".55">${shim}</g>
  ${tbTipi(380, 730, 200, false)}${tbTipi(560, 712, 140, false)}${tbTipi(1220, 728, 210, false)}
  <g transform="translate(1290 740)"><path d="M0 0v-90M70 0v-90M-6 -84h82" stroke="#3a2414" stroke-width="6"/><path d="M6 -80h56l-6 50h-44z" fill="#b48456"/></g>
  <path d="M470 742l40 -120M482 742l20 -118" stroke="#3a2414" stroke-width="4"/>
  <g transform="translate(1060 752)">${tbCook(1.1)}<g transform="translate(46 0)"><path d="M-16 2l32 -6M-14 -6l30 6" stroke="#3a2414" stroke-width="5"/><path class="f1" d="M0 0C-14-2-12-18-4-26C-4-16 2-14 4-22C8-14 12-8 8-2z" fill="#ffb24a"/></g></g>
  <g filter="url(#tbBlur)"><path class="smoke" d="M1106 712q-30-40 -6-84q-30-40 4-96q40 40 22 96q30 46 -20 84z" fill="#e8eef2" opacity=".5"/></g>
  <g transform="translate(830 818)"><g>${tbFisher(1.15)}</g></g>
  <ellipse class="tb-ripple" cx="836" cy="818" rx="44" ry="8" fill="none" stroke="#eaf6ff" stroke-width="2"/>
  <ellipse class="tb-ripple" style="animation-delay:-1.5s" cx="836" cy="818" rx="44" ry="8" fill="none" stroke="#eaf6ff" stroke-width="2"/>
  <g transform="translate(450 790)"><g class="tb-run tb-bank">${tbKid(1.6)}</g></g>
  <g transform="translate(480 806)"><g class="tb-run tb-bank tb-run2">${tbKid(1.35)}</g></g>
  <g transform="translate(420 812)"><g class="tb-run tb-bank tb-run3">${tbDog(1.4)}</g></g>
  <g transform="translate(1180 800)"><g class="tb-walk">${tbHunter(1.25)}</g></g>
  ${rock(620, 960, 180, '#3c4a2c')}${rock(1010, 950, 150, '#3c4a2c')}
  ${reeds(600, 900, 1.4, 1)}${reeds(1060, 905, 1.5, -1)}${reeds(130, 960, 2, 1)}${reeds(1480, 965, 2.1, -1)}
  <path d="M-20 930Q300 900 560 930L600 1000H-20zM1080 1000L1110 930Q1360 905 1620 925V1000z" fill="#34481e"/>
</svg>`;
  };

  // ---------- כפר (6,000 לפנה״ס): צהריים חמים. בתי בוץ צפופים עם גגות שטוחים וסולמות על גבעה, שדות חיטה,
  // ודמויות שזזות: קוצרים עם מגל, אישה עם כד, רועה ועיזים, מטפס בסולם, חיטה ברוח ----------
  function vgHouse(x, base, w, h) {
    return `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="url(#vgWall)"/>
      <rect x="${x}" y="${base - h}" width="${w * 0.18}" height="${h}" fill="#7a5030" opacity=".45"/>
      <rect x="${x - 3}" y="${base - h - 6}" width="${w + 6}" height="8" fill="#8a5a34"/>
      <rect x="${x + w * 0.55}" y="${base - h * 0.62}" width="${w * 0.16}" height="${h * 0.22}" fill="#3a2414"/>`;
  }
  function vgLadder(x, top, h) {
    let r = '';
    for (let y = top + 10; y < top + h; y += 12) r += `M${x} ${y}h16`;
    return `<path d="M${x} ${top}v${h}M${x + 16} ${top}v${h}${r}" stroke="#4a2c16" stroke-width="3"/>`;
  }
  function vgPalm(x, base, h) {
    let f = '';
    for (let k = 0; k < 7; k++) { const a = -160 + k * 23; f += `<path d="M0 0Q${Math.cos(a * Math.PI / 180) * h * 0.25} ${Math.sin(a * Math.PI / 180) * h * 0.25 - 20} ${Math.cos(a * Math.PI / 180) * h * 0.42} ${Math.sin(a * Math.PI / 180) * h * 0.42 + 30}" stroke="#4e6a2c" stroke-width="${h * 0.04}" fill="none" stroke-linecap="round"/>`; }
    return `<g transform="translate(${x} ${base})"><path d="M-6 0Q-14 ${-h * 0.5} 4 ${-h}l8 2Q-2 ${-h * 0.5} 8 0z" fill="#6a4a2a"/><g transform="translate(8 ${-h})"><g class="vg-palm">${f}</g></g></g>`;
  }
  function vgWheat(y0, y1, n, hMin, hMax, col, cls) {
    let d = '', g = '';
    for (let k = 0; k < n; k++) {
      const x = rnd() * 1640 - 20, y = y0 + rnd() * (y1 - y0), h = hMin + rnd() * (hMax - hMin), lean = (rnd() - 0.5) * h * 0.2;
      d += `M${x} ${y}q${lean * 0.3} ${-h / 2} ${lean} ${-h}`;
      g += `<ellipse cx="${x + lean}" cy="${y - h - h * 0.06}" rx="${h * 0.03 + 1}" ry="${h * 0.09 + 2}" transform="rotate(${lean / 2} ${x + lean} ${y - h})"/>`;
    }
    return `<g class="${cls}"><path d="${d}" stroke="${col}" stroke-width="1.6" fill="none"/><g fill="${col}">${g}</g></g>`;
  }
  function vgReaper(s) {
    return `<g transform="scale(${s})" fill="url(#vgBody)">
      <path d="M-10 -40l-6 40h8l6-40zM2 -40l8 40h8l-8-40z"/>
      <path d="M-14 -44q4-30 30-42l12 10q-24 12-26 36z"/><circle cx="30" cy="-86" r="11"/>
      <g class="vg-sickle"><path d="M18 -70l26 22l-4 5l-26-21z"/><path d="M42 -50q18 4 20 22q-10-14-22-16z" fill="#c8c0a8"/></g>
    </g>`;
  }
  function vgCarrier(s) {
    return `<g transform="scale(${s})" fill="url(#vgBody)">
      <g class="tb-step"><path d="M-6 -50l-6 50h8l6-50z"/></g><g class="tb-step tb-alt"><path d="M0 -50l6 50h8l-6-50z"/></g>
      <path d="M-14 -108q14-8 28 0l8 64h-44z" fill="#a8503a"/><circle cx="0" cy="-120" r="11"/>
      <path d="M-14 -138q14-16 28 0q4 8-4 10h-20q-8-2-4-10z" fill="#c07a40"/><path d="M8 -104l6 -30" stroke="#3a2414" stroke-width="5"/>
    </g>`;
  }
  function vgGoat(s) {
    return `<g transform="scale(${s})" fill="#e8dcc4"><path d="M-26 -28q20-10 40-2l8-10l4 2l-2 10q8 6 4 12l-10-2q-20 8-40 2z"/><path d="M22 -38l6-10M26 -36l8-8" stroke="#5a4a3a" stroke-width="2"/>
      <g class="vg-gleg"><path d="M-20 -20l-2 20h4l3-20z" fill="#cbbd9e"/></g><g class="vg-gleg tb-alt"><path d="M8 -20l2 20h4l-1-20z" fill="#cbbd9e"/></g></g>`;
  }
  function vgHerder(s) {
    return `<g transform="scale(${s})" fill="url(#vgBody)"><g class="tb-step"><path d="M-6 -56l-6 56h8l6-56z"/></g><g class="tb-step tb-alt"><path d="M0 -56l6 56h8l-6-56z"/></g>
      <path d="M-14 -112q14-8 28 0l6 58h-40z" fill="#6a7a4a"/><circle cx="0" cy="-124" r="12"/><path d="M18 -100l14 100" stroke="#3a2414" stroke-width="4"/></g>`;
  }
  function vgClimber(s) {
    return `<g transform="scale(${s})" fill="url(#vgBody)"><circle cx="8" cy="-50" r="7"/><path d="M0 -42h14l2 26h-18z"/><path d="M2 -16l-2 16M12 -16l2 16" stroke="#3a2414" stroke-width="5"/></g>`;
  }

  SCENES[2] = () => {
    seed = 53;
    const hills = (y, amp, fill, step) => { let d = `M-20 ${y}`; for (let x = 0; x <= 1700; x += step) d += `Q${x - step / 2} ${y - amp * (0.5 + rnd() * 0.5)} ${x} ${y - amp * rnd() * 0.3}`; return `<path d="${d}V1000H-20z" fill="${fill}"/>`; };
    // הבתים על הגבעה: שורות צפופות, כל שורה קצת גבוהה יותר
    let houses = '';
    const rows = [[548, 600, 1010, 54, 70], [574, 570, 1050, 60, 78], [604, 540, 1090, 66, 86]];
    for (const [base, x0, x1, wMin, hMax] of rows) { let x = x0; while (x < x1) { const w = wMin + rnd() * 30, h = hMax * (0.7 + rnd() * 0.3); houses += vgHouse(x, base + rnd() * 6, w, h); x += w + 4 + rnd() * 6; } }
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="vgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f78b8"/><stop offset=".3" stop-color="#8fbadb"/><stop offset=".5" stop-color="#e4ece6"/><stop offset=".6" stop-color="#f4dcae"/></linearGradient>
    <radialGradient id="vgSun" cx="1260" cy="110" r="500" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffbe8"/><stop offset=".1" stop-color="#fff2c4" stop-opacity=".9"/><stop offset=".5" stop-color="#ffe6a8" stop-opacity=".2"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient>
    <linearGradient id="vgHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4dc" stop-opacity="0"/><stop offset=".6" stop-color="#fff4dc" stop-opacity=".55"/><stop offset="1" stop-color="#fff4dc" stop-opacity="0"/></linearGradient>
    <linearGradient id="vgWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9925a"/><stop offset="1" stop-color="#e8bc84"/></linearGradient>
    <linearGradient id="vgField" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b65a"/><stop offset="1" stop-color="#a8782c"/></linearGradient>
    <linearGradient id="vgBody" x1="0" x2="1"><stop offset=".3" stop-color="#3a2414"/><stop offset="1" stop-color="#8a5a34"/></linearGradient>
    <filter id="vgBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#vgSky)"/>
  <rect width="1600" height="1000" fill="url(#vgSun)" class="glow"/>
  <circle cx="1260" cy="110" r="40" fill="#fffdf0"/>
  ${hills(560, 90, '#d8bf98', 260)}
  <rect y="470" width="1600" height="140" fill="url(#vgHaze)"/>
  ${hills(600, 60, '#c9a676', 200)}
  <path d="M440 660Q560 560 800 540T1180 660z" fill="#b98a56"/>
  ${houses}
  ${vgLadder(700, 470, 64)}${vgLadder(930, 476, 70)}${vgLadder(820, 506, 60)}
  <g transform="translate(940 546)"><g class="vg-climb">${vgClimber(1)}</g></g>
  <g filter="url(#vgBlur)"><path class="smoke" d="M760 480q-24-30 -4-64q-24-30 4-70q30 30 16 70q24 34 -16 64z" fill="#f4f0ea" opacity=".55"/></g>
  ${vgPalm(380, 660, 230)}${vgPalm(470, 664, 180)}${vgPalm(1240, 662, 240)}
  ${hills(680, 30, 'url(#vgField)', 300)}
  <path d="M790 640Q760 700 820 760T720 1000H900Q860 900 900 800T840 640z" fill="#d8b884" opacity=".8"/>
  ${vgWheat(660, 760, 260, 26, 44, '#c99a40', 'vg-sway')}
  <g transform="translate(300 704)"><g class="vg-herd">${vgGoat(1)}<g transform="translate(70 8)">${vgGoat(0.9)}</g><g transform="translate(140 -4)">${vgGoat(1.05)}</g><g transform="translate(-60 10)">${vgHerder(0.95)}</g></g></g>
  <g transform="translate(1020 740)"><g class="vg-walk">${vgCarrier(1.1)}</g></g>
  <g transform="translate(560 790)">${vgReaper(1.4)}</g>
  <g transform="translate(1120 800)"><g transform="scale(-1 1)">${vgReaper(1.45)}</g></g>
  ${vgWheat(760, 900, 220, 50, 80, '#b8862e', 'vg-sway vg-sway2')}
  ${vgWheat(900, 1010, 90, 120, 190, '#8a5e1e', 'vg-sway')}
</svg>`;
  };

  // ---------- עיר (3,500 לפנה״ס): שקיעה ורודה־זהובה. חומה עם מגדלים ושער, זיגורת, שוק, ותעלה עם סירת קנים.
  // זז: אנשים הולכים לעבודה דרך השער, חמור עם משא, סירה בתעלה, לפידים, דגל על המקדש ----------
  function ctWalker(s, robe, load) {
    const l = load === 'basket' ? `<path d="M-16 -150h32l-4 16h-24z" fill="#9a6a38"/>` : load === 'jar' ? `<path d="M-12 -150q12-16 24 0q4 10-4 12h-16q-8-2-4-12z" fill="#c07a40"/>` : load === 'tool' ? `<path d="M14 -100l20 -60" stroke="#3a2414" stroke-width="4"/><path d="M26 -166l16 4l-4 8z" fill="#8a8a8a"/>` : '';
    return `<g transform="scale(${s})"><g fill="url(#ctBody)"><g class="tb-step"><path d="M-6 -56l-6 56h8l6-56z"/></g><g class="tb-step tb-alt"><path d="M0 -56l6 56h8l-6-56z"/></g><circle cx="0" cy="-132" r="12"/></g>
      <path d="M-15 -120q15-8 30 0l8 66h-46z" fill="${robe}"/><path d="M-15 -120q15-8 30 0l8 66h-46z" fill="url(#ctShade)"/>${l}</g>`;
  }
  function ctDonkey(s) {
    return `<g transform="scale(${s})"><g fill="#6a5a50"><path d="M-40 -40q30-12 60-2l14-20l8 2l-4 22q8 6 4 14l-14-2q-30 10-64 4z"/><path d="M30 -62l-2-14l5 1M36 -60l2-14l4 2"/>
      <g class="vg-gleg"><path d="M-32 -26l-3 26h5l4-26z"/></g><g class="vg-gleg tb-alt"><path d="M10 -26l3 26h5l-2-26z"/></g></g>
      <path d="M-30 -54h44v22h-44z" fill="#a87a48"/><path d="M-26 -70h36v18h-36z" fill="#c8a070"/></g>`;
  }

  SCENES[3] = () => {
    seed = 71;
    // החומה: שיניים למעלה, מגדלים ושער באמצע
    const wall = (x0, x1, top, base) => { let d = `M${x0} ${base}V${top}`; for (let x = x0; x < x1; x += 28) d += `h14v-12h14v12`; return `<path d="${d}V${base}z" fill="url(#ctWall)"/>`; };
    const tower = (x, top, base, w) => `${wall(x - w / 2, x + w / 2, top, base)}<rect x="${x - 6}" y="${top + 30}" width="12" height="22" rx="6" fill="#2a1410"/>`;
    let houses = '';
    for (let k = 0; k < 26; k++) { const x = 150 + k * 50 + rnd() * 20, h = 40 + rnd() * 50, w = 44 + rnd() * 24; houses += `<rect x="${x}" y="${600 - h}" width="${w}" height="${h + 20}" fill="url(#ctHouse)"/><rect x="${x + w * 0.6}" y="${600 - h * 0.6}" width="8" height="10" fill="#3a1c14"/>`; }
    const torch = (x, y) => `<path d="M${x} ${y}v-16" stroke="#3a2414" stroke-width="4"/><path class="ct-torch" d="M${x} ${y - 16}q-8-10 0-24q8 14 0 24z" fill="#ffb84a"/><circle cx="${x}" cy="${y - 26}" r="22" fill="url(#ctTorchGlow)"/>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="ctSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a5a"/><stop offset=".25" stop-color="#7a4a7a"/><stop offset=".42" stop-color="#d0708a"/><stop offset=".55" stop-color="#f2a860"/></linearGradient>
    <radialGradient id="ctSun" cx="360" cy="560" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff0c0"/><stop offset=".1" stop-color="#ffc870" stop-opacity=".9"/><stop offset=".45" stop-color="#f08a50" stop-opacity=".25"/><stop offset="1" stop-color="#f08a50" stop-opacity="0"/></radialGradient>
    <linearGradient id="ctWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d89a60"/><stop offset="1" stop-color="#8a5030"/></linearGradient>
    <linearGradient id="ctHouse" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d49058"/><stop offset="1" stop-color="#7a4a3a"/></linearGradient>
    <linearGradient id="ctZig" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8a868"/><stop offset=".5" stop-color="#b8703e"/><stop offset="1" stop-color="#6a3a30"/></linearGradient>
    <linearGradient id="ctBody" x1="0" x2="1"><stop offset="0" stop-color="#c07040"/><stop offset=".6" stop-color="#3a2014"/></linearGradient>
    <linearGradient id="ctShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
    <linearGradient id="ctCanal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a0a0"/><stop offset="1" stop-color="#4a3a6a"/></linearGradient>
    <radialGradient id="ctTorchGlow"><stop offset="0" stop-color="#ffc060" stop-opacity=".5"/><stop offset="1" stop-color="#ffc060" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#ctSky)"/>
  <rect width="1600" height="1000" fill="url(#ctSun)" class="glow"/>
  <circle cx="360" cy="560" r="56" fill="#fff2cc"/>
  <path d="M-20 600Q400 590 800 596T1620 592V1000H-20z" fill="#b87850"/>
  ${vgPalm(90, 600, 150)}${vgPalm(1510, 604, 170)}
  ${houses}
  <g transform="translate(800 0)">
    <path d="M-240 600V520h480v80z" fill="url(#ctZig)"/><path d="M-170 520V450h340v70z" fill="url(#ctZig)"/><path d="M-100 450V390h200v60z" fill="url(#ctZig)"/>
    <path d="M-30 600L-22 390h44L30 600z" fill="#e8b078" opacity=".6"/>
    <path d="M-60 390V340h120v50z" fill="#f0e0c0"/><path d="M-60 340h120l-10 -14h-100z" fill="#c09060"/><rect x="-14" y="356" width="28" height="34" fill="#4a2a1a"/>
    <path d="M40 326v-60" stroke="#3a2414" stroke-width="4"/><path class="ct-flag" d="M42 266h46l-10 12l10 12h-46z" fill="#3a6ab0"/>
  </g>
  ${wall(100, 700, 610, 720)}${wall(900, 1500, 610, 720)}
  ${tower(140, 570, 720, 90)}${tower(450, 570, 720, 90)}${tower(1150, 570, 720, 90)}${tower(1460, 570, 720, 90)}
  ${tower(700, 560, 720, 100)}${tower(900, 560, 720, 100)}
  <path d="M700 720V580h200v140z" fill="url(#ctWall)"/><path d="M752 720V640q48-50 96 0v80z" fill="#2a1410"/>
  ${torch(700, 556)}${torch(900, 556)}${torch(140, 566)}${torch(1460, 566)}
  <path d="M-20 720H1620V860H-20z" fill="#c08458"/>
  <path d="M-20 720H1620V740H-20z" fill="#000" opacity=".18"/>
  <g transform="translate(330 770)"><path d="M-70 0v-70M70 0v-70" stroke="#4a2c18" stroke-width="5"/><path d="M-84 -74h168l-14 24h-140z" fill="#3a7a8a"/><path d="M-60 0h120v-22h-120z" fill="#8a5a30"/><circle cx="-36" cy="-30" r="9" fill="#e0a040"/><circle cx="-14" cy="-30" r="9" fill="#d07030"/><circle cx="20" cy="-30" r="9" fill="#8a3a5a"/></g>
  <g transform="translate(1270 774)"><path d="M-70 0v-70M70 0v-70" stroke="#4a2c18" stroke-width="5"/><path d="M-84 -74h168l-14 24h-140z" fill="#a84a3a"/><path d="M-60 0h120v-22h-120z" fill="#8a5a30"/><path d="M-40 -22q10-26 20 0zM0 -22q10-30 20 0z" fill="#d8c8a0"/></g>
  <g transform="translate(800 800)"><g class="ct-walkL">${ctWalker(1, '#e8e0c8', 'basket')}</g></g>
  <g transform="translate(760 812)"><g class="ct-walkR">${ctWalker(1.05, '#3a6ab0', 'tool')}</g></g>
  <g transform="translate(840 808)"><g class="ct-walkR ct-slow">${ctWalker(0.95, '#a84a3a', 'jar')}</g></g>
  <g transform="translate(820 820)"><g class="ct-walkL ct-slow2">${ctDonkey(1.2)}<g transform="translate(70 0)">${ctWalker(1.05, '#6a7a4a', '')}</g></g></g>
  <path d="M-20 860H1620V1000H-20z" fill="url(#ctCanal)"/>
  <path d="M-20 860H1620" stroke="#7a4a30" stroke-width="8"/>
  <g opacity=".5">${Array.from({ length: 12 }, (_, k) => `<path class="tb-shim" style="animation-delay:${-k * 0.4}s" d="M${100 + k * 130 + (k % 3) * 20} ${890 + (k % 4) * 26}h${40 + (k % 3) * 20}" stroke="#fff0e0" stroke-width="2" stroke-linecap="round"/>`).join('')}</g>
  <g transform="translate(0 920)"><g class="ct-boat"><g class="ct-bob"><path d="M-110 0q110 40 220 0q-20-24-30-30h-160q-10 6-30 30z" fill="#c8a058"/><path d="M-110 0q110 40 220 0" stroke="#8a6030" stroke-width="4" fill="none"/>
    <g transform="translate(10 -6)">${ctWalker(0.9, '#e8e0c8', '')}</g><path d="M20 -150l40 190" stroke="#3a2414" stroke-width="4"/></g></g></g>
  ${vgWheat(960, 1010, 40, 110, 170, '#3a3a2a', 'vg-sway')}
</svg>`;
  };

  // ---------- ממלכה: לילה עם ירח מלא, כחול וכסף. טירה על צוק עם מגדלים, חלונות מוארים ודגלים.
  // זז: שומרים מסיירים על החומה, פרשים רוכבים בדרך, עננים וערפל נעים, חלונות מהבהבים, דגלים ----------
  function ksTower(x, base, w, h, roof) {
    return `<rect x="${x - w / 2}" y="${base - h}" width="${w}" height="${h}" fill="url(#ksStone)"/>
      <path d="M${x - w / 2 - 8} ${base - h}L${x} ${base - h - roof}L${x + w / 2 + 8} ${base - h}z" fill="url(#ksRoof)"/>
      <rect class="ks-win" x="${x - 6}" y="${base - h + 26}" width="12" height="20" rx="6" fill="#ffcf70"/>
      <path d="M${x} ${base - h - roof}v-34" stroke="#0a0f1c" stroke-width="3"/><path class="ct-flag" d="M${x + 2} ${base - h - roof - 34}h30l-8 8l8 8h-30z" fill="#b8323a"/>`;
  }
  function ksGuard(s) {
    return `<g transform="scale(${s})" fill="url(#ksBody)"><g class="tb-step"><path d="M-5 -44l-5 44h7l5-44z"/></g><g class="tb-step tb-alt"><path d="M0 -44l5 44h7l-5-44z"/></g>
      <path d="M-12 -92q12-6 24 0l5 50h-34z"/><circle cx="0" cy="-102" r="10"/><path d="M-10 -108q10-12 20 0z" fill="#8aa0c0"/><path d="M14 -150v150" stroke="#0a0f1c" stroke-width="3"/><path d="M14 -150l-5 12h10z" fill="#c8d4e4"/></g>`;
  }
  function ksRider(s, cape) {
    return `<g transform="scale(${s})"><g fill="url(#ksBody)">
      <path d="M-60 -70q40-16 84-4q14-22 30-30l14 4l-6 18q-10 4-14 18q-4 20-20 26q-40 8-80 0q-14-8-8-32z"/>
      <g class="ks-gallop"><path d="M-50 -40l-10 40h8l12-40z"/></g><g class="ks-gallop tb-alt"><path d="M-30 -40l6 40h8l-4-40z"/></g>
      <g class="ks-gallop tb-alt"><path d="M10 -40l-6 40h8l8-40z"/></g><g class="ks-gallop"><path d="M26 -42l12 42h8l-10-42z"/></g>
      <path d="M-62 -66q-26 4-34 30q16-14 34-18z"/>
      <path d="M-24 -76l-6 -52h22l4 52z"/><circle cx="-18" cy="-140" r="11"/></g>
      <path d="M-30 -128q-30 20-36 56l20-4q4-30 18-44z" fill="${cape}"/>
      <path d="M0 -150l90 -70" stroke="#0a0f1c" stroke-width="3"/><path d="M90 -220l-18 4l6 10z" fill="#c8d4e4"/></g>`;
  }

  SCENES[4] = () => {
    seed = 97;
    let stars = '';
    for (let i = 0; i < 90; i++) stars += `<circle class="${i % 5 ? '' : 'ks-twinkle'}" style="animation-delay:${(-rnd() * 4).toFixed(1)}s" cx="${rnd() * 1600}" cy="${rnd() * 420}" r="${0.6 + rnd() * 1.4}" fill="#fff" opacity="${0.25 + rnd() * 0.6}"/>`;
    const ridge = (y, amp, fill, step) => { let d = `M-20 ${y}`; for (let x = 0; x <= 1660; x += step) { const pk = y - amp * (0.35 + rnd() * 0.65); d += `L${x - step * (0.3 + rnd() * 0.4)} ${pk}L${x} ${y - amp * rnd() * 0.25}`; } return `<path d="${d}V1000H-20z" fill="${fill}"/>`; };
    const wallTop = (x0, x1, y) => { let d = `M${x0} ${y + 90}V${y}`; for (let x = x0; x < x1; x += 24) d += `h12v-12h12v12`; return `<path d="${d}V${y + 90}z" fill="url(#ksStone)"/>`; };
    let wins = '';
    for (let k = 0; k < 14; k++) wins += `<rect class="${k % 3 ? '' : 'ks-win'}" style="animation-delay:${-k * 0.7}s" x="${560 + k * 36 + (k % 2) * 8}" y="${506 + (k % 3) * 14}" width="8" height="12" fill="#ffcf70" opacity="${0.6 + (k % 4) * 0.1}"/>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="ksSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1430"/><stop offset=".45" stop-color="#1e3466"/><stop offset=".65" stop-color="#3a5a8a"/></linearGradient>
    <radialGradient id="ksMoonGlow" cx="1150" cy="200" r="360" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8f0ff" stop-opacity=".55"/><stop offset=".25" stop-color="#a8c0e8" stop-opacity=".2"/><stop offset="1" stop-color="#a8c0e8" stop-opacity="0"/></radialGradient>
    <linearGradient id="ksStone" x1="0" x2="1"><stop offset="0" stop-color="#1a2440"/><stop offset=".7" stop-color="#2e3e62"/><stop offset="1" stop-color="#6a82aa"/></linearGradient>
    <linearGradient id="ksRoof" x1="0" x2="1"><stop offset="0" stop-color="#141a30"/><stop offset="1" stop-color="#4a5a82"/></linearGradient>
    <linearGradient id="ksCliff" x1="0" x2="1"><stop offset="0" stop-color="#0c1426"/><stop offset=".7" stop-color="#18243e"/><stop offset="1" stop-color="#3a5078"/></linearGradient>
    <linearGradient id="ksBody" x1="0" x2="1"><stop offset=".55" stop-color="#070b16"/><stop offset="1" stop-color="#4a6a9a"/></linearGradient>
    <linearGradient id="ksFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8d8f0" stop-opacity="0"/><stop offset=".5" stop-color="#c8d8f0" stop-opacity=".22"/><stop offset="1" stop-color="#c8d8f0" stop-opacity="0"/></linearGradient>
    <filter id="ksBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#ksSky)"/>
  ${stars}
  <rect width="1600" height="1000" fill="url(#ksMoonGlow)"/>
  <circle cx="1150" cy="200" r="70" fill="#eef3ff"/><circle cx="1128" cy="186" r="14" fill="#d4ddef"/><circle cx="1172" cy="222" r="9" fill="#d4ddef"/>
  <g filter="url(#ksBlur)" opacity=".55"><g class="ks-cloud"><ellipse cx="300" cy="230" rx="200" ry="26" fill="#8aa0c8"/><ellipse cx="1300" cy="320" rx="240" ry="22" fill="#8aa0c8"/></g></g>
  ${ridge(640, 200, '#16223e', 160)}
  <rect y="520" width="1600" height="200" fill="url(#ksFog)"/>
  ${ridge(700, 120, '#111a32', 120)}
  <path d="M420 1000L470 640Q520 590 600 580H1020Q1100 590 1140 650L1200 1000z" fill="url(#ksCliff)"/>
  ${wallTop(540, 1070, 520)}
  ${wins}
  <g transform="translate(560 520)"><g class="ks-patrol">${ksGuard(0.8)}</g></g>
  <g transform="translate(1020 520)"><g class="ks-patrol ks-patrol2">${ksGuard(0.8)}</g></g>
  ${ksTower(560, 610, 64, 180, 70)}${ksTower(1050, 610, 64, 190, 74)}
  ${ksTower(680, 520, 56, 150, 60)}${ksTower(930, 520, 56, 160, 64)}
  ${ksTower(805, 520, 110, 260, 110)}
  <path d="M780 610V570q25-28 50 0v40z" fill="#ffcf70" opacity=".75"/>
  <rect y="700" width="1600" height="160" fill="url(#ksFog)" class="ks-mist"/>
  <path d="M-20 820Q400 800 800 812T1620 808V1000H-20z" fill="#0c1426"/>
  <path d="M-20 850Q500 830 800 842T1620 838" stroke="#3a4e74" stroke-width="30" fill="none"/>
  <g transform="translate(1400 852)"><g class="ks-ride">${ksRider(0.9, '#8a1e2a')}<g transform="translate(170 10)">${ksRider(0.85, '#2a4a8a')}</g></g></g>
  <path d="M200 850v-60" stroke="#0a0f1c" stroke-width="5"/><path class="ct-torch" d="M200 790q-8-10 0-24q8 14 0 24z" fill="#ffb84a"/><circle cx="200" cy="778" r="30" fill="url(#ctTorchGlow)"/>
  <path d="M-20 920Q400 890 800 905T1620 900V1000H-20z" fill="#060a14"/>
  ${rock(120, 960, 360, '#04070e')}${rock(1500, 965, 400, '#04070e')}
  <radialGradient id="ctTorchGlow"><stop offset="0" stop-color="#ffc060" stop-opacity=".5"/><stop offset="1" stop-color="#ffc060" stop-opacity="0"/></radialGradient>
</svg>`;
  };

  // ---------- דיקטטורה: קר וקודר, שמיים עכורים, אפור ואדום. בניין שלטון ענק, כרזות, פסל של מנהיג.
  // זז: חיילים צועדים בשורה, זרקורים מסתובבים, אנשים הולכים מהר בראש מורכן, כרזות, עשן מארובות ----------
  // הסמל מומצא וכללי: עיגול אדום עם חץ לבן. לא סמל של משטר אמיתי
  const dsEmblem = (r) => `<circle r="${r}" fill="#b8202a"/><circle r="${r * 0.72}" fill="#1a1a1e"/><path d="M${-r * 0.45} ${r * 0.25}L0 ${-r * 0.4}L${r * 0.45} ${r * 0.25}L${r * 0.22} ${r * 0.25}L0 ${-r * 0.05}L${-r * 0.22} ${r * 0.25}z" fill="#e8e4dc"/>`;
  function dsSoldier(s) {
    return `<g transform="scale(${s})" fill="url(#dsBody)"><g class="ds-step"><path d="M-6 -54l-5 54h8l5-54z"/></g><g class="ds-step tb-alt"><path d="M0 -54l5 54h8l-5-54z"/></g>
      <path d="M-14 -108q14-8 28 0l4 56h-36z"/><circle cx="0" cy="-118" r="10"/><path d="M-13 -120q13-18 26 0l4 4h-34z" fill="#2a2e2a"/><path d="M10 -104l6 -60" stroke="#141414" stroke-width="4"/></g>`;
  }
  function dsCivilian(s) {
    return `<g transform="scale(${s})" fill="#1c1c22"><g class="tb-step"><path d="M-6 -50l-6 50h8l6-50z"/></g><g class="tb-step tb-alt"><path d="M0 -50l6 50h8l-6-50z"/></g>
      <path d="M-12 -104q16-12 30 2l2 56h-38z"/><circle cx="10" cy="-108" r="10"/><path d="M0 -116h22l-4 -6h-14z"/></g>`;
  }

  SCENES[5] = () => {
    seed = 113;
    let cols = '';
    for (let k = 0; k < 13; k++) cols += `<rect x="${430 + k * 58}" y="420" width="22" height="270" fill="url(#dsCol)"/>`;
    let banners = '';
    for (const x of [490, 606, 954, 1070]) banners += `<g transform="translate(${x} 430)"><g class="ds-banner"><rect x="-22" width="44" height="200" fill="#9a1820"/><rect x="-22" width="44" height="200" fill="url(#dsFold)"/><g transform="translate(0 60)">${dsEmblem(16)}</g></g></g>`;
    let paving = '';
    for (let k = -10; k <= 10; k++) paving += `M800 700L${800 + k * 160} 1000`;
    for (let y = 730; y < 1000; y += 30 + (y - 700) * 0.15) paving += `M-20 ${y}H1620`;
    const chimney = (x, h) => `<rect x="${x}" y="${640 - h}" width="26" height="${h}" fill="#26262c"/><g filter="url(#tbBlurD)"><path class="smoke" d="M${x + 13} ${640 - h}q-30-40 -6-84q-30-40 4-96q40 40 22 96q30 46 -20 84z" fill="#6a6670" opacity=".55"/></g>`;
    const beam = (x, y, d) => `<g transform="translate(${x} ${y})"><g class="ds-beam" style="animation-delay:${d}s"><path d="M-6 0L-110 -760L110 -760L6 0z" fill="url(#dsBeam)"/></g></g>`;
    const lamp = (x) => `<path d="M${x} 1000V760" stroke="#0c0c10" stroke-width="10"/><path d="M${x - 40} 766h80" stroke="#0c0c10" stroke-width="6"/><circle cx="${x - 36}" cy="778" r="9" fill="#e8d8a0" opacity=".8"/><circle cx="${x + 36}" cy="778" r="9" fill="#e8d8a0" opacity=".8"/><circle cx="${x}" cy="780" r="70" fill="url(#dsLamp)"/>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="dsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141418"/><stop offset=".35" stop-color="#2c2c32"/><stop offset=".6" stop-color="#4e4446"/><stop offset=".7" stop-color="#5a4a48"/></linearGradient>
    <linearGradient id="dsBeam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f0ecdc" stop-opacity=".45"/><stop offset="1" stop-color="#f0ecdc" stop-opacity="0"/></linearGradient>
    <linearGradient id="dsWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a52"/><stop offset="1" stop-color="#26262c"/></linearGradient>
    <linearGradient id="dsCol" x1="0" x2="1"><stop offset="0" stop-color="#6a6a72"/><stop offset="1" stop-color="#34343a"/></linearGradient>
    <linearGradient id="dsFold" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    <linearGradient id="dsPlaza" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a50"/><stop offset="1" stop-color="#1e1e22"/></linearGradient>
    <linearGradient id="dsBody" x1="0" x2="1"><stop offset="0" stop-color="#3a3e38"/><stop offset="1" stop-color="#1a1c18"/></linearGradient>
    <linearGradient id="dsBronze" x1="0" x2="1"><stop offset="0" stop-color="#5a4a3a"/><stop offset="1" stop-color="#1e1812"/></linearGradient>
    <radialGradient id="dsLamp"><stop offset="0" stop-color="#e8d8a0" stop-opacity=".25"/><stop offset="1" stop-color="#e8d8a0" stop-opacity="0"/></radialGradient>
    <filter id="tbBlurD" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#dsSky)"/>
  ${beam(560, 640, 0)}${beam(1040, 640, -6)}
  ${chimney(120, 160)}${chimney(190, 120)}${chimney(1400, 180)}${chimney(1470, 130)}
  <path d="M-20 640H1620V720H-20z" fill="#2a2a30"/>
  <path d="M380 700V400h840v300z" fill="url(#dsWall)"/>
  <path d="M360 400h880v-26h-880z" fill="#5a5a62"/>
  ${cols}
  <path d="M700 400V200h200v200z" fill="url(#dsWall)"/><path d="M690 200h220v-20h-220z" fill="#5a5a62"/>
  <g transform="translate(800 290)">${dsEmblem(56)}</g>
  ${banners}
  <path d="M740 700V600h120v100z" fill="#141418"/>
  <path d="M-20 700H1620V1000H-20z" fill="url(#dsPlaza)"/>
  <path d="${paving}" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>
  <path d="M600 700h400l40 20h-480z" fill="#5a5a62"/><path d="M560 720h480l40 20h-560z" fill="#4a4a52"/>
  <g transform="translate(800 790)">
    <path d="M-60 0h120l-12 -110h-96z" fill="#3a3a42"/><path d="M-70 0h140v14h-140z" fill="#2a2a30"/>
    <g fill="url(#dsBronze)" transform="translate(0 -110)"><path d="M-40 0L-30 -150Q0 -166 30 -150L40 0z"/><path d="M-30 -150Q0 -170 30 -150L26 -130Q0 -140 -26 -130z" fill="#6a5644"/><path d="M-12 -158h24v-10h-24z"/><circle cx="0" cy="-182" r="17"/><path d="M22 -146L84 -214L96 -204L36 -132z"/><path d="M-26 -140L-44 -70L-30 -66L-14 -132z"/><path d="M-6 0v-60M6 0v-60" stroke="#1a140e" stroke-width="2"/></g>
  </g>
  <g transform="translate(1180 860)"><g class="ds-civ">${dsCivilian(1.1)}</g></g>
  <g transform="translate(1260 840)"><g class="ds-civ ds-civ2">${dsCivilian(0.95)}</g></g>
  <g transform="translate(0 930)"><g class="ds-march">${[0, 1, 2, 3, 4, 5].map(k => `<g transform="translate(${k * 70} 0)">${dsSoldier(1.15)}</g>`).join('')}</g></g>
  ${lamp(150)}${lamp(1450)}
  <path d="M-20 980H1620V1000H-20z" fill="#0c0c10"/>
</svg>`;
  };

  // ---------- פרלמנט: בוקר צלול, לבן, תכלת וירוק. בניין לבן עם כיפת נחושת ועמודים, מדרגות, דשא ודגלים (מומצאים).
  // זז: אנשים במדרגות, הפגנה קטנה עם שלטים, עיתונאי מצלם, יונים, עננים ודגלים ----------
  function plPerson(s, shirt, pants) {
    return `<g transform="scale(${s})"><g class="tb-step"><path d="M-6 -52l-5 52h8l5-52z" fill="${pants}"/></g><g class="tb-step tb-alt"><path d="M0 -52l5 52h8l-5-52z" fill="${pants}"/></g>
      <path d="M-14 -108q14-8 28 0l4 58h-36z" fill="${shirt}"/><path d="M-14 -108q14-8 28 0l4 58h-36z" fill="url(#ctShade)"/><circle cx="0" cy="-120" r="11" fill="url(#plSkin)"/></g>`;
  }
  function plProtester(s, shirt, word, delay) {
    return `<g transform="scale(${s})"><path d="M-6 -52l-5 52h8l5-52zM0 -52l5 52h8l-5-52z" fill="#3a4a5a"/>
      <path d="M-14 -108q14-8 28 0l4 58h-36z" fill="${shirt}"/><circle cx="0" cy="-120" r="11" fill="url(#plSkin)"/>
      <g class="pl-bob" style="animation-delay:${delay}s"><path d="M12 -100l4 -80" stroke="#6a4a2a" stroke-width="4"/><rect x="-26" y="-226" width="84" height="48" rx="4" fill="#fbf8f0" stroke="#c8c0b0" stroke-width="2"/>
      <text x="16" y="-194" text-anchor="middle" font-family="Assistant, sans-serif" font-weight="800" font-size="22" fill="#2a5a9a">${word}</text></g></g>`;
  }
  function plReporter(s) {
    return `<g transform="scale(${s})"><path d="M-6 -52l-5 52h8l5-52zM0 -52l5 52h8l-5-52z" fill="#2a2a34"/><path d="M-14 -108q14-8 28 0l4 58h-36z" fill="#c8a060"/>
      <circle cx="0" cy="-120" r="11" fill="url(#plSkin)"/><path d="M-6 -104l-22 -10l-2 6l20 10z" fill="url(#plSkin)"/>
      <rect x="-46" y="-130" width="26" height="18" rx="3" fill="#1a1a22"/><circle cx="-46" cy="-121" r="6" fill="#3a3a44"/><circle class="pl-flash" cx="-52" cy="-121" r="22" fill="#fff"/></g>`;
  }

  SCENES[6] = () => {
    seed = 131;
    let cols = '';
    for (let k = 0; k < 8; k++) cols += `<rect x="${652 + k * 40}" y="440" width="18" height="180" fill="url(#plCol)"/>`;
    let steps = '';
    for (let k = 0; k < 7; k++) steps += `<path d="M${600 - k * 14} ${640 + k * 12}h${400 + k * 28}v12h${-(400 + k * 28)}z" fill="${k % 2 ? '#e6e2da' : '#f2eee6'}"/>`;
    let wins = '';
    for (const x0 of [400, 1000]) for (let k = 0; k < 5; k++) wins += `<rect x="${x0 + 14 + k * 40}" y="500" width="18" height="40" rx="9" fill="#9ab4c8"/><rect x="${x0 + 14 + k * 40}" y="566" width="18" height="40" fill="#9ab4c8"/>`;
    const flag = (x, c1, c2) => `<path d="M${x} 760v-150" stroke="#c8ccd0" stroke-width="4"/><path class="ct-flag" d="M${x + 2} 610h56v14h-56zM${x + 2} 624h56v14h-56zM${x + 2} 638h56v14h-56z" fill="${c1}"/><path class="ct-flag" d="M${x + 2} 624h56v14h-56z" fill="${c2}"/>`;
    const tree = (x, b, h) => oak(x, b, h, '#3e8a48') + oak(x + 6, b, h * 0.8, '#4e9e56');
    const cloud = (x, y, w) => `<g transform="translate(${x} ${y})"><ellipse rx="${w}" ry="${w * 0.22}" fill="#fff"/><ellipse cx="${-w * 0.3}" cy="${-w * 0.14}" rx="${w * 0.4}" ry="${w * 0.24}" fill="#fff"/><ellipse cx="${w * 0.25}" cy="${-w * 0.18}" rx="${w * 0.45}" ry="${w * 0.28}" fill="#fff"/></g>`;
    const pigeon = (x, y, sc, d) => `<g transform="translate(${x} ${y}) scale(${sc})"><g class="tb-bird" style="animation-delay:${d}s;animation-duration:26s"><path class="tb-flap" d="M0 0q9-9 18 0q9-9 18 0" stroke="#7a8490" stroke-width="3.5" fill="none" stroke-linecap="round"/></g></g>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="plSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a78c0"/><stop offset=".35" stop-color="#8cc4ec"/><stop offset=".6" stop-color="#e6f2f8"/></linearGradient>
    <linearGradient id="plWall" x1="0" x2="1"><stop offset="0" stop-color="#fbf8f0"/><stop offset="1" stop-color="#d8d2c6"/></linearGradient>
    <linearGradient id="plCol" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e8e2d6"/><stop offset="1" stop-color="#b8b2a6"/></linearGradient>
    <linearGradient id="plDome" x1="0" x2="1"><stop offset="0" stop-color="#b8e0d0"/><stop offset=".5" stop-color="#7ab8a4"/><stop offset="1" stop-color="#4a8a7a"/></linearGradient>
    <linearGradient id="plLawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc066"/><stop offset="1" stop-color="#3e8a40"/></linearGradient>
    <linearGradient id="plSkin" x1="0" x2="1"><stop offset="0" stop-color="#e8b890"/><stop offset="1" stop-color="#9a6a48"/></linearGradient>
    <linearGradient id="ctShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#plSky)"/>
  <g class="ks-cloud" opacity=".9">${cloud(260, 170, 150)}${cloud(1250, 120, 190)}${cloud(780, 90, 110)}</g>
  ${pigeon(1700, 260, 1, -3)}${pigeon(1750, 290, 0.8, -3.5)}${pigeon(1720, 320, 0.9, -2.8)}
  <path d="M-20 620V560h80v-40h60v40h70v-70h50v70h90v60zM1150 620V540h70v-50h60v50h90v-30h70v30h80v80z" fill="#b8cad8"/>
  <path d="M380 640V470h840v170z" fill="url(#plWall)"/><path d="M370 470h860v-16h-860z" fill="#e8e2d6"/>
  ${wins}
  <path d="M700 380h200v-60h-200z" fill="url(#plWall)"/>
  ${[0, 1, 2, 3, 4].map(k => `<rect x="${712 + k * 40}" y="330" width="14" height="44" fill="#d0cabe"/>`).join('')}
  <path d="M690 322Q800 140 910 322z" fill="url(#plDome)"/><path d="M786 236h28l-6-26h-16z" fill="#e8e2d6"/><path d="M800 214v-90" stroke="#d0cabe" stroke-width="6"/><circle cx="800" cy="120" r="9" fill="#e8e2d6"/>
  <path d="M800 112v-60" stroke="#c8ccd0" stroke-width="3"/><path class="ct-flag" d="M802 52h44v12h-44zM802 76h44v-12h-44z" fill="#3a78c0"/><path class="ct-flag" d="M802 64h44v12h-44z" fill="#fff"/>
  <path d="M624 440L800 380L976 440z" fill="url(#plWall)"/><path d="M624 440h352v-6h-352z" fill="#c8c2b6"/>
  ${cols}
  <path d="M640 620h320v20h-320z" fill="#e6e2da"/>
  ${steps}
  <path d="M-20 700Q300 680 560 724H1040Q1300 680 1620 700V1000H-20z" fill="url(#plLawn)"/>
  <path d="M520 724H1080L1200 1000H400z" fill="#e8e2d6"/><path d="M520 724H1080L1200 1000H400z" fill="url(#ctShade)" opacity=".3"/>
  ${tree(180, 740, 260)}${tree(1420, 744, 280)}${tree(330, 720, 170)}${tree(1280, 724, 180)}
  ${flag(470, '#3a8a5a', '#fff')}${flag(1110, '#3a78c0', '#fff')}
  <g transform="translate(860 712)"><g class="pl-up">${plPerson(0.75, '#2a4a7a', '#2a2a34')}</g></g>
  <g transform="translate(720 640)"><g class="pl-down">${plPerson(0.68, '#e8e4dc', '#4a4a54')}</g></g>
  <g transform="translate(300 860)">${plProtester(1, '#d86a4a', 'שוויון', 0)}<g transform="translate(90 12)">${plProtester(1.05, '#4a8ac0', 'צדק', -0.6)}</g><g transform="translate(180 -4)">${plProtester(0.95, '#e0b040', 'חופש', -1.1)}</g></g>
  <g transform="translate(1220 880)"><g transform="scale(-1 1)">${plReporter(1.1)}</g></g>
  <g transform="translate(900 900)"><g class="ct-walkL ct-slow">${plPerson(1.15, '#7a5aa0', '#2a2a34')}</g></g>
</svg>`;
  };

  // ---------- ראש ממשלה: בירה מודרנית בשעה הכחולה (אחרי השקיעה). בניין ממשלה מזכוכית מואר, מגדלים ברקע,
  // דגלים של מדינות מומצאות (דיפלומטיה). זז: ראש הממשלה נואם ליד דוכן, עיתונאים מצלמים, שיירה עם אורות כחולים,
  // מסוק, אור אדום מהבהב על מגדל התקשורת, חלונות ----------
  function pmSuit(s, suit, tie) {
    return `<g transform="scale(${s})"><path d="M-7 -54l-3 54h8l3-54zM1 -54l3 54h8l-3-54z" fill="${suit}"/>
      <path d="M-15 -110q15-8 30 0l3 58h-36z" fill="${suit}"/><path d="M-4 -112l4 22l4-22z" fill="#f4f1ea"/><path d="M-1.5 -108l1.5 16l1.5-16z" fill="${tie}"/>
      <path d="M-15 -110q15-8 30 0l3 58h-36z" fill="url(#pmShade)"/><circle cx="0" cy="-122" r="11" fill="url(#pmSkin)"/></g>`;
  }
  function pmPress(s, coat, flashDelay) {
    return `<g transform="scale(${s})"><path d="M-6 -52l-5 52h8l5-52zM0 -52l5 52h8l-5-52z" fill="#1e2230"/><path d="M-14 -108q14-8 28 0l4 58h-36z" fill="${coat}"/>
      <path d="M-14 -108q14-8 28 0l4 58h-36z" fill="url(#pmShade)"/><circle cx="0" cy="-120" r="11" fill="url(#pmSkin)"/><path d="M8 -104l22 -10l2 6l-20 10z" fill="url(#pmSkin)"/>
      <rect x="22" y="-132" width="28" height="20" rx="3" fill="#14141c"/><circle cx="50" cy="-122" r="6" fill="#3a3a48"/>
      <circle class="pl-flash" style="animation-delay:${flashDelay}s" cx="56" cy="-122" r="24" fill="#fff"/></g>`;
  }
  function pmCar(x, lead) {
    return `<g transform="translate(${x} 0)"><path d="M0 -12h150v-16q-4-6-28-8l-22-18h-56l-24 18q-16 2-20 8z" fill="#0c0e16"/>
      <path d="M50 -50h22v14h-40zM78 -50h20l18 14h-38z" fill="#6a7898" opacity=".55"/>
      <circle cx="30" cy="-10" r="11" fill="#05060a"/><circle cx="120" cy="-10" r="11" fill="#05060a"/>
      <circle cx="148" cy="-24" r="4" fill="#fff4c0"/><path d="M150 -24l70 -10v20z" fill="#fff4c0" opacity=".18"/>
      ${lead ? `<rect class="pm-siren" x="58" y="-60" width="14" height="7" rx="2" fill="#4a8aff"/><rect class="pm-siren pm-siren2" x="74" y="-60" width="14" height="7" rx="2" fill="#ff4a4a"/>` : ''}</g>`;
  }

  SCENES[7] = () => {
    seed = 173;
    let towers = '', wins = '';
    for (const [x, w, h] of [[-20, 120, 300], [90, 90, 380], [170, 130, 260], [290, 80, 420], [1230, 110, 360], [1330, 80, 440], [1400, 130, 290], [1520, 100, 380]]) {
      towers += `<rect x="${x}" y="${700 - h}" width="${w}" height="${h}" fill="#1a2650"/>`;
      for (let yy = 700 - h + 20; yy < 680; yy += 26) for (let xx = x + 10; xx < x + w - 14; xx += 20)
        if (rnd() < 0.32) wins += `<rect class="${rnd() < 0.2 ? 'ks-win' : ''}" style="animation-delay:${(-rnd() * 5).toFixed(1)}s" x="${xx}" y="${yy}" width="10" height="13" fill="#f4d48a" opacity="${(0.5 + rnd() * 0.45).toFixed(2)}"/>`;
    }
    let stars = '';
    for (let i = 0; i < 26; i++) stars += `<circle cx="${(rnd() * 1600).toFixed(0)}" cy="${(rnd() * 200).toFixed(0)}" r="${(0.8 + rnd()).toFixed(1)}" fill="#fff" opacity="${(0.25 + rnd() * 0.4).toFixed(2)}"/>`;
    let glass = '';
    for (let r = 0; r < 4; r++) for (let k = 0; k < 18; k++) {
      const x = 450 + k * 40; if (x > 1130) continue;
      glass += `<rect x="${x}" y="${500 + r * 38}" width="34" height="28" fill="#f2cf84" opacity="${(0.35 + rnd() * 0.6).toFixed(2)}"/>`;
    }
    let atrium = '';
    for (let r = 0; r < 7; r++) for (let k = 0; k < 5; k++) atrium += `<rect x="${704 + k * 40}" y="${394 + r * 34}" width="32" height="26" fill="#ffe2a0" opacity="${(0.55 + rnd() * 0.4).toFixed(2)}"/>`;
    const flags = [['#d84a3a', '#f4f0e8'], ['#2a7a5a', '#f2c84a'], ['#3a5ac0', '#f4f0e8'], ['#f0a030', '#2a4a8a'], ['#7a3a9a', '#f4f0e8'], ['#2a9ab0', '#e04a4a']];
    const flag = (x, [c1, c2], d) => `<path d="M${x} 742v-170" stroke="#9aa4b8" stroke-width="4"/><g class="ct-flag" style="animation-delay:${d}s"><path d="M${x + 2} 574h54v36h-54z" fill="${c1}"/><path d="M${x + 2} 586h54v12h-54z" fill="${c2}"/></g>`;
    const lamp = (x) => `<path d="M${x} 1000V720" stroke="#141a2c" stroke-width="8"/><path d="M${x} 724q0-16 30-16" stroke="#141a2c" stroke-width="6" fill="none"/><ellipse cx="${x + 32}" cy="712" rx="12" ry="5" fill="#fff0c0"/><circle cx="${x + 32}" cy="730" r="80" fill="url(#pmLamp)"/>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="pmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#142250"/><stop offset=".32" stop-color="#2c4888"/><stop offset=".55" stop-color="#6a86b8"/><stop offset=".68" stop-color="#e8b88a"/></linearGradient>
    <linearGradient id="pmGlassWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a64"/><stop offset="1" stop-color="#18223e"/></linearGradient>
    <linearGradient id="pmPlaza" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5474"/><stop offset="1" stop-color="#1a2034"/></linearGradient>
    <linearGradient id="pmWood" x1="0" x2="1"><stop offset="0" stop-color="#5a3e2c"/><stop offset="1" stop-color="#2a1a12"/></linearGradient>
    <linearGradient id="pmSkin" x1="0" x2="1"><stop offset="0" stop-color="#e8b890"/><stop offset="1" stop-color="#9a6a48"/></linearGradient>
    <linearGradient id="pmShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
    <radialGradient id="pmLamp"><stop offset="0" stop-color="#fff0c0" stop-opacity=".3"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient>
    <radialGradient id="pmSpot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4d8" stop-opacity=".28"/><stop offset="1" stop-color="#fff4d8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#pmSky)"/>
  ${stars}
  <path d="M1270 120a34 34 0 1 0 22 60a28 28 0 1 1 -22 -60z" fill="#f4ecd0" opacity=".9"/>
  <g transform="translate(0 210)"><g class="pm-heli"><g class="pm-hover">
    <path d="M0 0q0-26 40-26h20q30 0 34 26z" fill="#121828"/><path d="M50 -22h30l10 20h-40z" fill="#8aa0c8" opacity=".6"/><path d="M0 -8h-70l-6 -12h8l8 6h60z" fill="#121828"/>
    <path d="M10 6h80M20 0v6M80 0v6" stroke="#121828" stroke-width="3"/><path d="M50 -26v-8" stroke="#121828" stroke-width="4"/>
    <g transform="translate(50 -34)"><path class="pm-rotor" d="M-80 0h160" stroke="#121828" stroke-width="3"/></g>
    <circle class="pm-blink" cx="-74" cy="-16" r="3" fill="#ff4a4a"/></g></g></g>
  <path d="M520 700V250h24V700z" fill="#18234a"/><path d="M506 300h52v20h-52z" fill="#18234a"/><path d="M532 250v-90" stroke="#18234a" stroke-width="5"/>
  <circle class="pm-blink" cx="532" cy="158" r="5" fill="#ff3a3a"/>
  ${towers}${wins}
  <path d="M420 690V476h760v214z" fill="url(#pmGlassWall)"/>${glass}
  <path d="M410 476h780v-12h-780zM420 690h760v-8h-760z" fill="#c8d0e0"/>
  ${[0, 1, 2, 3].map(r => `<path d="M420 ${528 + r * 38}h760" stroke="#c8d0e0" stroke-width="3" opacity=".7"/>`).join('')}
  <path d="M690 690V380h220v310z" fill="#203058"/>${atrium}<path d="M680 380h240v-14h-240z" fill="#d8dee8"/>
  <path d="M800 366v-80" stroke="#c8d0e0" stroke-width="4"/><g class="ct-flag"><path d="M802 286h56v36h-56z" fill="#3a5ac0"/><path d="M802 298h56v12h-56z" fill="#f4f0e8"/></g>
  <path d="M-20 690H1620V760H-20z" fill="#262c40"/><path d="M-20 724H1620" stroke="#e8e0c0" stroke-width="3" stroke-dasharray="40 40" opacity=".5"/>
  <g transform="translate(0 754)"><g class="pm-cars"><g transform="scale(.9)">${pmCar(0, true)}${pmCar(190, false)}${pmCar(380, false)}</g></g></g>
  <g transform="translate(1290 752)"><path d="M0 0h170v-70h-120l-30 26h-20z" fill="#e8eaf0"/><path d="M8 -44h22l22 -20h-24z" fill="#6a7898"/><circle cx="34" cy="0" r="12" fill="#0a0c14"/><circle cx="140" cy="0" r="12" fill="#0a0c14"/>
    <path d="M60 -40h100" stroke="#d84a3a" stroke-width="8"/><path d="M110 -70v-26" stroke="#8a90a0" stroke-width="5"/><g transform="translate(110 -100) rotate(-30)"><path d="M-30 0a30 18 0 0 0 60 0z" fill="#d8dce6"/><path d="M0 0l0 -22" stroke="#8a90a0" stroke-width="3"/></g></g>
  <path d="M-20 760H1620V1000H-20z" fill="url(#pmPlaza)"/>
  <path d="M-20 820H1620M-20 900H1620" stroke="#000" stroke-opacity=".18" stroke-width="2"/>
  ${flags.slice(0, 3).map((f, i) => flag(150 + i * 90, f, -i * 0.7)).join('')}${flags.slice(3).map((f, i) => flag(1250 + i * 90, f, -i * 0.5 - 0.3)).join('')}
  <ellipse cx="800" cy="860" rx="260" ry="120" fill="url(#pmSpot)"/>
  <g transform="translate(740 830)">${pmSuit(0.95, '#2a2e3a', '#3a5ac0')}</g>
  <g transform="translate(860 830)">${pmSuit(0.95, '#3a3442', '#a0302a')}</g>
  <g transform="translate(800 846)">
    <path d="M-7 -54l-3 54h8l3-54zM1 -54l3 54h8l-3-54z" fill="#181c28"/>
    <path d="M-16 -112q16-8 32 0l3 60h-38z" fill="#181c28"/><path d="M-4 -114l4 22l4-22z" fill="#f4f1ea"/><path d="M-1.5 -110l1.5 16l1.5-16z" fill="#b0302a"/>
    <circle cx="0" cy="-125" r="12" fill="url(#pmSkin)"/><path d="M-12 -130q12-12 24 0q-2-10-12-10t-12 10z" fill="#6a6a70"/>
    <g transform="translate(14 -104)"><g class="pm-gest"><path d="M0 0l30 -22l5 6l-30 22z" fill="#181c28"/><circle cx="34" cy="-22" r="6" fill="url(#pmSkin)"/></g></g>
  </g>
  <g transform="translate(800 920)">
    <path d="M-50 0h100l-10 -96h-80z" fill="url(#pmWood)"/><path d="M-56 -96h112l-6 -10h-100z" fill="#6a4a36"/>
    <circle cx="0" cy="-54" r="18" fill="#2a3a7a" stroke="#d8dce6" stroke-width="2"/><path d="M-9 -60h18M-9 -54h18M-9 -48h18" stroke="#f4ecd0" stroke-width="3"/>
    <path d="M-20 -106l-6 -30M-6 -106l-2 -34M8 -106l4 -32M20 -106l8 -28" stroke="#14141c" stroke-width="3"/>
    <rect x="-30" y="-144" width="8" height="12" rx="3" fill="#14141c"/><rect x="-12" y="-148" width="8" height="12" rx="3" fill="#a02a2a"/><rect x="8" y="-146" width="8" height="12" rx="3" fill="#14141c"/><rect x="24" y="-142" width="8" height="12" rx="3" fill="#2a4aa0"/>
  </g>
  <g transform="translate(600 930)">${pmPress(1.05, '#5a6a8a', 0)}</g>
  <g transform="translate(490 960)">${pmPress(1.12, '#8a5a4a', -1.7)}</g>
  <g transform="translate(1000 930)"><g transform="scale(-1 1)">${pmPress(1.05, '#4a7a6a', -2.6)}</g></g>
  <g transform="translate(1140 980)">
    <path d="M0 0l-30 -120M0 0l30 -120M0 0v-120" stroke="#2a2e3a" stroke-width="5"/>
    <path d="M-50 -170h90v50h-90z" fill="#20242e"/><path d="M-80 -160h30v30h-30z" fill="#14161e"/><circle cx="-84" cy="-145" r="12" fill="#3a4258"/>
    <circle class="pm-blink" cx="30" cy="-162" r="4" fill="#ff3a3a"/></g>
  ${lamp(60)}${lamp(1500)}
</svg>`;
  };


  // ---------- השליט הקפיטליסטי (בונוס): לילה של ניאון, סגול וורוד ותכלת. גורדי שחקים עם קצוות ניאון,
  // מסכי ענק, פס מניות רץ, שלטים של תאגידים מומצאים, והפרלמנט קטנטן בין המגדלים.
  // זז: פס המניות, גרף שעולה ויורד, ספינת אוויר עם פרסומת, אנשים ממהרים עם תיקים, מכונית ספורט, ניאון שמהבהב לאט ----------
  function kpSuit(s, suit, bag) {
    return `<g transform="scale(${s})"><g class="tb-step"><path d="M-6 -52l-5 52h8l5-52z" fill="#0e0a16"/></g><g class="tb-step tb-alt"><path d="M0 -52l5 52h8l-5-52z" fill="#0e0a16"/></g>
      <path d="M-14 -108q14-8 28 0l4 58h-36z" fill="${suit}"/><path d="M-14 -108q14-8 28 0l4 58h-36z" fill="url(#kpShade)"/><circle cx="0" cy="-120" r="11" fill="url(#kpSkin)"/>
      <rect x="-30" y="-62" width="20" height="16" rx="2" fill="${bag}"/><path d="M-24 -62v-4h8v4" stroke="${bag}" stroke-width="2" fill="none"/></g>`;
  }

  window.SCENE_DRAFTS.capitalistNeon = () => {
    seed = 211;
    let towers = '';
    const tower = (x, w, top, edge, dens) => {
      let t = `<rect x="${x}" y="${top}" width="${w}" height="${830 - top}" fill="url(#kpTower)"/>`;
      for (let yy = top + 16; yy < 810; yy += 22) for (let xx = x + 8; xx < x + w - 10; xx += 16)
        if (rnd() < dens) t += `<rect x="${xx}" y="${yy}" width="9" height="12" fill="${rnd() < 0.7 ? '#bfe8ff' : '#ffd0f0'}" opacity="${(0.25 + rnd() * 0.5).toFixed(2)}"/>`;
      t += `<path d="M${x} 830V${top}h${w}V830" stroke="${edge}" stroke-width="3" fill="none" class="kp-neon" style="animation-delay:${(-rnd() * 8).toFixed(1)}s"/>`;
      return t;
    };
    towers += tower(-20, 150, 300, '#ff4fd8', 0.35) + tower(130, 170, 170, '#4ff0ff', 0.4) + tower(300, 220, 240, '#b07aff', 0.3);
    towers += tower(1080, 220, 200, '#4ff0ff', 0.35) + tower(1300, 170, 120, '#ff4fd8', 0.4) + tower(1470, 160, 280, '#b07aff', 0.35);
    // מגדל מרכזי ענק עם צריח
    let mega = `<path d="M680 830V110l120 -50l120 50V830z" fill="url(#kpMega)"/>`;
    for (let yy = 130; yy < 810; yy += 20) for (let xx = 694; xx < 906; xx += 18)
      if (rnd() < 0.5) mega += `<rect x="${xx}" y="${yy}" width="10" height="11" fill="#ffe6a8" opacity="${(0.3 + rnd() * 0.55).toFixed(2)}"/>`;
    mega += `<path d="M680 830V110l120 -50l120 50V830" stroke="#ffd36a" stroke-width="3" fill="none"/><path d="M800 60V-20" stroke="#ffd36a" stroke-width="5"/><circle class="pm-blink" cx="800" cy="-22" r="6" fill="#ff3a5a"/>`;
    const items = [['מגה־קורפ', '+3.2%', 1], ['זהב־טק', '−1.4%', 0], ['פלוס בנק', '+0.8%', 1], ['אוויר בע״מ', '+5.1%', 1], ['שוקו־נט', '−2.7%', 0], ['כוכב נדל״ן', '+1.9%', 1], ['דאטה־מקס', '−0.6%', 0], ['טופ־סחר', '+4.4%', 1]];
    const tick = (off) => items.map(([n, v, up], i) => `<text x="${off + i * 280 + 260}" y="0" font-family="Assistant, sans-serif" font-weight="800" font-size="24" fill="#f4f0ff" text-anchor="start">${n} <tspan fill="${up ? '#4fff9a' : '#ff5a6a'}">${up ? '▲' : '▼'} ${v}</tspan></text>`).join('');
    const chart = 'M0 120L30 96L60 104L90 70L120 84L150 50L180 62L210 30L240 44L270 14';
    const dwarf = `<g transform="translate(990 830)"><path d="M-46 0v-34h92v34z" fill="#e8e2d6"/><path d="M-50 -34h100v-5h-100z" fill="#d0cabe"/><path d="M-22 -39q22-40 44 0z" fill="#7ab8a4"/><path d="M0 -59v-14" stroke="#d0cabe" stroke-width="2"/>${[-34, -20, -6, 8, 22].map(x => `<rect x="${x}" y="-30" width="5" height="26" fill="#c8c2b6"/>`).join('')}</g>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="kpSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0418"/><stop offset=".45" stop-color="#2a0a46"/><stop offset=".75" stop-color="#6a1a6a"/><stop offset=".85" stop-color="#a03a7a"/></linearGradient>
    <linearGradient id="kpTower" x1="0" x2="1"><stop offset="0" stop-color="#1e1438"/><stop offset="1" stop-color="#0c0820"/></linearGradient>
    <linearGradient id="kpMega" x1="0" x2="1"><stop offset="0" stop-color="#2a2040"/><stop offset=".5" stop-color="#1a1430"/><stop offset="1" stop-color="#0a0818"/></linearGradient>
    <linearGradient id="kpStreet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1640"/><stop offset="1" stop-color="#0a0614"/></linearGradient>
    <linearGradient id="kpSkin" x1="0" x2="1"><stop offset="0" stop-color="#e8b890"/><stop offset="1" stop-color="#9a6a48"/></linearGradient>
    <linearGradient id="kpShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
    <radialGradient id="kpGlow"><stop offset="0" stop-color="#ff4fd8" stop-opacity=".35"/><stop offset="1" stop-color="#ff4fd8" stop-opacity="0"/></radialGradient>
    <clipPath id="kpTickClip"><rect x="684" y="318" width="232" height="40"/></clipPath>
  </defs>
  <rect width="1600" height="1000" fill="url(#kpSky)"/>
  <ellipse cx="800" cy="840" rx="900" ry="220" fill="url(#kpGlow)"/>
  <g transform="translate(0 150)"><g class="kp-blimp"><g class="pm-hover">
    <ellipse cx="0" cy="0" rx="140" ry="40" fill="#c8c0d8"/><ellipse cx="0" cy="-10" rx="126" ry="20" fill="#fff" opacity=".25"/><path d="M124 -6l38 -26v60l-38 -24z" fill="#a8a0b8"/><rect x="-24" y="36" width="48" height="14" rx="4" fill="#5a5070"/>
    <rect x="-104" y="-17" width="208" height="34" rx="6" fill="#ff4fd8"/><text x="0" y="9" text-anchor="middle" font-family="Assistant, sans-serif" font-weight="900" font-size="24" fill="#fff">מבצע! קנו עכשיו</text></g></g></g>
  ${towers}
  ${mega}
  <rect x="684" y="318" width="232" height="40" fill="#08060e"/>
  <g clip-path="url(#kpTickClip)"><g transform="translate(684 346)"><g class="kp-tick">${tick(0)}${tick(-2240)}</g></g></g>
  <path d="M684 318h232M684 358h232" stroke="#4ff0ff" stroke-width="2"/>
  <g transform="translate(330 300)"><rect x="-8" y="-8" width="306" height="166" rx="6" fill="#08060e" stroke="#4ff0ff" stroke-width="3"/>
    <path d="M10 140H280M10 100H280M10 60H280M10 20H280" stroke="#4ff0ff" stroke-opacity=".15"/>
    <g transform="translate(10 0)"><path class="kp-chart" d="${chart}" stroke="#4fff9a" stroke-width="5" fill="none" stroke-linejoin="round"/></g>
    <text x="280" y="166" dy="-12" text-anchor="start" font-family="Assistant, sans-serif" font-weight="800" font-size="18" fill="#4ff0ff" opacity=".8">מדד הכסף</text></g>
  <g transform="translate(1110 260)" class="kp-neon"><rect width="160" height="70" rx="10" fill="#140a24" stroke="#ff4fd8" stroke-width="4"/><text x="80" y="47" text-anchor="middle" font-family="Assistant, sans-serif" font-weight="900" font-size="30" fill="#ff8ae6">מגה־קורפ</text></g>
  <g transform="translate(1330 420)" class="kp-neon" style="animation-delay:-3s"><rect width="110" height="60" rx="10" fill="#140a24" stroke="#4ff0ff" stroke-width="4"/><text x="55" y="41" text-anchor="middle" font-family="Assistant, sans-serif" font-weight="900" font-size="26" fill="#8af6ff">זהב־טק</text></g>
  <g transform="translate(150 460)" class="kp-neon" style="animation-delay:-5s"><rect width="120" height="60" rx="10" fill="#140a24" stroke="#ffd36a" stroke-width="4"/><text x="60" y="41" text-anchor="middle" font-family="Assistant, sans-serif" font-weight="900" font-size="26" fill="#ffe6a8">פלוס בנק</text></g>
  ${dwarf}
  <path d="M-20 830H1620V1000H-20z" fill="url(#kpStreet)"/>
  <path d="M-20 830H1620" stroke="#ff4fd8" stroke-width="2" opacity=".5"/>
  <path d="M780 840h40l30 160h-100zM300 840h10l-20 160h-30zM1260 840h10l40 160h-30z" fill="#ffd36a" opacity=".06"/>
  <g transform="translate(0 900)"><g class="kp-car"><path d="M0 0h190v-18q-10-8-40-10l-34-22h-70l-30 20q-14 4-16 30z" fill="#e8304a"/><path d="M52 -46h60l26 18h-100z" fill="#2a1a3a"/><circle cx="40" cy="0" r="14" fill="#0a0612"/><circle cx="150" cy="0" r="14" fill="#0a0612"/><circle cx="186" cy="-16" r="5" fill="#fff4c0"/><path d="M190 -16l90 -12v24z" fill="#fff4c0" opacity=".16"/></g></g>
  <g transform="translate(1050 960)"><g class="ct-walkL">${kpSuit(1.05, '#2a2a3a', '#3a2418')}</g></g>
  <g transform="translate(1250 940)"><g class="ct-walkL ct-slow">${kpSuit(0.95, '#4a3a5a', '#1a1a22')}</g></g>
  <g transform="translate(350 975)"><g class="ct-walkR">${kpSuit(1.1, '#1e2a3a', '#5a3a22')}</g></g>
  <g transform="translate(560 950)"><g class="ct-walkR" style="animation-duration:40s;animation-delay:-20s">${kpSuit(1, '#3a2a2a', '#14141a')}</g></g>
</svg>`;
  };

  // ---------- השליט הקפיטליסטי (בונוס), גרסה 2: "עיר של זהב" אחר הצהריים. מגדלי זכוכית שמשקפים את האור,
  // בורסה עם לוח מניות, מנופים שבונים עוד מגדלים, הפרלמנט קטנטן בצל המגדלים.
  // למטה: לימוזינה ונהג, עשיר עם מגבעת ומקל, קונה עם שקיות, מזרקה עם מטבע זהב, ומולם מנקה רחוב ושליח על אופניים ----------
  function kgPerson(s, body, legs, extra) {
    return `<g transform="scale(${s})"><g class="tb-step"><path d="M-6 -52l-5 52h8l5-52z" fill="${legs}"/></g><g class="tb-step tb-alt"><path d="M0 -52l5 52h8l-5-52z" fill="${legs}"/></g>
      <path d="M-14 -108q14-8 28 0l4 58h-36z" fill="${body}"/><path d="M-14 -108q14-8 28 0l4 58h-36z" fill="url(#kgShade)"/><circle cx="0" cy="-120" r="11" fill="url(#kgSkin)"/>${extra || ''}</g>`;
  }

  SCENES[8] = () => {
    seed = 257;
    let defs = '', towers = '';
    // מגדל זכוכית: צורה, השתקפות אלכסונית, קווי קומות ועמודונים
    const tower = (id, d, x, w, top, tint) => {
      defs += `<clipPath id="kgC${id}"><path d="${d}"/></clipPath>`;
      let t = `<path d="${d}" fill="url(#kgGlass${tint})"/><g clip-path="url(#kgC${id})">`;
      for (let yy = top; yy < 830; yy += 16) t += `<path d="M${x} ${yy}h${w}" stroke="#1a2a3a" stroke-opacity=".16" stroke-width="2"/>`;
      for (let xx = x + 12; xx < x + w; xx += 14) t += `<path d="M${xx} ${top - 200}V830" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/>`;
      t += `<path d="M${x - 40} ${top + 260}L${x + w + 40} ${top - 40}v70L${x - 40} ${top + 330}z" fill="#fff" opacity=".2"/>`;
      t += `<path d="M${x - 40} ${top + 420}L${x + w + 40} ${top + 140}v24L${x - 40} ${top + 444}z" fill="#fff" opacity=".14"/>`;
      for (let k = 0; k < 6; k++) { const yy = top + 30 + Math.floor(rnd() * (760 - top)); const xx = x + 10 + Math.floor(rnd() * (w - 30)); t += `<rect class="kg-glint" style="animation-delay:${(-rnd() * 7).toFixed(1)}s" x="${xx}" y="${yy}" width="12" height="10" fill="#fff6d0"/>`; }
      return t + `</g><path d="${d}" stroke="#fff4d0" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
    };
    const rect = (x, w, top) => `M${x} 830V${top}h${w}V830z`;
    const spire = (x, w, top) => `M${x} 830V${top}l${w / 2} ${-w * 0.9}l${w / 2} ${w * 0.9}V830z`;
    const slant = (x, w, top) => `M${x} 830V${top + 60}L${x + w} ${top}V830z`;
    const round = (x, w, top) => `M${x} 830V${top}a${w / 2} ${w / 2.4} 0 0 1 ${w} 0V830z`;
    const step = (x, w, top) => `M${x} 830V${top + 140}h${w * 0.12}V${top + 60}h${w * 0.14}V${top}h${w * 0.48}v60h${w * 0.14}v80h${w * 0.12}V830z`;
    // רקע רחוק (חיוור), ואז קרובים
    let far = '';
    for (const [x, w, h] of [[-20, 90, 330], [80, 70, 420], [250, 80, 380], [430, 70, 460], [1060, 80, 440], [1200, 70, 360], [1420, 90, 400], [1530, 90, 300]])
      far += `<rect x="${x}" y="${830 - h}" width="${w}" height="${h}" fill="#9ab8c0" opacity=".55"/>`;
    towers += tower(1, slant(-20, 170, 330), -20, 170, 330, 'B');
    towers += tower(2, round(160, 150, 230), 160, 150, 230, 'A');
    towers += tower(3, step(330, 200, 300), 330, 200, 300, 'B');
    towers += tower(4, step(1040, 220, 210), 1040, 220, 210, 'A');
    towers += tower(5, spire(1270, 140, 170), 1270, 140, 170, 'B');
    towers += tower(6, slant(1420, 200, 290), 1420, 200, 290, 'A');
    // מגדל הזהב המרכזי
    towers += tower(7, spire(650, 300, 290), 650, 300, 290, 'G');
    towers += `<path d="M800 20V-20" stroke="#ffe08a" stroke-width="5"/><circle class="pm-blink" cx="800" cy="-22" r="6" fill="#ff5a4a"/><path d="M770 830v-70h60v70z" fill="#3a2a10"/><path d="M762 760h76v-8h-76z" fill="#ffe08a"/>`;
    towers += `<g transform="translate(800 380)"><rect x="-96" y="-26" width="192" height="52" rx="8" fill="#3a2a10" opacity=".85"/><text x="0" y="12" text-anchor="middle" font-family="Frank Ruhl Libre, serif" font-weight="900" font-size="34" fill="#ffd86a">בנק הזהב</text></g>`;
    // מנוף בנייה עם משא שמתנדנד
    const crane = (x, base, h, flip) => `<g transform="translate(${x} ${base}) scale(${flip} 1)"><path d="M-6 0V${-h}h12V0z" fill="none" stroke="#e8a020" stroke-width="3"/>${Array.from({ length: Math.floor(h / 24) }, (_, k) => `<path d="M-6 ${-k * 24}l12 -24" stroke="#e8a020" stroke-width="2"/>`).join('')}
      <path d="M-60 ${-h}H200M-60 ${-h - 4}H200" stroke="#e8a020" stroke-width="4"/><path d="M0 ${-h}l0 -30l200 30M0 ${-h - 30}l-60 30" stroke="#e8a020" stroke-width="2" fill="none"/><rect x="-62" y="${-h - 2}" width="26" height="20" fill="#5a5a60"/>
      <g transform="translate(160 ${-h})"><g class="kg-load"><path d="M0 0v90" stroke="#3a3a40" stroke-width="2"/><rect x="-26" y="90" width="52" height="16" fill="#c87a30"/></g></g></g>`;
    // לוח המניות של הבורסה
    const items = [['זהב־טק', '+3.2%', 1], ['פלוס בנק', '−1.4%', 0], ['מגה־קורפ', '+0.8%', 1], ['נפט־על', '+5.1%', 1], ['שוקו־נט', '−2.7%', 0], ['כוכב נדל״ן', '+1.9%', 1], ['דאטה־מקס', '−0.6%', 0], ['יהלום בע״מ', '+4.4%', 1]];
    const tick = (off) => items.map(([n, v, up], i) => `<text x="${off + i * 280 + 260}" y="0" font-family="Assistant, sans-serif" font-weight="800" font-size="24" fill="#fff6e0" text-anchor="start">${n} <tspan fill="${up ? '#5aff9a' : '#ff6a6a'}">${up ? '▲' : '▼'} ${v}</tspan></text>`).join('');
    let cols = '';
    for (let k = 0; k < 6; k++) cols += `<rect x="${222 + k * 46}" y="700" width="22" height="120" fill="url(#kgCol)"/>`;
    const bourse = `<path d="M200 830V700h300v130z" fill="#e8dcc0"/>${cols}<path d="M190 700h320v-18h-320z" fill="#d8c8a0"/><path d="M190 682L350 630L510 682z" fill="#f0e4c8"/>
      <text x="350" y="674" text-anchor="middle" font-family="Frank Ruhl Libre, serif" font-weight="900" font-size="26" fill="#8a6a2a">בורסה</text>
      <rect x="196" y="586" width="308" height="40" fill="#0e1218"/><g clip-path="url(#kgTickClip)"><g transform="translate(200 614)"><g class="kp-tick">${tick(0)}${tick(-2240)}</g></g></g>
      <path d="M196 586h308M196 626h308" stroke="#ffd86a" stroke-width="2"/><path d="M220 626v4M480 626v4" stroke="#8a8070" stroke-width="4"/>`;
    // הפרלמנט הקטן, בצל
    const dwarf = `<g transform="translate(1000 830)"><path d="M-46 0v-34h92v34z" fill="#e8e2d6"/><path d="M-50 -34h100v-5h-100z" fill="#d0cabe"/><path d="M-22 -39q22-40 44 0z" fill="#7ab8a4"/><path d="M0 -59v-14" stroke="#d0cabe" stroke-width="2"/>${[-34, -20, -6, 8, 22].map(x => `<rect x="${x}" y="-30" width="5" height="26" fill="#c8c2b6"/>`).join('')}</g>`;
    // מזרקה עם מטבע זהב
    const fountain = `<g transform="translate(800 930)"><ellipse cx="0" cy="0" rx="150" ry="30" fill="#c8b890"/><ellipse cx="0" cy="-4" rx="134" ry="22" fill="#6ab0c8"/><ellipse cx="0" cy="-6" rx="120" ry="16" fill="#9ad0e0" opacity=".6"/>
      <path d="M-8 -6v-60h16v60z" fill="#d8c8a0"/><circle cx="0" cy="-110" r="48" fill="url(#kgGold)" stroke="#a07820" stroke-width="4"/><circle cx="0" cy="-110" r="36" fill="none" stroke="#a07820" stroke-width="2"/>
      <path d="M0 -132l6 13h14l-11 9l4 14l-13-8l-13 8l4-14l-11-9h14z" fill="#a07820"/><path d="M-30 -146q14-10 30-6" stroke="#fff6d0" stroke-width="4" fill="none" opacity=".7"/>
      <g fill="none" stroke="#bfe8f4" stroke-width="3" stroke-linecap="round" opacity=".85"><path class="kg-jet" d="M-40 -20q-30-70-80 -10"/><path class="kg-jet" style="animation-delay:-.6s" d="M40 -20q30-70 80 -10"/><path class="kg-jet" style="animation-delay:-1.1s" d="M-20 -24q-10-50-40 -14"/><path class="kg-jet" style="animation-delay:-.3s" d="M20 -24q10-50 40 -14"/></g></g>`;
    // לימוזינה
    const limo = `<g transform="translate(1110 900)"><path d="M0 0h330v-22q-6-10-34-12l-26-22h-200l-28 20q-30 2-40 12z" fill="#14161c"/><path d="M60 -52h190l22 18h-232z" fill="#4a5a70"/><path d="M50 -30h260" stroke="#c8a860" stroke-width="2"/>
      <circle cx="56" cy="0" r="16" fill="#08090c"/><circle cx="56" cy="0" r="7" fill="#c8ccd0"/><circle cx="280" cy="0" r="16" fill="#08090c"/><circle cx="280" cy="0" r="7" fill="#c8ccd0"/><path d="M0 -26h330" stroke="#fff" stroke-opacity=".15" stroke-width="3"/></g>`;
    const tophat = `<path d="M-12 -128h24v-26h-24zM-17 -129h34v-4h-34z" fill="#101014"/><path d="M-12 -134h24v-4h-24z" fill="#a02a2a"/>`;
    const cane = `<path d="M16 -60l10 60" stroke="#2a1a10" stroke-width="3"/><circle cx="16" cy="-62" r="4" fill="#ffd86a"/>`;
    const bags = `<rect x="14" y="-66" width="18" height="22" fill="#e85a8a"/><rect x="24" y="-58" width="18" height="22" fill="#ffd86a"/><rect x="-32" y="-62" width="18" height="22" fill="#5ab0c8"/>`;
    const broom = `<g transform="translate(-14 -80)"><g class="kg-sweep"><path d="M0 0l-20 78" stroke="#8a6a3a" stroke-width="4"/><path d="M-30 76h22l4 12h-30z" fill="#c8a060"/></g></g>`;
    const vest = `<path d="M-14 -100h28v8h-28zM-15 -80h30v6h-30z" fill="#e8e040"/>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="kgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6a8a"/><stop offset=".35" stop-color="#7ab4c0"/><stop offset=".62" stop-color="#f2d898"/><stop offset=".8" stop-color="#ffe8b8"/></linearGradient>
    <linearGradient id="kgGlassA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe0e8"/><stop offset=".45" stop-color="#5a90a8"/><stop offset="1" stop-color="#1e3a50"/></linearGradient>
    <linearGradient id="kgGlassB" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e0b0"/><stop offset=".4" stop-color="#6a98a8"/><stop offset="1" stop-color="#1a3448"/></linearGradient>
    <linearGradient id="kgGlassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".35" stop-color="#e8b850"/><stop offset=".75" stop-color="#a87420"/><stop offset="1" stop-color="#5a3a10"/></linearGradient>
    <linearGradient id="kgGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#e8b840"/><stop offset="1" stop-color="#9a6a18"/></linearGradient>
    <linearGradient id="kgCol" x1="0" x2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#c8b890"/></linearGradient>
    <linearGradient id="kgPlaza" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8d8b8"/><stop offset="1" stop-color="#a89878"/></linearGradient>
    <linearGradient id="kgSkin" x1="0" x2="1"><stop offset="0" stop-color="#e8b890"/><stop offset="1" stop-color="#9a6a48"/></linearGradient>
    <linearGradient id="kgShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    <radialGradient id="kgSun"><stop offset="0" stop-color="#fffbe8"/><stop offset=".25" stop-color="#ffeeb0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe0a0" stop-opacity="0"/></radialGradient>
    <clipPath id="kgTickClip"><rect x="196" y="586" width="308" height="40"/></clipPath>
    DEFS
  </defs>
  <rect width="1600" height="1000" fill="url(#kgSky)"/>
  <circle cx="1000" cy="300" r="320" fill="url(#kgSun)"/>
  <g class="kg-rays" opacity=".18" fill="#fff6d0">${Array.from({ length: 7 }, (_, k) => `<path d="M1000 300L${300 + k * 220} 1000h70z"/>`).join('')}</g>
  <g transform="translate(0 120)"><g class="kp-blimp" style="animation-duration:80s;animation-delay:-10s"><path d="M-400 6h380" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/><path d="M0 0q10-12 60-10l24-12h10l-10 14q30 2 30 8q0 6-30 8l10 14h-10l-24-12q-50 2-60-10z" fill="#f4f4f8"/><path d="M68 -4h20" stroke="#4a5a70" stroke-width="3" stroke-dasharray="4 3"/></g></g>
  ${far}
  ${crane(560, 470, 260, 1)}${crane(1330, 300, 200, -1)}
  ${towers}
  <path d="M-20 820H1620V840H-20z" fill="#8a7a60"/>
  ${bourse}
  ${dwarf}
  <path d="M-20 836H1620V1000H-20z" fill="url(#kgPlaza)"/>
  <path d="M-20 870H1620M-20 940H1620" stroke="#7a6a50" stroke-opacity=".25" stroke-width="2"/>
  
  ${limo}
  <g transform="translate(1100 904)">${kgPerson(1, '#14161c', '#14161c', '<path d="M-12 -128h24l2 -8h-28z" fill="#14161c"/>')}</g>
  ${fountain}
  <g transform="translate(1000 962)"><g class="ct-walkL" style="animation-duration:46s;animation-delay:-14s">${kgPerson(1.15, '#2a2a34', '#1a1a20', tophat + cane + '<path d="M-2 -100h4v30h-4z" fill="#a02a2a"/>')}</g></g>
  <g transform="translate(1150 985)"><g class="ct-walkL" style="animation-duration:52s;animation-delay:-14s">${kgPerson(1.1, '#c84a7a', '#3a2a3a', bags)}</g></g>
  <g transform="translate(1010 975)">${kgPerson(1.1, '#e87a20', '#3a4a5a', vest + broom)}</g>
  <g transform="translate(0 990)"><g class="kg-bike"><g transform="translate(0 0)"><circle cx="-30" cy="-18" r="18" fill="none" stroke="#1a1a20" stroke-width="4"/><circle cx="30" cy="-18" r="18" fill="none" stroke="#1a1a20" stroke-width="4"/><path d="M-30 -18l20 -30h34l6 30M-10 -48l-6 -10h-8M24 -48l2 -12h10" stroke="#3a3a44" stroke-width="4" fill="none"/>
    <path d="M-4 -52l-6 -40" stroke="#4a6a3a" stroke-width="14" stroke-linecap="round"/><circle cx="-10" cy="-104" r="10" fill="url(#kgSkin)"/><rect x="-38" y="-108" width="28" height="30" rx="3" fill="#2a9a6a"/><path d="M-8 -86l26 26" stroke="#4a6a3a" stroke-width="6"/></g></g></g>
</svg>`.replace('DEFS', defs);
  };

  // ---------- השליט הקפיטליסטי (בונוס), גרסה 3 שנבחרה (12.12.2026): "מפעיל הבובות".
  // במה עם וילונות אדומים ופרלמנט קטן. עשיר ענק עם מגבעת מחזיק מוטות עם חוטים, והפוליטיקאים תלויים עליהם כמו בובות.
  // זז: הידיים עולות ויורדות, והבובות מתנדנדות. גרסת עיר הזהב נשמרה כטיוטה SCENE_DRAFTS.capitalistGold ----------
  window.SCENE_DRAFTS.capitalistGold = SCENES[8];
  {
    const svg = (inner, defs) => `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;
    const gold = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#e8b840"/><stop offset="1" stop-color="#8a6018"/></linearGradient>`;
  SCENES[8] = () => {
    const puppet = (x, y, suit, tie, d) => `<g transform="translate(${x} 0)"><g class="bp-swing" style="animation-delay:${d}s"><path d="M0 230V${y - 150}M-30 230V${y - 70}M30 230V${y - 70}" stroke="#e8e0c8" stroke-width="1.6" opacity=".8"/>
      <g transform="translate(0 ${y})"><path d="M-9 -60l-6 60h10l5-60zM1 -60l6 60h10l-6-60z" fill="#1a1a22"/><path d="M-20 -126q20-10 40 0l4 68h-48z" fill="${suit}"/><path d="M-4 -128l4 24l4 -24z" fill="#fff"/><path d="M-1.5 -124l1.5 18l1.5 -18z" fill="${tie}"/>
      <path d="M-20 -120l-12 52M20 -120l12 52" stroke="${suit}" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="-142" r="16" fill="#e8b890"/><path d="M-6 -146h3M4 -146h3M-5 -135q5 4 10 0" stroke="#3a2a1a" stroke-width="2"/><circle cx="-30" cy="-66" r="2" fill="#c8a050"/><circle cx="30" cy="-66" r="2" fill="#c8a050"/></g></g></g>`;
    let drape = '';
    for (let k = 0; k < 9; k++) drape += `<path d="M${k * 22} 0v1000" stroke="#000" stroke-opacity=".18" stroke-width="8"/>`;
    return svg(`
  <rect width="1600" height="1000" fill="#14080c"/>
  <path d="M0 0h1600v1000h-1600z" fill="url(#bpBack)"/>
  <g transform="translate(800 110)">
    <path d="M-330 420q0-200 120-250h420q120 50 120 250z" fill="url(#bpSuit)"/><path d="M-60 170l60 150l60 -150z" fill="#f4efe2"/><path d="M-14 190l14 120l14 -120z" fill="#8a1e2e"/>
    <path d="M-120 170l60 0l60 150l-80 -40z" fill="#14101a"/><path d="M120 170l-60 0l-60 150l80 -40z" fill="#14101a"/><circle cx="-130" cy="260" r="10" fill="url(#bpGold)"/>
    <path d="M-80 170q0-90 80-96q80 6 80 96z" fill="#e0a882"/><path d="M-80 170q0-90 80-96q80 6 80 96z" fill="#000" opacity=".35"/>
    <path d="M-110 60h220v-12h-220z" fill="#0c080c"/><path d="M-72 48v-120h144v120z" fill="#0c080c"/><path d="M-72 22h144v14h-144z" fill="#8a1e2e"/>
    <path d="M-36 128q36 20 72 0" stroke="#3a1e14" stroke-width="5" fill="none"/><path d="M-40 92h22M18 92h22" stroke="#1a0e0a" stroke-width="6" stroke-linecap="round"/><path d="M-30 112q30 10 60 0" stroke="#3a2a20" stroke-width="10" stroke-linecap="round" fill="none"/>
    <g class="bp-handL"><path d="M-300 380q-60 -100 -110 -230" stroke="url(#bpSuit)" stroke-width="70" stroke-linecap="round" fill="none"/><circle cx="-412" cy="140" r="34" fill="#e0a882"/><path d="M-480 120h140" stroke="#5a3a1a" stroke-width="10" stroke-linecap="round"/></g>
    <g class="bp-handR"><path d="M300 380q60 -100 110 -230" stroke="url(#bpSuit)" stroke-width="70" stroke-linecap="round" fill="none"/><circle cx="412" cy="140" r="34" fill="#e0a882"/><path d="M340 120h140" stroke="#5a3a1a" stroke-width="10" stroke-linecap="round"/></g>
  </g>
  <path d="M0 0h200v1000H0z" fill="url(#bpCurtain)"/>${drape}<g transform="translate(1600 0) scale(-1 1)"><path d="M0 0h200v1000H0z" fill="url(#bpCurtain)"/>${drape}</g>
  <path d="M0 0h1600v60H0z" fill="#6a1420"/><path d="M0 60q100 40 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0v-10h-1600z" fill="#8a1e2e"/>
  <g transform="translate(800 820)"><path d="M-170 0v-110h340v110z" fill="#e8e2d6"/><path d="M-180 -110h360v-12h-360z" fill="#d0cabe"/><path d="M-80 -122q80-110 160 0z" fill="#7ab8a4"/>${[-150, -110, -70, -30, 10, 50, 90, 130].map(x => `<rect x="${x}" y="-104" width="18" height="96" fill="#d0cabe"/>`).join('')}</g>
  <path d="M-20 820H1620V1000H-20z" fill="url(#bpStage)"/><path d="M-20 820H1620" stroke="#c8a050" stroke-width="4"/>
  <ellipse cx="800" cy="880" rx="560" ry="80" fill="#fff4d0" opacity=".12"/>
  <g class="bp-pullL"><g transform="translate(0 0)">${puppet(388, 900, '#2a3a6a', '#c84a4a', 0)}${puppet(560, 920, '#4a2a2a', '#3a6ac8', -0.8)}</g></g>
  <g class="bp-pullR">${puppet(1040, 920, '#2a4a3a', '#e8c040', -0.4)}${puppet(1212, 900, '#3a3a44', '#8a3ac8', -1.2)}</g>
  <path d="M-20 980H1620V1000H-20z" fill="#2a1810"/>`, `
  <radialGradient id="bpBack" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#3a1e2a"/><stop offset="1" stop-color="#0c0608"/></radialGradient>
  <linearGradient id="bpSuit" x1="0" x2="1"><stop offset="0" stop-color="#2a2430"/><stop offset="1" stop-color="#0c0a10"/></linearGradient>
  <linearGradient id="bpCurtain" x1="0" x2="1"><stop offset="0" stop-color="#5a0e18"/><stop offset="1" stop-color="#9a2030"/></linearGradient>
  <linearGradient id="bpStage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4020"/><stop offset="1" stop-color="#2a1608"/></linearGradient>${gold('bpGold')}`);
  };

  }



}

// ---------- מסך הפתיחה: קולאז' של שלטונות וקהילות ----------
// החלק התחתון מחשיך לשחור ולכוכבים, ומתחבר לשמי הלילה של מצב הטבע שמתחתיו
// מסך הפתיחה: התמונה של דריה (קולאז' לילה), עם תזוזה איטית, אורות מהבהבים,
// ומעבר בתחתית לשמי הלילה עם הכוכבים, כמו בראש היער של השאלה הראשונה.
// התמונה הקודמת (קולאז' הצילומים) נשמרה כטיוטה. מסך הפתיחה עצמו נמצא עכשיו ב־intro.js
window.INTRO_PHOTO = () => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // אורות בתמונה (באחוזים מהתמונה): לפידים ופנסים שיהבהבו
  const lights = [[7, 71], [13.5, 73], [26, 72], [26.5, 61], [11, 66], [22, 64], [77, 67], [88.5, 67], [83, 80], [86, 79], [91, 81], [74, 82], [95, 80]];
  const glows = lights.map(([x, y], i) => `<i class="flick" style="left:${x}%;top:${y}%;animation-delay:${(-rnd() * 3).toFixed(2)}s;animation-duration:${(1.6 + rnd() * 1.8).toFixed(2)}s"></i>`).join('');
  let stars = '';
  for (let i = 0; i < 110; i++) stars += `<circle class="tw${i % 3}" cx="${(rnd() * 1600).toFixed(1)}" cy="${(rnd() * 1000).toFixed(1)}" r="${(0.6 + rnd() * 1.3).toFixed(2)}" fill="#fff" opacity="${(0.25 + rnd() * 0.55).toFixed(2)}"/>`;
  return `<div class="intro-art">
    <svg class="intro-stars" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stars}</svg>
    <div class="intro-frame">
      <img src="img/intro-night.jpg" alt="" decoding="async">
      ${glows}
    </div>
    <div class="intro-shade"></div>
  </div>`;
};
