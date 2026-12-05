import { z } from "zod";

export const projectCategorySchema = z.enum(["production", "live-demo", "lab"]);
export type ProjectCategory = z.infer<typeof projectCategorySchema>;

export const verificationStatusSchema = z.enum([
  "approved",
  "pending",
  "in-progress",
]);
export type VerificationStatus = z.infer<typeof verificationStatusSchema>;

export const visualVariantSchema = z.enum([
  "migration",
  "edge",
  "containers",
  "api",
  "pipeline",
  "terraform",
  "app",
  "monitoring",
]);
export type VisualVariant = z.infer<typeof visualVariantSchema>;

export const architectureLayerSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
});

export const architectureNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  layer: z.string().min(1),
  description: z.string().min(1),
  meta: z.string().optional(),
});

export const architectureEdgeSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  label: z.string().optional(),
});

export const architectureSchema = z
  .object({
    kind: z.enum(["evidence", "logical"]),
    caption: z.string().min(1),
    layers: z.array(architectureLayerSchema).min(2),
    nodes: z.array(architectureNodeSchema).min(2),
    edges: z.array(architectureEdgeSchema).min(1),
  })
  .superRefine((architecture, ctx) => {
    const layerIds = new Set(architecture.layers.map((layer) => layer.id));
    const nodeIds = new Set(architecture.nodes.map((node) => node.id));

    for (const node of architecture.nodes) {
      if (!layerIds.has(node.layer)) {
        ctx.addIssue({
          code: "custom",
          message: `Architecture node "${node.id}" references unknown layer "${node.layer}".`,
        });
      }
    }

    for (const edge of architecture.edges) {
      if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) {
        ctx.addIssue({
          code: "custom",
          message: `Architecture edge "${edge.from} → ${edge.to}" references an unknown node.`,
        });
      }
    }
  });

export type Architecture = z.infer<typeof architectureSchema>;

export const outcomeSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  note: z.string().optional(),
});

export const codeSampleSchema = z.object({
  language: z.string().min(1),
  file: z.string().min(1),
  caption: z.string().optional(),
  code: z.string().min(1),
  sanitized: z.literal(true),
});

export type CodeSample = z.infer<typeof codeSampleSchema>;

export const opsNoteSchema = z.object({
  security: z.string().optional(),
  backups: z.string().optional(),
  releases: z.string().optional(),
  monitoring: z.string().optional(),
  limitations: z.string().optional(),
});

export const projectSeoSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
});

export const projectSchema = z.object({
  slug: z
    .string()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase kebab-case slug."),
  title: z.string().min(3),
  shortSummary: z.string().min(20),
  category: projectCategorySchema,
  featured: z.boolean(),
  featuredOrder: z.number().int().nonnegative().optional(),
  order: z.number().int().nonnegative(),
  collaborationType: z.enum(["client", "team", "personal", "training"]),
  role: z.string().min(2),
  stack: z.array(z.string().min(1)).min(1),
  tags: z.array(z.string().min(1)).default([]),
  dates: z.string().min(1).optional(),
  visual: visualVariantSchema,
  imageUrl: z.string().min(1).nullable().optional(),
  imageAlt: z.string().optional(),
  gallery: z
    .array(
      z.object({
        url: z.string().min(1),
        alt: z.string().min(1),
        caption: z.string().optional(),
      }),
    )
    .optional(),
  statusNote: z.string().optional(),
  problem: z.string().min(20),
  approach: z.string().min(20),
  tradeoffs: z.array(z.string().min(1)).default([]),
  outcomes: z.array(outcomeSchema).default([]),
  architecture: architectureSchema.optional(),
  architectureMermaid: z.string().optional(),
  architectureCaption: z.string().optional(),
  sections: z
    .object({
      context: z.boolean().default(true),
      architecture: z.boolean().default(true),
      challenge: z.boolean().default(true),
      outcomes: z.boolean().default(true),
      proof: z.boolean().default(true),
      gallery: z.boolean().default(true),
      takeaways: z.boolean().default(true),
    })
    .optional(),
  customSections: z
    .array(
      z.object({
        title: z.string().min(2),
        body: z.string().min(2),
      }),
    )
    .optional(),
  codeSamples: z.array(codeSampleSchema).default([]),
  liveUrl: z.string().url().optional(),
  repoUrl: z.string().url().optional(),
  demoNotice: z.string().optional(),
  ops: opsNoteSchema.optional(),
  takeaways: z.array(z.string().min(1)).default([]),
  publishApproved: z.boolean(),
  verification: verificationStatusSchema,
  seo: projectSeoSchema.optional(),
});

export type Project = z.infer<typeof projectSchema>;

export const certificationCategorySchema = z.enum([
  "cloud",
  "devops",
  "security",
  "networking",
  "web",
  "other",
]);
export type CertificationCategory = z.infer<
  typeof certificationCategorySchema
>;

export const certificationSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(3),
  issuer: z.string().min(2),
  issuedAt: z.string().optional(),
  category: certificationCategorySchema,
  credentialType: z.enum([
    "certification",
    "diploma",
    "course",
    "simulation",
    "training",
  ]),
  learningOutcome: z.string().min(10),
  details: z.string().optional(),
  fileUrl: z.string().url().nullable().optional(),
  verifyUrl: z.string().url().nullable().optional(),
  imageUrl: z.string().min(1).nullable().optional(),
  imageAlt: z.string().optional(),
  status: z.enum(["verified", "pending"]),
  publishApproved: z.boolean(),
  order: z.number().int().nonnegative(),
});

export type Certification = z.infer<typeof certificationSchema>;

export const storySchema = z.object({
  slug: z
    .string()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(3),
  summary: z.string().min(20),
  problem: z.string().min(20),
  decision: z.string().min(20),
  outcome: z.string().min(20),
  lesson: z.string().min(10),
  projectSlug: z.string().optional(),
  tags: z.array(z.string().min(1)).default([]),
  publishApproved: z.boolean(),
  order: z.number().int().nonnegative(),
});

export type Story = z.infer<typeof storySchema>;

export const skillItemSchema = z.object({
  name: z.string().min(1),
  appliedIn: z.array(z.string()).default([]),
  note: z.string().optional(),
});

export const skillGroupSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(2),
  description: z.string().min(10),
  items: z.array(skillItemSchema).min(1),
  order: z.number().int().nonnegative(),
});

export type SkillGroup = z.infer<typeof skillGroupSchema>;

export const journeyMilestoneSchema = z.object({
  id: z.string().min(2),
  label: z.string().min(2),
  title: z.string().min(2),
  description: z.string().min(20),
  status: z.enum(["foundation", "practice", "current", "next"]),
});

export type JourneyMilestone = z.infer<typeof journeyMilestoneSchema>;

export const contactChannelsSchema = z.object({
  email: z.string().email().nullable(),
  phone: z.string().nullable(),
  whatsapp: z.string().nullable(),
  telegram: z.string().nullable(),
  facebook: z.string().url().nullable(),
  github: z.string().url().nullable(),
  linkedin: z.string().url().nullable(),
});

export type ContactChannels = z.infer<typeof contactChannelsSchema>;


export const siteProfileSchema = z.object({
  name: z.string().min(2),
  displayName: z.string().min(2),
  role: z.string().min(2),
  headline: z.string().min(10),
  subheadline: z.string().min(20),
  positioning: z.string().min(20),
  intro: z.string().min(40),
  about: z.array(z.string().min(20)).min(1),
  journey: z.array(journeyMilestoneSchema).optional(),
  currentlyExploring: z.array(z.string().min(2)).default([]),
  contact: contactChannelsSchema,
  downloads: z.object({
    cv: z.string().nullable(),
    coverLetter: z.string().nullable(),
  }),
  location: z.string().nullable(),
  availability: z.string().nullable(),
  portraitUrl: z.string().nullable(),
});

export type SiteProfile = z.infer<typeof siteProfileSchema>;

export const contactRequestSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  inquiryType: z.enum(["client", "job", "collaboration", "other"]),
  message: z.string().trim().min(20).max(4000),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(""),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

