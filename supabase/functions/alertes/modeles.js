// Copie de js/modeles.js, faite par « node tools/version.mjs » : ne pas modifier ici.
globalThis.window ??= globalThis;
/* Plusieurs modèles valent mieux qu'un. En France, jusqu'à 3 jours : Météo-France et le service météo allemand (ICON) à parts
   égales, et le centre européen (ECMWF) pour un cinquième ; de 4 à 6 jours : ICON et les deux modèles d'ECMWF,
   le classique (IFS) et celui à intelligence artificielle (AIFS), à parts égales.
   Règles choisies sur les relevés de stations françaises (voir README). */
window.Modeles=(function(){
  "use strict";
  const MF="meteofrance_seamless",ICON="icon_seamless",IFS="ecmwf_ifs",AIFS="ecmwf_aifs025_single",VARS=["temperature_2m","apparent_temperature","precipitation","weather_code","wind_speed_10m","wind_direction_10m","wind_gusts_10m"];
  // la moyenne des vents est 5 % trop faible, et celle des rafales adoucit les plus fortes : ICON souffle moins fort que les anémomètres
  const VENT=1.05,EUROPE=1/5,JOURS=6;
  // orage : air instable (CAPE, J/kg) dans les 4 dernières heures et pluie retenue (mm)
  const CAPE=400,PLUIE=0.1;
  const ok=v=>v!=null&&isFinite(v),rad=d=>d*Math.PI/180,tombe=c=>c>=51&&c<95,brume=c=>c===45||c===48;
  // Temps affiché, d'accord avec la pluie retenue : un orage ou du brouillard dans un seul modèle suffit
  function temps(a,b,eau){
    if(!ok(b))return a;if(!ok(a))return b;
    if(a>=95||b>=95)return Math.max(a,b);
    if(eau>=0.1)return tombe(a)||!tombe(b)?a:b;
    if(tombe(a))return tombe(b)?a:b;
    return brume(b)&&!tombe(b)?b:a;
  }
  // Orage possible à l'heure i : les codes de temps n'en voient que deux sur cinq. H : tableaux horaires des modèles à maille fine
  const orageux=(H,i,eau)=>eau>=PLUIE&&H.some(h=>h&&h.cape&&[i-3,i-2,i-1,i].some(k=>k>=0&&h.cape[k]>=CAPE));
  // h : tableaux horaires de la prévision de base (Météo-France, ou le meilleur modèle si loin), X : {icon, ifs, aifs} aux mêmes
  // heures (voir autres), part : poids d'ICON face à Météo-France pour la température et la pluie, loin : 4 à 6 jours.
  // Renvoie de nouveaux tableaux ; une valeur absente d'un modèle est lue dans les autres.
  function croiser(h,X,part=1/2,loin=false){
    const b=X&&X.icon,f=X&&X.ifs,g=X&&X.aifs;if(!b||!b.time||!h.time||b.time[0]!==h.time[0])return h;
    const S=p=>loin?[[b,1],[f,1],[g,1]]:[[h,(1-p)*(1-EUROPE)],[b,p*(1-EUROPE)],[f,EUROPE]],lu=(m,k,i)=>m&&m[k]?m[k][i]:null;
    const o={...h};for(const k in h)if(k!=="time"&&b[k]&&!VARS.includes(k))o[k]=h[k].map((x,i)=>ok(x)?x:b[k][i]??x);
    const moy=(k,p,fort=1)=>{if(h[k])o[k]=h[k].map((x,i)=>{let s=0,q=0,n=0;
      for(const [m,w] of S(p)){const y=lu(m,k,i);if(ok(y)){s+=y*w;q+=w;n++}}
      return n>1?s/q*fort:n?s/q:x})};
    for(const k of ["temperature_2m","apparent_temperature","precipitation"])moy(k,part);
    if(o.precipitation)o.precipitation=o.precipitation.map(x=>ok(x)?Math.round(x*100)/100:x);
    moy("wind_speed_10m",1/2,VENT);moy("wind_gusts_10m",1/2,VENT);
    // direction : celle de la somme des vents
    const D="wind_direction_10m";
    if(h[D]&&h.wind_speed_10m)o[D]=h[D].map((x,i)=>{let s=0,c=0,seul=x;
      for(const [m,w] of S(1/2)){const d=lu(m,D,i),v=lu(m,"wind_speed_10m",i);if(ok(d)&&ok(v)){s+=w*v*Math.sin(rad(d));c+=w*v*Math.cos(rad(d));if(!ok(seul))seul=d}}
      return Math.hypot(s,c)>0.1?(Math.atan2(s,c)*180/Math.PI+360)%360:seul});
    const W="weather_code";
    if(h[W])o[W]=h[W].map((x,i)=>{const eau=o.precipitation?o.precipitation[i]:0,y=lu(b,W,i),z=lu(f,W,i);
      if(loin){const c=temps(ok(y)?y:x,z,eau),a=lu(g,W,i);return eau>=0.1&&!tombe(c)&&c<95&&tombe(a)?a:c}
      const c=temps(x,y,eau);if(c>=95)return c;
      if(orageux([h,b],i,eau))return 95;
      return eau>=0.1&&!tombe(c)&&tombe(z)?z:c});
    if(o.dew_point_2m&&o.temperature_2m)o.dew_point_2m=o.dew_point_2m.map((x,i)=>ok(x)&&ok(o.temperature_2m[i])?Math.min(x,o.temperature_2m[i]):x);
    return o;
  }
  // Météo du moment : les autres modèles ne sont lus qu'à l'heure pile, on les interpole. Pluie et temps du moment restent ceux de Météo-France.
  function actuel(c,X){
    const H={time:[c.time]},Y={};
    for(const n in X||{}){const b=X[n],i=b&&b.time?b.time.findIndex(t=>t.slice(0,13)===c.time.slice(0,13)):-1;if(i<0)continue;
      const f=+c.time.slice(14,16)/60,B=Y[n]={time:[c.time]};
      for(const k of VARS){if(k==="precipitation"||k==="weather_code"||!b[k])continue;
        const x=b[k][i],y=b[k][i+1];H[k]=[c[k]];B[k]=[k==="wind_direction_10m"||!ok(y)||!ok(x)?x:x+(y-x)*f]}}
    if(!Y.icon)return c;
    const o=croiser(H,Y),r={...c};for(const k in H)if(k!=="time")r[k]=o[k][0];return r;
  }
  // Journées tirées des heures h : { "2027-01-02": {temperature_2m_max…} }, seulement celles dont les 24 heures sont connues
  function jours(h){
    const J={},T=h.time||[];
    for(let a=0;a<T.length;a+=24){
      if(!T[a].endsWith("T00:00"))return {};
      const v=k=>(h[k]||[]).slice(a,a+24),max=k=>Math.max(...v(k));
      if(VARS.some(k=>{const x=v(k);return x.length<24||!x.every(ok)}))continue;
      let s=0,c=0;v("wind_speed_10m").forEach((x,i)=>{const d=rad(h.wind_direction_10m[a+i]);s+=x*Math.sin(d);c+=x*Math.cos(d)});
      J[T[a].slice(0,10)]={temperature_2m_max:max("temperature_2m"),temperature_2m_min:Math.min(...v("temperature_2m")),apparent_temperature_max:max("apparent_temperature"),
        precipitation_sum:Math.round(v("precipitation").reduce((x,y)=>x+y,0)*10)/10,weather_code:max("weather_code"),
        wind_speed_10m_max:max("wind_speed_10m"),wind_gusts_10m_max:max("wind_gusts_10m"),wind_direction_10m_dominant:(Math.atan2(s,c)*180/Math.PI+360)%360};
    }
    return J;
  }
  // Même demande que u, lue dans ICON et ECMWF : {icon, ifs} par lieu, et aifs si loin, en prévision horaire. Facultatif : null en cas d'échec ou après 5 s.
  async function autres(u,change={},loin=false){
    const v=new URL(u),q=v.searchParams;for(const k of ["current","daily","minutely_15","forecast_minutely_15"])q.delete(k);
    q.set("hourly",VARS.join(",")+",cape");q.set("models",[ICON,IFS,...(loin?[AIFS]:[])].join(","));for(const k in change)q.set(k,change[k]);
    const c=new AbortController(),to=setTimeout(()=>c.abort(),5000);
    // Open-Meteo ajoute le nom du modèle à chaque variable quand il y en a plusieurs
    const un=(h,m)=>{const o={time:h.time};for(const k in h)if(k.endsWith("_"+m))o[k.slice(0,-m.length-1)]=h[k];return o};
    try{const r=await fetch(v,{signal:c.signal});if(!r.ok)return null;return [].concat(await r.json()).map(j=>({icon:un(j.hourly,ICON),ifs:un(j.hourly,IFS),...(loin?{aifs:un(j.hourly,AIFS)}:{})}))}
    catch(e){return null}finally{clearTimeout(to)}
  }
  return {croiser,actuel,autres,jours,orageux,MF,ICON,IFS,AIFS,EUROPE,JOURS};
})();
export const Modeles=window.Modeles;
