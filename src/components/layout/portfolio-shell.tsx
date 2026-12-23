"use client"

import * as React from "react"
import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero"
import { SiteHeader } from "@/components/navigation/site-header"
import { SectionTransition } from "@/components/navigation/section-transition"
import { SiteFooter } from "@/components/layout/site-footer"
import { ProjectModal } from "@/features/projects/project-modal"
import { AboutSection } from "@/components/sections/about-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { EducationSection } from "@/components/sections/education-section"
import { CertificationsSection } from "@/components/sections/certifications-section"
import { ContactSection } from "@/components/sections/contact-section"
import {
  FEATURED_PROJECTS,
  HELIX_RIBBON_ITEMS,
  NAV_LINKS,
  SECTION_META,
  SITE_PROFILE,
} from "@/data"
import { useTheme } from "@/hooks/use-theme"
import { HEADER_THRESHOLDS } from "@/lib/constants"
import type { PortfolioProject } from "@/types"

export function PortfolioShell() {
  const theme = useTheme()
  const [selectedProject, setSelectedProject] =
    React.useState<PortfolioProject | null>(null)
  const [headerVisible, setHeaderVisible] = React.useState(false)
  const [activeSection, setActiveSection] = React.useState("home")
  const contentStartRef = React.useRef<HTMLDivElement | null>(null)
  const navigateRef = React.useRef<((id: string) => void) | null>(null)

  const handleNavigate = React.useCallback((sectionId: string) => {
    navigateRef.current?.(sectionId)
  }, [])

  React.useEffect(() => {
    const sections = SECTION_META.map((meta) => ({
      id: meta.id,
      el: document.getElementById(meta.id),
    })).filter(
      (entry): entry is { id: string; el: HTMLElement } => entry.el !== null,
    )

    let rafId = 0
    let lastVisible = false
    let lastActive = "home"

    const measure = () => {
      rafId = 0
      const marker = contentStartRef.current
      if (marker) {
        const nextVisible =
          marker.getBoundingClientRect().top <= HEADER_THRESHOLDS.revealOffsetPx
        if (nextVisible !== lastVisible) {
          lastVisible = nextVisible
          setHeaderVisible(nextVisible)
        }
      }
      let current = "home"
      for (const { id, el } of sections) {
        if (
          el.getBoundingClientRect().top <=
          HEADER_THRESHOLDS.activeSectionOffsetPx
        ) {
          current = id
        }
      }
      if (current !== lastActive) {
        lastActive = current
        setActiveSection(current)
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    measure()
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const handleHelixCardClick = React.useCallback((slide: HelixProject) => {
    const match = FEATURED_PROJECTS.find(
      (project) =>
        project.id === slide.projectId || project.title === slide.title,
    )
    if (match) setSelectedProject(match)
  }, [])

  return (
    <main className="w-full bg-[var(--bg)] text-[var(--fg)]">
      <SectionTransition
        effect="slide"
        headerOffset={0}
        onSectionChange={setActiveSection}
        navigateRef={navigateRef}
      />
      <SiteHeader
        visible={headerVisible}
        activeSection={activeSection}
        theme={theme}
        onNavigate={handleNavigate}
      />

      <HelixRibbonHero
        id="home"
        screens={4}
        greeting={SITE_PROFILE.greeting}
        name={SITE_PROFILE.displayName}
        portrait={SITE_PROFILE.portraitSrc}
        portraitAlt={SITE_PROFILE.portraitAlt}
        projects={HELIX_RIBBON_ITEMS}
        brand={SITE_PROFILE.name}
        links={[...NAV_LINKS]}
        cta={SITE_PROFILE.secondaryCta}
        count={SITE_PROFILE.heroCountLabel}
        bio={SITE_PROFILE.tagline}
        supportingText={SITE_PROFILE.heroDescription}
        primaryCta={SITE_PROFILE.primaryCta}
        secondaryCta={SITE_PROFILE.secondaryCta}
        scrollHint="Scroll to explore ↓"
        background="#f2140c"
        foreground="#f7f3ee"
        autoPlay={false}
        fontHref={null}
        onProjectClick={handleHelixCardClick}
      />

      <div ref={contentStartRef} className="relative z-10 bg-[var(--bg)]">
        <AboutSection theme={theme} />
        <SkillsSection theme={theme} />
        <ProjectsSection
          theme={theme}
          onSelectProject={setSelectedProject}
        />
        <ExperienceSection theme={theme} />
        <EducationSection />
        <CertificationsSection theme={theme} />
        <ContactSection theme={theme} />
        <SiteFooter theme={theme} />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  )
}
