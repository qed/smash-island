# python scripts/cup-ratings-bake.py scripts/cup-ratings/<tag>/fit.json
# Writes the cup rating tables from a cup-ratings.mjs fit into artifacts/V1/index.html: FIGHTER_WINRATE (between BAKED-RATINGS-START/END) and the
# Flag Cup / CPU level / map tables (between BAKED-CUP-RATINGS-START/END). Binary read and write: the monolith's CRLF line ends are kept.
# A part the fit does not have (no games of that kind in the run) is left as it is.
import json, sys, re, os
H = 'artifacts/V1/index.html'
F = json.load(open(sys.argv[1], encoding='utf8'))
src = os.path.relpath(sys.argv[1]).replace(os.sep, '/')
b = open(H, 'rb').read()
NL = '\r\n  '

def put(b, start, end, lines):
    S, E = start.encode(), end.encode()
    assert b.count(S) == 1 and b.count(E) == 1, 'markers ' + start
    i, j = b.index(S), b.index(E)
    return b[:i + len(S)] + (NL + NL.join(lines) + NL).encode('utf8') + b[j:]

date = F['tag']
if 'general' in F:
    g = F['general']
    rk = sorted(((r['name'], round(r['cup'] * 1000) / 1000) for r in g['rows']), key=lambda t: (-t[1], t[0]))
    mean = round(sum(v for _, v in rk) / len(rk) * 1000) / 1000
    lines = ['// Measured %s on this build: %d real 1v1 matches (%d stalled or timed out, left out), Expert CPU, 2 stocks, Goiky, items and smash balls off,' % (date, g['games'], g.get('left', 0)),
             '// every playable fighter (%d), paired Swiss-style so most games are close. One Bradley-Terry fit (chance to beat an average fighter; median' % len(rk),
             '// standard error %.1f points), shrunk for noise and mapped onto mean %.3f / sd %.3f, the scale the World Cup was tuned on.' % (100 * g['seMedian'], g['scale']['mean'], g['scale']['sd']),
             '// Regenerate: node scripts/cup-ratings.mjs all (see the top of that script). Data: %s' % src,
             'const FIGHTER_WINRATE = {'] + ['  %s: %.3f,' % (json.dumps(n), v) for n, v in rk] + ['};', 'const FIGHTER_WINRATE_MEAN = %.3f;' % mean]
    b = put(b, '/* BAKED-RATINGS-START */', '/* BAKED-RATINGS-END */', lines)

cur = b.decode('utf8')
def old(name, default):
    m = re.search(r'const ' + name + r' = (.*?);\r\n', cur, re.S)
    return m.group(1) if m else default
ctf_rat = old('FIGHTER_CTF_RATING', '{}')
ctf_lv = old('CTF_LEVEL_SHIFT', '[0, 0, 0, 0]')
ctf_sc = old('CTF_SIM_SCALE', '1')
ctf_nw = old('CTF_MAP_NARROW', '{}')
wc_k = old('CUP_LEVEL_SPREAD', '[1, 1, 1, 1]')
head = ['// Measured %s (node scripts/cup-ratings.mjs all; data %s).' % (date, src)]
if 'ctf' in F:
    c = F['ctf']
    rows = sorted(c['rows'], key=lambda r: (-r['theta'], r['name']))
    ctf_rat = '{\r\n    ' + '\r\n    '.join('%s: %.3f,' % (json.dumps(r['name']), r['theta']) for r in rows) + '\r\n  }'
    ctf_lv = '[%s]' % ', '.join('%.3f' % x for x in c['L'])
    ctf_sc = '{ ' + ', '.join('%s:%.3f' % (n, v['c']) for n, v in sorted(c['scale']['bySize'].items(), key=lambda t: int(t[0]))) + ' }'
    played = ', '.join('%s a side: %d' % (n, k) for n, k in sorted(c.get('sizes', {}).items()))
    head += ['// FIGHTER_CTF_RATING: from %d real Flag Cup fixtures (%s; random teams, the six maps, a random CPU level a team). A team\'s Capture the Flag power' % (c['games'], played),
             '// is the mean of its fighters\' ratings plus CTF_LEVEL_SHIFT[its CPU level] (log-odds: a 1.0 lead is about a 73%% chance). Each rating is the fighter\'s',
             '// 1v1 strength times %.2f (how much of it carries into CTF, fitted) plus its own CTF part, shrunk toward 0 (prior sd %s, picked by cross-validation).' % (c['a'], c['tau']),
             '// CTF_SIM_SCALE: by team size, how hard the strategists\' model has to be pushed to give those odds (its rating share is exp(scale x power));',
             '// the same power gap is taken to give the same chance at every size (measured only at the sizes played above).']
if 'maps' in F and any(v is not None for v in F['maps']['narrow'].values()):
    ctf_nw = '{ ' + ', '.join('%s:%.3f' % (k, v) for k, v in F['maps']['narrow'].items() if v is not None) + ' }'
    head += ['// CTF_MAP_NARROW: each map\'s share of ways under 300 px (ctfPlanNarrow), read from the built maps in those fixtures, so a skipped one needs no map.']
if 'wc' in F:
    wc_k = '[%s]' % ', '.join('%.2f' % x for x in F['wc']['k'])
    head += ['// CUP_LEVEL_SPREAD: the share of the rating spread that shows in real World Cup fixtures at each CPU level (Easy..Expert), from %d fixtures.' % F['wc']['games']]
lines = head + ['const FIGHTER_CTF_RATING = %s;' % ctf_rat, 'const CTF_LEVEL_SHIFT = %s;' % ctf_lv, 'const CTF_SIM_SCALE = %s;' % ctf_sc,
                'const CTF_MAP_NARROW = %s;' % ctf_nw, 'const CUP_LEVEL_SPREAD = %s;' % wc_k]
b = put(b, '/* BAKED-CUP-RATINGS-START */', '/* BAKED-CUP-RATINGS-END */', lines)
open(H, 'wb').write(b)
print('baked into', H, '| bareLF', len(re.findall(rb'(?<!\r)\n', b)), '| ctl', len(re.findall(rb'[\x00-\x08\x0b\x0c\x0e-\x1f]', b)))
