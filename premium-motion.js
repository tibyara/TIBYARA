/* TIBYARA minimal entrance: only the wordmark letters reveal. */
(function(){
 "use strict";
 const loader=document.getElementById("tibyara-loader");
 if(!loader)return;
 let closed=false;
 const dismiss=()=>{if(closed)return;closed=true;loader.classList.add("is-hidden");};
 if(document.readyState==="complete")window.setTimeout(dismiss,450);
 else window.addEventListener("load",()=>window.setTimeout(dismiss,450),{once:true});
 window.setTimeout(dismiss,2600);
})();
