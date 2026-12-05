import type { JourneyMilestone } from "@/lib/content/schema";

export const journey: JourneyMilestone[] = [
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
      "Networking training added the vocabulary for troubleshooting: addressing, routing, DNS, ports, and the difference between a service that is running and a service that is reachable.",
    status: "foundation",
  },
  {
    id: "containers",
    label: "Practice",
    title: "Containers and repeatable releases",
    description:
      "Moved into Docker, Compose, and multi-stage builds, then into CI pipelines that build and publish an artifact instead of rebuilding hope on every deploy.",
    status: "practice",
  },
  {
    id: "cloud",
    label: "Practice",
    title: "Cloud delivery on AWS",
    description:
      "Worked with EC2, S3, CloudFront, ACM, and GitHub Actions: the practical delivery path behind a static site, a containerized API, and a migrated platform.",
    status: "practice",
  },
  {
    id: "security",
    label: "Practice",
    title: "Security at the boundary",
    description:
      "Focused on Nginx rate limiting, input validation, secrets handling, encrypted backups, and restore tests — the controls that decide whether a deployment is defensible.",
    status: "practice",
  },
  {
    id: "multi-cloud",
    label: "In progress",
    title: "Azure and the multi-cloud picture",
    description:
      "Currently deepening Azure and multi-cloud operations as a learning path. This is deliberately labeled in progress; it is not presented as production experience.",
    status: "current",
  },
];
