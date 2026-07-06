import { AboutSection } from "@/components/sections/about-section"
import { ExpertisesSection } from "@/components/sections/expertises-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { SkillsSection } from "@/components/sections/skill-section"
import { Sidebar } from "@/components/sidebar"

export function App() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-6 lg:flex lg:gap-16 lg:px-12">
        <Sidebar />
        <main className="py-16 lg:w-[58%] lg:py-24" id="content">
          <div className="flex flex-col gap-20 lg:gap-28">
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExpertisesSection />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
