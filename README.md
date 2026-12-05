# Eman Ryan — Portfolio

A portfolio for **Eman Ryan**, Cloud & DevSecOps Engineer. The visual direction follows the supplied
brand handoff in `Eman_Ryan_Portfolio_Developer_Brief.md` and the assets in `assets/`.

> **Preview status:** the site currently ships with `NEXT_PUBLIC_SITE_STAGE=preview`. It is marked
> as a preview in the footer and excluded from search engines. Do not set it to `production` until
> the owner has approved the remaining project claims, links, certificate proof, and final assets.

## Stack

- **Next.js 16.5** App Router, React 19, TypeScript strict
- **Tailwind CSS 4** with CSS-variable design tokens
- **Firebase**: Firestore + Auth for the admin; **Cloudinary** for media delivery
- **Firebase Admin SDK** for server-side reads/writes; the public pages do not load the Firebase
  client SDK
- **Private admin** at `/admin` with Firebase Auth, a server-verified session cookie, full content
  CRUD, media uploads, and a message inbox
- **Lucide** icons, custom brand SVGs, inline SVG diagrams
- **Playwright Core** for local visual/page QA (no browser download; uses the cached Chromium)
- No animation library: CSS transitions plus small IntersectionObserver helpers

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. If port 3000 is occupied:

```bash
npm run dev -- --port 3100
```

Production check:

```bash
npm run check
npm run build
npm start
```

## Environment

Copy `.env.example` and fill only what you need:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, no trailing slash |
| `NEXT_PUBLIC_SITE_STAGE` | `preview` (noindex) or `production` |
| `CONTENT_SOURCE` | `local` (default) or `firestore` |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_CLIENT_EMAIL` | Service account email |
| `FIREBASE_PRIVATE_KEY` | Service account private key, with `\n` escapes |
| `FIREBASE_STORAGE_BUCKET` | Optional Firebase Storage bucket (legacy/optional) |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Web API key for the admin login only |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud for admin media |
| `CLOUDINARY_API_KEY` | Cloudinary API key (server only) |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret (server only) |
| `ADMIN_EMAILS` | Comma-separated admin allowlist |
| `NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST` | Optional Auth emulator URL |
| `FIREBASE_STORAGE_EMULATOR_HOST` / `STORAGE_EMULATOR_HOST` | Optional Storage emulator URL |
| `FIRESTORE_EMULATOR_HOST` | e.g. `127.0.0.1:8080` for the emulator |
| `CONTACT_WEBHOOK_URL` | Optional: forward contact messages to a webhook |
| `RESEND_API_KEY` | Optional: email notification through Resend |
| `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL` | Optional: Resend sender/recipient |
| `REVALIDATE_SECRET` | Bearer secret for `/api/revalidate` |

Never expose the Firebase Admin credentials to the browser. They are used only in server code.

## Content

The content source of truth is versioned TypeScript in `content/`:

- `content/site.ts` — name, positioning, contact channels, CV/cover-letter URLs, portrait
- `content/projects.ts` — case studies, Mermaid architecture source, outcomes, operating notes
- `content/certifications.ts` — credential records
- `content/skills.ts` — grouped skills with applied-in project links
- `content/stories.ts` — sanitized engineer stories
- `content/journey.ts` — the learning/practice timeline

### Local mode (default)

`CONTENT_SOURCE=local` reads the seed files directly. This is the fastest development mode and
works without Firebase credentials.

### Firestore mode

1. Create a Firebase project with Firestore and Storage.
2. Create a service account and put its values in `.env.local`.
3. Deploy rules and indexes:

```bash
npx firebase-tools deploy --only firestore:rules,firestore:indexes,storage
```

4. Seed the content:

```bash
npm run seed
```

5. Set `CONTENT_SOURCE=firestore` and restart the app.

The repository keeps a versioned seed as a reviewable snapshot. Firestore is the runtime content
store; the seed is the rollback path. Every content document has a `publishApproved` flag.

### Emulator

```bash
npx firebase-tools emulators:start --only firestore,auth,storage
npm run seed:emulator
```

> Firebase CLI 15 requires Java 21+. If the machine has Java 17 (as this workspace did), use
> `npx -y firebase-tools@13.35.1 emulators:start --only firestore --project demo-portfolio` or
> install JDK 21. The seed script works against any running Firestore emulator.

Then set in `.env.local`:

```dotenv
CONTENT_SOURCE=firestore
FIRESTORE_EMULATOR_HOST=127.0.0.1:8080
```

### Publishing rules

- Production pages read only records with `publishApproved: true`.
- Preview mode shows draft records with a visible preview note.
- The repository treats `verification: "pending"` as **not a live/uptime claim**.
- Certifications with `status: "pending"` must stay `publishApproved: false`.
- Never add a live link, client name, metric, or code excerpt without owner permission.

See `docs/CONTENT-GUIDE.md` for the fields and the approval workflow.

## Admin

`/admin` is a private content control room. It can add, edit, publish, and delete projects,
certifications, stories, skill groups, and the site profile; upload media; and read contact messages.

Setup summary:

1. Enable Firebase Auth Email/Password and create an admin user.
2. Add the Firebase Admin credentials and the Firebase Web API key above.
3. Add the admin email to `ADMIN_EMAILS` or run `npm run grant:admin -- owner@example.com`.
4. Set `CONTENT_SOURCE=firestore`.
5. Sign in at `/admin/login`.

The full sequence is in `docs/ADMIN.md`. The admin uses a server-verified HttpOnly session cookie;
server actions re-check the session and admin identity. The public site never loads the admin bundle.

## Contact form

The form is live when Firebase Admin env values are present. Messages are written to the `messages`
collection by the server route with validation, a honeypot, and a Firestore-backed rate limit. The
owner reads them at `/admin/messages`. An optional webhook or email notification can be added later.

The browser never receives Firebase Admin credentials. Client-side writes to `messages` are
denied by `firestore.rules`.

## Deployment

The code is portable between Vercel and Firebase App Hosting.

### Vercel

- Import the repository, set the env values above, and deploy.
- Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS URL.
- Keep preview deployments on `NEXT_PUBLIC_SITE_STAGE=preview`.

### Firebase App Hosting

- Connect the repository in the Firebase console.
- Add the same env values as secrets.
- Firestore, Auth, and the app can live in one Firebase project; media lives in Cloudinary.

After content changes, call the revalidation endpoint if you are not relying on the 5-minute ISR
fallback:

```bash
curl -X POST https://your-domain.example/api/revalidate \
  -H "Authorization: Bearer $REVALIDATE_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"paths":["/","/work","/work/academy-aws-contabo-migration"]}'
```

## Project structure

```text
app/
  (site)/                Public pages and the public chrome layout
  admin/                 Private admin routes + login
  api/admin/             Session, logout, and upload endpoints
  api/contact/           Contact delivery route
  layout.tsx             Root HTML, fonts, metadata
  sitemap/robots/manifest
components/
  admin/                 Admin shell, form editors, media uploader and message actions
  architecture/          Mermaid diagram renderer
  brand/                 Logo, project visuals, infrastructure map
  content/               Case-study sections, credentials, skills, timeline
  forms/                 Contact form
  home/                  Homepage sections
  layout/                Header, footer, reveal observer
  seo/                   JSON-LD
  ui/                    Buttons, chips, icons, section headings
content/                 Versioned seed content
lib/
  admin/                 Admin auth, collections, data, media
  content/               Schemas, repository, filters
  firebase/              Admin SDK singleton + admin login REST helper
  contact.ts             Contact channel normalization
  seo.ts                 Structured-data builders
  site.ts                Site config/nav
public/brand/            Approved logo/icon files
public/og.png            Social preview
scripts/                 Seed, validation, asset generation, QA
tests/                   Vitest content/filter/contact tests
firestore.rules          Public read of approved content; server/admin writes
storage.rules            Public assets read; private storage denied
```

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Validate content and build |
| `npm start` | Start the production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run validate:content` | Schema + cross-reference checks |
| `npm test` | Vitest |
| `npm run check` | Lint + typecheck + content validation + tests |
| `npm run seed` | Upsert local seed content into Firestore |
| `npm run grant:admin -- email@example.com` | Set the `admin: true` custom claim on a Firebase Auth user |
| `npm run deploy:rules` | Deploy Firestore rules with the service account; Storage rules require Storage to be enabled |
| `npm run seed:emulator` | Seed the Firestore emulator |
| `npm run assets` | Regenerate OG image and square icons |
| `npm run visual:check` | Screenshot sections at 1440 and 390 |
| `npm run page:check` | Route, overflow, console, filter, menu, and form checks |

`page:check` and `visual:check` use `playwright-core` and the cached Chromium at
`~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`. Override with `CHROME_PATH`.

## Design and accessibility

- WCAG 2.2 AA target: semantic landmarks, one H1 per page, visible focus, skip link, 44px targets,
  labelled controls, reduced-motion support.
- Architecture diagrams render from Mermaid source and expose the source plus a text list of layers
  and nodes underneath, so the information is available without reading the SVG.
- The hero map is thematic, not a claim about a client architecture.
- Motion is CSS-first; the pipeline dot and topology reveal run once. `prefers-reduced-motion`
  removes the motion and leaves the information visible.
- No dark mode (the brief calls for a warm light canvas). No stock server/AI imagery.

Run Lighthouse on a representative page before launch. The target is accessibility ≥ 0.95 and
Core Web Vitals LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 where field data exists.

## Current placeholders

The build is intentionally honest about missing owner inputs:

- Email, phone, GitHub, and LinkedIn are supplied from the CV. WhatsApp, Telegram, and Facebook
  remain `null` until approved links are supplied.
- The CV is live at `public/downloads/eman-ryan-cv.pdf` and is wired to the header and `/resume`.
  The general cover letter is still pending.
- Credentials are candidate records with `publishApproved: false`; they show as verification
  pending in preview mode until a certificate image, PDF, or verification URL is supplied.
- Client project links, screenshots, and sanitized code samples are omitted rather than invented.
  Upload real screenshots and Mermaid diagrams from `/admin` when they are available.
- The portrait is the ER monogram, not an AI-generated face.

See `docs/ASSETS-TO-SUPPLY.md` for the exact list still needed before launch.

## Decisions and assumptions

- The latest handoff (v2, 19 Nov 2026) is the color/type source: Indigo/Iris/Coral on warm ivory.
  Older "soft mint" references are superseded; tokens are easy to swap if the owner sends a final
  palette PDF.
- The site follows the handoff's 70% editorial / 30% technical-interaction balance.
- The public role is **Cloud & DevSecOps Engineer**, aligned with the supplied CV.
- English is the default language. Arabic/RTL is a phase-2 option, not silently mixed in.
- The admin panel is included: form-based editors for every public collection, media uploads via
  Cloudinary, publish toggles, and a contact-message inbox.
- Firebase Admin v12 is pinned because the runtime is Node 22; check compatibility before upgrading.

## Notes on unused Firebase services

The application uses Firestore, Firebase Auth, and Cloudinary. Firebase Storage is optional and is
not used by the current media library. Firebase Realtime Database is not used; disable it or deny
all reads/writes if it exists in the project.

## Security notes

- No credentials, private hostnames, raw logs, or customer data belong in `content/` or `public/`.
- Code samples must be sanitized and explicitly flagged `sanitized: true`.
- Firestore rules allow public reads only for approved content; writes require an admin claim.
- `messages` and `rateLimits` are server-only.
- The CSP allows the minimum needed for Next.js, Firebase Auth/Firestore, and Cloudinary media.
  Tighten it with nonces when the final third-party script list is known.
- Rotate any key that has ever been committed before publishing a repository.
