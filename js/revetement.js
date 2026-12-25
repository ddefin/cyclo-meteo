/* Revêtement et état des routes le long d'un parcours, d'après OpenStreetMap (API Overpass).
   Revetement.charger(route, suivi) lit les voies proches du tracé (par morceaux de 20 km), puis
   associe chaque point du parcours (tous les 100 m) à la voie la plus proche dans le bon sens.
   Pour chaque point : {cat, est, etat, hw} :
   - cat : bitume, paves, gravier, terre ou inconnu (aucune voie trouvée) ;
   - est : vrai si le revêtement n'est pas renseigné et a été déduit du type de voie (highway, tracktype) ;
   - etat : 0 bon ou non renseigné, 1 correct, 2 dégradé, 3 très dégradé (smoothness) ;
   - hw : type de voie OSM.
   Revetement.humidite(...) estime l'eau dans le sol (pluie des 4 jours précédents moins
   l'évaporation, ET0 d'Open-Meteo) pour dire si les chemins de terre sont boueux.
   Les voies lues sont gardées en mémoire (relancer l'analyse ou inverser le sens ne relit rien),
   et le résultat complet 30 jours dans le navigateur. Un morceau illisible (serveurs saturés) laisse des points « non lus ». */
window.Revetement=(function(){
  "use strict";
  const SERVEURS=["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter"];
  const CATS={
    bitume:{nom:"Bitume",court:"bitume",coul:"#7d8794"},
    paves:{nom:"Pavés",court:"pavés",coul:"#9b6fd0"},
    gravier:{nom:"Gravier, stabilisé",court:"gravier",coul:"#d9a23a"},
    terre:{nom:"Terre, herbe, sable",court:"terre",coul:"#8a5a2b"},
    inconnu:{nom:"Non renseigné",court:"non renseigné",coul:"#b9bdb8"}
  };
  const ORDRE=["bitume","paves","gravier","terre","inconnu"];
  const SURF={
    asphalt:"bitume",paved:"bitume",concrete:"bitume","concrete:plates":"bitume","concrete:lanes":"bitume",chipseal:"bitume",
    metal:"bitume",wood:"bitume",tartan:"bitume",rubber:"bitume",acrylic:"bitume",
    paving_stones:"paves","paving_stones:lanes":"paves",sett:"paves",cobblestone:"paves","cobblestone:flattened":"paves",
    unhewn_cobblestone:"paves",bricks:"paves",stone:"paves",
    compacted:"gravier",fine_gravel:"gravier",gravel:"gravier",pebblestone:"gravier",rock:"gravier",shells:"gravier",
    dirt:"terre",earth:"terre",ground:"terre",mud:"terre",soil:"terre",clay:"terre",grass:"terre",grass_paver:"terre",
    sand:"terre",woodchips:"terre",unpaved:"terre"
  };
  const ROUTES=new Set(["motorway","motorway_link","trunk","trunk_link","primary","primary_link","secondary","secondary_link",
    "tertiary","tertiary_link","unclassified","residential","living_street","service","road","busway","cycleway","pedestrian"]);
  const MINEURES=new Set(["footway","path","bridleway","steps","pedestrian","track"]);
  const ETAT={excellent:0,good:0,intermediate:1,bad:2,very_bad:3,horrible:3,very_horrible:3,impassable:3};
  const ETATS=["bon","correct","dégradé","très dégradé"];

  function classer(t){
    const s=(t.surface||"").split(";")[0].trim();
    let cat=SURF[s],est=false;
    if(!cat){
      est=true;const hw=t.highway;
      if(hw==="track"){const g=t.tracktype;cat=g==="grade1"?"bitume":g==="grade2"||g==="grade3"?"gravier":g?"terre":"gravier"}
      else if(ROUTES.has(hw))cat="bitume";
      else if(hw==="path"||hw==="bridleway"||hw==="footway")cat="terre";
      else cat="inconnu";
    }
    let etat=ETAT[t.smoothness]??0;
    if(etat===0&&!t.smoothness&&t.highway==="track"&&(t.tracktype==="grade4"||t.tracktype==="grade5"))etat=2;
    return {cat,est,etat,hw:t.highway||""};
  }

  // ---------- lecture Overpass ----------
  const memoire=new Map();
  const cle=r=>{const a=r.pts[0],b=r.pts.at(-1),m=r.pts[Math.floor(r.pts.length/2)];
    const e=[a,b].map(p=>p.lat.toFixed(4)+","+p.lon.toFixed(4)).sort().join("|");return e+"|"+Math.round(r.total/100)+"|"+(r.loop?"":m.lat.toFixed(3))};
  // Simplifie un morceau de tracé (Douglas-Peucker, 10 m par défaut) : Overpass répond 5 à 10 fois plus vite
  // avec quelques dizaines de sommets qu'avec un point tous les 100 m.
  function simplifier(P,tol=10){
    if(P.length<3)return P;
    const kx=111320*Math.cos(P[0].lat*Math.PI/180),ky=110540,X=P.map(p=>[p.lon*kx,p.lat*ky]);
    const keep=new Uint8Array(P.length);keep[0]=keep[P.length-1]=1;
    const st=[[0,P.length-1]];
    while(st.length){const [a,b]=st.pop();let md=0,mi=-1;const [x1,y1]=X[a],[x2,y2]=X[b],L=Math.hypot(x2-x1,y2-y1);
      for(let i=a+1;i<b;i++){const d=L?Math.abs((x2-x1)*(y1-X[i][1])-(x1-X[i][0])*(y2-y1))/L:Math.hypot(X[i][0]-x1,X[i][1]-y1);if(d>md){md=d;mi=i}}
      if(md>tol){keep[mi]=1;st.push([a,mi],[mi,b])}}
    return P.filter((p,i)=>keep[i]);
  }
  // Une requête Overpass sur un serveur, abandonnée au bout de « ms ».
  function essai(serveur,q,ms){
    const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),ms);
    const p=fetch(serveur,{method:"POST",body:"data="+encodeURIComponent(q),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:ctl.signal})
      .then(async res=>{if(!res.ok)throw new Error("Overpass "+res.status);
        const j=await res.json(); // une page d'erreur HTML (serveur saturé) échoue ici
        if(!Array.isArray(j.elements))throw new Error("Overpass : réponse inattendue");
        if(j.remark&&!j.elements.length)throw new Error(j.remark);
        return j.elements})
      .finally(()=>clearTimeout(to));
    return {p,stop:()=>ctl.abort()};
  }
  // Demande un morceau au serveur « depart » ; s'il n'a pas répondu en 6 s, le demande aussi au suivant,
  // et ainsi de suite en cas d'échec. La première réponse valable gagne, les autres sont abandonnées.
  function requete(q,depart){
    return new Promise((resolve,reject)=>{
      const ordre=SERVEURS.map((_,n)=>SERVEURS[(depart+n)%SERVEURS.length]);
      const lances=[];let fini=false,echecs=0,next=0,err=null,relance=null;
      const finir=()=>{fini=true;clearTimeout(relance)};
      const lancer=()=>{
        if(fini||next>=ordre.length)return;
        const e=essai(ordre[next++],q,30000);lances.push(e);
        clearTimeout(relance);relance=setTimeout(lancer,6000);
        e.p.then(els=>{if(fini)return;finir();lances.forEach(x=>{if(x!==e)x.stop()});resolve(els)},
          er=>{err=er;echecs++;if(fini)return;if(echecs===ordre.length){finir();reject(err)}else if(echecs===next)lancer()});
      };
      lancer();
    });
  }
  // Voies proches du tracé, par morceaux de 20 km, trois à la fois. Un morceau qui échoue partout
  // n'empêche pas les autres : ses points sont rendus « non lus ».
  async function voies(r,suivi){
    const k=cle(r);if(memoire.has(k))return {V:memoire.get(k),rates:[]};
    const P=r.pts,N=200;const morceaux=[];
    for(let i=0;i<P.length-1;i+=N)morceaux.push({i0:i,i1:Math.min(P.length-1,i+N),pts:P.slice(i,Math.min(P.length,i+N+1))});
    const W=new Map(),rates=[];let fait=0,prochain=0;
    if(suivi)suivi(0,morceaux.length);
    const ouvrier=async()=>{while(prochain<morceaux.length){const m=prochain++,M=morceaux[m];
      const ll=simplifier(M.pts).map(p=>p.lat.toFixed(5)+","+p.lon.toFixed(5)).join(",");
      const q=`[out:json][timeout:25];way["highway"]["highway"!~"^(proposed|construction|abandoned|platform|elevator|corridor|raceway|bus_stop)$"]["area"!="yes"](around:30,${ll});out tags geom qt;`;
      try{const els=await requete(q,m);
        for(const e of els)if(e.type==="way"&&e.geometry&&!W.has(e.id))W.set(e.id,{t:e.tags||{},g:e.geometry.map(p=>[p.lat,p.lon])})}
      catch(e){rates.push(M)}
      if(suivi)suivi(++fait,morceaux.length);
    }};
    await Promise.all([ouvrier(),ouvrier(),ouvrier()]);
    if(rates.length===morceaux.length)throw new Error("Overpass indisponible");
    const V=[...W.values()];if(!rates.length)memoire.set(k,V);
    return {V,rates};
  }

  // ---------- résultat gardé dans le navigateur (localStorage), pour les visites suivantes ----------
  const CODE={bitume:"b",paves:"p",gravier:"g",terre:"t",inconnu:"i"},DECODE={b:"bitume",p:"paves",g:"gravier",t:"terre",i:"inconnu"};
  const cleLS=r=>"revetement:"+cle(r)+"|"+r.pts[0].lat.toFixed(4)+","+r.pts[0].lon.toFixed(4)+"|"+r.pts.length;
  function lireLS(r){try{const v=JSON.parse(localStorage.getItem(cleLS(r))||"null");if(!v||v.v!==1||v.s.length!==r.pts.length*3||Date.now()-v.t>30*864e5)return null;
    const S=[];for(let i=0;i<v.s.length;i+=3)S.push({cat:DECODE[v.s[i]]||"inconnu",est:v.s[i+1]==="1",etat:+v.s[i+2]||0,hw:v.hw[i/3]||""});return S}catch(e){return null}}
  function ecrireLS(r,S){try{
    const hw=S.map(s=>s.hw);const s=S.map(x=>(CODE[x.cat]||"i")+(x.est?"1":"0")+(x.etat|0)).join("");
    localStorage.setItem(cleLS(r),JSON.stringify({v:1,t:Date.now(),s,hw}));
    // 15 parcours au plus, les plus anciens partent
    const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("revetement:"))ks.push(k)}
    if(ks.length>15)ks.map(k=>{let t=0;try{t=JSON.parse(localStorage.getItem(k)).t||0}catch(e){}return [t,k]}).sort((a,b)=>a[0]-b[0]).slice(0,ks.length-15).forEach(x=>localStorage.removeItem(x[1]));
  }catch(e){}}

  // ---------- association des points du parcours aux voies ----------
  function associer(r,V){
    const lat0=r.pts[0].lat*Math.PI/180,kx=111320*Math.cos(lat0),ky=110540;
    const X=p=>[p[1]*kx,p[0]*ky];
    const C=60,grille=new Map(),segs=[];
    V.forEach((v,vi)=>{const c=classer(v.t),mineure=MINEURES.has(v.t.highway)||v.t.footway==="sidewalk";
      for(let i=1;i<v.g.length;i++){const a=X(v.g[i-1]),b=X(v.g[i]),s={a,b,c,mineure,vi};const si=segs.push(s)-1;
        const x0=Math.floor(Math.min(a[0],b[0])/C),x1=Math.floor(Math.max(a[0],b[0])/C),y0=Math.floor(Math.min(a[1],b[1])/C),y1=Math.floor(Math.max(a[1],b[1])/C);
        for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const g=x+":"+y;if(!grille.has(g))grille.set(g,[]);grille.get(g).push(si)}}});
    const out=[];let prev=-1;
    for(const p of r.pts){
      const q=X([p.lat,p.lon]),gx=Math.floor(q[0]/C),gy=Math.floor(q[1]/C),vus=new Set();
      let best=null,bc=1e9;
      for(let x=gx-1;x<=gx+1;x++)for(let y=gy-1;y<=gy+1;y++)for(const si of grille.get(x+":"+y)||[]){if(vus.has(si))continue;vus.add(si);
        const s=segs[si],dx=s.b[0]-s.a[0],dy=s.b[1]-s.a[1],L2=dx*dx+dy*dy;
        const t=L2?Math.max(0,Math.min(1,((q[0]-s.a[0])*dx+(q[1]-s.a[1])*dy)/L2)):0;
        const d=Math.hypot(q[0]-s.a[0]-t*dx,q[1]-s.a[1]-t*dy);if(d>30)continue;
        // sens : écart d'angle entre la voie et le parcours (0 à 90°), les voies perpendiculaires sont pénalisées
        const ang=(Math.atan2(dx,dy)*180/Math.PI+360)%180,cap=p.brg%180;let da=Math.abs(ang-cap);if(da>90)da=180-da;
        const cout=d+da*0.35+(s.mineure?4:0)+(s.vi===prev?-3:0);
        if(cout<bc){bc=cout;best=s}}
      if(best){prev=best.vi;out.push(best.c)}else{prev=-1;out.push({cat:"inconnu",est:false,etat:0,hw:""})}
    }
    // un point isolé différent de ses deux voisins (carrefour, pont) prend leur revêtement
    for(let i=1;i<out.length-1;i++)if(out[i-1].cat===out[i+1].cat&&out[i].cat!==out[i-1].cat)out[i]=out[i-1];
    return out;
  }

  // ---------- synthèse ----------
  function bilan(r,S){
    const km={},kmEst={};ORDRE.forEach(c=>{km[c]=0;kmEst[c]=0});let degr=0,tresDegr=0,nonlu=0;
    for(let i=1;i<r.pts.length;i++){const L=r.pts[i].d-r.pts[i-1].d,s=S[i];km[s.cat]+=L;if(s.est)kmEst[s.cat]+=L;if(s.etat>=2)degr+=L;if(s.etat>=3)tresDegr+=L;if(s.nonlu)nonlu+=L}
    return {km,kmEst,degr,tresDegr,nonlu,total:r.total};
  }
  // tronçons homogènes (pour la liste et la carte)
  function troncons(r,S,pred){
    const g=[];
    for(let i=1;i<r.pts.length;i++){const s=S[i];if(!pred(s)){continue}
      const l=g[g.length-1];
      if(l&&l.cat===s.cat&&l.i1>=i-3){l.i1=i;l.etat=Math.max(l.etat,s.etat);l.est=l.est&&s.est}
      else g.push({i0:i-1,i1:i,cat:s.cat,etat:s.etat,est:s.est,hw:s.hw})}
    return g.map(x=>({...x,d0:r.pts[x.i0].d,d1:r.pts[x.i1].d}));
  }

  // ---------- eau dans le sol ----------
  // jours : [{pluie, et0}] des 4 jours précédant la sortie (du plus ancien au plus récent) ;
  // pluieAvant : pluie du jour même avant le passage (mm). Renvoie un équivalent en mm d'eau en surface.
  function humidite(jours,pluieAvant){
    let S=0;for(const j of jours)S=Math.max(0,Math.min(40,S*0.85+(j.pluie||0)-0.8*(j.et0||0)));
    return S+(pluieAvant||0);
  }
  // état d'un chemin non revêtu selon l'eau dans le sol et la température
  function boue(cat,eau,temp){
    if(cat==="terre"){if(temp!=null&&temp<-2&&eau>0)return {l:1,t:"gelé"};
      return eau>=20?{l:3,t:"très boueux"}:eau>=10?{l:2,t:"boueux"}:eau>=4?{l:1,t:"gras"}:{l:0,t:"sec"}}
    if(cat==="gravier")return eau>=25?{l:2,t:"boueux par endroits"}:eau>=12?{l:1,t:"flaques"}:{l:0,t:"sec"};
    return {l:0,t:""};
  }
  // pluie et évaporation des 4 jours précédents, au milieu du parcours (Open-Meteo)
  async function pluiePassee(p,date){
    const d=new Date(date+"T12:00"),iso=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
    const a=new Date(d);a.setDate(a.getDate()-4);const b=new Date(d);b.setDate(b.getDate()-1);
    const u=new URL("https://api.open-meteo.com/v1/forecast");
    u.searchParams.set("latitude",p.lat.toFixed(3));u.searchParams.set("longitude",p.lon.toFixed(3));
    u.searchParams.set("daily","precipitation_sum,et0_fao_evapotranspiration,temperature_2m_min");
    u.searchParams.set("timezone","auto");u.searchParams.set("start_date",iso(a));u.searchParams.set("end_date",iso(b));
    const res=await fetch(u);if(!res.ok)throw new Error("Open-Meteo "+res.status);
    const j=await res.json(),D=j.daily;
    return D.time.map((t,i)=>({date:t,pluie:D.precipitation_sum[i]||0,et0:D.et0_fao_evapotranspiration[i]||0,tmin:D.temperature_2m_min[i]}));
  }

  // Revêtement point par point. Les points des morceaux non lus ont nonlu: true.
  // Un résultat complet est gardé 30 jours dans le navigateur.
  async function charger(r,suivi){
    const L=lireLS(r);if(L)return L;
    const {V,rates}=await voies(r,suivi);const S=associer(r,V);
    for(const M of rates)for(let i=M.i0+1;i<=M.i1;i++)S[i]={cat:"inconnu",est:false,etat:0,hw:"",nonlu:true};
    if(!rates.length)ecrireLS(r,S);
    return S;
  }
  return {charger,classer,associer,bilan,troncons,humidite,boue,pluiePassee,simplifier,requete,CATS,ORDRE,ETATS};
})();
