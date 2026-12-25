/* Arrêts utiles le long d'un parcours, d'après OpenStreetMap (API Overpass, mêmes serveurs que js/revetement.js) :
   eau potable, boulangeries, cafés, toilettes, réparateurs vélo et gares.
   Arrets.charger(route, suivi) renvoie {L, rates} : L = lieux bruts {id, cat, type, nom, lat, lon, oh, …},
   rates = kilomètres [d0, d1] non lus (serveurs saturés).
   Arrets.placer(route, L) les pose sur le parcours : un arrêt par passage, avec d (m depuis le départ),
   ecart (m entre la route et le lieu, à vol d'oiseau) et cote ("gauche" ou "droite").
   Arrets.ouvert(horaires, date, minutes, ferie) lit la partie courante de la syntaxe opening_hours ;
   tout ce qui n'est pas compris donne null (« horaires inconnus »), jamais une supposition.
   Arrets.semaine(horaires, date) donne les horaires de la semaine, jours identiques regroupés.
   Arrets.adresses(route, L) complète les adresses absentes d'OpenStreetMap avec la Base adresse nationale (IGN, en France).
   Arrets.pauses(A, total) propose où s'arrêter manger, environ tous les 40 km.
   Arrets.situer(route, position, passage) retrouve un cycliste sur le parcours : {d, ecart} (m).
   Arrets.choisir(A) garde les arrêts les plus pratiques, espacés le long du parcours. */
window.Arrets=(function(){
  "use strict";
  // rayon : distance au tracé (m) ; pas : écart mini (m, le long du parcours) entre deux arrêts de la sélection
  const CATS={
    eau:{nom:"Eau",rayon:250,pas:4000,coul:"#1d6bd0"},
    pain:{nom:"Boulangeries",rayon:250,pas:4000,coul:"#a4590c"},
    cafe:{nom:"Cafés",rayon:250,pas:4000,coul:"#7a4a2e"},
    wc:{nom:"Toilettes",rayon:250,pas:6000,coul:"#5b5f97"},
    velo:{nom:"Réparateurs vélo",rayon:1000,pas:3000,coul:"#0e7140"},
    gare:{nom:"Gares",rayon:3000,pas:3000,coul:"#b52e10"}
  };
  const ORDRE=["eau","pain","cafe","wc","velo","gare"];
  const MAX_KM=1300,MORCEAU=400; // 40 km par requête
  const non=v=>v==="no"||v==="private";

  // ---------- tri des objets OpenStreetMap ----------
  function classer(t){
    const potable=t.drinking_water;
    if(non(t.access)&&!t.railway)return null;
    if(t.amenity==="drinking_water")return potable==="no"?null:{cat:"eau",type:"Eau potable"};
    if(t.amenity==="fountain"||t.natural==="spring")return potable==="yes"?{cat:"eau",type:t.natural?"Source potable":"Fontaine potable"}:null;
    if(t.man_made==="water_tap")return potable==="no"?null:potable==="yes"?{cat:"eau",type:"Eau potable"}:{cat:"eau",type:"Robinet",doute:1};
    // en France, presque tous les cimetières ont un robinet : une solution de secours connue des cyclistes
    if(t.landuse==="cemetery"||t.amenity==="grave_yard")return potable==="no"?null:{cat:"eau",type:"Cimetière",doute:2};
    if(t.shop==="bakery"||t.shop==="pastry")return {cat:"pain",type:t.shop==="bakery"?"Boulangerie":"Pâtisserie"};
    if(t.amenity==="cafe"||t.amenity==="bar")return {cat:"cafe",type:t.amenity==="bar"?"Bar":"Café"};
    if(t.amenity==="toilets")return t.access==="customers"||t.access==="permit"?null:{cat:"wc",type:"Toilettes",payant:t.fee==="yes"};
    if(t.amenity==="bicycle_repair_station")return {cat:"velo",type:"Borne de réparation"};
    if(t.shop==="bicycle")return t["service:bicycle:repair"]==="no"?null:{cat:"velo",type:"Magasin de vélos"};
    if(t.railway==="station"||t.railway==="halt"){
      if(/^(subway|light_rail|monorail|funicular|miniature)$/.test(t.station||"")&&t.train!=="yes")return null;
      if(t.usage==="tourism"||t["railway:preserved"]==="yes"||t.disused==="yes"||t.abandoned==="yes"||t.train==="no")return null;
      return {cat:"gare",type:"Gare"};
    }
    return null;
  }
  function lieu(e){
    const t=e.tags||{},c=classer(t),lat=e.lat??e.center?.lat,lon=e.lon??e.center?.lon;
    if(!c||lat==null||lon==null)return null;
    const o={id:e.type[0]+e.id,cat:c.cat,type:c.type,nom:(t.name||(c.cat==="cafe"||c.cat==="velo"||c.cat==="pain"?t.brand:"")||"").trim(),lat:+lat.toFixed(5),lon:+lon.toFixed(5)};
    if(t.opening_hours)o.oh=t.opening_hours;
    // adresse, téléphone et site, quand ils sont renseignés
    const g=k=>(t["addr:"+k]||t["contact:"+k]||"").trim(),rue=g("street")||g("place");
    if(rue)o.rue=(g("housenumber")?g("housenumber")+" ":"")+rue;
    if(g("city"))o.ville=(g("postcode")+" "+g("city")).trim();
    const tel=(t.phone||t["contact:phone"]||t["contact:mobile"]||"").split(";")[0].trim();if(/^\+?[\d\s().-]{6,22}$/.test(tel))o.tel=tel;
    const web=(t.website||t["contact:website"]||"").split(";")[0].trim();if(/^https?:\/\/[^\s"<>]+$/i.test(web)&&web.length<300)o.web=web;
    if(c.doute)o.doute=c.doute;if(c.payant)o.payant=1;
    return o;
  }

  // ---------- lecture Overpass ----------
  const memoire=new Map();
  function question(pts){
    const ll=m=>Revetement.simplifier(pts,m).map(p=>p.lat.toFixed(4)+","+p.lon.toFixed(4)).join(","),pres="(around:250,"+ll(25)+")",moyen="(around:1000,"+ll(100)+")",loin="(around:3000,"+ll(300)+")";
    return `[out:json][timeout:25];(nwr["amenity"~"^(drinking_water|cafe|bar|toilets|grave_yard)$"]${pres};nwr["amenity"="fountain"]["drinking_water"="yes"]${pres};nwr["shop"~"^(bakery|pastry)$"]${pres};node["man_made"="water_tap"]${pres};node["natural"="spring"]["drinking_water"="yes"]${pres};way["landuse"="cemetery"]${pres};nwr["amenity"="bicycle_repair_station"]${moyen};nwr["shop"="bicycle"]${moyen};nwr["railway"~"^(station|halt)$"]${loin};);out center qt;`;
  }
  const cle=r=>{const e=[r.pts[0],r.pts.at(-1)].map(p=>p.lat.toFixed(4)+","+p.lon.toFixed(4)).sort().join("|");
    // le milieu distingue deux boucles de même départ et de même longueur ; il ne change pas avec le sens
    const m=r.pts[Math.floor(r.pts.length/2)];return e+"|"+Math.round(r.total/100)+"|"+m.lat.toFixed(2)+","+m.lon.toFixed(2)};
  const PREF="arrets:";
  function lire(k){try{const v=JSON.parse(localStorage.getItem(PREF+k)||"null");return v&&v.v===2&&Date.now()-v.t<14*864e5?v.L:null}catch(e){return null}}
  function ecrire(k,L){try{
    localStorage.setItem(PREF+k,JSON.stringify({v:2,t:Date.now(),L}));
    const ks=[];for(let i=0;i<localStorage.length;i++){const c=localStorage.key(i);if(c&&c.startsWith(PREF))ks.push(c)}
    if(ks.length>8)ks.map(c=>{let t=0;try{t=JSON.parse(localStorage.getItem(c)).t||0}catch(e){}return [t,c]}).sort((a,b)=>a[0]-b[0]).slice(0,ks.length-8).forEach(x=>localStorage.removeItem(x[1]));
  }catch(e){}}
  async function charger(r,suivi){
    const k=cle(r);let m=memoire.get(k);
    if(!m){const L=lire(k);if(L){m={L,rates:[]};memoire.set(k,m)}}
    if(m)return m;
    const P=r.pts,M=[];for(let i=0;i<P.length-1;i+=MORCEAU)M.push([i,Math.min(P.length-1,i+MORCEAU)]);
    const vus=new Map(),rates=[];let n=0,fait=0;
    const ouvrier=async()=>{while(n<M.length){const j=n++,[a,b]=M[j];
      // on commence par un autre serveur que le revêtement, lu au même moment
      try{for(const e of await Revetement.requete(question(P.slice(a,b+1)),j+1)){const o=lieu(e);if(o)vus.set(o.id,o)}}
      catch(e){rates.push([P[a].d,P[b].d])}
      if(suivi)suivi(++fait,M.length)}};
    await Promise.all([ouvrier(),ouvrier()]);
    if(rates.length===M.length)throw new Error("Overpass indisponible");
    m={L:doublons([...vus.values()]),rates:rates.sort((a,b)=>a[0]-b[0])};
    if(!rates.length){memoire.set(k,m);ecrire(k,m.L)}
    return m;
  }
  // Adresses manquantes : la plus proche dans la Base adresse nationale (géocodage inverse de l'IGN, en un envoi).
  // Le lieu reçoit rue et ville, et « approche » si l'adresse n'est pas celle d'OpenStreetMap. Renvoie vrai si une adresse a changé.
  async function adresses(r,L){
    const M=L.filter(o=>!o.vu&&(!o.rue||!o.ville)&&inFrance(o));let change=false;
    for(let i=0;i<M.length;i+=1000){
      if(i)await new Promise(ok=>setTimeout(ok,1200)); // une demande par seconde au plus
      const lot=M.slice(i,i+1000),f=new FormData(),c=new AbortController(),to=setTimeout(()=>c.abort(),20000);
      f.append("data",new Blob(["n,lat,lon\n"+lot.map((o,k)=>k+","+o.lat+","+o.lon).join("\n")],{type:"text/csv"}),"arrets.csv");
      for(const k of ["result_distance","result_name","result_street","result_type","result_postcode","result_city"])f.append("result_columns",k);
      try{
        const res=await fetch("https://data.geopf.fr/geocodage/reverse/csv",{method:"POST",body:f,signal:c.signal});if(!res.ok)throw new Error("IGN "+res.status);
        const [tete,...lignes]=csv(await res.text()),col=k=>tete.indexOf(k);
        for(const l of lignes){const o=lot[+l[col("n")]];if(!o||l.length<tete.length)continue;o.vu=1;
          const v=k=>(l[col(k)]||"").trim(),d=parseFloat(v("result_distance"));
          if(!(d<=1000)||!v("result_city"))continue;
          if(!o.ville)o.ville=(v("result_postcode")+" "+v("result_city")).trim();
          // le numéro n'a de sens que tout près ; plus loin, la rue, puis la commune seule
          if(!o.rue&&d<=200){o.rue=d<=40||v("result_type")!=="housenumber"?v("result_name"):v("result_street");o.approche=1}
          change=true}
      }catch(e){break}finally{clearTimeout(to)}
    }
    if(change){const k=cle(r),m=memoire.get(k);if(m&&m.L===L&&!m.rates.length)ecrire(k,L)}
    return change;
  }
  function csv(s){
    const R=[];let l=[],c="",q=false;
    for(let i=0;i<s.length;i++){const x=s[i];
      if(q){if(x==='"'){if(s[i+1]==='"'){c+='"';i++}else q=false}else c+=x}
      else if(x==='"')q=true;else if(x===","){l.push(c);c=""}
      else if(x==="\n"||x==="\r"){if(c||l.length){l.push(c);R.push(l)}l=[];c=""}else c+=x}
    if(c||l.length){l.push(c);R.push(l)}return R;
  }
  // un même lieu est parfois dessiné deux fois (point et bâtiment, gare SNCF et RER)
  const norme=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/^gare (de |du |des |d')?/,"").replace(/[^a-z0-9]+/g," ").trim();
  function doublons(L){
    const out=[];
    for(const o of L){const max=o.cat==="gare"?800:60;
      const j=out.findIndex(q=>q.cat===o.cat&&(norme(q.nom)===norme(o.nom)||o.cat!=="gare"&&(!q.nom||!o.nom)&&q.type===o.type)&&metres(q,o)<(q.nom&&o.nom?max:25));
      if(j<0)out.push(o);else if(!out[j].nom&&o.nom||!out[j].oh&&o.oh)out[j]=o}
    return out;
  }
  const metres=(a,b)=>Math.hypot((a.lat-b.lat)*110540,(a.lon-b.lon)*111320*Math.cos(a.lat*Math.PI/180));

  // ---------- position sur le parcours ----------
  // passages du parcours P à moins de R mètres du lieu o : [{d, ecart, cote, fin}]
  function passages(P,o,R){
    const kx=111320*Math.cos(o.lat*Math.PI/180),ky=110540,X=i=>[(P[i].lon-o.lon)*kx,(P[i].lat-o.lat)*ky],out=[];
    for(let i=1;i<P.length;){
      const a=X(i-1),b=X(i),dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy,t=L2?Math.max(0,Math.min(1,-(a[0]*dx+a[1]*dy)/L2)):0;
      const D=Math.hypot(a[0]+t*dx,a[1]+t*dy);
      if(D<=R){const d=P[i-1].d+t*(P[i].d-P[i-1].d),p=out.at(-1);
        const n={d,ecart:Math.round(D),cote:dx*-a[1]-dy*-a[0]>0?"gauche":"droite",fin:d};
        // même passage tant qu'on ne s'est pas éloigné de plus de 2 km sur le parcours
        if(p&&d-p.fin<2000){if(D<p.ecart)Object.assign(p,n);else p.fin=d}else out.push(n)}
      i+=Math.max(1,Math.floor((D-R)/100)); // le parcours avance de 100 m au plus par point
    }
    return out;
  }
  function placer(r,L){
    const out=[];
    for(const o of L){
      const V=passages(r.pts,o,CATS[o.cat].rayon+(o.doute===2?100:30));
      if(!V.length)continue;
      // une gare ne compte qu'une fois, là où la route en passe le plus près
      const g=o.cat==="gare"?[V.reduce((a,b)=>b.ecart<a.ecart?b:a)]:V;
      for(const p of g)out.push({...o,d:p.d,ecart:p.ecart,cote:p.cote,cle:o.id+"@"+Math.round(p.d/1000)});
    }
    return out.sort((a,b)=>a.d-b.d);
  }
  // Où se trouve le cycliste sur le parcours. Quand la route repasse au même endroit (départ et arrivée d'une boucle,
  // aller-retour), « passage(d) » donne l'écart entre l'heure prévue à d et l'heure qu'il est : le plus petit l'emporte.
  function situer(r,pos,passage){
    let V=passages(r.pts,pos,300);
    if(!V.length){const m=r.pts.reduce((m,p)=>Math.min(m,metres(p,pos)),Infinity);V=passages(r.pts,pos,m+1);if(!V.length)return null;V=[V.reduce((a,b)=>b.ecart<a.ecart?b:a)]}
    const p=passage?V.reduce((a,b)=>passage(b.d)<passage(a.d)?b:a):V[0];
    return {d:p.d,ecart:p.ecart};
  }
  // Une pause environ tous les 40 km : la boulangerie ou le café le plus commode autour de chaque point visé,
  // jamais un commerce fermé au passage. a vaut null si rien n'est connu entre d0 et d1.
  function pauses(A,total){
    if(total<30000)return [];
    const n=Math.max(1,Math.round(total/40000)-1),pas=total/(n+1),out=[];
    const pres=(a,c)=>A.some(x=>x.cat===c&&!x.doute&&metres(x,a)<=1000);
    for(let k=1;k<=n;k++){
      const v=k*pas,d0=v-pas*.4,d1=v+pas*.4;let best=null,min=Infinity;
      for(const a of A){if(a.cat!=="pain"&&a.cat!=="cafe"||a.etat===false||a.d<d0||a.d>d1)continue;
        const eau=pres(a,"eau"),wc=pres(a,"wc"),s=Math.abs(a.d-v)/pas*1000+a.ecart*2+(a.etat===true?0:400)-(eau?150:0)-(wc?80:0);
        if(s<min){min=s;best={a,eau,wc,d0,d1}}}
      out.push(best||{a:null,d0,d1});
    }
    return out;
  }
  // Les plus pratiques d'abord (près de la route, ouverts au passage), puis on écarte ceux qui sont trop proches d'un arrêt déjà gardé.
  function choisir(A){
    const note=a=>a.ecart+(a.etat===false?1500:a.etat==null&&/pain|cafe|velo/.test(a.cat)?120:0)+(a.doute===2?3000:a.doute?200:0)+(a.nom?0:30);
    const garde=[];
    for(const a of [...A].sort((x,y)=>note(x)-note(y))){const pas=CATS[a.cat].pas;
      if(garde.every(g=>g.cat!==a.cat||Math.abs(g.d-a.d)>=pas))garde.push(a)}
    return garde.sort((a,b)=>a.d-b.d);
  }
  // Plus long tronçon sans arrêt de la liste (départ et arrivée compris) : {d0, d1}
  function vide(A,total){
    let der=0,best={d0:0,d1:0};
    for(const d of [...A.map(a=>a.d).sort((a,b)=>a-b),total]){if(d-der>best.d1-best.d0)best={d0:der,d1:d};der=d}
    return best;
  }

  // ---------- horaires d'ouverture ----------
  const J=["Su","Mo","Tu","We","Th","Fr","Sa"],MOIS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const RJ="(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)",RM="(?:"+MOIS.join("|")+")",RH="\\d{1,2}:\\d{2}\\s*-\\s*\\d{1,2}:\\d{2}";
  const REGLE=new RegExp(`^(?:(${RM}(?:-${RM})?(?:,\\s*${RM}(?:-${RM})?)*):?\\s*)?(?:(${RJ}(?:\\s*-\\s*${RJ})?(?:\\s*,\\s*${RJ}(?:\\s*-\\s*${RJ})?)*):?\\s*)?(${RH}(?:\\s*,\\s*${RH})*|24/7|24:00|off|closed)?$`);
  const lus=new Map();
  // Renvoie les règles [{mois, jours, ph, plages, plus}] ou null si une partie n'est pas comprise.
  function regles(s){
    if(lus.has(s))return lus.get(s);
    let out=[];
    // « Mo-Fr 08:00-12:00, Sa 09:00-12:00 » : la virgule après une heure, suivie d'un jour, ajoute une règle
    const txt=s.replace(new RegExp(`(\\d{1,2}:\\d{2}|off|closed)\\s*,\\s*(?=${RJ})`,"g"),"$1;+");
    for(let p of txt.split(";")){
      p=p.trim();if(!p)continue;let plus=false;if(p[0]==="+"){plus=true;p=p.slice(1).trim()}
      const m=REGLE.exec(p);if(!m||!m[1]&&!m[2]&&!m[3]){out=null;break}
      const suite=(t,N)=>{const E=new Set();for(const x of t.split(",")){const [a,b]=x.trim().split(/\s*-\s*/);const i=N.indexOf(a);if(i<0)continue;
        const f=b?N.indexOf(b):i;for(let k=i;;k=(k+1)%N.length){E.add(k);if(k===f||f<0)break}}return E};
      const jours=m[2]?suite(m[2],J):null,ph=!!m[2]&&/PH/.test(m[2]);
      const h=m[3];let plages;
      if(h==="off"||h==="closed")plages=[];
      else if(!h||h==="24/7")plages=[[0,1440]];
      else plages=h.split(",").map(x=>{const [a,b]=x.split("-").map(y=>{const [H,M]=y.trim().split(":").map(Number);return H*60+M});return [a,b<=a?b+1440:b]});
      out.push({mois:m[1]?suite(m[1],MOIS):null,jours,ph,plages,plus});
    }
    if(out&&!out.length)out=null;
    lus.set(s,out);return out;
  }
  // Plages [début, fin] (minutes) du jour ; null si on ne sait pas (jour férié non précisé).
  function plagesDu(R,date,ferie){
    const j=date.getDay(),m=date.getMonth();
    if(ferie){const p=R.filter(x=>x.ph&&(!x.mois||x.mois.has(m)));if(p.length)return p.at(-1).plages;
      return R.length===1&&!R[0].jours&&!R[0].mois&&R[0].plages.length===1&&R[0].plages[0][1]-R[0].plages[0][0]===1440?R[0].plages:null}
    let P=[];
    for(const x of R){if(x.mois&&!x.mois.has(m))continue;if(x.jours&&!x.jours.has(j))continue;
      P=x.plus?P.concat(x.plages):x.plages}
    return [...P].sort((a,b)=>a[0]-b[0]);
  }
  // Ouvert à la minute t (comptée depuis 0 h de « date », peut dépasser 24 h) ?
  // {etat: true|false|null, fin, reprise, ferie, toujours} ; fin et reprise en minutes du jour de passage.
  function ouvert(oh,date,t,fr){
    const inconnu={etat:null};
    if(!oh)return inconnu;
    const R=regles(oh.trim());if(!R)return inconnu;
    const n=Math.floor(t/1440),x=t-n*1440,jour=k=>new Date(date.getFullYear(),date.getMonth(),date.getDate()+n+k);
    const hui=jour(0),hier=jour(-1),f=fr&&ferie(hui),P=plagesDu(R,hui,f);
    if(!P)return {etat:null,ferie:true};
    const V=(plagesDu(R,hier,fr&&ferie(hier))||[]).filter(p=>p[1]>1440).map(p=>[p[0]-1440,p[1]-1440]);
    const T=V.concat(P),dans=T.find(p=>x>=p[0]&&x<p[1]);
    if(dans)return {etat:true,fin:dans[1],toujours:dans[1]-dans[0]===1440};
    const s=P.find(p=>p[0]>x);return {etat:false,reprise:s?s[0]:null};
  }
  // Horaires de la semaine de « date » : {jours:[{a, b, plages}], ferie: plages ou null} ; a et b de 0 (lundi) à 6 (dimanche),
  // null si la syntaxe n'est pas comprise.
  function semaine(oh,date){
    const R=oh&&regles(oh.trim());if(!R)return null;
    const jours=[],lundi=date.getDate()-(date.getDay()+6)%7;
    for(let k=0;k<7;k++){const P=plagesDu(R,new Date(date.getFullYear(),date.getMonth(),lundi+k),false),l=jours.at(-1);
      if(l&&JSON.stringify(l.plages)===JSON.stringify(P))l.b=k;else jours.push({a:k,b:k,plages:P})}
    return {jours,ferie:R.some(x=>x.ph)?plagesDu(R,date,true):null};
  }
  // Jours fériés français
  function ferie(d){
    const a=d.getFullYear(),k=(d.getMonth()+1)*100+d.getDate();
    if([101,501,508,714,815,1101,1111,1225].includes(k))return true;
    const g=a%19,c=Math.floor(a/100),h=(c-Math.floor(c/4)-Math.floor((8*c+13)/25)+19*g+15)%30,i=h-Math.floor(h/28)*(1-Math.floor(29/(h+1))*Math.floor((21-g)/11)),
      j=(a+Math.floor(a/4)+i+2-c+Math.floor(c/4))%7,l=i-j,mo=3+Math.floor((l+40)/44),jo=l+28-31*Math.floor(mo/4);
    return [1,39,50].some(n=>{const q=new Date(a,mo-1,jo+n);return q.getMonth()===d.getMonth()&&q.getDate()===d.getDate()});
  }

  // ---------- GPX avec les arrêts en points de passage ----------
  const SYM={eau:"Water Source",pain:"Restaurant",cafe:"Restaurant",wc:"Restroom",velo:"Bike Trail",gare:"Ground Transportation"};
  const x=s=>String(s).replace(/[<>&"']/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&apos;"})[c]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"");
  function gpx(r,nom,A,desc){
    const T=r.trace||r.pts;
    return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="La météo du cyclo" xmlns="http://www.topografix.com/GPX/1/1">\n<metadata><name>${x(nom)}</name></metadata>\n`+
      A.map(a=>{const d=desc(a);return `<wpt lat="${a.lat}" lon="${a.lon}"><name>${x(d.nom)}</name><desc>${x(d.texte)}</desc><sym>${SYM[a.cat]}</sym></wpt>`}).join("\n")+
      `\n<trk><name>${x(nom)}</name><trkseg>\n`+T.map(p=>`<trkpt lat="${+p.lat.toFixed(6)}" lon="${+p.lon.toFixed(6)}">${r.hasEle&&isFinite(p.ele)?`<ele>${+p.ele.toFixed(1)}</ele>`:""}</trkpt>`).join("\n")+`\n</trkseg></trk>\n</gpx>\n`;
  }
  return {CATS,ORDRE,MAX_KM,classer,lieu,question,charger,adresses,placer,situer,pauses,choisir,vide,ouvert,semaine,ferie,doublons,gpx};
})();
