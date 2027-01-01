"""Independent rebuild of the go-to-market model + Monte Carlo. Inputs are mostly ASSUMPTIONS."""
import numpy as np
def run(tr,conv,ch,arpu,fee,cac,st,sp,sch,cost):
    solo=stu=0.;rev=np.zeros(3);res=np.zeros(3)
    for m in range(36):
        y=m//12;n=tr[y]/12*conv
        solo=solo*(1-ch)+n; stu=stu*(1-sch)+st[y]/12
        r=solo*arpu+stu*sp; rev[y]+=r; res[y]+=r*(1-fee)-n*cac-cost[y]
    return solo,stu,rev,res
S={"low":([250,500,700],.09,.08,10,.10,40,[0,3,8],49,.04,[2e3,2.5e3,3e3]),
"base":([900,2000,3500],.15,.06,13,.10,35,[5,25,60],69,.03,[3e3,4.5e3,6e3]),
"high":([2500,6000,11000],.20,.045,15,.08,30,[15,70,180],89,.025,[5e3,10e3,18e3])}
for k,a in S.items():
    s,t,r,p=run(*a); print(f"{k:5s} solo {s:5.0f} studios {t:4.0f} rev {np.round(r/1e3,1)}k result {np.round(p/1e3,1)}k")
rng=np.random.default_rng(1); tri=lambda a,b,c:rng.triangular(a,b,c)
N=20000;out=[];X=[]
for _ in range(N):
    u=tri(.28,1,2.8); g=tri(0,1,3); c=tri(.05,.12,.20); ch=tri(.04,.07,.11); ar=tri(9,13,17)
    b=S["base"]; sch=tri(.02,.035,.06); sp=tri(45,69,100)
    s,t,r,p=run([x*u for x in b[0]],c,ch,ar,.10,tri(25,40,110),[x*g for x in b[6]],sp,sch,b[9])
    out.append((r[2],p[2],p.sum())); X.append((u,g,c,ch,ar,sp))
o=np.array(out);X=np.array(X)
print("\nMonte Carlo, year 3, before founder pay (20,000 runs)")
for i,n in enumerate(("revenue","result","3-yr total")): print(f"{n:11s} p10/p50/p90:",np.round(np.percentile(o[:,i],[10,50,90])/1e3),"k")
print("P(year-3 result>0)=%.0f%%  P(>=$90k)=%.1f%%  P(3-yr total>0)=%.0f%%"%((o[:,1]>0).mean()*100,(o[:,1]>=9e4).mean()*100,(o[:,2]>0).mean()*100))
rk=lambda v:v.argsort().argsort()
for n,c in zip(("solo trials","studios added","trial->paid","solo churn","solo price","studio price"),X.T): print(f"rank corr with result: {n:14s} {np.corrcoef(rk(c),rk(o[:,1]))[0,1]:+.2f}")
