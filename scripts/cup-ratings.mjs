// ============================================================================
//  cup-ratings.mjs -- measure the fighter ratings the cups' skipped matches use, fit them, bake them, check them
// ============================================================================
// RE-MEASURE AFTER A BALANCE UPDATE (one command, from the repo root; it stops on its own at the hour limits and keeps every finished game):
//
//     node scripts/cup-ratings.mjs all --tag 2026-12-09 --h1v1 3 --hwc 1 --hctf 3
//
// It runs, in order (each step can also be run alone, with the same --tag):
//   measure --kind 1v1   real 1v1 matches (Expert, 2 stocks, Goiky, no items, no smash balls: the conditions FIGHTER_WINRATE was always measured in),
//                        paired Swiss-style by the current table so most games are close (a close game says the most)
//   measure --kind wc    real World Cup group fixtures (the cup's own watch path: its stage pool, items, clock), random teams of 1-3, every CPU level
//   measure --kind ctf   real Flag Cup fixtures (the cup's own watch path: side bid, hiding, strategists), random 4v4 teams, the six maps, a random
//                        CPU level for each team
//   fit                  Bradley-Terry for the 1v1 table; a ridge logistic fit for the Capture the Flag table, the CPU level shifts and the map sides;
//                        the World Cup's CPU-level spread; the sim's scale (how hard the Flag Cup model has to be pushed to give the fitted odds)
//   bake                 python scripts/cup-ratings-bake.py: writes the tables into artifacts/V1/index.html (CRLF kept, binary write)
//   validate             the sims' predicted win chance against the real fixtures (out of sample: 5-fold), before (the build named by --before) and after
//
// Only the Flag Cup part (after the CTF CPUs change):   node scripts/cup-ratings.mjs all --tag <date> --h1v1 0 --hwc 0 --hctf 3
// A run is resumable: the same --tag picks up where it stopped (touch scripts/cup-ratings/<tag>/STOP to stop it cleanly).
// At most --lanes (default 2) node games run at once, at Normal priority (--prio below to yield to other jobs). Data: scripts/cup-ratings/<tag>/ (jsonl per lane, fit.json, validate.json).
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const cmd = argv[0] && !argv[0].startsWith('--') ? argv[0] : 'help';
const A = {}; for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) { const k = argv[i].slice(2), v = argv[i + 1]; A[k] = (v != null && !v.startsWith('--')) ? v : '1'; }
const SELF = fileURLToPath(import.meta.url);
const ROOT = process.cwd();
if (!fs.existsSync(path.join(ROOT, 'artifacts/V1/index.html'))) { console.error('run from the repo root (artifacts/V1/index.html not found)'); process.exit(1); }
const TAG = A.tag || new Date().toISOString().slice(0, 10);
const DIR = path.join(ROOT, 'scripts/cup-ratings', TAG);
const LANES = Math.max(1, Math.min(2, +(A.lanes || 2)));
const CTF_MAPS = ['castle', 'mines', 'factory', 'forest', 'sky', 'oak'];
// Normal priority; --prio below when other jobs on the machine come first (the owner switched both ways on 2026-12-10)
try { os.setPriority(0, os.constants.priority[A.prio === 'below' ? 'PRIORITY_BELOW_NORMAL' : 'PRIORITY_NORMAL']); } catch (e) {}

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const readJsonl = (f) => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean) : [];
// --use1v1 / --usewc / --usectf <tag>: fit and check with that kind's games from another run (e.g. the CTF games re-measured after a CTF change, the rest kept)
// (a comma list pools several runs; each game keeps its run in g.run, and its k is made unique across runs)
const dirsOf = (kind) => A['use' + kind] ? A['use' + kind].split(',').map((t) => path.join(ROOT, 'scripts/cup-ratings', t)) : [DIR];
const games = (kind) => { const ds = dirsOf(kind); return ds.flatMap((d, di) => fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.startsWith(kind + '-lane') && f.endsWith('.jsonl')).flatMap((f) => readJsonl(path.join(d, f))).map((g) => ds.length > 1 ? { ...g, run: path.basename(d), k: di * 100000 + g.k } : g) : []); };
const sig = (x) => 1 / (1 + Math.exp(-x));

// ---------------------------------------------------------------------------------------------------------------------------------
//  the game, in jsdom (the real loop; the only shims are the helper's canvas stub and, here, every playable fighter unlocked)
// ---------------------------------------------------------------------------------------------------------------------------------
const TEARDOWN_RE = /Cannot read properties of (?:undefined|null) \(reading '(?:createElement|getElementById|body|querySelector[A-Za-z]*)'\)/;
// --build <git rev>: measure on that commit's game instead of the working tree (the real matches then run exactly as that build plays them)
const BUILD_SRC = A.build && cmd !== 'validate' ? execFileSync('git', ['show', `${A.build}:artifacts/V1/index.html`], { maxBuffer: 1 << 30 }).toString('utf8') : null;
async function boot(seed, transform) {
  const { loadMonolith } = await import(pathToFileURL(path.join(ROOT, 'scripts/helpers/load-monolith.js')).href);
  const tf = BUILD_SRC ? ((src) => transform ? transform(BUILD_SRC) : BUILD_SRC) : transform;
  const { window: w } = loadMonolith(seed >>> 0, tf);
  // every playable fighter in the cups' pools (a fresh jsdom profile has most of them locked; the prize fighters stay out: ROSTER has no prize rows at boot)
  w.eval('ctfCupPool = function(){ return ROSTER.filter(function(r){ return r.play && !r.prize; }); };');
  return w;
}
const close = async (w) => { for (let i = 0; i < 3; i++) await new Promise((r) => setTimeout(r, 0)); try { w && w.close && w.close(); } catch (e) {} };
async function rosterNames() {
  const w = await boot(1);
  try { return w.eval('JSON.stringify(ROSTER.filter(function(r){ return r.play && !r.prize; }).map(function(r){ return r.name; }))'); } finally { await close(w); }
}
// the 1v1 measurement (as every FIGHTER_WINRATE bake since 11-29): Expert, 2 stocks, Goiky, items off, smash balls off; a stall (no damage, no stock lost for 45 s) is left out
const noBalls = (src) => { const a = 'bossPick:"rush", smashBalls:true };'; if (src.indexOf(a) < 0) throw new Error('smash ball anchor'); return src.replace(a, 'bossPick:"rush", smashBalls:false };'); };
// One booted game plays a lane's whole batch (booting is 2/3 of a game's time): each game starts from its own seed (simSeed), and a game played
// in a reused window comes out exactly as in a fresh one (checked 2026-12-09: the same frames, stocks, damage and positions).
async function play1v1(j, shared) {
  const { SETUP_SRC } = await import(pathToFileURL(path.join(ROOT, 'scripts/helpers/match-setup.js')).href);
  const w = shared || await boot(j.seed, noBalls);
  try {
    w.eval(SETUP_SRC); w.eval(`SIM_SEED_NEXT = ${j.seed >>> 0}; simSeed(${j.seed >>> 0}); __setupCustomMatch(${JSON.stringify([j.a, j.b])}, 2, 3, 0)`);
    let fr = 0, s0 = '', last = 0, stall = false;
    while (w.eval('running') && fr < 21600) {
      w.eval('for(var i=0;i<30;i++){ step(); if(!running) break; }'); fr += 30;
      const s = w.eval('fighters.map(function(f){ return Math.round((f._dmgDealt||0)+(f._dmgTaken||0))+":"+f.stocks; }).join("|")');
      if (s !== s0) { s0 = s; last = fr; } else if (fr - last >= 2700) { stall = true; break; }
    }
    const to = !stall && !!w.eval('running');
    const F = JSON.parse(w.eval('JSON.stringify(fighters.map(function(f){ return { name:f.name, st:(f.stocks===Infinity?999:f.stocks), pct:Math.round(f.pct), dead:!!f.dead, placement:f.placement||0 }; }))'));
    const alive = F.filter((f) => !f.dead).sort((x, y) => y.st - x.st || x.pct - y.pct);
    const win = (stall || to) ? null : (alive[0] || F.slice().sort((x, y) => x.placement - y.placement)[0]).name;
    return { w: win, stall, to, fr, reuse: !!shared };
  } finally { if (!shared) await close(w); }
}
// a World Cup group fixture, as the cup plays a watched one (watchFixture: the cup's stage pool, items, clock and CPU level)
async function playWc(j) {
  const w = await boot(j.seed);
  try {
    w.eval(`startTournament(${j.size}, 'spectate', { cup:16, cpu:${j.lvl}, pcam:0 });`);
    w.eval(`(function(){ var fx = TOURNEY.fixtures[0], row = function(n){ var r = ROSTER.find(function(x){ return x.name === n; }); if(!r) throw new Error('no fighter ' + n); return r; };
      fx.a.members = ${JSON.stringify(j.A)}.map(row); fx.b.members = ${JSON.stringify(j.B)}.map(row); fx.a.name = teamName(fx.a.members, fx.a.id); fx.b.name = teamName(fx.b.members, fx.b.id); watchFixture(fx); })()`);
    const st = w.eval('stage && stage.id');
    let fr = 0;
    while (!w.eval('TOURNEY.fixtures[0].played') && fr < 40000) { w.eval('for(var i=0;i<60;i++) step();'); fr += 60; }
    const r = JSON.parse(w.eval('JSON.stringify(TOURNEY.fixtures[0].result || null)'));
    return { r, stage: st, fr, to: !r };
  } finally { await close(w); }
}
// a Flag Cup fixture, as the cup plays a watched one (ctfCupWatch: side bid, hiding, the strategists, each team's CPU level, the group cap)
async function playCtf(j) {
  const w = await boot(j.seed);
  try {
    w.eval(`CTFCUP = ctfCupClean({ teams:4, size:${j.A.length}, map:'${j.map}', cpu:1, gCap:${j.cap || 8}, kCap:12, slots:[${JSON.stringify(j.A)}, ${JSON.stringify(j.B)}, [], []], skill:[${j.la}, ${j.lb}, -1, -1] }); ctfCupStart();`);
    const fi = w.eval('TOURNEY.fixtures.findIndex(function(f){ return f.a.id === 0 && f.b.id === 1; })');
    if (fi < 0) throw new Error('fixture 0 v 1 not found');
    const got = JSON.parse(w.eval(`JSON.stringify([TOURNEY.fixtures[${fi}].a.members.map(function(m){ return m.name; }), TOURNEY.fixtures[${fi}].b.members.map(function(m){ return m.name; })])`));
    if (got[0].join() !== j.A.join() || got[1].join() !== j.B.join()) throw new Error('teams not seated as asked: ' + JSON.stringify(got));
    w.eval(`watchFixture(TOURNEY.fixtures[${fi}])`);
    let steps = 0, narrow = null, sides = null, need = null;
    const limit = ((j.cap || 8) * 3600) + 9000;
    const t0 = Date.now(), wallCap = +(A.ctfwall || 40) * 60e3;   // (a match the CPUs' path planning stalls past the wall cap is left out: to)
    while (w.eval('!!CTF.cupFix') && steps < limit && Date.now() - t0 < wallCap) {
      w.eval('for(var i=0;i<120;i++){ step(); if(!CTF.cupFix) break; }'); steps += 120;
      if (narrow == null) narrow = w.eval('(CTF.nav && CTF.nav.ready && CTF.map) ? ctfPlanNarrow(CTF.nav, CTF.map) : null');
      if (sides == null) sides = JSON.parse(w.eval('JSON.stringify(CTF.bidRes ? { sd:CTF.bidRes.sd, win:CTF.bidRes.win, pay:CTF.bidRes.pay } : null)'));
      if (need == null) need = JSON.parse(w.eval('JSON.stringify(CTF.live && CTF.live.phase === "play" ? [ctfNeed(CTF.live, 0), ctfNeed(CTF.live, 1)] : null)'));
    }
    const fx = JSON.parse(w.eval(`JSON.stringify({ r:TOURNEY.fixtures[${fi}].result || null, how:TOURNEY.fixtures[${fi}].how || '', plans:(TOURNEY.fixtures[${fi}].plans||[]).map(function(p){ return p && p.id; }) })`));
    return { r: fx.r, how: fx.how, plans: fx.plans, steps, narrow, sides, need, to: !fx.r };
  } finally { await close(w); }
}

// ---------------------------------------------------------------------------------------------------------------------------------
//  the schedules (deterministic from --seed; the run order is the schedule's order, so a run stopped early is still balanced)
// ---------------------------------------------------------------------------------------------------------------------------------
function bakedTable(src) {
  const blk = src.slice(src.indexOf('const FIGHTER_WINRATE = {'), src.indexOf('const FIGHTER_WINRATE_MEAN'));
  const o = {}; for (const m of blk.matchAll(/"([^"]+)": ([0-9.]+)/g)) o[m[1]] = +m[2]; return o;
}
function jobs1v1(names, seed, rounds) {
  // Swiss-style: each round, everyone is sorted by the current table (z-score) plus noise (sd 0.8) and paired with a neighbour, sides alternating.
  // The noise keeps the pairings mixing across the whole roster (Bradley-Terry needs a connected web of games); the sort keeps most games close.
  const tab = bakedTable(fs.readFileSync(path.join(ROOT, 'artifacts/V1/index.html'), 'utf8'));
  const vals = names.map((n) => tab[n] != null ? tab[n] : 0.203), m = vals.reduce((a, b) => a + b, 0) / vals.length, sd = Math.sqrt(vals.reduce((a, b) => a + (b - m) ** 2, 0) / vals.length) || 1;
  const z = Object.fromEntries(names.map((n, i) => [n, (vals[i] - m) / sd]));
  const rnd = mulberry32(seed), gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  const out = [];
  for (let r = 0; r < rounds; r++) {
    const order = names.map((n) => [n, z[n] + 0.8 * gauss()]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
    if (order.length % 2) order.splice(Math.floor(rnd() * order.length), 1);   // an odd roster: one sits the round out
    for (let i = 0; i + 1 < order.length; i += 2) { const s = (rnd() < 0.5); out.push({ k: out.length, a: s ? order[i] : order[i + 1], b: s ? order[i + 1] : order[i], seed: Math.floor(rnd() * 2 ** 31) }); }
  }
  return out;
}
function jobsWc(names, seed, n) {
  const rnd = mulberry32(seed), out = [];
  const pick = (k, not) => { const o = []; while (o.length < k) { const x = names[Math.floor(rnd() * names.length)]; if (!o.includes(x) && !not.includes(x)) o.push(x); } return o; };
  for (let i = 0; i < n; i++) { const size = 1 + (i % 3), lvl = Math.floor(i / 3) % 4, A = pick(size, []), B = pick(size, A); out.push({ k: i, size, lvl, A, B, seed: Math.floor(rnd() * 2 ** 31) }); }
  return out;
}
function jobsCtf(names, seed, n) {
  // 2 x --ctfsize different fighters a fixture (default 5 a side: the owner's Flag Cups are 5v5 since 2026-12-10; the 12-09/12-10 runs were 4v4), cut in two; maps in turn; each team's CPU level drawn on its own (0 Easy .. 3 Expert), so level gaps are measured too
  const rnd = mulberry32(seed), out = [], sz = Math.max(2, Math.min(8, +(A.ctfsize || 5)));
  for (let i = 0; i < n; i++) {
    const p = names.slice(); for (let k = p.length - 1; k > 0; k--) { const q = Math.floor(rnd() * (k + 1)); [p[k], p[q]] = [p[q], p[k]]; }
    out.push({ k: i, map: CTF_MAPS[i % CTF_MAPS.length], A: p.slice(0, sz), B: p.slice(sz, 2 * sz), la: Math.floor(rnd() * 4), lb: Math.floor(rnd() * 4), cap: 8, seed: Math.floor(rnd() * 2 ** 31) });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------------------------
//  measure: --lanes node processes at once, each a chain of short-lived workers (a fresh process every few games keeps memory flat)
// ---------------------------------------------------------------------------------------------------------------------------------
function guardTeardown() {
  process.on('unhandledRejection', (err) => { const m = (err && err.message) || String(err); if (TEARDOWN_RE.test(m)) return; console.error('UNHANDLED', err); process.exit(1); });
  process.on('uncaughtException', (err) => { const m = (err && err.message) || String(err); if (TEARDOWN_RE.test(m)) return; console.error('UNCAUGHT', err); process.exit(1); });
}
// play this lane's next games (at most max), each in a fresh game; one line per game, written as soon as it ends
async function lanePlay(kind, J, out, lane, of, max, deadline) {
  const done = new Set(games(kind).map((g) => g.k));   // (every lane's file: a run resumed with another lane count never plays a game twice)
  let ran = 0, shared = null;
  for (const j of (A.reverse ? J.slice().reverse() : J)) {
    if (j.k % of !== lane || done.has(j.k)) continue;
    if (ran >= max || Date.now() > deadline || fs.existsSync(path.join(path.dirname(out), 'STOP'))) break;
    ran++; const t0 = Date.now(); let res;
    try { if (kind === '1v1' && !shared) shared = await boot(j.seed, noBalls); res = kind === '1v1' ? await play1v1(j, shared) : kind === 'wc' ? await playWc(j) : await playCtf(j); }
    catch (e) { res = { err: String(e && e.message || e).slice(0, 300) }; if (shared) { await close(shared); shared = null; } }
    fs.appendFileSync(out, JSON.stringify(Object.assign({}, j, res, { wall: Math.round((Date.now() - t0) / 1000) })) + '\n');
  }
  if (shared) await close(shared);
  return ran;
}
async function worker() {
  guardTeardown();
  await lanePlay(A.worker, JSON.parse(fs.readFileSync(A.jobs, 'utf8')), A.out, +A.lane, +A.of, +A.max, +A.deadline);
  process.exit(0);
}
async function measure(kind, hours) {
  if (!(hours > 0)) return;
  guardTeardown();
  fs.mkdirSync(DIR, { recursive: true });
  const names = JSON.parse(await rosterNames());
  const jf = path.join(DIR, kind + '-jobs.json');
  if (!fs.existsSync(jf)) {
    const seed = +(A.seed || 20261209) + (kind === '1v1' ? 0 : kind === 'wc' ? 1 : 2);
    const J = kind === '1v1' ? jobs1v1(names, seed, +(A.rounds || 80)) : kind === 'wc' ? jobsWc(names, seed, +(A.nwc || 600)) : jobsCtf(names, seed, +(A.nctf || 600));
    fs.writeFileSync(jf, JSON.stringify(J));
  }
  const deadline = Date.now() + hours * 3600e3, per = kind === 'ctf' ? 1 : kind === '1v1' ? 40 : 8, J = JSON.parse(fs.readFileSync(jf, 'utf8'));
  const lane0 = +(A.lane0 || 0);   // (two runs side by side, each with --lanes 1, take different lane numbers: --lane0 1)
  console.log(`measure ${kind}: ${LANES} lane(s), until ${new Date(deadline).toLocaleTimeString()} (${DIR})`);
  // At most LANES node processes in all: the first lane plays in this process, each other lane in a chain of short-lived child processes (one at a time).
  const OF = Math.max(LANES, +(A.of || LANES));
  await Promise.all(Array.from({ length: LANES }, (_, li) => (async () => {
    const lane = lane0 + li, out = path.join(DIR, `${kind}-lane${lane}.jsonl`);
    for (;;) {
      if (Date.now() > deadline || fs.existsSync(path.join(DIR, 'STOP'))) break;
      const before = readJsonl(out).length;
      if (li === 0) { await new Promise((r) => setTimeout(r, 50)); await lanePlay(kind, J, out, lane, OF, per, deadline); }
      else await new Promise((res) => { const c = spawn(process.execPath, [SELF, 'work', '--worker', kind, '--jobs', jf, '--out', out, '--lane', String(lane), '--of', String(OF), '--max', String(per), '--deadline', String(deadline), '--tag', TAG, '--prio', A.prio || 'normal'].concat(A.build ? ['--build', A.build] : []).concat(A.reverse ? ['--reverse', '1'] : []), { stdio: ['ignore', 'inherit', 'inherit'] }); c.on('exit', res); });
      const now = readJsonl(out).length; if (now === before) break;
      if (now % 40 < per || kind === 'ctf') console.log(`  ${kind} lane ${lane}: ${now} games (${new Date().toLocaleTimeString()})`);
    }
  })()));
  console.log(`measure ${kind}: ${games(kind).length} games in ${DIR}`);
}

// ---------------------------------------------------------------------------------------------------------------------------------
//  fit
// ---------------------------------------------------------------------------------------------------------------------------------
// Bradley-Terry, MAP with a weak normal prior (sd 2 logits, so an unbeaten fighter gets a finite number); Newton on each strength in turn.
function fitBT(names, pairs, priorSd = 2) {
  const idx = Object.fromEntries(names.map((n, i) => [n, i])), th = names.map(() => 0), opp = names.map(() => []);
  for (const [w, l] of pairs) { if (idx[w] == null || idx[l] == null) continue; opp[idx[w]].push([idx[l], 1]); opp[idx[l]].push([idx[w], 0]); }
  for (let it = 0; it < 500; it++) {
    let mx = 0;
    for (let i = 0; i < names.length; i++) { let g = -th[i] / priorSd ** 2, h = 1 / priorSd ** 2; for (const [j, y] of opp[i]) { const p = sig(th[i] - th[j]); g += y - p; h += p * (1 - p); } const d = g / h; th[i] += d; mx = Math.max(mx, Math.abs(d)); }
    const m = th.reduce((a, b) => a + b, 0) / th.length; for (let i = 0; i < th.length; i++) th[i] -= m;
    if (mx < 1e-8) break;
  }
  return names.map((n, i) => { let h = 1 / priorSd ** 2; for (const [j] of opp[i]) { const p = sig(th[i] - th[j]); h += p * (1 - p); } const p = sig(th[i]); return { name: n, theta: th[i], seTheta: 1 / Math.sqrt(h), rate: p, se: p * (1 - p) / Math.sqrt(h), games: opp[i].length, wins: opp[i].filter((x) => x[1]).length }; });
}
// the scale the World Cup was tuned on (rank-from-1v1.mjs, unchanged): shrink each rate toward the mean by its own noise, z-score, map onto the 09-15 bake's mean / sd
function toCupScale(rows) {
  const like = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/balance-ranking-2026-09-15-final.json'), 'utf8')).ranking.map((r) => r.winRate);
  const tMean = like.reduce((a, b) => a + b, 0) / like.length, tSd = Math.sqrt(like.reduce((a, b) => a + (b - tMean) ** 2, 0) / like.length);
  const wr = rows.map((r) => 100 * r.rate), se = rows.map((r) => 100 * r.se);
  const mean = wr.reduce((a, b) => a + b, 0) / wr.length, obsVar = wr.reduce((a, b) => a + (b - mean) ** 2, 0) / wr.length, noiseVar = se.reduce((a, b) => a + b * b, 0) / se.length;
  const tau2 = Math.max(obsVar - noiseVar, 1), shrunk = wr.map((x, i) => mean + (x - mean) * tau2 / (tau2 + se[i] ** 2));
  const sM = shrunk.reduce((a, b) => a + b, 0) / shrunk.length, sS = Math.sqrt(shrunk.reduce((a, b) => a + (b - sM) ** 2, 0) / shrunk.length) || 1;
  return { table: Object.fromEntries(rows.map((r, i) => [r.name, Math.max(0, Math.min(1, tMean + tSd * (shrunk[i] - sM) / sS))])), tMean, tSd, tau: Math.sqrt(tau2), noise: Math.sqrt(noiseVar), perPoint: tSd / sS };
}
// The Capture the Flag fit: logit P(A wins) = mean(theta of A's four) - mean(theta of B's four) + L[level A] - L[level B] + S*(value of A's half - value of B's half),
// with theta_i = a*g_i + d_i: g_i the fighter's general (1v1) strength, a how much of it carries into CTF (fitted), d_i its own CTF part, shrunk toward 0 by a
// normal prior of sd tau (picked by 5-fold cross-validated log loss). A draw counts half a win. Fitted by Newton's method on all parameters at once.
function ctfRows(G, sideVal) {
  return G.filter((g) => g.r && !g.err).map((g) => {
    const y = g.r.sa > g.r.sb ? 1 : g.r.sb > g.r.sa ? 0 : 0.5;
    const v = sideVal[g.map] || [0.5, 0.5], sd = g.sides && g.sides.sd ? g.sides.sd : [0, 1];
    return { k: g.k, A: g.A, B: g.B, la: g.la, lb: g.lb, dv: v[sd[0]] - v[sd[1]], map: g.map, y };
  });
}
function fitCtf(rows, names, gen, tau) {
  const idx = Object.fromEntries(names.map((n, i) => [n, i])), N = names.length, P = N + 1 + 3 + 1;   // d_0..d_N-1, a, L1..L3, S
  const x = new Float64Array(P);
  const feat = (r) => { const f = new Map(); const add = (k, v) => f.set(k, (f.get(k) || 0) + v);
    for (const n of r.A) { add(idx[n], 0.25); add(N, 0.25 * (gen[n] || 0)); } for (const n of r.B) { add(idx[n], -0.25); add(N, -0.25 * (gen[n] || 0)); }
    if (r.la > 0) add(N + r.la, 1); if (r.lb > 0) add(N + r.lb, -1); add(N + 4, r.dv); return f; };
  const F = rows.map(feat);
  for (let it = 0; it < 60; it++) {
    const g = new Float64Array(P), H = Array.from({ length: P }, () => new Float64Array(P));
    for (let i = 0; i < N; i++) { g[i] -= x[i] / tau ** 2; H[i][i] += 1 / tau ** 2; }
    for (let k = N; k < P; k++) { g[k] -= x[k] / 100; H[k][k] += 1 / 100; }   // (a flat prior on the few shared terms)
    rows.forEach((r, ri) => { let z = 0; for (const [k, v] of F[ri]) z += x[k] * v; const p = sig(z), e = r.y - p, w = p * (1 - p);
      for (const [k, v] of F[ri]) { g[k] += e * v; for (const [k2, v2] of F[ri]) H[k][k2] += w * v * v2; } });
    const d = solve(H, g); let mx = 0; for (let k = 0; k < P; k++) { x[k] += d[k]; mx = Math.max(mx, Math.abs(d[k])); }
    if (mx < 1e-9) { const cov = invDiag(H); return pack(x, cov); }
  }
  return pack(x, invDiag(hessAt(x)));
  function hessAt() { return Array.from({ length: P }, (_, i) => { const r = new Float64Array(P); r[i] = 1; return r; }); }
  function pack(x, cov) {
    const theta = {}, se = {};
    names.forEach((n, i) => { theta[n] = x[N] * (gen[n] || 0) + x[i]; se[n] = Math.sqrt(cov[i] + (gen[n] || 0) ** 2 * cov[N]); });
    return { theta, se, a: x[N], aSe: Math.sqrt(cov[N]), L: [0, x[N + 1], x[N + 2], x[N + 3]], LSe: [0, Math.sqrt(cov[N + 1]), Math.sqrt(cov[N + 2]), Math.sqrt(cov[N + 3])], S: x[N + 4], SSe: Math.sqrt(cov[N + 4]), tau };
  }
}
function solve(H, g) {   // Gaussian elimination with partial pivoting (P is ~120)
  const n = g.length, M = H.map((r, i) => { const o = Array.from(r); o.push(g[i]); return o; });
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]];
    const d = M[c][c] || 1e-12; for (let r = c + 1; r < n; r++) { const f = M[r][c] / d; if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; } }
  const x = new Array(n).fill(0); for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]; x[r] = s / (M[r][r] || 1e-12); } return x;
}
function invDiag(H) { const n = H.length; return Array.from({ length: n }, (_, i) => { const e = new Array(n).fill(0); e[i] = 1; return solve(H, e)[i]; }); }
const ctfPredict = (fit, r) => sig(r.A.reduce((s, n) => s + 0.25 * (fit.theta[n] || 0), 0) - r.B.reduce((s, n) => s + 0.25 * (fit.theta[n] || 0), 0) + fit.L[r.la] - fit.L[r.lb] + fit.S * r.dv);
const logloss = (p, y) => -(y * Math.log(Math.max(1e-9, p)) + (1 - y) * Math.log(Math.max(1e-9, 1 - p)));
const folds = (rows, K = 5) => rows.map((r) => r.k % K);

// The World Cup: a team's strength is 1 + the sum of fighterRating (RATING_BASE + RATING_SPREAD*(rate - mean), clamped); the sim races the two to the
// group stocks, each stock to A with chance sA/(sA+sB). Fitted here: k[level], the share of the table's spread that shows at that CPU level.
const RB = 0.75, RS = 3.20, RC = [0.20, 2.50];
function wcStrength(team, tab, mean, k) { let s = 1; for (const n of team) { const wr = tab[n] != null ? tab[n] : mean; s += Math.max(RC[0], Math.min(RC[1], RB + k * RS * (wr - mean))); } return Math.max(0.01, s); }
function raceP(q, n) { let p = 0, c = 1; for (let j = 0; j < n; j++) { if (j) c = c * (n - 1 + j) / j; p += c * q ** n * (1 - q) ** j; } return p; }
const wcRows = (G) => G.filter((g) => g.r && !g.err).map((g) => ({ k: g.k, A: g.A, B: g.B, lvl: g.lvl, size: g.size, stage: g.stage, y: g.r.sa > g.r.sb ? 1 : g.r.sb > g.r.sa ? 0 : 0.5 }));
const wcP = (r, tab, mean, k) => { const a = wcStrength(r.A, tab, mean, k), b = wcStrength(r.B, tab, mean, k); return raceP(a / (a + b), 2); };
function fitWcK(rows, tab, mean) {
  const ks = []; for (let k = 0; k <= 3.0001; k += 0.05) ks.push(+k.toFixed(2));
  const best = (rs) => { let bk = 1, bl = Infinity; for (const k of ks) { const l = rs.reduce((s, r) => s + logloss(wcP(r, tab, mean, k), r.y), 0); if (l < bl) { bl = l; bk = k; } } return bk; };
  return [0, 1, 2, 3].map((L) => { const rs = rows.filter((r) => r.lvl === L); return rs.length >= 10 ? best(rs) : 1; });
}

// for every Flag Cup team size (2..8): the fit says a power gap D gives logistic(D) at any size (measured at the sizes played; an assumption at the others)
async function simScaleBySize() { const by = {}; for (const n of (A.sizes || '2,3,4,5,6,7,8').split(',').map(Number)) { by[n] = await simScale(n); console.log(`  sim scale, ${n} a side: c ${by[n].c.toFixed(3)}`); } return by; }
async function simScale(size = 4) {
  // How hard the Flag Cup model has to be pushed: the model's chance for A when A's rating share is exp(c*D) against exp(0), measured over its own dice,
  // so that c makes the model give logistic(D) (what the fit says). Teams are otherwise identical (the same traits), on a map with no sides.
  const w = await boot(7);
  try {
    w.eval(`CTFCUP = ctfCupClean({ teams:4, size:${size}, map:'castle', cpu:1, gCap:8, kCap:12 }); ctfCupStart(); simSeed(99);`);
    const Ds = [-1.2, -0.6, -0.3, 0, 0.3, 0.6, 1.2], n = +(A.simn || 200), out = [];
    for (const D of Ds) {
      const p = w.eval(`(function(){ var fx = TOURNEY.fixtures[0], w = 0; for(var i = 0; i < ${n}; i++){ var f = { a:fx.a, b:fx.b, kind:'group', map:'castle' }; TOURNEY.ctf.memo = {};
        TOURNEY.ctf.feat = {}; TOURNEY.ctf.feat[fx.a.id] = { n:${size}, rat:Math.exp(${D}), w:90, kb:7, reach:0, shoot:0 }; TOURNEY.ctf.feat[fx.b.id] = { n:${size}, rat:1, w:90, kb:7, reach:0, shoot:0 };
        var r = ctfStratSim(f); w += r.win === 0 ? 1 : r.win < 0 ? 0.5 : 0; } return w / ${n}; })()`);
      out.push({ D, p });
    }
    // the model's logit is near-linear in log(rat ratio): slope (and the model's own lean to team A, its intercept) by least squares
    const L = out.map((o) => { const p = Math.min(0.98, Math.max(0.02, o.p)); return Math.log(p / (1 - p)); }), mD = Ds.reduce((a, b) => a + b, 0) / Ds.length, mL = L.reduce((a, b) => a + b, 0) / L.length;
    let sxy = 0, sxx = 0; Ds.forEach((D, i) => { sxy += (D - mD) * (L[i] - mL); sxx += (D - mD) ** 2; });
    const slope = sxy / sxx; return { curve: out, slope, lean: mL - slope * mD, c: 1 / slope };
  } finally { await close(w); }
}

async function fit() {
  const names = JSON.parse(await rosterNames()), prev = fs.existsSync(path.join(DIR, 'fit.json')) ? JSON.parse(fs.readFileSync(path.join(DIR, 'fit.json'), 'utf8')) : {};
  const out = { when: new Date().toISOString(), tag: TAG };
  // 1. the general table
  const G1 = games('1v1').filter((g) => g.w && !g.err);
  if (G1.length) {
    const bt = fitBT(names, G1.map((g) => [g.w, g.w === g.a ? g.b : g.a]));
    const sc = toCupScale(bt);
    out.general = { games: G1.length, left: games('1v1').length - G1.length, rows: bt.map((r) => ({ ...r, cup: sc.table[r.name] })), scale: { mean: sc.tMean, sd: sc.tSd, tau: sc.tau, noise: sc.noise, perPoint: sc.perPoint } };
    const se = bt.map((r) => r.se).sort((a, b) => a - b); out.general.seMedian = se[Math.floor(se.length / 2)]; out.general.seMax = se[se.length - 1];
  } else if (prev.general) out.general = prev.general;
  const genTheta = out.general ? Object.fromEntries(out.general.rows.map((r) => [r.name, r.theta])) : {};
  // 2. map sides (the maps' own data) and narrowness (measured in the CTF games: the share of the map's ways under 300 px, as ctfPlanNarrow reads it)
  const w = await boot(3);
  let sideVal; try { sideVal = JSON.parse(w.eval(`JSON.stringify(Object.fromEntries(${JSON.stringify(CTF_MAPS)}.map(function(k){ return [k, CTF_MAPS[k].asym && CTF_MAPS[k].asym.value ? CTF_MAPS[k].asym.value : [0.5, 0.5]]; })))`)); } finally { await close(w); }
  const GC = games('ctf');
  const narrow = {}; for (const m of CTF_MAPS) { const v = GC.filter((g) => g.map === m && g.narrow != null).map((g) => g.narrow); narrow[m] = v.length ? Math.round(1000 * v.reduce((a, b) => a + b, 0) / v.length) / 1000 : null; }
  out.maps = { sideVal, narrow };
  // 3. the CTF table
  const rows = ctfRows(GC, sideVal);
  if (rows.length) {
    const fo = folds(rows), taus = [0.1, 0.25, 0.5, 1, 2, 4];   // (0.1: next to no CTF part of its own, only the 1v1 strength carried over)
    const cvLoss = taus.map((t) => { let l = 0; for (let f = 0; f < 5; f++) { const tr = rows.filter((_, i) => fo[i] !== f), te = rows.filter((_, i) => fo[i] === f); if (!tr.length || !te.length) continue; const ft = fitCtf(tr, names, genTheta, t); l += te.reduce((s, r) => s + logloss(ctfPredict(ft, r), r.y), 0); } return l / rows.length; });
    const tau = taus[cvLoss.indexOf(Math.min(...cvLoss))], ft = fitCtf(rows, names, genTheta, tau);
    const tm = names.reduce((s, n) => s + ft.theta[n], 0) / names.length;
    out.ctf = { games: rows.length, left: GC.length - rows.length, tau, cvLoss: Object.fromEntries(taus.map((t, i) => [t, +cvLoss[i].toFixed(4)])), a: ft.a, aSe: ft.aSe, L: ft.L, LSe: ft.LSe, S: ft.S, SSe: ft.SSe,
      rows: names.map((n) => ({ name: n, theta: ft.theta[n] - tm, se: ft.se[n], games: rows.filter((r) => r.A.includes(n) || r.B.includes(n)).length })) };
    out.ctf.scale = prev.ctf && prev.ctf.scale && prev.ctf.scale.bySize && !A.rescale ? prev.ctf.scale : { bySize: await simScaleBySize() };
    out.ctf.sizes = GC.reduce((o, g) => { if (g.A) o[g.A.length] = (o[g.A.length] || 0) + 1; return o; }, {});
  } else if (prev.ctf) out.ctf = prev.ctf;
  // 4. the World Cup's CPU-level spread
  const WR = wcRows(games('wc'));
  if (WR.length && out.general) {
    const tab = Object.fromEntries(out.general.rows.map((r) => [r.name, r.cup])), mean = Object.values(tab).reduce((a, b) => a + b, 0) / names.length;
    // three ways, each scored out of sample (5 folds, log loss, a draw as half a win): no level term (k 1), one k for every level, a k per level.
    // The one that predicts best is baked; with too few fixtures that is k 1 (the table as it is), which is a measured answer, not a default.
    const fo = folds(WR), ll = (P) => WR.reduce((s, r, i) => s + logloss(P[i], r.y), 0) / WR.length;
    const pooled = (rs) => { const k = fitWcK(rs.map((r) => ({ ...r, lvl: 0 })), tab, mean)[0]; return [k, k, k, k]; };
    const cv = (how) => { const ks = [0, 1, 2, 3, 4].map((f) => { const tr = WR.filter((_, q) => fo[q] !== f); return how === 'one' ? [1, 1, 1, 1] : how === 'pooled' ? pooled(tr) : fitWcK(tr, tab, mean); }); return ll(WR.map((r, i) => wcP(r, tab, mean, ks[fo[i]][r.lvl]))); };
    const cvs = { one: cv('one'), pooled: cv('pooled'), perLevel: cv('perLevel') }, pick = Object.keys(cvs).reduce((a, b) => cvs[b] < cvs[a] - 1e-9 ? b : a, 'one');
    const kAll = { one: [1, 1, 1, 1], pooled: pooled(WR), perLevel: fitWcK(WR, tab, mean) };
    out.wc = { games: WR.length, draws: WR.filter((r) => r.y === 0.5).length, cv: cvs, pick, kMeasured: kAll, k: kAll[pick], n: [0, 1, 2, 3].map((L) => WR.filter((r) => r.lvl === L).length) };
  } else if (prev.wc) out.wc = prev.wc;
  fs.writeFileSync(path.join(DIR, 'fit.json'), JSON.stringify(out, null, 1));
  console.log(`fit -> ${path.join(DIR, 'fit.json')}`);
  if (out.general) console.log(`  general: ${out.general.games} games, median se ${(100 * out.general.seMedian).toFixed(1)} pts (chance to beat an average fighter)`);
  if (out.ctf) console.log(`  ctf: ${out.ctf.games} games, tau ${out.ctf.tau}, carry-over a ${out.ctf.a.toFixed(2)}+-${out.ctf.aSe.toFixed(2)}, levels ${out.ctf.L.map((x) => x.toFixed(2)).join('/')}, side ${out.ctf.S.toFixed(2)}+-${out.ctf.SSe.toFixed(2)}, sizes played ${JSON.stringify(out.ctf.sizes)}, sim c by size ${Object.entries(out.ctf.scale.bySize).map(([n, v]) => n + ':' + v.c.toFixed(2)).join(' ')}`);
  if (out.wc) console.log(`  wc: ${out.wc.games} games (${out.wc.draws} draws); out-of-sample log loss: no level term ${out.wc.cv.one.toFixed(4)}, one k ${out.wc.cv.pooled.toFixed(4)}, k per level ${out.wc.cv.perLevel.toFixed(4)} -> ${out.wc.pick}: spread by level ${out.wc.k.join('/')} (n ${out.wc.n.join('/')})`);
}

// ---------------------------------------------------------------------------------------------------------------------------------
//  validate: each real fixture's predicted chance, before and after, against what happened (a draw counts half). The "after" CTF and World Cup
//  numbers are out of sample: the fixture's fold is left out of the fit that predicts it. Brier score, log loss and a binned table.
// ---------------------------------------------------------------------------------------------------------------------------------
async function ctfSimP(w, j, n, tables) {
  if (tables) w.eval(`(function(t){ for(var k in FIGHTER_CTF_RATING) delete FIGHTER_CTF_RATING[k]; Object.assign(FIGHTER_CTF_RATING, t.rat); CTF_LEVEL_SHIFT.splice(0, 4, t.L[0], t.L[1], t.L[2], t.L[3]); })(${JSON.stringify(tables)})`);
  return w.eval(`(function(){ var row = function(n){ return ROSTER.find(function(x){ return x.name === n; }); }, w = 0;
    var ta = { id:0, name:'A', members:${JSON.stringify(j.A)}.map(row), skill:${j.la}, strat:null }, tb = { id:1, name:'B', members:${JSON.stringify(j.B)}.map(row), skill:${j.lb}, strat:null };
    for(var i = 0; i < ${n}; i++){ TOURNEY.ctf.memo = {}; TOURNEY.ctf.feat = {}; simSeed(${j.seed} + i*7919); var r = ctfStratSim({ a:ta, b:tb, kind:'group', map:'${j.map}' }); w += r.win === 0 ? 1 : r.win < 0 ? 0.5 : 0; }
    return w / ${n}; })()`);
}
function calib(P, Y) {
  const bins = [[0, 0.2], [0.2, 0.35], [0.35, 0.5], [0.5, 0.65], [0.65, 0.8], [0.8, 1.0001]];
  const brier = P.reduce((s, p, i) => s + (p - Y[i]) ** 2, 0) / P.length, ll = P.reduce((s, p, i) => s + logloss(Math.min(0.99, Math.max(0.01, p)), Y[i]), 0) / P.length;
  const tab = bins.map(([a, b]) => { const ii = P.map((p, i) => i).filter((i) => P[i] >= a && P[i] < b); return { bin: `${Math.round(a * 100)}-${Math.min(100, Math.round(b * 100))}%`, n: ii.length, pred: ii.length ? ii.reduce((s, i) => s + P[i], 0) / ii.length : null, real: ii.length ? ii.reduce((s, i) => s + Y[i], 0) / ii.length : null }; });
  return { n: P.length, brier, logloss: ll, coin: 0.25, bins: tab };
}
async function validate() {
  const F = JSON.parse(fs.readFileSync(path.join(DIR, 'fit.json'), 'utf8')), names = JSON.parse(await rosterNames()), out = {};
  const before = A.before || 'HEAD';   // the build to compare with (git rev); default: the last commit
  const oldSrc = execFileSync('git', ['show', `${before}:artifacts/V1/index.html`], { maxBuffer: 1 << 30 }).toString('utf8');
  const oldTab = bakedTable(oldSrc), oldMean = +(oldSrc.match(/const FIGHTER_WINRATE_MEAN = ([0-9.]+)/) || [0, 0.203])[1];
  // World Cup
  const WR = wcRows(games('wc'));
  if (WR.length && F.general) {
    const tab = Object.fromEntries(F.general.rows.map((r) => [r.name, r.cup])), mean = Object.values(tab).reduce((a, b) => a + b, 0) / names.length, fo = folds(WR);
    const Pb = WR.map((r) => wcP(r, oldTab, oldMean, 1)), Pn = WR.map((r) => wcP(r, tab, mean, 1));
    const kf = [0, 1, 2, 3, 4].map((f) => { const tr = WR.filter((_, q) => fo[q] !== f); if (F.wc.pick === 'one') return [1, 1, 1, 1]; if (F.wc.pick === 'pooled') { const k = fitWcK(tr.map((r) => ({ ...r, lvl: 0 })), tab, mean)[0]; return [k, k, k, k]; } return fitWcK(tr, tab, mean); });
    const Pa = WR.map((r, i) => wcP(r, tab, mean, kf[fo[i]][r.lvl]));
    const Y = WR.map((r) => r.y);
    const D = WR.map((r, i) => i).filter((i) => Y[i] !== 0.5), dsub = (P) => calib(D.map((i) => P[i]), D.map((i) => Y[i]));
    const acc = (P) => D.filter((i) => (P[i] > 0.5) === (Y[i] === 1)).length / Math.max(1, D.length);
    out.wc = { draws: WR.length - D.length, decisive: { before: dsub(Pb), after: dsub(Pa), accBefore: acc(Pb), accAfter: acc(Pa) }, before: calib(Pb, Y), freshTableOnly: calib(Pn, Y), after: calib(Pa, Y), byLevel: [0, 1, 2, 3].map((L) => { const ii = WR.map((r, i) => i).filter((i) => WR[i].lvl === L); return { lvl: L, n: ii.length, before: calib(ii.map((i) => Pb[i]), ii.map((i) => Y[i])).brier, after: calib(ii.map((i) => Pa[i]), ii.map((i) => Y[i])).brier }; }),
      byStage: Object.entries(WR.reduce((o, r, i) => { (o[r.stage] = o[r.stage] || []).push(i); return o; }, {})).map(([st, ii]) => ({ stage: st, n: ii.length, after: calib(ii.map((i) => Pa[i]), ii.map((i) => Y[i])).brier })) };
    // timing of a skipped World Cup fixture (the real simGroupMatch, new build)
    const w = await boot(5);
    try { w.eval(`startTournament(3, 'spectate', { cup:16, cpu:1 });`); const t0 = Date.now(), n = 2000; w.eval(`(function(){ for(var i=0;i<${n};i++){ var fx = TOURNEY.fixtures[i % TOURNEY.fixtures.length]; var a = fx.a, b = fx.b; var s = teamStrength(a) + teamStrength(b); } })()`); out.wc.msPerSkip = (Date.now() - t0) / n; } finally { await close(w); }
  }
  // Flag Cup
  const GC = games('ctf'), rows = ctfRows(GC, F.maps.sideVal);
  if (rows.length) {
    const genTheta = Object.fromEntries(F.general.rows.map((r) => [r.name, r.theta])), fo = folds(rows), n = +(A.vn || 40);
    const byK = Object.fromEntries(GC.map((g) => [g.k, g]));
    const wOld = await boot(11, () => oldSrc), wNew = await boot(11);
    try {
      for (const ww of [wOld, wNew]) ww.eval(`CTFCUP = ctfCupClean({ teams:4, size:4, map:'castle', cpu:1, gCap:8, kCap:12 }); ctfCupStart();`);
      const Pb = [], Pa = [], Pi = [], tb = [], ta = [];
      const full = { rat: Object.fromEntries(F.ctf.rows.map((r) => [r.name, r.theta])), L: F.ctf.L };
      const fits = [0, 1, 2, 3, 4].map((f) => fitCtf(rows.filter((_, q) => fo[q] !== f), names, genTheta, F.ctf.tau));
      const tabs = fits.map((ft) => { const tm = names.reduce((s, nm) => s + ft.theta[nm], 0) / names.length; return { rat: Object.fromEntries(names.map((nm) => [nm, ft.theta[nm] - tm])), L: ft.L }; });
      for (let i = 0; i < rows.length; i++) {
        const j = byK[rows[i].k];
        let t0 = Date.now(); Pb.push(await ctfSimP(wOld, j, n, null)); tb.push((Date.now() - t0) / n);
        t0 = Date.now(); Pa.push(await ctfSimP(wNew, j, n, tabs[fo[i]])); ta.push((Date.now() - t0) / n);
        Pi.push(await ctfSimP(wNew, j, Math.max(10, n >> 1), full));
        if (i % 10 === 9) console.log(`  ctf validate ${i + 1}/${rows.length}`);
      }
      const Y = rows.map((r) => r.y), med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
      const Pfit = rows.map((r, i) => ctfPredict(fits[fo[i]], r));
      // the dice: the same seed gives the same skipped result (twice each, on the new build, for the first 20 fixtures)
      let same = 0; for (const r of rows.slice(0, 20)) { const j = byK[r.k], one = () => wNew.eval(`(function(){ var row = function(n){ return ROSTER.find(function(x){ return x.name === n; }); };
        var ta = { id:0, name:'A', members:${JSON.stringify(j.A)}.map(row), skill:${j.la}, strat:null }, tb = { id:1, name:'B', members:${JSON.stringify(j.B)}.map(row), skill:${j.lb}, strat:null };
        TOURNEY.ctf.memo = {}; TOURNEY.ctf.feat = {}; simSeed(4242); return JSON.stringify(ctfStratSim({ a:ta, b:tb, kind:'group', map:'${j.map}' })); })()`); if (one() === one()) same++; }
      out.ctf = { sameSeedSameResult: same + '/' + Math.min(20, rows.length), before: calib(Pb, Y), after: calib(Pa, Y), afterInSample: calib(Pi, Y), fitOnlyOutOfSample: calib(Pfit, Y), msPerSkipBefore: med(tb), msPerSkipAfter: med(ta), simsPerFixture: n,
        byMap: CTF_MAPS.map((m) => { const ii = rows.map((r, i) => i).filter((i) => rows[i].map === m); return { map: m, n: ii.length, before: ii.length ? calib(ii.map((i) => Pb[i]), ii.map((i) => Y[i])).brier : null, after: ii.length ? calib(ii.map((i) => Pa[i]), ii.map((i) => Y[i])).brier : null }; }) };
    } finally { await close(wOld); await close(wNew); }
  }
  fs.writeFileSync(path.join(DIR, 'validate.json'), JSON.stringify(out, null, 1));
  const line = (nm, c) => `  ${nm}: n ${c.n}, Brier ${c.brier.toFixed(3)} (a coin 0.250), log loss ${c.logloss.toFixed(3)}`;
  if (out.wc) { console.log('World Cup'); console.log(line('before', out.wc.before)); console.log(line('fresh table only', out.wc.freshTableOnly)); console.log(line('after', out.wc.after)); }
  if (out.ctf) { console.log('Flag Cup'); console.log(line('before', out.ctf.before)); console.log(line('after (out of sample)', out.ctf.after)); console.log(line('after (in sample)', out.ctf.afterInSample)); console.log(`  ms per skipped fixture: before ${out.ctf.msPerSkipBefore.toFixed(0)}, after ${out.ctf.msPerSkipAfter.toFixed(0)}`); }
}

// ---------------------------------------------------------------------------------------------------------------------------------
if (cmd === 'work') await worker();
else if (cmd === 'measure') await measure(A.kind, +(A.hours || 1));
else if (cmd === 'fit') await fit();
else if (cmd === 'bake') execFileSync('python', ['scripts/cup-ratings-bake.py', path.join(DIR, 'fit.json')], { stdio: 'inherit' });
else if (cmd === 'validate') await validate();
else if (cmd === 'all') {
  // the 1v1 and World Cup games are quick and share the lanes in turn; the CTF games (long) come last
  await measure('1v1', +(A.h1v1 ?? 3)); await measure('wc', +(A.hwc ?? 1)); await measure('ctf', +(A.hctf ?? 3));
  await fit(); execFileSync('python', ['scripts/cup-ratings-bake.py', path.join(DIR, 'fit.json')], { stdio: 'inherit' }); await validate();
} else { console.log(fs.readFileSync(SELF, 'utf8').split('\n').slice(0, 26).join('\n')); }
process.exit(0);
