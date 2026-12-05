"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Combobox } from "@/components/ui/Combobox";

type FormValues = {
  name: string;
  email: string;
  inquiryType: "client" | "job" | "collaboration" | "other";
  message: string;
  consent: boolean;
  website: string;
};

type FieldErrors = Partial<
  Record<"name" | "email" | "message" | "consent", string>
>;

const initialValues: FormValues = {
  name: "",
  email: "",
  inquiryType: "client",
  message: "",
  consent: false,
  website: "",
};

const inputClasses =
  "min-h-11 w-full rounded-xl border border-mist bg-white/80 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20";

export function ContactForm({
  deliveryConfigured,
}: {
  deliveryConfigured: boolean;
}) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    if (key in errors) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
    if (status === "error") setStatus("idle");
  }

  function validate() {
    const nextErrors: FieldErrors = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 20) {
      nextErrors.message = "Please add at least 20 characters of context.";
    }
    if (!values.consent) {
      nextErrors.consent = "Please confirm that you want a reply.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      const firstId =
        nextErrors.name
          ? "contact-name"
          : nextErrors.email
            ? "contact-email"
            : nextErrors.message
              ? "contact-message"
              : "contact-consent";
      document.getElementById(firstId)?.focus();
      return false;
    }

    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!deliveryConfigured || status === "sending") return;
    if (!validate()) return;

    setStatus("sending");
    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok) {
        setServerError(
          response.status === 429
            ? "Too many messages from this connection. Please try again later."
            : payload?.error ??
                "The message could not be sent right now. Please try again.",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      setValues(initialValues);
      setErrors({});
    } catch {
      setServerError(
        "The message could not be sent right now. Please check the connection and try again.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-[26px] border border-brand/20 bg-white/75 p-6 md:p-8"
        aria-live="polite"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-iris-soft text-brand">
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-ink">
          Message received.
        </h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate">
          It has been stored for review. No newsletter, no automated sequence.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-mist bg-white/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand/30"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[26px] border border-mist bg-white/70 p-5 md:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink">
            Send a message
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-slate">
            A short, specific note is more useful than a long pitch.
          </p>
        </div>
        <span className="rounded-full border border-mist bg-ivory px-2.5 py-1 text-[0.65rem] font-medium text-slate">
          {deliveryConfigured ? "Connected" : "Preview"}
        </span>
      </div>

      {!deliveryConfigured ? (
        <div className="mt-5 rounded-2xl border border-coral/25 bg-coral/10 px-4 py-3 text-sm leading-6 text-ink">
          <p className="font-semibold">The form is in preview mode.</p>
          <p className="mt-1 text-slate">
            Submission will be enabled once the contact inbox is connected. The
            direct channels are available in the meantime.
          </p>
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={inputClasses}
            placeholder="Your name"
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-xs text-danger">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className={inputClasses}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-xs text-danger">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-type"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
        >
          What is this about?
        </label>
        <Combobox
          id="contact-type"
          label="What is this about?"
          value={values.inquiryType}
          onChange={(next) =>
            update("inquiryType", next as FormValues["inquiryType"])
          }
          options={[
            { value: "client", label: "A client project" },
            { value: "job", label: "A role or hiring conversation" },
            { value: "collaboration", label: "A collaboration" },
            { value: "other", label: "Something else" },
          ]}
          buttonClassName={`${inputClasses} flex items-center justify-between gap-3 text-left`}
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : "contact-message-hint"
          }
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={`${inputClasses} resize-y`}
          placeholder="What needs to be reliable, and what is in the way?"
          maxLength={4000}
        />
        <p id="contact-message-hint" className="mt-1.5 text-xs text-slate">
          Include the constraint, the timeline, and any links that help.
        </p>
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-xs text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-3 text-sm leading-6 text-slate">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-required="true"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? "contact-consent-error" : undefined
            }
            className="mt-1 size-4 shrink-0 rounded border-mist text-brand focus:ring-brand"
          />
          <span>
            I agree to have this message stored so Eman can reply. No newsletter,
            no marketing list.
          </span>
        </label>
        {errors.consent ? (
          <p id="contact-consent-error" className="mt-1.5 text-xs text-danger">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-mist pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-5 text-slate">
          Messages are stored only to respond to your inquiry. No third-party
          tracking is included in this form.
        </p>
        <Button
          type="submit"
          disabled={!deliveryConfigured || status === "sending"}
          className="shrink-0"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden="true" />
              Send message
            </>
          )}
        </Button>
      </div>

      {status === "error" ? (
        <p
          className="mt-4 rounded-xl border border-coral/25 bg-coral/10 px-3.5 py-2.5 text-sm leading-6 text-ink"
          aria-live="polite"
        >
          {serverError}
        </p>
      ) : null}
    </form>
  );
}
