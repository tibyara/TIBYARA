/* TIBYARA minimal motion: keep only the wordmark entrance and gentle section reveals. */
(function(){
 "use strict";
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const loader=document.getElementById("tibyara-loader");
 if(loader){
  let closed=false;
  const dismiss=()=>{if(closed)return;closed=true;window.setTimeout(()=>loader.classList.add("is-hidden"),reduced?0:350)};
  if(document.readyState==="complete")dismiss();
  else window.addEventListener("load",dismiss,{once:true});
  window.setTimeout(dismiss,3500);
 }
 if(reduced)return;
 document.documentElement.classList.add("tp-motion");
 const nodes=Array.from(document.querySelectorAll("main section,.category,.feature,.feature-panel,.feature-mini,.panel,.book-card,.lecture-card,.category-card,.section-card,.about-intro,.about-value,.library,.workspace,.auth-card,.content-card,.tool,.reader,.surah-list,.profile-card,.settings-card")).filter(el=>!el.closest("#tibyara-loader"));
 if(!("IntersectionObserver" in window)){nodes.forEach(el=>el.classList.add("tp-visible"));return}
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("tp-visible");io.unobserve(entry.target)}}),{threshold:.08,rootMargin:"0px 0px -28px 0px"});
 nodes.forEach((el,i)=>{el.classList.add("tp-reveal");if(i%4)el.classList.add("tp-delay-"+(i%4));io.observe(el)});
})();