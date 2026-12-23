"use client"

import { useEffect, useState } from "react"
import { THEME_STORAGE_KEY } from "@/lib/constants"
import type { ThemeMode } from "@/types"

export function readDomTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark"
  return document.documentElement.classList.contains("light") ? "light" : "dark"
}

export function applyTheme(next: ThemeMode) {
  const root = document.documentElement
  root.classList.toggle("dark", next === "dark")
  root.classList.toggle("light", next === "light")
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next)
  } catch {
    // Ignore restricted storage environments (e.g. private browsing)
  }
}

/** Tracks the active document theme class without duplicating MutationObservers. */
export function useTheme(): ThemeMode {
  const [theme, setTheme] = useState<ThemeMode>("dark")

  useEffect(() => {
    const sync = () => setTheme(readDomTheme())
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    return () => observer.disconnect()
  }, [])

  return theme
}
