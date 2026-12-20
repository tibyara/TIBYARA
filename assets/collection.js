(()=>{"use strict";
const KEY="tibyara-personal-collection-v1";
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{saved:[],liked:[],playlists:[]}}catch{return{saved:[],liked:[],playlists:[]}}};
const write=d=>localStorage.setItem(KEY,JSON.stringify(d));
const labels={waz_bn:"বাংলা ওয়াজ",nasheed_bn:"বাংলা নাশিদ",arabic_audio:"আরবি অডিও",arabic_video:"আরবি ভিডিও",quran:"কুরআন",dua:"দোয়া ও আয়াত",book:"ইসলামিক বই",other:"অন্যান্য"};
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function categoryFor(card){
 const path=location.pathname.toLowerCase();
 if(path.endsWith("lectures.html"))return "waz_bn";
 if(path.endsWith("nasheed.html")){const cat=window.activeCategory||new URLSearchParams(location.search).get("category")||"bn";const fmt=window.activeFormat||new URLSearchParams(location.search).get("format")||"video";return cat==="ar"?(fmt==="audio"?"arabic_audio":"arabic_video"):"nasheed_bn";}
 if(path.endsWith("quran.html"))return "quran";
 if(path.endsWith("dua.html"))return "dua";
 if(path.endsWith("books.html"))return "book";
 return "other";
}
function getItem(card){
 const cat=categoryFor(card),title=card.querySelector("h3")?.innerText?.trim()||card.querySelector(".nasheed-title")?.innerText?.trim()||"সংরক্ষিত কনটেন্ট";
 const artist=card.querySelector(".lecture-speaker,.artist-credit,.book-author")?.innerText?.trim()||"";
 let url="",kind="page";
 if(cat==="waz_bn"){url=card.querySelector("[data-lecture-player]")?.dataset.lecturePlayer||"";kind=/youtube|\.mp4|\.webm/i.test(url)?"video":"audio";}
 else if(cat==="nasheed_bn"||cat==="arabic_audio"||cat==="arabic_video"){
  const id=card.dataset.nasheedId;const item=(window.nasheeds?.[window.activeCategory]||[]).find(x=>String(x.id)===String(id));
  if(item){url=cat==="arabic_audio"||cat==="nasheed_bn"?(item.audio||""):(item.videoFile||("https://www.youtube-nocookie.com/embed/"+item.video));kind=cat.endsWith("audio")?"audio":"video";}
 }else if(cat==="book"){url=card.querySelector("a[href]")?.getAttribute("href")||"books.html";}
 else if(cat==="quran"){url=location.href;kind="reading";}
 else if(cat==="dua"){url=location.href;kind="reading";}
 const id=cat+":"+encodeURIComponent(title.toLocaleLowerCase())+":"+encodeURIComponent(url||location.pathname);
 return {id,title,artist,category:cat,kind,url,source:location.pathname,addedAt:Date.now()};
}
function has(list,id){return list.some(x=>x.id===id)}
function actionButtons(card){
 if(card.querySelector(".tc-actions"))return;
 const item=getItem(card),wrap=document.createElement("div");wrap.className="tc-actions";
 const d=read(),saved=has(d.saved,item.id),liked=has(d.liked,item.id);
 wrap.innerHTML='<button type="button" data-tc="save" aria-pressed="'+saved+'">'+(saved?"✓ সংরক্ষিত":"＋ সেভ")+'</button><button type="button" data-tc="like" aria-pressed="'+liked+'">'+(liked?"♥ লাইকড":"♡ লাইক")+'</button>';
 card.appendChild(wrap);
}
function decorate(){
 document.querySelectorAll(".lecture-card,.nasheed-list-card,.book-card,.verse-card,.entry-card").forEach(actionButtons);
}
function addCss(){if(document.getElementById("tc-style"))return;const s=document.createElement("style");s.id="tc-style";s.textContent='.tc-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:13px}.tc-actions button{border:1px solid var(--border,#e5ebe5);border-radius:10px;padding:8px 12px;background:var(--soft,#e9f0e9);color:var(--primary,#205b43);font-size:12px;font-weight:700;cursor:pointer}.tc-actions button[aria-pressed=true]{background:var(--primary,#205b43);color:#fff;border-color:var(--primary,#205b43)}.tc-actions button:hover{border-color:var(--gold,#c4a66b)}';document.head.appendChild(s)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-tc]");if(!b)return;const card=b.closest(".lecture-card,.nasheed-list-card,.book-card,.verse-card,.entry-card");if(!card)return;const item=getItem(card),d=read(),field=b.dataset.tc==="like"?"liked":"saved",i=d[field].findIndex(x=>x.id===item.id);if(i>=0)d[field].splice(i,1);else d[field].unshift(item);write(d);b.setAttribute("aria-pressed",String(i<0));b.textContent=field==="saved"?(i<0?"✓ সংরক্ষিত":"＋ সেভ"):(i<0?"♥ লাইকড":"♡ লাইক")});
window.TIBYARACollection={read,write,labels,refresh:decorate};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>{addCss();decorate()});else{addCss();decorate()}
new MutationObserver(()=>decorate()).observe(document.documentElement,{childList:true,subtree:true});
})();