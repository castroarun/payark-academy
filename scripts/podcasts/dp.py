# Podcast Lab day planner (2026-12-15).
# Input: ch.json — per episode (same order as EPISODES in src/data/podcasts/curriculum.ts):
#   YouTube id, length in seconds, chapters [start, title] (read from each watch page).
# Cuts the episodes into days of ~37–47 minutes (target 44): at chapter starts where
# possible, on the minute inside chapters over 20 min or in interviews without
# chapters; avoids slivers under 8 min; Day 1 forced to end at 44:36 (already watched).
# Output: days.json; then src/data/podcasts/schedule.ts is written from ch.json + days.json.
import json
eps=json.load(open('ch.json'))
# global timeline points: (global_t, ep_index, local_t, kind)
pts=[]; off=0
for i,e in enumerate(eps):
    L=e['len']
    local=set([0,L])
    if e['ch']:
        cs=sorted({c[0] for c in e['ch']}|{L})
        local|=set(cs)
        for a,b in zip(cs[:-1],cs[1:]):
            if b-a>20*60: local|=set(range(a+600,b-300,60))
    else:
        local|=set(range(60,L-120,60))  # interviews without chapters: any minute
    for t in sorted(local):
        if t==L and i<len(eps)-1: continue  # end of ep == start of next
        pts.append((off+t,i,t,'ch' if (t in {c[0] for c in e['ch']} or t in (0,L)) else 'min'))
    off+=L
pts.append((off,len(eps)-1,eps[-1]['len'],'end')) if pts[-1][0]!=off else None
T=[p[0] for p in pts]
TARGET=44*60; LO=33*60; HI=47*60+30
INF=float('inf')
# force day1 end at ep0 local 2676
forced=[k for k,p in enumerate(pts) if p[1]==0 and p[2]==2676][0]
best=[INF]*len(pts); prev=[-1]*len(pts); best[0]=0
import bisect
for j in range(1,len(pts)):
    for i in range(j-1,-1,-1):
        d=T[j]-T[i]
        if d>HI: break
        if best[i]==INF: continue
        if i<forced<j: continue
        if i==0 and j!=forced: continue
        cost=(d-TARGET)**2/1e4 + (400 if d<LO else 0) + (40 if pts[j][3]=='min' else 0)
        # pieces shorter than 8 min at either end of the day (a sliver of an episode) are awkward
        a_ep,a_t=pts[i][1],pts[i][2]; b_ep,b_t=pts[j][1],pts[j][2]
        if a_ep!=b_ep or (b_t==0 and b_ep!=a_ep):
            first=(eps[a_ep]['len']-a_t)
            if a_t>0 and first<8*60: cost+=300
            if b_t>0 and b_t<8*60: cost+=300
        # small penalty for starting a new episode with <6 min left in the day
        if best[i]+cost<best[j]: best[j]=best[i]+cost; prev[j]=i
j=len(pts)-1; cuts=[]
while j>0: cuts.append(j); j=prev[j]
cuts=[0]+cuts[::-1]
days=[]
for a,b in zip(cuts[:-1],cuts[1:]):
    ga,gb=T[a],T[b]; segs=[]; off=0
    for i,e in enumerate(eps):
        s,eend=off,off+e['len']
        lo,hi=max(ga,s),min(gb,eend)
        if hi-lo>0: segs.append([i,lo-s,hi-s])
        off=eend
    days.append(segs)
json.dump(days,open('days.json','w'))
for n,d in enumerate(days,1):
    tot=sum(b-a for _,a,b in d)
    print(n, tot//60, [(i+1,a//60,b//60) for i,a,b in d])
