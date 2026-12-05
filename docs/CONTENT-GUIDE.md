# Content guide

The content files are the reviewable source of truth. Firestore is the runtime store. Changes should
be made in `content/`, validated, and then seeded.

```bash
npm run validate:content
npm run seed
```

## The three work categories

| Category | Use it for | Never use it for |
|---|---|---|
| `production` | A real client/operational deployment with owner-approved scope | A practice deployment, an unfinished app, or a repo with only a README |
| `live-demo` | A production-style build running with demo data | A live client production system |
| `lab` | A timeboxed exercise, challenge, or training task | A client delivery or a claim of production use |

Every project has `verification: "approved" | "pending" | "in-progress"`. Pending means the case
study is visible in preview but is not a launch claim.

## Add a project

Edit `content/projects.ts` and add an object with:

- `slug`, `title`, `shortSummary`, `category`, `featured`, `order`
- `collaborationType`, `role`, `stack`, `tags`
- `visual` — one of the cover variants
- `problem`, `approach`, `tradeoffs[]`, `outcomes[]`, `takeaways[]`
- `architecture` — optional structured diagram
- `ops` — security/backups/releases/monitoring/limitations
- `codeSamples[]` — only sanitized, approved excerpts
- `liveUrl` / `repoUrl` — only working, approved URLs
- `publishApproved`, `verification`

### Architecture schema

```ts
architecture: {
  kind: "evidence" | "logical",
  caption: "What this diagram represents",
  layers: [{ id: "edge", label: "Edge" }],
  nodes: [{
    id: "nginx",
    label: "Nginx",
    layer: "edge",
    description: "Reverse proxy and request boundary.",
    meta: "optional short label",
  }],
  edges: [{ from: "visitors", to: "nginx", label: "optional" }],
}
```

- Use `evidence` only when the diagram reflects documented project evidence.
- Use `logical` when it is a stack-based illustration. The UI labels it accordingly.
- Every node must reference a real layer; every edge must reference real nodes. Validation catches
  broken references.
- The diagram automatically gets an accessible list alternative.

## Add a certification

Edit `content/certifications.ts`:

- `status: "verified"` only when the issuer, date, and proof are confirmed.
- `publishApproved: true` only for verified records.
- Use `credentialType` honestly: `course`, `training`, `simulation`, `diploma`, or `certification`.
- `fileUrl` and `verifyUrl` must be public, working URLs, or `null`.

A pending record must keep `publishApproved: false`; the preview build shows it with a pending
label.

## Add an engineer story

Edit `content/stories.ts`:

- Sanitize client names, private hostnames, IPs, credentials, and customer data.
- Do not invent a metric or a dramatic outcome.
- Keep `problem`, `decision`, `outcome`, and `lesson`.
- Link `projectSlug` to a real project when relevant.

## Update skills

Edit `content/skills.ts`. Every `appliedIn` value must be a real project slug. If a tool is still a
learning path, put it in `learning-path` with `appliedIn: []` and a note. Do not add proficiency
bars or percentages.

## Update site profile, contact links, and downloads

Edit `content/site.ts`, or use **Site profile** in `/admin` (recommended):

- `contact` — only approved public URLs/numbers. Use `null` for anything not approved.
- `downloads.cv` / `downloads.coverLetter` — approved PDF URLs. Use `null` until supplied.
- `journey` — the About-page timeline. Keep the status honest (`foundation`, `practice`,
  `current`, `next`).
- `currentlyExploring` — label learning paths, not production claims.
- `portraitUrl` — an approved real photo. Keep `null` to use the ER monogram.

## Images and files

- Prefer authentic, sanitized screenshots or the supplied vector diagrams.
- Do not use made-up client screenshots, stock server photos, AI portraits, or fake certificate art.
- Upload project images, certificate images, and approved PDFs through `/admin` to Cloudinary. Use
  descriptive alt text. Project covers should be current screenshots of the running site.
- Never publish an unrestricted archive of personal documents.
- Architecture diagrams use Mermaid source (`flowchart LR`, subgraphs, labeled edges). Store the
  source in the project record so the diagram stays editable.
- Sanitize every screenshot: no tokens, private IPs, customer names, billing data, or private repo
  paths.

## Release approval

Before changing `NEXT_PUBLIC_SITE_STAGE` to `production`:

- [ ] Every published project has owner permission and a correct category.
- [ ] Every live/repository link works and is approved.
- [ ] Every metric has a date, tool, and scope; otherwise it is removed.
- [ ] Every screenshot and code excerpt is sanitized and approved.
- [ ] Every certificate has an issuer, date, and proof or is hidden.
- [ ] CV, cover letter, and contact links are approved.
- [ ] Contact delivery is configured and tested.
- [ ] `npm run check` and `npm run build` pass.
- [ ] Lighthouse and the release checklist in the brief are reviewed.
