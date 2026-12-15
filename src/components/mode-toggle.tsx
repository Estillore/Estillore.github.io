"use client"

import { Moon, Sun } from "lucide-react"

import { cn } from "@/lib/utils"

export function ModeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={cn(
        "relative inline-flex size-full items-center justify-center text-muted-foreground transition-colors hover:text-foreground",
        className
      )}
      aria-label="Toggle theme"
      onClick={() => {
        const root = document.documentElement
        const next = !root.classList.contains("dark")
        root.classList.toggle("dark", next)
        localStorage.setItem("theme", next ? "dark" : "light")
      }}
    >
      <Moon className="size-full dark:hidden" />
      <Sun className="hidden size-full dark:block" />
    </button>
  )
}
