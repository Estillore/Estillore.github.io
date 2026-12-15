import { useEffect } from "react"

/** Apply saved theme before paint flash is handled in index.html; keep class in sync. */
export function ThemeInit() {
  useEffect(() => {
    const stored = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const dark = stored === "dark" || (!stored && prefersDark)
    document.documentElement.classList.toggle("dark", dark)
  }, [])

  return null
}
