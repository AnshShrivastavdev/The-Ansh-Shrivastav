"use client"

import * as React from "react"
import { SKILL_CATEGORIES } from "@/data"
import { buildSkillBentoItems } from "@/features/skills/skill-card-content"
import { TECH_LOGOS } from "@/features/skills/tech-logos"
import { SectionHeader } from "@/components/shared/section-header"
import LogoLoop from "@/components/ui/logo-loop"
import MagicBento from "@/components/ui/magic-bento"
import type { ThemeMode } from "@/types"

interface SkillsSectionProps {
  theme?: ThemeMode
}

export function SkillsSection({ theme = "dark" }: SkillsSectionProps) {
  const items = React.useMemo(() => buildSkillBentoItems(SKILL_CATEGORIES), [])

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border)] bg-[var(--bg-alt)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="02 / Technical skills"
          title={"Full-Stack Toolkit\n& Engineering Depth"}
          description="Software engineering and modern web technologies paired with ML integration and an Electrical Engineering, digital systems, and VLSI foundation."
        />

        <div className="border-b border-[var(--border)] py-6 text-[var(--fg)] sm:py-8">
          <LogoLoop
            logos={TECH_LOGOS}
            speed={80}
            direction="left"
            logoHeight={28}
            gap={56}
            hoverSpeed={0}
            magnify={0.35}
            labels="inline"
            muted={0.55}
            fadeOut
            fadeOutWidth={0.14}
            scrollBoost={0.55}
            draggable
            ariaLabel="Technologies and tools used by Ansh Shrivastav"
          />
        </div>

        <div className="mt-8 sm:mt-10">
          <MagicBento
            items={items}
            columns={4}
            rowHeight={220}
            autoRowHeight
            gap={16}
            radius={20}
            theme={theme}
            glowColor={theme === "dark" ? "#f2140c" : "#cf1109"}
            enableBorderGlow
            enableSpotlight
            spotlightRadius={600}
            clickEffect
            enableStars
            enableTilt
            textAutoHide={false}
          />
        </div>
      </div>
    </section>
  )
}
