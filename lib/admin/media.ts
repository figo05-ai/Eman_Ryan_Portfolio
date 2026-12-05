import { getFirebaseAdmin } from "@/lib/firebase/admin";

export type MediaItem = {
  path: string;
  name: string;
  url: string;
  contentType: string;
  size: number;
  updatedAt: string | null;
};

function buildDownloadUrl(bucket: string, path: string, token?: string) {
  const encoded = encodeURIComponent(path);
  const emulator =
    process.env.FIREBASE_STORAGE_EMULATOR_HOST ??
    process.env.STORAGE_EMULATOR_HOST;
  const host = emulator
    ? emulator.startsWith("http")
      ? emulator
      : `http://${emulator}`
    : "https://firebasestorage.googleapis.com";
  const base = `${host}/v0/b/${bucket}/o/${encoded}?alt=media`;
  return token ? `${base}&token=${token}` : base;
}

function getBucket() {
  const admin = getFirebaseAdmin();
  if (!admin) throw new Error("Firebase Admin is not configured.");
  return process.env.FIREBASE_STORAGE_BUCKET
    ? admin.storage.bucket(process.env.FIREBASE_STORAGE_BUCKET)
    : admin.storage.bucket();
}

export async function listMedia(): Promise<{
  configured: boolean;
  items: MediaItem[];
}> {
  const admin = getFirebaseAdmin();
  if (!admin) return { configured: false, items: [] };

  try {
    const bucket = getBucket();
    const [files] = await bucket.getFiles({
      prefix: "public/uploads/",
      maxResults: 200,
    });

    const items = await Promise.all(
      files.map(async (file) => {
        const [metadata] = await file.getMetadata();
        const tokens = metadata.metadata?.firebaseStorageDownloadTokens;
        const token =
          typeof tokens === "string" ? tokens.split(",")[0] : undefined;

        return {
          path: file.name,
          name: file.name.split("/").pop() ?? file.name,
          url: buildDownloadUrl(bucket.name, file.name, token),
          contentType: metadata.contentType ?? "application/octet-stream",
          size: Number(metadata.size ?? 0),
          updatedAt: metadata.updated ?? null,
        };
      }),
    );

    items.sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""));

    return { configured: true, items };
  } catch (error) {
    console.error("[admin] Could not list media.", error);
    return { configured: true, items: [] };
  }
}

export async function deleteMedia(path: string) {
  if (!path.startsWith("public/uploads/")) {
    throw new Error("Only files under public/uploads can be deleted.");
  }

  const admin = getFirebaseAdmin();
  if (!admin) throw new Error("Firebase Admin is not configured.");

  await getBucket().file(path).delete();
}
