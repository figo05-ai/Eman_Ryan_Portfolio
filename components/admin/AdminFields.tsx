"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Check, Loader2, Plus, Trash2, Upload } from "lucide-react";
import { buttonClasses, Button } from "@/components/ui/Button";
import { Combobox } from "@/components/ui/Combobox";
import { cn } from "@/lib/utils";

const inputClasses =
  "min-h-11 w-full rounded-xl border border-mist bg-white/80 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20";

export function AdminField({
  label,
  hint,
  error,
  children,
  className,
  htmlFor,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
  htmlFor?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
      >
        {label}
      </label>
      {children}
      {hint && !error ? (
        <p className="mt-1.5 text-[0.7rem] leading-5 text-slate">{hint}</p>
      ) : null}
      {error ? (
        <p className="mt-1.5 text-xs text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <AdminField label={label} hint={hint} htmlFor={id}>
      <input
        id={id}
        type={type}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={inputClasses}
      />
    </AdminField>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  hint,
  rows = 5,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  rows?: number;
}) {
  const id = useId();
  return (
    <AdminField label={label} hint={hint} htmlFor={id}>
      <textarea
        id={id}
        value={value}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={cn(inputClasses, "resize-y")}
      />
    </AdminField>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  hint?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <AdminField label={label} hint={hint} htmlFor={id}>
      <Combobox
        id={id}
        label={label}
        value={value}
        onChange={onChange}
        options={options}
        buttonClassName={cn(
          "flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-mist bg-white/80 px-3.5 py-2.5 text-sm text-ink transition-colors hover:border-brand/30 focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20",
        )}
      />
    </AdminField>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hint?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-mist bg-white/60 px-3.5 py-3 text-sm leading-6 text-slate transition-colors hover:border-brand/25 hover:bg-white/80">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-ivory",
          checked
            ? "border-brand bg-brand text-white"
            : "border-slate/35 bg-white text-transparent",
        )}
      >
        <Check className="size-3" strokeWidth={3} />
      </span>
      <span>
        <span className="block font-medium text-ink">{label}</span>
        {hint ? <span className="mt-0.5 block text-[0.7rem]">{hint}</span> : null}
      </span>
    </label>
  );
}

export function ListField({
  label,
  value,
  onChange,
  hint,
  rows = 4,
}: {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  hint?: string;
  rows?: number;
}) {
  const id = useId();
  return (
    <AdminField
      label={label}
      hint={hint ?? "One item per line."}
      htmlFor={id}
    >
      <textarea
        id={id}
        rows={rows}
        value={value.join("\n")}
        onChange={(event) =>
          onChange(
            event.target.value
              .split("\n")
              .map((line) => line.trim())
              .filter(Boolean),
          )
        }
        className={cn(inputClasses, "resize-y font-mono text-[0.78rem]")}
      />
    </AdminField>
  );
}

export function UploadField({
  label,
  value,
  onChange,
  accept = "image/png,image/jpeg,image/webp,image/svg+xml",
  preview = "image",
  hint,
}: {
  label: string;
  value: string | null | undefined;
  onChange: (value: string) => void;
  accept?: string;
  preview?: "image" | "file" | "none";
  hint?: string;
}) {
  const id = useId();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setPending(true);
    setError("");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const payload = (await response.json().catch(() => null)) as
        | { url?: string; error?: string }
        | null;
      if (!response.ok || !payload?.url) {
        setError(payload?.error ?? "Upload failed.");
        return;
      }
      onChange(payload.url);
    } catch {
      setError("Upload failed. Check the connection and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AdminField label={label} hint={hint} error={error} htmlFor={id}>
      <div className="space-y-2">
        {value ? (
          preview === "image" ? (
            <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden rounded-xl border border-mist bg-ivory">
              <Image
                src={value}
                alt=""
                fill
                unoptimized
                sizes="320px"
                className="object-cover"
              />
            </div>
          ) : (
            <a
              href={value}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-mist bg-white/70 px-3.5 text-xs font-semibold text-brand"
            >
              Open current file
            </a>
          )
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          <label
            htmlFor={id}
            className={buttonClasses({
              variant: "secondary",
              size: "sm",
              className: "cursor-pointer",
            })}
          >
            {pending ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="size-3.5" aria-hidden="true" />
            )}
            {pending ? "Uploading" : "Upload"}
          </label>
          <input
            id={id}
            type="file"
            accept={accept}
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void upload(file);
              event.target.value = "";
            }}
          />
          {value ? (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex min-h-11 items-center gap-1 rounded-full px-2.5 text-xs font-medium text-slate transition-colors hover:text-danger sm:min-h-9"
            >
              <Trash2 className="size-3" aria-hidden="true" />
              Remove
            </button>
          ) : null}
        </div>

        <input
          type="url"
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Or paste an https:// URL"
          className={inputClasses}
        />
      </div>
    </AdminField>
  );
}

export function SectionCard({
  id,
  title,
  description,
  children,
}: {
  id?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-[24px] border border-mist bg-white/65 p-5 md:p-6"
    >
      <h2 className="text-lg font-semibold tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {description ? (
        <p className="mt-1 text-sm leading-6 text-slate">{description}</p>
      ) : null}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

export function RowCard({
  children,
  onRemove,
  label,
}: {
  children: React.ReactNode;
  onRemove: () => void;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-mist bg-ivory/60 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
          {label}
        </p>
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex min-h-8 items-center gap-1 rounded-full px-2 text-xs font-medium text-slate transition-colors hover:text-danger"
        >
          <Trash2 className="size-3.5" aria-hidden="true" />
          Remove
        </button>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function AddButton({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={buttonClasses({
        variant: "secondary",
        size: "sm",
        className: "min-h-11 sm:min-h-10",
      })}
    >
      <Plus className="size-3.5" aria-hidden="true" />
      {label}
    </button>
  );
}

export function EditorActions({
  onSave,
  onDelete,
  pending,
  message,
  error,
  canDelete = true,
}: {
  onSave: () => void;
  onDelete?: () => void;
  pending: boolean;
  message: string;
  error: string;
  canDelete?: boolean;
}) {
  return (
    <div className="sticky bottom-4 z-20 rounded-2xl border border-mist bg-white/90 p-3 shadow-soft backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 text-xs leading-5" aria-live="polite">
          {error ? (
            <p
              className="max-h-24 overflow-auto whitespace-pre-wrap text-danger"
              role="alert"
            >
              {error}
            </p>
          ) : message ? (
            <p className="text-brand">{message}</p>
          ) : (
            <p className="text-slate">
              Changes are validated on the server before saving.
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {canDelete && onDelete ? (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onDelete}
              disabled={pending}
              className="min-h-11 sm:min-h-10"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              Delete
            </Button>
          ) : null}
          <Button
            type="button"
            size="sm"
            onClick={onSave}
            disabled={pending}
            className="min-h-11 sm:min-h-10"
          >
            {pending ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            ) : null}
            {pending ? "Saving" : "Save changes"}
          </Button>
        </div>
      </div>
    </div>
  );
}
