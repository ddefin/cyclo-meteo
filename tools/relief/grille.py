"""Télécharge la grille d'altitude IGN (RGE ALTI) du secteur VCVE : 351 × 529 points, ~145 m.
Usage : python3 tools/relief/grille.py  (écrit demgrand.json dans le dossier courant)"""
import json,urllib.request,urllib.parse,sys,time,struct
from concurrent.futures import ThreadPoolExecutor
LO0,LA1=2.55,49.20
DX,DY=0.002,0.00125
NX,NY=351,529
pts=[(LO0+DX*i,LA1-DY*j) for j in range(NY) for i in range(NX)]
def get(k):
    ch=pts[k:k+150]
    q=urllib.parse.urlencode({"lon":"|".join(f"{p[0]:.5f}" for p in ch),"lat":"|".join(f"{p[1]:.5f}" for p in ch),"resource":"ign_rge_alti_wld","zonly":"true"})
    for a in range(6):
        try: return json.load(urllib.request.urlopen("https://data.geopf.fr/altimetrie/1.0/calcul/alti/rest/elevation.json?"+q,timeout=90))["elevations"]
        except Exception as e: time.sleep(2+a*4)
    raise SystemExit("échec "+str(k))
t=time.time()
with ThreadPoolExecutor(6) as ex: parts=list(ex.map(get,range(0,len(pts),150)))
z=[v for p in parts for v in p]
print(len(z),min(z),max(z),time.time()-t,file=sys.stderr)
json.dump({"lo0":LO0,"la1":LA1,"dx":DX,"dy":DY,"nx":NX,"ny":NY,"z":[round(v,1) for v in z]},open("demgrand.json","w"))
