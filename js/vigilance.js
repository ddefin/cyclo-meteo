/* Vigilance météo officielle (Météo-France, AEMET, et les services de 35 pays européens),
   commune à l'accueil et à l'analyse.
   Données : bulletins CAP relayés par MeteoAlarm, lus par api/vigilance.php?pays=xx.
   Zones : départements (IGN) en France ; ailleurs, zones MeteoAlarm (data/vigilance/, tools/vigilance/zones.mjs)
   ou polygones joints aux alertes.
   France :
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

  // pays couverts par MeteoAlarm : service officiel et page des alertes (sinon le nom donné par le flux)
  const SERVICES={
    fr:["Météo-France","https://vigilance.meteofrance.fr/"],
    es:["AEMET","https://www.aemet.es/es/eltiempo/prediccion/avisos"],
    pt:["IPMA","https://www.ipma.pt/pt/otempo/prev-sam/"],
    it:["Aeronautica Militare","https://www.meteoam.it/it/allerte"],
    de:["DWD","https://www.dwd.de/warnungen"],
    be:["IRM","https://www.meteo.be/fr/belgique"],
    nl:["KNMI","https://www.knmi.nl/nederland-nu/weer/waarschuwingen"],
    lu:["MeteoLux","https://www.meteolux.lu/"],
    ch:["MétéoSuisse","https://www.meteosuisse.admin.ch/"],
    at:["GeoSphere Austria","https://warnungen.zamg.at/"],
    ad:["Servei Meteorològic d'Andorra","https://www.meteo.ad/alertes"],
    ie:["Met Éireann","https://www.met.ie/warnings"],
    dk:["DMI","https://www.dmi.dk/varsler/"],
    no:["MET Norway","https://www.yr.no/"],
    se:["SMHI","https://www.smhi.se/vader/prognoser-och-varningar/varningar-och-meddelanden/varningar"],
    fi:["FMI","https://www.ilmatieteenlaitos.fi/varoitukset"],
    pl:["IMGW","https://meteo.imgw.pl/"],
    cz:["ČHMÚ","https://vystrahy-cr.chmi.cz/"],
    sk:["SHMÚ","https://www.shmu.sk/"],
    si:["ARSO","https://meteo.arso.gov.si/met/sl/warning/"],
    hr:["DHMZ","https://meteo.hr/upozorenja.php"],
    hu:["HungaroMet","https://www.met.hu/idojaras/veszelyjelzes/"],
    gr:["EMY","https://www.emy.gr/"],
    ro:["ANM","https://www.meteoromania.ro/avertizari/"],
    bg:["NIMH","https://weather.bg/"],
    rs:["RHMZ","https://www.meteoalarm.rs/"],
    ee:["Keskkonnaagentuur","https://www.ilmateenistus.ee/ilm/prognoosid/hoiatused/"],
    lv:["LVĢMC","https://bridinajumi.meteo.lv/"],
    lt:["LHMT","https://www.meteo.lt/"],
    is:["Veðurstofa Íslands","https://www.vedur.is/"],
    mt:["Malta Met","https://www.maltairport.com/weather/"],
    cy:["Cyprus Met","https://www.dom.org.cy/"],
    ba:["FHMZ / RHMZ","https://www.fhmzbih.gov.ba/"],
    me:["ZHMS","https://www.meteo.co.me/"],
    mk:["UHMR","https://uhmr.gov.mk/"],
    md:["SHS","https://www.meteo.md/"],
    us:["NWS","https://www.weather.gov/"],
    ca:["Environnement Canada","https://meteo.gc.ca/"]
  };
  // États-Unis et Canada : alertes lues pour un point (api/alertes-amerique.php)
  const AMERIQUE=new Set(["us","ca"]);
  const quart=v=>Math.round(v*4)/4;
  // pays dont les zones d'alerte sont décrites par code (fichier data/vigilance/zones-xx.json)
  const ZONES=new Set("at ba be bg cy cz de dk es fi gr hr hu ie is it lt md me mk mt nl pl pt ro rs si sk".split(" "));
  const MEMBRES=new Set(Object.keys(SERVICES));
  const langue=()=>(window.I18N&&I18N.lang)||"fr";

  /* Canada : l'hébergeur n'arrive pas à se connecter à api.weather.gc.ca (délai dépassé), alors que la source
     accepte la lecture depuis un navigateur. Mêmes règles que api/alertes-amerique.php, gardé en secours. */
  const PHENOMENES=[[/tornado|thunderstorm/,3],[/wind chill|extreme cold|cold weather|arctic outflow|frost|freeze(?!ing)/,6],
    [/blizzard|snow|winter|ice storm|freezing|sleet|lake effect/,2],[/heat/,5],[/fog/,4],[/flood/,12],[/rain/,10],
    [/surf|coastal|surge|rip current|marine|beach|tsunami|small craft|seas/,7],[/fire|red flag/,8],[/avalanche/,9],
    [/wind|gale|hurricane|tropical storm|typhoon|dust|squall/,1]];
  async function canada(lat,lon,lang){
    const d=.02,l=lang==="fr"?"fr":"en",ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),10000);
    try{
      const r=await fetch("https://api.weather.gc.ca/collections/weather-alerts/items?f=json&limit=100&bbox="+[lon-d,lat-d,lon+d,lat+d].map(x=>x.toFixed(4)).join(","),{signal:ctl.signal});
      if(!r.ok)throw new Error("HTTP "+r.status);
      const j=await r.json();if(!Array.isArray(j.features))throw new Error("format");
      const infos=[],vus=new Set();let nom="";
      for(const f of j.features){
        const p=f.properties||{},v=k=>p[k+"_"+l]||p[k+"_en"]||p[k]||"",ex=p.event_end_datetime||p.expiration_datetime||"";
        const n={red:4,orange:3,yellow:2}[String(p.risk_colour_en||p.risk_colour||"").toLowerCase()]||{warning:3,watch:2,advisory:2}[String(p.alert_type||"").toLowerCase()]||0;
        if(!n||(p.status_en||p.status)==="ended"||(ex&&Date.parse(ex)<Date.now()))continue;
        nom=nom||v("feature_name");
        const en=String(p.alert_name_en||p.alert_short_name_en||""),t=(PHENOMENES.find(([re])=>re.test(en.toLowerCase()))||[0,99])[1];
        const i={s:p.publication_datetime||"",on:p.validity_datetime||p.publication_datetime||"",ex,l:n,t,ev:v("alert_name")||en,g:["*"],p:[],
          d:String(v("alert_text")).replace(/\s+/g," ").trim().slice(0,600),c:""};
        const k=[t,n,i.on,ex,i.ev].join("|");if(!vus.has(k)){vus.add(k);infos.push(i)}
      }
      return {pays:"ca",mode:"max",source:l==="fr"?"Environnement Canada":"Environment Canada",web:l==="fr"?"https://meteo.gc.ca/":"https://weather.gc.ca/",infos,poly:{},noms:nom?{"*":nom}:{}};
    }finally{clearTimeout(to)}
  }

  const promesses=new Map();
  function charger(pays,z){
    pays=pays||"fr";
    const am=AMERIQUE.has(pays),pt=am&&z&&z.pts?z.pts[0]:null;
    if(am&&!pt)return Promise.resolve(null);
    const url=am?"api/alertes-amerique.php?pays="+pays+"&lat="+quart(pt[0])+"&lon="+quart(pt[1])+"&lang="+langue()
      :URL_API+(pays==="fr"?"":"?pays="+pays+"&lang="+langue());
    const k=url,m=promesses.get(k);
    if(m&&Date.now()-m.t<10*60e3)return m.p;
    const relais=()=>fetch(url,{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json()});
    const p=(pays==="ca"?canada(quart(pt[0]),quart(pt[1]),langue()).catch(relais):relais()).then(j=>{
      if(!j||!Array.isArray(j.infos))throw new Error("format");
      j.pays=j.pays||pays;j.mode=j.mode||"fr";
      j.infos.forEach(i=>{i._on=Date.parse(i.on);i._ex=Date.parse(i.ex);i._s=Date.parse(i.s);
        if(i.z)i._k=new Set(i.z.map(cle));
        i._g=new Set(i.g||[]);i._p=(i.p||[]).map(id=>j.poly&&j.poly[id]).filter(Boolean)});
      return j;
    }).catch(e=>{console.warn("Vigilance indisponible",pays,e);promesses.delete(k);return null});
    promesses.set(k,{p,t:Date.now()});
    return p;
  }

  // --- géographie : dans quel pays et quelle zone d'alerte tombe un point ---
  const json=u=>fetch(u).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json()});
  const fichiers=new Map();
  const fichier=u=>{if(!fichiers.has(u))fichiers.set(u,json(u).catch(e=>{fichiers.delete(u);throw e}));return fichiers.get(u)};
  function dansAnneau(x,y,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const xi=r[i][0],yi=r[i][1],xj=r[j][0],yj=r[j][1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
  const dansGeom=(x,y,g)=>g.reduce((c,r)=>dansAnneau(x,y,r)?!c:c,false);
  const dansBoite=(x,y,b,m=0)=>x>=b[0]-m&&x<=b[2]+m&&y>=b[1]-m&&y<=b[3]+m;
  const distBoite=(x,y,b)=>Math.hypot(Math.max(b[0]-x,0,x-b[2]),Math.max(b[1]-y,0,y-b[3]));
  // polygones CAP : [[lat,lon],…]
  function dansCap(lat,lon,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const yi=r[i][0],xi=r[i][1],yj=r[j][0],xj=r[j][1];if((yi>lat)!==(yj>lat)&&lon<(xj-xi)*(lat-yi)/(yj-yi)+xi)c=!c}return c}

  async function paysDe(lat,lon){
    let P;try{P=await fichier(lon<-32?"data/vigilance/pays-amerique.json":"data/vigilance/pays.json")}catch(e){return null}
    let best=null,dmin=1e9;
    for(const c of P){
      if(!dansBoite(lon,lat,c.b,.1))continue;
      if(dansGeom(lon,lat,c.g))return c.a==="LI"?"ch":c.a.toLowerCase(); // Liechtenstein : alertes de MétéoSuisse
      // près d'une côte ou d'une frontière, les contours simplifiés peuvent rater le point de quelques centaines de mètres
      for(const r of c.g)for(let i=0;i<r.length;i+=1){const d=Math.hypot(r[i][0]-lon,r[i][1]-lat);if(d<dmin){dmin=d;best=c.a}}
    }
    return dmin<(lon<-32?.15:.05)?(best==="LI"?"ch":best.toLowerCase()):null;
  }
  const nomPays=a=>{try{return new Intl.DisplayNames([window.I18N?I18N.loc:"fr-FR"],{type:"region"}).of(a.toUpperCase())}catch(e){return a.toUpperCase()}};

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

  /* Zone d'alerte d'un point :
     {pays:"fr", code:"77", nom:"Seine-et-Marne"}                       France, par département
     {pays:"es", code:"ES219", codes:Set, nom:"…", pts:[[lat,lon]]}      pays à zones codées
     {pays:"ch", code:"CH", codes:Set(), nom:"Suisse", pts:[…], entier}  pays à alertes par polygone
     {pays:null}                                                          hors des pays couverts
     null                                                                 lecture impossible */
  const zoneCache=new Map();
  async function zone(lat,lon){
    const k=lat.toFixed(3)+","+lon.toFixed(3);
    if(zoneCache.has(k))return zoneCache.get(k);
    let pays=await paysDe(lat,lon),out;
    if(pays===null&&lat>41&&lat<51.6&&lon>-5.6&&lon<9.9)pays="fr"; // contours indisponibles : France par défaut
    if(!pays||!MEMBRES.has(pays))out={pays:null};
    else if(pays==="fr"){const d=await dept(lat,lon);out=d?{pays,code:d.code,nom:d.nom}:null}
    else if(AMERIQUE.has(pays)){const a=quart(lat),o=quart(lon);out={pays,code:pays.toUpperCase()+a+","+o,codes:new Set(["*"]),nom:nomPays(pays),pts:[[a,o]]}}
    else if(ZONES.has(pays)){
      try{
        const Z=await fichier("data/vigilance/zones-"+pays+".json");
        let z=Z.find(z=>dansBoite(lon,lat,z.b)&&dansGeom(lon,lat,z.g));
        if(!z){let dm=1e9;for(const c of Z){const d=distBoite(lon,lat,c.b);if(d<dm){dm=d;z=c}}if(dm>.3)z=null}
        out=z?{pays,code:z.c[0],codes:new Set(z.c),nom:z.n,pts:[[lat,lon]]}:{pays,code:pays.toUpperCase(),codes:new Set(),nom:nomPays(pays),pts:[[lat,lon]],entier:true};
      }catch(e){out=null}
    }else out={pays,code:pays.toUpperCase(),codes:new Set(),nom:nomPays(pays),pts:[[lat,lon]],entier:true};
    if(out)zoneCache.set(k,out);
    return out;
  }
  // regroupe les zones de plusieurs points (une zone par code ; pays entier : on garde tous les points)
  function regrouper(zs){
    const out=[];
    for(const z of zs){if(!z||!z.pays)continue;
      const d=out.find(x=>x.pays===z.pays&&x.code===z.code);
      if(d){if(z.pts)d.pts=d.pts.concat(z.pts)}else out.push({...z,pts:z.pts?z.pts.slice():undefined})}
    return out;
  }
  // nom affiché : le nom donné par le flux officiel (accents justes), sinon celui du fichier de zones
  function libelle(z,data){
    if(!z)return "";
    if(z.pays==="fr")return z.nom+" ("+z.code+")";
    const n=(data&&data.noms&&(data.noms[z.code]||(z.codes&&z.codes.has("*")&&data.noms["*"])))||z.nom;
    return z.entier?n:n+" · "+nomPays(z.pays);
  }
  function service(pays,data){
    const s=SERVICES[pays];
    if(s&&pays==="ca"&&langue()!=="fr")return {nom:"Environment Canada",url:"https://weather.gc.ca/"};
    if(s)return {nom:s[0],url:s[1]};
    return {nom:(data&&data.source)||"MeteoAlarm",url:(data&&data.web)||"https://meteoalarm.org/"};
  }

  // une alerte (hors France) concerne-t-elle la zone ?
  function concerne(i,z){
    for(const c of i._g)if(z.codes&&z.codes.has(c))return true;
    if(z.pts)for(const poly of i._p)for(const [la,lo] of z.pts)if(dansCap(la,lo,poly.p))return true;
    return !!(z.entier&&!i._p.length&&i._g.size); // pays sans carte des zones : toute alerte du pays compte
  }
  // fin à 23:59:59 → affichée « minuit »
  const risque=(t,l,i)=>({t:+t,l,nom:TYPES[t]||i.ev.replace(/^Vigilance \S+ /,""),ex:i._ex%60e3===59e3?i._ex+1e3:i._ex,d:i.d,c:i.c,velo:!!VELO[t]});

  // état d'une zone à l'instant t (ms) : {l, risques:[{t,l,nom,ex,d,c,velo}]}
  // z : zone (ou, pour la France, simple nom de département comme avant)
  function etat(data,z,t){
    const par={};
    if(!data)return {l:0,risques:[]};
    if(data.mode!=="fr"){
      // hors France : chaque alerte vaut pour sa période ; on garde le niveau le plus fort par phénomène
      for(const i of data.infos){
        if(i._on>t||!(i._ex>t)||!concerne(i,z))continue;
        const cur=par[i.t];if(!cur||i.l>cur.l||(i.l===cur.l&&i._ex>cur.i._ex))par[i.t]={l:i.l,i};
      }
    }else{
      const k=cle(typeof z==="string"?z:z.nom);
      for(const i of data.infos){
        if(!i._k||!i._k.has(k)||i._on>t)continue;
        const fin=i._ex<=i._on; // bulletin sans durée : fin de vigilance
        if(!fin&&i._ex<=t)continue;
        const cur=par[i.t],l=fin?1:i.l;
        if(!cur||i._s>cur.s||(i._s===cur.s&&l>cur.l))par[i.t]={s:i._s,l,i};
      }
    }
    const risques=Object.entries(par).filter(([,v])=>v.l>=2).map(([t,v])=>risque(t,v.l,v.i)).sort((a,b)=>b.l-a.l||b.velo-a.velo);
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
  return {charger,dept,pays:paysDe,zone,regrouper,libelle,service,nomPays,etat,pire,niveauVelo,pastille,liste,NIV,TYPES,OFFICIEL,esc,cle};
})();
