import type { Project } from "@/lib/content/schema";

export const projects: Project[] = [
  {
    slug: "academy-aws-contabo-migration",
    title: "Academy platform — AWS to Contabo migration",
    shortSummary:
      "A controlled move of a live learning platform from AWS to Contabo, with containerized releases, encrypted backups, and a rollback path that does not depend on memory.",
    category: "production",
    featured: true,
    featuredOrder: 1,
    order: 1,
    collaborationType: "client",
    role: "Cloud & DevOps engineering",
    stack: [
      "AWS",
      "Contabo",
      "Docker",
      "GHCR",
      "GitHub Actions",
      "Nginx",
      "Laravel",
      "MySQL",
      "Redis",
    ],
    tags: ["Migration", "Containers", "CI/CD", "Backups"],
    visual: "migration",
    statusNote:
      "Owner verification pending. This case study describes the documented implementation; it does not claim live uptime or measurements that were not recorded.",
    problem:
      "The platform was running on AWS, but the operating model needed to be smaller, cheaper, and easier to reason about without giving up recovery or rollback. A migration that only moved files would have moved the risk with them.",
    approach:
      "Mapped the runtime and its dependencies, containerized the application, published images to GHCR, and documented a release path that promotes an exact image digest. Backups were encrypted, and a restore test was treated as part of the migration rather than an afterthought.",
    tradeoffs: [
      "A smaller host leaves less headroom, so container limits and build memory have to be planned instead of discovered during a release.",
      "Digest-based releases are slower to promote than mutable tags, but they make a rollback unambiguous.",
    ],
    outcomes: [
      {
        label: "Release path",
        value: "Image digest promoted through GitHub Actions and GHCR",
        note: "The exact artifact is known before it reaches the host.",
      },
      {
        label: "Recovery",
        value: "Encrypted backup and restore procedure documented",
        note: "The restore step is part of the migration record.",
      },
      {
        label: "Rollback",
        value: "Previous image digest retained",
        note: "A controlled return does not depend on rebuilding from memory.",
      },
    ],
    architecture: {
      kind: "evidence",
      caption:
        "Deployment architecture of this implementation. Runtime, delivery, and recovery paths are shown together.",
      layers: [
        { id: "client", label: "Clients" },
        { id: "edge", label: "Edge" },
        { id: "app", label: "Application" },
        { id: "data", label: "Data" },
        { id: "delivery", label: "Delivery & recovery" },
      ],
      nodes: [
        {
          id: "visitors",
          label: "Visitors",
          layer: "client",
          description: "Public traffic to the learning platform.",
        },
        {
          id: "nginx",
          label: "Nginx",
          layer: "edge",
          description: "Reverse proxy and entry point for the application.",
        },
        {
          id: "laravel",
          label: "Laravel app",
          layer: "app",
          description: "Primary application runtime inside a container.",
        },
        {
          id: "worker",
          label: "Queue worker",
          layer: "app",
          description: "Background work separated from web requests.",
        },
        {
          id: "mysql",
          label: "MySQL",
          layer: "data",
          description: "Primary relational data store.",
        },
        {
          id: "redis",
          label: "Redis",
          layer: "data",
          description: "Cache and queue backing service.",
        },
        {
          id: "actions",
          label: "GitHub Actions",
          layer: "delivery",
          description: "Build and release workflow.",
        },
        {
          id: "ghcr",
          label: "GHCR",
          layer: "delivery",
          description:
            "Container image registry; releases are promoted by digest.",
        },
        {
          id: "backups",
          label: "Encrypted backups",
          layer: "delivery",
          description:
            "Backup path used in the documented restore procedure.",
        },
      ],
      edges: [
        { from: "visitors", to: "nginx" },
        { from: "nginx", to: "laravel" },
        { from: "laravel", to: "mysql" },
        { from: "laravel", to: "redis" },
        { from: "redis", to: "worker", label: "jobs" },
        { from: "actions", to: "ghcr" },
        { from: "ghcr", to: "laravel", label: "deploy" },
        { from: "laravel", to: "backups", label: "backup" },
      ],
    },
    codeSamples: [],
    ops: {
      security:
        "Deployment secrets stay in the environment, not in the image or the repository.",
      backups: "Encrypted backups with a documented restore procedure.",
      releases:
        "Image digests are promoted through GitHub Actions and GHCR; the previous digest is retained for rollback.",
      monitoring: "Post-release service and resource checks.",
      limitations:
        "No uptime or recovery-time figure is claimed here. The documented procedure is the evidence.",
    },
    takeaways: [
      "A migration is a recovery exercise before it is a hosting exercise.",
      "Promoting an exact artifact makes rollback a decision instead of an investigation.",
      "Smaller hosts are not automatically simpler; they make resource planning more explicit.",
    ],
    publishApproved: true,
    verification: "pending",
  },
  {
    slug: "hindrah-edge-delivery",
    title: "Hindrah — edge delivery with S3, CloudFront, and ACM",
    shortSummary:
      "A React/Vite storefront delivered through S3, CloudFront, and ACM, with GitHub Actions handling the asset release and cache invalidation.",
    category: "production",
    featured: true,
    featuredOrder: 2,
    order: 2,
    collaborationType: "client",
    role: "Cloud delivery & automation",
    stack: [
      "AWS S3",
      "CloudFront",
      "ACM",
      "GitHub Actions",
      "React",
      "Vite",
    ],
    tags: ["CDN", "Static delivery", "CI/CD", "HTTPS"],
    visual: "edge",
    statusNote:
      "Owner verification pending. The delivery path is documented from the project brief; no live uptime claim is made.",
    problem:
      "Static assets needed a delivery path that was fast, HTTPS-only, and repeatable without manual uploads. A manual S3 sync would have worked once and become tribal knowledge immediately after.",
    approach:
      "Built the release around GitHub Actions, uploaded versioned assets to S3, invalidated CloudFront, and kept TLS termination at ACM. Cache behavior was treated as part of the release design, not a setting to fix later.",
    tradeoffs: [
      "CDN invalidation adds a small delay to releases; versioned assets and cache headers reduce the need for broad invalidations.",
      "A managed edge removes server maintenance but adds provider-specific behavior that has to be documented.",
    ],
    outcomes: [
      {
        label: "Delivery",
        value: "HTTPS delivery through CloudFront and ACM",
        note: "TLS is terminated at the managed edge.",
      },
      {
        label: "Release",
        value: "Automated asset build and upload with GitHub Actions",
        note: "No manual S3 sync in the documented path.",
      },
      {
        label: "Cache",
        value: "Targeted CloudFront invalidation after a release",
        note: "The cache is part of the deploy, not an afterthought.",
      },
    ],
    architecture: {
      kind: "evidence",
      caption:
        "Static delivery architecture described in the project brief. The managed edge is CloudFront with an ACM certificate.",
      layers: [
        { id: "client", label: "Clients" },
        { id: "edge", label: "Edge" },
        { id: "storage", label: "Storage" },
        { id: "delivery", label: "Delivery" },
      ],
      nodes: [
        {
          id: "visitors",
          label: "Visitors",
          layer: "client",
          description: "Browsers requesting the storefront.",
        },
        {
          id: "cloudfront",
          label: "CloudFront",
          layer: "edge",
          description: "CDN and HTTPS entry point.",
        },
        {
          id: "acm",
          label: "ACM certificate",
          layer: "edge",
          description: "Managed TLS certificate for the distribution.",
        },
        {
          id: "s3",
          label: "S3 assets",
          layer: "storage",
          description: "Versioned static assets built from the frontend.",
        },
        {
          id: "actions",
          label: "GitHub Actions",
          layer: "delivery",
          description: "Build and release workflow.",
        },
        {
          id: "vite",
          label: "Vite build",
          layer: "delivery",
          description: "Frontend production build.",
        },
      ],
      edges: [
        { from: "visitors", to: "cloudfront" },
        { from: "cloudfront", to: "s3", label: "origin" },
        { from: "acm", to: "cloudfront", label: "TLS" },
        { from: "actions", to: "vite", label: "build" },
        { from: "vite", to: "s3", label: "upload" },
        { from: "actions", to: "cloudfront", label: "invalidate" },
      ],
    },
    codeSamples: [],
    ops: {
      security: "HTTPS-only delivery with a managed ACM certificate.",
      backups: "Source and build artifacts remain reproducible from Git.",
      releases:
        "GitHub Actions builds the frontend, uploads versioned assets, and invalidates the CDN.",
      monitoring:
        "Release verification is manual and documented; no uptime figure is claimed.",
      limitations:
        "The case study documents the delivery path, not a measured performance benchmark.",
    },
    takeaways: [
      "A cache is part of the deployment contract.",
      "Versioned assets make invalidation a narrow operation instead of a global reset.",
      "Managed edge delivery removes servers, not the need to understand the path.",
    ],
    publishApproved: true,
    verification: "pending",
  },
  {
    slug: "ecommerce-api-containers",
    title: "E-Commerce API — containers, Nginx, and a memory limit",
    shortSummary:
      "A production-style .NET API with a multi-stage container build, Nginx in front, SQL and Redis behind, and a memory problem worth documenting.",
    category: "live-demo",
    featured: true,
    featuredOrder: 3,
    order: 3,
    collaborationType: "personal",
    role: "Containerization & runtime troubleshooting",
    stack: [".NET", "Docker", "Nginx", "SQL Server", "Redis", "Linux"],
    tags: ["Containers", "Reverse proxy", "Memory", "API"],
    visual: "containers",
    statusNote:
      "Live demo candidate. Pending secure rework, validation, and owner approval. No live link is published.",
    problem:
      "The API needed a reproducible container build and a reverse proxy, but the runtime footprint had to fit a constrained host. A build that succeeds on a laptop is not the same thing as a runtime that survives a small server.",
    approach:
      "Used a multi-stage Docker build to separate build and runtime layers, put Nginx in front of the API, and traced memory pressure through the container and host limits. SQL and Redis were mapped as explicit runtime dependencies rather than hidden assumptions.",
    tradeoffs: [
      "A multi-stage build keeps the runtime image smaller but makes the build stage more resource-hungry.",
      "Nginx adds a hop, but it also gives rate limiting, request boundaries, and a clean place to terminate client traffic.",
    ],
    outcomes: [
      {
        label: "Build",
        value: "Multi-stage Docker image",
        note: "Build tooling stays out of the runtime layer.",
      },
      {
        label: "Edge",
        value: "Nginx reverse proxy in front of the API",
        note: "A single, documented entry point.",
      },
      {
        label: "Runtime",
        value: "Memory pressure documented and traced",
        note: "The investigation is part of the case study, not a hidden fix.",
      },
      {
        label: "Dependencies",
        value: "SQL Server and Redis mapped explicitly",
        note: "The demo's runtime surface is visible.",
      },
    ],
    architecture: {
      kind: "logical",
      caption:
        "Logical architecture of the containerized API. The demo is pending secure rework and owner approval.",
      layers: [
        { id: "client", label: "Clients" },
        { id: "edge", label: "Edge" },
        { id: "app", label: "Application" },
        { id: "data", label: "Data" },
      ],
      nodes: [
        {
          id: "client",
          label: "API client",
          layer: "client",
          description: "Consumer of the HTTP API.",
        },
        {
          id: "nginx",
          label: "Nginx",
          layer: "edge",
          description: "Reverse proxy and request boundary.",
        },
        {
          id: "api",
          label: ".NET API",
          layer: "app",
          description: "Containerized application runtime.",
        },
        {
          id: "sql",
          label: "SQL Server",
          layer: "data",
          description: "Relational persistence.",
        },
        {
          id: "redis",
          label: "Redis",
          layer: "data",
          description: "Cache and transient state.",
        },
      ],
      edges: [
        { from: "client", to: "nginx" },
        { from: "nginx", to: "api" },
        { from: "api", to: "sql" },
        { from: "api", to: "redis" },
      ],
    },
    codeSamples: [],
    demoNotice:
      "Demo environment pending secure rework — no live link is published.",
    ops: {
      security:
        "The demo is not presented as production-ready; secure rework is a release gate.",
      backups:
        "Database persistence is part of the demo setup; no recovery claim is made.",
      releases:
        "The container image is built from a multi-stage Dockerfile.",
      monitoring:
        "Memory behavior was investigated at the container and host level.",
      limitations:
        "No throughput, latency, or uptime figures are claimed.",
    },
    takeaways: [
      "The build stage is part of the runtime budget.",
      "A reverse proxy is a boundary, not decoration.",
      "Naming a demo a demo is a security and credibility decision.",
    ],
    publishApproved: true,
    verification: "pending",
  },
  {
    slug: "technical-office-application-infrastructure",
    title: "Technical Office Academy — application infrastructure",
    shortSummary:
      "Application infrastructure for a learning platform: Docker, Nginx, Laravel, MySQL, Redis, and the operational details that keep a deployment boring.",
    category: "production",
    featured: false,
    order: 4,
    collaborationType: "client",
    role: "Application infrastructure",
    stack: ["Docker", "Nginx", "Laravel", "MySQL", "Redis", "Linux"],
    tags: ["Infrastructure", "Containers", "Operations"],
    visual: "app",
    statusNote:
      "Owner verification pending. This is a logical infrastructure view based on the documented stack.",
    problem:
      "The application needed a runtime that could be operated rather than merely started: a reverse proxy, a database, a cache, and a clear place for background work.",
    approach:
      "Organized the runtime around Docker, Nginx, Laravel, MySQL, and Redis. The deployment model kept the web process, background work, and data services legible to the next operator.",
    tradeoffs: [
      "A multi-service deployment is easier to reason about than a single opaque host, but it requires explicit health checks and resource planning.",
      "Keeping familiar open-source components lowers operational novelty; it does not remove the need for documentation.",
    ],
    outcomes: [
      {
        label: "Runtime",
        value: "Containerized application services",
        note: "Web, data, and cache services have explicit roles.",
      },
      {
        label: "Edge",
        value: "Nginx in front of the application",
        note: "A single entry point for HTTP traffic.",
      },
      {
        label: "Operations",
        value: "Service responsibilities documented",
        note: "The deployment can be explained without opening a terminal first.",
      },
    ],
    architecture: {
      kind: "logical",
      caption:
        "Logical application infrastructure based on the documented stack. It is not a claim about a specific host layout.",
      layers: [
        { id: "client", label: "Clients" },
        { id: "edge", label: "Edge" },
        { id: "app", label: "Application" },
        { id: "data", label: "Data" },
      ],
      nodes: [
        {
          id: "visitors",
          label: "Visitors",
          layer: "client",
          description: "Learners and administrators using the platform.",
        },
        {
          id: "nginx",
          label: "Nginx",
          layer: "edge",
          description: "Reverse proxy and HTTP entry point.",
        },
        {
          id: "laravel",
          label: "Laravel app",
          layer: "app",
          description: "Primary application runtime.",
        },
        {
          id: "mysql",
          label: "MySQL",
          layer: "data",
          description: "Primary relational data store.",
        },
        {
          id: "redis",
          label: "Redis",
          layer: "data",
          description: "Cache and queue backing service.",
        },
      ],
      edges: [
        { from: "visitors", to: "nginx" },
        { from: "nginx", to: "laravel" },
        { from: "laravel", to: "mysql" },
        { from: "laravel", to: "redis" },
      ],
    },
    codeSamples: [],
    ops: {
      security:
        "The application sits behind a reverse proxy; secrets are kept in the deployment environment.",
      backups: "Database backup is part of the operating checklist.",
      releases: "Application releases are container-based.",
      monitoring: "Service health and resource use are checked after release.",
      limitations:
        "The logical view does not expose private host details or client infrastructure.",
    },
    takeaways: [
      "A deployment is easier to operate when each service has one job.",
      "The reverse proxy is part of the application boundary.",
      "Documentation is an operational dependency.",
    ],
    publishApproved: true,
    verification: "pending",
  },
  {
    slug: "skill-up-api-hardening",
    title: "Skill-Up API — hardening the edge",
    shortSummary:
      "An API hardening pass: Docker Compose, Nginx rate limiting, validation, and a team penetration-test review before the demo could be called ready.",
    category: "live-demo",
    featured: false,
    order: 5,
    collaborationType: "team",
    role: "API hardening & deployment",
    stack: ["API", "Docker Compose", "Nginx", "SQL", "Security"],
    tags: ["Security", "Rate limiting", "Validation", "Docker"],
    visual: "api",
    statusNote:
      "Live demo candidate. Final validation and owner approval are pending. No live link is published.",
    problem:
      "The API needed a safer edge and clearer validation before it could be shown as a demo. A working endpoint is not the same thing as a defensible one.",
    approach:
      "Put Nginx in front of the API, added rate limiting, tightened input validation, and worked through the team's penetration-test feedback. The goal was not to claim production readiness; it was to make the demo's boundaries honest and testable.",
    tradeoffs: [
      "Rate limiting at the edge protects the application but can surprise legitimate clients if the thresholds are undocumented.",
      "Validation adds work to every endpoint, but it moves failures to a predictable place.",
    ],
    outcomes: [
      {
        label: "Edge",
        value: "Rate limiting configured in Nginx",
        note: "Abuse resistance sits in front of the application.",
      },
      {
        label: "Input",
        value: "Validation tightened across the API",
        note: "Malformed requests fail before business logic.",
      },
      {
        label: "Review",
        value: "Team penetration-test feedback mapped to fixes",
        note: "The demo remains a demo until the remaining issues are closed.",
      },
    ],
    architecture: {
      kind: "logical",
      caption:
        "Logical request path for the hardened demo API. The edge is Nginx with rate limiting.",
      layers: [
        { id: "client", label: "Clients" },
        { id: "edge", label: "Edge" },
        { id: "app", label: "Application" },
        { id: "data", label: "Data" },
      ],
      nodes: [
        {
          id: "client",
          label: "API client",
          layer: "client",
          description: "Consumer of the API.",
        },
        {
          id: "nginx",
          label: "Nginx + limits",
          layer: "edge",
          description: "Reverse proxy with request rate limiting.",
        },
        {
          id: "api",
          label: "Application API",
          layer: "app",
          description: "Validated application endpoints.",
        },
        {
          id: "db",
          label: "SQL database",
          layer: "data",
          description: "Persistent application data.",
        },
      ],
      edges: [
        { from: "client", to: "nginx" },
        { from: "nginx", to: "api" },
        { from: "api", to: "db" },
      ],
    },
    codeSamples: [],
    demoNotice:
      "Demo environment pending final validation — no live link is published.",
    ops: {
      security:
        "Rate limiting and validation are release gates; the demo is not labeled production.",
      backups: "Database persistence is part of the demo setup.",
      releases: "Docker Compose provides the runtime boundary.",
      monitoring: "Penetration-test findings are tracked as fixes, not hidden.",
      limitations:
        "No security score or uptime figure is claimed.",
    },
    takeaways: [
      "A rate limit is a product decision as much as a security control.",
      "Validation belongs before business logic.",
      "A demo becomes credible when its boundaries are labeled.",
    ],
    publishApproved: true,
    verification: "pending",
  },
  {
    slug: "gym-management-demo",
    title: "Gym management system — EC2 and container trade-offs",
    shortSummary:
      "A containerized .NET application on EC2, with the database and resource trade-offs documented alongside the deployment.",
    category: "live-demo",
    featured: false,
    order: 6,
    collaborationType: "personal",
    role: "Deployment",
    stack: [".NET", "EC2", "Docker", "SQL Server", "Linux"],
    tags: ["EC2", "Containers", "Resources"],
    visual: "monitoring",
    statusNote:
      "Live demo candidate. Resource trade-offs are documented; no live link is published.",
    problem:
      "A demo deployment had to fit a single EC2 instance without hiding the resource trade-offs. The application and its data needs compete for the same budget.",
    approach:
      "Containerized the application, ran it on EC2, and documented the database and memory choices instead of pretending the host had unlimited room.",
    tradeoffs: [
      "A single host keeps the demo simple and affordable, but it concentrates failure and resource pressure.",
      "Running the database alongside the application reduces moving parts while making the host budget more important.",
    ],
    outcomes: [
      {
        label: "Deployment",
        value: "Containerized .NET application on EC2",
        note: "The runtime is reproducible.",
      },
      {
        label: "Resources",
        value: "Database and memory trade-offs documented",
        note: "The demo's limits are visible.",
      },
      {
        label: "Status",
        value: "Demo, not production",
        note: "The label stays honest.",
      },
    ],
    architecture: {
      kind: "logical",
      caption:
        "Logical demo topology. The EC2 host carries both the application container and the database for this exercise.",
      layers: [
        { id: "client", label: "Clients" },
        { id: "host", label: "Host" },
        { id: "app", label: "Application" },
        { id: "data", label: "Data" },
      ],
      nodes: [
        {
          id: "browser",
          label: "Browser",
          layer: "client",
          description: "Demo user interface.",
        },
        {
          id: "ec2",
          label: "EC2 instance",
          layer: "host",
          description: "Single Linux host for the demo.",
        },
        {
          id: "container",
          label: ".NET container",
          layer: "app",
          description: "Containerized application runtime.",
        },
        {
          id: "sql",
          label: "SQL Server",
          layer: "data",
          description: "Database running alongside the demo application.",
        },
      ],
      edges: [
        { from: "browser", to: "ec2" },
        { from: "ec2", to: "container" },
        { from: "container", to: "sql" },
      ],
    },
    codeSamples: [],
    demoNotice: "Demo environment — no live link is published.",
    ops: {
      security:
        "The demo uses a restricted host boundary; it is not presented as a production service.",
      backups: "Database persistence is local to the demo host.",
      releases: "Container-based deployment.",
      monitoring: "Host resource use is part of the demo notes.",
      limitations: "Single-host failure domain; no uptime claim.",
    },
    takeaways: [
      "A demo host is still a production decision for someone.",
      "Resource trade-offs should be visible before they become outages.",
      "Simple topology is not the same as unlimited capacity.",
    ],
    publishApproved: true,
    verification: "pending",
  },
  {
    slug: "devops-task-github-actions",
    title: "DevOps Task 1 — GitHub Actions to Docker Hub",
    shortSummary:
      "A small CI exercise: build a Docker image on GitHub Actions and push it to Docker Hub.",
    category: "lab",
    featured: false,
    order: 7,
    collaborationType: "training",
    role: "Lab",
    stack: ["GitHub Actions", "Docker", "Docker Hub"],
    tags: ["CI", "Containers", "Lab"],
    visual: "pipeline",
    statusNote: "Training lab. The pipeline scope is limited to image build and push.",
    problem:
      "The exercise was to make a container image build repeatably in CI and publish it to a registry without manual steps.",
    approach:
      "Wrote a GitHub Actions workflow that checks out the repository, builds the Docker image, authenticates to Docker Hub with repository secrets, and pushes the tagged image.",
    tradeoffs: [
      "The lab stops at build and push; it does not claim a deployment or a running environment.",
      "Registry credentials live in repository secrets, not in the workflow file.",
    ],
    outcomes: [
      {
        label: "Workflow",
        value: "GitHub Actions builds the image",
        note: "The build is repeatable in CI.",
      },
      {
        label: "Registry",
        value: "Image pushed to Docker Hub",
        note: "The artifact is available outside the runner.",
      },
      {
        label: "Scope",
        value: "Build and push only",
        note: "No deployment claim.",
      },
    ],
    architecture: {
      kind: "logical",
      caption: "Training pipeline. The scope ends at the container registry.",
      layers: [
        { id: "source", label: "Source" },
        { id: "ci", label: "CI" },
        { id: "registry", label: "Registry" },
      ],
      nodes: [
        {
          id: "git",
          label: "Git push",
          layer: "source",
          description: "Change pushed to the repository.",
        },
        {
          id: "actions",
          label: "GitHub Actions",
          layer: "ci",
          description: "Workflow runner.",
        },
        {
          id: "build",
          label: "Docker build",
          layer: "ci",
          description: "Image build step.",
        },
        {
          id: "registry",
          label: "Docker Hub",
          layer: "registry",
          description: "Published container image.",
        },
      ],
      edges: [
        { from: "git", to: "actions" },
        { from: "actions", to: "build" },
        { from: "build", to: "registry" },
      ],
    },
    codeSamples: [],
    ops: {
      security: "Registry credentials are stored as repository secrets.",
      backups: "Source and workflow live in Git.",
      releases: "Image tags are produced by the workflow.",
      monitoring: "Workflow status is the primary signal.",
      limitations: "No deployment or runtime monitoring in this lab.",
    },
    takeaways: [
      "The first pipeline is mostly about failure modes.",
      "A registry is a deployment boundary, not a deployment.",
      "Secrets belong in the platform, not the YAML.",
    ],
    publishApproved: true,
    verification: "approved",
  },
  {
    slug: "devops-task-jenkins-pipeline",
    title: "DevOps Task 2 — Jenkins pipeline fundamentals",
    shortSummary:
      "A Jenkins pipeline exercise with simulated stages, labeled as simulated so it is not mistaken for a real deployment.",
    category: "lab",
    featured: false,
    order: 8,
    collaborationType: "training",
    role: "Lab",
    stack: ["Jenkins", "Pipeline", "Git"],
    tags: ["Jenkins", "Pipeline", "Lab"],
    visual: "pipeline",
    statusNote:
      "Training lab. Stages after checkout are simulated and labeled as such.",
    problem:
      "The exercise was to understand pipeline structure without pretending a simulated deployment was a real release.",
    approach:
      "Built a Jenkins pipeline with checkout, build, test, and deploy stages. The deployment stage is explicitly simulated in the lab, and the notes say so.",
    tradeoffs: [
      "Simulation keeps the exercise self-contained but does not produce production evidence.",
      "A familiar pipeline structure is useful for learning; it still needs real environments to become operational.",
    ],
    outcomes: [
      {
        label: "Structure",
        value: "Checkout, build, test, deploy stages",
        note: "The pipeline is readable end to end.",
      },
      {
        label: "Honesty",
        value: "Deploy stage labeled simulated",
        note: "No false production claim.",
      },
      {
        label: "Artifact",
        value: "Lab notes and pipeline definition",
        note: "The exercise is reproducible.",
      },
    ],
    architecture: {
      kind: "logical",
      caption:
        "Training pipeline. The deploy stage is simulated and does not represent a real environment.",
      layers: [
        { id: "source", label: "Source" },
        { id: "pipeline", label: "Pipeline" },
        { id: "note", label: "Scope" },
      ],
      nodes: [
        {
          id: "git",
          label: "Git",
          layer: "source",
          description: "Source repository.",
        },
        {
          id: "jenkins",
          label: "Jenkins",
          layer: "pipeline",
          description: "Pipeline controller.",
        },
        {
          id: "checkout",
          label: "Checkout",
          layer: "pipeline",
          description: "Source checkout stage.",
        },
        {
          id: "build",
          label: "Build",
          layer: "pipeline",
          description: "Build stage.",
        },
        {
          id: "test",
          label: "Test",
          layer: "pipeline",
          description: "Test stage.",
        },
        {
          id: "deploy",
          label: "Deploy",
          layer: "pipeline",
          description: "Deployment stage in the exercise.",
        },
        {
          id: "simulated",
          label: "Simulated",
          layer: "note",
          description:
            "The deploy stage is simulated; no real environment is claimed.",
        },
      ],
      edges: [
        { from: "git", to: "jenkins" },
        { from: "jenkins", to: "checkout" },
        { from: "checkout", to: "build" },
        { from: "build", to: "test" },
        { from: "test", to: "deploy" },
        { from: "deploy", to: "simulated", label: "label" },
      ],
    },
    codeSamples: [],
    ops: {
      security: "Lab credentials are local to the exercise.",
      backups: "The pipeline definition lives in the lab repository.",
      releases: "Deploy stage is simulated.",
      monitoring: "Jenkins build status is the signal.",
      limitations: "No real deployment evidence is claimed.",
    },
    takeaways: [
      "Simulated stages still teach real sequencing.",
      "The label is part of the artifact.",
      "A pipeline is only operational when its environment is real.",
    ],
    publishApproved: true,
    verification: "approved",
  },
  {
    slug: "devops-task-terraform-nginx",
    title: "DevOps Task 3 — Terraform and a local Nginx container",
    shortSummary:
      "Terraform provisioning a local Nginx container: a small exercise in state, providers, and repeatable infrastructure.",
    category: "lab",
    featured: false,
    order: 9,
    collaborationType: "training",
    role: "Lab",
    stack: ["Terraform", "Docker", "Nginx"],
    tags: ["Terraform", "IaC", "Lab"],
    visual: "terraform",
    statusNote:
      "Training lab. The Docker provider is local; no cloud infrastructure is claimed.",
    problem:
      "The exercise was to describe infrastructure as code and let Terraform create it, instead of running the same Docker command by hand.",
    approach:
      "Used the Terraform Docker provider to define an Nginx container, applied the plan, and inspected the resulting state. The exercise is intentionally local and small.",
    tradeoffs: [
      "A local provider keeps the exercise fast and safe, but it does not exercise cloud IAM, networking, or remote state.",
      "State is still state: even a small project teaches the cost of drift.",
    ],
    outcomes: [
      {
        label: "Declarative",
        value: "Nginx container defined in Terraform",
        note: "The resource is reproducible.",
      },
      {
        label: "Provider",
        value: "Docker provider applied locally",
        note: "No cloud account required.",
      },
      {
        label: "Lesson",
        value: "State and drift demonstrated",
        note: "The smallest Terraform project still has a lifecycle.",
      },
    ],
    architecture: {
      kind: "logical",
      caption:
        "Training topology. Terraform uses the local Docker provider to create an Nginx container.",
      layers: [
        { id: "config", label: "Configuration" },
        { id: "provider", label: "Provider" },
        { id: "runtime", label: "Runtime" },
      ],
      nodes: [
        {
          id: "terraform",
          label: "Terraform config",
          layer: "config",
          description: "Declarative resource definition.",
        },
        {
          id: "docker-provider",
          label: "Docker provider",
          layer: "provider",
          description: "Terraform provider for local Docker.",
        },
        {
          id: "docker",
          label: "Local Docker",
          layer: "runtime",
          description: "Docker engine on the lab machine.",
        },
        {
          id: "nginx",
          label: "Nginx container",
          layer: "runtime",
          description: "Container created by Terraform.",
        },
      ],
      edges: [
        { from: "terraform", to: "docker-provider" },
        { from: "docker-provider", to: "docker" },
        { from: "docker", to: "nginx" },
      ],
    },
    codeSamples: [],
    ops: {
      security: "Local-only exercise; no cloud credentials are used.",
      backups: "State remains local to the lab.",
      releases: "Terraform apply creates the container.",
      monitoring: "Docker and Terraform output are the signals.",
      limitations: "No remote state or cloud infrastructure is claimed.",
    },
    takeaways: [
      "The smallest Terraform project still has state.",
      "A provider is an interface to a real system.",
      "Local labs are useful when their scope is labeled.",
    ],
    publishApproved: true,
    verification: "approved",
  },
];
