/* TIBYARA Signature Motion — accessible page intro + scroll reveals */
(function(){
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const logo='<div class="tp-loader-seal" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><path d="M10 18h44v6H35v27h-6V24H10z" fill="#F8F5E9"/><path d="M38 46c1-10 8-17 17-18-1 10-7 17-17 18Z" fill="#D7C18C"/><path d="M40 44c4-6 8-10 13-13" stroke="#315D45" stroke-width="2" stroke-linecap="round"/></svg></div>';
 const scene='<div class="tp-loader-scene"><div class="tp-loader-orbit"></div><i class="tp-loader-petal p1"></i><i class="tp-loader-petal p2"></i><i class="tp-loader-petal p3"></i><i class="tp-loader-petal p4"></i>'+logo+'<div class="tp-loader-name">TIBY<span>ARA</span></div><div class="tp-loader-tag">A World of Islamic Knowledge</div><div class="tp-loader-line"></div></div>';
 let loader=document.getElementById("tibyara-loader");
 if(!loader){loader=document.createElement("div");loader.className="tp-page-loader";loader.id="tp-page-loader";loader.setAttribute("role","status");loader.setAttribute("aria-label","Loading TIBYARA");document.body.prepend(loader)}
 loader.innerHTML=scene;
 document.documentElement.classList.add("tp-motion");
 document.body.classList.add("tp-page-enter");
 function dismiss(){window.setTimeout(()=>loader.classList.add("is-hidden"),reduced?0:850)}
 if(document.readyState==="complete")dismiss();else window.addEventListener("load",dismiss,{once:true});
 const selectors="main section,.hero,.hero-wallpaper,.category,.feature,.feature-panel,.feature-mini,.panel,.book-card,.lecture-card,.category-card,.section-card,.about-intro,.about-value,.library,.workspace,.auth-card,.content-card,.tool,.reader,.surah-list,.profile-card,.settings-card";
 const nodes=[...document.querySelectorAll(selectors)].filter(el=>!el.closest("#tibyara-loader,.tp-page-loader"));
 nodes.forEach((el,i)=>{el.classList.add("tp-reveal");if(i%4===1)el.classList.add("tp-delay-1");if(i%4===2)el.classList.add("tp-delay-2");if(i%4===3)el.classList.add("tp-delay-3")});
 if("IntersectionObserver"in window&&!reduced){
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("tp-visible");io.unobserve(entry.target)}}),{threshold:.09,rootMargin:"0px 0px -35px 0px"});
  nodes.forEach(el=>io.observe(el));
 }else nodes.forEach(el=>el.classList.add("tp-visible"));
 document.addEventListener("click",e=>{
  const a=e.target.closest("a[href]");
  if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute("download"))return;
  const href=a.getAttribute("href");
  if(!href||href.startsWith("#")||href.startsWith("mailto:")||href.startsWith("tel:")||href.startsWith("javascript:"))return;
  let url;try{url=new URL(href,location.href)}catch(_){return}
  if(url.origin!==location.origin||url.pathname===location.pathname&&url.search===location.search)return;
  e.preventDefault();loader.classList.remove("is-hidden");setTimeout(()=>location.href=url.href,220);
 });
})();