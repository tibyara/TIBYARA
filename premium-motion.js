/* TIBYARA refresh animation — brief, smooth and never blocks the page for long. */
(function(){
 "use strict";
 function show(){
  if(!document.body||document.getElementById("tibyara-loader"))return;
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const layer=document.createElement("div");
  layer.id="tibyara-loader";
  layer.className="tr-loader-overlay";
  layer.setAttribute("role","status");
  layer.setAttribute("aria-label","Loading TIBYARA");
  layer.innerHTML='<div class="tr-loader-scene"><div class="tr-loader-orbit"></div><div class="tr-loader-symbol" aria-hidden="true"><span>۞</span></div><div class="tr-loader-wordmark">TIBY<span>ARA</span></div><div class="tr-loader-tag">A WORLD OF ISLAMIC KNOWLEDGE</div><div class="tr-loader-progress"><i></i></div></div>';
  document.body.insertBefore(layer,document.body.firstChild);
  let closed=false;
  function dismiss(){
   if(closed)return;closed=true;
   layer.classList.add("is-hidden");
   window.setTimeout(()=>layer.remove(),500);
  }
  /* The overlay has a short fixed lifetime; slow external assets cannot trap the visitor. */
  window.setTimeout(dismiss,reduced?850:1450);
  window.setTimeout(dismiss,2600);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",show,{once:true});
 else show();
})();
