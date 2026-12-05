import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import { getFirebaseAdmin } from "@/lib/firebase/admin";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024;
const allowedTypes = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "application/pdf",
]);

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const admin = getFirebaseAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured." },
      { status: 503 },
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "A file is required." }, { status: 400 });
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "The file must be 8 MB or smaller." },
      { status: 413 },
    );
  }

  if (!allowedTypes.has(file.type)) {
    return NextResponse.json(
      {
        error:
          "Allowed types: PNG, JPEG, WebP, SVG, and PDF.",
      },
      { status: 415 },
    );
  }

  const safeName =
    file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-120) || "upload";
  const path = `public/uploads/${Date.now()}-${safeName}`;
  const token = randomUUID();
  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    const bucket = process.env.FIREBASE_STORAGE_BUCKET
      ? admin.storage.bucket(process.env.FIREBASE_STORAGE_BUCKET)
      : admin.storage.bucket();

    await bucket.file(path).save(buffer, {
      contentType: file.type,
      metadata: {
        metadata: {
          firebaseStorageDownloadTokens: token,
        },
      },
    });

    const emulator =
      process.env.FIREBASE_STORAGE_EMULATOR_HOST ??
      process.env.STORAGE_EMULATOR_HOST;
    const host = emulator
      ? emulator.startsWith("http")
        ? emulator
        : `http://${emulator}`
      : "https://firebasestorage.googleapis.com";
    const url = `${host}/v0/b/${bucket.name}/o/${encodeURIComponent(path)}?alt=media&token=${token}`;

    return NextResponse.json({ ok: true, path, url });
  } catch (error) {
    console.error("[admin] Upload failed.", error);
    return NextResponse.json(
      { error: "The file could not be uploaded." },
      { status: 500 },
    );
  }
}
