import {auth} from "./firebase-config.js";
import {onAuthStateChanged,getIdTokenResult} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
onAuthStateChanged(auth,async user=>{
 const area=document.getElementById("accountActions");if(!area)return;
 const bn=localStorage.getItem("tibyara-language")==="bn";
 if(!user){area.innerHTML='<a class="account-link" href="./login.html">'+(bn?"লগইন":"Sign in")+'</a><a class="account-link primary" href="./signup.html">'+(bn?"যোগ দিন":"Join TIBYARA")+'</a>';return;}
 area.innerHTML='<a class="account-link primary" href="./account.html">'+(bn?"আমার অ্যাকাউন্ট":"My Account")+'</a>';
 try{
  const token=await Promise.race([getIdTokenResult(user),new Promise((_,reject)=>setTimeout(()=>reject(new Error("Admin check timed out")),12000))]);
  if(token.claims.admin===true){
   const link=document.createElement("a");link.className="account-link primary";link.href="./admin.html";link.textContent=bn?"Admin প্যানেল":"Admin Panel";area.appendChild(link);
  }
 }catch(error){console.warn("TIBYARA admin menu check:",error);}
});