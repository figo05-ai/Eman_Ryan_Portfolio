import "dotenv/config";
import { config as loadEnv } from "dotenv";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

loadEnv({ path: ".env.local" });
loadEnv({ path: ".env" });

const email = process.argv[2] ?? process.env.ADMIN_EMAIL;
const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!email) {
  console.error("Usage: npm run grant:admin -- admin@example.com");
  process.exit(1);
}

if (!projectId || !clientEmail || !privateKey) {
  console.error(
    "Firebase Admin credentials are required. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY.",
  );
  process.exit(1);
}

const app =
  getApps().find((existing) => existing.name === "portfolio-admin-grant") ??
  initializeApp(
    {
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
      projectId,
    },
    "portfolio-admin-grant",
  );

const auth = getAuth(app);

async function main() {
  const user = await auth.getUserByEmail(email);
  const claims = user.customClaims ?? {};
  await auth.setCustomUserClaims(user.uid, {
    ...claims,
    admin: true,
  });
  console.log(`Granted admin: true to ${email} (${user.uid}).`);
  console.log("The user must sign in again to receive the updated claim.");
}

main().catch((error) => {
  console.error("Could not grant admin access.", error);
  process.exit(1);
});
