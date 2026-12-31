/* TIBYARA wordmark intro — slow, minimal, and never waits for network assets. */
(function(){
 "use strict";
 function show(){
  if(!document.body||document.getElementById("tibyara-loader"))return;
  const layer=document.createElement("div");
  layer.id="tibyara-loader";
  layer.className="tr-loader-overlay";
  layer.setAttribute("role","status");
  layer.setAttribute("aria-label","TIBYARA");
  layer.innerHTML='<div class="tr-loader-wordmark" aria-hidden="true">TIBYARA</div>';
  document.body.insertBefore(layer,document.body.firstChild);
  let dismissed=false;
  function dismiss(){
   if(dismissed)return;dismissed=true;
   layer.classList.add("is-hidden");
   window.setTimeout(()=>layer.remove(),700);
  }
  /* Let the wordmark finish its calm reveal; never wait for slow page resources. */
  window.setTimeout(dismiss,4100);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",show,{once:true});
 else show();
})();
