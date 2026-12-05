import type { SkillGroup } from "@/lib/content/schema";

export const skillGroups: SkillGroup[] = [
  {
    id: "cloud-infrastructure",
    title: "Cloud & infrastructure",
    description:
      "AWS delivery, Linux hosts, reverse proxies, and the resource decisions that keep services reachable.",
    order: 1,
    items: [
      {
        name: "AWS",
        appliedIn: [
          "technical-office-application-infrastructure",
          "hindrah-edge-delivery",
          "high-availability-aws",
        ],
        note: "EC2, S3, Route 53, Auto Scaling, Elastic IPs, CloudWatch, Lambda, SNS",
      },
      {
        name: "Terraform",
        appliedIn: ["devops-task-terraform-nginx"],
        note: "Infrastructure as code",
      },
      {
        name: "Linux",
        appliedIn: [
          "technical-office-application-infrastructure",
          "ecommerce-api-containers",
          "secure-container-sandbox",
        ],
      },
      {
        name: "Nginx",
        appliedIn: [
          "technical-office-application-infrastructure",
          "ecommerce-api-containers",
          "skill-up-api-hardening",
        ],
        note: "Reverse proxy, load balancing, rate limiting",
      },
    ],
  },
  {
    id: "ci-cd-automation",
    title: "CI/CD & automation",
    description:
      "Release paths that promote a known artifact, expose their checks, and can be reversed.",
    order: 2,
    items: [
      {
        name: "GitHub Actions",
        appliedIn: [
          "academy-aws-contabo-migration",
          "hindrah-edge-delivery",
          "z-chain-platform",
          "skill-up-api-hardening",
          "devops-task-github-actions",
        ],
      },
      {
        name: "Git",
        appliedIn: ["z-chain-platform"],
        note: "Branch protection and review workflows",
      },
      {
        name: "Jenkins",
        appliedIn: ["devops-task-jenkins-pipeline"],
      },
      {
        name: "Ansible",
        appliedIn: [],
        note: "Training/practice",
      },
      {
        name: "Vercel",
        appliedIn: [],
        note: "Frontend delivery",
      },
    ],
  },
  {
    id: "security-reliability",
    title: "Security, monitoring & testing",
    description:
      "Practical controls at the boundary: runtime isolation, rate limits, validation, backups, load tests, and incident response.",
    order: 3,
    items: [
      {
        name: "Falco + eBPF",
        appliedIn: ["secure-container-sandbox"],
        note: "Runtime threat monitoring",
      },
      {
        name: "gVisor",
        appliedIn: ["secure-container-sandbox"],
        note: "Container isolation with runsc",
      },
      {
        name: "HTTP 429 rate limiting",
        appliedIn: ["skill-up-api-hardening"],
        note: "Nginx edge control",
      },
      {
        name: "Backup & restore",
        appliedIn: ["academy-aws-contabo-migration", "secure-container-sandbox"],
      },
      {
        name: "Automated incident response",
        appliedIn: ["high-availability-aws"],
        note: "AWS Lambda + SNS",
      },
      {
        name: "k6 load testing",
        appliedIn: ["high-availability-aws"],
      },
      {
        name: "Prometheus + Grafana",
        appliedIn: [],
        note: "Monitoring practice",
      },
    ],
  },
  {
    id: "containers-runtime",
    title: "Containers & runtime",
    description:
      "Images, Compose files, multi-stage builds, and the memory limits that decide whether a deploy survives.",
    order: 4,
    items: [
      {
        name: "Docker",
        appliedIn: [
          "technical-office-application-infrastructure",
          "ecommerce-api-containers",
          "secure-container-sandbox",
          "skill-up-api-hardening",
        ],
      },
      {
        name: "Docker Compose",
        appliedIn: [
          "technical-office-application-infrastructure",
          "skill-up-api-hardening",
        ],
      },
      {
        name: "Multi-stage builds",
        appliedIn: ["ecommerce-api-containers"],
      },
      {
        name: "Linux swap & resource limits",
        appliedIn: ["ecommerce-api-containers"],
      },
    ],
  },
  {
    id: "data-observability",
    title: "Data & observability",
    description:
      "The persistence and signals behind the application: databases, caches, logs, and resource checks.",
    order: 5,
    items: [
      {
        name: "MySQL",
        appliedIn: [
          "technical-office-application-infrastructure",
          "academy-aws-contabo-migration",
        ],
      },
      {
        name: "Redis",
        appliedIn: [
          "technical-office-application-infrastructure",
          "academy-aws-contabo-migration",
          "ecommerce-api-containers",
        ],
      },
      {
        name: "Azure SQL Edge / SQL Server",
        appliedIn: ["ecommerce-api-containers"],
      },
      {
        name: "CloudWatch",
        appliedIn: [
          "technical-office-application-infrastructure",
          "high-availability-aws",
        ],
      },
      {
        name: "Logs & resource checks",
        appliedIn: [
          "academy-aws-contabo-migration",
          "ecommerce-api-containers",
          "high-availability-aws",
        ],
      },
    ],
  },
  {
    id: "web-delivery",
    title: "Web delivery & automation",
    description:
      "The path from domain to browser: TLS, reverse proxies, scripts, and the delivery edge.",
    order: 6,
    items: [
      {
        name: "Let's Encrypt / TLS",
        appliedIn: ["technical-office-application-infrastructure"],
      },
      {
        name: "Nginx load balancing",
        appliedIn: ["technical-office-application-infrastructure"],
      },
      {
        name: "Bash & Crontab",
        appliedIn: ["secure-container-sandbox"],
      },
    ],
  },
  {
    id: "learning-path",
    title: "Learning path",
    description:
      "Work in progress, labeled honestly. These are study and practice areas, not production claims.",
    order: 7,
    items: [
      {
        name: "Azure",
        appliedIn: [],
        note: "Learning path — building the multi-cloud picture",
      },
      {
        name: "Multi-cloud operations",
        appliedIn: [],
        note: "Learning path",
      },
    ],
  },
];
