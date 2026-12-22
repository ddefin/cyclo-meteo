/* Indice de confiance, commun à l'accueil et à l'analyse : les 51 scénarios du modèle européen
   (ensemble IFS d'ECMWF, via Open-Meteo). On compte ceux qui restent au sec sur la période voulue.
   - Europe : ecmwf_ifs_europe_ensemble (9 km). Son passage de 6 h UTC s'arrête à 6 jours : quand une
     période n'est pas couverte, on prend ecmwf_ifs025_ensemble (25 km, monde entier, 15 jours).
   - « Au sec » : moins de 0,3 mm cumulés sur la période.
   Les heures sont des clés locales « AAAA-MM-JJTHH:00 » ; chez Open-Meteo, la pluie notée à 15 h est
   celle tombée entre 14 h et 15 h. Un « morceau » {p, t, f} vaut f heure de la pluie notée à t au point p. */
window.Scenarios=(function(){
  "use strict";
  const SEC=0.3,EUROPE="ecmwf_ifs_europe_ensemble",MONDE="ecmwf_ifs025_ensemble";
  const enEurope=p=>p.lat>33.1&&p.lat<70.9&&p.lon>-10.9&&p.lon<36.9;
  async function lire(modele,pts,periode){
    const u=new URL("https://ensemble-api.open-meteo.com/v1/ensemble");
    u.searchParams.set("latitude",pts.map(p=>p.lat.toFixed(2)).join(","));
    u.searchParams.set("longitude",pts.map(p=>p.lon.toFixed(2)).join(","));
    u.searchParams.set("hourly","precipitation");u.searchParams.set("models",modele);u.searchParams.set("timezone","auto");
    for(const k in periode)u.searchParams.set(k,periode[k]);
    let to=0;const c=new AbortController();to=setTimeout(()=>c.abort(),15000);
    try{
      const r=await fetch(u,{signal:c.signal});if(!r.ok)throw new Error("Open-Meteo "+r.status);
      let j=await r.json();if(!Array.isArray(j))j=[j];
      if(j.length!==pts.length)throw new Error("réponse incomplète");
      return j.map(x=>({i:new Map(x.hourly.time.map((t,k)=>[t.slice(0,13)+":00",k])),
        m:Object.keys(x.hourly).filter(k=>/^precipitation(_member\d+)?$/.test(k)).map(k=>x.hourly[k])}));
    }finally{clearTimeout(to)}
  }
  // clé de l'heure h (peut dépasser 24) du jour « AAAA-MM-JJ »
  const cle=(jour,h)=>new Date(Date.parse(jour+"T00:00Z")+h*36e5).toISOString().slice(0,13)+":00";
  // cumul de chaque scénario, ou null si une heure manque
  function cumuls(S,morceaux){
    const n=Math.min(...S.map(p=>p.m.length));if(!(n>=10)||!morceaux.length)return null;
    const out=new Array(n).fill(0);
    for(const x of morceaux){const p=S[x.p||0],i=p.i.get(x.t);if(i===undefined)return null;
      for(let k=0;k<n;k++){const v=p.m[k][i];if(v==null)return null;out[k]+=v*(x.f==null?1:x.f)}}
    return out;
  }
  function resume(c){
    if(!c)return null;
    const n=c.length,sec=c.filter(v=>v<SEC).length,p=sec/n*100,r=Math.round(p/5)*5,net=Math.max(r,100-r),tri=[...c].sort((a,b)=>a-b);
    const l=net>=85?3:net>=65?2:1;
    return {n,sec,p,l,pct:p>95?">95 %":p<5?"<5 %":r+" %",mot:["","faible","moyenne","élevée"][l],cls:["","bad","warn","ok"][l],haut:tri[Math.floor(n*.9)]};
  }
  /* Renvoie calc(listes) : une liste de morceaux par période → un résumé (ou null) par période. */
  function ouvrir(pts,periode){
    const src={};const get=m=>src[m]||(src[m]=lire(m,pts,periode).catch(()=>null));
    const modeles=pts.every(enEurope)?[EUROPE,MONDE]:[MONDE];
    return async function calc(listes){
      const out=listes.map(()=>null);
      for(const m of modeles){
        if(!listes.some((l,k)=>l.length&&!out[k]))break;
        const S=await get(m);if(!S)continue;
        listes.forEach((l,k)=>{if(l.length&&!out[k])out[k]=resume(cumuls(S,l))});
      }
      return out;
    };
  }
  return {ouvrir,cle,resume,SEC};
})();
