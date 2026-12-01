// Draws one move's recorded frames (scripts/dump-hitboxes.mjs) as a compact SVG strip: one panel per shown frame, the camera on the
// fighter, every coordinate the game's own (world px, made relative to the fighter's centre on that frame). Pure: no game, no jsdom.
// Nothing here measures or invents a box; it only draws what the recording holds.
// 2: sweet and sour spots (the owner, 2026-12-01: "also, on the wiki, show sweetspots"): see sweetSpots below.
export const RENDER_VERSION = 2;

export const COLORS = {
  hit: '#ff4d3d', sweet: '#ff5e00', sour: '#ffc9bd', grab: '#3b9cff', shot: '#ffa630', trap: '#ffa630', pull: '#c49bff',
  hurt: '#ffd23f', inv: '#4ade80', armor: '#e879f9', counter: '#22d3ee',
  startup: '#3f7d5a', active: '#b8332b', endlag: '#46557a', free: '#4a4a4a', bg: '#1b2230', ground: '#8a96aa', label: '#ffffff',
};
const COLS = 9, PW = 72, GAP = 4, LAB = 13;   // columns, panel px, gap, label bar height
const SA_MAX = 90, EL_PANELS = 12;   // startup + active longer than SA_MAX: startup sampled; end lag longer than EL_PANELS: sampled to about that many

// Which frames are drawn, and every how many frames end lag (and an over-long startup) is sampled.
export function pickFrames(rec) {
  const { frames, freeAt, firstBox, lastBox } = rec;
  const usual = freeAt != null && firstBox != null && firstBox < freeAt;
  // no box at all on a miss (a counter, a stance, a hit that needs a foe near): to the frame before they are free, or as long as a state
  // (invincible, armour, counter) lasts, up to 120 frames
  let end = usual ? freeAt - 1 : frames.length - 1;
  if (firstBox == null) { let ls = 0; frames.forEach((F, i) => { if (F.st) ls = i; }); end = Math.min(frames.length - 1, 120, Math.max(freeAt != null ? freeAt - 1 : 120, ls + 1, 1)); }
  const phase = (i) => (firstBox == null ? (freeAt != null && i >= freeAt ? 'free' : 'startup')
    : i < firstBox ? 'startup' : i <= lastBox ? (freeAt != null && i >= freeAt && !frames[i].bx.length ? 'free' : 'active')
    : freeAt != null && i >= freeAt ? 'free' : 'endlag');
  const N = end + 1, shown = [];
  let every = 1, everyStart = 1;
  {
    const sa = firstBox == null ? N : Math.min(N, lastBox + 1);
    if (sa > SA_MAX && firstBox != null) everyStart = Math.ceil(firstBox / 24);
    const elLen = Math.max(0, end - (firstBox == null ? end : lastBox));
    every = elLen > EL_PANELS ? Math.ceil(elLen / EL_PANELS) : 1;
    let lastPh = null;
    for (let i = 0; i <= end; i++) {
      const ph = phase(i), has = frames[i].bx.length > 0;
      const first = ph !== lastPh; lastPh = ph;
      if (first || i === end || has || frames[i].st !== (frames[i - 1] || {}).st) { shown.push(i); continue; }
      if (ph === 'startup') { if (firstBox == null ? i % Math.max(1, Math.ceil(N / 48)) === 0 : (everyStart === 1 || i % everyStart === 0)) shown.push(i); continue; }
      if (ph === 'active') { shown.push(i); continue; }   // (a gap inside a multi-hit: every frame of active is drawn)
      const base = firstBox == null ? 0 : lastBox;
      if ((i - base) % every === 0) shown.push(i);
    }
    if (firstBox == null) every = Math.max(1, Math.ceil(N / 48));
  }
  return { shown, phase, end, every, everyStart };
}

const n = (v) => String(Math.round(v));
function pathOf(pts, dx, dy) { let d = ''; for (let i = 0; i < pts.length; i += 2) d += (i ? 'L' : 'M') + n(pts[i] - dx) + ' ' + n(pts[i + 1] - dy); return d + 'Z'; }
// one box -> svg, relative to (dx, dy)
function primSvg(b, dx, dy) {
  const k = b[1];
  if (k === 'c') return `<circle cx="${n(b[2] - dx)}" cy="${n(b[3] - dy)}" r="${n(Math.max(1, b[4]))}"/>`;
  if (k === 'r') return `<rect x="${n(b[2] - dx)}" y="${n(b[3] - dy)}" width="${n(b[4])}" height="${n(b[5])}"/>`;
  if (k === 'l') return `<line x1="${n(b[2] - dx)}" y1="${n(b[3] - dy)}" x2="${n(b[4] - dx)}" y2="${n(b[5] - dy)}" stroke="currentColor" stroke-width="${n(2 * b[6])}"${b[7] ? ' stroke-linecap="round"' : ''}/>`;
  if (k === 'p') return `<path d="${pathOf(b[2], dx, dy)}"${b[3] > 0 ? ` stroke="currentColor" stroke-width="${n(2 * b[3])}" stroke-linejoin="round"` : ''}/>`;
  return '';
}
function shapePts(b) {   // points on a box's outline, world px (for placing the sweet spot's star)
  const k = b[1], P = [];
  if (k === 'c') for (let a = 0; a < 16; a++) P.push([b[2] + Math.cos(a * Math.PI / 8) * b[4], b[3] + Math.sin(a * Math.PI / 8) * b[4]]);
  else if (k === 'r') P.push([b[2], b[3]], [b[2] + b[4], b[3]], [b[2], b[3] + b[5]], [b[2] + b[4], b[3] + b[5]]);
  else if (k === 'l') { const L = Math.hypot(b[4] - b[2], b[5] - b[3]) || 1, ux = (b[4] - b[2]) / L, uy = (b[5] - b[3]) / L;
    P.push([b[2] - ux * b[6], b[3] - uy * b[6]], [b[4] + ux * b[6], b[5] + uy * b[6]], [b[2], b[3]], [b[4], b[5]]); }
  else for (let i = 0; i < b[2].length; i += 2) P.push([b[2][i], b[2][i + 1]]);
  return P;
}
function primExt(b, dx, dy) {   // the farthest the box reaches from (dx, dy), per axis
  const k = b[1]; let mx = 0, my = 0;
  const pt = (x, y, pad) => { mx = Math.max(mx, Math.abs(x - dx) + pad); my = Math.max(my, Math.abs(y - dy) + pad); };
  if (k === 'c') pt(b[2], b[3], b[4]);
  else if (k === 'r') { pt(b[2], b[3], 0); pt(b[2] + b[4], b[3] + b[5], 0); }
  else if (k === 'l') { pt(b[2], b[3], b[6]); pt(b[4], b[5], b[6]); }
  else if (k === 'p') for (let i = 0; i < b[2].length; i += 2) pt(b[2][i], b[2][i + 1], b[3]);
  return [mx, my];
}
const KIND = { h: 'hit', w: 'sweetspot', o: 'sourspot', x: 'sweetspot', g: 'grab', s: 'shot', t: 'trap', u: 'pull' };

// SWEET AND SOUR SPOTS. dump-hitboxes stamps each hit area ('h') with what that area itself lands, as its last element: {d, k:[kx, ky]}
// plus, from a move row's box, g (its hit group: a foe is hit once per group) and s (the row's sweet flag), or, from a banded swing
// (hitShape / hitCircle), sd and sk (the sour part's damage and knockback) and sw [x, y, r, tip] (the disc where sweet turns sour).
// A move has a sweet spot when the game itself splits a hit: a band, a box flagged sweet, or two boxes of ONE hit group landing
// different damage (only one of them can hit, so where you hit decides it). Boxes of different groups are separate hits (a multi-hit),
// never sweet and sour. Marks the areas ('w' sweet, 'o' sour, 'x' one shape split by a band) and returns what the page says, or null.
const isInfo = (v) => v && typeof v === 'object' && !Array.isArray(v);
export const infoOf = (b) => (isInfo(b[b.length - 1]) ? b[b.length - 1] : null);
const kmag = (k) => Math.hypot(k[0], k[1]);
function primCentre(b) {   // the centre of a box's area (rough: the mean of its points), world px
  const k = b[1];
  if (k === 'c') return [b[2], b[3]];
  if (k === 'r') return [b[2] + b[4] / 2, b[3] + b[5] / 2];
  if (k === 'l') return [(b[2] + b[4]) / 2, (b[3] + b[5]) / 2];
  let x = 0, y = 0; const p = b[2]; for (let i = 0; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; } return [x / (p.length / 2), y / (p.length / 2)];
}
// The words the move's own line uses, when it says it: "On hit: 10% at the far end (7.6% closer in)".
const PCT_RE = /(\d+(?:\.\d+)?)% ((?:at|with|on|right at|in) [^(),.;]+?|point-blank|up close) \((\d+(?:\.\d+)?)% ([^)]+)\)/;
export function sweetSpots(rec, text = '') {
  const H = [];
  rec.frames.forEach((F, i) => { for (const b of F.bx) { const I = b[0] === 'h' ? infoOf(b) : null; if (I && I.d != null) H.push({ b, I, i, F }); } });
  if (!H.length) return null;
  let S = null;
  const bands = H.filter((h) => h.I.sw && h.I.sd != null);
  if (bands.length) {
    const top = bands.reduce((a, h) => (h.I.d > a.I.d ? h : a)), I = top.I;
    const c = primCentre(top.b), concentric = Math.hypot(c[0] - I.sw[0], c[1] - I.sw[1]) < 8;
    const where = I.sw[3] ? (concentric ? 'at the edge' : 'at the tip') : (concentric ? 'at the centre' : 'close in');
    const sourWhere = I.sw[3] ? (concentric ? 'nearer the centre' : 'closer in') : (concentric ? 'at the edge' : 'further out');
    S = { kind: 'band', sweet: { d: I.d, k: I.k }, sour: { d: I.sd, k: I.sk }, where, sourWhere };
    for (const h of bands) h.b[0] = 'x';
  } else {
    // the move row's boxes, one entry per area (its group, damage and knockback)
    const A = new Map();
    for (const h of H) {
      if (h.I.g == null) continue;
      const key = [h.I.g, h.I.b, h.I.d, h.I.k[0], h.I.k[1], h.I.s ? 1 : 0].join('|');   // (b: the row's box: two boxes alike are two places)
      let a = A.get(key); if (!a) A.set(key, a = { g: h.I.g, d: h.I.d, k: h.I.k, s: !!h.I.s, hs: [], f0: h.i, f1: h.i });
      a.hs.push(h); a.f0 = Math.min(a.f0, h.i); a.f1 = Math.max(a.f1, h.i);
    }
    const all = [...A.values()];
    let sw = all.filter((a) => a.s), so = [];
    if (sw.length) {
      const best = sw.reduce((p, a) => (a.d > p.d ? a : p));
      so = all.filter((a) => !a.s && (a.d < best.d - 0.05 || (Math.abs(a.d - best.d) < 0.05 && kmag(a.k) < kmag(best.k) - 0.05)));
      const same = so.filter((a) => sw.some((s) => s.g === a.g)); if (same.length) so = same;
    } else {
      for (const g of new Set(all.map((a) => a.g))) {
        const G = all.filter((a) => a.g === g), top = Math.max(...G.map((a) => a.d));
        if (G.some((a) => a.d < top - 0.05)) { sw.push(...G.filter((a) => a.d >= top - 0.05)); so.push(...G.filter((a) => a.d < top - 0.05)); }
      }
    }
    if (sw.length && so.length) {
      const top = Math.max(...sw.map((a) => a.d)), s = sw.find((a) => a.d === top), o = so.reduce((p, a) => (a.d > p.d ? a : p));
      const rel = (a) => { let x = 0, y = 0; for (const h of a.hs) { const c = primCentre(h.b); x += c[0] - h.F.x; y += c[1] - h.F.y; } return [x / a.hs.length, y / a.hs.length]; };
      const co = rel(o), dO = Math.hypot(co[0], co[1]);
      const wordsFor = (a) => {   // where one sweet area is, against the main sour one: [sweet words, sour words]
        const cs = rel(a), ds = Math.hypot(cs[0], cs[1]);
        if (Math.hypot(cs[0] - co[0], cs[1] - co[1]) >= 10) {
          if (ds > dO + 6) return ['at the tip', 'closer in'];
          if (ds < dO - 6) return ['close in', 'further out'];
          return cs[1] < co[1] ? ['at the top', 'lower down'] : ['at the bottom', 'higher up'];
        }
        if (a.f0 !== o.f0 || a.f1 !== o.f1) {
          const fr = a.f0 === a.f1 ? `frame ${a.f0}` : `frames ${a.f0}–${a.f1}`;
          if (a.f0 <= o.f0 && a.f1 < o.f1) return [`early hit, ${fr}`, 'late hit'];
          if (a.f0 > o.f0 && a.f1 >= o.f1) return [`late hit, ${fr}`, 'early hit'];
          return [`clean hit, ${fr}`, 'early or late'];
        }
        return ['at the centre', 'at the edge'];
      };
      // every place the top damage lands (two boxes alike, say the tip and the body, are both named)
      const W = []; for (const a of sw) if (a.d === top) { const w = wordsFor(a); if (!W.some((x) => x[0] === w[0])) W.push(w); }
      const [where, sourWhere] = W.length > 1 ? [W.map((x) => x[0]).join(' and '), 'in between'] : W[0];
      S = { kind: 'box', sweet: { d: s.d, k: s.k }, sour: { d: o.d, k: o.k }, where, sourWhere };
      for (const a of sw) for (const h of a.hs) h.b[0] = 'w';
      for (const a of so) for (const h of a.hs) h.b[0] = 'o';
    }
  }
  if (!S) return null;
  const m = PCT_RE.exec(text || '');   // the move's own words for where, when its line names the same split
  if (m && Math.abs(+m[1] - S.sweet.d) <= 0.15 && Math.abs(+m[3] - S.sour.d) <= 0.15) { S.where = m[2].trim(); S.sourWhere = m[4].trim(); S.words = 1; }
  return S;
}

export function renderStrip(rec, { title = '', sweet = null } = {}) {
  const { frames, gy } = rec;
  const { shown, phase, every, everyStart } = pickFrames(rec);
  // the camera's half-size: the hurtbox and the swings in full, shots and traps up to 170 px out (a shot further off leaves the panel)
  let E = 56;
  const kinds = new Set();
  let inset = 0;   // a body hit with a NEGATIVE margin (it needs that much overlap): drawn as the plain outline, and the caption says by how much
  for (const F of frames) for (const b of F.bx) if (b[1] === 'p' && b[3] < 0) inset = Math.max(inset, -b[3]);
  for (const i of shown) {
    const F = frames[i];
    if (F.hb[0] === 'p') { const e = primExt(['', 'p', F.hb[1], 0], F.x, F.y); E = Math.max(E, e[0] + 6, e[1] + 6); }
    else E = Math.max(E, F.hb[3] + 6, F.hb[4] + Math.abs(F.hb[2] - F.y) + 6);
    for (const b of F.bx) { kinds.add(KIND[b[0]]); if (b[0] === 'x') kinds.add('sourspot'); const e = primExt(b, F.x, F.y), far = b[0] === 's' || b[0] === 't';
      E = Math.max(E, Math.min(far ? 170 : 230, Math.max(e[0], e[1]) + 4)); }
  }
  E = Math.min(230, Math.ceil(E / 10) * 10);
  for (const i of shown) if (frames[i].st) for (const c of frames[i].st) kinds.add(c === 'i' ? 'invincible' : c === 'a' ? 'armour' : 'counter');
  // the hurtbox outlines, relative to the fighter's centre: one <path> each in <defs>, used by every panel that has it
  const defs = new Map();
  const hurtRef = (F) => {
    const d = F.hb[0] === 'p' ? pathOf(F.hb[1], F.x, F.y) : `M${n(F.hb[1] - F.x - F.hb[3])} ${n(F.hb[2] - F.y)}a${n(F.hb[3])} ${n(F.hb[4])} 0 1 0 ${n(2 * F.hb[3])} 0a${n(F.hb[3])} ${n(F.hb[4])} 0 1 0 ${n(-2 * F.hb[3])} 0Z`;
    if (!defs.has(d)) defs.set(d, 'b' + defs.size);
    return defs.get(d);
  };
  // a move with a sweet spot gets a one-line key under its panels: the star, the two colours and the two numbers
  const pct = (v) => `${Math.round(v * 10) / 10}%`;
  const hasSw = kinds.has('sweetspot'), keyLine = hasSw && sweet ? [`★ sweetspot ${pct(sweet.sweet.d)}`, `sourspot ${pct(sweet.sour.d)}`] : hasSw ? ['★ sweetspot', 'sourspot'] : null;
  const rows = Math.ceil(shown.length / COLS), KEY = keyLine ? 18 : 0;
  const W = Math.max(Math.min(shown.length, COLS) * (PW + GAP) - GAP, keyLine ? 230 : 0), H = rows * (PW + LAB + GAP) - GAP + KEY;
  const C = COLORS;
  let body = '';
  const usedPh = new Set();
  shown.forEach((i, j) => {
    const F = frames[i], ph = phase(i), px = (j % COLS) * (PW + GAP), py = Math.floor(j / COLS) * (PW + LAB + GAP);
    const gap = j > 0 && i - shown[j - 1] > 1;
    usedPh.add(ph);
    body += `<use href="#L${ph[0]}" x="${px}" y="${py}"/><text x="${px + 3}" y="${py + 10}">${gap ? '…' : ''}${i}</text>`;
    let p = `<svg x="${px}" y="${py + LAB}" width="${PW}" height="${PW}" viewBox="${-E} ${-E} ${2 * E} ${2 * E}"${ph === 'free' ? ' opacity=".55"' : ''}><use href="#K"/>`;
    const g = gy - F.y; if (g > -E && g < E) p += `<line x1="${-E}" y1="${n(g)}" x2="${E}" y2="${n(g)}" class="g"/>`;
    const st = F.st || '', hc = st.includes('i') ? 'v' : st.includes('c') ? 'o' : st.includes('a') ? 'a' : 'u';
    p += `<use href="#${hurtRef(F)}" class="${hc}"/>`;
    const by = { h: '', w: '', o: '', x: '', g: '', s: '', t: '', u: '' };
    const stars = [];
    F.bx.forEach((b, q) => {
      if (b[0] !== 'x') { by[b[0]] += primSvg(b, F.x, F.y); if (b[0] === 'w') star(primCentre(b)); return; }
      // one shape split by its band: the shape in the sour colour, its sweet part (the disc, or all but the disc for a tip) on top, masked to the shape
      const I = infoOf(b), sx = I.sw[0] - F.x, sy = I.sw[1] - F.y, r = I.sw[2], id = `m${j}_${q}`;
      by.o += primSvg(b, F.x, F.y);
      const disc = `M${n(sx - r)} ${n(sy)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
      by.x += `<mask id="${id}"><g color="#fff" fill="#fff">${primSvg(b, F.x, F.y)}</g></mask><path mask="url(#${id})"${I.sw[3] ? ` fill-rule="evenodd" d="M${-E} ${-E}H${E}V${E}H${-E}Z${disc}"` : ` d="${disc}"`}/>`;
      // the star: on the sweet part -- for a tip, the shape's point farthest from the band's centre; else the centre itself, or the shape's nearest point to it
      const P = shapePts(b); if (!P.length) return;
      const far = (s) => P.reduce((a, p) => (s * Math.hypot(p[0] - I.sw[0], p[1] - I.sw[1]) > s * Math.hypot(a[0] - I.sw[0], a[1] - I.sw[1]) ? p : a));
      if (I.sw[3]) { const p = far(1), c = primCentre(b); star([p[0] * 0.75 + c[0] * 0.25, p[1] * 0.75 + c[1] * 0.25]); }
      else { const p = far(-1), d = Math.hypot(p[0] - I.sw[0], p[1] - I.sw[1]); star(d < r ? [(p[0] + I.sw[0]) / 2, (p[1] + I.sw[1]) / 2] : p); }
    });
    function star(c) { if (!stars.some((s) => Math.hypot(s[0] - c[0], s[1] - c[1]) < E * 0.2)) stars.push(c); }   // (one star per spot: a swept swing's slices share one)
    if (by.u) p += `<g class="P">${by.u}</g>`;
    for (const c of ['t', 's', 'g', 'o', 'h', 'w', 'x']) if (by[c]) p += `<g class="${c.toUpperCase()}">${by[c]}</g>`;
    for (const [x, y] of stars) p += `<text class="st" x="${n(x - F.x)}" y="${n(y - F.y)}">★</text>`;
    body += p + '</svg>';
  });
  const sw = (2 * E / PW).toFixed(2);   // ~1 screen px in world units
  const css = `text{font:bold 10px sans-serif;fill:${C.label}}.k{fill:${C.bg}}.g{stroke:${C.ground};stroke-width:${sw}}`
    + `use{stroke-width:${(2 * E / PW * 1.5).toFixed(2)};fill-opacity:.28}.u{stroke:${C.hurt};fill:${C.hurt}}.v{stroke:${C.inv};fill:${C.inv};fill-opacity:.6}.a{stroke:${C.armor};fill:${C.armor}}.o{stroke:${C.counter};fill:${C.counter};fill-opacity:.5}`
    + `.H{color:${C.hit};fill:${C.hit};opacity:.7}.G{color:${C.grab};fill:${C.grab};opacity:.75}.S{color:${C.shot};fill:${C.shot};opacity:.75}.T{color:${C.trap};fill:none;stroke:${C.trap};stroke-width:${(2 * E / PW * 2).toFixed(2)};stroke-dasharray:${(2 * E / PW * 4).toFixed(1)}}`
    + `.P{color:${C.pull};fill:none;stroke:${C.pull};stroke-width:${sw};stroke-dasharray:${(2 * E / PW * 3).toFixed(1)}}`
    + (hasSw ? `.W,.X{color:${C.sweet};fill:${C.sweet};opacity:.95}.O{color:${C.sour};fill:${C.sour};opacity:.6}`
      + `.st{font-size:${(2 * E / PW * 12).toFixed(1)}px;fill:#fff;stroke:#000;stroke-width:${(2 * E / PW).toFixed(2)};paint-order:stroke;text-anchor:middle;dominant-baseline:central}` : '');
  if (keyLine) {
    const y = H - KEY + 4;
    body += `<rect x="0" y="${y}" width="12" height="12" fill="${C.sweet}"/><text x="2" y="${y + 10}" style="font-size:10px">★</text><text x="16" y="${y + 10}">${keyLine[0]}</text>`
      + `<rect x="124" y="${y}" width="12" height="12" fill="${C.sour}" opacity=".6"/><text x="140" y="${y + 10}">${keyLine[1]}</text>`;
  }
  const defsSvg = [...defs].map(([d, id]) => `<path id="${id}" d="${d}"/>`).join('') + `<rect id="K" x="${-E}" y="${-E}" width="${2 * E}" height="${2 * E}" class="k"/>`
    + [...usedPh].map((ph) => `<rect id="L${ph[0]}" width="${PW}" height="${LAB}" fill="${C[ph]}"/>`).join('');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><title>${esc(title)}</title><style>${css}</style><defs>${defsSvg}</defs>${body}</svg>\n`;
  return { svg, every, everyStart, shown: shown.length, frameList: shown, phases: shown.map(phase), w: W, h: H, kinds: [...kinds], half: E, inset };
}
