# Podcast split planner (2026-12-18). Arun: mindset episodes leave the daily Podcast Lab and become their
# own self-paced Mindset course. Same rules as dp.py (days of ~37–47 min, target 44, cut at chapter
# starts where possible, no slivers under 8 min), run separately for each list of episodes.
# Input: ch.json (same order as EPISODES). Output: plan.json {"podcasts": days, "mindset": days};
# each day is [[global episode index, start s, end s], ...].
import json, sys
eps = json.load(open('ch.json'))
TOPIC = sys.argv[1].split(',')  # e.g. "M,N,N,N,..." topic letter per episode, from curriculum.ts

def plan(idx, forced_local=()):
    # forced_local: (episode index, second) cut points that must be day boundaries
    pts = []; off = 0
    for n, i in enumerate(idx):
        e = eps[i]; L = e['len']; local = {0, L}
        if e['ch']:
            cs = sorted({c[0] for c in e['ch']} | {L}); local |= set(cs)
            for a, b in zip(cs[:-1], cs[1:]):
                if b - a > 20 * 60: local |= set(range(a + 600, b - 300, 60))
        else:
            local |= set(range(60, L - 120, 60))
        chset = {c[0] for c in e['ch']}
        for t in sorted(local):
            if t == L and n < len(idx) - 1: continue
            pts.append((off + t, n, t, 'ch' if (t in chset or t in (0, L)) else 'min'))
        off += L
    T = [p[0] for p in pts]
    forced = [k for k, p in enumerate(pts) if (idx[p[1]], p[2]) in set(forced_local)]
    TARGET, LO, HI = 44 * 60, 33 * 60, 47 * 60 + 30
    INF = float('inf'); best = [INF] * len(pts); prev = [-1] * len(pts); best[0] = 0
    for j in range(1, len(pts)):
        for i in range(j - 1, -1, -1):
            d = T[j] - T[i]
            if d > HI: break
            if best[i] == INF: continue
            if any(i < f < j for f in forced): continue
            cost = (d - TARGET) ** 2 / 1e4 + (400 if d < LO else 0) + (40 if pts[j][3] == 'min' else 0)
            an, at = pts[i][1], pts[i][2]; bn, bt = pts[j][1], pts[j][2]
            if an != bn:
                if at > 0 and eps[idx[an]]['len'] - at < 8 * 60: cost += 300
                if bt > 0 and bt < 8 * 60: cost += 300
            if best[i] + cost < best[j]: best[j] = best[i] + cost; prev[j] = i
    j = len(pts) - 1; cuts = []
    while j > 0: cuts.append(j); j = prev[j]
    cuts = [0] + cuts[::-1]
    days = []
    for a, b in zip(cuts[:-1], cuts[1:]):
        ga, gb = T[a], T[b]; segs = []; off = 0
        for n, i in enumerate(idx):
            s, en = off, off + eps[i]['len']
            lo, hi = max(ga, s), min(gb, en)
            if hi - lo > 0: segs.append([i, lo - s, hi - s])
            off = en
        days.append(segs)
    return days

health = [i for i, t in enumerate(TOPIC) if t in ('N', 'T')]
mind = [i for i, t in enumerate(TOPIC) if t == 'M']
out = {"podcasts": plan(health), "mindset": plan(mind, [(0, 2676), (0, 4939), (0, 7271)])}  # keep old Days 1–3 (James Clear, watched) as they were
json.dump(out, open('plan.json', 'w'))
for k, days in out.items():
    print(k, len(days), 'days/sessions')
    for n, d in enumerate(days, 1):
        print(' ', n, sum(b - a for _, a, b in d) // 60, 'min', [(i, a // 60, b // 60) for i, a, b in d])
