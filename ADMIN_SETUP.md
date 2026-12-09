# TIBYARA Admin Access Setup

The dashboard at `/admin.html` checks the Firebase Authentication custom claim `admin === true`. It does not trust a browser-side email comparison.

## One-time setup for the first administrator

1. In Firebase Console, open the TIBYARA project.
2. Confirm that the intended administrator has already created an account using the exact email address you want to authorize.
3. Open **Project settings → Service accounts** and generate a private key for the Firebase Admin SDK. Keep this JSON file private. Never upload it to GitHub, the website, or a public hosting service.
4. On a trusted computer with Node.js installed, download/clone this repository and install the Admin SDK in the project working directory:
   `npm install firebase-admin`
5. Set the environment variable `GOOGLE_APPLICATION_CREDENTIALS` to the full path of the downloaded service-account JSON file.
6. Run:
   `node scripts/grant-admin.mjs ADMIN_EMAIL_ADDRESS`
7. The administrator must sign out of TIBYARA and sign in again, then open `/admin.html`.

## Security notes

- Never expose the service-account JSON or its private key.
- Never commit service-account credentials to GitHub.
- Do not replace the custom-claim check with a client-side email check.
- Any future Firestore and Storage content writes must also be protected by server-side security rules that require the authenticated user's `admin` claim. Hiding the dashboard alone does not secure the data.
- Revoke access by running a trusted Admin SDK operation that removes the `admin` custom claim, preserving any other claims.
