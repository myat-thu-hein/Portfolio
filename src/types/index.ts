/* ==================================================================
   Shared types for the portfolio's content (src/data/*).
   ================================================================== */

export type Lang = 'en' | 'my' | 'th' | 'ja'

/**
 * Text that can optionally be translated.
 * - A plain string is shown in every language.
 * - An object must contain `en`; missing languages fall back to English.
 */
export type LocalizedString = string | ({ en: string } & Partial<Record<Exclude<Lang, 'en'>, string>>)

/** Visual identity used by skill categories and project categories. */
export type ColorTheme = 'blue' | 'violet' | 'cyan' | 'emerald' | 'amber'

/* ---------------------------- Skills ---------------------------- */

export interface Skill {
  name: string
}

export interface SkillGroup {
  /** Key into the UI dictionary (skills.groups.*) */
  label: 'frontend' | 'backend' | 'database' | 'practices' | 'tools' | 'support' | 'networking' | 'topics'
  skills: Skill[]
}

export type SkillCategoryId = 'fullstack' | 'uiux' | 'it' | 'cloud'

export interface SkillCategory {
  id: SkillCategoryId
  theme: ColorTheme
  title: LocalizedString
  description: LocalizedString
  groups: SkillGroup[]
  /** An area you are currently learning: shown with a "Currently learning" label, not as experience. */
  learning?: boolean
}

/* --------------------------- Projects --------------------------- */

export type ProjectCategory = 'fullstack' | 'uiux' | 'cloud' | 'it' | 'academic'

export interface ProjectScreenshot {
  /** Path to an image in /public (e.g. '/images/projects/my-app-1.webp'). Leave empty for a placeholder frame. */
  src?: string
  alt: string
  caption?: string
}

export interface ProjectCaseStudy {
  overview: string
  problem: string
  objectives: string[]
  architecture: {
    summary: string
    /** Optional diagram image in /public */
    diagram?: string
    /** Building blocks of the system, rendered as a simple flow */
    components?: { name: string; description: string }[]
  }
  responsibilities: string[]
  process: { title: string; description: string }[]
  challenges: { challenge: string; solution: string }[]
  screenshots: ProjectScreenshot[]
  results: string[]
  learnings: string[]
}

export interface Project {
  /** URL-friendly id, used for /projects/<slug> */
  slug: string
  /** Shows a "Placeholder" badge. Set to false (or delete) once real content is added. */
  isPlaceholder?: boolean
  title: string
  /** 1–2 sentence description shown on the card */
  summary: LocalizedString
  /** Optional shorter, one-line description used on the CV (falls back to the English summary) */
  cvSummary?: string
  /** First category is treated as the primary one (sets the accent colour) */
  categories: ProjectCategory[]
  technologies: string[]
  /** Optional one-line summary of what YOU did (shown on the case-study page) */
  contribution?: string
  role?: string
  team?: string
  duration?: string
  /** Optional image in /public (16:10, 640px wide). Without it, a generated cover is shown. */
  thumbnail?: string
  /** Optional srcset for the thumbnail, e.g. '/images/projects/app-640.webp 640w, /images/projects/app-1280.webp 1280w' */
  thumbnailSrcSet?: string
  links: { github?: string; demo?: string }
  /** Optional case study: adds a page at /projects/<slug> and a "Case study" button on the card */
  caseStudy?: ProjectCaseStudy
}

/* --------------------------- Education -------------------------- */

export interface EducationEntry {
  institution: LocalizedString
  degree: LocalizedString
  status: 'studying' | 'completed'
  /** Current academic year (1-based). Used for the year label and progress tracker. */
  currentYear?: number
  /** Total years in the programme. */
  totalYears?: number
  /** Graduation year (expected, or actual when status is 'completed') */
  expectedGraduation: number
  location?: LocalizedString
  website?: string
}

/* ------------------------- Certifications ----------------------- */

export interface Certification {
  isPlaceholder?: boolean
  /** Certification name, e.g. 'Google IT Support Professional Certificate' */
  title: string
  /** Issuing organisation, e.g. Google, Coursera, Cisco Networking Academy, Microsoft, AWS */
  issuer: string
  /** Optional link where the credential can be verified */
  credentialUrl?: string
  /** Optional credential / certificate ID */
  credentialId?: string
  /** Optional certificate image in /public/images/certifications (website only) */
  image?: string
}

/* --------------------------- Languages -------------------------- */

export interface LanguageSkill {
  /** e.g. 'English' */
  name: string
  /** e.g. 'Native', 'Intermediate', 'Conversational', 'JLPT N4' */
  level: string
}

/* --------------------------- Strengths -------------------------- */

export interface Strength {
  id: string
  icon: 'puzzle' | 'brain' | 'shuffle' | 'users' | 'message' | 'book' | 'scan' | 'telescope'
  title: LocalizedString
  description: LocalizedString
}
