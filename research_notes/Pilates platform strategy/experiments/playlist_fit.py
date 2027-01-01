"""Can an exported playlist follow a Pilates plan?  Usage: playlist_fit.py songs.csv
Offline feasibility test only. Spotify-derived data must not be used in the product.
Class plan, energy targets and teacher drift are ASSUMPTIONS, not measured values."""
import sys, time, itertools
import numpy as np, pandas as pd
PLAN=[("arrive/breathe",4,.30),("warm-up",6,.45),("footwork",8,.62),("legs",10,.75),
      ("arms/core",10,.75),("side/glutes",7,.65),("stretch/close",5,.28)]   # 50 min
T=np.array([p[1]*60 for p in PLAN],float); E=np.array([p[2] for p in PLAN])
df=pd.read_csv(sys.argv[1]).drop_duplicates("track_id")
df=df[df.duration_ms.between(120e3,420e3)&(df.tempo>0)&(df.speechiness<.33)]
ALL=df[["duration_ms","energy"]].to_numpy()*[1e-3,1]
def solve(pool,rng,beam=60,tries=250,ew=150):
    """Beam search. Cost = seconds off at each boundary + energy mismatch (ew s per 1.0)."""
    states=[(0.,0.,(),())]; ends=np.cumsum(T)
    for b in range(len(T)):
        new=[]; 
        p=np.exp(-((pool[:,1]-E[b])/.12)**2)+1e-9
        for cost,t,used,errs in states:
            q=p.copy(); q[list(used)]=0; q/=q.sum(); need=ends[b]-t
            for _ in range(max(4,tries//len(states))):
                k=max(1,int(round(need/215+rng.normal(0,.5))))
                if k>(q>0).sum(): continue
                c=rng.choice(len(pool),k-1,False,q) if k>1 else np.array([],int)
                rest=need-pool[c,0].sum()
                score=abs(pool[:,0]-rest)+ew*abs(pool[:,1]-E[b]); score[list(used)]=1e9; score[c]=1e9
                l=int(score.argmin()); pick=(*map(int,c),l)
                err=pool[list(pick),0].sum()-need
                ec=np.abs(pool[list(pick),1]-E[b]).mean()
                new.append((cost+abs(err)+ew*ec,t+need+err,used+pick,errs+((err,ec),)))
        new.sort(key=lambda s:s[0]); states=new[:beam]
    return states[0]
rng=np.random.default_rng(7)
print("A. usable songs vs fit (40 random libraries each)")
print("songs  median_worst_boundary_s  p90_worst_s  mean_energy_gap  ms/solve")
for n in (20,30,50,100,200,500):
    w=[];e=[];t0=time.time()
    for _ in range(40):
        pool=ALL[rng.choice(len(ALL),n,False)]
        s=solve(pool,rng); w.append(max(abs(x[0]) for x in s[3])); e.append(np.mean([x[1] for x in s[3]]))
    print(f"{n:5d} {np.median(w):12.0f} {np.percentile(w,90):18.0f} {np.mean(e):16.3f} {(time.time()-t0)/40*1e3:12.0f}")
print("\nB. weeks without repeating a song (one playlist a week, worst boundary<=30s, energy gap<=.12)")
for n in (50,100,200,500):
    r=[]
    for _ in range(12):
        pool=ALL[rng.choice(len(ALL),n,False)]; k=0
        while len(pool)>18:
            s=solve(pool,rng)
            if max(abs(x[0]) for x in s[3])>30 or np.mean([x[1] for x in s[3]])>.12: break
            k+=1; pool=np.delete(pool,list(s[2]),0)
        r.append(k)
    print(f"{n:5d} songs: median {np.median(r):.0f} weeks (range {min(r)}-{max(r)})")
print("\nC. perfect playlist, human teacher: gap between block and music change (20k classes)")
print("block_sd  median_worst_s  p90_worst_s  share_with_any_gap>60s")
for sd in (.05,.10,.15,.20):
    d=np.cumsum(T*rng.normal(0,sd,(20000,len(T))),1)[:,:-1]; m=abs(d).max(1)
    print(f"{sd:7.0%} {np.median(m):12.0f} {np.percentile(m,90):14.0f} {(m>60).mean():16.0%}")
