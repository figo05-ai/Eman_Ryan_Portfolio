"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  deleteContentAction,
  saveContentAction,
} from "@/app/admin/(protected)/actions";
import {
  AddButton,
  CheckboxField,
  EditorActions,
  ListField,
  RowCard,
  SectionCard,
  SelectField,
  TextAreaField,
  TextField,
  UploadField,
} from "@/components/admin/AdminFields";
import { MermaidDiagram } from "@/components/architecture/MermaidDiagram";

type Obj = Record<string, unknown>;

function asRecord(value: unknown): Obj {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Obj)
    : {};
}

function asArray(value: unknown): Obj[] {
  return Array.isArray(value)
    ? value.map((item) => asRecord(item))
    : [];
}

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0) {
  return typeof value === "number" ? value : fallback;
}

function asBoolean(value: unknown, fallback = false) {
  return typeof value === "boolean" ? value : fallback;
}

function asStrings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function numberFromInput(value: string, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

const categoryOptions = [
  { value: "production", label: "Production" },
  { value: "live-demo", label: "Live demo" },
  { value: "lab", label: "Lab" },
];

const visualOptions = [
  { value: "migration", label: "Migration" },
  { value: "edge", label: "Edge / proxy" },
  { value: "containers", label: "Containers" },
  { value: "api", label: "API" },
  { value: "pipeline", label: "Pipeline" },
  { value: "terraform", label: "Terraform" },
  { value: "app", label: "Application" },
  { value: "monitoring", label: "Monitoring" },
];

const collaborationOptions = [
  { value: "client", label: "Client" },
  { value: "team", label: "Team" },
  { value: "personal", label: "Personal" },
  { value: "training", label: "Training" },
];

const verificationOptions = [
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In progress" },
];

const credentialCategoryOptions = [
  { value: "cloud", label: "Cloud" },
  { value: "devops", label: "DevOps" },
  { value: "security", label: "Security" },
  { value: "networking", label: "Networking" },
  { value: "web", label: "Web" },
  { value: "other", label: "Other" },
];

const credentialTypeOptions = [
  { value: "certification", label: "Certification" },
  { value: "diploma", label: "Diploma" },
  { value: "course", label: "Course completed" },
  { value: "simulation", label: "Job simulation" },
  { value: "training", label: "Training" },
];

const credentialStatusOptions = [
  { value: "verified", label: "Verified" },
  { value: "pending", label: "Verification pending" },
];

const journeyStatusOptions = [
  { value: "foundation", label: "Foundation" },
  { value: "practice", label: "Practice" },
  { value: "current", label: "Current" },
  { value: "next", label: "Next" },
];

const sectionLabels: { key: string; label: string }[] = [
  { key: "context", label: "Context & responsibility" },
  { key: "architecture", label: "Architecture" },
  { key: "challenge", label: "Engineering challenge" },
  { key: "outcomes", label: "Outcomes" },
  { key: "proof", label: "Proof / code samples" },
  { key: "gallery", label: "Gallery" },
  { key: "takeaways", label: "Takeaways" },
];

export function ContentEditor({
  collection,
  id: initialId,
  initialData,
  isNew,
  publicPath,
  canDelete,
}: {
  collection: string;
  id: string;
  initialData: Obj;
  isNew: boolean;
  publicPath?: string | null;
  canDelete: boolean;
}) {
  const router = useRouter();
  const [documentId, setDocumentId] = useState(initialId);
  const [data, setData] = useState<Obj>(initialData);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const update = (key: string, value: unknown) => {
    setData((current) => ({ ...current, [key]: value }));
  };

  const sectionNav: { id: string; label: string }[] =
    collection === "projects"
      ? [
          { id: "basics", label: "Basics" },
          { id: "media", label: "Cover & gallery" },
          { id: "story", label: "Story & delivery" },
          { id: "outcomes", label: "Outcomes" },
          { id: "architecture", label: "Architecture" },
          { id: "template", label: "Section template" },
          { id: "code", label: "Code samples" },
          { id: "ops", label: "Operations" },
        ]
      : collection === "site"
        ? [
            { id: "identity", label: "Identity" },
            { id: "about", label: "About & journey" },
            { id: "contact", label: "Contact channels" },
            { id: "downloads", label: "Downloads & portrait" },
          ]
        : [];

  function save() {
    setError("");
    setMessage("");

    startTransition(async () => {
      const result = await saveContentAction({
        collection,
        id: documentId,
        json: JSON.stringify(data),
        isNew,
      });

      if (!result.ok) {
        setError(result.error ?? "The document could not be saved.");
        return;
      }

      setMessage("Saved. The public site has been revalidated.");

      if (isNew) {
        router.replace(`/admin/content/${collection}/${documentId}`);
      }
      router.refresh();
    });
  }

  function remove() {
    if (
      !window.confirm(
        "Delete this document permanently? This cannot be undone.",
      )
    ) {
      return;
    }

    setError("");
    setMessage("");

    startTransition(async () => {
      const result = await deleteContentAction({
        collection,
        id: documentId,
      });

      if (!result.ok) {
        setError(result.error ?? "The document could not be deleted.");
        return;
      }

      router.replace(`/admin/content/${collection}`);
      router.refresh();
    });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-8">
        {isNew ? (
          <SectionCard
            title="Document ID"
            description="This becomes the slug or record ID used by the public site."
          >
            <TextField
              label="ID / slug"
              value={documentId}
              onChange={setDocumentId}
              placeholder="new-project"
              hint="Lowercase letters, numbers, and hyphens."
            />
          </SectionCard>
        ) : null}

        {sectionNav.length ? (
          <nav
            aria-label="Form sections"
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:hidden"
          >
            {sectionNav.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-mist bg-white/70 px-3.5 text-xs font-medium text-slate transition-colors hover:border-brand/30 hover:text-ink"
              >
                {section.label}
              </a>
            ))}
          </nav>
        ) : null}

        {collection === "projects" ? (
          <ProjectForm data={data} update={update} />
        ) : null}
        {collection === "certifications" ? (
          <CertificationForm data={data} update={update} />
        ) : null}
        {collection === "stories" ? (
          <StoryForm data={data} update={update} />
        ) : null}
        {collection === "skillGroups" ? (
          <SkillGroupForm data={data} update={update} />
        ) : null}
        {collection === "site" ? (
          <SiteForm data={data} update={update} />
        ) : null}

        <EditorActions
          onSave={save}
          onDelete={canDelete ? remove : undefined}
          pending={pending}
          message={message}
          error={error}
          canDelete={canDelete}
        />
      </div>

      <aside className="space-y-4 lg:col-span-4">
        <div className="sticky top-4 space-y-4">
          {sectionNav.length ? (
            <nav
              aria-label="Form sections"
              className="hidden rounded-[20px] border border-mist bg-white/60 p-2 lg:block"
            >
              <p className="px-2.5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-slate">
                Sections
              </p>
              <ul className="space-y-0.5">
                {sectionNav.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex min-h-9 items-center rounded-xl px-2.5 text-sm text-slate transition-colors hover:bg-ivory hover:text-ink"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          <div className="rounded-[20px] border border-mist bg-ivory/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
              Publishing
            </p>
            <p className="mt-2 text-sm leading-6 text-slate">
              Use the publish switch inside the form. Preview builds still show
              drafts locally.
            </p>
            {publicPath ? (
              <a
                href={publicPath}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
              >
                View public page
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div className="rounded-[20px] border border-mist bg-white/60 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
              Validation
            </p>
            <p className="mt-2 text-sm leading-6 text-slate">
              Every field is checked on the server against the same schema used
              by the public site. Errors appear before anything is written.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ---------------------------------- Projects --------------------------------- */

function ProjectForm({
  data,
  update,
}: {
  data: Obj;
  update: (key: string, value: unknown) => void;
}) {
  const gallery = asArray(data.gallery);
  const outcomes = asArray(data.outcomes);
  const codeSamples = asArray(data.codeSamples);
  const customSections = asArray(data.customSections);
  const sections = asRecord(data.sections);
  const ops = asRecord(data.ops);
  const seo = asRecord(data.seo);
  const architectureMermaid = asString(data.architectureMermaid);

  const updateArrayItem = (
    key: string,
    items: Obj[],
    index: number,
    patch: Obj,
  ) => {
    update(
      key,
      items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    );
  };

  const removeArrayItem = (key: string, items: Obj[], index: number) => {
    update(
      key,
      items.filter((_, itemIndex) => itemIndex !== index),
    );
  };

  return (
    <div className="space-y-4">
      <SectionCard id="basics" title="Basics" description="How the project appears in listings and cards.">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Title"
            value={asString(data.title)}
            onChange={(value) => update("title", value)}
          />
          <TextField
            label="Role"
            value={asString(data.role)}
            onChange={(value) => update("role", value)}
          />
        </div>
        <TextAreaField
          label="Short summary"
          value={asString(data.shortSummary)}
          onChange={(value) => update("shortSummary", value)}
          rows={3}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Category"
            value={asString(data.category, "lab")}
            onChange={(value) => update("category", value)}
            options={categoryOptions}
            hint="Production, live demo, or lab. Use the honest category."
          />
          <SelectField
            label="Collaboration"
            value={asString(data.collaborationType, "personal")}
            onChange={(value) => update("collaborationType", value)}
            options={collaborationOptions}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Dates"
            value={asString(data.dates)}
            onChange={(value) => update("dates", value)}
            placeholder="e.g. 2025 – 2026"
          />
          <SelectField
            label="Cover visual"
            value={asString(data.visual, "app")}
            onChange={(value) => update("visual", value)}
            options={visualOptions}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField
            label="Order"
            type="number"
            value={String(asNumber(data.order, 99))}
            onChange={(value) => update("order", numberFromInput(value, 99))}
          />
          <TextField
            label="Featured order"
            type="number"
            value={
              data.featuredOrder === undefined || data.featuredOrder === null
                ? ""
                : String(asNumber(data.featuredOrder))
            }
            onChange={(value) =>
              update(
                "featuredOrder",
                value.trim() === "" ? undefined : numberFromInput(value),
              )
            }
            hint="Only used when featured is on."
          />
          <div className="flex items-end pb-1">
            <CheckboxField
              label="Featured project"
              checked={asBoolean(data.featured)}
              onChange={(checked) => update("featured", checked)}
            />
          </div>
        </div>
        <ListField
          label="Stack"
          value={asStrings(data.stack)}
          onChange={(value) => update("stack", value)}
        />
        <ListField
          label="Tags"
          value={asStrings(data.tags)}
          onChange={(value) => update("tags", value)}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Verification"
            value={asString(data.verification, "pending")}
            onChange={(value) => update("verification", value)}
            options={verificationOptions}
          />
          <div className="flex items-end pb-1">
            <CheckboxField
              label="Published"
              checked={asBoolean(data.publishApproved)}
              onChange={(checked) => update("publishApproved", checked)}
              hint="Turn this off to keep a draft out of the public site."
            />
          </div>
        </div>
        <TextField
          label="Status note"
          value={asString(data.statusNote)}
          onChange={(value) => update("statusNote", value)}
          hint="Shown in preview builds, e.g. owner verification pending."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Live URL"
            value={asString(data.liveUrl)}
            onChange={(value) => update("liveUrl", value)}
            placeholder="https://…"
          />
          <TextField
            label="Repository URL"
            value={asString(data.repoUrl)}
            onChange={(value) => update("repoUrl", value)}
            placeholder="https://github.com/…"
          />
        </div>
        <TextField
          label="Demo notice"
          value={asString(data.demoNotice)}
          onChange={(value) => update("demoNotice", value)}
        />
      </SectionCard>

      <SectionCard
        id="media"
        title="Cover image & gallery"
        description="Upload a real screenshot of the site or product. The image is delivered from Cloudinary."
      >
        <UploadField
          label="Cover image"
          value={asString(data.imageUrl) || null}
          onChange={(value) => update("imageUrl", value || null)}
          preview="image"
          hint="Recommended: a current screenshot of the running site."
        />
        <TextField
          label="Cover image alt text"
          value={asString(data.imageAlt)}
          onChange={(value) => update("imageAlt", value)}
          hint="Describe the screenshot for screen readers."
        />
        <div className="space-y-3">
          {gallery.map((item, index) => (
            <RowCard
              key={`gallery-${index}`}
              label={`Gallery item ${index + 1}`}
              onRemove={() => removeArrayItem("gallery", gallery, index)}
            >
              <UploadField
                label="Image"
                value={asString(item.url) || null}
                onChange={(value) =>
                  updateArrayItem("gallery", gallery, index, {
                    url: value,
                  })
                }
                preview="image"
              />
              <TextField
                label="Alt text"
                value={asString(item.alt)}
                onChange={(value) =>
                  updateArrayItem("gallery", gallery, index, { alt: value })
                }
              />
              <TextField
                label="Caption"
                value={asString(item.caption)}
                onChange={(value) =>
                  updateArrayItem("gallery", gallery, index, {
                    caption: value,
                  })
                }
              />
            </RowCard>
          ))}
          <AddButton
            label="Add gallery image"
            onClick={() =>
              update("gallery", [
                ...gallery,
                { url: "", alt: "", caption: "" },
              ])
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        id="story"
        title="Story & delivery"
        description="The written case-study body. These fields feed the main narrative."
      >
        <TextAreaField
          label="Problem / context"
          value={asString(data.problem)}
          onChange={(value) => update("problem", value)}
          rows={5}
        />
        <TextAreaField
          label="Approach"
          value={asString(data.approach)}
          onChange={(value) => update("approach", value)}
          rows={6}
        />
        <TextAreaField
          label="Trade-offs (one per line)"
          value={asStrings(data.tradeoffs).join("\n")}
          onChange={(value) =>
            update(
              "tradeoffs",
              value
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean),
            )
          }
          rows={4}
        />
        <ListField
          label="Takeaways"
          value={asStrings(data.takeaways)}
          onChange={(value) => update("takeaways", value)}
        />
        <TextField
          label="SEO title"
          value={asString(seo.title)}
          onChange={(value) => update("seo", { ...seo, title: value })}
        />
        <TextAreaField
          label="SEO description"
          value={asString(seo.description)}
          onChange={(value) => update("seo", { ...seo, description: value })}
          rows={2}
        />
      </SectionCard>

      <SectionCard
        id="outcomes"
        title="Outcomes"
        description="Qualitative outcomes are fine. Do not invent metrics."
      >
        <div className="space-y-3">
          {outcomes.map((outcome, index) => (
            <RowCard
              key={`outcome-${index}`}
              label={`Outcome ${index + 1}`}
              onRemove={() => removeArrayItem("outcomes", outcomes, index)}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <TextField
                  label="Label"
                  value={asString(outcome.label)}
                  onChange={(value) =>
                    updateArrayItem("outcomes", outcomes, index, {
                      label: value,
                    })
                  }
                />
                <TextField
                  label="Value"
                  value={asString(outcome.value)}
                  onChange={(value) =>
                    updateArrayItem("outcomes", outcomes, index, {
                      value,
                    })
                  }
                />
              </div>
              <TextField
                label="Note"
                value={asString(outcome.note)}
                onChange={(value) =>
                  updateArrayItem("outcomes", outcomes, index, { note: value })
                }
              />
            </RowCard>
          ))}
          <AddButton
            label="Add outcome"
            onClick={() =>
              update("outcomes", [...outcomes, { label: "", value: "", note: "" }])
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        id="architecture"
        title="Architecture diagram"
        description="Paste Mermaid source. It is rendered as a real diagram on the public case study."
      >
        <TextAreaField
          label="Mermaid source"
          value={architectureMermaid}
          onChange={(value) =>
            update("architectureMermaid", value.trim() ? value : undefined)
          }
          rows={14}
          hint="Example: flowchart LR with subgraphs. Leave empty to use the structured architecture fallback, if one exists."
        />
        {architectureMermaid.trim() ? (
          <MermaidDiagram code={architectureMermaid} />
        ) : (
          <p className="rounded-xl border border-dashed border-mist bg-ivory/60 p-4 text-xs leading-5 text-slate">
            Start with{" "}
            <code className="font-mono">flowchart LR</code>, add nodes, then
            connect them with arrows. A preview appears here as soon as the
            source is valid.
          </p>
        )}
        <TextAreaField
          label="Architecture caption"
          value={
            asString(data.architectureCaption) ||
            asString(asRecord(data.architecture).caption)
          }
          onChange={(value) => update("architectureCaption", value)}
          rows={2}
          hint="Optional. Shown under the diagram."
        />
      </SectionCard>

      <SectionCard
        id="template"
        title="Section template"
        description="Show or hide the standard sections. Custom sections are appended after them."
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {sectionLabels.map((section) => (
            <CheckboxField
              key={section.key}
              label={section.label}
              checked={sections[section.key] !== false}
              onChange={(checked) =>
                update("sections", {
                  ...sections,
                  [section.key]: checked,
                })
              }
            />
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {customSections.map((section, index) => (
            <RowCard
              key={`custom-${index}`}
              label={`Custom section ${index + 1}`}
              onRemove={() =>
                removeArrayItem("customSections", customSections, index)
              }
            >
              <TextField
                label="Title"
                value={asString(section.title)}
                onChange={(value) =>
                  updateArrayItem("customSections", customSections, index, {
                    title: value,
                  })
                }
              />
              <TextAreaField
                label="Body"
                value={asString(section.body)}
                onChange={(value) =>
                  updateArrayItem("customSections", customSections, index, {
                    body: value,
                  })
                }
                rows={5}
              />
            </RowCard>
          ))}
          <AddButton
            label="Add custom section"
            onClick={() =>
              update("customSections", [
                ...customSections,
                { title: "", body: "" },
              ])
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        id="code"
        title="Code samples"
        description="Sanitized snippets only. Never paste secrets, keys, or client data."
      >
        <div className="space-y-3">
          {codeSamples.map((sample, index) => (
            <RowCard
              key={`sample-${index}`}
              label={`Sample ${index + 1}`}
              onRemove={() => removeArrayItem("codeSamples", codeSamples, index)}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <TextField
                  label="Language"
                  value={asString(sample.language)}
                  onChange={(value) =>
                    updateArrayItem("codeSamples", codeSamples, index, {
                      language: value,
                    })
                  }
                />
                <TextField
                  label="File name"
                  value={asString(sample.file)}
                  onChange={(value) =>
                    updateArrayItem("codeSamples", codeSamples, index, {
                      file: value,
                    })
                  }
                />
              </div>
              <TextField
                label="Caption"
                value={asString(sample.caption)}
                onChange={(value) =>
                  updateArrayItem("codeSamples", codeSamples, index, {
                    caption: value,
                  })
                }
              />
              <TextAreaField
                label="Code"
                value={asString(sample.code)}
                onChange={(value) =>
                  updateArrayItem("codeSamples", codeSamples, index, {
                    code: value,
                  })
                }
                rows={8}
              />
              <CheckboxField
                label="This snippet is sanitized"
                checked={sample.sanitized === true}
                onChange={(checked) =>
                  updateArrayItem("codeSamples", codeSamples, index, {
                    sanitized: checked,
                  })
                }
                hint="Required before the record can be saved."
              />
            </RowCard>
          ))}
          <AddButton
            label="Add code sample"
            onClick={() =>
              update("codeSamples", [
                ...codeSamples,
                {
                  language: "bash",
                  file: "example.sh",
                  caption: "",
                  code: "",
                  sanitized: false,
                },
              ])
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        id="ops"
        title="Operations notes"
        description="Security, backups, releases, monitoring, and limitations."
      >
        <TextAreaField
          label="Security"
          value={asString(ops.security)}
          onChange={(value) => update("ops", { ...ops, security: value })}
          rows={3}
        />
        <TextAreaField
          label="Backups & restore"
          value={asString(ops.backups)}
          onChange={(value) => update("ops", { ...ops, backups: value })}
          rows={3}
        />
        <TextAreaField
          label="Releases"
          value={asString(ops.releases)}
          onChange={(value) => update("ops", { ...ops, releases: value })}
          rows={3}
        />
        <TextAreaField
          label="Monitoring"
          value={asString(ops.monitoring)}
          onChange={(value) => update("ops", { ...ops, monitoring: value })}
          rows={3}
        />
        <TextAreaField
          label="Limitations / not claimed"
          value={asString(ops.limitations)}
          onChange={(value) => update("ops", { ...ops, limitations: value })}
          rows={3}
        />
      </SectionCard>
    </div>
  );
}

/* ------------------------------- Certifications ------------------------------ */

function CertificationForm({
  data,
  update,
}: {
  data: Obj;
  update: (key: string, value: unknown) => void;
}) {
  return (
    <div className="space-y-4">
      <SectionCard
        id="credential"
        title="Credential"
        description="The issuer, type, and proof are what make this record honest."
      >
        <TextField
          label="Title"
          value={asString(data.title)}
          onChange={(value) => update("title", value)}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Issuer"
            value={asString(data.issuer)}
            onChange={(value) => update("issuer", value)}
          />
          <TextField
            label="Issue date"
            value={asString(data.issuedAt)}
            onChange={(value) => update("issuedAt", value)}
            placeholder="e.g. March 2026"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Category"
            value={asString(data.category, "devops")}
            onChange={(value) => update("category", value)}
            options={credentialCategoryOptions}
          />
          <SelectField
            label="Credential type"
            value={asString(data.credentialType, "course")}
            onChange={(value) => update("credentialType", value)}
            options={credentialTypeOptions}
          />
        </div>
        <TextAreaField
          label="Learning outcome"
          value={asString(data.learningOutcome)}
          onChange={(value) => update("learningOutcome", value)}
          rows={4}
          hint="What the credential covered and what you can apply."
        />
        <TextAreaField
          label="Details / overview"
          value={asString(data.details)}
          onChange={(value) =>
            update("details", value.trim() ? value : undefined)
          }
          rows={6}
          hint="Optional long-form detail shown on the credential page: modules, projects, or exam scope."
        />
      </SectionCard>

      <SectionCard
        id="image"
        title="Certificate image"
        description="Upload the actual certificate image. It is shown on the certifications page and the detail page."
      >
        <UploadField
          label="Certificate image"
          value={asString(data.imageUrl) || null}
          onChange={(value) => update("imageUrl", value || null)}
          preview="image"
          hint="PNG, JPEG, WebP, AVIF, GIF, or SVG. A real certificate image, not stock art."
        />
        <TextField
          label="Image alt text"
          value={asString(data.imageAlt)}
          onChange={(value) => update("imageAlt", value)}
        />
      </SectionCard>

      <SectionCard
        id="proof"
        title="Proof & publishing"
        description="A pending credential cannot be published."
      >
        <UploadField
          label="Certificate PDF"
          value={asString(data.fileUrl) || null}
          onChange={(value) => update("fileUrl", value || null)}
          accept="application/pdf"
          preview="file"
        />
        <TextField
          label="Verification URL"
          value={asString(data.verifyUrl)}
          onChange={(value) => update("verifyUrl", value)}
          placeholder="https://issuer.example/verify/…"
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField
            label="Order"
            type="number"
            value={String(asNumber(data.order, 99))}
            onChange={(value) => update("order", numberFromInput(value, 99))}
          />
          <SelectField
            label="Status"
            value={asString(data.status, "pending")}
            onChange={(value) => update("status", value)}
            options={credentialStatusOptions}
          />
          <div className="flex items-end pb-1">
            <CheckboxField
              label="Published"
              checked={asBoolean(data.publishApproved)}
              onChange={(checked) => update("publishApproved", checked)}
            />
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

/* ---------------------------------- Stories ---------------------------------- */

function StoryForm({
  data,
  update,
}: {
  data: Obj;
  update: (key: string, value: unknown) => void;
}) {
  return (
    <div className="space-y-4">
      <SectionCard id="basics" title="Story basics">
        <TextField
          label="Title"
          value={asString(data.title)}
          onChange={(value) => update("title", value)}
        />
        <TextAreaField
          label="Summary"
          value={asString(data.summary)}
          onChange={(value) => update("summary", value)}
          rows={3}
        />
        <ListField
          label="Tags"
          value={asStrings(data.tags)}
          onChange={(value) => update("tags", value)}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField
            label="Related project slug"
            value={asString(data.projectSlug)}
            onChange={(value) => update("projectSlug", value)}
            hint="Optional. Links to /work/[slug]."
          />
          <TextField
            label="Order"
            type="number"
            value={String(asNumber(data.order, 99))}
            onChange={(value) => update("order", numberFromInput(value, 99))}
          />
          <div className="flex items-end pb-1">
            <CheckboxField
              label="Published"
              checked={asBoolean(data.publishApproved)}
              onChange={(checked) => update("publishApproved", checked)}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard id="narrative" title="Narrative">
        <TextAreaField
          label="Problem"
          value={asString(data.problem)}
          onChange={(value) => update("problem", value)}
          rows={5}
        />
        <TextAreaField
          label="Decision"
          value={asString(data.decision)}
          onChange={(value) => update("decision", value)}
          rows={5}
        />
        <TextAreaField
          label="Outcome"
          value={asString(data.outcome)}
          onChange={(value) => update("outcome", value)}
          rows={4}
        />
        <TextAreaField
          label="Lesson"
          value={asString(data.lesson)}
          onChange={(value) => update("lesson", value)}
          rows={3}
        />
      </SectionCard>
    </div>
  );
}

/* --------------------------------- Skill groups ------------------------------ */

function SkillGroupForm({
  data,
  update,
}: {
  data: Obj;
  update: (key: string, value: unknown) => void;
}) {
  const items = asArray(data.items);

  const updateItem = (index: number, patch: Obj) => {
    update(
      "items",
      items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    );
  };

  return (
    <div className="space-y-4">
      <SectionCard id="group" title="Group">
        <TextField
          label="Title"
          value={asString(data.title)}
          onChange={(value) => update("title", value)}
        />
        <TextAreaField
          label="Description"
          value={asString(data.description)}
          onChange={(value) => update("description", value)}
          rows={3}
        />
        <TextField
          label="Order"
          type="number"
          value={String(asNumber(data.order, 99))}
          onChange={(value) => update("order", numberFromInput(value, 99))}
        />
      </SectionCard>

      <SectionCard
        id="tools"
        title="Tools in this group"
        description="Each item can name the projects where the tool was applied."
      >
        <div className="space-y-3">
          {items.map((item, index) => (
            <RowCard
              key={`skill-${index}`}
              label={`Tool ${index + 1}`}
              onRemove={() =>
                update(
                  "items",
                  items.filter((_, itemIndex) => itemIndex !== index),
                )
              }
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <TextField
                  label="Name"
                  value={asString(item.name)}
                  onChange={(value) => updateItem(index, { name: value })}
                />
                <TextField
                  label="Note"
                  value={asString(item.note)}
                  onChange={(value) => updateItem(index, { note: value })}
                  hint="e.g. learning path or where it was applied."
                />
              </div>
              <ListField
                label="Applied in project slugs"
                value={asStrings(item.appliedIn)}
                onChange={(value) => updateItem(index, { appliedIn: value })}
                rows={2}
              />
            </RowCard>
          ))}
          <AddButton
            label="Add tool"
            onClick={() =>
              update("items", [
                ...items,
                { name: "", note: "", appliedIn: [] },
              ])
            }
          />
        </div>
      </SectionCard>
    </div>
  );
}

/* ----------------------------------- Site ------------------------------------ */

function SiteForm({
  data,
  update,
}: {
  data: Obj;
  update: (key: string, value: unknown) => void;
}) {
  const contact = asRecord(data.contact);
  const downloads = asRecord(data.downloads);
  const journey = asArray(data.journey);

  const updateJourney = (index: number, patch: Obj) => {
    update(
      "journey",
      journey.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    );
  };

  return (
    <div className="space-y-4">
      <SectionCard id="identity" title="Identity">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Name"
            value={asString(data.name)}
            onChange={(value) => update("name", value)}
          />
          <TextField
            label="Display name"
            value={asString(data.displayName)}
            onChange={(value) => update("displayName", value)}
          />
        </div>
        <TextField
          label="Role"
          value={asString(data.role)}
          onChange={(value) => update("role", value)}
        />
        <TextField
          label="Headline"
          value={asString(data.headline)}
          onChange={(value) => update("headline", value)}
        />
        <TextAreaField
          label="Subheadline"
          value={asString(data.subheadline)}
          onChange={(value) => update("subheadline", value)}
          rows={3}
        />
        <TextAreaField
          label="Positioning"
          value={asString(data.positioning)}
          onChange={(value) => update("positioning", value)}
          rows={3}
        />
        <TextAreaField
          label="Intro"
          value={asString(data.intro)}
          onChange={(value) => update("intro", value)}
          rows={4}
        />
      </SectionCard>

      <SectionCard
        id="about"
        title="About page"
        description="Paragraphs and the journey timeline shown on the About page."
      >
        <TextAreaField
          label="About paragraphs (one per blank line)"
          value={asStrings(data.about).join("\n\n")}
          onChange={(value) =>
            update(
              "about",
              value
                .split(/\n\s*\n/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean),
            )
          }
          rows={10}
        />
        <ListField
          label="Currently exploring"
          value={asStrings(data.currentlyExploring)}
          onChange={(value) => update("currentlyExploring", value)}
        />

        <div className="mt-6 space-y-3">
          {journey.map((item, index) => (
            <RowCard
              key={`journey-${index}`}
              label={`Journey milestone ${index + 1}`}
              onRemove={() =>
                update(
                  "journey",
                  journey.filter((_, itemIndex) => itemIndex !== index),
                )
              }
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <TextField
                  label="ID"
                  value={asString(item.id)}
                  onChange={(value) => updateJourney(index, { id: value })}
                />
                <TextField
                  label="Label"
                  value={asString(item.label)}
                  onChange={(value) => updateJourney(index, { label: value })}
                />
              </div>
              <TextField
                label="Title"
                value={asString(item.title)}
                onChange={(value) => updateJourney(index, { title: value })}
              />
              <TextAreaField
                label="Description"
                value={asString(item.description)}
                onChange={(value) =>
                  updateJourney(index, { description: value })
                }
                rows={3}
              />
              <SelectField
                label="Stage"
                value={asString(item.status, "practice")}
                onChange={(value) => updateJourney(index, { status: value })}
                options={journeyStatusOptions}
              />
            </RowCard>
          ))}
          <AddButton
            label="Add journey milestone"
            onClick={() =>
              update("journey", [
                ...journey,
                {
                  id: "",
                  label: "",
                  title: "",
                  description: "",
                  status: "practice",
                },
              ])
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        id="contact"
        title="Contact channels"
        description="Only fill in channels you want shown publicly. Empty channels are hidden."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Email"
            value={asString(contact.email)}
            onChange={(value) =>
              update("contact", { ...contact, email: value || null })
            }
          />
          <TextField
            label="Phone"
            value={asString(contact.phone)}
            onChange={(value) =>
              update("contact", { ...contact, phone: value || null })
            }
          />
          <TextField
            label="WhatsApp"
            value={asString(contact.whatsapp)}
            onChange={(value) =>
              update("contact", { ...contact, whatsapp: value || null })
            }
          />
          <TextField
            label="Telegram"
            value={asString(contact.telegram)}
            onChange={(value) =>
              update("contact", { ...contact, telegram: value || null })
            }
          />
          <TextField
            label="Facebook URL"
            value={asString(contact.facebook)}
            onChange={(value) =>
              update("contact", { ...contact, facebook: value || null })
            }
          />
          <TextField
            label="GitHub URL"
            value={asString(contact.github)}
            onChange={(value) =>
              update("contact", { ...contact, github: value || null })
            }
          />
          <TextField
            label="LinkedIn URL"
            value={asString(contact.linkedin)}
            onChange={(value) =>
              update("contact", { ...contact, linkedin: value || null })
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        id="downloads"
        title="Downloads & portrait"
        description="Upload the CV, cover letter, or a portrait. Media is stored on Cloudinary."
      >
        <UploadField
          label="CV PDF"
          value={asString(downloads.cv) || null}
          onChange={(value) =>
            update("downloads", { ...downloads, cv: value || null })
          }
          accept="application/pdf"
          preview="file"
        />
        <UploadField
          label="Cover letter PDF"
          value={asString(downloads.coverLetter) || null}
          onChange={(value) =>
            update("downloads", {
              ...downloads,
              coverLetter: value || null,
            })
          }
          accept="application/pdf"
          preview="file"
        />
        <UploadField
          label="Portrait"
          value={asString(data.portraitUrl) || null}
          onChange={(value) => update("portraitUrl", value || null)}
          preview="image"
          hint="Optional. The monogram is used when no portrait is set."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Location"
            value={asString(data.location)}
            onChange={(value) => update("location", value || null)}
          />
          <TextField
            label="Availability"
            value={asString(data.availability)}
            onChange={(value) => update("availability", value || null)}
          />
        </div>
      </SectionCard>
    </div>
  );
}
