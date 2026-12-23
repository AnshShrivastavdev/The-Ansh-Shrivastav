import type { ReactNode } from "react"
import DecryptedText from "@/components/ui/decrypted-text"
import { TextAnimate } from "@/components/ui/text-animate"
import { Reveal } from "@/components/shared/reveal"
import { SECTION_HEADING_DECRYPT } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow: string
  title: string
  description?: string
  descriptionClassName?: string
  headingClassName?: string
  /** Optional right-hand slot (e.g. project filter tabs). */
  aside?: ReactNode
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  descriptionClassName,
  headingClassName,
  aside,
  className,
}: SectionHeaderProps) {
  return (
    <Reveal>
      <div
        className={cn(
          "flex flex-col gap-3 border-b border-[var(--border)] pb-5 sm:gap-4 sm:pb-8",
          aside
            ? "gap-6 lg:flex-row lg:items-end lg:justify-between"
            : description
              ? "md:flex-row md:items-end md:justify-between"
              : undefined,
          className,
        )}
      >
        <div>
          <TextAnimate
            animation="blurIn"
            as="p"
            by="word"
            className="font-mono-label text-xs font-medium text-[var(--accent)]"
          >
            {eyebrow}
          </TextAnimate>
          <h2
            className={cn(
              "font-display mt-3 text-5xl leading-[0.95] text-[var(--fg)] uppercase sm:text-6xl",
              headingClassName,
            )}
          >
            <DecryptedText {...SECTION_HEADING_DECRYPT} text={title} />
          </h2>
        </div>

        {aside}

        {!aside && description && (
          <TextAnimate
            animation="blurIn"
            as="p"
            by="text"
            delay={0.12}
            className={cn(
              "max-w-sm text-sm leading-relaxed text-[var(--muted)]",
              descriptionClassName,
            )}
          >
            {description}
          </TextAnimate>
        )}
      </div>
    </Reveal>
  )
}
