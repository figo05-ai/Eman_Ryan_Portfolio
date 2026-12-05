import { codeToHtml } from "shiki";
import { CopyButton } from "@/components/content/CopyButton";
import type { CodeSample } from "@/lib/content/schema";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function CodeBlock({ sample }: { sample: CodeSample }) {
  let highlighted: string;

  try {
    highlighted = await codeToHtml(sample.code, {
      lang: sample.language,
      theme: "github-light",
    });
  } catch {
    highlighted = `<pre class="shiki"><code>${escapeHtml(sample.code)}</code></pre>`;
  }

  return (
    <figure className="overflow-hidden rounded-2xl border border-mist bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-mist px-4 py-3">
        <div>
          <p className="font-mono text-[0.7rem] text-ink">{sample.file}</p>
          {sample.caption ? (
            <p className="mt-1 text-xs text-slate">{sample.caption}</p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-mist bg-ivory px-2.5 py-1 font-mono text-[0.65rem] text-slate">
            {sample.language}
          </span>
          <CopyButton code={sample.code} />
        </div>
      </div>
      <div
        className="max-h-[32rem] overflow-auto p-4 text-[0.85rem] leading-6 [&_pre]:m-0 [&_pre]:bg-transparent [&_code]:font-mono"
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />
      <figcaption className="sr-only">
        Sanitized code sample from {sample.file}
      </figcaption>
    </figure>
  );
}
