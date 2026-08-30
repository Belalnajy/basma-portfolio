import { z } from 'zod'
import { images, type ImageKey } from './generated/images'

/** A string that exists in both site languages. */
export const localized = z.object({
  en: z.string().min(1),
  ar: z.string().min(1),
})
export type Localized = z.infer<typeof localized>

const imageKey = z.string().refine((key): key is ImageKey => key in images, {
  message: 'Unknown image key — run `npm run assets` and check the manifest.',
})

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Expected a #rrggbb colour')

export const platform = z.enum(['web', 'mobile', 'web-mobile'])
export type Platform = z.infer<typeof platform>

export const screen = z.object({
  image: imageKey,
  alt: localized,
  caption: localized.optional(),
  /** Screens marked `feature` get a wider slot in the case-study gallery. */
  feature: z.boolean().default(false),
})
export type Screen = z.infer<typeof screen>

export const processStep = z.object({
  title: localized,
  body: localized,
})

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: localized,
  /** Short name for cards and navigation. */
  shortTitle: localized,
  tagline: localized,
  client: localized,
  industry: localized,
  platform,
  /** Where the product ships, e.g. "Egypt". */
  market: localized,
  /** Languages the PRODUCT itself was designed in. */
  productLanguages: z.array(z.enum(['ar', 'en'])).min(1),

  /** Null until the designer confirms it — the UI then hides the field. */
  year: z.number().int().min(2000).max(2100).nullable(),
  role: localized,
  tools: z.array(z.string()).min(1),
  liveUrl: z.string().url().nullable(),

  /** Tier 1 renders the full case study; tier 2 renders a compact showcase. */
  tier: z.union([z.literal(1), z.literal(2)]),
  featured: z.boolean(),
  order: z.number().int(),

  /** Drives the case-study hero band and the card hover tint. */
  palette: z.object({ bg: hex, accent: hex, fg: hex }),

  cover: imageKey,
  /** Wide visual for the case-study hero. Falls back to `cover`. */
  hero: imageKey.nullable().default(null),
  screens: z.array(screen).min(1),

  overview: localized,
  challenge: localized,
  process: z.array(processStep),
  solution: localized,
  highlights: z.array(localized).min(2).max(6),
  /** Only ever set from real, designer-supplied results. */
  outcome: localized.nullable().default(null),
})

export type ProjectInput = z.input<typeof projectSchema>
export type Project = z.output<typeof projectSchema>

export const experienceSchema = z.object({
  id: z.string(),
  role: localized,
  organisation: localized,
  period: localized,
  location: localized,
  points: z.array(localized).min(1),
})
export type Experience = z.infer<typeof experienceSchema>

export const educationSchema = z.object({
  degree: localized,
  institution: localized,
  period: localized,
  detail: localized.nullable(),
})

export const skillGroupSchema = z.object({
  title: localized,
  items: z.array(localized).min(1),
})

export const certificationSchema = z.object({
  id: z.string(),
  title: localized,
  issuer: localized,
  issuedOn: localized,
  /** Public verification page, when the issuer provides one. */
  verifyUrl: z.string().url().nullable(),
  /** Scan or badge image served from /public/docs. */
  asset: z.string().nullable(),
})
export type Certification = z.infer<typeof certificationSchema>

export const siteSchema = z.object({
  name: z.string(),
  displayName: localized,
  role: localized,
  location: localized,
  email: z.string().email(),
  availability: localized.nullable(),
  socials: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      url: z.string().url(),
    }),
  ),
  bio: z.object({
    short: localized,
    long: z.array(localized),
  }),
  capabilities: z.array(localized),
  tools: z.array(z.string()),
  skillGroups: z.array(skillGroupSchema),
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  languages: z.array(z.object({ name: localized, level: localized })),
  certifications: z.array(certificationSchema),
  approach: z.array(processStep),
})
export type Site = z.infer<typeof siteSchema>

/**
 * Parses content at module load so a typo fails the build rather than
 * rendering a broken page.
 */
export function defineProject(input: ProjectInput): Project {
  const result = projectSchema.safeParse(input)
  if (!result.success) {
    throw new Error(
      `Invalid project "${input.slug}":\n${z.prettifyError(result.error)}`,
    )
  }
  return result.data
}
