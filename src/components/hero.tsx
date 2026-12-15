import { ArrowDown } from "lucide-react"

import { GithubIcon } from "@/components/icons"
import { BlurFade } from "@/components/ui/blur-fade"
import { Button } from "@/components/ui/button"
import { DotPattern } from "@/components/ui/dot-pattern"
import { site } from "@/data/portfolio"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.92_0.02_220/_0.55),transparent_55%),radial-gradient(ellipse_at_bottom_right,oklch(0.94_0.01_80/_0.4),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,oklch(0.28_0.03_220/_0.45),transparent_55%),radial-gradient(ellipse_at_bottom_right,oklch(0.22_0.02_80/_0.35),transparent_50%)]"
      />
      <DotPattern
        glow={false}
        className={cn(
          "absolute inset-0 mask-[radial-gradient(ellipse_at_center,white,transparent_70%)] opacity-40 dark:opacity-25"
        )}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-12 pb-8 sm:gap-8 sm:px-6 sm:pt-16 sm:pb-10 lg:pt-20">
        <div className="flex max-w-3xl flex-col gap-4 sm:gap-5">
          <BlurFade delay={0.05} inView>
            <p className="text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">
              {site.title}
            </p>
          </BlurFade>

          <BlurFade delay={0.12} inView>
            <h1 className="font-display text-4xl leading-[0.95] font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl">
              {site.name}
            </h1>
          </BlurFade>

          <BlurFade delay={0.2} inView>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {site.tagline}
            </p>
          </BlurFade>

          <BlurFade delay={0.28} inView>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg">
                <a href="#projects">
                  View projects
                  <ArrowDown data-icon="inline-end" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={site.github} target="_blank" rel="noreferrer">
                  <GithubIcon data-icon="inline-start" className="size-4" />
                  GitHub
                </a>
              </Button>
            </div>
          </BlurFade>
        </div>
      </div>

      <BlurFade delay={0.36} inView className="relative w-full">
        <div className="overflow-hidden border-y border-border/70">
          <img
            src="/assets/banner/banner-light.gif"
            alt="Marcx Estillore — Software Engineer"
            className="block h-auto w-full dark:hidden"
            width={1200}
            height={320}
          />
          <img
            src="/assets/banner/banner-dark.gif"
            alt="Marcx Estillore — Software Engineer"
            className="hidden h-auto w-full dark:block"
            width={1200}
            height={320}
          />
        </div>
      </BlurFade>
    </section>
  )
}
