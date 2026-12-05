# Firebase notes

## Collections

| Collection / document | Fields | Read by |
|---|---|---|
| `site/profile` | name, role, headline, about, contact, downloads, currentlyExploring | Server only |
| `projects/{slug}` | case-study fields, `publishApproved`, `verification` | Public page server code |
| `certifications/{id}` | issuer, status, proof URLs, `publishApproved` | Public page server code |
| `stories/{slug}` | sanitized problem/decision/outcome | Public page server code |
| `skillGroups/{id}` | grouped tools, `appliedIn` project slugs | Public page server code |
| `messages/{id}` | contact message, `status: new`, timestamps, hashed IP | Admin only |

Media files live in **Cloudinary**, not Firestore or Firebase Storage. Firebase Storage rules remain
in the repository for optional future use.
| `rateLimits/{hash}` | `windowStart`, `count` | Server only |

The server reads with the Firebase Admin SDK. The public UI does not load the Firebase client
SDK, which keeps the bundle small and avoids exposing database configuration.

## Write flow

1. Content is edited in `content/`.
2. `npm run validate:content` checks the schema and cross-references.
3. `npm run seed` upserts the documents into Firestore with `merge: true`.
4. Set `CONTENT_SOURCE=firestore` and restart.
5. The public pages revalidate every 5 minutes. A future admin can call
   `POST /api/revalidate` with `REVALIDATE_SECRET` for immediate updates.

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

## Future admin surface

The data model is ready for a small admin route, but it is intentionally not included in the first
build. When it is added:

- Use Firebase Auth email/password with a custom `admin: true` claim.
- Use an HttpOnly session cookie verified with the Admin SDK on the server.
- Generate short-lived signed upload URLs for Storage instead of exposing broad write rules.
- Add a publish toggle, draft preview, ordering controls, and an audit field (`updatedBy`,
  `updatedAt`).
- Trigger `/api/revalidate` or call `revalidatePath` from the server action after a publish.
- Keep the admin bundle separate from the public pages.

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
