/* Alertes de sortie (analyse.html) : le téléphone s'abonne aux notifications et confie la sortie au service
   d'alertes (supabase/functions/alertes), qui relit la prévision jusqu'au départ.
   - Alertes.proposer(…) : appelée après chaque analyse, affiche le bloc « Me prévenir » (#alerteBox).
   - #alertesListe : sorties surveillées depuis cet appareil. Le tracé reste ici (localStorage « alertes ») ;
     le service ne reçoit que quelques points arrondis à 1 km et leur altitude, l'heure et l'adresse de notification.
   - analyse.html#sortie=<id> : ouvert par la notification, relance l'analyse de cette sortie. */
window.Alertes=(function(){
  "use strict";
  const SERVICE="https://yqnwmujxpljskdphzykc.supabase.co/functions/v1/alertes",CLE="alertes";
  const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const lire=()=>{try{return JSON.parse(localStorage.getItem(CLE)||"[]").filter(s=>Date.parse(s.depart)>Date.now())}catch(e){return []}};
  const ecrire=L=>{try{localStorage.setItem(CLE,JSON.stringify(L));return true}catch(e){return false}};
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  const installee=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
  const possible=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
  const quand=s=>new Date(s.jour+"T12:00").toLocaleDateString(window.I18N?I18N.loc:"fr-FR",{weekday:"short",day:"numeric",month:"short"})+" · "+Math.floor(s.start/60)+" h "+String(s.start%60).padStart(2,"0");
  let courante=null,occupe=false;

  async function demander(corps){
    const c=new AbortController(),to=setTimeout(()=>c.abort(),45000);
    try{
      const r=await fetch(SERVICE,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(corps),signal:c.signal});
      const j=await r.json().catch(()=>({}));
      if(!r.ok){const e=new Error(j.erreur||"service "+r.status);e.code=r.status;throw e}
      return j;
    }finally{clearTimeout(to)}
  }
  const octets=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
  async function abonnement(){
    await navigator.serviceWorker.register("/sw.js",{scope:"/"});
    const reg=await navigator.serviceWorker.ready,cle=octets((await demander({action:"cle"})).cle);
    let a=await reg.pushManager.getSubscription();
    const k=a&&a.options&&a.options.applicationServerKey;
    if(a&&k){const u=new Uint8Array(k);if(u.length!==cle.length||u.some((v,i)=>v!==cle[i])){await a.unsubscribe();a=null}}
    return (a||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:cle})).toJSON();
  }

  function dessinerListe(){
    const box=$("alertesListe");if(!box)return;
    const L=lire();box.hidden=!L.length;
    if(L.length)box.innerHTML='<h2>Sorties surveillées</h2><ul>'+L.map(s=>`<li data-id="${esc(s.id)}"><span><b translate="no">${esc(s.titre)}</b><small>${esc(quand(s))}</small></span><span class="al-b"><button class="btn ghost" type="button" data-al="voir">Revoir</button><button class="btn ghost" type="button" data-al="stop">Arrêter</button></span></li>`).join("")+'</ul><p class="note" role="status" id="alertesMsg"></p>';
  }
  const deja=()=>courante&&lire().find(s=>s.jour===courante.jour&&s.start===courante.start&&s.cle===courante.cle);
  function dessinerBloc(msg,err){
    const box=$("alerteBox");if(!box)return;
    if(!courante||Date.parse(courante.jour+"T00:00")+courante.start*6e4<Date.now()+15*6e4){box.hidden=true;return}
    let h="";const s=deja(),hauts=courante.points.some(p=>p.col)?"<p>Les plus hauts sommets du parcours sont suivis à leur altitude : froid, vent, neige et verglas.</p>":"";
    if(s)h='<b>Alertes activées pour cette sortie</b><p>Vous recevrez une notification si la pluie, la neige, l\'orage, le brouillard, le vent, la chaleur, le verglas ou la vigilance Météo-France changent la donne, jusqu\'au départ.</p>'+hauts+'<button class="btn ghost" type="button" data-al="stop" data-id="'+esc(s.id)+'">Arrêter les alertes</button>';
    else if(!possible())h=ios&&!installee()
      ?'<b>Me prévenir si la météo change</b><p>Sur iPhone, les alertes marchent depuis l\'appli : ajoutez-la à l\'écran d\'accueil, puis refaites l\'analyse dans l\'appli.</p><button class="btn ghost" type="button" data-install>Installer l\'appli</button>'
      :'<b>Me prévenir si la météo change</b><p>'+(ios?"Les alertes demandent iOS 16.4 ou plus récent.":"Ce navigateur ne sait pas recevoir de notifications.")+'</p>';
    else h='<b>Me prévenir si la météo change</b><p>Une notification si la pluie, la neige, l\'orage, le brouillard, le vent, la chaleur, le verglas ou la vigilance Météo-France changent la donne avant le départ.</p>'+hauts+'<button class="btn primary" type="button" data-al="go"'+(occupe?" disabled":"")+'>Me prévenir</button><p class="note">Le nom du parcours, quelques points (à 1 km près, avec leur altitude), l\'heure et l\'adresse de notification de l\'appareil sont enregistrés, puis effacés au départ. <a href="mentions-legales.html#confidentialite">Confidentialité</a></p>';
    box.innerHTML=h+'<p class="note'+(err?" err":"")+'" role="status">'+(msg||"")+'</p>';box.hidden=false;
  }

  async function activer(){
    if(occupe||!courante)return;
    const s=courante;
    // la demande d'autorisation doit suivre directement le toucher (règle d'iOS)
    let p;try{p=await Notification.requestPermission()}catch(e){p="denied"}
    if(p!=="granted"){dessinerBloc(p==="denied"?"Les notifications sont bloquées pour ce site : autorisez-les dans les réglages de l'appareil, puis réessayez.":"Autorisation non donnée : aucune alerte ne sera envoyée.",true);return}
    occupe=true;dessinerBloc("Activation…");
    let msg="",err=false;
    try{
      const a=await abonnement();
      const r=await demander({action:"enregistrer",abonnement:a,langue:window.I18N?I18N.lang:"fr",titre:s.titre,jour:s.jour,depart_min:s.start,duree_min:s.duree,points:s.points});
      const L=lire();L.push({id:r.id,depart:r.depart,titre:s.titre,jour:s.jour,start:s.start,cle:s.cle,trace:s.trace,endpoint:a.endpoint});
      if(!ecrire(L)){await demander({action:"supprimer",id:r.id}).catch(()=>{});throw new Error("stockage plein")}
      msg="Une notification de confirmation vient de partir.";
    }catch(e){err=true;msg=e.code===429?"10 sorties sont déjà surveillées sur cet appareil : arrêtez-en une.":"L'activation a échoué. Vérifiez le réseau et réessayez."}
    occupe=false;dessinerBloc(msg,err);dessinerListe();
  }
  async function arreter(id,ou){
    try{await demander({action:"supprimer",id});ecrire(lire().filter(s=>s.id!==id));dessinerListe();dessinerBloc()}
    catch(e){const t="L'arrêt a échoué. Vérifiez le réseau et réessayez.";if(ou==="liste"&&$("alertesMsg"))$("alertesMsg").textContent=t;else dessinerBloc(t,true)}
  }

  const point=(r,T,i)=>({lat:+r.pts[i].lat.toFixed(2),lon:+r.pts[i].lon.toFixed(2),t:Math.round(T[i]),...(r.hasEle?{z:Math.round(r.pts[i].ele)}:{})});
  /* r : parcours préparé ; T : minutes de passage par point ; date « AAAA-MM-JJ » ; start et dur en minutes. */
  function proposer(r,T,date,start,dur){
    const n=Math.max(2,Math.min(6,Math.round(r.total/15000)+1)),points=[];
    for(let k=0,i=0;k<n;k++){const t=k*T[T.length-1]/(n-1);while(i<T.length-1&&T[i]<t)i++;points.push(point(r,T,i))}
    // les plus hauts sommets, jugés à part : col vaut 2 si une descente suit, 1 si l'on s'arrête en haut
    const cols=[...Montagne.sommets(r)].sort((a,b)=>b.ele-a.ele).slice(0,4).sort((a,b)=>a.d-b.d);
    for(const s of cols)points.push({...point(r,T,s.i),col:s.fin>s.i?2:1});
    const pas=Math.max(1,Math.ceil(r.pts.length/600)),trace=r.pts.filter((p,i)=>i%pas===0||i===r.pts.length-1).map(p=>[+p.lat.toFixed(5),+p.lon.toFixed(5),r.hasEle?Math.round(p.ele):null]);
    const titre=String(r.label||"Sortie").replace(/\.gpx$/i,"").slice(0,60),m=r.pts[Math.floor(r.pts.length/4)];
    courante={titre,jour:date,start:Math.round(start),duree:Math.max(10,Math.min(2880,Math.round(dur))),points,trace,
      // une sortie rouverte garde sa clé : son tracé allégé n'a pas tout à fait la même longueur
      cle:r.alerteCle&&!r.reversed?r.alerteCle:[titre,Math.round(r.total),m.lat.toFixed(3),m.lon.toFixed(3)].join("|")};
    dessinerBloc();
  }

  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-al]");if(!b)return;
    const li=b.closest("li[data-id]"),id=b.dataset.id||(li&&li.dataset.id);
    if(b.dataset.al==="go")activer();
    else if(b.dataset.al==="stop"){b.disabled=true;arreter(id,li?"liste":"bloc").finally(()=>{b.disabled=false})}
    else if(b.dataset.al==="voir")document.dispatchEvent(new CustomEvent("sortie-surveillee",{detail:id}));
  });
  // l'adresse de notification du téléphone peut changer : on la remet à jour à l'ouverture
  (async()=>{
    const L=lire();ecrire(L);
    if(!L.length||!possible()||Notification.permission!=="granted")return;
    try{
      const reg=await navigator.serviceWorker.getRegistration("/");if(!reg)return;
      const a=await reg.pushManager.getSubscription(),n=a?a.toJSON():await abonnement();
      const v=L.filter(s=>s.endpoint!==n.endpoint);
      if(v.length){await demander({action:"reabonner",abonnement:n,ids:v.map(s=>s.id)});ecrire(lire().map(s=>({...s,endpoint:n.endpoint})))}
    }catch(e){}
  })();
  dessinerListe();
  return {proposer,trouver:id=>lire().find(s=>s.id===id)};
})();
