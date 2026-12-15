import { useState } from "react"
import { Lock } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ShineBorder } from "@/components/ui/shine-border"
import type { Project } from "@/data/portfolio"
import { cn } from "@/lib/utils"

type ProjectCardProps = {
  project: Project
  compact?: boolean
}

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const [open, setOpen] = useState(false)
  const hasScreens = Boolean(project.screens?.length)

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card text-card-foreground",
        compact && "bg-transparent"
      )}
    >
      {!compact && project.featured ? (
        <ShineBorder
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          shineColor={["#737373", "#a3a3a3", "#525252"]}
          borderWidth={1}
          duration={16}
        />
      ) : null}

      {project.cover ? (
        <div className="relative overflow-hidden border-b border-border/70 bg-muted/40">
          <img
            src={project.cover}
            alt={project.coverAlt ?? project.name}
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </div>
      ) : null}

      <div className={cn("flex flex-1 flex-col gap-4 p-5", compact && "p-0 pt-1")}>
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              {project.name}
            </h3>
            {project.private ? (
              <Badge variant="secondary" className="gap-1 font-normal">
                <Lock className="size-3" />
                Private
              </Badge>
            ) : null}
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <Badge key={tech} variant="outline" className="font-normal">
              {tech}
            </Badge>
          ))}
        </div>

        {hasScreens ? (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="w-fit">
                More screens
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto sm:max-w-4xl">
              <DialogHeader>
                <DialogTitle>{project.name}</DialogTitle>
                <DialogDescription>
                  Screenshots use sample or demo data only.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.screens?.map((screen) => (
                  <figure key={screen.src} className="flex flex-col gap-2">
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      className="w-full rounded-lg border border-border object-cover"
                      loading="lazy"
                    />
                    {screen.caption ? (
                      <figcaption className="text-xs text-muted-foreground">
                        {screen.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        ) : null}
      </div>
    </article>
  )
}
