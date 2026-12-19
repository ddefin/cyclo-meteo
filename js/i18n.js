/* La météo du cyclo · langues du site (français, anglais, espagnol).
   Le site est écrit en français. Pour l'anglais et l'espagnol, ce script charge un dictionnaire
   (js/i18n/en.js ou js/i18n/es.js) et traduit la page au fil de l'eau : textes, attributs
   (placeholder, title, aria-label, alt), titre de la page, y compris tout ce que les scripts
   ajoutent ensuite (MutationObserver). Les clés du dictionnaire sont les phrases françaises,
   espaces réduites et nombres remplacés par « # » : « Pluie à 9 h » → « Pluie à # h ».
   Si une phrase entière manque, les morceaux connus qu'elle contient sont traduits.
   Les zones marquées translate="no" (noms de lieux, textes officiels, saisies) ne sont pas touchées.
   À charger tôt dans <head>, avant les autres scripts. Choix mémorisé (localStorage « langue »),
   ou ?lang=en|es|fr dans l'adresse, sinon la langue du navigateur.
   I18N.t(texte) traduit une chaîne pour ce qui n'est pas dans la page (partage WhatsApp, 3D).
   DICT_V est réécrit par « node tools/version.mjs » : ne pas le modifier à la main. */
(function(){
  "use strict";
  // <dict-v>
  const DICT_V = {"en":"dc330025d4","es":"a6c1aba0fe"};
  // </dict-v>
  const LANGS = ["fr","en","es"];
  const NAMES = {fr:"Français",en:"English",es:"Español"};
  const LOC = {fr:"fr-FR",en:"en-GB",es:"es-ES"};
  const root = document.documentElement;

  let lang = null;
  try{
    const q = new URLSearchParams(location.search).get("lang");
    if(q && LANGS.includes(q)){ lang = q; localStorage.setItem("langue", q); }
    else { const s = localStorage.getItem("langue"); if(LANGS.includes(s)) lang = s; }
  }catch(e){}
  if(!lang){
    const nav = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "fr"]).map(x=>String(x).slice(0,2).toLowerCase());
    lang = nav.find(x=>LANGS.includes(x)) || (nav[0] === "fr" ? "fr" : "en");
  }
  root.lang = lang === "en" ? "en-GB" : lang;

  const NUM = /\d+(?:[.,]\d+)?/g;
  const dict = Object.create(null);
  let rules = [], patterns = [], phraseRe = null, phraseMap = null;
  const cache = new Map(), outs = new Set();
  const collect = (()=>{ try{ return localStorage.getItem("i18n-collect") === "1"; }catch(e){ return false; } })();
  const miss = new Map(), residue = new Map();
  const FR = /(?<![\p{L}])(le|la|les|des|du|de|et|pour|avec|sur|dans|une?|à|au|aux|est|pas|vous|votre|vers|sous|ou)(?![\p{L}])|[éèêàçùûôœ]/iu;
  const noteResidue = s => { if(collect && FR.test(s)) residue.set(norm(s), (residue.get(norm(s))||0) + 1); };

  function norm(s){ return s.replace(/\s+/g," ").trim(); }
  function fill(v, nums){
    let k = 0;
    return v.replace(/#(\d{1,2})?/g, (m, i) => { const n = i ? nums[+i-1] : nums[k++]; return n === undefined ? "" : n; });
  }
  function buildPhrases(){
    const keys = Object.keys(dict).filter(k => k.length >= 3 && /\p{L}{2}/u.test(k)).sort((a,b)=>b.length-a.length);
    phraseMap = new Map(keys.map(k=>[k.toLowerCase(), k]));
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // bornes de mot seulement du côté où la clé commence ou finit par une lettre, un chiffre ou « # »
    const W = /[\p{L}\p{N}#]/u;
    const alt = keys.map(k => (W.test(k[0]) ? "(?<![\\p{L}\\p{N}#'’-])" : "") + esc(k) + (W.test(k[k.length-1]) ? "(?![\\p{L}\\p{N}'’-]|\\.\\p{L})" : ""));
    phraseRe = keys.length ? new RegExp("(?:" + alt.join("|") + ")", "giu") : null;
  }
  function applyRules(s){ for(const [re, r] of rules) s = s.replace(re, r); return s; }
  function caseLike(src, out){
    if(src && out && src[0] !== src[0].toLowerCase() && out[0] === out[0].toLowerCase()) return out[0].toUpperCase() + out.slice(1);
    return out;
  }
  // Remplace les morceaux connus d'une phrase (clé avec « # ») ; les « # » deviennent des indices explicites
  // pour que l'ordre des nombres reste juste même si une traduction les déplace.
  function phrases(key){
    let out = "", last = 0, g = 0, hit = false, m;
    const plain = s => s.replace(/#/g, () => "#" + (++g));
    phraseRe.lastIndex = 0;
    while((m = phraseRe.exec(key))){
      const k = dict[m[0]] !== undefined ? m[0] : phraseMap.get(m[0].toLowerCase());
      if(k === undefined) continue;
      out += plain(key.slice(last, m.index));
      const base = g, cnt = (m[0].match(/#/g) || []).length;
      let seq = 0;
      let val = caseLike(m[0], dict[k]);
      if(m[0][0] !== k[0] && m[0][0] === m[0][0].toLowerCase()) val = val.charAt(0).toLowerCase() + val.slice(1);
      out += val.replace(/#(\d{1,2})?/g, (x, i) => "#" + (base + (i ? +i : ++seq)));
      g = base + cnt; last = m.index + m[0].length; hit = true;
    }
    if(!hit) return null;
    return out + plain(key.slice(last));
  }
  // Traduit une phrase (sans les espaces de bord). Renvoie null si rien n'est connu.
  function tr(s){
    if(cache.has(s)) return cache.get(s);
    const n = norm(s), nums = [];
    const key = n.replace(NUM, m => { nums.push(m); return "#"; });
    let v = dict[key], out = null;
    if(v === undefined){
      const lc = key.charAt(0).toLowerCase() + key.slice(1), uc = key.charAt(0).toUpperCase() + key.slice(1);
      if(dict[lc] !== undefined) v = caseLike(key, dict[lc]);
      else if(dict[uc] !== undefined) v = dict[uc].charAt(0).toLowerCase() + dict[uc].slice(1);
    }
    if(v !== undefined) out = applyRules(fill(v, nums));
    else {
      if(collect && /\p{L}{2}/u.test(key)) miss.set(key, (miss.get(key)||0) + 1);
      // motifs (phrases avec un nom propre ou une date au milieu), puis morceaux connus
      const r = phraseRe ? phrases(key) : null;
      let n2 = r !== null ? fill(r, nums) : n;
      for(const [re, f] of patterns) n2 = n2.replace(re, (...a) => f(a, t));
      if(n2 !== n) out = applyRules(n2);
      else if(rules.length){ const r2 = applyRules(n); if(r2 !== n) out = r2; }
    }
    if(cache.size > 5000) cache.clear();
    cache.set(s, out);
    if(out !== null) outs.add(out);
    return out;
  }
  function t(s){
    if(lang === "fr" || s == null) return s;
    s = String(s);
    return s.split("\n").map(line => {
      const m = line.match(/^(\s*)([\s\S]*?)(\s*)$/);
      if(!m[2] || !/\p{L}/u.test(m[2])) return line;
      const o = tr(m[2]); return o === null ? line : m[1] + o + m[3];
    }).join("\n");
  }

  const SKIP = new Set(["SCRIPT","STYLE","NOSCRIPT","TEXTAREA","CODE","PRE"]);
  const ATTRS = ["placeholder","title","aria-label","alt","label","data-tip"];
  function blocked(el){ return !el || SKIP.has(el.nodeName) || (el.closest && el.closest('[translate="no"],.notranslate')); }
  function doText(node){
    const v = node.nodeValue;
    if(!v || outs.has(v) || !/\p{L}/u.test(v)) return;
    if(blocked(node.parentElement)) return;
    const m = v.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if(outs.has(m[2])) return;
    const o = tr(m[2]);
    // pas d'espace avant « : » en anglais et en espagnol, même quand le « : » commence un morceau de texte
    if(o !== null && o !== m[2]){ const nv = (/^[:;]/.test(o) ? "" : m[1]) + o + m[3]; outs.add(nv); node.nodeValue = nv; noteResidue(o); }
    else noteResidue(m[2]);
  }
  function doAttr(el, a){
    const v = el.getAttribute(a);
    if(!v || outs.has(v) || !/\p{L}/u.test(v) || blocked(el)) return;
    const o = tr(v);
    if(o !== null && o !== v){ outs.add(o); el.setAttribute(a, o); noteResidue(o); }
    else noteResidue(v);
  }
  function doEl(el){
    if(el.nodeType === 3){ doText(el); return; }
    if(el.nodeType !== 1 || blocked(el)) return;
    for(const a of ATTRS) if(el.hasAttribute(a)) doAttr(el, a);
    if(el.nodeName === "INPUT" && /^(button|submit|reset)$/i.test(el.type) && el.value) { const o = tr(el.value); if(o) el.value = o; }
    const w = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {acceptNode: n => n.nodeType === 1 && blocked(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
    let n = w.nextNode();
    while(n){
      if(n.nodeType === 3) doText(n);
      else { for(const a of ATTRS) if(n.hasAttribute(a)) doAttr(n, a);
        if(n.nodeName === "INPUT" && /^(button|submit|reset)$/i.test(n.type) && n.value){ const o = tr(n.value); if(o) n.value = o; } }
      n = w.nextNode();
    }
  }
  function doHead(){
    if(document.title){ const o = tr(document.title); if(o) document.title = o; }
    document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="apple-mobile-web-app-title"]').forEach(m => { const o = tr(m.content || ""); if(o) m.content = o; });
    const og = document.querySelector('meta[property="og:locale"]'); if(og) og.content = LOC[lang].replace("-","_");
  }

  let observer = null;
  function start(){
    doHead();
    if(document.body) doEl(document.body);
    observer = new MutationObserver(list => {
      for(const m of list){
        if(m.type === "characterData") doText(m.target);
        else if(m.type === "attributes") doAttr(m.target, m.attributeName);
        else for(const n of m.addedNodes) doEl(n);
      }
    });
    observer.observe(root, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:ATTRS});
    const tt = document.querySelector("title");
    if(tt) new MutationObserver(()=>{ if(!outs.has(document.title)){ const o = tr(document.title); if(o) document.title = o; } }).observe(tt, {childList:true, characterData:true, subtree:true});
  }

  // Petits drapeaux (SVG, pour qu'ils s'affichent partout, Windows compris).
  const FLAG = {
    fr:'<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="10" height="20" fill="#002654"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ce1126"/></svg>',
    en:'<svg viewBox="0 0 60 40" aria-hidden="true"><clipPath id="i18nUk"><rect width="60" height="40"/></clipPath><g clip-path="url(#i18nUk)"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#c8102e" stroke-width="7"/></g></svg>',
    es:'<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/></svg>'
  };
  const LABEL = {fr:"Langue", en:"Language", es:"Idioma"};

  function setLang(l){
    if(!LANGS.includes(l)) return;
    try{ localStorage.setItem("langue", l); }catch(e){}
    // Recharger la page : location.replace() vers la même adresse ne recharge pas quand elle a une ancre
    // (#radar, #express…), d'où un rechargement explicite si l'adresse ne change pas.
    const u = new URL(location.href);
    if(u.searchParams.has("lang") && u.searchParams.get("lang") !== l){ u.searchParams.set("lang", l); location.replace(u.toString()); }
    else location.reload();
  }
  function picker(){
    if(document.querySelector(".lang-pick")) return;
    const anchor = document.getElementById("themeBtn");
    const wrap = document.createElement("div");
    wrap.className = "lang-pick"; wrap.setAttribute("translate","no");
    wrap.innerHTML = '<button class="icon-btn lang-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="'+LABEL[lang]+' : '+NAMES[lang]+'" title="'+LABEL[lang]+'">'+FLAG[lang]+'</button>'+
      '<ul class="lang-menu" role="menu" hidden>'+LANGS.map(l=>'<li role="none"><button type="button" role="menuitemradio" aria-checked="'+(l===lang)+'" lang="'+l+'" data-lang="'+l+'">'+FLAG[l]+'<span>'+NAMES[l]+'</span></button></li>').join("")+'</ul>';
    if(anchor) anchor.parentNode.insertBefore(wrap, anchor);
    else { wrap.classList.add("lang-float"); document.body.appendChild(wrap); }
    const b = wrap.querySelector(".lang-btn"), menu = wrap.querySelector(".lang-menu");
    const set = o => { menu.hidden = !o; b.setAttribute("aria-expanded", String(o)); };
    b.addEventListener("click", e => { e.stopPropagation(); set(menu.hidden); if(!menu.hidden) menu.querySelector('[aria-checked="true"]').focus(); });
    menu.addEventListener("click", e => { const x = e.target.closest("[data-lang]"); if(!x) return; set(false); if(x.dataset.lang !== lang) setLang(x.dataset.lang); });
    document.addEventListener("click", e => { if(!wrap.contains(e.target)) set(false); });
    document.addEventListener("keydown", e => { if(e.key === "Escape" && !menu.hidden){ set(false); b.focus(); } });
  }

  let readyOk; const ready = new Promise(r => readyOk = r);
  window.I18N = {
    lang, loc: LOC[lang], langs: LANGS, names: NAMES, ready, t, set: setLang,
    add(d, r, p){ Object.assign(dict, d); if(r) rules = rules.concat(r); if(p) patterns = patterns.concat(p); cache.clear(); buildPhrases(); },
    missing(){ return [...miss.entries()].sort((a,b)=>b[1]-a[1]).map(x=>x[0]); },
    residue(){ return [...residue.keys()]; }
  };

  const onDom = f => document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", f) : f();
  onDom(picker);
  if(lang === "fr"){ readyOk(); return; }

  // Masque la page le temps de charger le dictionnaire (2,5 s au plus), pour éviter le mélange des langues.
  const st = document.createElement("style");
  st.textContent = "html.i18n-wait body{visibility:hidden}";
  document.head.appendChild(st);
  root.classList.add("i18n-wait");
  const show = () => root.classList.remove("i18n-wait");
  const guard = setTimeout(show, 2500);
  const s = document.createElement("script");
  const base = (document.currentScript && document.currentScript.src) ? new URL("i18n/", document.currentScript.src).href : "/js/i18n/";
  s.src = base + lang + ".js?v=" + (DICT_V[lang] || "0");
  s.onload = () => onDom(() => { start(); clearTimeout(guard); show(); readyOk(); });
  s.onerror = () => { clearTimeout(guard); show(); readyOk(); };
  document.head.appendChild(s);
})();
