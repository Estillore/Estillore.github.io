import { BlurFade } from "@/components/ui/blur-fade"
import { experience } from "@/data/portfolio"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <BlurFade inView>
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-medium tracking-[0.16em] text-muted-foreground uppercase">
              Experience
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {experience.role}
            </h2>
            <p className="text-muted-foreground">
              {experience.employer} · {experience.tenure}
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-8 md:grid-cols-2">
          {experience.groups.map((group, index) => (
            <BlurFade key={group.title} delay={0.05 * index} inView>
              <div className="flex h-full flex-col gap-4 border-t border-border pt-5">
                <h3 className="text-base font-semibold text-foreground">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className="mt-2 size-1 shrink-0 rounded-full bg-foreground/40"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}
