import { BlurFade } from "@/components/ui/blur-fade"
import { ProjectCard } from "@/components/project-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { projectCategories } from "@/data/portfolio"

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <BlurFade inView>
          <div className="mb-10 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-medium tracking-[0.16em] text-muted-foreground uppercase">
              Projects
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Selected work
            </h2>
            <p className="text-muted-foreground">
              Most of these are private repositories, so they are described
              without links. Screenshots use sample or demo data only, and
              business names appear only where they are the product name.
            </p>
          </div>
        </BlurFade>

        <Tabs defaultValue={projectCategories[0]?.id} className="gap-8">
          <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
            <TabsList
              variant="line"
              className="h-auto w-max min-w-full justify-start gap-1 sm:w-full sm:flex-wrap"
            >
              {projectCategories.map((category) => (
                <TabsTrigger key={category.id} value={category.id}>
                  {category.title}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {projectCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="grid gap-6 lg:grid-cols-2">
                {category.projects.map((project, index) => (
                  <BlurFade key={project.id} delay={0.04 * index} inView>
                    <ProjectCard project={project} />
                  </BlurFade>
                ))}
              </div>

              {category.also?.length ? (
                <div className="mt-10 flex flex-col gap-5">
                  <h3 className="text-sm font-medium tracking-[0.12em] text-muted-foreground uppercase">
                    Also in this area
                  </h3>
                  <div className="grid gap-5 md:grid-cols-2">
                    {category.also.map((project, index) => (
                      <BlurFade key={project.id} delay={0.04 * index} inView>
                        <div className="rounded-xl border border-border/70 p-5">
                          <ProjectCard project={project} compact />
                        </div>
                      </BlurFade>
                    ))}
                  </div>
                </div>
              ) : null}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
