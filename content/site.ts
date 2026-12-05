import type { SiteProfile } from "@/lib/content/schema";
import { journey } from "@/content/journey";

export const siteProfile: SiteProfile = {
  name: "Eman Ryan",
  displayName: "Eman Ryan",
  role: "Cloud & DevSecOps Engineer",
  headline: "Cloud systems, beautifully engineered.",
  subheadline:
    "I'm Eman Ryan — a Cloud & DevSecOps Engineer focused on reliable deployments, infrastructure automation, practical security, and the monitoring that keeps systems honest.",
  positioning:
    "Cloud & DevSecOps engineering for systems that need to stay explainable, recoverable, and calm under pressure.",
  intro:
    "I work on the layer between an application and the people who depend on it: AWS infrastructure, Linux hosts, containers, reverse proxies, release pipelines, runtime security, backups, and the monitoring that makes a deployment observable.",
  about: [
    "I'm a Cloud & DevSecOps Engineer with hands-on experience across AWS infrastructure, Linux administration, containerized delivery, and production troubleshooting. My work sits close to the boundary where an application meets its environment: the reverse proxy, the container image, the release path, the backup, and the rollback.",
    "I care about systems that can be explained. A deployment is not finished when it works once; it is finished when the next person can see what changed, reproduce it, and reverse it. That is the standard I bring to infrastructure work.",
    "My practice spans AWS delivery, Docker Compose, Nginx, Laravel/MySQL/Redis, GitHub Actions, runtime security with gVisor, Falco, and eBPF, and observability with CloudWatch, Prometheus, and Grafana. I document the work as case studies rather than a wall of logos.",
  ],
  journey,
  currentlyExploring: [
    "Azure and multi-cloud operations",
    "Kubernetes and runtime security",
    "High-availability AWS patterns",
  ],
  contact: {
    email: "emanlaryan27@gmail.com",
    phone: "+20 100 661 9439",
    whatsapp: null,
    telegram: null,
    facebook: null,
    github: "https://github.com/emanryandev",
    linkedin: "https://www.linkedin.com/in/eman-alaa-685207398",
  },
  downloads: {
    cv: "/downloads/eman-ryan-cv.pdf",
    coverLetter: null,
  },
  location: null,
  availability: null,
  portraitUrl: null,
};
