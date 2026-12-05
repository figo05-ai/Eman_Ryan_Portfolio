import type { Story } from "@/lib/content/schema";

export const stories: Story[] = [
  {
    slug: "build-ran-out-of-memory",
    title: "The build that ran out of memory",
    summary:
      "A constrained host made the build stage compete with the application. The fix was not a bigger machine; it was a cleaner boundary.",
    problem:
      "A build on a small host was competing with the running application for memory. The deploy failed at the point where it was least convenient to debug, and retrying the same command only reproduced the pressure.",
    decision:
      "Separate the build from the runtime path, cap the resources each stage can use, and make the release promote an already-built artifact instead of rebuilding on the host. The host stopped being part of the build's blast radius.",
    outcome:
      "The release path became repeatable, and the memory limits were documented instead of guessed. The application did not need a larger host to get a more predictable deploy.",
    lesson:
      "The build stage is part of the runtime budget. If it runs on the same box as the application, it is an operational dependency.",
    projectSlug: "technical-office-application-infrastructure",
    tags: ["Memory", "Builds", "Release path"],
    publishApproved: true,
    order: 1,
  },
  {
    slug: "rate-limits-are-a-product-decision",
    title: "Rate limits are a product decision",
    summary:
      "Adding a limit at Nginx looked like a security task. It was really a decision about who the API is for.",
    problem:
      "An API demo needed an edge that could absorb abusive traffic without pretending the application was ready for production. A limit that is too tight breaks legitimate clients; a limit that is too loose is decoration.",
    decision:
      "Put Nginx in front, add rate limiting, tighten validation, and work through the team's penetration-test feedback before calling the demo ready. The thresholds and the remaining risks were written down.",
    outcome:
      "The edge controls and validation checklist became part of the demo's release gate. The app stayed a demo, which was the honest label.",
    lesson:
      "A rate limit is a product decision as much as a security control. Document the threshold and the failure mode.",
    projectSlug: "skill-up-api-hardening",
    tags: ["Nginx", "Rate limiting", "Security"],
    publishApproved: true,
    order: 2,
  },
  {
    slug: "cache-is-part-of-the-deploy",
    title: "The cache is part of the deploy",
    summary:
      "A static release is not finished when the upload completes. It is finished when the edge is serving the right version.",
    problem:
      "A static frontend release could upload successfully and still leave visitors on an older asset. The deployment looked green while the cache told a different story.",
    decision:
      "Treat the CDN as part of the release path: version the assets, upload them to S3, and invalidate CloudFront deliberately instead of hoping the cache expires in time.",
    outcome:
      "The release path now includes the edge. Cache behavior is a documented step, not a post-deploy surprise.",
    lesson:
      "If the user receives it through a cache, the cache is part of the deployment.",
    projectSlug: "hindrah-edge-delivery",
    tags: ["CloudFront", "CDN", "Deploy"],
    publishApproved: true,
    order: 3,
  },
];
