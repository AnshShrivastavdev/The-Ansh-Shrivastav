import { ArrowUp } from "lucide-react"
import { SITE_PROFILE } from "@/data"
import { FooterDock } from "@/components/shared/footer-dock"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import type { ThemeMode } from "@/types"

interface SiteFooterProps {
  theme?: ThemeMode
}

export function SiteFooter({ theme = "dark" }: SiteFooterProps) {
  return (
    <footer className="relative z-20 border-t border-[var(--border)] bg-[var(--footer-bg)]">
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

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row sm:items-center sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-2xl tracking-wide text-[var(--fg)] uppercase">
            {SITE_PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[var(--subtle)]">
            {SITE_PROFILE.professionalHeadline}
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row sm:items-end sm:gap-4">
          <FooterDock theme={theme} />
          <a
            href="#home"
            className="inline-flex h-[46px] shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-xs font-medium text-[var(--fg)] transition-colors duration-150 hover:border-[var(--accent)]/60 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:mb-[7px]"
          >
            Top
            <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
