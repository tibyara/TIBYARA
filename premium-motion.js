/* TIBYARA shared motion system — one reliable intro, gentle reveals, no navigation hijacking */
(function(){
 "use strict";
 const reduced=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
 const loader=document.getElementById("tibyara-loader");
 if(loader){
  loader.setAttribute("role","status");
  loader.setAttribute("aria-label","Loading TIBYARA");
  if(!loader.querySelector(".tp-loader-scene")&&!loader.querySelector(".loader-inner")){
   loader.innerHTML='<div class="tp-loader-scene"><div class="tp-loader-orbit" aria-hidden="true"></div><i class="tp-loader-petal p1" aria-hidden="true"></i><i class="tp-loader-petal p2" aria-hidden="true"></i><i class="tp-loader-petal p3" aria-hidden="true"></i><i class="tp-loader-petal p4" aria-hidden="true"></i><div class="tp-loader-seal" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><path d="M10 18h44v6H35v27h-6V24H10z" fill="#F8F5E9"/><path d="M38 46c1-10 8-17 17-18-1 10-7 17-17 18Z" fill="#D7C18C"/><path d="M40 44c4-6 8-10 13-13" stroke="#315D45" stroke-width="2" stroke-linecap="round"/></svg></div><div class="tp-loader-name">TIBY<span>ARA</span></div><div class="tp-loader-tag">A World of Islamic Knowledge</div><div class="tp-loader-line" aria-hidden="true"></div></div>';
  }
  let closed=false;
  const dismiss=()=>{if(closed)return;closed=true;window.setTimeout(()=>loader.classList.add("is-hidden"),reduced?0:950)};
  if(document.readyState==="complete")dismiss();
  else window.addEventListener("load",dismiss,{once:true});
  window.setTimeout(dismiss,4500);
 }
 if(reduced)return;
 document.documentElement.classList.add("tp-motion");
 const selectors="main section,.hero,.hero-wallpaper,.category,.feature,.feature-panel,.feature-mini,.panel,.book-card,.lecture-card,.category-card,.section-card,.about-intro,.about-value,.library,.workspace,.auth-card,.content-card,.tool,.reader,.surah-list,.profile-card,.settings-card";
 const nodes=Array.from(document.querySelectorAll(selectors)).filter(el=>!el.closest("#tibyara-loader"));
 if(!("IntersectionObserver" in window)){nodes.forEach(el=>el.classList.add("tp-visible"));return}
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("tp-visible");io.unobserve(entry.target)}
 }),{threshold:.08,rootMargin:"0px 0px -28px 0px"});
 nodes.forEach((el,i)=>{el.classList.add("tp-reveal");if(i%4)el.classList.add("tp-delay-"+(i%4));io.observe(el)});
})();