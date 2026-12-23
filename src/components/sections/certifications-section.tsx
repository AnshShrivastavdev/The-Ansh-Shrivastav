import { ArrowUpRight } from "lucide-react"
import { CERTIFICATION_ITEMS } from "@/data"
import { SectionHeader } from "@/components/shared/section-header"
import { Reveal } from "@/components/shared/reveal"

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative border-t border-[var(--border)] bg-[var(--bg-alt)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="06 / Certifications"
          title={"Certifications &\nVerified Learning"}
          description="Selected coursework, industry simulations, and cloud learning credentials"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {CERTIFICATION_ITEMS.map((cert, idx) => (
            <Reveal
              key={cert.index}
              delayMs={idx * 60}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
                    {cert.index} / {cert.issuer}
                  </span>
                  <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-medium text-[var(--fg)]">
                  {cert.title}
                </h3>

                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  {cert.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]"
                        aria-hidden="true"
                      />
                      <span>{detail.replace(/\.$/, "")}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--border)] pt-4">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    View credential
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="font-mono-label text-xs text-[var(--subtle)]">
                    Credential link pending
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
