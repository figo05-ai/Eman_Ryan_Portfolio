import { getFirebaseAdmin } from "@/lib/firebase/admin";
import {
  adminCollections,
  getCollectionTitle,
  type AdminCollectionName,
} from "@/lib/admin/collections";

export type AdminDocumentSummary = {
  id: string;
  title: string;
  publishApproved: boolean | null;
  order: number | null;
  updatedAt: string | null;
};

export type AdminCollectionResult = {
  configured: boolean;
  documents: AdminDocumentSummary[];
};

function toIso(value: unknown) {
  if (!value) return null;
  if (typeof value === "string") return value;
  if (typeof value === "object" && "toDate" in value) {
    try {
      return (value as { toDate: () => Date }).toDate().toISOString();
    } catch {
      return null;
    }
  }
  return null;
}

function summarize(
  collection: AdminCollectionName,
  id: string,
  data: Record<string, unknown>,
): AdminDocumentSummary {
  return {
    id,
    title: getCollectionTitle(collection, data),
    publishApproved:
      typeof data.publishApproved === "boolean"
        ? data.publishApproved
        : null,
    order: typeof data.order === "number" ? data.order : null,
    updatedAt: toIso(data.updatedAt),
  };
}

export async function listAdminDocuments(
  collection: AdminCollectionName,
): Promise<AdminCollectionResult> {
  const admin = getFirebaseAdmin();
  if (!admin) return { configured: false, documents: [] };

  if (collection === "site") {
    const document = await admin.db.collection("site").doc("profile").get();
    return {
      configured: true,
      documents: document.exists
        ? [
            {
              id: "profile",
              title: getCollectionTitle(
                "site",
                document.data() as Record<string, unknown>,
              ),
              publishApproved: null,
              order: null,
              updatedAt: toIso(
                (document.data() as Record<string, unknown>).updatedAt,
              ),
            },
          ]
        : [],
    };
  }

  const snapshot = await admin.db.collection(collection).get();
  const documents = snapshot.docs.map((document) =>
    summarize(
      collection,
      document.id,
      document.data() as Record<string, unknown>,
    ),
  );

  documents.sort((a, b) => {
    if (a.order !== null && b.order !== null) return a.order - b.order;
    if (a.order !== null) return -1;
    if (b.order !== null) return 1;
    return a.title.localeCompare(b.title);
  });

  return { configured: true, documents };
}

export async function getAdminDocument(
  collection: AdminCollectionName,
  id: string,
): Promise<Record<string, unknown> | null> {
  const admin = getFirebaseAdmin();
  if (!admin) return null;

  const documentId =
    adminCollections[collection].idMode === "fixed"
      ? adminCollections[collection].fixedId ?? id
      : id;

  const document = await admin.db
    .collection(collection)
    .doc(documentId)
    .get();

  if (!document.exists) return null;
  return document.data() as Record<string, unknown>;
}

export async function saveAdminDocument(
  collection: AdminCollectionName,
  id: string,
  data: Record<string, unknown>,
) {
  const admin = getFirebaseAdmin();
  if (!admin) throw new Error("Firebase Admin is not configured.");

  const documentId =
    adminCollections[collection].idMode === "fixed"
      ? adminCollections[collection].fixedId ?? id
      : id;

  await admin.db.collection(collection).doc(documentId).set(data);
  return documentId;
}

export async function deleteAdminDocument(
  collection: AdminCollectionName,
  id: string,
) {
  const admin = getFirebaseAdmin();
  if (!admin) throw new Error("Firebase Admin is not configured.");

  if (collection === "site") {
    throw new Error("The site profile cannot be deleted.");
  }

  await admin.db.collection(collection).doc(id).delete();
}

export async function getAdminCounts() {
  const admin = getFirebaseAdmin();
  if (!admin) {
    return {
      configured: false,
      counts: {} as Record<string, number>,
      messages: 0,
    };
  }

  const collectionNames = Object.keys(adminCollections) as AdminCollectionName[];
  const entries = await Promise.all(
    collectionNames.map(async (collection) => {
      if (collection === "site") {
        const document = await admin.db
          .collection("site")
          .doc("profile")
          .get();
        return [collection, document.exists ? 1 : 0] as const;
      }

      const snapshot = await admin.db.collection(collection).count().get();
      return [collection, snapshot.data().count] as const;
    }),
  );

  const messages = await admin.db.collection("messages").count().get();

  return {
    configured: true,
    counts: Object.fromEntries(entries) as Record<string, number>,
    messages: messages.data().count,
  };
}

export type AdminMessage = {
  id: string;
  name: string;
  email: string;
  inquiryType: string;
  message: string;
  status: string;
  createdAt: string | null;
};

export async function listAdminMessages(): Promise<{
  configured: boolean;
  messages: AdminMessage[];
}> {
  const admin = getFirebaseAdmin();
  if (!admin) return { configured: false, messages: [] };

  try {
    const snapshot = await admin.db
      .collection("messages")
      .orderBy("createdAt", "desc")
      .limit(100)
      .get();

    return {
      configured: true,
      messages: snapshot.docs.map((document) => {
        const data = document.data() as Record<string, unknown>;
        return {
          id: document.id,
          name: typeof data.name === "string" ? data.name : "Unknown",
          email: typeof data.email === "string" ? data.email : "",
          inquiryType:
            typeof data.inquiryType === "string"
              ? data.inquiryType
              : "other",
          message: typeof data.message === "string" ? data.message : "",
          status: typeof data.status === "string" ? data.status : "new",
          createdAt: toIso(data.createdAt),
        };
      }),
    };
  } catch (error) {
    console.error("[admin] Could not read messages.", error);
    return { configured: true, messages: [] };
  }
}

export async function deleteAdminMessage(id: string) {
  const admin = getFirebaseAdmin();
  if (!admin) throw new Error("Firebase Admin is not configured.");
  await admin.db.collection("messages").doc(id).delete();
}

export async function updateAdminMessageStatus(id: string, status: string) {
  const admin = getFirebaseAdmin();
  if (!admin) throw new Error("Firebase Admin is not configured.");
  await admin.db.collection("messages").doc(id).update({ status });
}
