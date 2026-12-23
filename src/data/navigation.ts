import type { NavLink, SectionMeta } from "@/types"

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
]

/** Single source of truth for scroll-spy and directional section transitions. */
export const SECTION_META: SectionMeta[] = [
  { id: "home", index: "00", label: "Home" },
  { id: "about", index: "01", label: "About me" },
  { id: "skills", index: "02", label: "Technical skills" },
  { id: "projects", index: "03", label: "Featured projects" },
  { id: "experience", index: "04", label: "Experience" },
  { id: "education", index: "05", label: "Education" },
  { id: "certifications", index: "06", label: "Certifications" },
  { id: "contact", index: "07", label: "Contact" },
]
