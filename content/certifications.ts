import type { Certification } from "@/lib/content/schema";

export const certifications: Certification[] = [
  {
    id: "devops-engineer-diploma",
    title: "DevOps Engineer Diploma",
    issuer: "Issuer pending verification",
    category: "devops",
    credentialType: "diploma",
    learningOutcome:
      "Structured DevOps practice across Linux, containers, CI/CD, and delivery fundamentals.",
    status: "pending",
    publishApproved: false,
    order: 1,
  },
  {
    id: "cybersecurity-fundamentals-sprints",
    title: "Cybersecurity Fundamentals",
    issuer: "Sprints",
    category: "security",
    credentialType: "course",
    learningOutcome:
      "Security fundamentals with a focus on practical risk, access, and defensive thinking.",
    status: "pending",
    publishApproved: false,
    order: 2,
  },
  {
    id: "deloitte-cyber-job-simulation",
    title: "Deloitte Cyber Job Simulation",
    issuer: "Forage",
    category: "security",
    credentialType: "simulation",
    learningOutcome:
      "A job simulation covering security analysis and consulting-style problem solving.",
    status: "pending",
    publishApproved: false,
    order: 3,
  },
  {
    id: "huawei-cloud-networking",
    title: "Cloud & Networking Learning Path",
    issuer: "Huawei",
    category: "cloud",
    credentialType: "training",
    learningOutcome:
      "Cloud and networking foundations applied to infrastructure and connectivity concepts.",
    status: "pending",
    publishApproved: false,
    order: 4,
  },
  {
    id: "iti-cisco-networking",
    title: "Networking Training",
    issuer: "ITI / Cisco",
    category: "networking",
    credentialType: "training",
    learningOutcome:
      "Networking fundamentals, addressing, routing, and troubleshooting practice.",
    status: "pending",
    publishApproved: false,
    order: 5,
  },
  {
    id: "iti-web-development",
    title: "Web Development Training",
    issuer: "ITI",
    category: "web",
    credentialType: "training",
    learningOutcome:
      "Web foundations that later informed deployment, delivery, and infrastructure work.",
    status: "pending",
    publishApproved: false,
    order: 6,
  },
];
