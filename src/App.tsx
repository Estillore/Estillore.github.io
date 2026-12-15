import BlurFadeText from "@/components/magicui/blur-fade-text"
import Navbar from "@/components/navbar"
import { LogoAvatar } from "@/components/logo-avatar"
import ContactSection from "@/components/section/contact-section"
import ProjectsSection from "@/components/section/projects-section"
import WorkSection from "@/components/section/work-section"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BlurFade } from "@/components/ui/blur-fade"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import { TooltipProvider } from "@/components/ui/tooltip"
import { DATA } from "@/data/resume"

const BLUR_FADE_DELAY = 0.04

export default function App() {
  return (
    <TooltipProvider delayDuration={0}>
      <div className="relative min-h-svh bg-background font-sans text-foreground antialiased">
        <div className="absolute inset-x-0 top-0 z-0 h-[100px] overflow-hidden">
          <FlickeringGrid
            className="size-full"
            squareSize={2}
            gridGap={2}
            style={{
              maskImage: "linear-gradient(to bottom, black, transparent)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black, transparent)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl px-6 py-12 pb-24 sm:py-24">
          <main className="relative flex min-h-dvh flex-col gap-14">
            <section id="hero">
              <div className="mx-auto w-full max-w-2xl space-y-8">
                <div className="flex flex-col justify-between gap-2 gap-y-6 md:flex-row">
                  <div className="order-2 flex flex-col gap-2 md:order-1">
                    <BlurFadeText
                      delay={BLUR_FADE_DELAY}
                      className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                      yOffset={8}
                      text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
                    />
                    <BlurFadeText
                      className="max-w-[600px] text-muted-foreground md:text-lg lg:text-xl"
                      delay={BLUR_FADE_DELAY}
                      text={DATA.description}
                    />
                    <BlurFade delay={BLUR_FADE_DELAY * 1.5}>
                      <p className="w-fit rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground">
                        {DATA.availabilityShort}
                      </p>
                    </BlurFade>
                  </div>
                  <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
                    <Avatar className="size-24 rounded-full border shadow-lg ring-4 ring-muted md:size-32">
                      <AvatarImage
                        alt={DATA.name}
                        src={DATA.avatarUrl}
                        width={128}
                        height={128}
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                      />
                      <AvatarFallback>{DATA.initials}</AvatarFallback>
                    </Avatar>
                  </BlurFade>
                </div>
              </div>
            </section>

            <section id="about">
              <div className="flex min-h-0 flex-col gap-y-4">
                <BlurFade delay={BLUR_FADE_DELAY * 3} inView>
                  <h2 className="text-xl font-bold">About</h2>
                </BlurFade>
                <BlurFade delay={BLUR_FADE_DELAY * 4} inView>
                  <div className="space-y-4 font-sans text-pretty leading-relaxed text-muted-foreground">
                    {DATA.summary.split("\n\n").map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                  </div>
                </BlurFade>
              </div>
            </section>

            <section id="work">
              <div className="flex min-h-0 flex-col gap-y-6">
                <BlurFade delay={BLUR_FADE_DELAY * 5} inView>
                  <h2 className="text-xl font-bold">Work Experience</h2>
                </BlurFade>
                <BlurFade delay={BLUR_FADE_DELAY * 6} inView>
                  <WorkSection />
                </BlurFade>
              </div>
            </section>

            <section id="education">
              <div className="flex min-h-0 flex-col gap-y-6">
                <BlurFade delay={BLUR_FADE_DELAY * 7} inView>
                  <h2 className="text-xl font-bold">Education</h2>
                </BlurFade>
                <div className="flex flex-col gap-8">
                  {DATA.education.map((education, index) => (
                    <BlurFade
                      key={education.school}
                      delay={BLUR_FADE_DELAY * 8 + index * 0.05}
                      inView
                    >
                      <div className="flex items-center justify-between gap-x-3">
                        <div className="flex min-w-0 flex-1 items-center gap-x-3">
                          <LogoAvatar
                            src={education.logoUrl}
                            alt={education.school}
                          />
                          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <div className="font-semibold leading-none">
                              {education.school}
                            </div>
                            <div className="font-sans text-sm text-muted-foreground">
                              {education.degree}
                            </div>
                            {"note" in education && education.note ? (
                              <div className="font-sans text-xs text-muted-foreground">
                                {education.note}
                              </div>
                            ) : null}
                          </div>
                        </div>
                        <div className="shrink-0 text-right text-xs text-muted-foreground tabular-nums">
                          {education.end
                            ? `${education.start} – ${education.end}`
                            : education.start}
                        </div>
                      </div>
                    </BlurFade>
                  ))}
                </div>
              </div>
            </section>

            <section id="skills">
              <div className="flex min-h-0 flex-col gap-y-4">
                <BlurFade delay={BLUR_FADE_DELAY * 9} inView>
                  <h2 className="text-xl font-bold">Skills</h2>
                </BlurFade>
                <div className="flex flex-wrap gap-2">
                  {DATA.skills.map((skill, id) => (
                    <BlurFade
                      key={skill}
                      delay={BLUR_FADE_DELAY * 10 + id * 0.05}
                      inView
                    >
                      <div className="flex h-8 w-fit items-center gap-2 rounded-xl border border-border bg-background px-4 ring-2 ring-border/20">
                        <span className="text-sm font-medium text-foreground">
                          {skill}
                        </span>
                      </div>
                    </BlurFade>
                  ))}
                </div>
              </div>
            </section>

            <section id="projects">
              <BlurFade delay={BLUR_FADE_DELAY * 11} inView>
                <ProjectsSection />
              </BlurFade>
            </section>

            <section id="contact">
              <BlurFade delay={BLUR_FADE_DELAY * 16} inView>
                <ContactSection />
              </BlurFade>
            </section>
          </main>
        </div>

        <Navbar />
      </div>
    </TooltipProvider>
  )
}
