"use client"

import { useState } from "react"
import { Lock } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false)

  if (!src || imageError) {
    return <div className="h-48 w-full bg-muted" />
  }

  return (
    <img
      src={src}
      alt={alt}
      width={960}
      height={384}
      loading="lazy"
      decoding="async"
      className="h-48 w-full object-cover object-top"
      style={{ aspectRatio: "960 / 384" }}
      onError={() => setImageError(true)}
    />
  )
}

interface Props {
  title: string
  href?: string
  description: string
  dates: string
  tags: readonly string[]
  image?: string
  className?: string
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  className,
}: Props) {
  const privateProject = !href

  return (
    <div
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-xl border border-border transition-all duration-200 hover:ring-2 hover:ring-muted",
        className
      )}
    >
      <div className="relative shrink-0">
        {image ? (
          <ProjectImage src={image} alt={title} />
        ) : (
          <div className="flex h-48 w-full items-center justify-center bg-muted text-sm text-muted-foreground">
            Private project
          </div>
        )}
        {privateProject ? (
          <div className="absolute top-2 right-2">
            <Badge
              variant="default"
              className="flex items-center gap-1.5 bg-black text-xs text-white hover:bg-black/90"
            >
              <Lock className="size-3" />
              Private
            </Badge>
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{title}</h3>
          {dates && dates !== "Private" ? (
            <time className="text-xs text-muted-foreground">{dates}</time>
          ) : null}
        </div>
        <p className="flex-1 text-xs leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>
        {tags.length > 0 ? (
          <div className="mt-auto flex flex-wrap gap-1">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="h-6 w-fit border border-border px-2 text-[11px] font-medium"
              >
                {tag}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
