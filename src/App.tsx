import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Skills } from "@/components/skills"
import { ThemeInit } from "@/components/theme-init"

export default function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <ThemeInit />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <SiteFooter />
    </div>
  )
}
