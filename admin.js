import { auth } from "./firebase-config.js";
import { onAuthStateChanged, getIdTokenResult, signOut } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const statusEl = document.getElementById("status");
const dashboard = document.getElementById("dashboard");
const emailEl = document.getElementById("adminEmail");
const logoutBtn = document.getElementById("logoutBtn");

function showStatus(message, kind = "info") {
  statusEl.textContent = message;
  statusEl.className = "status " + kind;
  statusEl.hidden = false;
  dashboard.hidden = true;
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    showStatus("Please sign in with your TIBYARA account to continue.");
    setTimeout(() => { location.replace("./login.html?next=admin"); }, 900);
    return;
  }

  try {
    const token = await getIdTokenResult(user, true);
    if (token.claims.admin !== true) {
      showStatus("Access denied. This account does not have administrator permission.", "error");
      logoutBtn.hidden = false;
      return;
    }

    statusEl.hidden = true;
    dashboard.hidden = false;
    emailEl.textContent = user.email || "Admin account";
    logoutBtn.hidden = false;
  } catch (error) {
    console.error("TIBYARA admin authorization:", error);
    showStatus("Could not verify administrator permission. Please refresh and try again.", "error");
  }
});

logoutBtn.addEventListener("click", async () => {
  logoutBtn.disabled = true;
  try {
    await signOut(auth);
    location.replace("./index.html");
  } catch (error) {
    console.error("TIBYARA admin sign out:", error);
    logoutBtn.disabled = false;
    showStatus("Sign out failed. Please try again.", "error");
  }
});