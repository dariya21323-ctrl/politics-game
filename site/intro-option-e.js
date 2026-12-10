// טיוטה ה: קולאז' צפוף בסגנון גזרי עיתונים ותמונות ישנות (לפי תמונת ההשראה של דריה).
// הכול מצויר ב־SVG. אין אנשים אמיתיים, אין סמלים של ארגונים אמיתיים.
window.INTRO_OPTIONS = window.INTRO_OPTIONS || {};
{
  const mk = s0 => { let seed = s0; return () => (seed = (seed * 16807) % 2147483647) / 2147483647; };
  const rnd = mk(77);
  const G = '#d9a84e', RED = '#b8342b', NAVY = '#1f3157', CREAM = '#e9dfc8', INK = '#1d1a16';
  let uid = 0;

  // ---------- עזרים ----------
  const torn = (w, h, j = 8, st = 14) => {
    const p = [];
    for (let t = 0; t <= w; t += st) p.push([t, (rnd() - 0.5) * j]);
    for (let t = 0; t <= h; t += st) p.push([w + (rnd() - 0.5) * j, t]);
    for (let t = w; t >= 0; t -= st) p.push([t, h + (rnd() - 0.5) * j]);
    for (let t = h; t >= 0; t -= st) p.push([(rnd() - 0.5) * j, t]);
    return p.map(q => q.map(n => n.toFixed(1)).join(',')).join(' ');
  };
  // פיסה: מסגרת נייר קרועה, ובתוכה תוכן חתוך. bw = תמונה בשחור־לבן
  const piece = (x, y, w, h, rot, content, { bw = false, border = 6, paper = '#efe6d2' } = {}) => {
    const id = 'pc' + (++uid);
    const inner = torn(w - border * 2, h - border * 2, 5);
    return `<g transform="translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})" filter="url(#psh)">
      <polygon points="${torn(w, h)}" fill="${paper}"/>
      <clipPath id="${id}"><polygon points="${inner}" transform="translate(${border} ${border})"/></clipPath>
      <g clip-path="url(#${id})"${bw ? ' filter="url(#bw)"' : ''}><g transform="translate(${border} ${border})">${content(w - border * 2, h - border * 2)}</g></g>
    </g>`;
  };
  const strip = (x, y, w, h, rot, fill) => `<polygon points="${torn(w, h, 12, 20)}" transform="translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})" fill="${fill}"/>`;
  const txt = (x, y, s, t, fill = INK, w = 700, extra = '') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${fill}" text-anchor="middle" direction="rtl" font-family="Assistant, sans-serif" ${extra}>${t}</text>`;
  const person = (x, y, s, fill, arm = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})" fill="${fill}"><circle cy="-62" r="9"/><path d="M-11-50h22l4 34h-6l-2 16h-14l-2-16h-6z"/>${arm ? '<path d="M8-48l14-24 4 2-12 26z"/>' : ''}</g>`;
  const crowd = (w, y0, rows, n, s, cols, armP = 0) => {
    let o = '';
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) o += person(rnd() * (w + 20) - 10, y0 + r * 16 * s + rnd() * 6, s * (0.85 + r * 0.12 + rnd() * 0.1), cols[(rnd() * cols.length) | 0], rnd() < armP);
    return o;
  };
  const lines = (x, y, w, n, gap, c = '#6b5d45', hh = 4) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${(w * (0.65 + rnd() * 0.35)).toFixed(1)}" height="${hh}" fill="${c}" opacity=".6"/>`).join('');
  const windows = (x, y, w, h, n, m, c = '#3a352e') => { let o = ''; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) o += `<rect x="${x + i * w / n + 4}" y="${y + j * h / m + 4}" width="${w / n - 8}" height="${h / m - 10}" fill="${c}"/>`; return o; };
  const flagRow = (x, y, n, gap, h = 30) => { const cs = ['#b8342b', '#2f5fa8', '#e0c25a', '#2f8a4e', '#e9dfc8', '#7a2f8a', '#d9772b']; let o = ''; for (let i = 0; i < n; i++) o += `<rect x="${x + i * gap}" y="${y}" width="2.5" height="${h + 26}" fill="#555"/><path d="M${x + i * gap + 2.5} ${y}h${gap * 0.7}v${h}h-${gap * 0.7}z" fill="${cs[(i * 3 + 1) % cs.length]}"/><rect x="${x + i * gap + 2.5}" y="${y + h / 3}" width="${gap * 0.7}" height="${h / 3}" fill="${cs[(i * 5 + 2) % cs.length]}" opacity=".8"/>`; return o; };

  // ---------- תמונות ----------
  const queue = (w, h) => `<rect width="${w}" height="${h}" fill="#b9b2a6"/><rect width="${w}" height="${h * 0.62}" fill="#8e877b"/>${windows(10, 10, w - 20, h * 0.5, 6, 3, '#4b463e')}<rect x="${w * 0.7}" y="${h * 0.3}" width="${w * 0.14}" height="${h * 0.32}" fill="#2e2a25"/>
    ${Array.from({ length: 22 }, (_, i) => person(20 + i * (w - 40) / 22 + rnd() * 6, h * 0.66 + i * (h * 0.32) / 22, 0.75 + i * 0.03, ['#2b2722', '#3d362e', '#57493b', '#6b3a2e'][i % 4])).join('')}`;
  const booths = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="${CREAM}"/>`;
    for (let i = 0; i < 3; i++) { const x = 18 + i * (w - 30) / 3; o += `<rect x="${x}" y="40" width="${(w - 60) / 3}" height="${h - 70}" fill="#d8ccb0" stroke="${INK}" stroke-width="2"/>`; for (let s = 0; s < 5; s++) o += `<rect x="${x + 6 + s * ((w - 60) / 3 - 12) / 5}" y="48" width="${((w - 60) / 3 - 12) / 10}" height="${h - 120}" fill="${s % 2 ? NAVY : RED}"/>`; }
    return o + `<rect x="${w / 2 - 60}" y="8" width="120" height="28" fill="${INK}"/>${txt(w / 2, 29, 20, 'קלפי', CREAM)}${person(w * 0.2, h - 8, 1.3, '#3a3a40')}`;
  };
  const ballotBox = (w, h, bg = NAVY) => `<rect width="${w}" height="${h}" fill="${bg}"/>
    <path d="M${w * 0.2} ${h * 0.42}h${w * 0.6}v${h * 0.5}h-${w * 0.6}z" fill="#dfe6ea" opacity=".35" stroke="#f3f6f8" stroke-width="3"/>
    <path d="M${w * 0.2} ${h * 0.42}l${w * 0.12}-${h * 0.1}h${w * 0.6}l-${w * 0.12} ${h * 0.1}z" fill="#eef2f4" opacity=".5" stroke="#f3f6f8" stroke-width="3"/>
    <rect x="${w * 0.42}" y="${h * 0.36}" width="${w * 0.2}" height="8" fill="#20252c"/>
    ${Array.from({ length: 7 }, () => `<rect x="${w * 0.24 + rnd() * w * 0.45}" y="${h * 0.7 + rnd() * h * 0.17}" width="${w * 0.1}" height="${h * 0.06}" fill="#f4efe3" transform="rotate(${rnd() * 50 - 25} ${w / 2} ${h * 0.8})"/>`).join('')}
    <rect x="${w * 0.33}" y="${h * 0.6}" width="${w * 0.34}" height="${h * 0.12}" fill="#f4efe3"/>${txt(w / 2, h * 0.685, w * 0.07, 'קלפי')}
    <rect x="${w * 0.44}" y="${h * 0.12}" width="${w * 0.12}" height="${h * 0.24}" fill="#fbf8f0" stroke="#999" stroke-width="1.5"/>
    <path d="M${w * 0.44} ${h * 0.12}l-${w * 0.06}-${h * 0.06}l${w * 0.03}-${h * 0.03}l${w * 0.09} ${h * 0.07}z" fill="#e2c3a0" stroke="${INK}" stroke-width="2"/><path d="M${w * 0.38} ${h * 0.06}l-${w * 0.12}-${h * 0.12}l${w * 0.05}-${h * 0.04}l${w * 0.1} ${h * 0.13}z" fill="#2b2b33"/>`;
  const parade = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="#7a6f62"/><rect width="${w}" height="${h * 0.45}" fill="#a39788"/>`;
    o += `<rect x="${w * 0.3}" y="4" width="${w * 0.4}" height="${h * 0.42}" fill="${RED}"/><circle cx="${w / 2}" cy="${h * 0.2}" r="${h * 0.1}" fill="#2a1a16"/><path d="M${w / 2 - h * 0.14} ${h * 0.42}q${h * 0.14}-${h * 0.2} ${h * 0.28} 0z" fill="#2a1a16"/>`;
    for (let i = 0; i < 6; i++) o += `<rect x="${12 + i * w / 6}" y="${h * 0.12}" width="3" height="${h * 0.4}" fill="#333"/><path d="M${15 + i * w / 6} ${h * 0.12}q20 8 ${w / 9} 0v${h * 0.12}q-20 8-${w / 9} 0z" fill="${i % 2 ? RED : '#c9a04a'}"/>`;
    for (let r = 0; r < 6; r++) for (let i = 0; i < 14; i++) o += person(10 + i * (w - 10) / 14 + r * 4, h * 0.58 + r * h * 0.075, 0.42 + r * 0.06, '#2c3026');
    return o;
  };
  const podium = (w, h) => `<rect width="${w}" height="${h}" fill="#9c9284"/>${flagRow(10, 12, 6, w / 6, h * 0.22)}
    <rect x="${w * 0.1}" y="${h * 0.58}" width="${w * 0.8}" height="${h * 0.42}" fill="#5c544a"/><rect x="${w * 0.1}" y="${h * 0.58}" width="${w * 0.8}" height="10" fill="#3b352e"/>
    <circle cx="${w * 0.5}" cy="${h * 0.6}" r="${h * 0.08}" fill="none" stroke="#d8cdb6" stroke-width="3"/>
    ${person(w * 0.5, h * 0.6, 1.5, '#1e1c1a', 1)}${person(w * 0.25, h * 0.62, 1.2, '#2e2b27')}${person(w * 0.75, h * 0.62, 1.2, '#2e2b27')}${person(w * 0.86, h * 0.62, 1.15, '#3a362f')}`;
  const statue = (w, h) => `<rect width="${w}" height="${h}" fill="#a99d8c"/>${windows(0, 0, w * 0.35, h * 0.5, 2, 3, '#7c7264')}
    <rect x="${w * 0.42}" y="${h * 0.48}" width="${w * 0.2}" height="${h * 0.22}" fill="#4a443c"/>
    <g transform="translate(${w * 0.52} ${h * 0.48}) scale(2.4)" fill="#2a2724"><circle cy="-62" r="8"/><path d="M-11-52h22l3 52h-28z"/><path d="M9-50l22-14 2 4-22 16z"/></g>
    <rect x="${w * 0.68}" y="${h * 0.12}" width="${w * 0.22}" height="${h * 0.26}" fill="${RED}"/>
    ${crowd(w, h * 0.82, 4, 18, 0.55, ['#1f1d1b', '#34302b', '#4a433a'], 0.4)}`;
  const benches = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="#6b4a2c"/><rect width="${w}" height="${h * 0.3}" fill="#4f3520"/>${windows(10, 6, w - 20, h * 0.22, 10, 2, '#3a2716')}`;
    o += `<path d="M${w * 0.44} ${h * 0.35}L${w * 0.56} ${h * 0.35}L${w * 0.68} ${h}L${w * 0.32} ${h}z" fill="#2f6b4a"/>`;
    for (let r = 0; r < 6; r++) {
      const y = h * 0.38 + r * h * 0.1, sp = w * 0.06 + r * w * 0.025;
      o += `<path d="M0 ${y + 14}L${w / 2 - sp - 10} ${y + 2}v10L0 ${y + 26}z" fill="#3e7a55"/><path d="M${w} ${y + 14}L${w / 2 + sp + 10} ${y + 2}v10L${w} ${y + 26}z" fill="#3e7a55"/>`;
      for (let i = 0; i < 7; i++) { const t = i / 7; o += `<circle cx="${(w / 2 - sp - 20) * t + 10}" cy="${y + 6 + (1 - t) * 12}" r="${3 + r * 0.6}" fill="${['#2b211a', '#6b5442', '#cfc6b8'][i % 3]}"/><circle cx="${w - ((w / 2 - sp - 20) * t + 10)}" cy="${y + 6 + (1 - t) * 12}" r="${3 + r * 0.6}" fill="${['#2b211a', '#6b5442', '#cfc6b8'][(i + 1) % 3]}"/>`; }
    }
    return o + `<rect x="${w * 0.45}" y="${h * 0.5}" width="${w * 0.1}" height="${h * 0.1}" fill="#5a3a1e"/>`;
  };
  const dome = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="#d9cdb5"/><path d="M0 ${h * 0.45}Q${w / 2} -${h * 0.25} ${w} ${h * 0.45}V0H0z" fill="#c9bb9e"/>`;
    for (let i = 0; i < 11; i++) o += `<rect x="${w * 0.04 + i * w * 0.092}" y="${h * 0.18}" width="${w * 0.03}" height="${h * 0.32}" fill="#f0e8d6"/><path d="M${w * 0.07 + i * w * 0.092} ${h * 0.2}q${w * 0.03} ${h * 0.12} ${w * 0.062} 0v${h * 0.14}h-${w * 0.062}z" fill="#8e2a2a"/>`;
    o += `<rect y="${h * 0.5}" width="${w}" height="${h * 0.5}" fill="#2c3a5c"/>`;
    for (let r = 0; r < 4; r++) o += `<path d="M${w * 0.06 - r * 30} ${h * 0.62 + r * h * 0.1}Q${w / 2} ${h * 0.5 + r * h * 0.06} ${w * 0.94 + r * 30} ${h * 0.62 + r * h * 0.1}" stroke="#7a5432" stroke-width="${10 + r * 2}" fill="none"/>`;
    for (let i = 0; i < 26; i++) { const r = i % 4, t = rnd(); o += `<circle cx="${w * 0.08 + t * w * 0.84}" cy="${h * 0.6 + r * h * 0.1 - Math.sin(t * Math.PI) * h * (0.05 + r * 0.01)}" r="${4 + r}" fill="#1d1c22"/>`; }
    return o + `<rect x="${w * 0.42}" y="${h * 0.78}" width="${w * 0.16}" height="${h * 0.12}" fill="#7a5432"/>`;
  };
  const tower = (w, h) => `<rect width="${w}" height="${h}" fill="#bdb5a8"/><rect y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="#8f877a"/>
    <rect y="${h * 0.5}" width="${w}" height="${h * 0.14}" fill="#a39b8d"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * w / 8}" y="${h * 0.5}" width="2" height="${h * 0.14}" fill="#7d7568"/>`).join('')}
    <path d="M${w * 0.22} ${h * 0.62}l${w * 0.06}-${h * 0.42}h${w * 0.1}l${w * 0.06} ${h * 0.42}" stroke="#2c2924" stroke-width="5" fill="none"/><path d="M${w * 0.25} ${h * 0.4}l${w * 0.16} ${h * 0.18}M${w * 0.41} ${h * 0.4}l-${w * 0.16} ${h * 0.18}" stroke="#2c2924" stroke-width="3"/>
    <rect x="${w * 0.2}" y="${h * 0.12}" width="${w * 0.24}" height="${h * 0.1}" fill="#3a362f"/><path d="M${w * 0.18} ${h * 0.12}l${w * 0.14}-${h * 0.08}l${w * 0.14} ${h * 0.08}z" fill="#2a2722"/>
    ${person(w * 0.66, h * 0.8, 0.9, '#3a3a33')}${person(w * 0.8, h * 0.82, 0.9, '#3a3a33')}
    <path d="M0 ${h * 0.48}${Array.from({ length: 12 }, (_, i) => `q${w / 24} -8 ${w / 12} 0`).join('')}" stroke="#2c2924" stroke-width="2" fill="none"/>`;
  const worldMap = (w, h) => `<rect width="${w}" height="${h}" fill="#e6d7b0"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${i * h / 6}H${w}M${i * w / 6} 0V${h}" stroke="#b9a57a" stroke-width="1"/>`).join('')}
    <path d="M${w * 0.06} ${h * 0.25}q${w * 0.1}-${h * 0.15} ${w * 0.22}-${h * 0.02}q${w * 0.02} ${h * 0.2}-${w * 0.08} ${h * 0.26}q-${w * 0.04} ${h * 0.05} 0 ${h * 0.1}l-${w * 0.05} ${h * 0.02}q-${w * 0.12}-${h * 0.18}-${w * 0.09}-${h * 0.36}z" fill="#c98f4a"/>
    <path d="M${w * 0.24} ${h * 0.58}q${w * 0.08}-${h * 0.04} ${w * 0.1} ${h * 0.12}q-${w * 0.02} ${h * 0.18}-${w * 0.08} ${h * 0.24}q-${w * 0.06}-${h * 0.2}-${w * 0.02}-${h * 0.36}z" fill="#8fae6b"/>
    <path d="M${w * 0.46} ${h * 0.2}q${w * 0.08}-${h * 0.1} ${w * 0.14} 0q-${w * 0.02} ${h * 0.12}-${w * 0.1} ${h * 0.12}z" fill="#d6b35a"/>
    <path d="M${w * 0.47} ${h * 0.38}q${w * 0.1}-${h * 0.04} ${w * 0.14} ${h * 0.1}q-${w * 0.02} ${h * 0.24}-${w * 0.08} ${h * 0.3}q-${w * 0.08}-${h * 0.16}-${w * 0.06}-${h * 0.4}z" fill="#c9764a"/>
    <path d="M${w * 0.6} ${h * 0.16}q${w * 0.2}-${h * 0.1} ${w * 0.32} ${h * 0.06}q-${w * 0.04} ${h * 0.24}-${w * 0.16} ${h * 0.3}q-${w * 0.1}-${h * 0.04}-${w * 0.16}-${h * 0.36}z" fill="#9fb86e"/>
    <path d="M${w * 0.8} ${h * 0.68}q${w * 0.08}-${h * 0.06} ${w * 0.12} ${h * 0.04}q-${w * 0.02} ${h * 0.12}-${w * 0.1} ${h * 0.1}z" fill="#d6a85a"/>`;
  const protest = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="#b4aa9b"/>${windows(0, 0, w * 0.3, h * 0.4, 2, 3, '#7a7062')}${windows(w * 0.7, 0, w * 0.3, h * 0.45, 2, 3, '#7a7062')}`;
    o += crowd(w, h * 0.62, 5, 20, 0.7, ['#2b2622', '#5a3a2e', '#3e4652', '#7a4a3a', '#24282e'], 0.35);
    const signs = [['חופש', 0.18, 0.42], ['שלום', 0.52, 0.36], ['צדק', 0.8, 0.46], ['אנחנו העם', 0.36, 0.6]];
    for (const [t, sx, sy] of signs) o += `<rect x="${w * sx - 3}" y="${h * sy}" width="5" height="${h * 0.3}" fill="#5a4630"/><rect x="${w * sx - t.length * 11 - 12}" y="${h * sy - 34}" width="${t.length * 22 + 24}" height="46" fill="#f3ecdc" stroke="${INK}" stroke-width="2" transform="rotate(${rnd() * 8 - 4} ${w * sx} ${h * sy})"/>${txt(w * sx, h * sy - 2, 26, t, INK, 900, `transform="rotate(${rnd() * 6 - 3} ${w * sx} ${h * sy})"`)}`;
    return o;
  };
  const paper = (head, sub) => (w, h) => `<rect width="${w}" height="${h}" fill="#ece4cf"/>${txt(w / 2, 30, 24, 'הדף היומי', INK, 900, 'font-family="Frank Ruhl Libre, serif"')}<rect x="10" y="38" width="${w - 20}" height="2" fill="${INK}"/>
    ${txt(w / 2, 82, 38, head, INK, 900, 'font-family="Frank Ruhl Libre, serif"')}${sub ? txt(w / 2, 118, 24, sub, '#3a342b', 700, 'font-family="Frank Ruhl Libre, serif"') : ''}
    <rect x="${w * 0.52}" y="134" width="${w * 0.42}" height="${h - 150}" fill="#9d9483"/>${person(w * 0.66, h - 20, 0.9, '#3a352d')}${person(w * 0.8, h - 18, 0.95, '#3a352d')}
    ${lines(12, 140, w * 0.42, Math.floor((h - 150) / 16), 16, '#5d5446', 3)}`;
  const assembly = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="#b88a3e"/>`;
    for (let i = 0; i < 14; i++) o += `<rect x="${i * w / 14}" y="0" width="${w / 28}" height="${h * 0.55}" fill="#a47732" opacity=".6"/>`;
    o += `<circle cx="${w / 2}" cy="${h * 0.22}" r="${h * 0.12}" fill="#d8b25f" stroke="#7a5a22" stroke-width="3"/><circle cx="${w / 2}" cy="${h * 0.22}" r="${h * 0.075}" fill="#4f7a9a"/>
      <path d="M${w / 2 - h * 0.1} ${h * 0.28}q-${h * 0.04}-${h * 0.1} 0-${h * 0.16}M${w / 2 + h * 0.1} ${h * 0.28}q${h * 0.04}-${h * 0.1} 0-${h * 0.16}" stroke="#e9d9a8" stroke-width="5" fill="none"/>
      ${[0.16, 0.84].map(x => `<rect x="${w * x - w * 0.08}" y="${h * 0.12}" width="${w * 0.16}" height="${h * 0.2}" fill="#1b2430"/><rect x="${w * x - w * 0.07}" y="${h * 0.13}" width="${w * 0.14}" height="${h * 0.18}" fill="#4a6a8a"/>${person(w * x, h * 0.31, 0.9, '#1b2430')}`).join('')}
      <rect x="${w * 0.3}" y="${h * 0.42}" width="${w * 0.4}" height="${h * 0.12}" fill="#2e6050"/><rect x="${w * 0.4}" y="${h * 0.38}" width="${w * 0.2}" height="${h * 0.06}" fill="#3a2a1a"/>
      <rect y="${h * 0.55}" width="${w}" height="${h * 0.45}" fill="#2f5a4a"/>`;
    for (let r = 0; r < 6; r++) { const y = h * 0.6 + r * h * 0.07, sh = r * 0.6; o += `<rect x="${w * 0.02 - sh * 10}" y="${y}" width="${w * 0.42 + sh * 10}" height="${8 + r}" fill="#6b4a2a"/><rect x="${w * 0.56}" y="${y}" width="${w * 0.42 + sh * 10}" height="${8 + r}" fill="#6b4a2a"/>`; for (let i = 0; i < 10; i++) { o += `<circle cx="${w * 0.04 + i * w * 0.04}" cy="${y - 3}" r="${2.5 + r * 0.5}" fill="#1d1c22"/><circle cx="${w * 0.58 + i * w * 0.04}" cy="${y - 3}" r="${2.5 + r * 0.5}" fill="#1d1c22"/>`; } }
    return o;
  };
  const roundTable = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="#d6cfc2"/><rect width="${w}" height="${h * 0.38}" fill="#c3baa8"/>${flagRow(8, 10, 12, (w - 16) / 12, h * 0.12)}<rect y="${h * 0.38}" width="${w}" height="${h * 0.62}" fill="#3f5066"/>`;
    o += `<ellipse cx="${w / 2}" cy="${h * 0.66}" rx="${w * 0.4}" ry="${h * 0.2}" fill="none" stroke="#e3dccd" stroke-width="16"/><ellipse cx="${w / 2}" cy="${h * 0.66}" rx="${w * 0.26}" ry="${h * 0.1}" fill="#c9b27a"/>`;
    for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; o += `<circle cx="${w / 2 + Math.cos(a) * w * 0.45}" cy="${h * 0.66 + Math.sin(a) * h * 0.24}" r="7" fill="#22252d"/>`; }
    return o;
  };

  // ---------- חפצים קטנים מעל ----------
  const pin = (x, y, r, t, ring = RED, bg = CREAM) => `<g filter="url(#psh)"><circle cx="${x}" cy="${y}" r="${r}" fill="${ring}"/><circle cx="${x}" cy="${y}" r="${r * 0.8}" fill="${bg}"/><rect x="${x - r * 0.8}" y="${y - r * 0.15}" width="${r * 1.6}" height="${r * 0.3}" fill="${NAVY}" opacity=".15"/>${txt(x, y + r * 0.22, r * 0.55, t, NAVY, 900)}</g>`;
  const rosette = (x, y, r) => `<g filter="url(#psh)"><path d="M${x - r * 0.4} ${y}l-${r * 0.3} ${r * 2}l${r * 0.4}-${r * 0.3}l${r * 0.2} ${r * 0.5}z" fill="${RED}"/><path d="M${x + r * 0.4} ${y}l${r * 0.3} ${r * 2}l-${r * 0.4}-${r * 0.3}l-${r * 0.2} ${r * 0.5}z" fill="${NAVY}"/>${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<circle cx="${x + Math.cos(a) * r}" cy="${y + Math.sin(a) * r}" r="${r * 0.25}" fill="#2a4a8a"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="${r * 0.85}" fill="${CREAM}"/><path d="M${x - r * 0.35} ${y + r * 0.05}l${r * 0.25} ${r * 0.25} ${r * 0.45}-${r * 0.5}" stroke="${RED}" stroke-width="${r * 0.18}" fill="none"/></g>`;
  const megaphone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#psh)"><path d="M0 -10h22l50-26v72l-50-26h-22z" fill="#eee"/><path d="M58-28l14-8v72l-14-8z" fill="${RED}"/><rect x="6" y="10" width="10" height="24" fill="#333"/></g>`;
  const books = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#psh)">${[['#6b3a22', 0], ['#7a4a2a', -26], ['#5a2e1a', -52]].map(([c, dy], i) => `<rect x="${i * 6}" y="${dy}" width="160" height="26" rx="4" fill="${c}"/><rect x="${i * 6 + 6}" y="${dy + 5}" width="148" height="3" fill="${G}" opacity=".7"/><rect x="${i * 6 + 6}" y="${dy + 18}" width="148" height="3" fill="${G}" opacity=".7"/>`).join('')}</g>`;
  const charter = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#psh)"><rect width="150" height="190" fill="#f3ecda"/>${txt(75, 26, 14, 'אמנה', INK, 900, 'font-family="Frank Ruhl Libre, serif"')}${lines(18, 40, 114, 7, 14, '#7a6f5d', 3)}<path d="M80 160q15-14 30 0" stroke="#333" stroke-width="2" fill="none"/><circle cx="40" cy="160" r="16" fill="#9e2b22"/><path d="M34 172l-6 22 12-8 12 8-6-22" fill="#9e2b22"/></g>`;
  const ticket = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#psh)"><rect width="110" height="54" fill="#e9dcb8"/><rect x="6" y="6" width="98" height="42" fill="none" stroke="#8a7a55" stroke-dasharray="4 3"/>${txt(55, 33, 15, 'פתק הצבעה', '#5a4a2a')}</g>`;
  const stamp = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#psh)"><ellipse cx="0" cy="36" rx="34" ry="10" fill="#2a2a2a"/><rect x="-30" y="20" width="60" height="16" fill="#3a3a3a"/><rect x="-8" y="-20" width="16" height="42" fill="#6b4a2a"/><circle cy="-26" r="16" fill="#6b4a2a"/></g>`;
  const wire = (x1, y1, x2, y2) => { let o = `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#2a2724" stroke-width="2.5"/>`; const n = 14; for (let i = 1; i < n; i++) { const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; o += `<path d="M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12" stroke="#2a2724" stroke-width="2"/>`; } return o; };

  INTRO_OPTIONS.e = () => {
    uid = 0;
    const defs = `<defs>
      <filter id="psh" x="-10%" y="-10%" width="125%" height="130%"><feDropShadow dx="2" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".55"/></filter>
      <filter id="bw"><feColorMatrix type="matrix" values=".33 .5 .17 0 .03  .32 .48 .16 0 .02  .28 .43 .14 0 0  0 0 0 1 0"/></filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .05  0 0 0 .55 0"/></filter>
      <radialGradient id="ecenter" cx="800" cy="440" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#04060b" stop-opacity=".78"/><stop offset=".55" stop-color="#04060b" stop-opacity=".35"/><stop offset="1" stop-color="#04060b" stop-opacity=".1"/></radialGradient>
      <linearGradient id="efade" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#04060b" stop-opacity="0"/><stop offset=".76" stop-color="#04060b" stop-opacity=".97"/><stop offset="1" stop-color="#04060b"/></linearGradient>
    </defs>`;
    let b = `<rect width="1600" height="1000" fill="#2a2520"/>`;
    // פסים אדומים וכחולים מאחור
    b += strip(380, 180, 300, 120, -8, NAVY) + strip(900, 300, 260, 90, 10, RED) + strip(-40, 420, 260, 80, 4, RED) + strip(1200, 200, 220, 110, -6, NAVY) + strip(560, 440, 240, 80, -3, RED) + strip(1380, 470, 260, 90, 6, RED);
    // שורה עליונה
    b += piece(-20, -20, 330, 250, -1.5, queue, { bw: true });
    b += piece(270, 10, 260, 240, 2, booths);
    b += piece(500, -30, 300, 290, -2, w => ballotBox(w, 290));
    b += piece(780, -10, 330, 250, 1.5, parade, { bw: true });
    b += piece(1100, -25, 260, 240, -2.5, podium, { bw: true });
    b += piece(1340, -10, 280, 290, 2, statue, { bw: true });
    // שורה אמצעית
    b += piece(-30, 220, 390, 260, 1, benches);
    b += piece(330, 250, 220, 230, -3, (w, h) => ballotBox(w, h, '#24365e'));
    b += piece(540, 230, 440, 240, 0.5, dome);
    b += piece(960, 225, 270, 230, -2, tower, { bw: true });
    b += piece(1210, 250, 410, 250, 2, worldMap);
    // שורה תחתונה
    b += piece(-15, 470, 340, 270, -1.5, protest);
    b += piece(300, 500, 300, 230, 3, paper('בחירות היסטוריות', 'הכנסת התפזרה'));
    b += piece(580, 460, 460, 280, -1, assembly);
    b += piece(1010, 480, 340, 250, 1.5, roundTable);
    b += piece(1330, 500, 290, 240, -2, paper('הצבעה על שלום', ''));
    // חפצים
    b += wire(1080, 20, 1300, 190) + wire(1180, 250, 1320, 300);
    b += megaphone(430, 70, 1.1) + rosette(980, 110, 28) + rosette(390, 470, 24);
    b += pin(80, 230, 40, 'הצבע!', RED) + pin(640, 720, 36, 'שינוי', NAVY) + pin(1560, 330, 30, 'זכויות', RED);
    b += books(690, 450, 0.9) + charter(1090, 420, 8) + ticket(720, 210, -12) + ticket(660, 640, 14) + stamp(760, 190, 0.8);
    // גרעיניות, החשכה במרכז, ומעבר לכוכבים
    b += `<rect width="1600" height="1000" filter="url(#grain)" opacity=".5"/><rect width="1600" height="1000" fill="url(#ecenter)"/><rect width="1600" height="1000" fill="url(#efade)"/>`;
    for (let i = 0; i < 80; i++) b += `<circle cx="${(rnd() * 1600).toFixed(1)}" cy="${(770 + rnd() * 230).toFixed(1)}" r="${(0.6 + rnd() * 1.3).toFixed(2)}" fill="#fff" opacity="${(0.2 + rnd() * 0.55).toFixed(2)}"/>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs}${b}</svg>`;
  };

  // ---------- טיוטה ו: אותו קולאז' בגרסת לילה (לפי תמונת ההשראה השנייה) ----------
  const glowDot = (x, y, r, c = '#ffcf7a', o = 1) => `<circle cx="${x}" cy="${y}" r="${r * 4}" fill="url(#glw)" opacity="${o}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const nPiece = (x, y, w, h, content, lights = () => '', { dim = 'night', j = 3 } = {}) => {
    const id = 'np' + (++uid), pts = torn(w, h, j, 30);
    return `<g transform="translate(${x} ${y})" filter="url(#nsh)">
      <clipPath id="${id}"><polygon points="${pts}"/></clipPath>
      <g clip-path="url(#${id})"><g filter="url(#${dim})">${content(w, h)}</g>${lights(w, h)}</g>
      <polygon points="${pts}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2"/>
    </g>`;
  };
  const lamp = (x, y, h) => `<rect x="${x - 2}" y="${y}" width="4" height="${h}" fill="#0c0f14"/><path d="M${x} ${y}q14-2 20 8" stroke="#0c0f14" stroke-width="4" fill="none"/>${glowDot(x + 20, y + 12, 5)}`;
  const torch = (x, y) => `<rect x="${x - 2}" y="${y}" width="4" height="46" fill="#3a2614"/><path d="M${x} ${y - 22}q10 10 4 20q-4 4-8 0q-6-10 4-20z" fill="#ffb347"/>${glowDot(x, y - 10, 4, '#ffd27a', 0.9)}`;
  const candles = (w, y0, n) => { let o = ''; for (let i = 0; i < n; i++) o += glowDot(rnd() * w, y0 + rnd() * 40, 2.2, '#ffd99a', 0.7); return o; };
  const nightMap = (w, h) => `<rect width="${w}" height="${h}" fill="#1b2a44"/><rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="none" stroke="#c9b27a" stroke-width="2"/>${worldMap(w, h).replace(/<rect[^>]*fill="#e6d7b0"\/>/, '').replace(/fill="#(c98f4a|8fae6b|d6b35a|c9764a|9fb86e|d6a85a)"/g, 'fill="#cdbb8a"').replace(/stroke="#b9a57a"/g, 'stroke="#2b3d5c"')}`;
  const torchMarch = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="#0d1018"/>`;
    o += `<path d="M0 0h${w * 0.32}v${h * 0.62}H0z" fill="#2a2320"/><path d="M${w * 0.6} ${h * 0.06}h${w * 0.4}v${h * 0.6}h-${w * 0.4}z" fill="#241f1d"/><path d="M${w * 0.42} ${h * 0.24}h${w * 0.14}v${h * 0.4}h-${w * 0.14}z" fill="#1a1a20"/>`;
    o += windows(6, 10, w * 0.3, h * 0.5, 4, 6, '#3a2a1c') + windows(w * 0.61, h * 0.1, w * 0.38, h * 0.5, 5, 6, '#3a2a1c');
    o += `<path d="M0 ${h * 0.62}h${w}v${h * 0.38}H0z" fill="#16130f"/>`;
    return o + crowd(w, h * 0.82, 5, 24, 0.95, ['#07080b', '#0e0d0c', '#151210'], 0.3);
  };
  const torchMarchLights = (w, h) => {
    let o = '';
    for (let i = 0; i < 14; i++) if (rnd() < 0.45) o += `<rect x="${10 + (i % 4) * w * 0.075}" y="${16 + Math.floor(i / 4) * h * 0.08}" width="${w * 0.05}" height="${h * 0.05}" fill="#f0b35a" opacity=".55"/>`;
    for (let i = 0; i < 12; i++) if (rnd() < 0.4) o += `<rect x="${w * 0.62 + (i % 5) * w * 0.076}" y="${h * 0.12 + Math.floor(i / 5) * h * 0.08}" width="${w * 0.05}" height="${h * 0.05}" fill="#f0b35a" opacity=".5"/>`;
    o += lamp(w * 0.36, h * 0.3, h * 0.4) + lamp(w * 0.86, h * 0.36, h * 0.34);
    const signs = [['שלום', 0.2, 0.62], ['חופש', 0.4, 0.66], ['דמוקרטיה עכשיו', 0.63, 0.6], ['זכויות אדם', 0.85, 0.66]];
    for (const [t, sx, sy] of signs) { const sw = t.length * 13 + 22; o += `<rect x="${w * sx - 2}" y="${h * sy}" width="4" height="${h * 0.14}" fill="#2a1d12"/><rect x="${w * sx - sw / 2}" y="${h * sy - 34}" width="${sw}" height="40" fill="#e9dcc0"/>${txt(w * sx, h * sy - 7, 21, t, INK, 900)}`; }
    for (const x of [0.1, 0.3, 0.52, 0.74, 0.94]) o += torch(w * x, h * 0.68);
    return o + candles(w, h * 0.84, 18) + `<rect y="${h * 0.86}" width="${w * 0.3}" height="4" fill="#5a5d66"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * w * 0.04}" y="${h * 0.86}" width="3" height="${h * 0.1}" fill="#5a5d66"/>`).join('')}`;
  };
  const desk = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="#0b0d12"/>`;
    // מסכים של חדר חדשות
    for (const [x, y, sw, sh] of [[0.5, 0.06, 0.2, 0.16], [0.72, 0.04, 0.22, 0.2], [0.56, 0.25, 0.16, 0.13], [0.74, 0.27, 0.2, 0.12]]) o += `<rect x="${w * x}" y="${h * y}" width="${w * sw}" height="${h * sh}" fill="#20385a"/><rect x="${w * x + 4}" y="${h * y + 4}" width="${w * sw - 8}" height="${h * sh - 8}" fill="#3e6a9a"/>${person(w * x + w * sw / 2, h * (y + sh) - 4, 0.7, '#1a2a40')}`;
    o += `<path d="M${w * 0.46} ${h * 0.46}h${w * 0.5}l${w * 0.04} ${h * 0.08}h-${w * 0.58}z" fill="#1c2026"/>`;
    // מאזני צדק
    o += `<rect x="${w * 0.22}" y="${h * 0.1}" width="5" height="${h * 0.46}" fill="#8a6a2c"/><path d="M${w * 0.08} ${h * 0.16}h${w * 0.3}" stroke="#8a6a2c" stroke-width="5"/>
      <path d="M${w * 0.08} ${h * 0.16}l-${w * 0.05} ${h * 0.16}M${w * 0.08} ${h * 0.16}l${w * 0.05} ${h * 0.16}M${w * 0.38} ${h * 0.14}l-${w * 0.05} ${h * 0.14}M${w * 0.38} ${h * 0.14}l${w * 0.05} ${h * 0.14}" stroke="#8a6a2c" stroke-width="1.5"/>
      <path d="M${w * 0.02} ${h * 0.32}q${w * 0.06} ${h * 0.05} ${w * 0.12} 0z" fill="#8a6a2c"/><path d="M${w * 0.32} ${h * 0.28}q${w * 0.06} ${h * 0.05} ${w * 0.12} 0z" fill="#8a6a2c"/><path d="M${w * 0.18} ${h * 0.58}h${w * 0.1}l-${w * 0.02}-${h * 0.03}h-${w * 0.06}z" fill="#8a6a2c"/>`;
    o += `<rect y="${h * 0.58}" width="${w}" height="${h * 0.42}" fill="#2a1d14"/>`;
    // עיתונים
    const np = (x, y, rot, a, b2) => `<g transform="rotate(${rot} ${x} ${y})"><rect x="${x}" y="${y}" width="${w * 0.36}" height="${h * 0.42}" fill="#d9cfb8"/>${txt(x + w * 0.18, y + 22, 13, 'הדף היומי', '#3a342b', 700)}<rect x="${x + 10}" y="${y + 28}" width="${w * 0.36 - 20}" height="2" fill="#3a342b"/>${txt(x + w * 0.18, y + 62, 23, a, INK, 900, 'font-family="Frank Ruhl Libre, serif"')}${b2 ? txt(x + w * 0.18, y + 96, 22, b2, INK, 900, 'font-family="Frank Ruhl Libre, serif"') : ''}${lines(x + 12, y + 112, w * 0.18, 6, 12, '#6b604e', 3)}<rect x="${x + w * 0.22}" y="${y + 110}" width="${w * 0.11}" height="${h * 0.16}" fill="#8c8474"/></g>`;
    o += np(w * 0.05, h * 0.6, -6, 'הצבעה היסטורית', 'הדיקטטור הודח') + np(w * 0.44, h * 0.62, 4, 'הסכם שלום', '');
    // פטיש שופטים
    o += `<g transform="rotate(-24 ${w * 0.8} ${h * 0.86})"><rect x="${w * 0.72}" y="${h * 0.82}" width="${w * 0.14}" height="${h * 0.07}" rx="6" fill="#4a2a16"/><rect x="${w * 0.78}" y="${h * 0.88}" width="${w * 0.02}" height="${h * 0.2}" fill="#5a3a20"/></g>`;
    return o;
  };
  const deskLights = (w, h) => `<rect width="${w}" height="${h}" fill="url(#deskLamp)"/>${glowDot(w * 0.7, h * 0.14, 6, '#9cc8ff', 0.5)}`;
  const gate = (w, h) => {
    let o = `<rect width="${w}" height="${h}" fill="#0b1020"/>`;
    o += `<path d="M${w * 0.18} ${h * 0.46}V${h * 0.26}h${w * 0.64}v${h * 0.2}z" fill="#d8d0bc"/><path d="M${w * 0.34} ${h * 0.26}l${w * 0.16}-${h * 0.08}l${w * 0.16} ${h * 0.08}z" fill="#c8bfa8"/>`;
    for (let i = 0; i < 6; i++) o += `<rect x="${w * (0.37 + i * 0.054)}" y="${h * 0.27}" width="${w * 0.018}" height="${h * 0.18}" fill="#efe6d0"/>`;
    o += windows(w * 0.19, h * 0.28, w * 0.15, h * 0.16, 3, 2, '#f0c46a') + windows(w * 0.66, h * 0.28, w * 0.15, h * 0.16, 3, 2, '#f0c46a');
    o += `<path d="M0 ${h * 0.46}h${w}v${h * 0.54}H0z" fill="#0e1118"/>`;
    for (let i = 0; i < 40; i++) o += `<rect x="${i * w / 40}" y="${h * 0.36}" width="3" height="${h * 0.22}" fill="#05070a"/>`;
    o += `<rect y="${h * 0.38}" width="${w}" height="4" fill="#05070a"/><rect x="${w * 0.08}" y="${h * 0.3}" width="${w * 0.06}" height="${h * 0.3}" fill="#2a2a30"/><rect x="${w * 0.86}" y="${h * 0.3}" width="${w * 0.06}" height="${h * 0.3}" fill="#2a2a30"/>`;
    return o + crowd(w, h * 0.8, 6, 22, 1, ['#05060a', '#0b0c10', '#12131a'], 0.35);
  };
  const gateLights = (w, h) => {
    let o = glowDot(w * 0.11, h * 0.27, 6) + glowDot(w * 0.89, h * 0.27, 6);
    for (const [t, x, y] of [['אנחנו העם', 0.3, 0.6], ['צדק', 0.72, 0.62]]) { const sw = t.length * 18 + 30; o += `<rect x="${w * x - sw / 2}" y="${h * y - 32}" width="${sw}" height="44" fill="#ece2c8"/>${txt(w * x, h * y - 2, 28, t, INK, 900)}`; }
    o += `<g transform="translate(${w * 0.74} ${h * 0.12})" fill="#f2f0ea"><path d="M0 0q20-26 34-10q-14 2-20 14q14-4 26 6q-20 8-40-10z"/></g><path d="M${w * 0.6} ${h * 0.4}L${w * 0.75} ${h * 0.12}L${w * 0.9} ${h * 0.4}z" fill="#bcd4ff" opacity=".06"/>`;
    return o + candles(w, h * 0.78, 28);
  };
  const glowWindows = (w, h, n) => { let o = ''; for (let i = 0; i < n; i++) o += glowDot(rnd() * w, rnd() * h * 0.5, 2, '#ffd27a', 0.5); return o; };

  INTRO_OPTIONS.f = () => {
    uid = 100;
    const defs = `<defs>
      <filter id="nsh" x="-5%" y="-5%" width="112%" height="115%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity=".7"/></filter>
      <filter id="night" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".42 .06 0 0 0  .02 .44 .06 0 .005  .02 .08 .62 0 .03  0 0 0 1 0"/></filter>
      <filter id="lit" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".8 .08 0 0 0  .04 .74 .04 0 0  0 .06 .7 0 .01  0 0 0 1 0"/></filter>
      <filter id="raw"><feColorMatrix type="identity"/></filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .05  0 0 0 .55 0"/></filter>
      <radialGradient id="glw"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
      <radialGradient id="deskLamp" cx=".35" cy=".8" r=".7"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".28"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
      <radialGradient id="fcenter" cx="800" cy="430" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#04060b" stop-opacity=".72"/><stop offset=".6" stop-color="#04060b" stop-opacity=".3"/><stop offset="1" stop-color="#04060b" stop-opacity="0"/></radialGradient>
      <linearGradient id="ffade" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#04060b" stop-opacity="0"/><stop offset=".88" stop-color="#04060b" stop-opacity=".96"/><stop offset="1" stop-color="#04060b"/></linearGradient>
    </defs>`;
    let b = `<rect width="1600" height="1000" fill="#0a1120"/>`;
    for (let i = 0; i < 70; i++) b += `<circle cx="${(rnd() * 1600).toFixed(1)}" cy="${(rnd() * 700).toFixed(1)}" r="${(0.5 + rnd()).toFixed(2)}" fill="#fff" opacity="${(0.15 + rnd() * 0.4).toFixed(2)}"/>`;
    // שורה עליונה
    b += nPiece(30, 40, 350, 410, benches, (w, h) => glowWindows(w, h, 8), { dim: 'lit' });
    b += nPiece(340, 55, 300, 230, booths, () => '', { dim: 'lit' });
    b += nPiece(440, 250, 240, 250, (w, h) => ballotBox(w, h, '#1a2a48'), (w, h) => glowDot(w * 0.8, h * 0.15, 4, '#ffd99a', 0.6), { dim: 'lit' });
    b += nPiece(625, 40, 330, 300, assembly, () => '', { dim: 'lit' });
    b += nPiece(945, 60, 190, 190, (w, h) => `<rect width="${w}" height="${h}" fill="#0b1020"/>${flagRow(6, 18, 7, (w - 10) / 7, h * 0.55)}`, () => '', { dim: 'lit' });
    b += nPiece(925, 235, 230, 150, nightMap, () => '', { dim: 'raw' });
    b += nPiece(1140, 40, 430, 290, (w, h) => statue(w, h) , (w, h) => lamp(w * 0.1, h * 0.25, h * 0.5) + lamp(w * 0.9, h * 0.2, h * 0.55) + glowWindows(w, h, 6));
    b += nPiece(1060, 330, 260, 190, tower, (w, h) => glowDot(w * 0.6, h * 0.08, 5, '#e8f0ff', 0.8) + `<path d="M${w * 0.6} ${h * 0.08}L${w * 0.2} ${h}L${w * 0.75} ${h}z" fill="#e8f0ff" opacity=".07"/>`);
    b += nPiece(1330, 320, 240, 190, podium, (w, h) => glowDot(w * 0.5, h * 0.4, 3, '#fff', 0.4));
    b += nPiece(600, 330, 430, 230, roundTable, (w, h) => glowDot(w * 0.9, h * 0.3, 4, '#fff', 0.5), { dim: 'lit' });
    // שורה תחתונה
    b += nPiece(-10, 430, 600, 440, torchMarch, torchMarchLights);
    b += nPiece(580, 500, 470, 400, desk, deskLights, { dim: 'raw' });
    b += nPiece(1040, 470, 580, 430, gate, gateLights);
    // גרעיניות, החשכה במרכז, ומעבר לשמי הלילה של היער (#04060b עם כוכבים)
    b += `<rect width="1600" height="1000" filter="url(#grain)" opacity=".35"/><rect width="1600" height="1000" fill="url(#fcenter)"/><rect width="1600" height="1000" fill="url(#ffade)"/>`;
    for (let i = 0; i < 90; i++) b += `<circle cx="${(rnd() * 1600).toFixed(1)}" cy="${(860 + rnd() * 140).toFixed(1)}" r="${(0.6 + rnd() * 1.3).toFixed(2)}" fill="#fff" opacity="${(0.2 + rnd() * 0.55).toFixed(2)}"/>`;
    return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs}${b}</svg>`;
  };
}
