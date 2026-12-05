import "dotenv/config";
import { config as loadEnv } from "dotenv";
import { readFile } from "node:fs/promises";
import { JWT } from "google-auth-library";

loadEnv({ path: ".env.local" });
loadEnv({ path: ".env" });

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
const storageBucket =
  process.env.FIREBASE_STORAGE_BUCKET ?? `${projectId}.appspot.com`;

if (!projectId || !clientEmail || !privateKey) {
  console.error(
    "Firebase Admin credentials are required: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY.",
  );
  process.exit(1);
}

const jwt = new JWT({
  email: clientEmail,
  key: privateKey,
  scopes: ["https://www.googleapis.com/auth/cloud-platform"],
});

const baseUrl = `https://firebaserules.googleapis.com/v1/projects/${projectId}`;

async function accessToken() {
  const token = await jwt.getAccessToken();
  if (!token.token) throw new Error("Could not obtain an access token.");
  return token.token;
}

async function createRuleset(name: string, content: string) {
  const token = await accessToken();
  const response = await fetch(`${baseUrl}/rulesets`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      source: {
        files: [{ name, content }],
      },
    }),
  });

  const payload = (await response.json().catch(() => null)) as
    | { name?: string; error?: { message?: string } }
    | null;

  if (!response.ok || !payload?.name) {
    throw new Error(
      `Ruleset creation failed (${response.status}): ${
        payload?.error?.message ?? "unknown error"
      }`,
    );
  }

  return payload.name;
}

async function updateRelease(releaseName: string, rulesetName: string) {
  const token = await accessToken();
  const url = `${baseUrl}/releases/${releaseName}`;
  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      release: {
        name: `projects/${projectId}/releases/${releaseName}`,
        rulesetName,
      },
    }),
  });

  const payload = (await response.json().catch(() => null)) as
    | { error?: { message?: string } }
    | null;

  if (!response.ok) {
    throw new Error(
      `Release update failed (${response.status}): ${
        payload?.error?.message ?? "unknown error"
      }`,
    );
  }
}

async function getRelease(releaseName: string) {
  const token = await accessToken();
  const url = `${baseUrl}/releases/${releaseName}`;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.status;
}

async function main() {
  const firestoreRules = await readFile("firestore.rules", "utf8");
  const firestoreRuleset = await createRuleset(
    "firestore.rules",
    firestoreRules,
  );
  await updateRelease("cloud.firestore", firestoreRuleset);
  console.log("Firestore rules deployed.");

  const storageRelease = `firebase.storage/${storageBucket}`;
  const status = await getRelease(storageRelease);

  if (status === 404 || status === 400) {
    console.log(
      `Storage rules are not initialized for ${storageBucket}. Enable Storage in Firebase Console, then either run this script again or paste storage.rules in the Storage Rules tab.`,
    );
    return;
  }

  if (status !== 200) {
    throw new Error(`Could not read the Storage rules release (${status}).`);
  }

  const storageRules = await readFile("storage.rules", "utf8");
  const storageRuleset = await createRuleset("storage.rules", storageRules);
  await updateRelease(storageRelease, storageRuleset);
  console.log("Storage rules deployed.");
}

main().catch((error) => {
  console.error("Rules deployment failed.", error);
  process.exit(1);
});
