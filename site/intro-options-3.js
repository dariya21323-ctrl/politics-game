// טיוטות למסך הפתיחה, סבב 3: תמונה אחת חזקה שאומרת "פוליטיקה". הכול מצויר, בלי סמלים ודגלים אמיתיים.
window.INTRO3 = {};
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

  // ---------- 2. הקלפי: יד מכניסה פתק לקלפי, ומאחור תאי הצבעה ותור ----------
  INTRO3.ballot = () => {
    seed = 77;
    const booth = (x, c) => `<g transform="translate(${x} 330)"><path d="M0 0h170v300h-170z" fill="#e8e0cc"/><path d="M0 0h170v14h-170z" fill="#8a7a5a"/><g class="io-curtain"><path d="M8 14h154v250q-20 12-38 0q-20 12-38 0q-20 12-40 0q-20 12-38 0z" fill="${c}"/><path d="M40 14v250M80 14v250M120 14v250" stroke="#000" stroke-opacity=".12" stroke-width="6"/></g><path d="M4 300v40M166 300v40" stroke="#8a7a5a" stroke-width="6"/></g>`;
    let queue = '';
    for (let k = 0; k < 6; k++) { const x = 1080 + k * 70, s = 0.9 + k * 0.05, c = ['#4a5a7a', '#7a4a4a', '#4a7a5a', '#6a5a8a', '#8a6a3a', '#3a4a5a'][k]; queue += `<g transform="translate(${x} ${700 + k * 8}) scale(${s})"><path d="M-6 0l-4 -56h28l-4 56z" fill="#2a2a34"/><path d="M-14 -110q14-8 28 0l4 56h-36z" fill="${c}"/><circle cx="0" cy="-122" r="11" fill="#c8946a"/></g>`; }
    let bunting = '';
    for (let k = 0; k < 24; k++) { const x = k * 70, y = 70 + Math.sin(k * 0.45) * 18; bunting += `<g class="io-sway" style="animation-delay:${(-k * 0.3).toFixed(1)}s;animation-duration:3s"><path d="M${x} ${y}l30 0l-15 34z" fill="${['#c84a4a', '#f0ece0', '#4a7ac8', '#e8c050'][k % 4]}"/></g>`; }
    return svg(`
  <rect width="1600" height="1000" fill="url(#ibWall)"/>
  <path d="M0 60Q800 110 1600 60" stroke="#6a5a40" stroke-width="2" fill="none"/>${bunting}
  <rect x="1180" y="150" width="240" height="140" rx="6" fill="#f8f2e2" stroke="#c8b890" stroke-width="4"/><path d="M1210 190h180M1210 220h140M1210 250h160" stroke="#b8a888" stroke-width="8"/>
  ${booth(110, '#3a6aa8')}${booth(320, '#a83a3a')}${booth(1180, '#3a8a5a')}
  <path d="M-20 680H1620V1000H-20z" fill="url(#ibFloor)"/>
  ${queue}
  <ellipse cx="800" cy="980" rx="380" ry="40" fill="#000" opacity=".25"/>
  <g transform="translate(800 760)">
    <path d="M-250 0h500v240h-500z" fill="url(#ibBox)"/><path d="M-250 0h500v240h-500z" fill="none" stroke="#a8c0d8" stroke-width="4" opacity=".6"/>
    <path d="M-270 -30h540l-20 30h-500z" fill="#3a5a8a"/><path d="M-100 -20h200v10h-200z" fill="#0a1020"/>
    <rect x="-120" y="70" width="240" height="70" rx="8" fill="#f4efe2"/><text x="0" y="122" text-anchor="middle" font-family="Frank Ruhl Libre, serif" font-weight="900" font-size="48" fill="#2a4a7a">קלפי</text>
    <path d="M-230 20v200M230 20v200" stroke="#fff" stroke-opacity=".25" stroke-width="6"/>
  </g>
  <g class="io-drop"><g transform="translate(800 690)">
    <path d="M-58 -10h116v74h-116z" fill="#f4efe2" stroke="#c8c0a8" stroke-width="2" transform="rotate(-4)"/><path d="M-58 -10l58 40l58 -40" fill="none" stroke="#c8c0a8" stroke-width="2" transform="rotate(-4)"/>
    <path d="M30 -30q20 -10 40 4l70 -10l12 -60l-100 10q-30 6 -40 26z" fill="#d8a47a"/><path d="M20 -24q8-16 30-14l6 14q-16 2-26 10z" fill="#c8946a"/>
    <path d="M140 -36l12 -60l220 -30l20 80z" fill="#2a3a5a"/><path d="M134 -30l20 -70" stroke="#f4efe2" stroke-width="10"/></g></g>`, `
  <linearGradient id="ibWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2e6c8"/><stop offset="1" stop-color="#d8c8a0"/></linearGradient>
  <linearGradient id="ibFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b89a6a"/><stop offset="1" stop-color="#7a6040"/></linearGradient>
  <linearGradient id="ibBox" x1="0" x2="1"><stop offset="0" stop-color="#5a7ab0"/><stop offset=".6" stop-color="#3a5a8a"/><stop offset="1" stop-color="#243a60"/></linearGradient>`);
  };

  // ---------- 3. הכס הריק: אולם חשוך, כס עם כתר, קרן אור אחת ----------
  INTRO3.throne = () => {
    seed = 99;
    let cols = '';
    for (let k = 0; k < 4; k++) { const s = 1 - k * 0.18, w = 70 * s, xl = 60 + k * 150, xr = 1540 - k * 150 - w, top = 0, bot = 1000 - k * 90, op = (1 - k * 0.2).toFixed(2);
      cols += `<rect x="${xl}" y="${top}" width="${w}" height="${bot}" fill="url(#itCol)" opacity="${op}"/><rect x="${xr}" y="${top}" width="${w}" height="${bot}" fill="url(#itCol)" opacity="${op}"/>`;
      if (k < 3) cols += `<g opacity="${op}"><path d="M${xl + w / 2 - 34 * s} ${200 + k * 30}h${68 * s}v${300 * s}l${-34 * s} ${-24 * s}l${-34 * s} ${24 * s}z" fill="#7a1e2a"/><path d="M${xr + w / 2 - 34 * s} ${200 + k * 30}h${68 * s}v${300 * s}l${-34 * s} ${-24 * s}l${-34 * s} ${24 * s}z" fill="#7a1e2a"/></g>`; }
    let dust = '';
    for (let i = 0; i < 40; i++) dust += `<circle class="io-dust" style="animation-delay:${(-rnd() * 12).toFixed(1)}s;animation-duration:${(9 + rnd() * 8).toFixed(1)}s" cx="${(620 + rnd() * 360).toFixed(0)}" cy="${(300 + rnd() * 600).toFixed(0)}" r="${(1 + rnd() * 2).toFixed(1)}" fill="#fff4d0"/>`;
    return svg(`
  <rect width="1600" height="1000" fill="url(#itHall)"/>
  <path d="M700 0h200v110q-100-70-200 0z" fill="#f4e4b0" opacity=".85"/><path d="M800 0v110M700 50h200" stroke="#2a2030" stroke-width="6"/>
  <path class="io-ray" d="M700 60L900 60L1080 1000H520z" fill="url(#itRay)"/>
  ${cols}
  <path d="M-20 820H1620V1000H-20z" fill="url(#itFloor)"/>
  <path d="M700 820h200l140 180h-480z" fill="#7a1e2a"/><path d="M700 820h200l140 180h-480z" fill="url(#itRug)"/>
  <path d="M620 820h360v24h-360zM600 844h400v24h-400z" fill="#3a3040"/><path d="M620 820h360" stroke="#c8a050" stroke-width="2"/>
  <g transform="translate(800 820)">
    <path d="M-90 0v-150h180v150z" fill="url(#itGold)"/><path d="M-70 -150v-200q70-70 140 0v200z" fill="url(#itGold)"/>
    <path d="M-52 -150v-180q52-48 104 0v180z" fill="#8a1e2e"/><path d="M-52 -150v-180q52-48 104 0v180z" fill="url(#itRug)"/>
    <circle cx="0" cy="-372" r="16" fill="url(#itGold)"/><path d="M-8 -380l8 -18l8 18z" fill="#ffe8a0"/>
    <path d="M-110 -150h220v26h-220z" fill="#8a1e2e"/><path d="M-110 -124h220v6h-220z" fill="#c8a050"/>
    <path d="M-120 -150v-70h30v70zM90 -150v-70h30v70z" fill="url(#itGold)"/><circle cx="-105" cy="-226" r="14" fill="url(#itGold)"/><circle cx="105" cy="-226" r="14" fill="url(#itGold)"/>
    <g transform="translate(0 -150)"><path d="M-40 0l-6 -38l20 16l12 -28l14 28l14 -28l12 28l20 -16l-6 38z" fill="url(#itGold)"/><circle cx="-14" cy="-14" r="4" fill="#c8303a"/><circle cx="14" cy="-14" r="4" fill="#3a6ac8"/><circle cx="0" cy="-12" r="4" fill="#3ac86a"/></g>
  </g>
  ${dust}
  <rect width="1600" height="1000" fill="url(#itVig)"/>`, `
  <linearGradient id="itHall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140e18"/><stop offset="1" stop-color="#2a1e26"/></linearGradient>
  <linearGradient id="itRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c0" stop-opacity=".4"/><stop offset="1" stop-color="#fff0c0" stop-opacity=".06"/></linearGradient>
  <linearGradient id="itCol" x1="0" x2="1"><stop offset="0" stop-color="#3a3038"/><stop offset=".4" stop-color="#5a4a50"/><stop offset="1" stop-color="#1a1418"/></linearGradient>
  <linearGradient id="itFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2e34"/><stop offset="1" stop-color="#140e12"/></linearGradient>
  <linearGradient id="itRug" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
  <linearGradient id="itGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".45" stop-color="#d8a840"/><stop offset="1" stop-color="#7a5418"/></linearGradient>
  <radialGradient id="itVig" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>`);
  };
}
