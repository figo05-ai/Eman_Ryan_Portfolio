import {
  cert,
  getApps,
  initializeApp,
  type App,
} from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";
import { getAuth, type Auth } from "firebase-admin/auth";

type StorageClient = ReturnType<typeof getStorage>;

type FirebaseAdmin = {
  app: App;
  db: Firestore;
  storage: StorageClient;
  auth: Auth;
};

let cached: FirebaseAdmin | null | undefined;

function getPrivateKey() {
  const key = process.env.FIREBASE_PRIVATE_KEY;
  if (!key) return null;
  return key.replace(/\\n/g, "\n").replace(/^"|"$/g, "");
}

export function isFirebaseConfigured() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      getPrivateKey(),
  );
}

export function getFirebaseAdmin(): FirebaseAdmin | null {
  if (cached !== undefined) return cached;

  const projectId = process.env.FIREBASE_PROJECT_ID ?? "eman-ryan-portfolio";
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = getPrivateKey();
  const hasCredentials = Boolean(clientEmail && privateKey);
  const isEmulator = Boolean(
    process.env.FIRESTORE_EMULATOR_HOST ||
      process.env.FIREBASE_AUTH_EMULATOR_HOST ||
      process.env.FIREBASE_STORAGE_EMULATOR_HOST ||
      process.env.STORAGE_EMULATOR_HOST,
  );
  const storageBucket =
    process.env.FIREBASE_STORAGE_BUCKET || `${projectId}.appspot.com`;

  if (!hasCredentials && !isEmulator) {
    cached = null;
    return cached;
  }

  try {
    const app =
      getApps().find((existing) => existing.name === "portfolio-admin") ??
      initializeApp(
        hasCredentials
          ? {
              credential: cert({
                projectId,
                clientEmail: clientEmail as string,
                privateKey: privateKey as string,
              }),
              projectId,
              storageBucket,
            }
          : { projectId, storageBucket },
        "portfolio-admin",
      );

    cached = {
      app,
      db: getFirestore(app),
      storage: getStorage(app),
      auth: getAuth(app),
    };
    return cached;
  } catch (error) {
    console.error("[firebase] Admin SDK initialization failed.", error);
    cached = null;
    return cached;
  }
}

export function isContactDeliveryConfigured() {
  return Boolean(
    process.env.CONTACT_WEBHOOK_URL ||
      process.env.FIREBASE_PROJECT_ID ||
      process.env.FIRESTORE_EMULATOR_HOST,
  );
}
