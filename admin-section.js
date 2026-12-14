import { auth } from "./firebase-config.js";
import { onAuthStateChanged, getIdTokenResult, signOut } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
const sections={
 nasheed:{title:"Nasheed Management",bn:"নাশিদ ব্যবস্থাপনা",desc:"বাংলা ও আরবি নাশিদের অডিও, ভিডিও, শিল্পী ও তথ্য পরিচালনা।",features:[["Audio library","অডিও ফাইল যোগ, পরিবর্তন ও সাজানো"],["Video library","ভিডিও লিংক ও ফাইল পরিচালনা"],["Details & artist","নাশিদের নাম, শিল্পী ও বিবরণ সম্পাদনা"],["Publish status","প্রকাশ বা Draft হিসেবে রাখা"]]},
 books:{title:"Books Management",bn:"ইসলামিক বই ব্যবস্থাপনা",desc:"PDF বই, কভার, লেখক ও পাঠ-সংক্রান্ত তথ্য পরিচালনা।",features:[["PDF uploads","বইয়ের PDF ফাইল আপলোড"],["Book details","নাম, লেখক, বিভাগ ও বিবরণ"],["Cover images","বইয়ের কভার যোগ ও পরিবর্তন"],["Publish status","প্রকাশ বা Draft হিসেবে রাখা"]]},
 articles:{title:"Articles Management",bn:"প্রবন্ধ ব্যবস্থাপনা",desc:"ইসলামিক প্রবন্ধ লেখা, সম্পাদনা ও প্রকাশ।",features:[["Write articles","শিরোনাম ও প্রবন্ধের লেখা"],["Categories","বিভাগ ও বিষয় নির্ধারণ"],["Cover images","প্রবন্ধের ছবি যোগ"],["Publish status","Draft, Publish ও Update"]]},
 lectures:{title:"Lectures Management",bn:"লেকচার ব্যবস্থাপনা",desc:"বয়ান, আলোচনা ও লেকচারের তথ্য ও মিডিয়া পরিচালনা।",features:[["Lecture library","লেকচার যোগ ও তালিকা"],["Speaker details","বক্তার নাম ও পরিচিতি"],["Audio & video","মিডিয়া লিংক ও ফাইল"],["Publish status","প্রকাশ বা Draft হিসেবে রাখা"]]},
 videos:{title:"Videos Management",bn:"ভিডিও ব্যবস্থাপনা",desc:"ভিডিও কনটেন্ট, শিরোনাম, থাম্বনেইল ও প্রকাশনা পরিচালনা।",features:[["Video library","ভিডিও যোগ ও সাজানো"],["Thumbnails","ভিডিওর কভার ছবি"],["Descriptions","শিরোনাম ও বিবরণ"],["Publish status","প্রকাশ বা Draft হিসেবে রাখা"]]},
 dua:{title:"Dua & Ayah Management",bn:"দোয়া ও আয়াত ব্যবস্থাপনা",desc:"কুরআনের আয়াত, দোয়া, অনুবাদ ও রেফারেন্স পরিচালনা।",features:[["Arabic text","আরবি আয়াত ও দোয়ার লেখা"],["Bangla meaning","বাংলা অর্থ ও উচ্চারণ"],["References","সূরা, আয়াত ও উৎসের তথ্য"],["Publish status","প্রকাশ বা Draft হিসেবে রাখা"]]}
};
const key=new URLSearchParams(location.search).get("section");
const item=sections[key]||sections.nasheed;
document.title=item.title+" | TIBYARA";
document.getElementById("pageTitle").textContent=item.title;
document.getElementById("pageSubtitle").textContent=item.desc;
document.getElementById("sectionEyebrow").textContent=item.bn;
document.getElementById("sectionHeading").textContent=item.title;
document.getElementById("sectionDescription").textContent=item.desc;
document.getElementById("featureList").innerHTML=item.features.map(([a,b])=>'<div class="feature"><b>'+a+'</b><span>'+b+'</span></div>').join("");
const statusEl=document.getElementById("status"),workspace=document.getElementById("workspace"),logoutBtn=document.getElementById("logoutBtn");
function showStatus(message,kind="info"){statusEl.textContent=message;statusEl.className="status "+kind;statusEl.hidden=false;workspace.hidden=true;}
onAuthStateChanged(auth,async user=>{
 if(!user){showStatus("Admin access-এর জন্য TIBYARA account দিয়ে sign in করুন।");setTimeout(()=>location.replace("./login.html?next=admin"),900);return;}
 try{const token=await getIdTokenResult(user,true);if(token.claims.admin!==true){showStatus("এই account-এ administrator permission নেই।","error");logoutBtn.hidden=false;return;}
 statusEl.hidden=true;workspace.hidden=false;logoutBtn.hidden=false;
 }catch(error){console.error("TIBYARA admin authorization:",error);showStatus("Admin permission যাচাই করা যায়নি। আবার চেষ্টা করুন।","error");}
});
logoutBtn.addEventListener("click",async()=>{logoutBtn.disabled=true;try{await signOut(auth);location.replace("./index.html");}catch(error){console.error(error);logoutBtn.disabled=false;showStatus("Sign out করা যায়নি। আবার চেষ্টা করুন।","error");}});
