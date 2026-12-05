# Admin guide

The admin area lives at `/admin`. It can create, edit, publish, and delete every public content
document, upload media, and review contact messages.

> The admin writes to **Firestore**. Set `CONTENT_SOURCE=firestore` in production. Local seed mode is
> read-only; use `npm run seed` after editing the versioned files or use the admin once Firestore is
> configured.

## What the admin can manage

| Area | Capabilities |
|---|---|
| Projects | Add/edit/delete, categories, featured order, Mermaid architecture source with live preview, editable section template, custom sections, outcomes, code samples, image/gallery uploads, publish flag |
| Certifications | Add/edit/delete, issuer, category, proof file/verify URL, verification status, publish flag |
| Engineer stories | Add/edit/delete, sanitized problem/decision/outcome, project link, publish flag |
| Skill groups | Add/edit/delete, grouped tools, applied-in project links |
| Site profile | Name, role, about copy, contact channels, currently exploring, CV/cover letter/portrait URLs |
| Media | Upload PNG/JPEG/WebP/AVIF/GIF/SVG/PDF (≤ 8 MB) to Cloudinary from the device, copy URL, delete |
| Messages | Read, mark read/replied, delete |

The site profile is a singleton and cannot be deleted. All other collections support add/delete.

## 1. Firebase project setup

1. Create a Firebase project.
2. Enable **Firestore**. Firebase Storage is optional; media uses Cloudinary.
3. Enable **Authentication → Sign-in method → Email/Password**.
4. Add a web app and copy its Web API key.
5. Create a service account for the Admin SDK.
6. Deploy rules/indexes:

```bash
npx firebase-tools deploy --only firestore:rules,firestore:indexes,storage
```

Or, using the service account already configured in `.env.local`:

```bash
npm run deploy:rules
```

The script deploys Firestore rules. Storage rules need Storage to be enabled first; after that, either run the script again or paste `storage.rules` in the Storage Rules tab.

7. Seed the content (optional but recommended):

```bash
npm run seed
```

## 2. Environment

Add to `.env.local`:

```dotenv
CONTENT_SOURCE=firestore

FIREBASE_PROJECT_ID=...
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=...           # optional if the default bucket is correct

NEXT_PUBLIC_FIREBASE_API_KEY=...

CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

ADMIN_EMAILS=owner@example.com
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

`ADMIN_EMAILS` is a comma-separated allowlist. It is the quickest way to grant access.

## 3. Create the admin user

In **Firebase Console → Authentication → Users**, add the email/password user that will own the
admin area.

Either:

- Add the same email to `ADMIN_EMAILS`, or
- Set the custom claim:

```bash
npm run grant:admin -- owner@example.com
```

If you use a custom claim, the user must sign in again after it is set. The admin session cookie is
HttpOnly, `SameSite=Lax`, and lasts five days.

## 4. Sign in

Open `/admin/login`, sign in, and you land on `/admin`. The public header/footer are hidden on admin
routes; the admin has its own navigation.

Unauthenticated requests are redirected to `/admin/login`. Every server action re-checks the session
cookie and the admin allowlist/claim before writing.

## 5. Editing content

Each collection opens a form-based editor. There is no JSON to hand-write: fill in the fields, upload
media, and save. The server validates the record against the same Zod schema used by the public site.

- The document ID becomes the URL slug for projects and stories.
- The editor normalizes `slug`/`id` from the URL ID.
- `publishApproved` controls whether the document appears in production reads.
- The public site revalidates immediately after a save or delete.
- Errors are returned before anything is written.
- Projects have a section template: show or hide Context, Architecture, Challenge, Outcomes, Proof,
  Gallery, and Takeaways, then add custom titled sections of your own.

### Project images

Open the project, use **Cover image** to upload the current site screenshot, and add alt text.
**Gallery** accepts multiple uploads with alt text and an optional caption. The cover replaces the
generated visual; the gallery adds a Gallery section to the case study.

### Architecture diagrams

Paste Mermaid source into **Architecture diagram** in the project editor. The editor renders a live
preview, and the public case study renders the same source as a diagram. Example:

```mermaid
flowchart LR
  subgraph edge["Edge"]
    nginx["Nginx"]
  end
  subgraph app["Application"]
    api["Laravel API"]
  end
  nginx -->|proxy| api
```

### Certifications

Upload the certificate image, and optionally the PDF and issuer verification URL. Keep
`publishApproved` false and `status` pending until that proof exists; a pending credential cannot be
published. Published credentials get a detail page at `/certifications/[id]`.

### CV and cover letter

Open **Site profile**, then upload the CV and cover letter PDFs in **Downloads & portrait**. The
header and `/resume` use these URLs. Keep old files in Cloudinary only as long as needed.

## 6. Media

- Allowed: PNG, JPEG, WebP, AVIF, GIF, SVG, PDF.
- Maximum: 8 MB.
- Stored in Cloudinary under `eman-ryan-portfolio/uploads/`.
- The upload route requires a valid admin session and uses the Cloudinary server SDK; the API secret
  never reaches the browser.
- The form editors upload directly; you can also copy a URL from `/admin/media` and paste it into a
  URL field.
- Deleting a media item removes it from Cloudinary.

## 7. Local emulator (optional)

Firebase CLI 15 requires Java 21+. With Java 17, use CLI 13:

```bash
npx -y firebase-tools@13.35.1 emulators:start --only auth,firestore,storage --project demo-portfolio
```

Add to `.env.local`:

```dotenv
CONTENT_SOURCE=firestore
FIRESTORE_EMULATOR_HOST=127.0.0.1:8080
FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099
FIREBASE_PROJECT_ID=demo-portfolio
NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST=http://127.0.0.1:9099
FIREBASE_STORAGE_EMULATOR_HOST=http://127.0.0.1:9199
STORAGE_EMULATOR_HOST=http://127.0.0.1:9199
```

Create an Auth user in the emulator UI (http://127.0.0.1:4000), add its email to
`ADMIN_EMAILS`, and start the app. Seed the demo project with:

```bash
FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 GCLOUD_PROJECT=demo-portfolio npx tsx scripts/seed.ts
```

## 8. Security notes

- Admin credentials stay in server env; the browser receives only the Firebase Web API key.
- The session cookie is HttpOnly. Do not expose it to client-side code.
- Every server action verifies the session and admin identity.
- Firestore rules deny client writes to content, messages, and rate limits. The Admin SDK writes
  from the server.
- Media uploads are type- and size-limited.
- Rotate any committed service-account key before launch.
- Keep `/admin` out of search indexes (the route is noindex; also disallow it in `robots.txt`).
- Use a dedicated admin Firebase user; do not reuse a personal account.
