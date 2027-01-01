# Revenue model check

Independent rebuild, 2027-01-01. Code: experiments/revenue_model.py. It reproduces all three scenarios in go_to_market.md.

**The input ranges are my assumptions**, so the percentages describe the model, not the real world. The ranges are centred on the base case, which its author calls a target. That makes this, if anything, generous. Running costs are held at base in every run.

```
low   solo    54 studios    8 rev [1.1 4.1 9. ]k result [-23.9 -28.1 -30.5]k
base  solo   508 studios   68 rev [ 11.3  44.  104.9]k result [-30.6 -24.9   4.1]k
high  solo  2403 studios  209 rev [ 49.5 201.7 500.4]k result [-29.5  29.6 178.3]k

Monte Carlo, year 3, before founder pay (20,000 runs)
revenue     p10/p50/p90: [ 68. 115. 177.] k
result      p10/p50/p90: [-37.  -2.  43.] k
3-yr total  p10/p50/p90: [-117.  -66.   -0.] k
P(year-3 result>0)=47%  P(>=$90k)=0.7%  P(3-yr total>0)=10%
rank corr with result: solo trials    +0.29
rank corr with result: studios added  +0.73
rank corr with result: trial->paid    +0.18
rank corr with result: solo churn     -0.19
rank corr with result: solo price     +0.23
rank corr with result: studio price   +0.24
```

## Meaning
- As a solo-teacher subscription plus a few studios, it roughly breaks even in year 3 before paying a founder.
- Studios added is by far the strongest driver (+0.73, next is +0.29). Design for a teacher to love and a studio to pay for.
- First thing to learn is whether studio owners will pay, and what for.

## Teachers only

Base case with no studios: year 3 revenue $64k, result -$33k. The report's first draft wrongly gave the with-studios figures as teachers-only; an independent review caught it.
