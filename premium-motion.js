/* TIBYARA signature loader — slow, deliberate and consistent on every page refresh. */
(function(){
 "use strict";
 function startLoader(){
  if(document.getElementById("tibyara-loader"))return;
  const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const started=performance.now();
  const loader=document.createElement("div");
  loader.id="tibyara-loader";
  loader.className="tp-loader-overlay";
  loader.setAttribute("role","status");
  loader.setAttribute("aria-label","Loading TIBYARA");
  loader.innerHTML='<div class="tp-loader-scene"><span class="tp-loader-petal p1"></span><span class="tp-loader-petal p2"></span><span class="tp-loader-petal p3"></span><span class="tp-loader-petal p4"></span><div class="tp-loader-orbit"></div><div class="tp-loader-seal" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><path d="M32 51C30 37 32 22 32 11" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M31 35C18 35 11 27 9 17c12 0 20 7 22 18ZM33 29c13 0 20-8 22-18-12 0-20 7-22 18Z" stroke="#e4d1a0" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 11c-5-5-3-9 0-9s5 4 0 9Z" fill="#d8c18c"/></svg></div><div class="tp-loader-name">TIBY<span>ARA</span></div><div class="tp-loader-tag">A WORLD OF ISLAMIC KNOWLEDGE</div><div class="tp-loader-line"></div><div class="tp-loader-caption">A moment of calm, a world of knowledge</div></div>';
  document.body.insertBefore(loader,document.body.firstChild);
  let closed=false;
  const dismiss=()=>{
   if(closed)return;
   closed=true;
   loader.classList.add("is-hidden");
   document.documentElement.classList.add("tp-loader-done");
   window.setTimeout(()=>loader.remove(),900);
  };
  const minimum=reduce?3000:4300;
  const finish=()=>{
   const remaining=Math.max(0,minimum-(performance.now()-started));
   window.setTimeout(dismiss,remaining);
  };
  if(document.readyState==="complete")finish();
  else window.addEventListener("load",finish,{once:true});
  /* Prevent a broken network request from leaving the screen covered forever. */
  window.setTimeout(dismiss,8500);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",startLoader,{once:true});
 else startLoader();
})();
