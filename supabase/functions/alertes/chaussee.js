// Copie de js/chaussee.js, faite par « node tools/version.mjs » : ne pas modifier ici.
globalThis.window ??= globalThis;
/* État de la route estimé heure par heure, commun à l'accueil et à l'analyse.
   Entrée : les tableaux horaires d'Open-Meteo (precipitation, temperature_2m, dew_point_2m,
   relative_humidity_2m, is_day facultatif) et l'index de l'heure voulue. Il faut au moins
   12 heures de passé avant l'index pour savoir s'il a plu (past_days=1 ou start_date la veille).
   Règles (estimation, pas une mesure de la chaussée) :
   - mouillée : pluie dans l'heure passée ou en cours, ou plus de 0,3 mm sur 3 h ;
   - humide : plus de 0,5 mm sur 12 h par temps frais et humide (la route sèche mal en hiver),
     ou brouillard/rosée (humidité ≥ 97 % sous 6 °C) ;
   - verglas : route mouillée ou humide et air ≤ 1 °C (≤ 2 °C la nuit, le bitume est plus froid que l'air) ;
   - givre : air ≤ 1 °C et presque saturé (point de rosée à moins de 1,5 °C), même sans pluie. */
window.Chaussee=(function(){
  "use strict";
  const ETATS={
    seche:{l:0,t:"Route sèche",c:"sèche",s:"Adhérence normale."},
    humide:{l:1,t:"Route humide",c:"humide",s:"La pluie des dernières heures sèche mal : feuilles et bandes blanches glissantes."},
    mouillee:{l:2,t:"Route mouillée",c:"mouillée",s:"Freinage allongé, prudence dans les virages et les descentes."},
    givre:{l:3,t:"Givre possible",c:"givre",s:"Air saturé autour de 0 °C : plaques glissantes à l'ombre, sur les ponts et en sous-bois."},
    verglas:{l:4,t:"Risque de verglas",c:"verglas",s:"Route humide et température autour de 0 °C : reportez ou évitez les petites routes et les descentes."}
  };
  function etat(h,i){
    const v=(k,j)=>{const a=h[k];return a&&j>=0&&j<a.length&&a[j]!=null?a[j]:null};
    const T=v("temperature_2m",i);if(T==null)return null;
    const Td=v("dew_point_2m",i),rh=v("relative_humidity_2m",i),day=v("is_day",i);
    let r1=0,r3=0,r12=0;
    for(let k=0;k<12;k++){const p=v("precipitation",i-k)||0;if(k<1)r1=p;if(k<3)r3+=p;r12+=p}
    // la pluie notée à l'heure suivante tombe pendant l'heure qui commence : la chaussée se mouille tout de suite
    r1=Math.max(r1,v("precipitation",i+1)||0);
    const mouille=r1>=0.1||r3>=0.3;
    const humide=mouille||(r12>=0.5&&T<8&&(rh==null||rh>=85))||(rh!=null&&rh>=97&&T<6);
    const seuil=day===0?2:1;
    let k="seche";
    if(humide&&T<=seuil)k="verglas";
    else if(T<=1&&Td!=null&&Td>=T-1.5)k="givre";
    else if(mouille)k="mouillee";
    else if(humide)k="humide";
    return {k,...ETATS[k],r3,r12};
  }
  return {etat,ETATS};
})();
