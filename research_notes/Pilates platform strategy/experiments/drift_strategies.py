"""Which playlist style survives a teacher running off schedule?  Usage: drift_strategies.py songs.csv
Felt mismatch = time-averaged |energy of song playing - energy target of block being taught|.
Drift model is an ASSUMPTION: 'random' blocks independently off; 'late' every block also runs ~8% long."""
import sys,numpy as np
sys.argv=[sys.argv[0],sys.argv[1]]
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    src=open(__file__.replace("drift_strategies","playlist_fit")).read().split("rng=np.random")[0]
    exec(src)
rng=np.random.default_rng(3)
def tile(pool,targets_at):       # smooth: next song = nearest energy to the curve at its midpoint
    t=0;used=[];
    while t<T.sum()+420:
        mid=min(t+105,T.sum()-1); s=abs(pool[:,1]-targets_at(mid)); s[used]=9; i=int(s.argmin()); used.append(i); t+=pool[i,0]
    return used
ends=np.cumsum(T)
step=lambda t:E[min(np.searchsorted(ends,t,side="right"),6)]
mids=ends-T/2
smooth=lambda t:float(np.interp(t,mids,E))
def felt(pool,order,act):
    ae=np.cumsum(act); g=np.arange(0,ae[-1],10.)
    tgt=E[np.minimum(np.searchsorted(ae,g,side="right"),6)]
    se=np.cumsum(pool[order,0]); i=np.searchsorted(se,g,side="right"); silent=(i>=len(order)).mean()
    return abs(pool[np.array(order)[np.minimum(i,len(order)-1)],1]-tgt).mean(),silent
print("drift            style                 felt_energy_gap  silence_at_end")
res={}
for name,bias,sd in (("on time",0,0),("random 10%",0,.10),("random 20%",0,.20),("late 8% +-10%",.08,.10)):
    R={k:[] for k in("block-fitted","block-fitted+spares","smooth arc+spares","shuffled")}
    for _ in range(60):
        pool=ALL[rng.choice(len(ALL),150,False)]; s=list(solve(pool,rng)[2])
        spare=[i for i in np.argsort(abs(pool[:,1]-E[-1])) if i not in s][:2]
        sm=tile(pool,smooth); sh=list(rng.permutation(s))
        for _ in range(15):
            act=T*np.clip(rng.normal(1+bias,sd,7),.5,1.6)
            for k,o in zip(R,(s,s+spare,sm,sh)): R[k].append(felt(pool,o,act))
    for k,v in R.items(): a=np.array(v); print(f"{name:16s} {k:22s} {a[:,0].mean():12.3f} {a[:,1].mean():14.1%}")
