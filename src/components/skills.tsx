import { BlurFade } from "@/components/ui/blur-fade"
import { Badge } from "@/components/ui/badge"
import { site, skills } from "@/data/portfolio"

const groups = [
  { title: "Languages", items: skills.languages },
  { title: "Frameworks and libraries", items: skills.frameworks },
  { title: "Databases", items: skills.databases },
  { title: "Cloud, DevOps and security", items: skills.cloud },
  { title: "Testing", items: skills.testing },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <BlurFade inView>
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-medium tracking-[0.16em] text-muted-foreground uppercase">
              Languages & Tools
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Stack I work with
            </h2>
          </div>
        </BlurFade>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => (
            <BlurFade key={group.title} delay={0.05 * index} inView>
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-foreground">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary" className="font-normal">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </BlurFade>
          ))}
        </div>

        <BlurFade delay={0.2} inView>
          <p className="mt-8 text-sm text-muted-foreground">{skills.note}</p>
        </BlurFade>

        <BlurFade delay={0.25} inView>
          <div className="mt-14 flex flex-col gap-4 border-t border-border pt-10">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              Focus areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {site.focusAreas.map((area) => (
                <Badge key={area} variant="outline" className="font-normal">
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
