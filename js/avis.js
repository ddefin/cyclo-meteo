/* Avis après la sortie (accueil et analyse) : la prévision était-elle juste ? Deux touches, pluie puis vent.
   - Avis.noter(…) : appelée après chaque analyse, garde la prévision de la sortie sur l'appareil (localStorage « avis »),
     une seule par jour, la dernière analysée.
   - #avisBox : la question, de la fin de la sortie à 7 jours après. Rien n'est envoyé avant la deuxième réponse.
   - Avis.bilan(lieu) : ce qu'en disent les cyclistes autour d'un lieu (#avisBilan, accueil). Le bilan de toutes les zones
     est lu d'un coup et trié ici : le lieu affiché n'est pas envoyé.
   Service : supabase/functions/avis. */
window.Avis=(function(){
  "use strict";
  const SERVICE="https://yqnwmujxpljskdphzykc.supabase.co/functions/v1/avis",CLE="avis",JOURS=7,SEC=0.1;
  const $=id=>document.getElementById(id);
  const lire=()=>{try{const L=JSON.parse(localStorage.getItem(CLE)||"[]");return Array.isArray(L)?L.filter(s=>s&&s.fin>Date.now()-JOURS*864e5):[]}catch(e){return []}};
  const ecrire=L=>{try{if(L.length)localStorage.setItem(CLE,JSON.stringify(L));else localStorage.removeItem(CLE)}catch(e){}};
  const loc=()=>window.I18N?I18N.loc:"fr-FR",nf=(x,d=0)=>x.toLocaleString(loc(),{maximumFractionDigits:d});
  const jeton=()=>{const o=crypto.getRandomValues(new Uint8Array(16));o[6]=o[6]&15|64;o[8]=o[8]&63|128;
    return [...o].map(x=>x.toString(16).padStart(2,"0")).join("").replace(/^(.{8})(.{4})(.{4})(.{4})/,"$1-$2-$3-$4-")};
  async function demander(corps){
    const c=new AbortController(),to=setTimeout(()=>c.abort(),15000);
    try{
      const r=await fetch(SERVICE,corps?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(corps),signal:c.signal}:{signal:c.signal});
      if(!r.ok)throw new Error("service "+r.status);
      return await r.json();
    }finally{clearTimeout(to)}
  }

  /* r : parcours préparé ; c : départ retenu (evaluate) ; date « AAAA-MM-JJ » ; recu : heure de la prévision. */
  function noter(r,c,date,recu){
    const T=c.T,m=T.findIndex(t=>t>=T[T.length-1]/2),p=r.pts[Math.max(0,m)],minuit=new Date(date+"T00:00").getTime();
    const s={id:jeton(),jour:date,start:Math.round(c.start),duree:Math.round(c.dur),fin:minuit+(c.start+c.dur)*6e4,
      titre:String(r.label||"Sortie").replace(/\.gpx$/i,"").slice(0,60),
      // milieu du parcours, à 10 km près : le départ, souvent le domicile, n'est pas gardé
      lat:+p.lat.toFixed(1),lon:+p.lon.toFixed(1),
      pluie:+c.rain.toFixed(1),vent:Math.round(c.ws),rafale:Math.round(c.gustMax),neige:c.neige>0,
      avance:Math.max(0,Math.round((minuit+c.start*6e4-(recu||new Date()).getTime())/36e5))};
    ecrire(lire().filter(x=>x.jour!==date||x.fin<=Date.now()).concat(s).slice(-15));
  }

  // ---------- la question ----------
  const PLUIE=[["moins","Moins que prévu"],["juste","Comme prévu"],["plus","Plus que prévu"]],VENT=[["moins","Moins fort"],["juste","Comme prévu"],["plus","Plus fort"]];
  let S=null,rep={},etat="";
  const choix=(q,titre,L)=>`<div class="av-q" role="group" aria-labelledby="av-${q}"><b id="av-${q}">${titre}</b><div class="av-c">`+
    L.map(([v,t])=>`<button type="button" class="btn ghost" data-av="${q}" data-v="${v}" aria-pressed="${rep[q]===v}"${etat==="envoi"?" disabled":""}>${t}</button>`).join("")+"</div></div>";
  function dessiner(){
    const box=$("avisBox"),lien=$("avisLien");if(!box)return;
    if(lien)lien.hidden=!S||etat==="merci"; // accueil : la question est plus bas, sous la météo du moment
    if(!S){box.hidden=true;box.textContent="";return}
    if(etat==="merci"){
      box.innerHTML='<div class="av-t"><h2 tabindex="-1">Merci&nbsp;!</h2><p>Votre avis aide à voir où la prévision se trompe.</p></div><div class="av-p"><button type="button" class="btn ghost" data-av="annuler">Annuler mon avis</button><button type="button" class="btn ghost" data-av="fermer">Fermer</button></div><p class="note" role="status" id="avisMsg"></p>';
      box.hidden=false;return;
    }
    const sec=S.pluie<SEC,d=new Date(S.jour+"T12:00").toLocaleDateString(loc(),{weekday:"long",day:"numeric",month:"long"});
    box.innerHTML=`<div class="av-t"><span class="eyebrow" translate="no">${d}</span><h2 tabindex="-1">La prévision était-elle juste&nbsp;?</h2><p translate="no" id="avisTitre"></p></div>`+
      `<p class="av-a"><span>Annoncé :</span> <span>${sec?"pas de pluie":nf(S.pluie,1)+" mm "+(S.neige?"de pluie ou de neige":"de pluie")}</span> · <span>vent ${nf(S.vent)} km/h</span> · <span>rafales ${nf(S.rafale)} km/h</span></p>`+
      // rien d'annoncé : il ne peut pas en tomber moins
      choix("pluie",S.neige?"Pluie ou neige":"Pluie",sec?PLUIE.slice(1):PLUIE)+choix("vent","Vent",VENT)+
      '<div class="av-p">'+(etat==="echec"?'<button type="button" class="btn primary" data-av="renvoyer">Renvoyer</button>':"")+`<button type="button" class="btn ghost" data-av="non"${etat==="envoi"?" disabled":""}>Je n'ai pas roulé</button></div>`+
      `<p class="note${etat==="echec"?" err":""}" role="status" id="avisMsg">${etat==="envoi"?"Envoi…":etat==="echec"?"L'avis n'est pas parti. Vérifiez le réseau et réessayez.":""}</p>`+
      '<p class="note">Dès la deuxième réponse, les deux sont envoyées avec le jour, l\'heure, la durée, la prévision et le milieu du parcours à 10 km près. Sans nom ni tracé. <a href="mentions-legales.html#confidentialite">Confidentialité</a></p>';
    $("avisTitre").textContent=S.titre;box.hidden=false;
  }
  // la plus récente des sorties finies ; l'appli peut rester ouverte pendant la sortie
  function chercher(){
    if(etat==="envoi"||etat==="merci"||rep.pluie||rep.vent)return;
    const s=lire().filter(x=>x.fin<=Date.now()).sort((a,b)=>b.fin-a.fin)[0]||null;
    if((s&&s.id)!==(S&&S.id)){S=s;etat="";dessiner()}
  }
  // une réponse clôt aussi les sorties plus anciennes : on ne demande qu'une fois
  const clore=()=>ecrire(lire().filter(x=>x.fin>S.fin));
  async function envoyer(){
    etat="envoi";dessiner();
    try{
      await demander({action:"donner",id:S.id,jour:S.jour,depart_h:Math.floor(S.start/60),duree_h:Math.max(1,Math.round(S.duree/60)),lat:S.lat,lon:S.lon,
        prevu:{pluie:S.pluie,vent:S.vent,rafale:S.rafale,avance_h:S.avance},pluie:rep.pluie,vent:rep.vent});
      clore();etat="merci";
    }catch(e){etat="echec"}
    dessiner();viser(etat==="merci"?"h2":'[data-av="renvoyer"]');
  }
  const viser=q=>{const e=$("avisBox").querySelector(q);if(e)e.focus({preventScroll:true})};
  function fermer(){S=null;rep={};etat="";dessiner();chercher()}
  document.addEventListener("click",async e=>{
    const b=e.target.closest("#avisBox [data-av]");if(!b||!S||etat==="envoi")return;
    const a=b.dataset.av;
    if(a==="pluie"||a==="vent"){rep[a]=b.dataset.v;if(rep.pluie&&rep.vent)return envoyer();dessiner();viser(`[data-av="${a}"][data-v="${rep[a]}"]`)}
    else if(a==="renvoyer")envoyer();
    else if(a==="non"){clore();fermer()}
    else if(a==="fermer")fermer();
    else if(a==="annuler"){
      b.disabled=true;
      try{await demander({action:"retirer",id:S.id});fermer()}
      catch(x){b.disabled=false;$("avisMsg").textContent="L'annulation a échoué. Vérifiez le réseau et réessayez."}
    }
  });

  // ---------- le bilan ----------
  let B=null,lieu=null;
  const ligne=(t,x,n,mots)=>{const k=[["plus",mots[0]],["moins",mots[1]]].filter(([c])=>x[c]).map(([c,m])=>`<span>${m} : ${nf(x[c])}</span>`).join(" · ");
    return `<div class="av-l"><b>${t}</b><p><span>juste ${nf(x.juste)} fois sur ${nf(n)}</span></p><div class="av-b" aria-hidden="true">`+["juste","plus","moins"].map(c=>x[c]?`<i class="${c}" style="flex:${x[c]}"></i>`:"").join("")+`</div>${k?`<small>${k}</small>`:""}</div>`};
  function dessinerBilan(){
    const box=$("avisBilan");if(!box||!B)return;
    // zones d'un degré de côté ; le service ne donne que celles qui ont assez d'avis
    const z=lieu&&B.zones.find(q=>q.lat===Math.floor(lieu.lat)&&q.lon===Math.floor(lieu.lon)),d=z||B.total;
    if(!d){box.hidden=true;return}
    box.innerHTML=`<h3>La prévision, vue de la selle</h3><p>${!z?"<span>Toutes les sorties</span>":lieu.name==="Ma position"?"<span>Autour de vous</span>":'<span>Autour de</span> <b translate="no" id="avisLieu"></b>'} · <span>${nf(d.n)} avis en 3 mois</span></p><div class="av-g">`+
      ligne("Pluie",d.pluie,d.n,["plus que prévu","moins que prévu"])+ligne("Vent",d.vent,d.n,["plus fort","moins fort"])+
      '</div><p class="note">Avis donnés après la sortie, sans vérification. Analysez votre parcours avant de partir : la question vous attend au retour.</p>';
    if($("avisLieu"))$("avisLieu").textContent=lieu.name;
    box.hidden=false;
  }
  function bilan(p){
    lieu=p;const box=$("avisBilan");if(!box)return;
    if(B)return dessinerBilan();
    if(bilan.vu)return;bilan.vu=true;
    const lis=()=>demander().then(b=>{if(b&&Array.isArray(b.zones)){B=b;dessinerBilan()}}).catch(()=>{}); // facultatif : sans réponse, rien ne s'affiche
    // lu seulement à l'approche de la section
    if(!("IntersectionObserver" in window))return lis();
    const o=new IntersectionObserver(E=>{if(E.some(x=>x.isIntersecting)){o.disconnect();lis()}},{rootMargin:"600px"});o.observe(box.parentElement);
  }

  addEventListener("DOMContentLoaded",()=>{ecrire(lire());chercher();if(window.Previsions)Previsions.auRetour(chercher)});
  return {noter,bilan};
})();
