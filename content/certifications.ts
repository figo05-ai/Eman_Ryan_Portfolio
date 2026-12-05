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
    id: "cybersecurity-fundamentals-simulation",
    title: "Cybersecurity Fundamentals & Simulation",
    issuer: "Deloitte & Sprints",
    category: "security",
    credentialType: "simulation",
    learningOutcome:
      "Security fundamentals plus a Deloitte/Sprints simulation focused on practical risk and defensive thinking.",
    status: "pending",
    publishApproved: false,
    order: 2,
  },
  {
    id: "network-fundamentals-cisco-huawei",
    title: "Network Fundamentals",
    issuer: "Cisco & Huawei",
    category: "networking",
    credentialType: "training",
    learningOutcome:
      "Networking foundations, addressing, routing, and connectivity troubleshooting.",
    status: "pending",
    publishApproved: false,
    order: 3,
  },
  {
    id: "web-development-iti",
    title: "Web Development",
    issuer: "Information Technology Institute (ITI)",
    category: "web",
    credentialType: "training",
    learningOutcome:
      "Web foundations that later informed deployment, delivery, and infrastructure work.",
    status: "pending",
    publishApproved: false,
    order: 4,
  },
];
