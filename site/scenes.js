// סצנות התקופות: כל סצנה היא ציור SVG שממלא את הרקע של התקופה.
// יש סצנות למצב הטבע (0) ולשבט (1). לשאר התקופות נשאר צבע בלבד.
window.SCENES = {};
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

  SCENES[1] = () => {
    seed = 31;
    let stars = '';
    for (let i = 0; i < 40; i++) stars += `<circle cx="${rnd() * 1600}" cy="${40 + rnd() * 220}" r="${0.5 + rnd() * 1.1}" fill="#fff" opacity="${0.12 + rnd() * 0.4}"/>`;
    const FX = 800, FY = 770;
    // מעגל האנשים: מאחורי האש עומדים, מלפנים יושבים
    let back = '';
    for (const [dx, s, f, pose] of [[-260, 0.62, 1, 0], [-170, 0.66, 1, 2], [-80, 0.6, 1, 0], [90, 0.63, -1, 0], [190, 0.66, -1, 2]]) back += stander(FX + dx, FY - 30, s, f, pose);
    let rocks = '';
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; rocks += `<ellipse cx="${FX + Math.cos(a) * 62}" cy="${FY + Math.sin(a) * 14}" rx="14" ry="8" fill="#2a2018"/>`; }
    let grass = '';
    for (let i = 0; i < 16; i++) grass += tuft(rnd() * 1600, 640 + rnd() * 60, 0.5 + rnd() * 0.4, rnd() < 0.5 ? 1 : -1);
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#020403"/><stop offset=".12" stop-color="#0a0f22"/><stop offset=".38" stop-color="#1d2148"/><stop offset=".52" stop-color="#4a3358"/><stop offset=".62" stop-color="#b0604a"/><stop offset=".68" stop-color="#e09a5c"/>
    </linearGradient>
    <radialGradient id="tsun" cx="1120" cy="640" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
    <radialGradient id="tglow" cx="${FX}" cy="${FY}" r="520" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ff9a3c" stop-opacity=".55"/><stop offset=".35" stop-color="#d4541c" stop-opacity=".18"/><stop offset="1" stop-color="#d4541c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hide" x1="0" x2="1"><stop offset=".2" stop-color="#3a2a1c"/><stop offset=".55" stop-color="#6b4a2c"/><stop offset="1" stop-color="#8a5a30"/></linearGradient>
    <linearGradient id="smoke" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8a7a6a" stop-opacity=".35"/><stop offset="1" stop-color="#8a7a6a" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#tsky)"/>
  ${stars}
  <path d="M380 150a26 26 0 1 0 22 40a20 20 0 1 1 -22 -40z" fill="#e8e2cf" opacity=".55"/>
  <rect width="1600" height="1000" fill="url(#tsun)"/>
  ${ridge(600, 120, '#3a3050', 7)}
  ${ridge(630, 90, '#2a2236', 10)}
  ${ridge(660, 60, '#1c1722', 13)}
  <path d="M-20 660Q400 640 800 652T1620 650V1000H-20z" fill="#18130f"/>
  ${grass}
  <rect width="1600" height="1000" fill="url(#tglow)" class="glow"/>
  ${hut(250, 720, 220, 230, true)}${hut(430, 700, 170, 180, false)}
  ${hut(1340, 722, 230, 240, true)}${hut(1170, 700, 160, 170, false)}
  <!-- עמוד מגולף: סמל של השבט -->
  <rect x="1010" y="560" width="26" height="170" fill="#3a2616"/>
  <path d="M1006 560h34l-6-18h-22z" fill="#4a3220"/>
  <path d="M1014 590h18M1014 620l9 10 9-10M1014 660h18M1018 690a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" stroke="#c9944c" stroke-width="3" fill="none" opacity=".7"/>
  <!-- מתקן ייבוש עם עורות -->
  <path d="M560 700v-90M660 700v-90M552 616h116" stroke="#2a1c12" stroke-width="6" stroke-linecap="round"/>
  <path d="M572 618h36v48h-36z M620 618h34v40h-34z" fill="#5a3a22" opacity=".9"/>
  <ellipse cx="${FX}" cy="${FY + 6}" rx="300" ry="46" fill="#ff8a3a" opacity=".1"/>
  ${back}
  <path class="smoke" d="M${FX - 10} ${FY - 60}q-30 -80 10 -160t-10 -200h40q-30 100 10 200t-10 160z" fill="url(#smoke)"/>
  ${rocks}
  <g class="fire" transform="translate(${FX} ${FY}) scale(1.35)">
    <path d="M-46 4l88-18M-40-14l84 16M-30 6l60-26" stroke="#2a1a10" stroke-width="10" stroke-linecap="round"/>
    <path class="f1" d="M0 0C-34-4-30-40-12-62C-14-40 0-36 2-56C10-38 28-30 22-12C18 0 10 2 0 0z" fill="url(#flame)"/>
    <path class="f2" d="M-4 0C-22-6-18-28-6-40C-4-26 6-24 8-34C16-20 18-8 10-2z" fill="#ffe3a0"/>
    <circle class="e1" cx="6" cy="-70" r="2" fill="#ffb15c"/><circle class="e2" cx="-10" cy="-60" r="1.6" fill="#ffb15c"/><circle class="e3" cx="14" cy="-54" r="1.4" fill="#ffd27a"/>
  </g>
  ${stander(FX + 300, FY + 40, 0.86, -1, 1)}
  ${sitter(FX - 190, FY + 46, 0.95, 1)}${sitter(FX - 330, FY + 60, 1.05, 1)}${sitter(FX + 170, FY + 50, 0.95, -1)}
  <path d="M-20 900Q500 870 800 888T1620 880V1000H-20z" fill="#0a0806"/>
  ${tuft(160, 905, 2.2, 1)}${tuft(420, 915, 1.8, -1)}${tuft(1180, 912, 2, 1)}${tuft(1450, 900, 2.4, -1)}${tuft(780, 925, 1.6, 1)}
  <ellipse cx="300" cy="930" rx="70" ry="26" fill="#14100c"/><ellipse cx="1320" cy="935" rx="90" ry="30" fill="#14100c"/>
</svg>`;
  };
}

// ---------- מסך הפתיחה: קולאז' של שלטונות וקהילות ----------
// החלק התחתון מחשיך לשחור ולכוכבים, ומתחבר לשמי הלילה של מצב הטבע שמתחתיו
// מסך הפתיחה: התמונה של דריה (קולאז' לילה), עם תזוזה איטית, אורות מהבהבים,
// ומעבר בתחתית לשמי הלילה עם הכוכבים, כמו בראש היער של השאלה הראשונה.
window.INTRO = () => {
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
