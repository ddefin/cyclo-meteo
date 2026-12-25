/* Lecture d'Open-Meteo, commune aux pages : un délai, un nouvel essai si le service est saturé ou muet,
   et l'heure à laquelle la prévision a vraiment été reçue. Sans réseau, le service worker (sw.js) rend la
   dernière réponse enregistrée avec l'en-tête X-Hors-Ligne : la page doit alors le dire, jamais la montrer comme fraîche. */
window.Previsions=(function(){
  "use strict";
  const pause=ms=>new Promise(ok=>setTimeout(ok,ms));
  // {json, recu: Date de réception, vieux: vrai si c'est une copie enregistrée}
  async function lire(url,{delai=12000,essais=3}={}){
    let msg="";
    for(let k=0;k<essais;k++){
      if(k)await pause(1200*k);
      const c=new AbortController(),to=setTimeout(()=>c.abort(),delai);
      try{
        const r=await fetch(url,{signal:c.signal});
        if(r.ok){
          const json=await r.json(),h=r.headers.get("X-Hors-Ligne"),d=h?new Date(h):new Date();
          return {json,recu:isNaN(d)?null:d,vieux:!!h};
        }
        msg="Le service météo ne répond pas ("+r.status+"). Réessayez dans un instant.";
        if(r.status!==429&&r.status<500)break; // demande refusée : la répéter ne sert à rien
      }catch(e){
        msg="La prévision n'a pas pu être chargée. Vérifiez votre connexion, puis réessayez.";
        if(navigator.onLine===false)break;
      }finally{clearTimeout(to)}
    }
    throw new Error(msg);
  }
  // « 9 h 12 », précédé du jour si la prévision n'est pas d'aujourd'hui
  function quand(d){
    if(!d)return "";
    const loc=window.I18N?I18N.loc:"fr-FR",h=d.getHours()+" h "+String(d.getMinutes()).padStart(2,"0");
    return d.toDateString()===new Date().toDateString()?h:d.toLocaleDateString(loc,{day:"numeric",month:"short"})+", "+h;
  }
  // Rappelle f() quand la page revient à l'écran (appli rouverte, retour d'onglet, réseau revenu), puis chaque minute.
  function auRetour(f){
    const g=()=>{if(!document.hidden)f()};
    document.addEventListener("visibilitychange",g);addEventListener("pageshow",e=>{if(e.persisted)g()});addEventListener("online",g);
    setInterval(g,60e3);
  }
  return {lire,quand,auRetour};
})();
