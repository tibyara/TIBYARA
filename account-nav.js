import {auth} from "./firebase-config.js";
import {onAuthStateChanged,getIdTokenResult} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

function addDisplayControls(area){
 const lang=document.createElement("button");
 lang.className="control display-toggle";
 lang.type="button";
 lang.id="languageBtn";
 lang.textContent="文";
 lang.setAttribute("aria-label","Change language");
 lang.title="বাংলা / English";
 lang.addEventListener("click",()=>{if(typeof window.toggleLanguage==="function")window.toggleLanguage();});
 const theme=document.createElement("button");
 theme.className="control display-toggle";
 theme.type="button";
 theme.id="themeBtn";
 theme.textContent=localStorage.getItem("tibyara-theme")==="dark"?"☀":"☾";
 theme.setAttribute("aria-label","Toggle light and dark mode");
 theme.title="Light / Dark";
 theme.addEventListener("click",()=>{if(typeof window.toggleTheme==="function")window.toggleTheme();});
 area.append(lang,theme);
}

onAuthStateChanged(auth,async user=>{
 const area=document.getElementById("accountActions");if(!area)return;
 const bn=localStorage.getItem("tibyara-language")==="bn";
 if(!user){
  area.innerHTML='<a class="account-link" href="./login.html">'+(bn?"লগইন":"Sign in")+'</a><a class="account-link primary" href="./signup.html">'+(bn?"যোগ দিন":"Join TIBYARA")+'</a>';
  addDisplayControls(area);
  return;
 }
 area.innerHTML='<a class="account-link primary" href="./account.html">'+(bn?"আমার অ্যাকাউন্ট":"My Account")+'</a>';
 addDisplayControls(area);
 try{
  const token=await Promise.race([getIdTokenResult(user),new Promise((_,reject)=>setTimeout(()=>reject(new Error("Admin check timed out")),12000))]);
  if(token.claims.admin===true){
   const link=document.createElement("a");link.className="account-link primary";link.href="./admin.html";link.textContent=bn?"Admin প্যানেল":"Admin Panel";area.insertBefore(link,area.querySelector(".display-toggle"));
  }
 }catch(error){console.warn("TIBYARA admin menu check:",error);}
});
