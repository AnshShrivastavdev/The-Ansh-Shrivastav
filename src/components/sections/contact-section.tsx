import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react"
import { CONTACT_INFO, SITE_PROFILE } from "@/data"
import { ContactForm } from "@/features/contact/contact-form"
import { SectionHeader } from "@/components/shared/section-header"
import { Reveal } from "@/components/shared/reveal"
import { TextAnimate } from "@/components/ui/text-animate"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import { cn } from "@/lib/utils"
import type { ThemeMode } from "@/types"

interface ContactSectionProps {
  theme?: ThemeMode
}

const CONTACT_CHANNELS = [
  {
    key: "email",
    label: "Email",
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    icon: Mail,
    external: false,
    accented: true,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    value: CONTACT_INFO.linkedinLabel,
    href: CONTACT_INFO.linkedinUrl,
    icon: Linkedin,
    external: true,
    accented: false,
  },
  {
    key: "github",
    label: "GitHub",
    value: CONTACT_INFO.githubHandle,
    href: CONTACT_INFO.githubUrl,
    icon: Github,
    external: true,
    accented: false,
  },
] as const

export function ContactSection({ theme = "dark" }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <FlickeringGrid
          className="absolute inset-0 z-0 size-full"
          squareSize={4}
          gridGap={6}
          color={theme === "dark" ? "#525252" : "#737373"}
          maxOpacity={0.3}
          flickerChance={0.1}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="07 / Contact"
          title={CONTACT_INFO.heading}
          headingClassName="leading-[0.94] lg:text-7xl"
        />

        <div className="mt-8 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-16">
          <Reveal
            className="flex flex-col justify-between lg:col-span-5"
            delayMs={60}
          >
            <div>
              <TextAnimate
                animation="blurIn"
                as="p"
                by="text"
                className="text-lg leading-relaxed text-[var(--fg)]"
              >
                {CONTACT_INFO.description}
              </TextAnimate>
              <TextAnimate
                animation="blurIn"
                as="p"
                by="text"
                delay={0.08}
                className="mt-4 text-sm leading-relaxed text-[var(--muted)]"
              >
                Open to web development internships, full-stack and AI-integrated projects, RTL Design / VLSI opportunities, and technical collaborations.
              </TextAnimate>

              <div className="mt-8 space-y-3">
                {CONTACT_CHANNELS.map((channel) => {
                  const Icon = channel.icon
                  return (
                    <a
                      key={channel.key}
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={cn(
                        "flex items-center justify-between rounded-xl border bg-[var(--surface)] px-5 py-4 transition-colors duration-150 hover:bg-[var(--surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                        channel.accented
                          ? "border-[var(--accent)]/40 hover:border-[var(--accent)]"
                          : "border-[var(--border)] hover:border-[var(--border-strong)]",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                            channel.accented
                              ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                              : "border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]",
                          )}
                        >
                          <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-[var(--subtle)]">
                            {channel.label}
                          </span>
                          <span className="block truncate text-sm font-medium text-[var(--fg)]">
                            {channel.value}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="shrink-0 text-[var(--muted)]"
                        aria-hidden="true"
                      />
                    </a>
                  )
                })}
              </div>
            </div>

            <p className="mt-8 font-mono-label text-xs text-[var(--subtle)]">
              {SITE_PROFILE.college} · {SITE_PROFILE.location}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={120}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
