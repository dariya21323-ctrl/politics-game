// מסך הפתיחה: "הנאום" (דריה בחרה מסבב 3, 12.12.2026). מנהיג על מרפסת מול קהל ענק בלילה,
// עם זרקורים, שלטים ודגלים מומצאים. התחתית הכהה של הקהל מתחברת לשמי הלילה של מצב הטבע שמתחתיו.
window.INTRO3 = window.INTRO3 || {};
{
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const svg = (inner, defs) => `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;
  const stars = (n, h) => { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(rnd() * 1600).toFixed(0)}" cy="${(rnd() * h).toFixed(0)}" r="${(0.7 + rnd() * 1.2).toFixed(1)}" fill="#fff" opacity="${(0.2 + rnd() * 0.5).toFixed(2)}"/>`; return s; };

  // ---------- 1. הנאום: מנהיג על מרפסת מול קהל ענק ----------
  INTRO3.speech = () => {
    seed = 41;
    let wins = '';
    for (const x0 of [400, 960]) for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) wins += `<rect x="${x0 + 16 + k * 46}" y="${110 + r * 90}" width="22" height="50" rx="11" fill="#f4c878" opacity="${(0.35 + rnd() * 0.5).toFixed(2)}"/>`;
    let crowd = '';
    const rows = [[740, 0.75, '#2a2238'], [800, 0.9, '#1e1a2a'], [870, 1.05, '#16121e'], [950, 1.25, '#0c0a12']];
    rows.forEach(([y, s, c], ri) => {
      for (let x = -40; x < 1660; x += 34 * s + rnd() * 10) {
        const yy = y + rnd() * 16, raise = rnd() < 0.16;
        crowd += `<g transform="translate(${x.toFixed(0)} ${yy.toFixed(0)}) scale(${s})"><path d="M-20 60q0-46 20-46t20 46z" fill="${c}"/><circle cx="0" cy="0" r="12" fill="${c}"/>`;
        if (raise) crowd += `<g class="io-arm" style="animation-delay:${(-rnd() * 3).toFixed(1)}s"><path d="M10 24l14 -50" stroke="${c}" stroke-width="8" stroke-linecap="round"/></g>`;
        crowd += `</g>`;
        if (rnd() < 0.07) { const col = ['#c84a4a', '#4a7ac8', '#e8c050', '#4aa87a', '#f0ece0'][Math.floor(rnd() * 5)]; crowd += `<g transform="translate(${x.toFixed(0)} ${(yy - 20 * s).toFixed(0)}) scale(${s})"><g class="io-sway" style="animation-delay:${(-rnd() * 4).toFixed(1)}s"><path d="M0 40v-110" stroke="#3a2a1a" stroke-width="4"/>${rnd() < 0.5 ? `<path d="M2 -70h56v34h-56z" fill="${col}"/><path d="M2 -58h56v10h-56z" fill="#fff" opacity=".5"/>` : `<rect x="-36" y="-96" width="72" height="44" rx="4" fill="#f4efe2"/><path d="M-24 -82h48M-24 -70h34" stroke="${col}" stroke-width="6"/>`}</g></g>`; }
        if (rnd() < 0.04) crowd += `<circle class="pl-flash" style="animation-delay:${(-rnd() * 4).toFixed(1)}s;animation-duration:${(3 + rnd() * 4).toFixed(1)}s" cx="${x.toFixed(0)}" cy="${(yy - 10).toFixed(0)}" r="16" fill="#fff"/>`;
      }
    });
    const banner = (x) => `<g transform="translate(${x} 70)"><path d="M0 0h70v260l-35 -26l-35 26z" fill="#5a2a7a"/><path d="M0 0h70v260l-35 -26l-35 26z" fill="url(#ioFold)"/><path d="M10 0v240M60 0v240" stroke="#e8c070" stroke-width="3"/><circle cx="35" cy="90" r="18" fill="none" stroke="#e8c070" stroke-width="4"/></g>`;
    return svg(`
  <rect width="1600" height="1000" fill="url(#ioSky)"/>${stars(60, 300)}
  <g transform="translate(800 0) scale(.72) translate(-800 0)">
  <path d="M340 480V40h920v440z" fill="url(#ioStone)"/><path d="M320 40h960v-24h-960z" fill="#3a3444"/>
  ${wins}${banner(590)}${banner(940)}
  <path d="M700 380V150q100-60 200 0v230z" fill="url(#ioDoor)"/>
  <path d="M660 380h280v24h-280z" fill="#4a4456"/>${Array.from({ length: 11 }, (_, k) => `<rect x="${668 + k * 25}" y="404" width="10" height="44" fill="#4a4456"/>`).join('')}<path d="M650 448h300v18h-300z" fill="#3a3444"/>
  <g transform="translate(800 380)"><path d="M-16 0l-4 -80q20-10 40 0l-4 80z" fill="#0c0a10"/><circle cx="0" cy="-94" r="13" fill="#0c0a10"/>
    <g transform="translate(14 -72)"><g class="io-wave"><path d="M0 0l22 -46" stroke="#0c0a10" stroke-width="9" stroke-linecap="round"/></g></g><path d="M-14 -70l-14 40" stroke="#0c0a10" stroke-width="9" stroke-linecap="round"/>
    <path d="M-40 0v-56l10 -6" stroke="#2a2630" stroke-width="3" fill="none"/></g>
  </g>
  <g class="io-beamL"><path d="M120 1000L770 225L830 245L260 1000z" fill="url(#ioBeam)"/></g>
  <g class="io-beamR"><path d="M1480 1000L830 225L770 245L1340 1000z" fill="url(#ioBeam)"/></g>
  <path d="M-20 346H1620V1000H-20z" fill="url(#ioPlaza)"/>
  <ellipse cx="800" cy="720" rx="760" ry="200" fill="url(#ioGlow)"/>
  ${crowd}`, `
  <linearGradient id="ioSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0c1e"/><stop offset="1" stop-color="#2a2040"/></linearGradient>
  <linearGradient id="ioStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3444"/><stop offset="1" stop-color="#241e2c"/></linearGradient>
  <radialGradient id="ioDoor" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#ffe0a0"/><stop offset="1" stop-color="#c07a30"/></radialGradient>
  <linearGradient id="ioFold" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
  <linearGradient id="ioBeam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff2c8" stop-opacity="0"/><stop offset="1" stop-color="#fff2c8" stop-opacity=".22"/></linearGradient>
  <linearGradient id="ioPlaza" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2434"/><stop offset="1" stop-color="#08060c"/></linearGradient>
  <radialGradient id="ioGlow"><stop offset="0" stop-color="#f4c070" stop-opacity=".22"/><stop offset="1" stop-color="#f4c070" stop-opacity="0"/></radialGradient>`);
  };

}
window.INTRO = () => `<div class="intro-art">${INTRO3.speech()}<div class="intro-fade"></div></div>`;
