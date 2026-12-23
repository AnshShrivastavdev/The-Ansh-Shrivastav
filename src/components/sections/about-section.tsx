"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Code2, Cpu, GraduationCap, Layers } from "lucide-react"
import { SITE_PROFILE } from "@/data"
import { SectionHeader } from "@/components/shared/section-header"
import { Reveal } from "@/components/shared/reveal"
import ReflectiveCard from "@/components/ui/reflective-card"
import { TextAnimate } from "@/components/ui/text-animate"
import { Highlighter } from "@/components/ui/highlighter"
import { PixelCard } from "@/components/ui/pixel-card"
import { EASE_OUT } from "@/lib/constants"
import type { ThemeMode } from "@/types"

const FACT_ICONS = {
  focus: Code2,
  ai: Layers,
  background: Cpu,
  education: GraduationCap,
} as const

const HIGHLIGHT_TARGETS = [
  { phrase: "web development", action: "underline" as const, delay: 0.35 },
  { phrase: "AI/ML integration", action: "highlight" as const, delay: 0.6 },
]

function renderHighlightedLead(text: string): ReactNode[] {
  let parts: ReactNode[] = [text]
  for (const target of HIGHLIGHT_TARGETS) {
    parts = parts.flatMap((part, idx) => {
      if (typeof part !== "string") return [part]
      const segments = part.split(target.phrase)
      if (segments.length === 1) return [part]
      const nodes: ReactNode[] = []
      segments.forEach((segment, segIdx) => {
        if (segment) nodes.push(segment)
        if (segIdx < segments.length - 1) {
          nodes.push(
            <Highlighter
              key={`${target.phrase}-${idx}-${segIdx}`}
              action={target.action}
              color={
                target.action === "underline"
                  ? "var(--accent)"
                  : "var(--highlighter-mark)"
              }
              delay={target.delay}
              animationDuration={650}
              strokeWidth={2.2}
            >
              {target.phrase}
            </Highlighter>,
          )
        }
      })
      return nodes
    })
  }
  return parts
}

export function AboutSection({ theme = "dark" }: { theme?: ThemeMode }) {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="01 / About me"
          title={"Web Development First,\nEngineered With Depth."}
          description={SITE_PROFILE.professionalHeadline}
          headingClassName="lg:text-7xl"
        />

        <div className="mt-8 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-4" delayMs={80}>
            <div className="mx-auto w-full max-w-[380px] lg:mx-0">
              <ReflectiveCard
                photoSrc={SITE_PROFILE.portraitSrc}
                photoAlt={SITE_PROFILE.portraitAlt}
                photoPosition={SITE_PROFILE.portraitObjectPosition}
                name={SITE_PROFILE.name}
                role="Web Developer · AI/ML Integration"
                badge="Verified"
                status="JEC Jabalpur"
                statusColor="#f2140c"
                idLabel="B.Tech Electrical Engg."
                idValue={SITE_PROFILE.duration}
                theme="dark"
                tint="#f7f3ee"
                metalness={0.95}
                roughness={0.28}
                blurStrength={6}
                shine={1.15}
                bevel={4}
                glare={0.6}
                tiltStrength={12}
                intro={false}
                width="100%"
                height={490}
                radius={18}
              />
              <p className="mt-3 text-center font-mono-label text-xs text-[var(--subtle)] lg:text-left">
                Interactive card · move cursor to tilt
              </p>
            </div>
          </Reveal>

          <Reveal
            className="flex flex-col justify-between lg:col-span-8"
            delayMs={120}
          >
            <div className="max-w-2xl space-y-5 text-base leading-[1.7] text-[var(--muted)] sm:text-lg">
              <motion.p
                initial={
                  prefersReduced
                    ? { opacity: 1, filter: "blur(0px)" }
                    : { opacity: 0, filter: "blur(6px)" }
                }
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.36, ease: EASE_OUT }
                }
                className="text-xl font-medium leading-[1.55] text-[var(--fg)] sm:text-2xl"
              >
                {renderHighlightedLead(SITE_PROFILE.aboutParagraphs[0])}
              </motion.p>
              {SITE_PROFILE.aboutParagraphs.slice(1).map((paragraph, index) => (
                <TextAnimate
                  key={paragraph}
                  animation="blurIn"
                  as="p"
                  by="text"
                  delay={0.08 * (index + 1)}
                >
                  {paragraph}
                </TextAnimate>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2">
              {SITE_PROFILE.aboutFacts.map((fact, idx) => {
                const Icon = FACT_ICONS[fact.key]
                return (
                  <PixelCard
                    key={fact.key}
                    theme={theme}
                    colors={
                      theme === "dark"
                        ? ["#f7f3ee", "#b3b0a9", "#737373"]
                        : ["#14151a", "#525252", "#a3a3a3"]
                    }
                    glowColor={theme === "dark" ? "#a3a3a3" : "#525252"}
                    shape="square"
                    origin="center"
                    gap={5}
                    pixelSize={2}
                    speed={35}
                    revealDuration={600}
                    spotlight={0.5}
                    glow={0.5}
                    opacity={0.35}
                    fade={0.7}
                    trigger="hover"
                    radius={12}
                    clickPulse
                    intro
                    introDelay={idx * 90}
                    className="h-full"
                  >
                    <div className="h-full p-6">
                      <div className="flex items-center gap-2 text-xs font-medium text-[var(--subtle)]">
                        <Icon
                          size={16}
                          strokeWidth={1.5}
                          className="shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        {fact.label}
                      </div>
                      <p className="mt-3 text-sm font-medium text-[var(--fg)] sm:text-base">
                        {fact.value}
                      </p>
                    </div>
                  </PixelCard>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
