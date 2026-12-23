"use client"

import { useMemo } from "react"
import {
  ArrowUpRight,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react"
import { CONTACT_INFO } from "@/data"
import { Dock, type DockItemData } from "@/components/ui/dock"
import type { ThemeMode } from "@/types"

interface FooterDockProps {
  theme?: ThemeMode
}

function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer")
}

async function copyText(value: string) {
  try {
    await navigator.clipboard?.writeText(value)
  } catch {
    // Clipboard may be unavailable in restricted contexts
  }
}

export function FooterDock({ theme = "dark" }: FooterDockProps) {
  const items = useMemo<DockItemData[]>(
    () => [
      {
        icon: <Instagram size="1em" strokeWidth={1.7} aria-hidden="true" />,
        label: "Instagram",
        onClick: () => openExternal(CONTACT_INFO.instagramUrl),
        menu: [
          {
            label: "Open Instagram",
            icon: <ArrowUpRight size={13} strokeWidth={1.7} aria-hidden="true" />,
            onClick: () => openExternal(CONTACT_INFO.instagramUrl),
          },
          { separator: true },
          {
            label: "Copy profile link",
            icon: <Copy size={13} strokeWidth={1.7} aria-hidden="true" />,
            onClick: () => void copyText(CONTACT_INFO.instagramUrl),
          },
        ],
      },
      {
        icon: <Linkedin size="1em" strokeWidth={1.7} aria-hidden="true" />,
        label: "LinkedIn",
        onClick: () => openExternal(CONTACT_INFO.linkedinUrl),
        menu: [
          {
            label: "Open LinkedIn",
            icon: <ArrowUpRight size={13} strokeWidth={1.7} aria-hidden="true" />,
            onClick: () => openExternal(CONTACT_INFO.linkedinUrl),
          },
          { separator: true },
          {
            label: "Copy profile link",
            icon: <Copy size={13} strokeWidth={1.7} aria-hidden="true" />,
            onClick: () => void copyText(CONTACT_INFO.linkedinUrl),
          },
        ],
      },
      {
        icon: <Github size="1em" strokeWidth={1.7} aria-hidden="true" />,
        label: "GitHub",
        onClick: () => openExternal(CONTACT_INFO.githubUrl),
        menu: [
          {
            label: "Open GitHub",
            icon: <ArrowUpRight size={13} strokeWidth={1.7} aria-hidden="true" />,
            onClick: () => openExternal(CONTACT_INFO.githubUrl),
          },
          { separator: true },
          {
            label: "Copy profile link",
            icon: <Copy size={13} strokeWidth={1.7} aria-hidden="true" />,
            onClick: () => void copyText(CONTACT_INFO.githubUrl),
          },
        ],
      },
      { separator: true },
      {
        icon: <Mail size="1em" strokeWidth={1.7} aria-hidden="true" />,
        label: "Email",
        onClick: () => {
          window.location.href = `mailto:${CONTACT_INFO.email}`
        },
        menu: [
          {
            label: "Send email",
            icon: <ArrowUpRight size={13} strokeWidth={1.7} aria-hidden="true" />,
            onClick: () => {
              window.location.href = `mailto:${CONTACT_INFO.email}`
            },
          },
          { separator: true },
          {
            label: "Copy email address",
            icon: <Copy size={13} strokeWidth={1.7} aria-hidden="true" />,
            onClick: () => void copyText(CONTACT_INFO.email),
          },
        ],
      },
    ],
    [],
  )

  return (
    <div className="relative h-[82px] w-full max-w-[290px] shrink-0 sm:w-[290px]">
      <Dock
        items={items}
        position="bottom"
        theme={theme}
        baseItemSize={46}
        magnification={64}
        distance={160}
        panelHeight={60}
        gap={10}
        roundness={0.48}
        accentColor="#bc1414"
        badgeColor="#f2140c"
        showIndicators={false}
        showBadges={false}
        bounce
        style={{ bottom: 0 }}
      />
    </div>
  )
}
