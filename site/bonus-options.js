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
