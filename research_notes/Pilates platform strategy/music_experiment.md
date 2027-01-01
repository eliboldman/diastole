# Experiment: can an exported playlist follow a class plan?

Run 2027-01-01. Code: experiments/playlist_fit.py and drift_strategies.py. Songs: public TidyTuesday 2020 Spotify dataset (about 32,800 rows), used for an offline test only. **It can't be used in the product.**

**Assumptions, not measurements:** the 50-minute plan, its energy targets, how far teachers drift, and random songs standing in for a teacher's library.

## Results
```
A. usable songs vs fit (40 random libraries each)
songs  median_worst_boundary_s  p90_worst_s  mean_energy_gap  ms/solve
   20           22                 42            0.104           64
   30           23                 34            0.082           70
   50           12                 24            0.060           87
  100           13                 26            0.043           76
  200            8                 16            0.030           85
  500            5                 11            0.022           99

B. weeks without repeating a song (one playlist a week, worst boundary<=30s, energy gap<=.12)
   50 songs: median 2 weeks (range 0-2)
  100 songs: median 4 weeks (range 1-5)
  200 songs: median 6 weeks (range 3-9)
  500 songs: median 14 weeks (range 8-24)

C. perfect playlist, human teacher: gap between block and music change (20k classes)
block_sd  median_worst_s  p90_worst_s  share_with_any_gap>60s
     5%           52            100              40%
    10%          104            201              84%
    15%          157            303              96%
    20%          209            402              99%

drift            style                 felt_energy_gap  silence_at_end
on time          block-fitted                  0.032           0.1%
on time          block-fitted+spares           0.032           0.0%
on time          smooth arc+spares             0.041           0.0%
on time          shuffled                      0.185           0.1%
random 10%       block-fitted                  0.047           1.5%
random 10%       block-fitted+spares           0.046           0.0%
random 10%       smooth arc+spares             0.044           0.0%
random 10%       shuffled                      0.188           1.5%
random 20%       block-fitted                  0.062           2.9%
random 20%       block-fitted+spares           0.060           0.1%
random 20%       smooth arc+spares             0.054           0.0%
random 20%       shuffled                      0.188           2.9%
late 8% +-10%    block-fitted                  0.064           7.4%
late 8% +-10%    block-fitted+spares           0.061           0.1%
late 8% +-10%    smooth arc+spares             0.058           0.0%
late 8% +-10%    shuffled                      0.180           7.4%
```
("silence_at_end" is the average share of class time left without music.)

## What it means
1. Fitting is not the hard part. 50 varied songs typically land within about 12 s of every boundary, in under 0.1 s of computing.
2. Variety needs more songs: about 100 for a month without repeats, about 500 for a quarter.
3. Exact alignment does not survive teaching. At 10% drift per block, 84% of simulated classes are over 60 s out somewhere.
4. A smooth energy rise and fall plus spare calm songs matches block-fitting under drift and avoids dead air.
5. So do not sell "songs synced to exercises". Sell "the right energy at the right part of class, no surprises, never runs out". Apple's rules point the same way (see apple_music_primary.md).

## Not tested
Whether instructors like the songs; lyrics; tempo; real teaching drift. Those need people.

## Follow-up: what if every song is upbeat?

An independent reviewer noted that the simulated libraries were unusually varied. Re-run with 50 songs limited to energy 0.60-0.85 (25 simulated libraries, 15 classes each): the gap between song energy and plan rose from 0.052 to 0.106 on time, and from 0.062 to 0.110 at 10% drift. 150 such songs helped only slightly (0.094 on time). The smooth curve still did best in every case. So song **range** matters more than song count.
