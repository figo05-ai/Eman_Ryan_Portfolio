import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { MessageActions } from "@/components/admin/MessageActions";
import { listAdminMessages } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Messages",
};

const typeLabels: Record<string, string> = {
  client: "Client project",
  job: "Role / hiring",
  collaboration: "Collaboration",
  other: "Other",
};

export default async function AdminMessagesPage() {
  const result = await listAdminMessages();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Inbox"
        title="Contact messages."
        intro="Messages are written by the server route and stored in Firestore. Reply by email, mark a message as read or replied, or delete it."
      />

      {!result.configured ? (
        <div className="mt-6 rounded-2xl border border-coral/25 bg-coral/10 px-4 py-3 text-sm leading-6 text-ink">
          Firestore is not configured, so the inbox cannot load.
        </div>
      ) : null}

      {result.messages.length ? (
        <ul className="mt-6 space-y-3">
          {result.messages.map((message) => (
            <li
              key={message.id}
              className="rounded-[24px] border border-mist bg-white/65 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {message.name}
                  </p>
                  <p className="mt-1 text-xs text-slate">
                    {message.email || "No email"} ·{" "}
                    {typeLabels[message.inquiryType] ?? message.inquiryType}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[0.65rem] text-slate">
                  <span className="rounded-full border border-mist bg-ivory px-2.5 py-1">
                    {message.status}
                  </span>
                  <span>
                    {message.createdAt
                      ? new Date(message.createdAt).toLocaleString("en-GB")
                      : "No date"}
                  </span>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate">
                {message.message}
              </p>

              <div className="mt-4 border-t border-mist pt-3">
                <MessageActions
                  id={message.id}
                  email={message.email}
                  status={message.status}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-[24px] border border-dashed border-mist bg-white/50 px-6 py-14 text-center">
          <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink">
            No messages yet.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate">
            Once the contact form is connected to Firebase or a webhook,
            submissions will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
