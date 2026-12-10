// סצנות התקופות: כל סצנה היא ציור SVG שממלא את הרקע של התקופה.
// בינתיים יש רק את מצב הטבע. לשאר התקופות נשאר צבע בלבד.
window.SCENES = {};
{
  // מספרים "אקראיים" קבועים, כדי שהעצים והכוכבים ייראו אותו דבר בכל טעינה
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // עץ מחט: כמה משולשים זה על גבי זה
  function pine(x, base, h, fill) {
    const w = h * 0.42, tiers = 4;
    let d = `M${x - w * 0.08} ${base}h${w * 0.16}v${-h * 0.12}h${-w * 0.16}z`;
    for (let t = 0; t < tiers; t++) {
      const top = base - h * (0.18 + t * 0.2) - h * 0.22, bot = base - h * (0.08 + t * 0.2), ww = w * (1 - t * 0.2);
      d += `M${x} ${top}L${x + ww / 2} ${bot}L${x - ww / 2} ${bot}z`;
    }
    return `<path d="${d}" fill="${fill}"/>`;
  }
  function forest(n, base, hMin, hMax, fill, xMin = -60, xMax = 1660) {
    let s = '';
    for (let i = 0; i < n; i++) s += pine(xMin + rnd() * (xMax - xMin), base + rnd() * 30, hMin + rnd() * (hMax - hMin), fill);
    return s;
  }
  // דמות יושבת, מוארת מצד המדורה. flip=1 פונה ימינה
  function sitter(x, base, s, flip) {
    return `<g transform="translate(${x} ${base}) scale(${s * flip} ${s})" fill="url(#rimR)">
      <circle cx="6" cy="-92" r="15"/>
      <path d="M-14 -76c-10 18-14 40-10 62l-12 14h78c4-10 2-18-6-22l-22-6c2-16 0-34-8-48c-6-6-14-6-20 0z"/>
      <path d="M8 -58c14 8 26 20 32 34l-8 4c-8-12-18-20-28-26z"/>
    </g>`;
  }

  SCENES[0] = () => {
    seed = 7;
    let stars = '';
    for (let i = 0; i < 90; i++) stars += `<circle cx="${rnd() * 1600}" cy="${rnd() * 420}" r="${0.6 + rnd() * 1.4}" fill="#fff" opacity="${0.25 + rnd() * 0.6}"/>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#05070d"/><stop offset=".55" stop-color="#0b1420"/><stop offset="1" stop-color="#132018"/>
    </linearGradient>
    <radialGradient id="glow" cx="800" cy="860" r="520" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ff9a3c" stop-opacity=".55"/><stop offset=".35" stop-color="#d4541c" stop-opacity=".22"/><stop offset="1" stop-color="#d4541c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="rimR" x1="0" x2="1"><stop offset=".45" stop-color="#07090c"/><stop offset="1" stop-color="#a8501f"/></linearGradient>
    <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#ff8a2a"/><stop offset="1" stop-color="#c2361a" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#sky)"/>
  ${stars}
  <circle cx="1240" cy="150" r="34" fill="#e8e2cf" opacity=".55"/>
  <g opacity=".9">${forest(40, 640, 180, 300, '#0d1913')}</g>
  <g>${forest(30, 720, 230, 380, '#08110c')}</g>
  <path d="M0 760Q400 720 800 750T1600 740V1000H0z" fill="#060a07"/>
  <rect width="1600" height="1000" fill="url(#glow)" class="glow"/>
  <g>${forest(9, 800, 380, 560, '#040705', -120, 420)}${forest(9, 800, 380, 560, '#040705', 1180, 1720)}</g>
  <path d="M0 840Q500 800 800 820T1600 830V1000H0z" fill="#030504"/>
  <ellipse cx="800" cy="872" rx="150" ry="26" fill="#ff8a3a" opacity=".16"/>
  ${sitter(640, 880, 1, 1)}${sitter(965, 880, 1.05, -1)}${sitter(880, 850, 0.72, -1)}
  <g class="fire" transform="translate(800 872)">
    <path d="M-46 4l88-18M-40-14l84 16" stroke="#2a1a10" stroke-width="10" stroke-linecap="round"/>
    <path class="f1" d="M0 0C-34-4-30-40-12-62C-14-40 0-36 2-56C10-38 28-30 22-12C18 0 10 2 0 0z" fill="url(#flame)"/>
    <path class="f2" d="M-4 0C-22-6-18-28-6-40C-4-26 6-24 8-34C16-20 18-8 10-2z" fill="#ffe3a0"/>
    <circle class="e1" cx="6" cy="-70" r="2" fill="#ffb15c"/><circle class="e2" cx="-10" cy="-60" r="1.6" fill="#ffb15c"/><circle class="e3" cx="14" cy="-54" r="1.4" fill="#ffd27a"/>
  </g>
</svg>`;
  };
}
