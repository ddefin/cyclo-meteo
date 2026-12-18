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
