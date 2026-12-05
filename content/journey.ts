import type { JourneyMilestone } from "@/lib/content/schema";

export const journey: JourneyMilestone[] = [
  {
    id: "education",
    label: "Education",
    title: "Business Information Systems — IT track",
    description:
      "Bachelor of Business Information Systems at Sadat Academy for Management Sciences, IT track, GPA 3.64. The systems and business foundation behind the infrastructure work.",
    status: "foundation",
  },
  {
    id: "foundations",
    label: "Foundations",
    title: "Web, Linux, and the shape of a request",
    description:
      "Started with web fundamentals and the Linux layer underneath them: files, permissions, services, and the path a request takes before an application sees it.",
    status: "foundation",
  },
  {
    id: "networking",
    label: "Networking",
    title: "Addresses, ports, and the parts that break",
    description:
      "Networking fundamentals added the vocabulary for troubleshooting: addressing, routing, DNS, ports, and the difference between a service that is running and a service that is reachable.",
    status: "foundation",
  },
  {
    id: "containers",
    label: "Practice",
    title: "Containers and repeatable releases",
    description:
      "Moved into Docker, Docker Compose, and multi-stage builds, then into CI pipelines that build and publish an artifact instead of rebuilding hope on every deploy.",
    status: "practice",
  },
  {
    id: "cloud",
    label: "Practice",
    title: "Production platforms on AWS",
    description:
      "Worked with EC2, S3, Route 53, Auto Scaling, CloudWatch, ACM, and GitHub Actions: the delivery path behind a static site, a containerized API, and a production learning platform.",
    status: "practice",
  },
  {
    id: "security",
    label: "Practice",
    title: "Runtime security and the boundary",
    description:
      "Focused on Nginx rate limiting, HTTP 429 responses, input validation, secrets handling, encrypted backups, restore tests, and runtime monitoring with gVisor, Falco, and eBPF.",
    status: "practice",
  },
  {
    id: "platform-lead",
    label: "Practice",
    title: "Platform & DevOps lead — Z-Chain",
    description:
      "Managed cloud infrastructure and CI/CD for a cross-functional team, configured advanced GitHub Actions workflows, and enforced branch protection rulesets for code integrity.",
    status: "practice",
  },
  {
    id: "multi-cloud",
    label: "In progress",
    title: "Azure and the multi-cloud picture",
    description:
      "Currently deepening Azure and multi-cloud operations as a learning path, alongside Kubernetes and high-availability AWS patterns. This is deliberately labeled in progress; it is not presented as production experience.",
    status: "current",
  },
];
