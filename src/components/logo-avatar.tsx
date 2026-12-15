"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

export function LogoAvatar({
  src,
  alt,
  className,
  fit = "contain",
}: {
  src: string
  alt: string
  className?: string
  fit?: "contain" | "cover"
}) {
  const [imageError, setImageError] = useState(false)
  const cover = fit === "cover"

  if (!src || imageError) {
    return (
      <div
        className={cn(
          "size-8 shrink-0 rounded-full border bg-muted p-1 shadow ring-2 ring-border md:size-10",
          className
        )}
      />
    )
  }

  return (
    <div
      className={cn(
        "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border shadow ring-2 ring-border md:size-10",
        cover ? "bg-transparent p-0" : "bg-white p-1",
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        width={40}
        height={40}
        loading="lazy"
        decoding="async"
        className={cn(
          "size-full",
          cover ? "object-cover" : "object-contain"
        )}
        onError={() => setImageError(true)}
      />
    </div>
  )
}
