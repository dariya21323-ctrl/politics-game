// סצנות התקופות: כל סצנה היא ציור SVG שממלא את הרקע של התקופה.
// בינתיים יש רק את מצב הטבע. לשאר התקופות נשאר צבע בלבד.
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
}

// ---------- מסך הפתיחה: קולאז' של שלטונות וקהילות ----------
// החלק התחתון מחשיך לשחור ולכוכבים, ומתחבר לשמי הלילה של מצב הטבע שמתחתיו
window.INTRO = () => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const G = '#d9a84e', D = '#0a0d12';
  const person = (x, y, s, fill = D, arm = 0) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}">
    <circle cy="-62" r="9"/><path d="M-11-50h22l4 34h-6l-2 16h-14l-2-16h-6z"/>${arm ? `<path d="M9-48l18-22 5 4-19 24z"/>` : ''}</g>`;
  const crowd = (n, x0, x1, y, sMin, sMax, fill) => { let c = ''; for (let i = 0; i < n; i++) c += person(x0 + rnd() * (x1 - x0), y + rnd() * 18, sMin + rnd() * (sMax - sMin), fill, rnd() < 0.25); return c; };
  // כל פאנל: מסגרת, צבע רקע, ציור, וקו זהב דק
  const panel = (x, y, w, h, rot, bg, art) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
    <clipPath id="c${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
    <g clip-path="url(#c${x}${y})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>${art}
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#vign)"/></g>
    <rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="none" stroke="${G}" stroke-opacity=".45"/></g>`;

  const king = `<path d="M110 330V120q90-70 180 0v210z" fill="#2a120c"/><path d="M150 330v-110h100v110z" fill="#3d1a10"/>
    ${person(200, 300, 2.3, D)}<path d="M178 132l8-22 14 14 14-14 8 22z" fill="${G}"/><rect x="40" y="300" width="320" height="40" fill="#1a0b07"/>
    ${crowd(6, 20, 110, 340, 1, 1.3, '#1a0b07')}${crowd(6, 300, 400, 340, 1, 1.3, '#1a0b07')}`;
  const parliament = `<path d="M560 170a140 110 0 0 1 280 0z" fill="#163245"/><rect x="530" y="168" width="340" height="14" fill="#1d3f57"/>
    ${[560, 620, 680, 740, 800].map(c => `<rect x="${c}" y="186" width="22" height="104" fill="#163245"/>`).join('')}
    <rect x="510" y="288" width="380" height="18" fill="#0f2433"/><rect x="699" y="40" width="3" height="30" fill="${G}"/><path d="M702 40h26v14h-26z" fill="${G}"/>
    ${crowd(26, 420, 980, 340, 0.8, 1.15, '#0b1822')}`;
  const dictator = `<rect x="1000" y="0" width="600" height="340" fill="#2b2c2e"/>
    <rect x="1160" y="30" width="210" height="230" fill="#3a3b3e"/><circle cx="1265" cy="120" r="54" fill="#202124"/><path d="M1185 260q80-110 160 0z" fill="#202124"/>
    <rect x="1090" y="30" width="46" height="250" fill="#5b1714"/><rect x="1400" y="30" width="46" height="250" fill="#5b1714"/>
    <circle cx="1113" cy="90" r="14" fill="none" stroke="${G}" stroke-width="3"/><circle cx="1423" cy="90" r="14" fill="none" stroke="${G}" stroke-width="3"/>
    <rect x="1170" y="270" width="190" height="20" fill="#18191b"/>${person(1265, 270, 1.4, '#111', 1)}
    ${crowd(30, 1000, 1600, 345, 0.75, 1, '#141517')}`;
  const village = `<rect x="0" y="560" width="560" height="120" fill="#3a3218"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 ${590 + i * 18}Q280 ${570 + i * 18} 560 ${592 + i * 18}" stroke="#4e4422" stroke-width="5" fill="none"/>`).join('')}
    ${[[70, 520], [190, 500], [320, 525], [440, 505]].map(([x, y]) => `<path d="M${x - 50} ${y}l50-60 50 60z" fill="#2a1d0e"/><rect x="${x - 38}" y="${y}" width="76" height="50" fill="#3b2a14"/><rect x="${x - 9}" y="${y + 18}" width="18" height="32" fill="#120c05"/>
      <path d="M${x + 22} ${y - 40}q-14-30 6-60q14-20 0-50" stroke="#8a8170" stroke-opacity=".35" stroke-width="7" fill="none"/>`).join('')}
    ${crowd(5, 30, 520, 680, 0.9, 1.1, '#1d1508')}`;
  const community = (() => {
    let s = `<circle cx="815" cy="510" r="120" fill="#7a5424" opacity=".35"/>`;
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, x = 815 + Math.cos(a) * 150, y = 545 + Math.sin(a) * 70; s += person(x, y + 40, 1.25, '#2a1b0a'); }
    return s + `<ellipse cx="815" cy="585" rx="150" ry="70" fill="none" stroke="#2a1b0a" stroke-width="5"/>`;
  })();
  const ballot = `<rect x="1230" y="500" width="200" height="150" fill="#15204a"/><rect x="1230" y="500" width="200" height="22" fill="#1b2a5e"/>
    <rect x="1290" y="507" width="80" height="7" fill="#0a0f24"/><rect x="1312" y="430" width="38" height="70" fill="#e9e3d2" transform="rotate(-8 1331 465)"/>
    <path d="M1300 420q20-20 46-6l18 20-30 10z" fill="#0c1430"/>${crowd(12, 1080, 1600, 690, 0.85, 1.1, '#0c1430')}`;

  let stars = '';
  for (let i = 0; i < 80; i++) stars += `<circle cx="${rnd() * 1600}" cy="${720 + rnd() * 280}" r="${0.6 + rnd() * 1.3}" fill="#fff" opacity="${0.2 + rnd() * 0.55}"/>`;
  return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <radialGradient id="vign" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#04060b" stop-opacity="0"/><stop offset=".72" stop-color="#04060b" stop-opacity=".97"/><stop offset="1" stop-color="#04060b"/></linearGradient>
    <radialGradient id="center" cx="800" cy="430" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#04060b" stop-opacity=".75"/><stop offset="1" stop-color="#04060b" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="#04060b"/>
  ${panel(-20, -20, 430, 360, -1.5, '#5a2416', king)}
  ${panel(400, -10, 600, 340, 1, '#1e4057', parliament)}
  ${panel(990, -20, 640, 370, -1, '#3b3e48', dictator)}
  ${panel(-20, 340, 580, 350, 1.2, '#4b4120', village)}
  ${panel(550, 330, 520, 360, -0.8, '#6a4a1e', community)}
  ${panel(1060, 345, 560, 350, 1.4, '#22305e', ballot)}
  <rect width="1600" height="1000" fill="url(#center)"/>
  <rect width="1600" height="1000" fill="url(#fade)"/>
  ${stars}
</svg>`;
};
