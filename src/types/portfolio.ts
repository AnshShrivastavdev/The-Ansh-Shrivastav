export type ThemeMode = "dark" | "light"

export type ProjectCategoryTag = "Full-Stack" | "AI / ML" | "Hardware"

export interface ProjectMediaItem {
  src: string
  alt: string
  caption: string
}

export interface PortfolioProject {
  id: string
  index: string
  title: string
  categoryLabel: string
  filterTags: ProjectCategoryTag[]
  statusBadge?: string
  /** Hardware/secondary projects render more compactly so web development leads. */
  secondary?: boolean
  shortDescription: string
  highlights: string[]
  technologies: string[]
  imageSrc: string
  gallery?: ProjectMediaItem[]
  placeholderPathHint: string
  isPlaceholder: boolean
  liveUrl?: string
  githubUrl?: string
  note?: string
}

export interface HelixSlideItem {
  src: string
  title: string
  projectId?: string
}

export interface SkillCategory {
  index: string
  title: string
  subtitle: string
  tier: "primary" | "supporting" | "background"
  items: string[]
}

export interface ExperienceItem {
  index: string
  organization: string
  shortOrg?: string
  role: string
  type: string
  duration?: string
  domain?: string
  statusBadge?: string
  featured?: boolean
  description: string
  focusAreas?: string[]
}

export interface CertificationItem {
  index: string
  issuer: string
  title: string
  badge: string
  details: string[]
  credentialUrl: string
}

export interface EducationItem {
  institution: string
  degree: string
  duration: string
  location: string
  year: string
}

export interface NavLink {
  label: string
  href: `#${string}`
}

export interface SectionMeta {
  id: string
  index: string
  label: string
}

export interface AboutFact {
  key: "focus" | "ai" | "background" | "education"
  label: string
  value: string
}
