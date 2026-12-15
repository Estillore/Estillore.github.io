import { BlurFade } from "@/components/ui/blur-fade"
import { site } from "@/data/portfolio"

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <BlurFade inView>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium tracking-[0.16em] text-muted-foreground uppercase">
              About
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Secure systems for real operations
            </h2>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
            <p>{site.about}</p>
            <p>{site.howIWork}</p>
            <p className="text-sm text-muted-foreground/90">{site.privateNote}</p>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
