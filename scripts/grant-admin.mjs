import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const email = process.argv[2]?.trim().toLowerCase();
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("Usage: node scripts/grant-admin.mjs admin@example.com");
  process.exit(1);
}

initializeApp({ credential: applicationDefault() });
const adminAuth = getAuth();

try {
  const user = await adminAuth.getUserByEmail(email);
  await adminAuth.setCustomUserClaims(user.uid, {
    ...(user.customClaims || {}),
    admin: true
  });
  console.log(`Admin permission granted to ${email}.`);
  console.log("The user must sign out and sign in again before the dashboard recognizes the new claim.");
} catch (error) {
  console.error("Could not grant admin permission:", error.message);
  process.exitCode = 1;
}