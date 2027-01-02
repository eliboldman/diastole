import json,urllib.request,sys,os,concurrent.futures as cf
from io import BytesIO
ids={'classvault':6760316136,'kora':6756240500,'planoura':6748036574,'cadence':6797985495,'flowcraft':6807913427,'builder':6774935535,'studio':6817088909,'classplan':6670403627,'reformerflow':6763236326,'balanced':6797579437}
r=json.load(urllib.request.urlopen('https://itunes.apple.com/lookup?country=us&id='+','.join(map(str,ids.values())),timeout=30))['results']
by={a['trackId']:a for a in r}
try: from PIL import Image
except ImportError: os.system('pip install -q pillow >/dev/null 2>&1'); from PIL import Image
def g(u):
    try: return Image.open(BytesIO(urllib.request.urlopen(u,timeout=30).read())).convert('RGB')
    except Exception as e: return None
for n,i in ids.items():
    a=by.get(i)
    if not a: print(n,'missing'); continue
    us=a['screenshotUrls'][:5]
    with cf.ThreadPoolExecutor(5) as ex: im=[x for x in ex.map(g,us) if x]
    im=[x.resize((int(x.width*560/x.height),560)) for x in im]
    print(n,a['trackName'],len(a['screenshotUrls']),'shots',a['primaryGenreName'])
    if im:
        W=Image.new('RGB',(sum(x.width+8 for x in im),560),'white');x0=0
        for x in im: W.paste(x,(x0,0));x0+=x.width+8
        W.save(f'{sys.argv[1]}/{n}.png')
# stack in sheets
ns=[n for n in ids if os.path.exists(f'{sys.argv[1]}/{n}.png')]
for k in range(0,len(ns),3):
    I=[Image.open(f'{sys.argv[1]}/{n}.png') for n in ns[k:k+3]]
    W=Image.new('RGB',(max(i.width for i in I),568*len(I)),'white')
    for j,i in enumerate(I): W.paste(i,(0,568*j))
    W.save(f'{sys.argv[1]}/sheet{k//3}.png'); print('sheet',k//3,ns[k:k+3])
