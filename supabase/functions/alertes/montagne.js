// Copie de js/montagne.js et des zones de js/parcours.js, faite par « node tools/version.mjs » : ne pas modifier ici.
globalThis.window ??= globalThis;
function inFrance(p){return p.lat>41&&p.lat<51.6&&p.lon>-5.6&&p.lon<9.9}
const MONTS=600;
const enEurope=p=>inFrance(p)||p.lat>=35.9&&p.lat<=49.1&&p.lon>=-10&&p.lon<=19;
const partIcon=p=>p.lat>=43.2&&p.lat<=58&&p.lon>=-3.9&&p.lon<=20.3?2/3:1/2;
/* Météo des cols et sommets d'un parcours : prévision lue à l'altitude exacte de chaque sommet, vent au sommet
   et ressenti en descente. Se sert de js/parcours.js (rad, PHY), js/modeles.js et js/previsions.js, à charger avant. */
window.Montagne=(function(){
  "use strict";
  const MARCHE=150,ALT_MIN=600,MAX=10,LOIN=5000,MF="meteofrance_seamless",ICON="icon_seamless",IFS="ecmwf_ifs",BORNE=1.2,LIBRE=0.8;
  // niveaux de pression d'Open-Meteo (hPa) et leur altitude habituelle (m)
  const NIV=[[950,540],[925,762],[900,988],[850,1457],[800,1949],[750,2466],[700,3012],[650,3590],[600,4206],[500,5574]];

  // Sommets : au moins 150 m de montée avant, 150 m de descente après (ou l'arrivée), à 600 m d'altitude ou plus.
  // Renvoie [{i, fin, d, ele, gain}] : i = indice du sommet, fin = bas de la descente (= i si l'on s'arrête en haut).
  function sommets(r){
    if(!r.hasEle)return [];
    const P=r.pts,out=[],e=k=>P[k].ele;let sens=0,bas=0,haut=0;
    for(let i=1;i<P.length;i++){
      if(e(i)>e(haut))haut=i;if(e(i)<e(bas))bas=i;
      if(sens<=0&&e(i)-e(bas)>=MARCHE){if(sens<0&&out.length)out[out.length-1].fin=bas;sens=1;haut=i;out.push({i,bas})}
      else if(sens>=0&&e(haut)-e(i)>=MARCHE){if(sens>0)out[out.length-1].i=haut;sens=-1;bas=i}
    }
    const z=out[out.length-1];
    if(z){if(sens>0)z.i=haut;z.fin=sens>0?P.length-1:bas}
    return out.map(s=>({i:s.i,fin:s.fin,d:P[s.i].d,ele:e(s.i),gain:e(s.i)-e(s.bas)})).filter(s=>s.ele>=ALT_MIN);
  }
  // les plus hauts si le parcours en compte trop, dans l'ordre de passage
  const garder=S=>S.length<=MAX?S:[...S].sort((a,b)=>b.ele-a.ele).slice(0,MAX).sort((a,b)=>a.d-b.d);

  // niveaux à demander : ceux qui encadrent chaque sommet, l'altitude d'un niveau variant avec la pression du jour
  function niveaux(S){
    const L=new Set();
    for(const s of S){const k=NIV.findIndex(n=>n[1]>=s.ele);if(k<0){L.add(500);continue}
      for(const q of [k-1,k,k+1])if(NIV[q])L.add(NIV[q][0]);
      // tous les modèles n'ont pas les niveaux intermédiaires : 850, 700 et 500 existent partout
      const c=NIV.slice(k).find(n=>[850,700,500].includes(n[0]));if(c)L.add(c[0])}
    return [...L].sort((a,b)=>b-a);
  }
  // modèles lus : en montagne d'Europe de l'Ouest, une moyenne de deux modèles à maille fine, jusqu'à 3 jours ; en France, aussi
  // ECMWF pour la pluie, et de 4 à 6 jours ICON et ECMWF ; ailleurs ou plus tard, le meilleur modèle du lieu, seul
  function modeles(pts,fin){
    const fr=pts.every(inFrance),t=new Date();t.setHours(0,0,0,0);
    if(deuxModeles(pts,fin))return fr?[MF,ICON,IFS]:[MF,ICON];
    return fr&&Math.round((new Date(fin+"T00:00")-t)/864e5)<=6?[ICON,IFS]:["best_match"];
  }
  function adresse(P,S,date,fin,noms){
    const u=new URL("https://api.open-meteo.com/v1/forecast"),q=u.searchParams;
    q.set("latitude",S.map(s=>P[s.i].lat.toFixed(4)).join(","));
    q.set("longitude",S.map(s=>P[s.i].lon.toFixed(4)).join(","));
    // l'altitude du tracé : sans elle, Open-Meteo prend celle d'un relief lissé à 90 m
    q.set("elevation",S.map(s=>Math.round(s.ele)).join(","));
    q.set("hourly","temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,cape,"
      +niveaux(S).flatMap(n=>["wind_speed_"+n+"hPa","geopotential_height_"+n+"hPa"]).join(","));
    q.set("models",noms.join(","));q.set("timezone","auto");q.set("start_date",date);q.set("end_date",fin);
    return u;
  }
  // Une prévision par modèle, à une place fixe : [Météo-France ou le modèle de base, ICON, ECMWF], null pour un modèle non demandé ;
  // le modèle à intelligence artificielle d'ECMWF, s'il est demandé, vient en quatrième : il ne sert pas aux sommets, où il ne gagne rien.
  // Open-Meteo ajoute le nom du modèle à chaque variable quand il y en a plusieurs.
  function parModele(h,noms){
    if(noms.length<2)return [h];
    const un=m=>{const o={time:h.time};for(const k in h)if(k.endsWith("_"+m))o[k.slice(0,-m.length-1)]=h[k];return o};
    const H=[un(noms[0]),noms.indexOf(ICON)>0?un(ICON):null];if(noms.includes(IFS))H.push(un(IFS));if(noms.includes(Modeles.AIFS))H.push(un(Modeles.AIFS));return H;
  }
  // Prévision au sommet d'altitude ele, à la minute t (depuis 0 h du jour de départ). H : un tableau horaire par modèle
  // (voir parModele) ; part : poids d'ICON. Règles choisies sur les relevés de stations d'altitude (voir README) :
  // - température et pluie : moyenne pondérée des modèles ; ECMWF compte pour un cinquième de la pluie, et pour moitié dans les deux
  //   quand Météo-France n'est plus là (4 à 6 jours) ;
  // - orage : un seul modèle suffit, ou, en France, un air instable et de la pluie (voir js/modeles.js) ;
  // - neige : s'il pleut et qu'il fait 1 °C ou moins au sommet, ou moins de 4 °C et qu'un modèle annonce de la neige ;
  // - vent : la moyenne à 10 m, que le relief lissé du modèle freine trop, relevée de LIBRE fois ce qui la sépare du vent libre à
  //   l'altitude du sommet, s'il est plus fort ;
  // - rafales : celles de Météo-France, et au moins 1,5 fois le plus fort de ces deux vents ; celles d'ICON, plus fortes, comptent jusqu'à BORNE fois ce total,
  //   car ICON s'emballe parfois sur les crêtes.
  function lireA(H,t,ele,part=1/2){
    const N=H[0].time.length-1,i=Math.max(0,Math.min(N,Math.floor(t/60))),j=Math.min(N,i+1),f=Math.max(0,Math.min(1,t/60-i));
    const L=(h,k)=>{const a=h[k];if(!a||a[i]==null&&a[j]==null)return null;if(a[i]==null)return a[j];return a[j]==null?a[i]:a[i]+(a[j]-a[i])*f};
    const X=H.slice(0,2).filter(h=>h&&L(h,"temperature_2m")!=null&&L(h,"wind_speed_10m")!=null);if(!X.length)return null;
    const E=H[2],loin=E&&!H[1];
    const moy=(k,deux)=>{let s=0,n=0;for(const h of deux&&loin?[X[0],E]:X){const v=L(h,k),q=loin?1/2:h===H[1]?part:1-part;if(v!=null){s+=v*q;n+=q}}return n?s/n:null};
    // vent libre : interpolé entre les deux niveaux de pression qui encadrent le sommet
    let libre=null;
    for(const h of X){let bas=null,haut=null;
      for(const [n] of NIV){const z=L(h,"geopotential_height_"+n+"hPa"),v=L(h,"wind_speed_"+n+"hPa");if(z==null||v==null)continue;
        if(z<ele){if(!bas||z>bas.z)bas={z,v}}else if(!haut||z<haut.z)haut={z,v}}
      if(haut){libre=bas?bas.v+(haut.v-bas.v)*(ele-bas.z)/(haut.z-bas.z):haut.v;break}}
    const h=X[0],sol=moy("wind_speed_10m"),fort=Math.max(sol,libre??0),ws=sol+LIBRE*(fort-sol),base=Math.max(1.5*fort,L(h,"wind_gusts_10m")??0),gust=X[1]?Math.max(base,Math.min(L(X[1],"wind_gusts_10m")??0,BORNE*base)):base;
    // ressenti d'Open-Meteo, calculé avec le vent à 10 m, ou refroidissement éolien au vent du sommet s'il est plus bas
    const temp=moy("temperature_2m",true),app=Math.min(moy("apparent_temperature",true)??temp,refroidi(temp,ws));
    // pluie et code notés à 15 h décrivent ce qui tombe entre 14 h et 15 h
    let eau=0,n=0;for(const h of E?[...X,E]:X){const v=(h.precipitation||[])[j],q=loin?1/2:h===E?Modeles.EUROPE:(h===H[1]?part:1-part)*(E?1-Modeles.EUROPE:1);if(v!=null){eau+=v*q;n+=q}}
    if(n)eau/=n;
    const code=h=>(h.weather_code||[])[j],neigeux=c=>c>=71&&c<=77||c===85||c===86,k=Math.min(N,Math.round(t/60));
    return {temp,app,ws,wd:(h.wind_direction_10m||[])[k]??0,gust,
      eau,neige:eau>=0.1&&(temp<=1||temp<4&&X.some(h=>neigeux(code(h)))),orage:(loin?[X[0],E]:X).some(h=>code(h)>=95)||!!E&&!loin&&Modeles.orageux(X,j,eau)};
  }

  // Refroidissement éolien (formule d'Environnement Canada, prévue jusqu'à 10 °C) ; prolongée jusqu'à 20 °C, jamais au-dessus de l'air
  function refroidi(temp,kmh){
    if(temp>20||kmh<5)return temp;
    const p=Math.pow(kmh,0.16);return Math.min(temp,13.12+0.6215*temp-11.37*p+0.3965*temp*p);
  }
  // Moment le plus froid des 5 premiers kilomètres de descente : air qui se réchauffe de 0,65 °C par 100 m perdus,
  // vitesse du modèle de l'analyse, vent du sommet à hauteur de cycliste ; la formule attend un vent à 10 m, d'où la
  // division par 0,75. {res, v} ; null si l'on s'arrête en haut.
  function descente(r,T,s,m){
    const P=r.pts;let pire=null;
    for(let k=s.i+1;k<=s.fin&&P[k].d-s.d<=LOIN;k++){
      const dt=(T[k]-T[k-1])*60;if(!(dt>0)||P[k].ele>s.ele-10)continue;
      const v=Math.min(PHY.vmax,(P[k].d-P[k-1].d)/dt),w=m.ws/3.6*PHY.vent,a=rad(m.wd-P[k].brg);
      const air=Math.hypot(v+w*Math.cos(a),w*Math.sin(a))*3.6/PHY.vent,x=refroidi(m.temp+(s.ele-P[k].ele)*0.0065,air);
      if(!pire||x<pire.res)pire={res:x,v:v*3.6};
    }
    // jamais plus chaud qu'à l'arrêt au sommet : le ressenti d'Open-Meteo suit une autre formule
    return pire&&{res:Math.min(pire.res,m.app),v:pire.v};
  }

  // Alertes : [{l: 1 à surveiller, 2 prudence, t: court (verdict, partage), s: conseil}]
  function alertes(m,desc){
    const A=[],froid=desc?desc.res:m.app;
    if(m.neige)A.push({l:2,t:"neige",s:"Neige au sommet : route glissante, reportez la sortie ou évitez ce passage."});
    if(m.orage)A.push({l:2,t:"orage possible",s:"Orage possible au sommet : passez plus tôt ou renoncez, une crête n'offre aucun abri."});
    if(froid<=-10)A.push({l:2,t:"très froid",s:"Très froid là-haut : gants d'hiver, tour de cou et coupe-vent avant de descendre."});
    else if(froid<=0)A.push({l:1,t:"froid",s:"Froid là-haut : enfilez coupe-vent et gants longs avant de descendre."});
    if(m.gust>=70)A.push({l:2,t:"vent très fort",s:"Vent très fort possible au sommet et sur les crêtes : écarts dangereux, reportez si vous le pouvez."});
    else if(m.gust>=50)A.push({l:1,t:"vent fort",s:"Vent fort possible au sommet et sur les crêtes : évitez les jantes hautes et gardez les mains sur le guidon."});
    return A;
  }
  // Analyse complète : [{...sommet, t, m, desc, A, l}], null si la prévision ne couvre pas ces heures
  async function analyser(r,T,start,date,fin){
    const S=garder(sommets(r));if(!S.length)return [];
    const noms=modeles(r.pts,fin);
    const {json}=await Previsions.lire(adresse(r.pts,S,date,fin,noms)),J=Array.isArray(json)?json:[json];
    if(J.length!==S.length)throw new Error("réponse incomplète");
    const out=[];
    S.forEach((s,k)=>{const t=start+T[s.i],p=r.pts[s.i],m=lireA(parModele(J[k].hourly,noms),t,s.ele,partIcon(p));if(!m)return;
      const desc=descente(r,T,s,m),A=alertes(m,desc);out.push({...s,t,m,desc,A,l:A.reduce((a,x)=>Math.max(a,x.l),0)})});
    if(!out.length)throw new Error("prévision vide");
    return out;
  }
  return {sommets,garder,niveaux,adresse,parModele,lireA,refroidi,descente,alertes,analyser,MAX};
})();
const Montagne=window.Montagne;
export {Montagne,inFrance,enEurope,partIcon,MONTS};
