import {
  cert,
  getApps,
  initializeApp,
  type App,
} from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";

type StorageClient = ReturnType<typeof getStorage>;

type FirebaseAdmin = {
  app: App;
  db: Firestore;
  storage: StorageClient;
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
  const isEmulator = Boolean(process.env.FIRESTORE_EMULATOR_HOST);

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
            }
          : { projectId },
        "portfolio-admin",
      );

    cached = {
      app,
      db: getFirestore(app),
      storage: getStorage(app),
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
