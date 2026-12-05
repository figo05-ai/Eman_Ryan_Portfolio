import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { contactRequestSchema } from "@/lib/content/schema";
import { getFirebaseAdmin } from "@/lib/firebase/admin";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

class RateLimitError extends Error {}

function hashIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  return createHash("sha256")
    .update(`${ip}:${process.env.RATE_LIMIT_SECRET ?? "portfolio"}`)
    .digest("hex");
}

async function enforceRateLimit(
  db: NonNullable<ReturnType<typeof getFirebaseAdmin>>["db"],
  key: string,
) {
  const reference = db.collection("rateLimits").doc(key);

  await db.runTransaction(async (transaction) => {
    const document = await transaction.get(reference);
    const now = Date.now();
    const data = document.data() as
      | { windowStart?: number; count?: number }
      | undefined;

    if (!data?.windowStart || now - data.windowStart > RATE_LIMIT_WINDOW_MS) {
      transaction.set(reference, { windowStart: now, count: 1 });
      return;
    }

    if ((data.count ?? 0) >= RATE_LIMIT_MAX) {
      throw new RateLimitError("Too many messages.");
    }

    transaction.update(reference, { count: (data.count ?? 0) + 1 });
  });
}

async function sendEmail(request: {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) return;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject: `Portfolio inquiry — ${request.inquiryType}`,
      text: [
        `Name: ${request.name}`,
        `Email: ${request.email}`,
        `Type: ${request.inquiryType}`,
        "",
        request.message,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    console.error("[contact] Email notification failed.", response.status);
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form fields and try again." },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot: return a quiet success to automated submissions.
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const admin = getFirebaseAdmin();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (!admin && !webhookUrl) {
    return NextResponse.json(
      {
        error:
          "Contact delivery is not configured yet. Please try again after the site owner connects Firebase or a contact endpoint.",
      },
      { status: 503 },
    );
  }

  const ipHash = hashIp(request);

  if (admin) {
    try {
      await enforceRateLimit(admin.db, ipHash);
    } catch (error) {
      if (error instanceof RateLimitError) {
        return NextResponse.json(
          { error: "Too many messages from this connection. Try again later." },
          { status: 429 },
        );
      }
      console.error("[contact] Rate-limit check failed.", error);
    }

    try {
      await admin.db.collection("messages").add({
        name: data.name,
        email: data.email,
        inquiryType: data.inquiryType,
        message: data.message,
        consent: true,
        status: "new",
        source: "portfolio",
        ipHash,
        createdAt: FieldValue.serverTimestamp(),
      });
    } catch (error) {
      console.error("[contact] Firestore write failed.", error);
      if (!webhookUrl) {
        return NextResponse.json(
          { error: "The message could not be stored right now. Please try again." },
          { status: 500 },
        );
      }
    }
  }

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          inquiryType: data.inquiryType,
          message: data.message,
          source: "portfolio",
        }),
      });

      if (!response.ok) {
        throw new Error(`Webhook returned ${response.status}.`);
      }
    } catch (error) {
      console.error("[contact] Webhook delivery failed.", error);
      if (!admin) {
        return NextResponse.json(
          { error: "The message could not be delivered right now. Please try again." },
          { status: 502 },
        );
      }
    }
  }

  await sendEmail(data).catch((error) => {
    console.error("[contact] Email notification failed.", error);
  });

  return NextResponse.json({ ok: true });
}
