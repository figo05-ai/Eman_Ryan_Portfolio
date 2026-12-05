import "dotenv/config";
import { config as loadEnv } from "dotenv";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { certifications } from "@/content/certifications";
import { projects } from "@/content/projects";
import { siteProfile } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { stories } from "@/content/stories";

loadEnv({ path: ".env.local" });
loadEnv({ path: ".env" });

const projectId =
  process.env.FIREBASE_PROJECT_ID ?? process.env.GCLOUD_PROJECT ?? "eman-ryan-portfolio-dev";
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
const emulator = process.env.FIRESTORE_EMULATOR_HOST;

if (!emulator && (!clientEmail || !privateKey)) {
  console.error(
    "Firebase Admin credentials are required for seeding. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY, or run the Firestore emulator.",
  );
  process.exit(1);
}

const app =
  getApps().find((existing) => existing.name === "portfolio-seed") ??
  initializeApp(
    emulator
      ? { projectId }
      : {
          credential: cert({
            projectId,
            clientEmail: clientEmail as string,
            privateKey: privateKey as string,
          }),
          projectId,
        },
    "portfolio-seed",
  );

const db = getFirestore(app);
db.settings({ ignoreUndefinedProperties: true });

const batch = db.batch();
let writes = 0;

function setDocument(
  collection: string,
  id: string,
  data: Record<string, unknown>,
) {
  batch.set(db.collection(collection).doc(id), data, { merge: true });
  writes += 1;
}

setDocument("site", "profile", siteProfile as unknown as Record<string, unknown>);

for (const project of projects) {
  setDocument(
    "projects",
    project.slug,
    project as unknown as Record<string, unknown>,
  );
}

for (const certification of certifications) {
  setDocument(
    "certifications",
    certification.id,
    certification as unknown as Record<string, unknown>,
  );
}

for (const story of stories) {
  setDocument("stories", story.slug, story as unknown as Record<string, unknown>);
}

for (const group of skillGroups) {
  setDocument(
    "skillGroups",
    group.id,
    group as unknown as Record<string, unknown>,
  );
}

async function main() {
  await batch.commit();
  console.log(
    `Seeded ${writes} documents into ${projectId}${emulator ? ` via ${emulator}` : ""}.`,
  );
  console.log("Local content remains the source of truth until you set CONTENT_SOURCE=firestore.");
}

main().catch((error) => {
  console.error("Seed failed.", error);
  process.exit(1);
});
