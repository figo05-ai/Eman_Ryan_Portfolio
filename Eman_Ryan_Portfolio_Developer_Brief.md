# eman ryan — Portfolio Website
## Complete Creative Direction, UX/UI System & Developer Handoff

![Eman Ryan — primary brand logo](assets/eman-ryan-logo-on-ivory.png){width=5.8in}

**Document status:** Developer-ready creative brief / version 2.0 (Indigo–Iris identity)  
**Audience:** Product designer, frontend engineer, backend/integration engineer, QA engineer  
**Owner / public name:** Eman Ryan  
**Specialty:** Cloud Engineering • DevOps • DevSecOps • Linux • Infrastructure Automation  
**Default portfolio language:** English  
**Primary aesthetic:** Light, warm, editorial; Indigo–Iris signature with tiny Coral signal accents  
**Visual identity revision (19 Nov 2026):** The original teal/green palette was rejected. The Indigo–Iris–Coral system in Section 03 supersedes any older visual references. This file and its assets are the approved starting direction for implementation, subject to responsive and accessibility QA.

**Important:** This document describes the **intended website**. It does not imply the website is already implemented, nor does it authorize publication of private client infrastructure.

---

## 01. Product vision & project objective

Create an original, sophisticated **engineering portfolio with a creative personality**: an inviting visual experience that showcases real cloud work, technical judgment, deployment stories, credentials, and direct ways to make contact. Visitors should think **“a thoughtful engineer built this”**, not “generic AI-generated portfolio,” “dark hacker terminal,” or “decorative animations without substance.”

**Audience:** technical hiring managers, DevOps / platform / cloud recruiters, prospective clients, engineering team leads, collaborators, and peers. The site must be comprehensible to nontechnical clients without losing technical depth for engineering reviewers.

**Primary user journeys:**

1. Recruiter: land on the site → understand role and strengths within seconds → explore 2–3 featured projects → view/download CV → contact.
2. Technical reviewer: open a case study → inspect **architecture diagram**, implementation choices, security, challenges, sanitized technical evidence, and verified outcomes → open GitHub or a live proof link.
3. Client: browse verified production work → understand Eman's responsibilities → view live products if permission is granted → contact via WhatsApp, email, or call.
4. Peer/learner: explore live demos and labs → review reproducible examples and learning journey → visit GitHub.

**Success criteria:** The portfolio feels personal and legible; visitors can find project categories, identify authentic work, understand architecture, open valid links, download documents, and contact Eman with zero confusion.

### Non-negotiables

- **Truthful status:** never label a practice deployment as a real client Production engagement. Use “Live Demo — Production-style environment” where appropriate.
- **No secrets:** never publish private IPs, passwords, access keys, production `.env`, raw logs containing tokens, customer data, nonpublic configuration, or private repositories without permission.
- **Performance and accessibility before visual spectacle:** animation must be subtle, purposeful, keyboard-compatible, and removable with reduced-motion settings.
- **Recognizably custom:** avoid familiar AI-template traits: neon purple-on-black gradients, floating generic SaaS cards, fake 3D clouds, overly shiny glass everywhere, exaggerated dashboards, fabricated metrics, and walls of unedited badges.
- **The design is not a theme pack.** Build a consistent visual language with a few memorable details and beautiful information hierarchy.

---

## 02. Art direction: “Calm Creative Engineering”

![Indigo / Iris palette and site treatment](assets/visual-direction-board.png){width=6.6in}

**Moodboard note:** `assets/visual-reference-ai-concept.png` is a visual study only. The developer must build real HTML/SVG content and should not screenshot the mockup or reproduce artificial clouds and invented metrics from the image.

**Design personality:** clean, soft, credible, airy, curious, systematic, precise. Aim for **70% editorial minimalism + 30% restrained technical interaction**. Combine white space and expressive type with discreet infrastructure-inspired connectors, lines, data flow, and node diagrams.

**Visual references by property—not copies:** editorial typographic structure, flexible asymmetric grids, softly rounded surfaces, subtle pastel backgrounds, quiet microinteractions, thin diagrams, and grounded real-world project screenshots. Optional research galleries: Awwwards, Land-book, A1 Gallery, One Page Love, Recent Design. Do not use a template verbatim.

**Layout rules:**

- Main canvas: warm ivory; predominantly white / almost-white surfaces. No full-page pure black theme by default.
- Decorative colors should appear as **soft local accents**, not giant saturated gradients.
- Prefer elegant typography and asymmetric editorial composition over repetitive rows of identical cards.
- Alternate sections with restrained background treatments (ivory, white, muted lavender or powder blue); preserve consistent vertical rhythm.
- Use real architecture diagrams, deployment screenshots, and documentation fragments as visual materials—only after sanitization.
- Use playful geometry only when tied to system architecture (nodes, paths, checkpoints, layers, graph edges).
- Images must have a clear editorial purpose; no unrelated stock servers, robots, AI brains, glowing terminal mountains, or stock 3D clouds.

### Design anti-patterns

Avoid all-caps everywhere, scrolljacking, enormous gradient blobs, 5+ competing accent colors in a single screen, tiny low-contrast text, hover-only content, infinite Lottie loops, autoplay video with sound, heavy particle backgrounds, arbitrary glassmorphism, bouncing sections, and excessive emoji.

---

## 03. Brand identity: Eman Ryan

**Public-facing display name:** `Eman Ryan` in page copy; custom wordmark: `eman ryan` in lowercase. **Logo concept:** a connected **ER monogram** drawn as a continuous system path with three small connection points. The flow evokes **routing, infrastructure, orchestration, deployment, and interconnection** without resorting to a generic cloud icon. The monogram must remain distinctive at small sizes.

![Primary vector-derived horizontal logo, Indigo–Iris with Coral signal nodes](assets/eman-ryan-logo.png){width=5.2in}

**Signature color rationale:** Purple alone risks looking like a typical AI-generated portfolio. The identity should instead use an intentional **Indigo → Iris routing stroke**, punctuated by one **Signal Coral event node**. The ER symbol should read as a custom network path first and should not rely on generic AWS/cloud clipart. Use the same restrained color relationship in graphs, buttons, line-animations and accents.

**Logo master specification:** Include a scalable SVG horizontal lockup, icon-only monogram, reverse version, and 64 px favicon. Use transparent backgrounds by default. Ensure the `eman ryan` wordmark remains readable at 150–190 px width and the ER mark is recognizable at 24–32 px. Files in `assets/` are deliverable logo masters; any illustration/reference board is **not** a replacement for vector masters.

**Supplied assets:**

- `assets/eman-ryan-logo.svg` — standard transparent horizontal wordmark.
- `assets/eman-ryan-logo-on-ivory.svg` — presentation variation for warm backgrounds.
- `assets/eman-ryan-logo-reverse.svg` — light text variant for rare dark contexts.
- `assets/eman-ryan-icon.svg` — ER monogram for avatar, mobile nav, social icon.
- PNG equivalents + `favicon-64.png`.

**Logo usage and guardrails:**

- Header desktop: horizontal logo, about 150–190 px visible width (responsive to header width); use the vector file.
- Mobile or loading indicator: monogram only when horizontal space is tight; retain accessible label “Eman Ryan — Home.”
- Minimum clear space: at least the diameter of one logo connector node around the visible mark.
- Never distort, rotate, shadow heavily, crop, or color-shift the logo; avoid animation that prevents reading the name.
- Fade-in / subtle stroke trace is allowed once on first entry, not every scroll.
- Export favicon sizes and an Open Graph card from the vector version. Final designer may refine vector geometry while preserving the brand premise and exact name spelling.

### Color system (selected art direction: Indigo / Iris / Coral)

The main identity is rooted in technical systems: **Indigo = stability and infrastructure**, **Iris = orchestration/data flow**, **Coral = signal/connection event**. No green or teal. Keep the site light and editorial; avoid generic neon-purple cyberpunk.

| Token | Hex | Use |
|---|---|---|
| Warm Ivory | `#FAF9F6` | Primary page background |
| Pure White | `#FFFFFF` | Content cards and whitespace |
| Deep Ink | `#202747` | Main headings, reading text, navigation |
| Primary Indigo | `#4355BA` | Primary CTA, links, active paths, focus indicator |
| Indigo Hover | `#35449C` | Hover/pressed states, dark indigo text on white |
| Iris Purple | `#6D54C9` | Secondary graphics, interactive route/path states |
| Soft Iris | `#EDE9FF` | Tinted panels, carefully selected card backgrounds |
| Powder Blue | `#EAF0FF` | Alternate surfaces, architecture diagrams |
| Signal Coral | `#ED795D` | Tiny signal nodes, special marks; NOT body text |
| Border Mist | `#E2E1EB` | Subtle separators, card borders |
| Muted Slate | `#59607A` | Secondary labels and metadata |

**Color allocation:** 65–75% ivory/white, 15–25% soft iris/powder blue, and only 5–10% vivid indigo/iris/coral emphasis. Coral is a tiny signal/node highlight, never body text or a large UI fill. Body text must pass **WCAG 2.2 AA contrast** on its exact background; use Deep Ink for paragraphs and Primary Indigo for actions. Primary Indigo (`#4355BA`) is designed to support readable white CTA text.

**Gradients:** subtle linear indigo-to-iris transitions on the monogram, occasional CTA highlights and network connectors. Large surfaces should use ivory/pale lavender/blue—not a full-screen saturated gradient. No green/teal, no RGB cyberpunk, no glow-heavy cloud art.

**Typography:**

- Main sans family: **Inter**; suggested display face **Inter Display**. Use system fallbacks; no licensed font files shipped to visitors without permission.
- Titles: 56–76 px desktop hero, 38–48 px tablet, 36–44 px phone depending on width; `line-height: 1.05–1.15`.
- Section headings: 32–46 px desktop, 26–34 px mobile.
- Body: 16–18 px desktop, 16 px mobile, `line-height: 1.55–1.7`. Extended technical paragraphs may be 17 px.
- Labels and microcopy: 12–14 px with restrained letter-spacing; uppercase labels sparingly.
- Technical excerpts: native UI monospace 13–15 px, with scrolling and copy button.
- Never bake substantive text into illustrations; leave project titles and links accessible HTML.

**Icons:** use a consistent thin-line SVG icon set, 1.5–2 px strokes, 20–24 px normal size. Brand monogram is custom. Avoid multicolored brand badge mosaics. Official AWS / Docker / GitHub logos may be used correctly in tool lists when their trademark guidance permits.

**Grid & spacing:** 1200 px maximum content width; 12 columns desktop, 8 tablet, 4 mobile. Use an 8 px spacing scale, 12/20/30 px rounded corners for small/medium/hero panels, generous page gutters (desktop 48–72 px, tablet 32 px, mobile 20–24 px). Shadows extremely soft; favor borders and contrast instead.

---

## 04. Website information architecture & routing

**Global header:** Logo (home) · Work · Expertise · Certifications · About · Contact · **Download CV** (clear button). Work dropdown: **Production / Live Demos / Labs**. Sticky only when useful; slight ivory/white background blur permitted, but preserve contrast. Mobile: accessible menu button, full-width panel, close on Escape and after navigation.

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Hero, featured projects, capabilities, engineering story, trust, contact CTA |
| `/work` | All Work | Searchable/filterable gallery; Production / Live Demo / Lab filters |
| `/work/[slug]` | Project Case Study | Detailed project evidence; reusable template |
| `/labs` | Engineering Labs | Smaller experiments and technical learning |
| `/certifications` | Certifications & Learning | Certificate gallery with verification/download where permitted |
| `/about` | About & Timeline | Professional narrative, experience, milestones, strengths |
| `/contact` | Contact | Direct links + optional secure form |
| `/resume` | CV & Downloads | View/download CV and general cover letter |
| `/notes` (optional phase 2) | Engineering Notes | Production incident stories, hard-won lessons |

**Footer:** mark/name, one-line professional positioning, GitHub, LinkedIn, email, Telegram, WhatsApp, Facebook (if enabled), quick links, CV download, legal/copyright, clear optional dark-mode toggle only if implemented. Never expose personal location beyond approved public location.

### Content grouping rule

The **three engineering-work categories** are separate from the Certifications section:

1. **Production Projects:** verifiably deployed customer or operational products; genuine scope and owner consent.
2. **Live Demos / Production-style Builds:** complete deployable systems, including app/frontend/backend where applicable, running in a demo environment with mock data. Label explicitly as **Live Demo**, not live client Production.
3. **Engineering Labs / Training:** smaller focused exercises, experiments, guided tasks, Terraform, Jenkins, GitHub Actions, Docker, Linux troubleshooting. Link to reproducible repo; add live preview only if it adds value.

**Badges:** use readable text and small icons, not only colors. Example: `Production • Client delivery`, `Live Demo • Synthetic data`, `Lab • Infrastructure as Code`. Do not display operational uptime percentages or security grades without measurement methodology.

---

## 05. Homepage: block-by-block wireframe and copy direction

### 05.1 Hero — above the fold

**Composition:** on desktop a 2-column editorial grid (left: copy/buttons; right: custom lightweight infrastructure illustration built from SVG nodes). On mobile text comes first, then a simplified static/interactable illustration below. Slight background arc / node geometry is acceptable; do not use a large generic 3D cloud render.

**Proposed headline:** **“Cloud systems, beautifully engineered.”**  
**Subheading:** “I’m Eman Ryan — a Cloud & DevOps Engineer focused on reliable deployments, infrastructure automation, and practical security.”  
**Primary CTA:** `Explore Projects` → `/work`  
**Secondary CTA:** `Download CV` → approved PDF  
**Tertiary link:** `Let's talk` → `/contact`

**Right-side motion:** compact request flow / topology diagram using abstract nodes for Cloud, Deploy, Secure, Observe. A 2–3 second sequence traces one connector line and stops; subtle hover descriptions and keyboard focus states. It is **decorative / thematic**, not a claim about any particular client architecture.

**Header content:** logo left, navigation in center/right, fixed clear CV button; mobile menu without hidden links.

### 05.2 Social proof / focus row

Add a calm 3-item strip of **specialties**, not fabricated counters: `Cloud Infrastructure`, `CI/CD & Automation`, `Security & Reliability`. Replace only with defensible numerical outcomes verified by logs or monitoring.

### 05.3 Featured engineering work

Show **3 hand-picked strongest case studies**, ideally representing different engineering problems: Infrastructure Migration, CI/CD Automation, Application Security / Containerization. Each card shows project name, short value statement, one authentic architecture glimpse, category badge, concise tool list, and a `View Case Study` action. No autoplay video needed.

### 05.4 How I work / engineering values

Three editorial tiles: `Design for clarity`, `Automate responsibly`, `Secure by default`, each with one real example. Avoid empty marketing slogans. Use subtle line drawings and high information density.

### 05.5 Selected technical story

One horizontal feature: a genuine `Problem → Decision → Outcome` narrative, e.g. memory constraints on an AWS host, preserving service continuity during a rollout, or securing an API behind Nginx. Link to full case study. Explain trade-offs honestly.

### 05.6 Skills & stack snapshot

Group into `Cloud & Infrastructure`, `Containerization`, `CI/CD`, `Security`, `Linux & Networking`, `Databases & Observability`. Use curated tools, not 40 logos in a wall. Link to detailed Expertise section or `/about`.

### 05.7 Credentials preview

A **small** preview of latest / most relevant verified certificate cards (maximum 3) with link to all Certifications. Show cert name, issuer and issue date only when established; embed verification URL if available.

### 05.8 About preview & human introduction

A brief paragraph about engineering perspective and learning trajectory; optional authentic portrait photo only with user permission. Use no AI-generated portrait. Link to `/about` and show GitHub/LinkedIn.

### 05.9 Contact invitation

Friendly high-contrast CTA in a soft lavender panel: **“Have a cloud challenge in mind?”** followed by **“Let’s build something reliable.”** Buttons `Email Me` and `WhatsApp`; additional contact channels visible below or on `/contact`.

### 05.10 Footer

Minimal and complete, with site map and a short “Built with care for performance and accessibility” note only if verified.

---

## 06. Work listing: categories, cards, sorting & empty states

**UI:** Page title “Selected Work” plus a 2-line introduction, filter tabs (`All`, `Production`, `Live Demos`, `Labs`), an optional light search box, and tags for AWS / Docker / CI/CD / Security / Linux / Terraform. `All` is default; linkable query parameters (`?type=live-demo&tag=docker`) are preferred. Filter count should derive from data, never hardcoded.

**Featured cards:** large image or authentic cropped diagram + text. Standard cards: thumbnail, label, project title, 1–2 line problem statement, 3–5 technologies, one result or takeaway, `Case Study` and optional `Live` / `GitHub` buttons. All card actions accessible by keyboard.

**Thumbnail policy:** prefer authentic site screenshots, vector architecture previews, or carefully designed text/diagram covers. Do not use made-up brand screenshots. Add informative image alt. No card with a gray blank screenshot when an SVG overview can explain the work.

**Sort:** featured order controlled editorially; default remaining by recent update. **Empty state:** “No projects match those filters. Clear filters.” **No live link:** omit live button instead of inventing one. **Private repository:** show `Repository private` only if needed, not a clickable dead link.

**Demonstration rules:** if a live system is backed by mocked data, show a `Demo environment · Synthetic data` notice. Demo should have functional frontend-to-backend flows where the project requires a backend. Use seeded non-personal datasets and resettable test accounts; no real client credentials.

---

## 07. Project Case Study template (the core product)

Every showcased engineering project must use the same **consistent detailed case-study template**, while allowing some sections to be hidden when data is unavailable.

1. **Hero & summary:** project title, 1-line explanation, actual role/contribution, category badge, dates if approved, stack chips, `Live Site`, `Demo`, `GitHub` actions as appropriate. Identify whether client work, collaboration, or training.
2. **Context & responsibility:** who the system serves, project goals, requirements, Eman's specific ownership (Cloud/DevOps), and collaborators’ roles if approved. Never imply Eman wrote the whole application when the application was developed by another person.
3. **Architecture diagram:** SVG (preferred) with a clear boundary: internet/user → DNS/CDN/proxy → app services → database/cache → observability/backup. Caption “Deployment architecture of this implementation.” Include accessible static text breakdown and optionally expandable tech nodes. If only partial evidence exists, use a **logical architecture** labeled as such.
4. **Technical specification:** hosting/cloud, compute resources, network isolation, containers/orchestration, reverse proxy, app runtime, database/cache/queues, assets/storage, CDN/DNS/HTTPS, CI/CD and secret-management strategy. Show only facts confirmed for this particular project.
5. **Engineering challenge(s):** at least 1–2 truthful cases in **Problem → Action → Result** structure; include trade-offs, cost/performance/security constraints, and what was deliberately *not* done.
6. **Implementation proof:** one or two **sanitized excerpts** from real project files such as `Dockerfile`, `compose.yaml`, Nginx, `GitHub Actions`, Terraform, scripts. Attribute file path and only show exact/approved source; never manufacture configuration snippets.
7. **Results / metrics:** only observed and attributable values (e.g. a specific CI run succeeded, tested restore completed, documented deployment time). Show measurement context (date, tool, scope). `Not measured` means the metric block is hidden rather than replaced by an invented value.
8. **Operational practices:** security, troubleshooting, backups, releases, rollback, monitoring, known limitations. Clearly distinguish a resilience strategy from a guaranteed SLA.
9. **Gallery / evidence:** 2–5 anonymized screenshots, architecture view, optional code view, short caption, click-to-expand with keyboard-friendly modal.
10. **Takeaways & navigation:** concise engineering lesson, `Previous / Next Project`, recruiter CTA and contact link.

**Architecture interaction:** for desktop, hover/focus a node to reveal service purpose; click opens a compact fact panel; for touch, tap; provide `View static diagram` and `Download diagram` actions. Do **not** animate critical arrows forever. If advanced canvas graphs are expensive, ship an SVG static view first; make interaction progressive enhancement.

**Technical snippet treatment:** numbered lines optional, consistent monospace, copy-to-clipboard, language tag, no visible secrets, no hard-coded sensitive IPs or internal paths, no exposed client key names that reveal infrastructure unnecessarily. `README` and sanitized config screenshots are acceptable if a repo is private.

**Project credibility:** user-facing copy should clearly distinguish `Personal project`, `Collaborative project`, `Client production deployment`, and `Technical exercise`. A demo running on paid hosting is still a demo unless it is an actual production service for a real use case.

---

## 08. Initial project-content inventory and editorial placement

The following is a **working publishing plan** based on previously documented posts, repository review, and project descriptions. These are **not assertions of current live uptime or public release approval**. The project owner must confirm any client-facing links, code sharing permissions, and final status badges before launch.

| Project | Proposed presentation | Core story / differentiator |
|---|---|---|
| Academy — AWS to Contabo Migration | Featured **Production** once client approval is confirmed | Migration, container operations, encrypted backup/restore, CI/CD, GHCR digest-based rollout and controlled rollback |
| Technical Office Academy / Technical Office for Landscaping Works | Production, may be paired with Academy as one platform evolution | AWS application infrastructure; Docker, Nginx, Laravel, MySQL, Redis and operational deployment |
| Hindrah | Production candidate / featured | S3 + CloudFront + ACM; GitHub Actions automation for React/Vite assets |
| Tanqia Skills | Production candidate | Server provisioning, Linux administration, live deployment |
| Philozz Portfolio | Production/client-delivery candidate | Client site delivery; clarify deployment role and operational environment |
| E-Commerce API | **Live Demo** candidate after secure rework and validation | Multi-stage .NET container build, Nginx proxy, SQL and Redis, memory troubleshooting |
| Skill-Up Employee Management API | **Live Demo** candidate after secure rework and validation | API hardening, Docker Compose, Nginx rate limiting and team penetration-testing feedback |
| Z-Chain | Advanced **Live Demo** candidate, subject to proof and authorization | Security platform concepts, monitoring UI and container isolation integrations; avoid claims based on empty core repo |
| Gym Management System | Live Demo candidate | EC2 containerized .NET app and database/resource trade-offs |
| Nur Al-Haramain | Live Demo / smaller project | GitHub → Vercel automatic frontend delivery |
| Travela / Travel Worldwide | Lab or demo | EC2 Ubuntu, Docker, Nginx and SSH/security-group setup |
| Sip & Snug | Lab or demo after repository cleanup | Laravel/MySQL + container debugging; Terraform only when validated |
| Maxtree incident stories | **Engineering Story**, linked to Technical Office rather than duplicated product card | OOM/Vite builds, permission issues, caching and production troubleshooting |
| DevOps Task 1 | **Lab** | GitHub Actions → Docker Hub image build/push |
| DevOps Task 2 | **Lab** | Jenkins pipeline fundamentals (simulated stages must be labeled simulated) |
| DevOps Task 3 | **Lab** | Terraform provisioning of local Nginx Docker container |
| Multi-cloud App / other small repos | Hold / lab only after review | Avoid automatically showcasing unpolished or incomplete repo |

**Publishing rule:** only publish 3–5 truly strong featured projects. Keep other useful work discoverable through filters. New 40-day challenge projects are inserted in the same content format when ready, without redesigning the page.

**Security & attribution guardrails before using repo evidence:** any leaked key must be rotated before publicity; check tracked `.env`/state files; do not claim app deployment where workflows only run `echo` placeholder tests; verify Compose/Nginx port mappings before drawing them; avoid promising zero downtime, 99.9% uptime, or zero data loss without reliable evidence. These are **owner/developer release checks**, not public portfolio paragraphs.

---

## 09. Other pages in detail

### 09.1 About

Human first. Structure: portrait or monogram feature, short professional intro, compact career and learning timeline, key engineering principles, collaborations (with approval), then CV CTA. The timeline can use a thin vertical line with static milestones; each item appears gently on scroll. No fabricated employer claims. Include supported education only after owner review.

### 09.2 Expertise / skills

Make skills **evidence-led** instead of claiming arbitrary proficiency bars such as “AWS 98%”. Use grouped skill cards with `Tools I use` and `Applied in` links to one or more case studies. Suggested categories: AWS/Cloud; Linux/Networking; Docker/Compose/Kubernetes (only used portions); CI/CD/Git; Web delivery and Nginx; Security and scanning; Monitoring; Terraform/IaC; Backend integration and Databases. Skill tags must map to actual experience or relevant training.

### 09.3 Certifications

Grid or editorial list of **real, uploaded certificates**, not stock certificate art. Each item has title, issuer, date, level/type, short learning outcome, preview if allowed, and `View PDF` / `Verify` buttons. Filter by Cloud, DevOps, Security, Networking, Other. Certificate file names use a stable slug; no ID numbers displayed publicly unless already publicly shareable. If only a course was completed without a credential, label it `Course completed` rather than `Certified`.

Candidate credentials to verify from owner CV include: DevOps Engineer Diploma; Cybersecurity Fundamentals (Sprints); Deloitte/Forage Job Simulation; Huawei cloud/networking learning; ITI/Cisco networking; ITI web development. Do not publish until the owner supplies/approves the specific certificate or proof.

### 09.4 Labs

For each lab: goal, 2–3 tool tags, single technical diagram, `What I built`, `Key learning`, `Repository`, optional `Demo`. Timebox and objective are helpful; long narrative is unnecessary. Show honest category labels: `Lab`, `Challenge`, `Training`, `Exploration`. Never mix simulated Jenkins deploy messages with real deployment evidence.

### 09.5 Contact

Two-column desktop / one-column mobile. Left: warm invitation, communication channels; right: short accessible contact form. Supported public channels: **Phone call (`tel:`), WhatsApp (`wa.me`), Telegram (`t.me`), Facebook profile/page, Email (`mailto:`), LinkedIn, GitHub**. Only enable channels for which the owner supplied a public approved URL; hide missing entries.

**Contact form fields:** Full name (required), email (required), inquiry type (dropdown optional: Client / Job / Collaboration / Other), message (required), privacy notice + consent if relevant, submit. Useful status states: idle → validating → sending → success (confirmation) / error (retry). Anti-bot honeypot or managed challenge, server-side validation and rate limiting. Never embed API email credentials in frontend code. The form should deliver messages to a secure email service/serverless endpoint with environment-managed secrets. If no backend is approved, omit form and rely on direct links rather than a broken form.

### 09.6 CV & downloads

Prominent `View CV` and `Download CV (PDF)` actions in header and `/resume`. Also `General Cover Letter (PDF)` if supplied/approved. A tailored cover letter should be generated per job separately rather than falsely personalized on the website. Preview in an accessible PDF viewer when browser supports it, with an unmistakable fallback download link; do not force preview in a tiny modal on mobile. Certificates can be viewed/downloaded individually; no requirement to publish an unrestricted archive of personal documents.

### 09.7 Engineering Notes (phase 2)

Short posts about architecture decisions, incident lessons, deployment hardening, migrations and reliability. Each note links back to a real project, protects customer confidentiality, and states tests/measurements precisely.

---

## 10. Animation & interaction specification

**Design rule:** interaction should reveal system relationships, add delight, or clarify navigation. No motion for motion's sake.

| Interaction | Behavior | Duration / constraints |
|---|---|---|
| Page enter | Soft opacity + 8–14 px upward shift | 250–350 ms once |
| Section reveal | Opacity and translate only when approaching viewport | 350–550 ms; max 80 ms stagger |
| Project card hover | 2–4 px lift, border darkens slightly, image/diagram moves subtly | 180–240 ms |
| CTA hover/focus | Indigo shade change + small arrow translation; visible focus ring | 150–200 ms |
| Hero topology | One guided 2–3 s connector animation; stop/idle afterward | Never perpetual busy motion |
| Architecture node | Hover/tap/focus service tooltip, selected state, highlighted edges | 150–250 ms; accessible tooltip |
| Tab filters | Crossfade/reposition cards without large movements | 220–350 ms |
| Header scroll | Compact header with softened surface | 180–220 ms |
| Download confirmation | Quiet toast or status text | Dismiss automatically; ARIA live region |
| Route transition | Optional simple fade | <300 ms, no scroll hijack |

**Preferred tools:** CSS transitions for microinteractions; Framer Motion / Motion for section reveals and layout changes if needed; simple SVG/GSAP only for specialized architecture path tracing. Avoid installing 3 animation libraries for one effect. Keep animation code optional and tree-shakeable.

**Reduced motion:** when `prefers-reduced-motion: reduce`, disable connector drawing, parallax, sweeping backgrounds and animated reveals; all information should appear immediately. Provide a pause/stop control if any animation lasts >5 seconds or repeats. Do not hide meaningful content behind hover or animation.

**Mobile:** no hover dependency; heavy canvases replaced with lightweight SVG/static layouts; no sticky gigantic animation. Any floating contact shortcut must not overlap content or keyboard.

---

## 11. Responsive behavior and breakpoints

**Content-first breakpoints** (suggested, not rigid): small phone <480 px; phone 480–767; tablet 768–1023; desktop 1024–1439; wide ≥1440. Main container max 1200 px.

- **Desktop:** 2-column hero; work cards can be featured 2-column, smaller cards 3-column; sticky sub-navigation on case study if it does not obstruct content.
- **Tablet:** 1.5–2-column responsive grids; downsize architecture details; avoid horizontal overflow in tables.
- **Mobile:** 1-column content; hero copy above diagram; compact nav; generous 44×44 px targets; filter tabs horizontally scrollable with clear focus; diagram pan/zoom controls and a text alternative; cards stacked; 16 px body text minimum.
- **Very narrow 320–375 px:** no clipped buttons; let CTAs stack; filename labels and long repo names wrap gracefully; code blocks scroll within page width.
- **Landscape phone / zoom 200%–400%:** no overlaps or clipped essential actions; maintain keyboard focus and reading order.

---

## 12. Suggested implementation architecture (proposal, not a deployed claim)

![Conceptual website architecture](assets/portfolio-system-concept.png){width=6.6in}

**Recommended stack (developer can propose an equivalent):** Next.js (React) + TypeScript + Tailwind CSS or a carefully scoped CSS system; MDX/typed JSON for case-study content; SVG for diagrams; optional Motion/Framer Motion for constrained transitions. Deploy the static/SSR portfolio on Vercel, Netlify, Cloudflare Pages, or an independently managed server appropriate to the chosen framework. Choose provider based on actual cost, form integrations and deploy controls; **do not assume Vercel hosts every demonstration backend**.

**Data:** start with version-controlled content files; a CMS is optional. Keep the majority of pages pre-rendered with clean route metadata. Use a single source of truth for projects, certificates, skills, social links and downloads.

**Contact delivery:** Next.js Route Handler or serverless endpoint → verified email provider or transactional email API; secrets in hosting environment variables, not in repo or browser bundles. Add anti-spam protections, input length limits, safe logging and error recovery. Avoid publishing an unneeded user database.

**Demo hosting:** each selected complex app may use a separate backend host (e.g. a VPS/container host or platform service), plus managed database where required; React/Vite frontend can be hosted separately on a static host. **Always document demo dependencies and test frontend↔API↔database flows** before adding a “Live Demo” badge. Ensure demo resets and no real user data.

**Portfolio deployment flow:** GitHub protected main branch → lint/typecheck/unit checks → build → preview deployment → human review → production release; secrets via hosting environment; health checks and deployment rollback as provider permits. The portfolio itself can become a case study, but only after the workflow is actually implemented and tested.

### Recommended repository structure

```text
eman-ryan-portfolio/
├── app/
│   ├── page.tsx
│   ├── work/page.tsx
│   ├── work/[slug]/page.tsx
│   ├── labs/page.tsx
│   ├── certifications/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   └── resume/page.tsx
├── components/
│   ├── layout/           # Header, Footer, Nav, MobileMenu
│   ├── brand/            # Logo, TopologyHero, BrandMarks
│   ├── work/             # ProjectCard, CategoryBadge, ProjectFilters
│   ├── architecture/     # DiagramViewer, NodeTooltip, StaticAlternative
│   ├── content/          # CaseStudySection, CodeSnippet, MetricsCard
│   └── forms/            # ContactForm, StatusMessage
├── content/
│   ├── projects/         # One validated MDX record per project
│   ├── certifications/   # Metadata; linked approved PDFs
│   └── notes/
├── data/                 # projects index, skills, contact links
├── public/
│   ├── brand/            # Approved SVG / PNG logo variants
│   ├── projects/         # Sanitized screenshots and diagrams
│   └── downloads/        # Approved CV / cover letter / certificates
├── lib/                  # Schemas, filtering, SEO, validations
├── tests/                # Unit, accessibility, E2E
└── .github/workflows/    # CI / deploy
```

### Suggested project type (extendable contract)

```ts
type ProjectCategory = 'production' | 'live-demo' | 'lab';
type EvidenceItem = { title: string; source?: string; approved: boolean };
type Project = {
  slug: string; title: string; shortSummary: string;
  category: ProjectCategory; featured: boolean;
  collaborationType: 'client' | 'team' | 'personal' | 'training';
  role: string; stack: string[]; dates?: string;
  thumbnail: string; architectureSvg?: string;
  problem?: string; approach?: string; tradeoffs?: string[];
  results?: Array<{ label: string; value: string; source: string }>;
  codeSamples?: Array<{ language: string; file: string; sanitized: true; code: string }>;
  liveUrl?: string; repoUrl?: string; demoNotice?: string;
  publishApproved: boolean; evidence: EvidenceItem[];
};
```

**Quality gate:** an item cannot be featured or listed as Production when `publishApproved` is false, and it cannot have a `Live Site` button without an approved working URL. Content validation should fail the build on missing slug/title/category or invalid URLs. Preserve editor control of ordering and badges.

---

## 13. Functional requirements & behavior matrix

| ID | Requirement | Definition of done |
|---|---|---|
| F01 | Home and global routing | Every route resolves directly and through nav; 404 page is branded and helpful |
| F02 | Project filters | All, Production, Live Demo, Labs; keyboard operable; URL state may be shared |
| F03 | Detail templates | Correct category, role, architecture, stack, challenges, evidence, links; optional sections hide cleanly |
| F04 | Architecture interactivity | Service nodes reveal accurate detail on hover/focus/tap; static equivalent exists |
| F05 | CV / Cover Letter | Open and downloadable approved PDFs; correct filenames and content types |
| F06 | Certifications | Preview, validate issuer info, download/verify if available, filter by topic |
| F07 | Contact shortcuts | Tested `tel:`, `mailto:`, WhatsApp, Telegram, Facebook, LinkedIn and GitHub links as configured |
| F08 | Contact form | Client/server validation, spam guard, send status, error retry; no keys in browser |
| F09 | Responsive site | No horizontal overflow on 320px+; buttons, cards and diagrams adapt |
| F10 | Accessibility | Keyboard nav, visible focus, ARIA labels, 44px targets, contrast, reduced motion |
| F11 | SEO / social | Unique title/description, sitemap.xml, robots.txt, canonical, OG image, structured data where accurate |
| F12 | Performance | Lazy images/components, optimized SVG/PNG, no large unneeded 3D libraries |
| F13 | Privacy / security | Contact consent, no public secrets, sanitized code, no undisclosed tracking |
| F14 | Portfolio scalability | Add new 40-day-challenge projects through content files without layout changes |
| F15 | Graceful fallbacks | Missing demo link does not render broken button; invalid thumbnail has designed fallback |
| F16 | Analytics (optional) | Consent-conscious aggregate events: project opens, CV download, contact clicks; no sensitive input |

### States to design explicitly

Buttons: default/hover/focus/disabled/loading; navigation: active/collapsed/expanded; cards: hover/focus/no image; tabs: active/no results; form: idle/invalid/submitting/success/failure; file link: missing/available; diagram: loading/fallback/node selected; site: 404/500/offline fallback if applicable.

---

## 14. Accessibility, security, SEO & performance targets

**Accessibility:** target WCAG 2.2 AA. Semantic heading order; 1 H1 per page; landmarks; skip-to-content; visible focus; complete tab order; alt text; SVG accessible labels and accompanying textual architecture descriptions; icons with discernible names; no hover-only required information; `prefers-reduced-motion`; adequate contrast; contact form labels and errors associated with fields; verify screen reader experience.

**Security:** no credentials in repo/frontend or downloadable configs; sanitized screenshots, logs and code; form server-side validation and rate limiting; CSP and security headers suitable for asset hosts; restrict unnecessary third-party scripts; dependencies updated; public CV/certificate consent; no secret in browser URL; privacy policy if analytics/form storage used.

**Performance:** set a realistic target of **Lighthouse ≥90** on representative Home and Project Detail mobile test runs where feasible, subject to real-device testing; **Core Web Vitals** target LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at the 75th percentile when field data exists. These are **requirements**, not claims of achieved performance. Optimize bundle splitting, modern image formats, font loading, dimensions to prevent CLS, cache static assets and defer optional animations. No giant 3D library for a decorative hero.

**SEO:** unique metadata per route, semantic headings, meaningful descriptive alt text, Open Graph and Twitter cards, custom share preview with the logo, JSON-LD Person/CreativeWork if accurate, noindex for unpublished projects, canonical URLs, clean URLs, sitemap, robots. Do not make claims about verified certifications that are not documented.

**Reliability:** automated preview builds, smoke tests for broken links and downloads, 404/500 UX, simple incident rollback path, monitoring for contact-form failures, asset caching. Configure redirects for renamed project slugs. Use source control and PR review for portfolio copy changes.

**Content validation:** validate all external links before launch, internal navigation, screenshots with approved redaction, readable diagrams, category honesty, and the absence of demo credentials or confidential customer data.

---

## 15. Sample components & content patterns

**Header:** logo + accessible nav + `Download CV`; sticky only when useful; on phone mobile drawer with close button and no body scroll leakage.

**Button hierarchy:** primary filled indigo, secondary outlined slate, tertiary text arrow; 44 px minimum height; loading state. Links underlined on hover/focus where needed.

**Project badge:** small pill with category text; optional distinct surface (light iris for Production, powder blue for Demo, ivory border for Lab). Never communicate status by color alone.

**Engineering diagram:** SVG connectors in indigo, nodes in powder blue/lavender/ivory, one coral “active step” dot; caption and text alternative. Diagram must represent actual project evidence, not make the deployment seem larger than it is.

**Code sample card:** heading `Selected configuration`, file path (sanitized), syntax-highlighted lines, `Copy` button, explanatory caption, and project-specific permission. Mobile has horizontal code scroll, not page scroll.

**Metric card:** small label + bold observed value + measurement context + source reference. Omit if no defensible measurement.

**Certificate card:** title / issuer / date / credential type / preview or download. Hide verification icon unless verified.

**Contact card:** channel name, short hint, external-link icon, consistent target; phone and WhatsApp only use owner-provided public number. Never default to the private authentication email recovered from GitHub.

---

## 16. Content and privacy handoff required from owner

**Missing owner-approved inputs are intentionally placeholders; the developer must not invent them.**

| Item | Required format / decision |
|---|---|
| Public email(s) | Approved `mailto:` destination(s); choose primary recipient |
| Public call number | E.164 phone number for `tel:` if to be displayed |
| WhatsApp | Approved number/link; prefilled message optional, never spammy |
| Telegram / Facebook | Exact public URL or username; hide if absent |
| GitHub / LinkedIn | Approved profile URLs, not public private repo listings |
| CV PDF | Current, reviewed, redacted for public distribution |
| General cover letter | Approved PDF and optional DOCX internal source |
| Certificates | Scans/PDFs, issuer, date, public verification URL if any |
| Portrait photo | Owner-approved real photo or continue with monogram visual |
| Project categories | Sign-off on Production vs Demo vs Lab for every case study |
| Live and demo links | Working HTTPS URLs, test account guidance for demos, owner permission |
| Case-study evidence | Sanitized real diagrams, logs, screenshots, config excerpts, measured metrics |
| Legal/privacy text | Contact-form consent and site privacy policy if needed |
| Domain and hosting | Domain ownership, DNS provider, frontend deployment target, contact endpoint |

**External demos and IP:** do not publish hidden customer endpoints or production dashboards; no real user data in demos. Any use of project names, images, code excerpts or logos from clients/collaborators requires permission appropriate to the intended publication.

---

## 17. Build phases and deliverables

### Phase 1 — Foundations / visual system

Approve this brief, refine final ER vector if needed, create Figma-ready design tokens, site map, reusable components, responsive header/footer, homepage and Work filters. Deliver desktop/tablet/mobile layouts, interaction specs, working logo + favicon. All pages use real or editorially approved placeholder text clearly tagged for replacement.

### Phase 2 — Projects / evidence

Implement CMS/MDX data model, work cards, detail template, architecture SVG viewer, snippet cards, screenshots, link validation and first 3 feature case studies. QA Production/Demo/Lab classification and owner approval.

### Phase 3 — Contact / credentials

Implement `/about`, `/certifications`, `/resume`, `/contact`, document downloads, link actions, optional secure contact form, real uploaded assets and optional timeline/notes.

### Phase 4 — Polish / quality

Accessibility review, reduced-motion checks, responsive edge tests, SEO and OG cards, performance tuning, tests, link scanning, privacy/security review, staged preview and final owner sign-off before deployment.

**Developer deliverables:** source code (Git repository), deployment instructions, environment variable template **without values**, approved visual assets (SVG + PNG), reusable typed project data, accessible diagram component with static fallback, working contact integration if scoped, screenshots or short demo recording, production URL, bug list / test results, and clear explanation of how the owner adds a new project and certificate.

---

## 18. Acceptance checklist (release gate)

**Brand & design**
- [ ] Site looks original and deliberately art-directed, not like a default AI template.
- [ ] Exact spelling `eman ryan` appears in logo; `Eman Ryan` is used consistently in copy.
- [ ] Final SVG logo, icon, favicon and social preview available; tested on warm ivory and white.
- [ ] Color palette follows accessible token roles; body text contrast passes.
- [ ] Typography, spacing, card radius, icon style and imagery are consistent.

**Information architecture & content**
- [ ] Home, Work, Case Study, Labs, Certifications, About, Contact and Resume routes function.
- [ ] Production, Live Demo and Lab categories are clear and accurate.
- [ ] Project titles, tech stack, architecture, role, challenges and evidence are project-specific.
- [ ] Every published screenshot/code excerpt is sanitized and publication-approved.
- [ ] No fabricated uptime/metrics/clients/security ratings or fake live links.
- [ ] New projects and certificates can be added without touching page layout code.

**UX / responsive / accessibility**
- [ ] Mobile navigation, filters, modals, diagrams and buttons work without hover.
- [ ] Keyboard and screen reader navigation fully tested.
- [ ] Reduced-motion preference respected; motion never blocks content.
- [ ] No clipping or unwanted horizontal page scroll at 320, 375, 768, 1024, 1440 widths.
- [ ] External links and file downloads work and have descriptive names.

**Operations**
- [ ] Approved CV / cover letter and certificate PDFs render and download correctly.
- [ ] Contact links point to approved public accounts; form sends and handles errors securely if built.
- [ ] SEO, sitemap, robots, canonical tags and social previews configured.
- [ ] No leaked secrets, certificates/private keys, customer data or internal operations evidence.
- [ ] Build / typecheck / lint / test pass; preview approved; published URL is monitored.

---

## 19. Decisions, options and change management

**Selected direction for the prototype:** warm ivory / Deep Ink / Indigo / Iris / Coral. Final approval after responsive UI mockups and accessibility review.; ER connected-nodes logo and lowercase wordmark; three engineering-work categories; dedicated certificates and document download area; creative but restrained animations; accessible architecture diagrams; many direct contact options; English portfolio copy.

**Optional / phase 2:** dark-mode toggle; engineering notes; CMS admin; advanced graph editing; multilingual Arabic interface; detailed analytics dashboard. These are not dependencies for launch.

**Owner sign-off still needed:** public contact details, real photo, project publication permissions, final category per project, approved certificates/CV/cover letter, domain and demo hosts, launch date, whether to include contact form or direct links only.

**Change policy:** any post-approval revision to color tokens, navigation, hero, or case-study schema must be documented and evaluated on desktop and mobile. Never weaken the truthful-status or privacy constraints to meet a visual deadline.

---

## 20. Quick developer implementation checklist

**Build in this order:** tokens/logo → header/site shell → homepage → `/work` filters → `/work/[slug]` template + diagram → certifications/downloads → About → Contact → SEO/performance/accessibility → launch checklist. Prioritize authenticity and clarity over decorative features. Keep code maintainable and components reusable so the 40-day challenge projects can be published as new content records rather than new page designs.

**Asset directory:** the brand vector and machine-readable color tokens in this handoff are the single source of truth; an earlier teal version must not be reused.

**Included machine-readable handoff:** `assets/design-tokens.json`, `assets/design-tokens.css`, `assets/eman-ryan-logo.svg`, `assets/eman-ryan-icon.svg`, `assets/portfolio-system-concept.svg`.

**Final principle:** This site must make **complex infrastructure understandable, credible and memorable**—with a brand that feels genuinely human.
