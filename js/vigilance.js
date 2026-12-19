/* Vigilance météo Météo-France, commune à l'accueil et à l'analyse.
   Données : bulletins CAP de Météo-France relayés par MeteoAlarm, lus par api/vigilance.php.
   Chaque bulletin couvre une période (aujourd'hui : de l'émission à minuit ; demain : 0 h → 0 h).
   Pour un département, un phénomène et un instant, le bulletin le plus récent qui couvre l'instant
   l'emporte ; un bulletin vert sans durée (« fin de vigilance ») annule les précédents. */
window.Vigi=(function(){
  "use strict";
  const URL_API="api/vigilance.php";
  const OFFICIEL="https://vigilance.meteofrance.fr/";
  const TYPES={1:"Vent violent",2:"Neige-verglas",3:"Orages",4:"Brouillard",5:"Canicule",6:"Grand froid",7:"Vagues-submersion",8:"Feux de forêt",9:"Avalanches",10:"Pluie",11:"Crues",12:"Crues",13:"Pluie-inondation"};
  // phénomènes qui comptent sur la route (les avalanches et la mer ne gênent pas une sortie sur route)
  const VELO={1:1,2:1,3:1,4:1,5:1,6:1,10:1,11:1,12:1,13:1};
  const NIV=["","verte","jaune","orange","rouge"];
  const cle=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");

  let promesse=null,charge=0;
  function charger(){
    if(promesse&&Date.now()-charge<10*60e3)return promesse;
    charge=Date.now();
    promesse=fetch(URL_API,{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}).then(j=>{
      if(!j||!Array.isArray(j.infos))throw new Error("format");
      j.infos.forEach(i=>{i._on=Date.parse(i.on);i._ex=Date.parse(i.ex);i._s=Date.parse(i.s);i._k=new Set(i.z.map(cle))});
      return j;
    }).catch(e=>{console.warn("Vigilance indisponible",e);promesse=null;return null});
    return promesse;
  }

  // département d'un point (IGN) : {code, nom}
  const deptCache=new Map();
  async function dept(lat,lon){
    const k=lat.toFixed(2)+","+lon.toFixed(2);
    if(deptCache.has(k))return deptCache.get(k);
    let out=null;
    try{
      const r=await fetch(`https://data.geopf.fr/geocodage/reverse?lon=${lon.toFixed(5)}&lat=${lat.toFixed(5)}&limit=1&index=address`);
      if(r.ok){const j=await r.json(),f=j.features&&j.features[0];
        if(f){const c=(f.properties.context||"").split(",").map(s=>s.trim());if(c[1])out={code:c[0],nom:c[1]}}}
    }catch(e){}
    deptCache.set(k,out);return out;
  }

  // état d'un département à l'instant t (ms) : {l, risques:[{t,l,nom,ex,d,c,velo}]}
  function etat(data,nom,t){
    const k=cle(nom),par={};
    if(!data)return {l:0,risques:[]};
    for(const i of data.infos){
      if(!i._k.has(k)||i._on>t)continue;
      const fin=i._ex<=i._on; // bulletin sans durée : fin de vigilance
      if(!fin&&i._ex<=t)continue;
      const cur=par[i.t],l=fin?1:i.l;
      if(!cur||i._s>cur.s||(i._s===cur.s&&l>cur.l))par[i.t]={s:i._s,l,i};
    }
    const risques=Object.entries(par).filter(([,v])=>v.l>=2).map(([t,v])=>({t:+t,l:v.l,nom:TYPES[t]||v.i.ev.replace(/^Vigilance \S+ /,""),ex:v.i._ex,d:v.i.d,c:v.i.c,velo:!!VELO[t]}))
      .sort((a,b)=>b.l-a.l||b.velo-a.velo);
    return {l:risques.reduce((m,r)=>Math.max(m,r.l),1),risques};
  }
  // pire état entre t0 et t1 (pas d'une heure), en fusionnant les phénomènes
  function pire(data,nom,t0,t1){
    const par={};let l=1;
    for(let t=t0;t<=t1+1;t+=3600e3){const e=etat(data,nom,Math.min(t,t1));l=Math.max(l,e.l);
      e.risques.forEach(r=>{if(!par[r.t]||r.l>par[r.t].l)par[r.t]=r})}
    return {l,risques:Object.values(par).sort((a,b)=>b.l-a.l||b.velo-a.velo)};
  }
  // niveau qui compte pour le vélo (les avalanches ne pénalisent pas un créneau)
  const niveauVelo=e=>e.risques.filter(r=>r.velo).reduce((m,r)=>Math.max(m,r.l),1);

  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const heure=ms=>{const d=new Date(ms);return d.getHours()+" h"+(d.getMinutes()?String(d.getMinutes()).padStart(2,"0"):"")};
  function jusqua(ms){
    const d=new Date(ms),now=new Date(),j0=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();
    const n=Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()-j0)/864e5);
    if(d.getHours()===0&&d.getMinutes()===0)return n===1?"jusqu'à ce soir minuit":n===2?"jusqu'à demain soir minuit":"jusqu'au "+d.toLocaleDateString((window.I18N?I18N.loc:"fr-FR"),{weekday:"long",day:"numeric"})+" 0 h";
    return "jusqu'à "+(n===0?"":n===1?"demain ":d.toLocaleDateString((window.I18N?I18N.loc:"fr-FR"),{weekday:"long"})+" ")+heure(ms);
  }
  // pastille courte : « Vigilance orange orages »
  function pastille(e){
    if(!e||e.l<2)return '<span class="vg l1">Pas de vigilance</span>';
    const r=e.risques[0],autres=e.risques.length-1;
    return `<span class="vg l${e.l}">Vigilance ${NIV[e.l]} ${esc(r.nom.toLowerCase())}${autres>0?" +"+autres:""}</span>`;
  }
  // liste détaillée des phénomènes
  function liste(e,avecFin){
    if(!e||e.l<2)return "";
    return '<ul class="vg-list">'+e.risques.map(r=>`<li class="l${r.l}"><b>${esc(r.nom)}</b> <span>${NIV[r.l]}${avecFin&&r.ex?" · "+jusqua(r.ex):""}</span>${r.l>=3&&r.c?`<small translate="no" lang="fr">${esc(r.c)}</small>`:""}</li>`).join("")+"</ul>";
  }
  return {charger,dept,etat,pire,niveauVelo,pastille,liste,NIV,TYPES,OFFICIEL,esc,cle};
})();
