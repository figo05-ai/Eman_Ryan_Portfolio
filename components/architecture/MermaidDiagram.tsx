"use client";

import { useEffect, useId, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { CopyButton } from "@/components/content/CopyButton";
import { cn } from "@/lib/utils";

export function MermaidDiagram({
  code,
  caption,
  notes,
  className,
}: {
  code: string;
  caption?: string;
  notes?: string[];
  className?: string;
}) {
  const rawId = useId();
  const renderId = `mermaid-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const [result, setResult] = useState<{
    code: string;
    svg?: string;
    error?: string;
  }>({ code: "" });

  useEffect(() => {
    let cancelled = false;

    import("mermaid")
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          themeVariables: {
            background: "#FAF9F6",
            primaryColor: "#EDE9FF",
            primaryTextColor: "#202747",
            primaryBorderColor: "#6D54C9",
            secondaryColor: "#EAF0FF",
            secondaryTextColor: "#202747",
            secondaryBorderColor: "#4355BA",
            tertiaryColor: "#FFFFFF",
            tertiaryTextColor: "#202747",
            lineColor: "#4355BA",
            textColor: "#202747",
            fontSize: "14px",
            fontFamily: "Inter, system-ui, sans-serif",
          },
          flowchart: {
            curve: "basis",
            padding: 14,
            nodeSpacing: 34,
            rankSpacing: 44,
          },
        });

        const rendered = await mermaid.render(renderId, code);
        if (!cancelled) setResult({ code, svg: rendered.svg });
      })
      .catch((caught) => {
        if (cancelled) return;
        setResult({
          code,
          error:
            caught instanceof Error
              ? caught.message
              : "The diagram could not be rendered.",
        });
      });

    return () => {
      cancelled = true;
    };
  }, [code, renderId]);

  const svg = result.code === code ? result.svg : "";
  const error = result.code === code ? result.error : "";

  return (
    <figure
      className={cn(
        "rounded-[30px] border border-mist bg-white/65 p-4 md:p-6",
        className,
      )}
    >
      {svg ? (
        <div
          className="mermaid-shell overflow-x-auto"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : error ? (
        <div className="rounded-2xl border border-coral/25 bg-white/70 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-ink">
            <AlertTriangle className="size-4 text-coral" aria-hidden="true" />
            The Mermaid diagram could not be rendered.
          </p>
          <p className="mt-2 text-xs leading-5 text-slate">{error}</p>
          <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap font-mono text-[0.82rem] leading-5 text-slate">
            {code}
          </pre>
        </div>
      ) : (
        <div className="flex min-h-48 items-center justify-center rounded-2xl bg-ivory/70 text-sm text-slate">
          Rendering architecture…
        </div>
      )}

      {notes?.length ? (
        <details className="mt-4 rounded-2xl border border-mist bg-ivory/60 p-4">
          <summary className="cursor-pointer text-xs font-semibold text-ink">
            Architecture notes
          </summary>
          <ul className="mt-3 space-y-2 text-xs leading-5 text-slate">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </details>
      ) : null}

      <details className="mt-3 rounded-2xl border border-mist bg-white/50 p-4">
        <summary className="cursor-pointer text-xs font-semibold text-ink">
          Diagram source
        </summary>
        <div className="mt-2 flex justify-end">
          <CopyButton code={code} />
        </div>
        <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap font-mono text-[0.82rem] leading-5 text-slate">
          {code}
        </pre>
      </details>

      {caption ? (
        <figcaption className="mt-3 text-xs leading-5 text-slate">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
