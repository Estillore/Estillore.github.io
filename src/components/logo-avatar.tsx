"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

export function LogoAvatar({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const [imageError, setImageError] = useState(false)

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
        "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border bg-white p-1 shadow ring-2 ring-border md:size-10",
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
        className="size-full object-contain"
        onError={() => setImageError(true)}
      />
    </div>
  )
}
