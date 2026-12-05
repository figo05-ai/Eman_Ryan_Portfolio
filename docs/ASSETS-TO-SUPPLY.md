# Assets and answers still needed from the owner

The build intentionally leaves these as honest pending states rather than inventing them.

## Brand

- Final logo files, if the 19 Nov 2026 v2 handoff is not final.
- Final color PDF/values. The current implementation uses the v2 Indigo/Iris/Coral tokens.
- Any licensed display font files, if the final design requires them. The current build uses Inter
  with system fallbacks.

## Documents

- **Supplied:** `public/downloads/eman-ryan-cv.pdf` (from the owner's CV).
- General cover letter PDF, if it should be public.
- Certificate images (the actual certificate), PDFs, and public verification URLs for each claimed credential.
- A decision on whether certificates should be individually downloadable or verify-only.

## Contact

- **Supplied:** email (`emanlaryan27@gmail.com`), phone (`+20 100 661 9439`), GitHub
  (`github.com/emanryandev`), and LinkedIn (`linkedin.com/in/eman-alaa-685207398`).
- WhatsApp number and whether a prefilled message is wanted.
- Telegram and Facebook public URLs, if they should be shown.
- Confirmation that the phone number may remain public on the site. It is currently published from
  the CV; set `contact.phone` to `null` in `content/site.ts` to remove it from the site (the CV PDF
  still contains it).
- Confirm the enabled contact form is acceptable; it stores messages in Firestore and shows them in `/admin/messages`.
- Privacy/consent wording for the stored messages.

## Projects

For every published project:

- Exact public title and category: Production, Live Demo, or Lab.
- Owner/client permission for names, screenshots, code excerpts, and links.
- Eman's exact role and the collaborators' roles.
- Working live/demo URL and repository URL, or confirmation that they are private.
- Sanitized architecture evidence, screenshots, and config excerpts.
- Measured outcomes (restore test date/scope, deployment outcome, etc.) or confirmation that no
  metric should be shown.
- The Maxtree/incident stories that can be linked to the Technical Office project.

Specific items mentioned in the recordings that are not in the current seed:

- The **Mobile Store** project and its demo link.
- The project referred to as **"مشروع عمك"** — exact public name, category, and link.
- Any **Hostinger-hosted** projects that can be recovered, with URLs or backups.
- The upcoming larger projects, only once they have a real status and evidence.

The CV added Z-Chain, the secure container sandbox, and the high-availability AWS build; those are
in the seed with verification still pending.

## Technical journey

- Whether "Microsoft → Amazon" means **Azure → AWS platforms** or previous employers.
- What can be stated publicly about Azure and multi-cloud work.
- Whether an Azure account/lab exists yet, and what evidence can be linked.

## Photography

- An approved real portrait, or confirmation that the ER monogram should remain the visual.

## Hosting and domain

- Domain name and DNS owner.
- Preferred deployment: Vercel + Firebase, or Firebase App Hosting.
- Firebase project IDs and whether separate dev/prod projects should be used.
- Contact delivery method: Firestore, webhook, or transactional email.

## File conventions

- Brand assets that ship with the app: `public/`.
- Project screenshots and certificate images: upload through `/admin` to Cloudinary.
- CVs, cover letters, and certificate PDFs: upload through `/admin` to Cloudinary.
- Use descriptive public titles and alt text.
- Keep original, unredacted files outside the repository.
