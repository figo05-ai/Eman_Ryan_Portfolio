# Assets and answers still needed from the owner

The build intentionally leaves these as honest pending states rather than inventing them.

## Brand

- Final logo files, if the 19 Nov 2026 v2 handoff is not final.
- Final color PDF/values. The current implementation uses the v2 Indigo/Iris/Coral tokens.
- Any licensed display font files, if the final design requires them. The current build uses Inter
  with system fallbacks.

## Documents

- Current CV PDF, reviewed and redacted for public distribution.
- General cover letter PDF, if it should be public.
- Certificate PDFs and public verification URLs for each claimed credential.
- A decision on whether certificates should be individually downloadable or verify-only.

## Contact

- Public email address and preferred recipient.
- Public phone number in E.164 format, if it should be displayed.
- WhatsApp number and whether a prefilled message is wanted.
- Telegram, Facebook, LinkedIn, and GitHub public URLs.
- A decision on direct links only vs. an enabled contact form.
- Privacy/consent wording if the form stores messages.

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

- Logos: `public/brand/eman-ryan-*.svg`
- Project images: `public/projects/<project-slug>/<descriptive-name>.webp`
- Downloads: `public/downloads/<document>-v<version>.pdf`
- Do not use spaces or customer names in public filenames.
- Keep original, unredacted files outside the repository.
