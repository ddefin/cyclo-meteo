// Copie de js/modeles.js, faite par « node tools/version.mjs » : ne pas modifier ici.
globalThis.window ??= globalThis;
/* Deux modèles valent mieux qu'un : en France, jusqu'à 3 jours, la prévision de Météo-France est croisée avec celle du
   service météo allemand (ICON). Règles choisies sur les relevés de 82 stations françaises (voir README). */
window.Modeles=(function(){
  "use strict";
  const MF="meteofrance_seamless",ICON="icon_seamless",VARS=["temperature_2m","apparent_temperature","precipitation","weather_code","wind_speed_10m","wind_direction_10m","wind_gusts_10m"];
  // la moyenne des deux vents est 5 % trop faible, et celle des rafales adoucit les plus fortes : ICON souffle moins fort que les anémomètres
  const VENT=1.05;
  const ok=v=>v!=null&&isFinite(v),rad=d=>d*Math.PI/180,tombe=c=>c>=51&&c<95,brume=c=>c===45||c===48;
  // Temps affiché, d'accord avec la pluie retenue : un orage ou du brouillard dans un seul modèle suffit
  function temps(a,b,eau){
    if(!ok(b))return a;if(!ok(a))return b;
    if(a>=95||b>=95)return Math.max(a,b);
    if(eau>=0.1)return tombe(a)||!tombe(b)?a:b;
    if(tombe(a))return tombe(b)?a:b;
    return brume(b)&&!tombe(b)?b:a;
  }
  // h : tableaux horaires de Météo-France, b : ceux d'ICON aux mêmes heures, part : poids d'ICON pour la température et la
  // pluie. Renvoie de nouveaux tableaux ; une valeur absente d'un modèle est lue dans l'autre.
  function croiser(h,b,part=1/2){
    if(!b||!b.time||!h.time||b.time[0]!==h.time[0])return h;
    const o={...h};for(const k in h)if(k!=="time"&&b[k]&&!VARS.includes(k))o[k]=h[k].map((x,i)=>ok(x)?x:b[k][i]??x);
    const deux=(k,f)=>{if(h[k]&&b[k])o[k]=h[k].map((x,i)=>{const y=b[k][i];return !ok(x)?ok(y)?y:x:ok(y)?f(x,y,i):x})};
    for(const k of ["temperature_2m","apparent_temperature"])deux(k,(x,y)=>x*(1-part)+y*part);
    deux("precipitation",(x,y)=>Math.round((x*(1-part)+y*part)*100)/100);
    deux("wind_speed_10m",(x,y)=>(x+y)/2*VENT);
    deux("wind_gusts_10m",(x,y)=>(x+y)/2*VENT);
    // direction : celle de la somme des deux vents
    const va=h.wind_speed_10m,vb=b.wind_speed_10m;
    if(va&&vb)deux("wind_direction_10m",(x,y,i)=>{
      const s=va[i]*Math.sin(rad(x))+vb[i]*Math.sin(rad(y)),c=va[i]*Math.cos(rad(x))+vb[i]*Math.cos(rad(y));
      return Math.hypot(s,c)>0.1?(Math.atan2(s,c)*180/Math.PI+360)%360:x});
    if(h.weather_code&&b.weather_code)o.weather_code=h.weather_code.map((x,i)=>temps(x,b.weather_code[i],o.precipitation?o.precipitation[i]:0));
    if(o.dew_point_2m&&o.temperature_2m)o.dew_point_2m=o.dew_point_2m.map((x,i)=>ok(x)&&ok(o.temperature_2m[i])?Math.min(x,o.temperature_2m[i]):x);
    return o;
  }
  // Météo du moment : ICON n'est lu qu'à l'heure pile, on l'interpole. Pluie et temps du moment restent ceux de Météo-France.
  function actuel(c,b){
    const i=b&&b.time?b.time.findIndex(t=>t.slice(0,13)===c.time.slice(0,13)):-1;if(i<0)return c;
    const f=+c.time.slice(14,16)/60,H={time:[c.time]},B={time:[c.time]};
    for(const k of VARS){if(k==="precipitation"||k==="weather_code"||!b[k])continue;
      const x=b[k][i],y=b[k][i+1];H[k]=[c[k]];B[k]=[k==="wind_direction_10m"||!ok(y)||!ok(x)?x:x+(y-x)*f]}
    const o=croiser(H,B),r={...c};for(const k in H)if(k!=="time")r[k]=o[k][0];return r;
  }
  // Même demande que u, lue dans ICON : une prévision horaire par lieu. Facultatif : null en cas d'échec ou après 4 s.
  async function icon(u){
    const v=new URL(u),q=v.searchParams;for(const k of ["current","daily","minutely_15","forecast_minutely_15"])q.delete(k);
    q.set("hourly",VARS.join(","));q.set("models",ICON);
    const c=new AbortController(),to=setTimeout(()=>c.abort(),4000);
    try{const r=await fetch(v,{signal:c.signal});if(!r.ok)return null;return [].concat(await r.json()).map(j=>j.hourly)}
    catch(e){return null}finally{clearTimeout(to)}
  }
  return {croiser,actuel,icon,MF,ICON};
})();
export const Modeles=window.Modeles;
