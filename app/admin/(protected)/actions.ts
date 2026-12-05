"use server";

import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/admin/auth";
import {
  getAdminCollection,
  type AdminCollectionName,
} from "@/lib/admin/collections";
import {
  deleteAdminDocument,
  deleteAdminMessage,
  getAdminDocument,
  saveAdminDocument,
  updateAdminMessageStatus,
} from "@/lib/admin/data";
import { deleteMedia } from "@/lib/admin/media";

type ActionResult = {
  ok: boolean;
  error?: string;
  id?: string;
};

type SaveInput = {
  collection: string;
  id: string;
  json: string;
  isNew: boolean;
};

const idPattern = /^[a-z0-9][a-z0-9-]{1,119}$/;

function revalidateSite() {
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
}

function parseIssues(error: {
  issues: { path: (string | number | symbol)[]; message: string }[];
}) {
  return error.issues
    .map(
      (issue) =>
        `${issue.path.map(String).join(".") || "root"}: ${issue.message}`,
    )
    .join("\n");
}

export async function saveContentAction(
  input: SaveInput,
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session) return { ok: false, error: "Unauthorized." };

  const config = getAdminCollection(input.collection);
  if (!config) return { ok: false, error: "Unknown collection." };

  const id = input.id.trim();
  if (!idPattern.test(id)) {
    return {
      ok: false,
      error:
        "The document ID must be 2–120 lowercase letters, numbers, or hyphens.",
    };
  }

  if (input.json.length > 300_000) {
    return { ok: false, error: "The document is too large." };
  }

  let raw: unknown;
  try {
    raw = JSON.parse(input.json);
  } catch (error) {
    return {
      ok: false,
      error: `Invalid JSON: ${
        error instanceof Error ? error.message : "unknown parse error"
      }`,
    };
  }

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "The document must be a JSON object." };
  }

  const data = { ...(raw as Record<string, unknown>) };

  if (config.idMode === "slug") {
    data.slug = id;
  } else if (config.idMode === "id") {
    data.id = id;
  } else if (config.idMode === "fixed") {
    if (id !== config.fixedId) {
      return {
        ok: false,
        error: `This document must use the ID "${config.fixedId}".`,
      };
    }
  }

  const parsed = config.schema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, error: parseIssues(parsed.error) };
  }

  if (input.collection === "certifications") {
    const certification = parsed.data as {
      status?: string;
      publishApproved?: boolean;
    };
    if (
      certification.status === "pending" &&
      certification.publishApproved
    ) {
      return {
        ok: false,
        error:
          "A pending certification cannot be published. Add proof and set status to verified first.",
      };
    }
  }

  if (input.isNew) {
    const existing = await getAdminDocument(
      input.collection as AdminCollectionName,
      id,
    );
    if (existing) {
      return {
        ok: false,
        error: "A document with this ID already exists.",
      };
    }
  }

  const document = {
    ...(parsed.data as Record<string, unknown>),
    updatedAt: new Date().toISOString(),
    updatedBy: session.email ?? session.uid,
  };

  try {
    await saveAdminDocument(
      input.collection as AdminCollectionName,
      id,
      document,
    );
    revalidateSite();
    return { ok: true, id };
  } catch (error) {
    console.error("[admin] Save failed.", error);
    return {
      ok: false,
      error: "The document could not be saved. Check Firebase access.",
    };
  }
}

export async function deleteContentAction(input: {
  collection: string;
  id: string;
}): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session) return { ok: false, error: "Unauthorized." };

  const config = getAdminCollection(input.collection);
  if (!config) return { ok: false, error: "Unknown collection." };
  if (config.idMode === "fixed") {
    return {
      ok: false,
      error: "The site profile cannot be deleted. Edit it instead.",
    };
  }

  try {
    await deleteAdminDocument(
      input.collection as AdminCollectionName,
      input.id,
    );
    revalidateSite();
    return { ok: true };
  } catch (error) {
    console.error("[admin] Delete failed.", error);
    return { ok: false, error: "The document could not be deleted." };
  }
}

export async function togglePublishAction(input: {
  collection: string;
  id: string;
  publish: boolean;
}): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session) return { ok: false, error: "Unauthorized." };

  const config = getAdminCollection(input.collection);
  if (!config) return { ok: false, error: "Unknown collection." };
  if (!config.supportsPublish) {
    return {
      ok: false,
      error: "This collection does not use a publish flag.",
    };
  }

  try {
    const existing = await getAdminDocument(
      input.collection as AdminCollectionName,
      input.id,
    );
    if (!existing) {
      return { ok: false, error: "The document no longer exists." };
    }

    await saveAdminDocument(
      input.collection as AdminCollectionName,
      input.id,
      {
        ...existing,
        publishApproved: input.publish,
        updatedAt: new Date().toISOString(),
        updatedBy: session.email ?? session.uid,
      },
    );
    revalidateSite();
    return { ok: true };
  } catch (error) {
    console.error("[admin] Publish toggle failed.", error);
    return { ok: false, error: "The publish flag could not be updated." };
  }
}

export async function updateMessageStatusAction(input: {
  id: string;
  status: "new" | "read" | "replied";
}): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session) return { ok: false, error: "Unauthorized." };

  try {
    await updateAdminMessageStatus(input.id, input.status);
    return { ok: true };
  } catch (error) {
    console.error("[admin] Message status failed.", error);
    return { ok: false, error: "The message status could not be updated." };
  }
}

export async function deleteMessageAction(input: {
  id: string;
}): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session) return { ok: false, error: "Unauthorized." };

  try {
    await deleteAdminMessage(input.id);
    return { ok: true };
  } catch (error) {
    console.error("[admin] Message delete failed.", error);
    return { ok: false, error: "The message could not be deleted." };
  }
}

export async function deleteMediaAction(input: {
  path: string;
  resourceType: "image" | "raw";
}): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session) return { ok: false, error: "Unauthorized." };

  try {
    await deleteMedia(input.path, input.resourceType);
    return { ok: true };
  } catch (error) {
    console.error("[admin] Media delete failed.", error);
    return { ok: false, error: "The file could not be deleted." };
  }
}
