# Firebase notes

## Collections

| Collection / document | Fields | Read by |
|---|---|---|
| `site/profile` | name, role, headline, about, journey, contact, downloads, currentlyExploring | Server only |
| `projects/{slug}` | case-study fields, `publishApproved`, `verification` | Public page server code |
| `certifications/{id}` | issuer, status, proof URLs, `publishApproved` | Public page server code |
| `stories/{slug}` | sanitized problem/decision/outcome | Public page server code |
| `skillGroups/{id}` | grouped tools, `appliedIn` project slugs | Public page server code |
| `messages/{id}` | contact message, `status: new`, timestamps, hashed IP | Admin only |
| `rateLimits/{hash}` | `windowStart`, `count` | Server only |

Media files live in **Cloudinary**, not Firestore or Firebase Storage. Firebase Storage rules remain
in the repository for optional future use.

The server reads with the Firebase Admin SDK. The public UI does not load the Firebase client
SDK, which keeps the bundle small and avoids exposing database configuration.

## Write flow

There are two write paths:

1. **Admin (normal):** sign in at `/admin`, edit the form fields, save. The server action validates the
   document, writes it with the Admin SDK, records `updatedBy`/`updatedAt`, and calls
   `revalidatePath`.
2. **Seed (versioned snapshot):** edit `content/`, run `npm run validate:content`, then `npm run seed`
   to upsert the documents into Firestore with `merge: true`.

Set `CONTENT_SOURCE=firestore` so the public pages read Firestore. Pages also revalidate every 5
minutes as a fallback.

## Contact flow

`POST /api/contact`:

- Validates with Zod.
- Drops honeypot submissions.
- Checks a Firestore-backed rate limit (5 messages per 10 minutes per hashed IP).
- Writes to `messages` with `status: "new"`.
- Optionally forwards to `CONTACT_WEBHOOK_URL`.
- Optionally sends a Resend notification.
- Never exposes Admin credentials to the browser.

## Rules

- Public reads are allowed only for `projects`, `certifications`, and `stories` where
  `publishApproved == true`.
- `skillGroups` are public read.
- `site` is admin read/write.
- `messages` and `rateLimits` are server-only.
- Storage `public/**` is public read; writes require an admin claim. `private/**` is denied.

## Admin surface

The admin is implemented at `/admin`:

- Firebase Auth email/password plus an `ADMIN_EMAILS` allowlist (or `admin: true` claim).
- HttpOnly `__session` cookie verified with the Admin SDK on the server.
- Form-based editors for projects, certifications, stories, skill groups, and the site profile.
- Publish toggles, ordering controls, section templates, and audit fields (`updatedBy`, `updatedAt`).
- Cloudinary uploads through an authenticated server route; the API secret stays on the server.
- `revalidatePath` after every save or delete.
- The admin bundle is separate from the public pages.

See `docs/ADMIN.md` for the workflow.

## Backup and rollback

- Keep the seed content in Git; it is the reproducible snapshot.
- Schedule a Firestore export to Cloud Storage for production.
- Before a risky content migration, export the affected collections.
- Restore by importing the export or re-running the seed.
- Rotate any service-account key that has been exposed before publishing.

## Emulator

The Firestore emulator requires Java. Firebase CLI 15 requires Java 21+; with Java 17 use
`firebase-tools@13.35.1` or install JDK 21.

```bash
npx -y firebase-tools@13.35.1 emulators:start --only firestore --project demo-portfolio
npm run seed:emulator
CONTENT_SOURCE=firestore FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 FIREBASE_PROJECT_ID=eman-ryan-portfolio-dev npm run dev
```

The seed and contact write paths were exercised against the emulator during development.

## Realtime Database

The portfolio does not use Firebase Realtime Database. If a default RTDB instance exists in the
project, disable it or set its rules to deny all reads/writes. The web config `databaseURL` is not
used by this application.
