import { GithubIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { site } from "@/data/portfolio"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
        <div className="flex flex-col gap-1">
          <p className="font-display text-lg font-semibold tracking-tight">
            {site.name}
          </p>
          <p className="text-sm text-muted-foreground">{site.title}</p>
        </div>
        <Button asChild variant="outline">
          <a href={site.github} target="_blank" rel="noreferrer">
            <GithubIcon data-icon="inline-start" className="size-4" />
            github.com/Estillore
          </a>
        </Button>
      </div>
    </footer>
  )
}
