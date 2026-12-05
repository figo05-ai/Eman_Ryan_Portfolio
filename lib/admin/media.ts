import {
  CLOUDINARY_FOLDER,
  cloudinaryConfigured,
  getCloudinary,
} from "@/lib/cloudinary";

export type MediaResourceType = "image" | "raw";

export type MediaItem = {
  path: string;
  name: string;
  url: string;
  contentType: string;
  size: number;
  updatedAt: string | null;
  resourceType: MediaResourceType;
};

type CloudinaryResource = {
  public_id: string;
  secure_url: string;
  format?: string;
  bytes?: number;
  created_at?: string;
};

function contentTypeFor(resource: CloudinaryResource, type: MediaResourceType) {
  if (type === "raw") {
    return resource.format === "pdf"
      ? "application/pdf"
      : "application/octet-stream";
  }

  if (resource.format === "jpg") return "image/jpeg";
  if (resource.format === "svg") return "image/svg+xml";
  return `image/${resource.format ?? "png"}`;
}

function nameFor(resource: CloudinaryResource) {
  const base = resource.public_id.split("/").pop() ?? resource.public_id;
  if (base.includes(".") || !resource.format) return base;
  return `${base}.${resource.format}`;
}

function mapResource(
  resource: CloudinaryResource,
  resourceType: MediaResourceType,
): MediaItem {
  return {
    path: resource.public_id,
    name: nameFor(resource),
    url: resource.secure_url,
    contentType: contentTypeFor(resource, resourceType),
    size: resource.bytes ?? 0,
    updatedAt: resource.created_at ?? null,
    resourceType,
  };
}

export async function listMedia(): Promise<{
  configured: boolean;
  items: MediaItem[];
}> {
  if (!cloudinaryConfigured) {
    return { configured: false, items: [] };
  }

  try {
    const cloudinary = getCloudinary();
    const [images, raw] = await Promise.all([
      cloudinary.api.resources({
        type: "upload",
        resource_type: "image",
        prefix: `${CLOUDINARY_FOLDER}/`,
        max_results: 100,
      }),
      cloudinary.api.resources({
        type: "upload",
        resource_type: "raw",
        prefix: `${CLOUDINARY_FOLDER}/`,
        max_results: 100,
      }),
    ]);

    const items = [
      ...(images.resources as CloudinaryResource[]).map((resource) =>
        mapResource(resource, "image"),
      ),
      ...(raw.resources as CloudinaryResource[]).map((resource) =>
        mapResource(resource, "raw"),
      ),
    ];

    items.sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""));
    return { configured: true, items };
  } catch (error) {
    console.error("[admin] Could not list Cloudinary media.", error);
    return { configured: true, items: [] };
  }
}

export async function deleteMedia(
  path: string,
  resourceType: MediaResourceType,
) {
  if (!path.startsWith(`${CLOUDINARY_FOLDER}/`)) {
    throw new Error("Only portfolio uploads can be deleted.");
  }

  if (resourceType !== "image" && resourceType !== "raw") {
    throw new Error("Invalid media resource type.");
  }

  const cloudinary = getCloudinary();
  await cloudinary.uploader.destroy(path, {
    resource_type: resourceType,
    invalidate: true,
  });
}
