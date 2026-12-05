import type { SkillGroup } from "@/lib/content/schema";

export const skillGroups: SkillGroup[] = [
  {
    id: "cloud-infrastructure",
    title: "Cloud & infrastructure",
    description:
      "Linux hosts, cloud delivery, reverse proxies, and the resource decisions that keep services reachable.",
    order: 1,
    items: [
      {
        name: "AWS",
        appliedIn: ["hindrah-edge-delivery", "academy-aws-contabo-migration"],
        note: "EC2, S3, CloudFront, ACM",
      },
      {
        name: "Contabo",
        appliedIn: ["academy-aws-contabo-migration"],
      },
      {
        name: "Linux",
        appliedIn: [
          "academy-aws-contabo-migration",
          "ecommerce-api-containers",
          "gym-management-demo",
        ],
      },
      {
        name: "Nginx",
        appliedIn: [
          "academy-aws-contabo-migration",
          "ecommerce-api-containers",
          "skill-up-api-hardening",
        ],
        note: "Reverse proxy, rate limiting",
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
          "devops-task-github-actions",
        ],
      },
      {
        name: "Jenkins",
        appliedIn: ["devops-task-jenkins-pipeline"],
      },
      {
        name: "Terraform",
        appliedIn: ["devops-task-terraform-nginx"],
        note: "Local Docker provider",
      },
      {
        name: "Docker Hub / GHCR",
        appliedIn: [
          "devops-task-github-actions",
          "academy-aws-contabo-migration",
        ],
      },
    ],
  },
  {
    id: "security-reliability",
    title: "Security & reliability",
    description:
      "Practical controls at the boundary: rate limits, validation, secrets, backups, and restore checks.",
    order: 3,
    items: [
      {
        name: "Rate limiting",
        appliedIn: ["skill-up-api-hardening"],
        note: "Nginx edge control",
      },
      {
        name: "Input validation",
        appliedIn: ["skill-up-api-hardening"],
      },
      {
        name: "Backup & restore",
        appliedIn: ["academy-aws-contabo-migration"],
      },
      {
        name: "Secrets handling",
        appliedIn: [
          "academy-aws-contabo-migration",
          "devops-task-github-actions",
        ],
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
          "academy-aws-contabo-migration",
          "ecommerce-api-containers",
          "gym-management-demo",
        ],
      },
      {
        name: "Docker Compose",
        appliedIn: ["skill-up-api-hardening"],
      },
      {
        name: "Multi-stage builds",
        appliedIn: ["ecommerce-api-containers"],
      },
      {
        name: "Container resource limits",
        appliedIn: ["ecommerce-api-containers", "gym-management-demo"],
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
          "academy-aws-contabo-migration",
          "technical-office-application-infrastructure",
        ],
      },
      {
        name: "Redis",
        appliedIn: [
          "academy-aws-contabo-migration",
          "technical-office-application-infrastructure",
        ],
      },
      {
        name: "SQL Server",
        appliedIn: ["ecommerce-api-containers", "gym-management-demo"],
      },
      {
        name: "Logs & resource checks",
        appliedIn: [
          "academy-aws-contabo-migration",
          "ecommerce-api-containers",
        ],
      },
    ],
  },
  {
    id: "learning-path",
    title: "Learning path",
    description:
      "Work in progress, labeled honestly. These are study and practice areas, not production claims.",
    order: 6,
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
      {
        name: "Ansible",
        appliedIn: [],
        note: "Learning path — configuration automation",
      },
    ],
  },
];
