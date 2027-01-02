"""Fetch public App Store review pages for neighbour tools. Usage: fetch.py OUTDIR
Keeps no reviewer names. Max 4 feed pages an app, 2s between requests, stops on any refusal.
Large apps: 4 newest US pages. Small apps (S): one page each from US, GB, CA, AU."""
import json, sys, time, urllib.request, pathlib
APPS = [
 (471786434,"Pocket Yoga Teacher","yoga","S"),(1480584821,"Yoga Sequencing","yoga","S"),
 (1498892121,"FLOW yoga builder","yoga","S"),(6740286742,"Floga","yoga","S"),(6751261770,"Tummee","yoga","S"),
 (1459368319,"Yoga Class Plan","yoga","S"),
 (1330350343,"OnSong","stage","L"),(363738376,"forScore","stage","L"),(552012927,"BandHelper","stage","S"),
 (410496349,"Set List Maker","stage","S"),(939098002,"Setlist Helper","stage","S"),
 (475816966,"Seconds","timer","L"),(1327053127,"Interval Timer ++","timer","S"),
 (1502332358,"Planbook","lesson","L"),(1303222868,"Paprika","recipe","L"),
 (955074569,"TrainHeroic","coach","L"),(516851502,"Trainerize","coach","L"),
 (1355517668,"Struct Club","cycling","S"),(1199667339,"iClass Builder","cycling","S"),
 (375582324,"MyFitnessDJ","cycling","S"),(1455098660,"MOWL/Intelligent Cycling","cycling","S"),
 (540469794,"PowerMusicNow","music","L"),(440844625,"Fit Radio","music","L"),
]
if __name__=="__main__":
    out=pathlib.Path(sys.argv[1]); rows={}; n=0
    for aid,name,typ,size in APPS:
        plan=[("us",p) for p in (1,2,3,4)] if size=="L" else [(c,1) for c in ("us","gb","ca","au")]
        for cc,p in plan:
            u=f"https://itunes.apple.com/{cc}/rss/customerreviews/page={p}/id={aid}/sortBy=mostRecent/json"
            try: d=json.load(urllib.request.urlopen(u,timeout=40))
            except Exception as e: sys.exit(f"STOP {name} {cc} {p}: {e}") if "403" in str(e) or "429" in str(e) else print("ERR",name,cc,p,e); time.sleep(5); continue
            n+=1; es=d["feed"].get("entry",[]); es=es if isinstance(es,list) else [es]; k=0
            for e in es:
                if "im:rating" not in e: continue
                k+=1
                rows[e["id"]["label"]]=dict(id=e["id"]["label"],app=name,type=typ,cc=cc,stars=int(e["im:rating"]["label"]),
                  date=e["updated"]["label"][:10],ver=e["im:version"]["label"],title=e["title"]["label"],text=e["content"]["label"])
            print(name,cc,p,k,flush=True); time.sleep(2)
            if size=="L" and k==0: break
    json.dump(list(rows.values()),open(out/"reviews.json","w")); print("requests",n,"reviews",len(rows))
