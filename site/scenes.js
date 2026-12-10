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
  ${sitter(FX - 165, FY + 8, 1, 1)}${sitter(FX + 170, FY + 8, 1.05, -1)}${sitter(FX + 80, FY - 22, 0.72, -1)}
  <g class="fire" transform="translate(${FX} ${FY})">
    <path d="M-46 4l88-18M-40-14l84 16" stroke="#2a1a10" stroke-width="10" stroke-linecap="round"/>
    <path class="f1" d="M0 0C-34-4-30-40-12-62C-14-40 0-36 2-56C10-38 28-30 22-12C18 0 10 2 0 0z" fill="url(#flame)"/>
    <path class="f2" d="M-4 0C-22-6-18-28-6-40C-4-26 6-24 8-34C16-20 18-8 10-2z" fill="#ffe3a0"/>
    <circle class="e1" cx="6" cy="-70" r="2" fill="#ffb15c"/><circle class="e2" cx="-10" cy="-60" r="1.6" fill="#ffb15c"/><circle class="e3" cx="14" cy="-54" r="1.4" fill="#ffd27a"/>
  </g>
  <g>${forest(5, 1010, 760, 980, '#020403', null, -260, 420)}${forest(5, 1010, 760, 980, '#020403', null, 1180, 1860)}</g>
  <path d="M0 860Q500 830 800 850T1600 845V1000H0z" fill="#020403"/>
</svg>`;
  };
}
