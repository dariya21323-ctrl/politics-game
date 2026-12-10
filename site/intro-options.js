// טיוטות לחלופות של מסך הפתיחה: א (פנורמה), ג (נייר קרוע), ד (פירמידה).
// כל אחת מחזירה SVG בגודל 1600×1000, שהחלק התחתון שלו מחשיך לכוכבים (#04060b).
window.INTRO_OPTIONS = {};
{
  const mk = s0 => { let seed = s0; return () => (seed = (seed * 16807) % 2147483647) / 2147483647; };
  const G = '#d9a84e';
  const starsFade = (rnd, from = 720) => {
    let st = '';
    for (let i = 0; i < 80; i++) st += `<circle cx="${rnd() * 1600}" cy="${from + rnd() * (1000 - from)}" r="${0.6 + rnd() * 1.3}" fill="#fff" opacity="${0.2 + rnd() * 0.55}"/>`;
    return `<rect width="1600" height="1000" fill="url(#fade)"/>${st}`;
  };
  const defs = extra => `<defs>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#04060b" stop-opacity="0"/><stop offset=".74" stop-color="#04060b" stop-opacity=".97"/><stop offset="1" stop-color="#04060b"/></linearGradient>
    <radialGradient id="center" cx="800" cy="430" r="440" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#04060b" stop-opacity=".7"/><stop offset="1" stop-color="#04060b" stop-opacity="0"/></radialGradient>${extra}</defs>`;
  const person = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><circle cy="-62" r="9"/><path d="M-11-50h22l4 34h-6l-2 16h-14l-2-16h-6z"/></g>`;
  const svg = body => `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;

  // ---------- א. פנורמה אחת רציפה: כפר, טירה, פרלמנט, בטון, גורדי שחקים ----------
  INTRO_OPTIONS.a = () => {
    const rnd = mk(5);
    const win = (x, y, w, h, n, m, on = 0.5, c = '#f2c46b') => { let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (rnd() < on) s += `<rect x="${x + i * w / n + 3}" y="${y + j * h / m + 3}" width="${w / n - 6}" height="${h / m - 7}" fill="${c}" opacity="${0.5 + rnd() * 0.5}"/>`; return s; };
    let city = '';
    // כפר
    for (const [x, y] of [[60, 600], [160, 590], [250, 605]]) city += `<path d="M${x - 45} ${y}l45-55 45 55z" fill="#1d140b"/><rect x="${x - 34}" y="${y}" width="68" height="60" fill="#2a1d10"/><rect x="${x - 7}" y="${y + 24}" width="14" height="36" fill="#f2a64a" opacity=".7"/><path d="M${x + 18} ${y - 36}q-12-30 6-60q12-20 0-48" stroke="#8a8170" stroke-opacity=".3" stroke-width="7" fill="none"/>`;
    // טירה
    city += `<path d="M330 660V470h40v-30h20v30h30v-30h20v30h40v190z" fill="#22232b"/><path d="M380 660V380h70v280z" fill="#1b1c23"/><path d="M372 380h86l-43-60z" fill="#2c1b22"/><path d="M414 320v-40" stroke="${G}" stroke-width="3"/><path d="M415 282h26v14h-26z" fill="${G}"/>${win(392, 410, 46, 120, 2, 3, 0.6)}<path d="M500 660V500h150v160z" fill="#22232b"/><path d="M500 500h150" stroke="#2f303a" stroke-width="10" stroke-dasharray="18 12"/>`;
    // פרלמנט
    city += `<path d="M720 520a110 90 0 0 1 220 0z" fill="#183448"/><rect x="690" y="518" width="280" height="14" fill="#1f4158"/>${[705, 755, 805, 855, 905].map(c => `<rect x="${c}" y="536" width="22" height="104" fill="#183448"/>`).join('')}<rect x="670" y="640" width="320" height="22" fill="#10283a"/><path d="M830 430v-40" stroke="${G}" stroke-width="3"/><path d="M831 392h26v14h-26z" fill="${G}"/>`;
    // דיקטטורה: בטון וכרזות
    city += `<rect x="1030" y="420" width="170" height="240" fill="#26272a"/>${win(1040, 440, 150, 200, 5, 6, 0.25, '#b9b2a3')}<rect x="1060" y="440" width="34" height="150" fill="#5b1714"/><rect x="1136" y="440" width="34" height="150" fill="#5b1714"/><circle cx="1077" cy="480" r="10" fill="none" stroke="${G}" stroke-width="2.5"/><circle cx="1153" cy="480" r="10" fill="none" stroke="${G}" stroke-width="2.5"/>`;
    // גורדי שחקים וניאון
    for (const [x, w, h, c] of [[1240, 80, 420, '#ff4fd8'], [1330, 110, 520, '#4fd2ff'], [1450, 90, 380, '#c18bff'], [1550, 100, 470, '#4fd2ff']]) city += `<rect x="${x}" y="${660 - h}" width="${w}" height="${h}" fill="#151a2e"/>${win(x + 4, 680 - h, w - 8, h - 40, 4, Math.floor(h / 26), 0.45, c)}`;
    let crowd = ''; for (let i = 0; i < 90; i++) crowd += person(rnd() * 1640 - 20, 700 + rnd() * 40, 0.9 + rnd() * 0.5, '#07090d');
    return svg(`${defs(`<linearGradient id="dusk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a1f12"/><stop offset=".35" stop-color="#2a2233"/><stop offset=".6" stop-color="#1a3247"/><stop offset="1" stop-color="#231048"/></linearGradient>
      <linearGradient id="skyv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04060b" stop-opacity=".9"/><stop offset=".7" stop-color="#04060b" stop-opacity="0"/></linearGradient>`)}
      <rect width="1600" height="1000" fill="url(#dusk)"/><rect width="1600" height="700" fill="url(#skyv)"/>
      ${city}<rect y="660" width="1600" height="340" fill="#0a0c12"/>${crowd}
      <rect width="1600" height="1000" fill="url(#center)"/>${starsFade(rnd, 760)}`);
  };

  // ---------- ג. קולאז' נייר קרוע ----------
  INTRO_OPTIONS.c = () => {
    const rnd = mk(23);
    const torn = (x, y, w, h, j = 7) => {   // מלבן עם קצוות קרועים
      const pts = []; const st = 18;
      for (let t = 0; t <= w; t += st) pts.push([x + t, y + (rnd() - 0.5) * j]);
      for (let t = 0; t <= h; t += st) pts.push([x + w + (rnd() - 0.5) * j, y + t]);
      for (let t = w; t >= 0; t -= st) pts.push([x + t, y + h + (rnd() - 0.5) * j]);
      for (let t = h; t >= 0; t -= st) pts.push([x + (rnd() - 0.5) * j, y + t]);
      return pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
    };
    const piece = (x, y, w, h, rot, fill, inner) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" filter="url(#sh)"><polygon points="${torn(x, y, w, h)}" fill="${fill}"/>${inner}</g>`;
    const lines = (x, y, w, n, gap, c = '#6b5d45') => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${w * (0.7 + rnd() * 0.3)}" height="5" fill="${c}" opacity=".55"/>`).join('');
    let crowd = ''; for (let i = 0; i < 26; i++) crowd += person(980 + rnd() * 380, 540 + rnd() * 30, 0.9 + rnd() * 0.4, '#3b2a18');
    const map = `<path d="M90 470q60-40 120-10t110 30 90-40" stroke="#8b6f45" stroke-width="4" fill="none"/><path d="M110 560q80-30 160 0t140-20" stroke="#8b6f45" stroke-width="3" fill="none" stroke-dasharray="10 8"/><circle cx="260" cy="520" r="8" fill="#9e2b22"/>`;
    return svg(`${defs('<filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#000" flood-opacity=".6"/></filter>')}
      <rect width="1600" height="1000" fill="#151311"/>
      ${piece(40, 380, 470, 300, -4, '#c9b48b', map)}
      ${piece(-20, 20, 420, 330, 3, '#e8e0cc', `<rect x="20" y="50" width="360" height="40" fill="#1b1b1b"/>${lines(20, 110, 170, 8, 24)}${lines(210, 110, 170, 8, 24)}`)}
      ${piece(380, -30, 360, 420, -2, '#9e2b22', `<circle cx="560" cy="150" r="70" fill="#5e1712"/><path d="M500 330q60-120 120 0z" fill="#5e1712"/><rect x="420" y="20" width="280" height="36" fill="#e8e0cc"/>`)}
      ${piece(720, 10, 330, 250, 4, '#efe9dc', `<rect x="760" y="50" width="250" height="16" fill="#9a9384"/>${[0, 1, 2].map(i => `<rect x="${770 + i * 80}" y="${100}" width="50" height="40" fill="none" stroke="#1b1b1b" stroke-width="4"/><path d="M${780 + i * 80} 118l12 12 22-26" stroke="${i === 1 ? '#1b3e8a' : 'none'}" stroke-width="7" fill="none"/>`).join('')}${lines(770, 170, 220, 3, 22, '#9a9384')}`)}
      ${piece(1060, -20, 560, 330, -3, '#ddd3bd', `<rect x="1090" y="20" width="500" height="54" fill="#1b1b1b"/>${lines(1090, 100, 150, 7, 26)}${lines(1260, 100, 150, 7, 26)}${lines(1430, 100, 150, 7, 26)}`)}
      ${piece(950, 330, 440, 290, 2.5, '#b99a6b', `<rect x="975" y="355" width="390" height="240" fill="#6e5333"/>${crowd}`)}
      ${piece(560, 360, 330, 260, -5, '#2a2f3a', `<path d="M620 500h70l90-60v160l-90-60h-70z" fill="${G}"/><path d="M800 470q30 40 0 80M830 450q50 60 0 120" stroke="${G}" stroke-width="6" fill="none"/>`)}
      <g filter="url(#sh)"><circle cx="560" cy="380" r="62" fill="#8e1d18"/>${Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2; return `<circle cx="${560 + Math.cos(a) * 60}" cy="${380 + Math.sin(a) * 60}" r="9" fill="#8e1d18"/>`; }).join('')}<circle cx="560" cy="380" r="40" fill="none" stroke="#5a0f0c" stroke-width="5"/><path d="M536 395l-6-26 14 10 16-20 16 20 14-10-6 26z" fill="#5a0f0c"/></g>
      <rect width="1600" height="1000" fill="url(#center)"/>${starsFade(rnd)}`);
  };

  // ---------- ד. פירמידת העוצמה ----------
  INTRO_OPTIONS.d = () => {
    const rnd = mk(41);
    const tiers = [  // [y עליון, y תחתון, צבע]
      [190, 300, '#5a4a26'], [300, 410, '#3e2f4a'], [410, 520, '#1f3a52'], [520, 640, '#4a3420'], [640, 780, '#2c2c30']
    ];
    const half = y => (y - 80) * 0.78;   // חצי רוחב הפירמידה בגובה y
    let body = '';
    tiers.forEach(([t, b, c]) => { body += `<path d="M${800 - half(t)} ${t}L${800 + half(t)} ${t}L${800 + half(b)} ${b}L${800 - half(b)} ${b}z" fill="${c}"/><path d="M${800 - half(b)} ${b}L${800 + half(b)} ${b}" stroke="${G}" stroke-opacity=".5" stroke-width="3"/>`; });
    // קודקוד: כתר
    body += `<path d="M800 80L${800 + half(190)} 190L${800 - half(190)} 190z" fill="#6b5420"/><path d="M770 168l-6-34 18 14 14-22 14 22 18-14-6 34z" fill="${G}"/>`;
    // שכבות: פרלמנט (עמודים), בורגנים (מגבעות), פועלים (פטישים), המון בבסיס
    for (let i = 0; i < 7; i++) body += `<rect x="${724 + i * 22}" y="${228}" width="10" height="52" fill="#d9a84e" opacity=".55"/>`;
    for (let i = -3; i <= 3; i++) { const x = 800 + i * 62; body += `<path d="M${x - 12} 340h24v26h-24z M${x - 22} 366h44v6h-44z" fill="#c9b89a" opacity=".6"/>`; }
    for (let i = -5; i <= 5; i++) { const x = 800 + i * 58; body += `<g transform="rotate(-35 ${x} 465)" fill="#b9b2a3" opacity=".55"><rect x="${x - 3}" y="448" width="6" height="40"/><rect x="${x - 14}" y="442" width="28" height="12" rx="2"/></g>`; }
    for (let i = 0; i < 40; i++) body += person(800 + (rnd() - 0.5) * 2 * half(600) * 0.95, 615 + rnd() * 10, 0.6 + rnd() * 0.15, '#1e150c');
    let crowd = ''; for (let i = 0; i < 120; i++) crowd += person(rnd() * 1640 - 20, 790 + rnd() * 60, 0.8 + rnd() * 0.5, '#0b0c10');
    return svg(`${defs(`<radialGradient id="rays" cx="800" cy="90" r="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d9a84e" stop-opacity=".35"/><stop offset=".5" stop-color="#d9a84e" stop-opacity=".05"/><stop offset="1" stop-color="#d9a84e" stop-opacity="0"/></radialGradient>`)}
      <rect width="1600" height="1000" fill="#0b0d14"/><rect width="1600" height="1000" fill="url(#rays)"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M800 90L${-200 + i * 150} 1000" stroke="#d9a84e" stroke-opacity=".06" stroke-width="40"/>`).join('')}
      ${body}${crowd}${starsFade(rnd, 800)}`);
  };
}
