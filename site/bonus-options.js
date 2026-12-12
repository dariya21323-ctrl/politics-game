// טיוטות נוספות לרקע הבונוס (השליט הקפיטליסטי), 12.12.2026. הכול מומצא: בלי סמלים, לוגואים או מקומות אמיתיים.
window.BONUS_OPTS = {};
{
  let seed = 3;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const svg = (inner, defs) => `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;
  const items = [['זהב־טק', '+3.2%', 1], ['פלוס בנק', '−1.4%', 0], ['מגה־קורפ', '+0.8%', 1], ['נפט־על', '+5.1%', 1], ['שוקו־נט', '−2.7%', 0], ['כוכב נדל״ן', '+1.9%', 1], ['דאטה־מקס', '−0.6%', 0], ['יהלום בע״מ', '+4.4%', 1]];
  const tick = (off, size) => items.map(([n, v, up], i) => `<text x="${off + i * 280 + 260}" y="0" font-family="Assistant, sans-serif" font-weight="800" font-size="${size}" fill="#fff6e0" text-anchor="start">${n} <tspan fill="${up ? '#5aff9a' : '#ff6a6a'}">${up ? '▲' : '▼'} ${v}</tspan></text>`).join('');

  // ---------- א. אולם הבורסה ----------
  BONUS_OPTS.floor = () => {
    seed = 17;
    let cells = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const up = rnd() < 0.6; cells += `<g class="${rnd() < 0.4 ? 'bx-blink' : ''}" style="animation-delay:${(-rnd() * 6).toFixed(1)}s"><rect x="${1010 + c * 70}" y="${150 + r * 44}" width="64" height="38" fill="${up ? '#0e3a24' : '#3a0e14'}"/><text x="${1042 + c * 70}" y="${176 + r * 44}" text-anchor="middle" font-family="Assistant, sans-serif" font-weight="800" font-size="18" fill="${up ? '#5aff9a' : '#ff6a6a'}">${up ? '+' : '−'}${(rnd() * 9).toFixed(1)}</text></g>`; }
    const chart = 'M0 230L40 200L80 214L120 170L160 186L200 130L240 150L280 96L320 118L360 60L400 84L440 30';
    let traders = '';
    const jackets = ['#e8c040', '#3a7ad8', '#d84a4a', '#4ab07a', '#e87a30', '#8a5ad8', '#f0ece0'];
    [[700, 0.8], [780, 0.95], [880, 1.15]].forEach(([y, s], ri) => {
      for (let x = -30 + ri * 20; x < 1640; x += 70 * s + rnd() * 30) {
        const j = jackets[Math.floor(rnd() * jackets.length)], arm = rnd() < 0.5, yy = y + rnd() * 20;
        traders += `<g transform="translate(${x.toFixed(0)} ${yy.toFixed(0)}) scale(${s})"><path d="M-7 0l-3 70h8l3-70zM1 0l3 70h8l-3-70z" fill="#1e2230"/><path d="M-18 -60q18-10 36 0l4 62h-44z" fill="${j}"/><path d="M-4 -62l4 20l4 -20z" fill="#fff"/><circle cx="0" cy="-74" r="13" fill="${['#e8b890', '#c8946a', '#8a5a3a', '#f0c8a0'][Math.floor(rnd() * 4)]}"/>`;
        if (arm) traders += `<g transform="translate(12 -52)"><g class="bx-wave" style="animation-delay:${(-rnd() * 2).toFixed(1)}s"><path d="M0 0l16 -44" stroke="${j}" stroke-width="9" stroke-linecap="round"/><rect x="8" y="-66" width="20" height="26" fill="#fffaf0" transform="rotate(10 18 -53)"/></g></g>`;
        else traders += `<path d="M10 -50l10 -18" stroke="${j}" stroke-width="9" stroke-linecap="round"/><rect x="14" y="-84" width="9" height="16" rx="2" fill="#14141a"/>`;
        traders += `</g>`;
      }
    });
    let papers = '';
    for (let i = 0; i < 26; i++) papers += `<g transform="translate(${(rnd() * 1600).toFixed(0)} -40)"><g class="bx-paper" style="animation-delay:${(-rnd() * 14).toFixed(1)}s;animation-duration:${(10 + rnd() * 8).toFixed(1)}s"><rect x="-9" y="-12" width="18" height="24" fill="#fffaf0" opacity=".9"/></g></g>`;
    let pods = '';
    for (const x of [260, 800, 1340]) pods += `<g transform="translate(${x} 700)"><path d="M-70 0v-90h140v90z" fill="#2a2e3a"/><path d="M-80 -90h160v-14h-160z" fill="#3a3e4c"/>${[-52, -6, 40].map(dx => `<rect x="${dx}" y="-150" width="40" height="44" fill="#0a1a14" stroke="#5a6070" stroke-width="3"/><path d="M${dx + 4} -114l10 -10l8 4l14 -20" stroke="#5aff9a" stroke-width="3" fill="none"/>`).join('')}</g>`;
    let cols = '';
    for (let k = 0; k < 9; k++) cols += `<rect x="${40 + k * 190}" y="0" width="34" height="96" fill="url(#bxCol)"/>`;
    return svg(`
  <rect width="1600" height="1000" fill="url(#bxHall)"/>
  <path d="M0 0h1600v100h-1600z" fill="#3a2c22"/>${cols}<path d="M0 96h1600v18h-1600z" fill="#c8a050"/>
  ${Array.from({ length: 12 }, (_, k) => `<circle cx="${70 + k * 135}" cy="136" r="7" fill="#ffe8a8" opacity=".8"/>`).join('')}
  <rect x="140" y="130" width="1320" height="340" rx="8" fill="#060a10" stroke="#2a3040" stroke-width="8"/>
  <g transform="translate(180 170)"><path d="M0 240H760M0 180H760M0 120H760M0 60H760" stroke="#5aff9a" stroke-opacity=".12"/><g transform="scale(1.7 1)"><path class="kp-chart" d="${chart}" stroke="#5aff9a" stroke-width="4" fill="none" stroke-linejoin="round" style="stroke-dasharray:600"/></g>
    <text x="760" y="-8" text-anchor="start" font-family="Assistant, sans-serif" font-weight="800" font-size="22" fill="#5aff9a">מדד הכסף ▲ 12.4%</text></g>
  ${cells}
  <rect x="140" y="414" width="1320" height="46" fill="#000"/><clipPath id="bxTick"><rect x="140" y="414" width="1320" height="46"/></clipPath>
  <g clip-path="url(#bxTick)"><g transform="translate(140 447)"><g class="kp-tick">${tick(0, 28)}${tick(-2240, 28)}</g></g></g>
  <path d="M0 560h1600v30h-1600z" fill="#5a4030"/>${Array.from({ length: 40 }, (_, k) => `<rect x="${k * 40 + 6}" y="530" width="8" height="30" fill="#7a5a40"/>`).join('')}<path d="M0 526h1600v6h-1600z" fill="#c8a050"/>
  <g transform="translate(800 568)"><path d="M-70 0h140v-40h-140z" fill="#3a2a1e"/><g transform="translate(0 -46)"><g class="bx-bell"><path d="M0 -10v-16" stroke="#8a6a2a" stroke-width="4"/><path d="M-24 0q0-34 24-34t24 34z" fill="url(#bxGold)"/><circle cx="0" cy="4" r="5" fill="#8a6a2a"/></g></g>
    <g transform="translate(46 -40)"><path d="M-8 0l-3 40h8zM2 0l3 40h8z" fill="#14141a"/><path d="M-14 -50q14-8 28 0l2 50h-32z" fill="#14141a"/><circle cx="0" cy="-62" r="10" fill="#e8b890"/><path d="M-10 -42l-26 -16" stroke="#14141a" stroke-width="7" stroke-linecap="round"/></g></g>
  <path d="M-20 590H1620V1000H-20z" fill="url(#bxFloorG)"/>
  <ellipse cx="800" cy="760" rx="800" ry="140" fill="#5aff9a" opacity=".05"/>
  ${pods}${traders}${papers}`, `
  <linearGradient id="bxHall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2420"/><stop offset="1" stop-color="#14100e"/></linearGradient>
  <linearGradient id="bxCol" x1="0" x2="1"><stop offset="0" stop-color="#e8d8b0"/><stop offset="1" stop-color="#8a7a5a"/></linearGradient>
  <linearGradient id="bxGold" x1="0" x2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#e8b840"/><stop offset="1" stop-color="#8a6018"/></linearGradient>
  <linearGradient id="bxFloorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3430"/><stop offset="1" stop-color="#14100e"/></linearGradient>`);
  };

  // ---------- ב. חדר הישיבות בראש המגדל ----------
  BONUS_OPTS.board = () => {
    seed = 29;
    let city = '';
    for (let i = 0; i < 70; i++) { const x = rnd() * 1600, w = 20 + rnd() * 50, h = 20 + rnd() * 90, y = 560 + rnd() * 80; city += `<rect x="${x.toFixed(0)}" y="${(y - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${['#8a9ab8', '#7a8aa8', '#9aaac4'][i % 3]}" opacity=".85"/>`; }
    let lights = '';
    for (let i = 0; i < 160; i++) lights += `<rect x="${(rnd() * 1600).toFixed(0)}" y="${(470 + rnd() * 160).toFixed(0)}" width="3" height="3" fill="#ffe8a8" opacity="${(0.4 + rnd() * 0.5).toFixed(2)}"/>`;
    const dwarf = `<g transform="translate(885 600) scale(.75)"><path d="M-46 0v-34h92v34z" fill="#f0ece0"/><path d="M-22 -34q22-40 44 0z" fill="#7ab8a4"/><path d="M0 -54v-14" stroke="#d0cabe" stroke-width="3"/></g>`;
    const chair = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})"><path d="M-30 0v-110q0-14 14-14h32q14 0 14 14v110z" fill="#1a1416"/><path d="M-36 0h72v14h-72z" fill="#241c1e"/></g>`;
    const exec = (x, y, s, flip, suit) => `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})"><path d="M-18 0q0-60 18-66q18 6 18 66z" fill="${suit}"/><circle cx="0" cy="-80" r="14" fill="#c8946a"/><path d="M-4 -64l4 16l4 -16z" fill="#a02a2a"/></g>`;
    let side = '';
    for (let k = 0; k < 4; k++) {
      const t = k / 3, yL = 640 + t * 220, s = 0.75 + t * 0.55;
      const xl = 640 - t * 380 - 40 * s, xr = 960 + t * 380 + 40 * s;
      side += chair(xl, yL, s, 1) + exec(xl, yL - 10 * s, s, 1, ['#1e2230', '#2a2430', '#20282a', '#2e2a26'][k]) + chair(xr, yL, s, -1) + exec(xr, yL - 10 * s, s, -1, ['#2a2430', '#1e2230', '#2e2a26', '#20282a'][k]);
    }
    let glasses = '';
    for (let k = 0; k < 4; k++) { const t = k / 3, s = 0.7 + t * 0.6; glasses += `<g transform="translate(${660 - t * 300} ${650 + t * 230}) scale(${s})"><path d="M-6 0h12l-2 -24h-8z" fill="#cfe8f4" opacity=".7"/></g><g transform="translate(${940 + t * 300} ${650 + t * 230}) scale(${s})"><path d="M-6 0h12l-2 -24h-8z" fill="#cfe8f4" opacity=".7"/></g>`; }
    return svg(`
  <rect width="1600" height="1000" fill="url(#bbSky)"/>
  <g class="ks-cloud" opacity=".85"><ellipse cx="300" cy="420" rx="220" ry="34" fill="#ffd8c0"/><ellipse cx="1280" cy="380" rx="260" ry="38" fill="#ffc8b0"/><ellipse cx="820" cy="470" rx="180" ry="26" fill="#ffe0c8"/></g>
  <path d="M-20 500Q800 470 1620 500V800H-20z" fill="#6a7a98" opacity=".6"/>
  ${city}${lights}${dwarf}
  <path d="M-20 780H1620V1000H-20z" fill="#5a6a88"/>
  <rect width="1600" height="1000" fill="url(#bbHaze)"/>
  <g fill="#14100e"><path d="M0 0h1600v70h-1600z"/><path d="M0 0h90v1000h-90zM1510 0h90v1000h-90z"/>${[400, 800, 1200].map(x => `<rect x="${x - 10}" y="0" width="20" height="640"/>`).join('')}<path d="M0 630h1600v14h-1600z"/></g>
  <path d="M600 90h400v70h-400z" fill="#1e1812"/><text x="800" y="138" text-anchor="middle" font-family="Frank Ruhl Libre, serif" font-weight="900" font-size="40" fill="url(#bbGold)">מגה־קורפ</text>
  <path d="M-20 640H1620V1000H-20z" fill="url(#bbCarpet)"/>
  <path d="M700 640L900 640L1360 1000H240z" fill="url(#bbTable)"/><path d="M700 640L900 640L1360 1000H240z" fill="none" stroke="#c8a050" stroke-width="3" opacity=".6"/>
  <path d="M760 690h80M720 760h160M660 860h280" stroke="#fff" stroke-opacity=".06" stroke-width="18"/>
  ${side}${glasses}
  <g transform="translate(800 640)"><path d="M-8 0l-3 -50h22l-3 50z" fill="#0c0a0c"/><path d="M-20 -50q20-10 40 0l4 -70q-24-16 -48 0z" fill="#0c0a0c"/><circle cx="0" cy="-136" r="15" fill="#c8946a"/><path d="M-12 -150q12-10 24 0" stroke="#d8d0c8" stroke-width="6" fill="none"/>
    <g transform="translate(18 -110)"><g class="io-wave"><path d="M0 0l40 -30" stroke="#0c0a0c" stroke-width="10" stroke-linecap="round"/></g></g></g>
  <g transform="translate(800 880)"><rect x="-70" y="-14" width="140" height="10" rx="3" fill="#f4efe2"/><path d="M40 -10l50 -6" stroke="#ffd86a" stroke-width="4"/><circle cx="-40" cy="-30" r="22" fill="url(#bbGold)" opacity=".9"/></g>
  <rect width="1600" height="1000" fill="url(#bbVig)"/>`, `
  <linearGradient id="bbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a5a"/><stop offset=".45" stop-color="#e07a6a"/><stop offset=".7" stop-color="#ffc890"/></linearGradient>
  <linearGradient id="bbHaze" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#ffc890" stop-opacity="0"/><stop offset=".8" stop-color="#ffc890" stop-opacity=".25"/></linearGradient>
  <linearGradient id="bbCarpet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1e22"/><stop offset="1" stop-color="#1a0c0e"/></linearGradient>
  <linearGradient id="bbTable" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3420"/><stop offset="1" stop-color="#2a1608"/></linearGradient>
  <linearGradient id="bbGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#e8b840"/><stop offset="1" stop-color="#8a6018"/></linearGradient>
  <radialGradient id="bbVig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>`);
  };
}

// ---------- סבב 2 של אפשרויות לבונוס: ג. מפעיל הבובות, ד. עיר המטבעות, ה. היאכטה ----------
{
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const svg = (inner, defs) => `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;
  const gold = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#e8b840"/><stop offset="1" stop-color="#8a6018"/></linearGradient>`;

  // ג. מפעיל הבובות
  BONUS_OPTS.puppet = () => {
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

  // ד. עיר המטבעות
  BONUS_OPTS.coins = () => {
    seed = 61;
    const stack = (x, w, n, base) => {
      let s = '';
      for (let i = 0; i < n; i++) { const y = base - i * 22, dx = (rnd() - 0.5) * 8; s += `<ellipse cx="${x + dx}" cy="${y + 10}" rx="${w}" ry="${w * 0.26}" fill="#8a6018"/><path d="M${x + dx - w} ${y}v10a${w} ${w * 0.26} 0 0 0 ${2 * w} 0v-10z" fill="url(#bcEdge)"/><ellipse cx="${x + dx}" cy="${y}" rx="${w}" ry="${w * 0.26}" fill="url(#bcFace)"/>`; }
      const top = base - (n - 1) * 22;
      s += `<ellipse cx="${x}" cy="${top}" rx="${w * 0.6}" ry="${w * 0.15}" fill="none" stroke="#a07820" stroke-width="2"/>`;
      return { s, top };
    };
    let city = '';
    const stacks = [[120, 70, 22], [300, 90, 30], [500, 60, 18], [1100, 60, 20], [1290, 90, 32], [1480, 70, 24], [800, 120, 36]];
    const tops = [];
    for (const [x, w, n] of stacks) { const r = stack(x, w, n, 860); city += r.s; tops.push([x, w, r.top]); }
    let ladders = '';
    for (const [x, w, top] of [tops[1], tops[6], tops[4]]) {
      const lx = x + w * 0.7, ly = 860;
      ladders += `<g><path d="M${lx} ${ly}L${lx + 30} ${top}M${lx + 24} ${ly}L${lx + 54} ${top}" stroke="#6a4a2a" stroke-width="4"/>${Array.from({ length: Math.floor((ly - top) / 26) }, (_, k) => { const t = k * 26 / (ly - top); return `<path d="M${lx + 30 * t} ${ly - k * 26}h24" stroke="#6a4a2a" stroke-width="3"/>`; }).join('')}
        <g class="bc-climb" style="--h:${ly - top - 40}px;animation-delay:${(-rnd() * 10).toFixed(1)}s"><g transform="translate(${lx + 14} ${ly})"><path d="M-6 -30l-4 30h6l4-30zM0 -30l4 30h6l-4-30z" fill="#2a2a34"/><path d="M-10 -66q10-6 20 0l2 36h-24z" fill="${['#4a7ac8', '#c84a4a', '#4aa87a'][Math.floor(rnd() * 3)]}"/><circle cx="0" cy="-76" r="8" fill="#c8946a"/><path d="M-8 -60l-6 -16M8 -60l6 -16" stroke="#c8946a" stroke-width="4" stroke-linecap="round"/></g></g></g>`;
    }
    let rain = '';
    for (let i = 0; i < 30; i++) rain += `<g transform="translate(${(rnd() * 1600).toFixed(0)} -30)"><g class="bc-rain" style="animation-delay:${(-rnd() * 12).toFixed(1)}s;animation-duration:${(8 + rnd() * 6).toFixed(1)}s"><ellipse rx="12" ry="12" fill="url(#bcFace)" stroke="#a07820" stroke-width="2"/></g></g>`;
    let crowd = '';
    for (let i = 0; i < 16; i++) { const x = 40 + i * 100 + rnd() * 30; if (Math.abs(x - 800) < 160) continue; crowd += `<g transform="translate(${x.toFixed(0)} ${(930 + rnd() * 30).toFixed(0)})"><path d="M-6 0l-4 -40h24l-4 40z" fill="#2a2a34"/><path d="M-12 -84q12-6 24 0l2 44h-28z" fill="${['#5a6a7a', '#7a6a5a', '#6a5a6a'][i % 3]}"/><circle cx="0" cy="-94" r="9" fill="#c8946a"/><path d="M8 -80l14 -20" stroke="#c8946a" stroke-width="4" stroke-linecap="round"/></g>`; }
    return svg(`
  <rect width="1600" height="1000" fill="url(#bcSky)"/>
  <circle cx="800" cy="200" r="260" fill="url(#bcSun)"/>
  ${rain}
  <path d="M-20 860H1620V1000H-20z" fill="url(#bcGround)"/>
  <g transform="translate(990 864) scale(.6)"><path d="M-46 0v-34h92v34z" fill="#e8e2d6"/><path d="M-22 -34q22-40 44 0z" fill="#7ab8a4"/><path d="M0 -54v-14" stroke="#d0cabe" stroke-width="3"/></g>
  <path d="M890 880h240" stroke="#000" stroke-opacity=".25" stroke-width="40"/>
  ${city}${ladders}${crowd}`, `
  <linearGradient id="bcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a8ab8"/><stop offset=".6" stop-color="#bfe0e8"/><stop offset="1" stop-color="#ffeec0"/></linearGradient>
  <radialGradient id="bcSun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#fff0b0" stop-opacity=".7"/><stop offset="1" stop-color="#fff0b0" stop-opacity="0"/></radialGradient>
  <linearGradient id="bcFace" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4b8"/><stop offset=".5" stop-color="#f0c450"/><stop offset="1" stop-color="#c89028"/></linearGradient>
  <linearGradient id="bcEdge" x1="0" x2="1"><stop offset="0" stop-color="#c89028"/><stop offset=".4" stop-color="#f0c450"/><stop offset="1" stop-color="#8a6018"/></linearGradient>
  <linearGradient id="bcGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c8a0"/><stop offset="1" stop-color="#9a8860"/></linearGradient>`);
  };

  // ה. היאכטה
  BONUS_OPTS.yacht = () => {
    seed = 83;
    let towers = '';
    for (const [x, w, h] of [[40, 90, 360], [150, 70, 460], [240, 110, 300], [380, 80, 420], [1120, 90, 400], [1230, 80, 500], [1330, 110, 340], [1460, 90, 440]]) towers += `<rect x="${x}" y="${560 - h}" width="${w}" height="${h}" fill="url(#byTower)"/><path d="M${x} ${560 - h + 40}L${x + w} ${560 - h}v40L${x} ${560 - h + 80}z" fill="#fff" opacity=".15"/>`;
    let guests = '';
    for (let k = 0; k < 9; k++) { const x = 560 + k * 52, c = ['#e84a7a', '#f4efe2', '#2a2a34', '#e8c040', '#4a7ac8'][k % 5]; guests += `<g transform="translate(${x} 486)"><path d="M-10 0l-2 -46h24l-2 46z" fill="${c}"/><circle cx="0" cy="-56" r="8" fill="#c8946a"/>${k % 2 ? `<path d="M8 -40l12 -12" stroke="#c8946a" stroke-width="3"/><path d="M18 -62l4 10h-8z" fill="#f4e0a0"/>` : ''}</g>`; }
    let workers = '';
    for (let k = 0; k < 5; k++) workers += `<g transform="translate(${180 + k * 280} 900)"><g class="${k % 2 ? 'ct-walkR' : 'ct-walkL'}" style="animation-duration:${36 + k * 5}s;animation-delay:${-k * 7}s"><g class="tb-step"><path d="M-6 -52l-5 52h8l5-52z" fill="#2a3a5a"/></g><g class="tb-step tb-alt"><path d="M0 -52l5 52h8l-5-52z" fill="#2a3a5a"/></g><path d="M-14 -108q14-8 28 0l4 58h-36z" fill="#e87a20"/><circle cx="0" cy="-120" r="11" fill="#9a6a48"/><rect x="-24" y="-170" width="48" height="40" fill="#a87a4a" stroke="#6a4a2a" stroke-width="3"/><path d="M-14 -104l-8 -26M14 -104l8 -26" stroke="#9a6a48" stroke-width="6" stroke-linecap="round"/></g></g>`;
    let waves = '';
    for (let k = 0; k < 8; k++) waves += `<path class="by-wave" style="animation-delay:${-k * 0.7}s" d="M${-200 + (k % 4) * 60} ${600 + k * 26}q40 -8 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/>`;
    return svg(`
  <rect width="1600" height="1000" fill="url(#bySky)"/>
  <circle cx="1240" cy="190" r="70" fill="#fff6d8"/><circle cx="1240" cy="190" r="200" fill="url(#byGlow)"/>
  ${towers}
  <path d="M-20 560H1620V820H-20z" fill="url(#bySea)"/>${waves}
  <g transform="translate(330 600)"><g class="pl-bob" style="animation-duration:3s"><path d="M0 0h110l-16 22h-80z" fill="#f4efe2"/><path d="M50 0v-90l40 80z" fill="#fff"/></g></g>
  <g class="by-bob"><g transform="translate(800 600)">
    <path d="M-380 0h760l-60 70h-620z" fill="url(#byHull)"/><path d="M-370 14h740" stroke="#1e2a3a" stroke-width="6"/>
    <path d="M-300 0v-60h540l50 60z" fill="#f8f8fa"/><path d="M-280 -46h480" stroke="#2a3a4a" stroke-width="16"/>
    <path d="M-220 -60v-60h360l40 60z" fill="#f0f0f4"/><path d="M-200 -100h300" stroke="#2a3a4a" stroke-width="14"/>
    <path d="M-140 -120v-40h200l30 40z" fill="#e8e8ee"/><path d="M-30 -160v-50" stroke="#c8ccd0" stroke-width="4"/><path d="M-28 -210h30v18h-30z" fill="#e8c040"/>
    <ellipse cx="300" cy="-4" rx="60" ry="8" fill="#c8ccd0"/><g transform="translate(300 -14)"><path d="M-40 0q0-24 30-24h14q24 0 26 24z" fill="#14161e"/><path d="M-40 -8h-50l-4 -8h8l6 4h40z" fill="#14161e"/><path d="M-20 -30h60" stroke="#14161e" stroke-width="3"/></g>
  </g></g>
  <g transform="translate(-50 54)">${guests}</g>
  <path d="M-20 820H1620V1000H-20z" fill="url(#byDock)"/>${Array.from({ length: 34 }, (_, k) => `<path d="M${k * 50} 820v180" stroke="#5a3a1e" stroke-opacity=".35" stroke-width="3"/>`).join('')}<path d="M-20 820H1620" stroke="#3a2410" stroke-width="6"/>
  ${[100, 1480].map(x => `<g transform="translate(${x} 900)"><rect x="-40" y="-60" width="80" height="60" fill="#a87a4a" stroke="#6a4a2a" stroke-width="3"/><rect x="-30" y="-110" width="60" height="50" fill="#9a6a3a" stroke="#6a4a2a" stroke-width="3"/></g>`).join('')}
  ${workers}`, `
  <linearGradient id="bySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a9ad0"/><stop offset=".5" stop-color="#9ad0e8"/><stop offset=".56" stop-color="#e8f4f0"/></linearGradient>
  <radialGradient id="byGlow"><stop offset="0" stop-color="#fff6d8" stop-opacity=".5"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>
  <linearGradient id="byTower" x1="0" x2="1"><stop offset="0" stop-color="#bfe0ec"/><stop offset="1" stop-color="#6a98b0"/></linearGradient>
  <linearGradient id="bySea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ab0c8"/><stop offset="1" stop-color="#1a6a8a"/></linearGradient>
  <linearGradient id="byHull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c8d0dc"/></linearGradient>
  <linearGradient id="byDock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a3a"/><stop offset="1" stop-color="#5a3a1e"/></linearGradient>`);
  };
}
