/* Moteur commun à l'analyse et au comparateur : lecture du GPX, modèle de vitesse à effort constant,
   prévision Open-Meteo sur le parcours et évaluation d'une heure de départ.
   Fonctions globales (script classique) ; js/chaussee.js doit être chargé avant pour l'état de la route. */
"use strict";
const rad=d=>d*Math.PI/180, deg=r=>r*180/Math.PI;

// ---------- GPX ----------
function haversine(a,b){const R=6371000,dl=rad(b.lat-a.lat),dg=rad(b.lon-a.lon);const x=Math.sin(dl/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(x))}
function bearing(a,b){const p1=rad(a.lat),p2=rad(b.lat),dl=rad(b.lon-a.lon);return(deg(Math.atan2(Math.sin(dl)*Math.cos(p2),Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl)))+360)%360}
function parseGPX(text){
  const doc=new DOMParser().parseFromString(text,"application/xml");
  if(doc.getElementsByTagName("parsererror").length)throw new Error("Le fichier n'est pas un GPX lisible.");
  let nodes=[...doc.getElementsByTagName("trkpt")];
  if(nodes.length<2)nodes=[...doc.getElementsByTagName("rtept")];
  if(nodes.length<2)throw new Error("Aucun tracé trouvé dans ce fichier (ni trace, ni itinéraire).");
  const name=(doc.querySelector("trk > name, rte > name, metadata > name")||{}).textContent||"";
  const pts=[];
  for(const n of nodes){const lat=parseFloat(n.getAttribute("lat")),lon=parseFloat(n.getAttribute("lon"));if(!isFinite(lat)||!isFinite(lon))continue;
    const e=n.getElementsByTagName("ele")[0];pts.push({lat,lon,ele:e?parseFloat(e.textContent):NaN})}
  return {pts,name:name.trim()};
}
function prepare(raw){
  let d=0;const pts=[];
  for(let i=0;i<raw.length;i++){if(i)d+=haversine(raw[i-1],raw[i]);pts.push({...raw[i],d})}
  const total=d; if(total<1000)throw new Error("Le tracé fait moins d'un kilomètre.");
  const step=100,res=[];let j=0;
  for(let x=0;x<=total;x+=step){while(j<pts.length-2&&pts[j+1].d<x)j++;const a=pts[j],b=pts[j+1],t=b.d>a.d?(x-a.d)/(b.d-a.d):0;
    res.push({lat:a.lat+(b.lat-a.lat)*t,lon:a.lon+(b.lon-a.lon)*t,ele:isFinite(a.ele)&&isFinite(b.ele)?a.ele+(b.ele-a.ele)*t:NaN,d:x})}
  const last=pts[pts.length-1];if(total-res[res.length-1].d>1)res.push({lat:last.lat,lon:last.lon,ele:last.ele,d:total});
  const hasEle=res.filter(p=>isFinite(p.ele)).length>res.length*.8;
  if(hasEle){
    let lastE=res.find(p=>isFinite(p.ele)).ele;res.forEach(p=>{if(!isFinite(p.ele))p.ele=lastE;else lastE=p.ele});
    const s=res.map((p,i)=>{let a=0,n=0;for(let k=Math.max(0,i-2);k<=Math.min(res.length-1,i+2);k++){a+=res[k].ele;n++}return a/n});res.forEach((p,i)=>p.ele=s[i])}
  else res.forEach(p=>p.ele=0);
  for(let i=0;i<res.length;i++){const a=res[Math.max(0,i-1)],b=res[Math.min(res.length-1,i+1)];res[i].brg=bearing(a,b);res[i].grade=b.d>a.d?(b.ele-a.ele)/(b.d-a.d):0}
  let up=0,dn=0;for(let i=1;i<res.length;i++){const dz=res[i].ele-res[i-1].ele;if(dz>0)up+=dz;else dn-=dz}
  const loop=haversine(res[0],res[res.length-1])<1500;
  // trace : tous les points du fichier, pour la vue 3D (pts n'en garde qu'un tous les 100 m et coupe les virages)
  return {pts:res,trace:pts,total,up,dn,hasEle,loop};
}
// ---------- modèle de vitesse : effort constant, freiné par la pente et le vent ----------
// Puissance calée sur la vitesse sur le plat sans vent, un peu plus d'effort en montée, roue libre
// dans les fortes descentes. Vent à 10 m ramené à hauteur de cycliste (×0,75).
const PHY={g:9.81,cda:0.36,crr:0.0055,rho:1.2,vent:0.75,vmax:55/3.6,vmin:5/3.6};
function resist(v,gr,m,hw){const va=v+hw;return m*PHY.g*(PHY.crr+gr)+0.5*PHY.rho*PHY.cda*va*Math.abs(va)}
function rider(vflat,m){const v=vflat/3.6;return {m,P0:resist(v,0,m,0)*v}}
function effort(M,gr){return gr>0?M.P0*Math.min(1.5,1+gr*8):gr<0?M.P0*Math.max(0,1+gr*12):M.P0}
function speedAt(M,gr,hw){
  const P=effort(M,gr),f=v=>resist(v,gr,M.m,hw)*v;
  if(f(PHY.vmax)<=P)return PHY.vmax;
  if(f(PHY.vmin)>=P)return PHY.vmin;
  let lo=PHY.vmin,hi=PHY.vmax;for(let k=0;k<28;k++){const mid=(lo+hi)/2;if(f(mid)>P)hi=mid;else lo=mid}
  return lo;
}
// heures de passage (min depuis le départ) ; W nul = sans vent
function timeline(r,M,pauseMin,W,start){
  const t=[0],half=r.total/2;let J=0,paused=false;
  for(let i=1;i<r.pts.length;i++){const a=r.pts[i-1],b=r.pts[i],L=b.d-a.d,gr=L>0?Math.max(-.2,Math.min(.2,(b.ele-a.ele)/L)):0;
    let hw=0;if(W){const w=wx(W,b.d,start+t[i-1]);hw=w.ws/3.6*PHY.vent*Math.cos(rad(w.wd-b.brg))}
    const v=speedAt(M,gr,hw),dt=L/v,P=Math.max(0,Math.min(effort(M,gr),resist(v,gr,M.m,hw)*v));
    J+=P*dt;let x=t[i-1]+dt/60;if(!paused&&b.d>=half){paused=true;x+=pauseMin}t.push(x)}
  return {T:t,kj:J/1000};
}
function reverseRoute(r){
  const pts=r.pts.slice().reverse().map(p=>({...p,d:r.total-p.d,brg:(p.brg+180)%360,grade:-p.grade}));
  const trace=r.trace&&r.trace.slice().reverse().map(p=>({...p,d:r.total-p.d}));
  return {...r,pts,trace,up:r.dn,dn:r.up,reversed:!r.reversed};
}
// La prévision W d'une boucle, pour la rouler dans l'autre sens : mêmes points, distances comptées depuis l'autre bout.
function reverseWeather(W,total){return W.map(w=>({...w,d:total-w.d,z:w.z&&(d=>w.z(total-d))}))}

// ---------- météo ----------
function samplePoints(r){
  const n=Math.min(12,Math.max(3,Math.round(r.total/12000)+1));const idx=[];
  for(let k=0;k<n;k++)idx.push(Math.round(k*(r.pts.length-1)/(n-1)));
  return [...new Set(idx)];
}
function inFrance(p){return p.lat>41&&p.lat<51.6&&p.lon>-5.6&&p.lon<9.9}
// Prévision horaire du jour (et de la veille, pour l'état de la route) en plusieurs points, en un seul appel.
// Renvoie pour chaque point {h, road, sunrise, sunset} : h = tableaux horaires à partir de 0 h du jour
// (24 valeurs par jour ; days > 1 pour les longues sorties qui roulent la nuit, BRM).
const isoDay=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
// Pluie AROME par quart d'heure, pour les 6 heures qui viennent (France et voisinage). Un tableau par point :
// la case k vaut la pluie (mm) tombée entre k et k+1 quarts d'heure après 0 h, null hors de la prévision.
// Facultatif : en cas d'échec ou après 6 s, on garde la prévision horaire.
async function fetchQuarts(pts,date,days){
  if(pts.length>30||!pts.every(inFrance))return null;
  const u=new URL("https://api.open-meteo.com/v1/forecast");
  u.searchParams.set("latitude",pts.map(p=>p.lat.toFixed(4)).join(","));
  u.searchParams.set("longitude",pts.map(p=>p.lon.toFixed(4)).join(","));
  u.searchParams.set("minutely_15","precipitation");u.searchParams.set("forecast_minutely_15","25");
  u.searchParams.set("models","meteofrance_arome_france_hd_15min");u.searchParams.set("timezone","auto");
  const c=new AbortController(),to=setTimeout(()=>c.abort(),6000);
  try{
    const res=await fetch(u,{signal:c.signal});if(!res.ok)return null;
    let js=await res.json();if(!Array.isArray(js))js=[js];
    if(js.length!==pts.length)return null;
    const t0=Date.parse(date+"T00:00Z");
    return js.map(j=>{const q=new Array(96*days).fill(null);
      j.minutely_15.time.forEach((t,i)=>{const k=Math.round((Date.parse(t.slice(0,16)+"Z")-t0)/9e5)-1;if(k>=0&&k<q.length)q[k]=j.minutely_15.precipitation[i]});
      return q});
  }catch(e){return null}finally{clearTimeout(to)}
}
// Brouillard et orages : les modèles de Météo-France ne donnent jamais le premier chez Open-Meteo (pas de code 45 ou 48)
// et sous-estiment les seconds (codes 95 et plus, calculés avec peu d'indices). On les lit aussi dans le meilleur modèle disponible. Un tableau de codes par point, à partir de 0 h du jour. Facultatif, comme fetchQuarts.
const estBrume=c=>c===45||c===48,estOrage=c=>c>=95,estNeige=c=>c>=71&&c<=77||c===85||c===86;
async function fetchCiel(pts,date,fin){
  const u=new URL("https://api.open-meteo.com/v1/forecast");
  u.searchParams.set("latitude",pts.map(p=>p.lat.toFixed(4)).join(","));
  u.searchParams.set("longitude",pts.map(p=>p.lon.toFixed(4)).join(","));
  u.searchParams.set("hourly","weather_code");u.searchParams.set("timezone","auto");
  u.searchParams.set("start_date",date);u.searchParams.set("end_date",fin);
  const c=new AbortController(),to=setTimeout(()=>c.abort(),6000);
  try{
    const res=await fetch(u,{signal:c.signal});if(!res.ok)return null;
    let js=await res.json();if(!Array.isArray(js))js=[js];
    return js.length===pts.length?js.map(j=>j.hourly.weather_code):null;
  }catch(e){return null}finally{clearTimeout(to)}
}
// Montagne : deux modèles à maille fine, Météo-France et l'allemand ICON, valent mieux qu'un. Réglé sur les relevés de stations
// d'altitude des Alpes, d'Italie, de Slovénie et d'Espagne (voir README) ; au-delà de cette zone ou de 3 jours, un seul modèle.
const MONTS=600;
const enEurope=p=>inFrance(p)||p.lat>=35.9&&p.lat<=49.1&&p.lon>=-10&&p.lon<=19;
// de la péninsule Ibérique aux Alpes et à la Sicile, jusqu'au jour « fin » compris
function deuxModeles(pts,fin){
  const t=new Date();t.setHours(0,0,0,0);return Math.round((new Date(fin+"T00:00")-t)/864e5)<=3&&pts.every(enEurope);
}
// Part d'ICON dans la moyenne : deux tiers là où sa maille est de 2 km (Alpes, nord de l'Italie, Massif central), la moitié
// là où elle est de 7 km (Pyrénées, Espagne, centre et sud de l'Italie)
const partIcon=p=>p.lat>=43.2&&p.lat<=58&&p.lon>=-3.9&&p.lon<=20.3?2/3:1/2;
// Températures des deux modèles, par point : {icon, mf}. En France, Météo-France est déjà la prévision de base (mf absent).
// Facultatif, comme fetchQuarts.
async function fetchMonts(pts,deb,fin,base){
  const u=new URL("https://api.open-meteo.com/v1/forecast"),MF="meteofrance_seamless",IC="icon_seamless",seul=base===MF;
  u.searchParams.set("latitude",pts.map(p=>p.lat.toFixed(4)).join(","));
  u.searchParams.set("longitude",pts.map(p=>p.lon.toFixed(4)).join(","));
  u.searchParams.set("hourly","temperature_2m");u.searchParams.set("models",seul?IC:MF+","+IC);u.searchParams.set("timezone","auto");
  u.searchParams.set("start_date",deb);u.searchParams.set("end_date",fin);
  const c=new AbortController(),to=setTimeout(()=>c.abort(),6000);
  try{
    const res=await fetch(u,{signal:c.signal});if(!res.ok)return null;
    let js=await res.json();if(!Array.isArray(js))js=[js];
    // Open-Meteo ajoute le nom du modèle à la variable quand il y en a deux
    return js.length===pts.length?js.map(j=>seul?{icon:j.hourly.temperature_2m}:{icon:j.hourly["temperature_2m_"+IC],mf:j.hourly["temperature_2m_"+MF]}):null;
  }catch(e){return null}finally{clearTimeout(to)}
}
async function fetchPoints(pts,date,days,monts){
  days=Math.max(1,Math.min(16,Math.round(days)||1));
  const today=new Date();today.setHours(0,0,0,0);const dd=(new Date(date+"T00:00")-today)/864e5;
  // la prévision gratuite ne va pas au-delà de 16 jours
  days=Math.max(1,Math.min(days,16-Math.max(0,Math.round(dd))));
  const fr=pts.every(inFrance),fin=dd+days-1,model=fr&&fin<=3?"meteofrance_seamless":"best_match";
  const u=new URL("https://api.open-meteo.com/v1/forecast");
  u.searchParams.set("latitude",pts.map(p=>p.lat.toFixed(4)).join(","));
  u.searchParams.set("longitude",pts.map(p=>p.lon.toFixed(4)).join(","));
  u.searchParams.set("hourly","temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,relative_humidity_2m,dew_point_2m,is_day,cape");
  u.searchParams.set("daily","sunrise,sunset");
  u.searchParams.set("models",model);
  u.searchParams.set("timezone","auto");
  // la veille aussi : la pluie des heures précédentes dit si la route est mouillée
  const pv=new Date(date+"T12:00");pv.setDate(pv.getDate()-1);
  const ed=new Date(date+"T12:00");ed.setDate(ed.getDate()+days-1);
  u.searchParams.set("start_date",isoDay(pv));u.searchParams.set("end_date",isoDay(ed));
  const quarts=dd===0?fetchQuarts(pts,date,days):null;
  const ciel=model==="meteofrance_seamless"?fetchCiel(pts,date,isoDay(ed)):null;
  // en France, tout est croisé avec ICON et ECMWF jusqu'à 6 jours (js/modeles.js) ; en montagne ailleurs, la température seulement
  const loin=fin>3,croise=fr&&window.Modeles&&fin<=Modeles.JOURS?Modeles.autres(u,{},loin):null;
  const duo=!croise&&monts&&deuxModeles(pts,isoDay(ed))?fetchMonts(pts,isoDay(pv),isoDay(ed),model):null;
  const rep=await Previsions.lire(u);
  let js=rep.json;if(!Array.isArray(js))js=[js];
  const fill=a=>{let last=null;for(let i=0;i<a.length;i++){if(a[i]==null)a[i]=last;else last=a[i]}let nx=null;for(let i=a.length-1;i>=0;i--){if(a[i]==null)a[i]=nx;else nx=a[i]}return a};
  const Q=await quarts,B=await ciel,D=await duo,X=await croise,deux=!!X&&X.length===js.length;
  const P=js.map((j,n)=>{
    let full=j.hourly;if(deux)full=Modeles.croiser(full,X[n],monts?partIcon(pts[n]):1/2,loin);
    for(const key in full)if(key!=="time")fill(full[key]);
    // le ressenti suit la température ; le point de rosée ne peut pas la dépasser
    const I=D&&D[n].icon,M=D&&D[n].mf||full.temperature_2m,part=partIcon(pts[n]);
    if(I&&I.length===full.time.length)I.forEach((v,x)=>{const t=full.temperature_2m[x];if(v==null||M[x]==null||t==null)return;
      const e=v*part+M[x]*(1-part)-t;full.temperature_2m[x]=t+e;full.apparent_temperature[x]+=e;if(full.dew_point_2m)full.dew_point_2m[x]=Math.min(full.dew_point_2m[x],t+e)});
    const off=Math.max(0,full.time.findIndex(s=>s.startsWith(date)));const h={};
    for(const key in full)h[key]=full[key].slice(off,off+24*days);
    // Open-Meteo note à 15 h la pluie tombée entre 14 h et 15 h : on la range à l'heure où elle tombe
    h.precipitation=full.precipitation.slice(off+1,off+1+24*days);
    // neige : le code noté à 15 h décrit aussi ce qui tombe entre 14 h et 15 h, on le range comme la pluie
    h.neige=Array.from({length:24*days},(_,x)=>estNeige(full.weather_code[Math.min(off+x+1,full.weather_code.length-1)]));
    const q=Q&&Q[n];
    if(q)for(let x=0;x<24*days;x++){const v=q.slice(x*4,x*4+4);if(v.length===4&&v.every(a=>a!=null))h.precipitation[x]=v[0]+v[1]+v[2]+v[3]}
    // orage : un seul modèle suffit ; brouillard : une pluie ou une neige annoncée par Météo-France garde son code
    if(B)for(let x=0;x<24*days;x++)if(estOrage(B[n][x])||estBrume(B[n][x])&&!(h.weather_code[x]>=51))h.weather_code[x]=B[n][x];
    const road=[];for(let x=0;x<24*days;x++)road.push(window.Chaussee?Chaussee.etat(full,off+x):null);
    const di=Math.max(0,j.daily.time.indexOf(date));
    // alt : altitude de la prévision ; brut et off : la veille comprise, pour l'état de la route à une autre altitude
    return {h,q,road,alt:j.elevation,brut:full,off,sunrise:j.daily.sunrise[di],sunset:j.daily.sunset[di]};
  });
  if(!P.length||P[0].h.temperature_2m.every(v=>v==null))throw new Error("Pas encore de prévision disponible pour ce jour.");
  return {P,model,croise:deux&&(loin?"ICON et ECMWF":"Météo-France, ICON et ECMWF"),recu:rep.recu,vieux:rep.vieux};
}
// Prévision aux points d'échantillonnage d'un parcours : W = [{idx, d, h, road, sunrise, sunset}].
async function fetchWeather(r,date,days){
  const idx=samplePoints(r);
  const {P,model,croise,recu,vieux}=await fetchPoints(idx.map(i=>r.pts[i]),date,days,enMontagne(r));
  // l'altitude du tracé lui-même : un décalage constant du GPX reste sans effet
  return {W:P.map((p,k)=>({idx:idx[k],d:r.pts[idx[k]].d,...p,z:profil(r),alt:r.pts[idx[k]].ele})),model,croise,recu,vieux};
}
const enMontagne=r=>r.hasEle&&r.pts.some(p=>p.ele>=MONTS);
// altitude du tracé au mètre d ; null sans altitude dans le fichier : aucune correction
const profil=r=>r.hasEle?d=>r.pts[Math.max(0,Math.min(r.pts.length-1,Math.round(d/100)))].ele:null;
// Écart de température (°C) entre le point de prévision w et le passage au mètre d : 0,65 °C par 100 m
const ecartAlt=(w,d)=>w.z&&w.alt!=null?(w.alt-w.z(d))*0.0065:0;
// État de la route à une autre altitude que le point de prévision, au degré près (gardé : wx est appelé des milliers de fois)
function routeA(w,i,e){
  const k=Math.round(e);if(!k||!w.brut||!window.Chaussee)return w.road?w.road[i]:null;
  const M=w.sols||(w.sols=new Map()),c=k+"|"+(w.off+i);if(M.has(c))return M.get(c);
  const b=w.brut,x=w.off+i,h={...b};
  if(b.temperature_2m[x]!=null){
    // l'air perd 0,18 °C de point de rosée par 100 m, jusqu'à saturation
    const T=b.temperature_2m[x]+k,sat=t=>Math.exp(17.62*t/(243.12+t)),td=b.dew_point_2m&&b.dew_point_2m[x];
    const un=v=>{const a=[];a.length=b.temperature_2m.length;a[x]=v;return a};
    h.temperature_2m=un(T);
    if(td!=null){const D=Math.min(T,td+k*0.28);h.dew_point_2m=un(D);h.relative_humidity_2m=un(100*sat(D)/sat(T))}
  }
  const v=Chaussee.etat(h,x);M.set(c,v);return v;
}
const toMin=s=>{const t=s.slice(11,16).split(":");return +t[0]*60+ +t[1]};
// pluie (mm/h) à la minute t : quart d'heure AROME s'il existe, sinon prévision horaire
function rainAt(w,t){
  const q=w.q&&w.q[Math.max(0,Math.floor(t/15))];if(q!=null)return q*4;
  const a=w.h.precipitation;return a[Math.max(0,Math.min(a.length-1,Math.floor(t/60)))]||0;
}
function wx(W,d,tMin){
  let best=W[0];for(const w of W)if(Math.abs(w.d-d)<Math.abs(best.d-d))best=w;
  // tMin peut dépasser 24 h (sortie de nuit) : les tableaux couvrent alors plusieurs jours
  const h=best.h,N=h.temperature_2m.length-1,i=Math.max(0,Math.min(N,Math.floor(tMin/60))),j=Math.min(N,i+1),f=Math.max(0,Math.min(1,tMin/60-i));
  const L=k=>h[k][i]+(h[k][j]-h[k][i])*f;
  // température et ressenti : ramenés à l'altitude du passage, puis mélangés entre le point de prévision d'avant et celui d'après
  let A=null,B=null;for(const w of W){if(w.d<=d&&(!A||w.d>A.d))A=w;if(w.d>=d&&(!B||w.d<B.d))B=w}
  A=A||B;B=B||A;const m=B.d>A.d?(d-A.d)/(B.d-A.d):0;
  const V=k=>{const v=w=>{const a=w.h[k];return a[i]+(a[j]-a[i])*f+ecartAlt(w,d)};return m?v(A)+(v(B)-v(A))*m:v(A)};
  const temp=V("temperature_2m"),e=ecartAlt(best,d);
  const rain=rainAt(best,tMin);
  // rain : mm d'eau par heure, neige fondue comprise ; neige : vrai si ce qui tombe est de la neige
  // Plus de 150 m au-dessus ou au-dessous du point de prévision, la limite pluie-neige peut être franchie.
  let blanc=!!(h.neige&&h.neige[i]);if(Math.abs(e)>=1)blanc=e<0?blanc||temp<=0.5:blanc&&temp<2.5;
  return {temp,app:V("apparent_temperature"),rain,neige:rain>=0.1&&blanc,
    ws:L("wind_speed_10m"),wd:h.wind_direction_10m[Math.min(N,Math.round(tMin/60))],gust:L("wind_gusts_10m"),code:h.weather_code[Math.min(N,Math.round(tMin/60))],road:routeA(best,i,e)};
}
// nuit à la minute t (comptée depuis 0 h du jour de départ, peut dépasser 24 h) ; lever et coucher varient peu d'un jour à l'autre
function isNight(sun,t){const m=((t%1440)+1440)%1440;return m<sun.rise||m>sun.set
}

// ---------- évaluation d'un départ ----------
function evaluate(r,M,pause,W,start,sun){
  const tl=timeline(r,M,pause,W,start),T=tl.T;
  let rain=0,wet=0,headSum=0,wsSum=0,len=0,appMin=99,gustMax=0,dark=0,ice=0,iceKm=0,wetKm=0,fk=0,dk=0,tSum=0,tN=0,chaud=-99,tChaud=null,chauffe=0,brume=0,brumeKm=0,tBrume=null,orage=0,orageKm=0,tOrage=null,neige=0,neigeKm=0,neigeMm=0,tNeige=null;
  const step=Math.max(1,Math.floor(r.pts.length/300));
  for(let i=step;i<r.pts.length;i+=step){
    const p=r.pts[i],t=start+T[i],dt=T[i]-T[i-step],L=p.d-r.pts[i-step].d,w=wx(W,p.d,t);
    rain+=w.rain*dt/60; if(w.rain>=0.1)wet+=dt;
    const hc=w.ws*Math.cos(rad(w.wd-p.brg));headSum+=hc*L;wsSum+=w.ws*L;len+=L;if(hc>3)fk+=L;else if(hc<-3)dk+=L;
    appMin=Math.min(appMin,w.app);if(w.app>chaud){chaud=w.app;tChaud=t}chauffe+=Math.max(0,w.app-30)*dt/60;gustMax=Math.max(gustMax,w.gust);tSum+=w.temp;tN++;
    if(isNight(sun,t))dark+=dt;
    if(w.neige){neige+=dt;neigeKm+=L;neigeMm+=w.rain*dt/60;tNeige??=t}
    if(estBrume(w.code)){brume+=dt;brumeKm+=L;tBrume??=t}
    if(estOrage(w.code)){orage+=dt;orageKm+=L;tOrage??=t}
    if(w.road){if(w.road.l>=3){ice+=dt;iceKm+=L}else if(w.road.l>=1)wetKm+=L}
  }
  const head=headSum/len,ws=wsSum/len,dur=T[T.length-1];
  // head : composante nette face/dos (proche de 0 sur une boucle) ; ws : force moyenne du vent rencontré
  // chaud : ressenti maxi, à tChaud ; chauffe : degrés-heures de ressenti au-dessus de 30 °C (mêmes règles dans les applications)
  const score=rain*6+wet/60*3+dark*0.25+Math.max(0,head)*0.6+Math.max(0,ws-15)*0.15+Math.max(0,2-appMin)*1.2+Math.max(0,gustMax-45)*0.4+ice*0.15+chauffe+brume*0.1+(orage?5+orage*0.3:0)+(neige?3+neige*0.15:0);
  return {start,end:start+dur,dur,T,kj:tl.kj,rain,wet,head,ws,appMin,gustMax,dark,ice,iceKm,wetKm,fk,dk,tAvg:tN?tSum/tN:15,chaud,tChaud,chauffe,brume,brumeKm,tBrume,orage,orageKm,tOrage,neige,neigeKm,neigeMm,tNeige,score};
}


// Pauses saisies en heures + minutes (#pauseH, #pauseM) ; #pause (caché) garde le total en minutes
// pour le calcul et les réglages enregistrés.
function initPauseHM(){
  const P=document.getElementById("pause"),H=document.getElementById("pauseH"),Mi=document.getElementById("pauseM");
  if(!P||!H||!Mi)return;
  const show=()=>{const t=Math.max(0,Math.round(parseFloat(P.value)||0));H.value=Math.floor(t/60);Mi.value=t%60};
  const sync=()=>{let h=Math.max(0,parseInt(H.value,10)||0),m=Math.max(0,parseInt(Mi.value,10)||0);
    const t=Math.min(600,h*60+m);P.value=t;P.dispatchEvent(new Event("change"))};
  show();
  [H,Mi].forEach(el=>{el.addEventListener("input",sync);el.addEventListener("change",()=>{sync();show()})});
}
