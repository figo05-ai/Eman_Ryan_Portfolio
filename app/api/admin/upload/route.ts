import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import {
  CLOUDINARY_FOLDER,
  cloudinaryConfigured,
  getCloudinary,
} from "@/lib/cloudinary";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024;
const allowedTypes = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "application/pdf",
]);

type CloudinaryUploadResult = {
  public_id: string;
  secure_url: string;
  resource_type: string;
};

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  if (!cloudinaryConfigured) {
    return NextResponse.json(
      { error: "Cloudinary is not configured." },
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
      { error: "Allowed types: PNG, JPEG, WebP, SVG, and PDF." },
      { status: 415 },
    );
  }

  const resourceType = file.type === "application/pdf" ? "raw" : "image";
  const buffer = Buffer.from(await file.arrayBuffer());
  const cloudinary = getCloudinary();

  try {
    const result = await new Promise<CloudinaryUploadResult>(
      (resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: CLOUDINARY_FOLDER,
            resource_type: resourceType,
            use_filename: true,
            unique_filename: true,
            overwrite: false,
          },
          (error, uploaded) => {
            if (error || !uploaded) {
              reject(error ?? new Error("Cloudinary upload failed."));
              return;
            }
            resolve(uploaded as CloudinaryUploadResult);
          },
        );

        stream.end(buffer);
      },
    );

    return NextResponse.json({
      ok: true,
      path: result.public_id,
      resourceType,
      url: result.secure_url,
    });
  } catch (error) {
    console.error("[admin] Cloudinary upload failed.", error);
    return NextResponse.json(
      { error: "The file could not be uploaded to Cloudinary." },
      { status: 500 },
    );
  }
}
