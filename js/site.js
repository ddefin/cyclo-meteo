/* Commun aux pages : thème clair/sombre, menu mobile, apparitions au défilement. */
(function(){
  const root=document.documentElement;
  const btn=document.getElementById("themeBtn");
  const sys=matchMedia("(prefers-color-scheme: dark)");
  const cur=()=>root.dataset.theme||(sys.matches?"dark":"light");
  const label=()=>{if(btn){const d=cur()==="dark";btn.setAttribute("aria-label",d?"Passer en thème clair":"Passer en thème sombre");btn.setAttribute("aria-pressed",String(d))}};
  if(btn){btn.addEventListener("click",()=>{const n=cur()==="dark"?"light":"dark";root.dataset.theme=n;try{localStorage.setItem("theme",n)}catch(e){}label();document.dispatchEvent(new CustomEvent("themechange"))});label()}

  const mb=document.getElementById("menuBtn"),nav=document.getElementById("mainNav");
  if(mb&&nav){
    const set=o=>{nav.classList.toggle("open",o);mb.setAttribute("aria-expanded",String(o))};
    mb.addEventListener("click",()=>set(!nav.classList.contains("open")));
    nav.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
  }

  const els=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
    els.forEach(el=>io.observe(el));
  }else els.forEach(el=>el.classList.add("in"));
})();

/* Application installée (PWA) : service worker hors ligne, barre d'onglets en mode appli,
   invitation à « Ajouter à l'écran d'accueil » (iPhone) ou bouton « Installer » (Android, ordinateur),
   bandeau quand le réseau manque. Le style est dans css/site.css (section « application »). */
(function(){
  const root=document.documentElement;
  const app=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
  root.classList.toggle("app",app);
  if("serviceWorker" in navigator&&location.protocol!=="file:")
    // première visite : on laisse d'abord la page finir ses téléchargements
    addEventListener("load",()=>setTimeout(()=>navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(()=>{}),navigator.serviceWorker.controller?0:10000));

  const ico={
    meteo:'<path d="M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 0 9z"/>',
    radar:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12l6-6"/>',
    club:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l3.5-6h5L18 16M9.5 10l-1.3-2.5H6.5M14.5 10l.7-2"/>',
    gpx:'<path d="M3 17l5-6 4 4 4-7 5 9"/><path d="M3 21h18"/>',
    comp:'<path d="M4 6h10M4 12h16M4 18h7"/>',
    share:'<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M5 11v9h14v-9"/>',
    plus:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>'
  };
  const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ico[k]+'</svg>';

  // Barre d'onglets (affichée par le CSS seulement dans l'appli, sur téléphone).
  const tabs=[["/","meteo","Météo"],["/#radar","radar","Radar"],["/#relief","club","Club"],["/analyse.html","gpx","Analyser"],["/comparer.html","comp","Comparer"]];
  const bar=document.createElement("nav");
  bar.className="tabbar";bar.setAttribute("aria-label","Onglets de l'application");
  bar.innerHTML=tabs.map(([h,k,t])=>'<a href="'+h+'" data-tab="'+h+'">'+svg(k)+'<span>'+t+'</span></a>').join("");
  document.body.appendChild(bar);
  const mark=()=>{
    const p=location.pathname.replace(/index\.html$/,""),hs=location.hash;
    const cur=p==="/sorties.html"?"/#relief":p!=="/"?p:(hs==="#radar"||hs==="#relief"?"/"+hs:"/");
    bar.querySelectorAll("a").forEach(a=>a.toggleAttribute("aria-current",a.dataset.tab===cur));
  };
  mark();addEventListener("hashchange",mark);
  bar.addEventListener("click",e=>{const a=e.target.closest("a");if(a&&a.dataset.tab==="/"&&location.pathname.replace(/index\.html$/,"")==="/"){e.preventDefault();history.replaceState(null,"","/");scrollTo({top:0,behavior:"smooth"});mark()}});

  // Bandeau hors ligne.
  const off=document.createElement("div");
  off.className="offline-strip";off.setAttribute("role","status");
  off.textContent="Hors ligne · dernières prévisions enregistrées";
  document.body.appendChild(off);
  const net=()=>root.classList.toggle("is-offline",!navigator.onLine);
  net();addEventListener("online",net);addEventListener("offline",net);

  // Invitation à installer.
  if(app)return;
  const ua=navigator.userAgent;
  const ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  let deferred=null;
  const sheet=document.createElement("div");
  sheet.className="install-sheet";sheet.setAttribute("role","dialog");sheet.setAttribute("aria-labelledby","installTitre");sheet.hidden=true;
  const iosSteps='<ol><li>Touchez '+svg("share")+' <b>Partager</b> (sur iOS 26, il est dans le menu <b>•••</b> de la barre d\'adresse).</li><li>Choisissez '+svg("plus")+' <b>Sur l\'écran d\'accueil</b>.</li><li>Laissez « Ouvrir comme app web » activé, puis touchez <b>Ajouter</b>.</li></ol>';
  const otherSteps='<p class="install-alt">Sur Android avec Chrome : menu <b>⋮</b> puis <b>Installer l\'application</b>. Sur ordinateur, avec Chrome ou Edge : l\'icône d\'installation à droite de la barre d\'adresse.</p>';
  sheet.innerHTML='<div class="install-card"><button class="icon-btn install-x" type="button" aria-label="Fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
    '<div class="install-head"><img src="/icones/icone-192.png" alt="" width="56" height="56"><div><div class="install-k">APPLICATION</div><h2 id="installTitre">La météo du cyclo sur votre écran d\'accueil</h2></div></div>'+
    '<p>Elle s\'ouvre en plein écran comme une appli, se lance en une touche avant la sortie et garde les dernières prévisions quand le réseau manque.</p>'+
    '<div class="install-body"></div></div>';
  document.body.appendChild(sheet);
  const body=sheet.querySelector(".install-body");
  const KEY="installVu";
  const open=()=>{
    body.innerHTML=deferred?'<button class="btn primary install-go" type="button">Installer l\'application</button>':(ios?iosSteps:otherSteps);
    const go=body.querySelector(".install-go");
    if(go)go.addEventListener("click",async()=>{deferred.prompt();const r=await deferred.userChoice.catch(()=>null);deferred=null;close()});
    sheet.hidden=false;requestAnimationFrame(()=>sheet.classList.add("on"));
  };
  const close=()=>{sheet.classList.remove("on");setTimeout(()=>sheet.hidden=true,250);try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}};
  sheet.querySelector(".install-x").addEventListener("click",close);
  sheet.addEventListener("click",e=>{if(e.target===sheet)close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!sheet.hidden)close()});
  addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e});
  addEventListener("appinstalled",()=>{deferred=null;close()});

  // Lien permanent dans le pied de page.
  const ul=document.querySelector(".foot ul");
  if(ul){const li=document.createElement("li");li.innerHTML='<a href="#installer" data-install>Installer l\'appli</a>';ul.appendChild(li)}
  document.addEventListener("click",e=>{const a=e.target.closest("[data-install]");if(a){e.preventDefault();open()}});
  if(location.hash==="#installer")open();

  // Proposée d'elle-même à quelqu'un qui revient (deuxième jour de visite au moins), sur téléphone,
  // une fois par mois au plus et sans couper une saisie : à la première visite, on vient lire la météo.
  let vu=0;try{vu=+localStorage.getItem(KEY)||0}catch(e){}
  const tel=matchMedia("(max-width: 900px) and (pointer: coarse)").matches;
  let jours=1;try{const j=new Date().toDateString(),v=JSON.parse(localStorage.getItem("visites")||"{}");jours=v.j===j?v.n:(v.n||0)+1;localStorage.setItem("visites",JSON.stringify({j,n:jours}))}catch(e){}
  if(tel&&jours>=2&&Date.now()-vu>30*864e5)setTimeout(()=>{if((ios||deferred)&&!document.hidden&&!/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.nodeName))open()},25000);
})();

/* Liens réservés et visites. « Suivi en direct » n'apparaît dans le menu que pour l'admin (admin.html) et pour
   ceux qui ont ouvert un lien de partage ; « Admin » seulement pour l'admin.
   Visites : une page vue = un envoi à la fonction visite de Supabase (page, site d'où l'on vient, matériel, système et navigateur ;
   le pays vient de la connexion). L'adresse IP n'est jamais enregistrée. Ni cookie ni identifiant. Rien n'est envoyé pour l'admin,
   ni si le navigateur demande à ne pas être suivi, ni après « Ne pas compter mes visites » (mentions légales). */
(function(){
  const lire=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
  const admin=!!lire("admin"),ici=location.pathname,cta=document.querySelector("#mainNav .cta");
  if(cta){
    const li=(h,t)=>{const l=document.createElement("li"),a=document.createElement("a");a.href=h;a.textContent=t;if(ici==="/"+h)a.setAttribute("aria-current","page");l.append(a);cta.parentNode.before(l)};
    if(admin||lire("suivi"))li("suivi.html","Suivi en direct");
    if(admin)li("admin.html","Admin");
    if(admin||lire("suivi"))cta.closest(".site").classList.add("long");
  }
  const refus=()=>lire("sans-mesure")==="1"||navigator.globalPrivacyControl===true||navigator.doNotTrack==="1";
  const b=document.getElementById("mesure");
  if(b){
    const maj=()=>{b.textContent=refus()?"Vos visites ne sont pas comptées":"Ne pas compter mes visites";b.disabled=refus()};
    b.addEventListener("click",()=>{try{localStorage.setItem("sans-mesure","1")}catch(e){}maj()});maj();
  }
  // Version du système, sans deviner : Safari 26 annonce toujours iOS 18.6 ou 18.7, tous les Mac macOS 10.15,
  // Chrome Android 10 et Windows 10. La vraie version vient alors du numéro de Safari (iPhone, iPad) ou, dans Chrome
  // et Edge, de userAgentData. Sinon, rien.
  async function systeme(ua,m){
    const court=v=>{const [a,b]=String(v).split(".");return +a===10&&+b?a+"."+b:String(+a)};
    if(m==="iPhone"||m==="iPad"){
      const nom=m==="iPad"?"iPadOS ":"iOS ",v=/Version\/(\d+)/.exec(ua),o=/OS (\d+)_(\d+)/.exec(ua);
      if(v&&!/CriOS|FxiOS|EdgiOS|OPT\//.test(ua))return nom+v[1];
      return o&&!(+o[1]===18&&+o[2]>=6)&&!/Mac OS X 10_15/.test(ua)?nom+o[1]:"";
    }
    const d=navigator.userAgentData;
    if(d&&d.getHighEntropyValues){
      let v="";try{v=(await Promise.race([d.getHighEntropyValues(["platformVersion"]),new Promise(x=>setTimeout(x,1000,{}))])).platformVersion||""}catch(e){}
      const n=parseInt(v,10);
      if(m==="Mac"&&n>=10)return "macOS "+court(v);
      if(m==="PC Windows"&&n>0)return "Windows "+(n>=13?11:10);
      if(/Android/.test(m)&&n>0)return "Android "+n;
      if(m==="Chromebook"&&n>0)return "ChromeOS "+n;
      return "";
    }
    const a=/Android (\d+)/.exec(ua);
    return a&&/Firefox/.test(ua)?"Android "+a[1]:"";
  }
  const noter=async()=>{
    if(admin||refus()||navigator.webdriver||ici==="/admin.html"||!/(^|\.)lameteoducyclo\.fr$/.test(location.hostname))return;
    let de=null;try{const h=new URL(document.referrer).hostname.replace(/^www\./,"");if(h!==location.hostname.replace(/^www\./,""))de=h}catch(e){}
    const ua=navigator.userAgent,touche=navigator.maxTouchPoints>1;
    const materiel=/iPhone|iPod/.test(ua)?"iPhone":/iPad/.test(ua)||(/Macintosh/.test(ua)&&touche)?"iPad":/Macintosh/.test(ua)?"Mac":/Android/.test(ua)?(/Mobile/.test(ua)?"Téléphone Android":"Tablette Android"):/Windows/.test(ua)?"PC Windows":/CrOS/.test(ua)?"Chromebook":/Linux/.test(ua)?"PC Linux":"Autre";
    const navigateur=/Edg(e|A|iOS)?\//.test(ua)?"Edge":/OPR\/|OPT\//.test(ua)?"Opera":/SamsungBrowser/.test(ua)?"Samsung Internet":/DuckDuckGo|Ddg\//.test(ua)?"DuckDuckGo":/Firefox|FxiOS/.test(ua)?"Firefox":/Chrome|CriOS/.test(ua)?"Chrome":/Safari/.test(ua)||/iPhone|iPad/.test(ua)?"Safari":"Autre";
    const appli=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
    const sys=await systeme(ua,materiel);
    fetch("https://yqnwmujxpljskdphzykc.supabase.co/rest/v1/rpc/visite",{method:"POST",keepalive:true,
      headers:{apikey:"sb_publishable_7kTx34QgpiB0oB-MIZLuWQ_evu2y_03","Content-Type":"application/json"},
      body:JSON.stringify({page:ici.replace(/index\.html$/,""),provenance:de,appareil:materiel+(sys?" · "+sys:"")+" · "+navigateur+(appli?" · appli":"")})}).catch(()=>{});
  };
  // après la page et la météo : la mesure ne retarde rien
  const plus_tard=()=>setTimeout(noter,1500);
  if(document.readyState==="complete")plus_tard();else addEventListener("load",plus_tard);
})();
