
'use client'

import { Navbar } from '@/components/portfolio/navbar'
import { Hero } from '@/components/portfolio/hero'
import { WorkspaceSection } from '@/components/portfolio/workspace-section'
import { About } from '@/components/portfolio/about'
import { Skills } from '@/components/portfolio/skills'
import { TechStack } from '@/components/portfolio/techstack'
import { Projects } from '@/components/portfolio/projects'
import { Education } from '@/components/portfolio/education'
import { Certifications } from '@/components/portfolio/certifications'
import { Achievements } from '@/components/portfolio/achievements'
import { Languages } from '@/components/portfolio/languages'
import { Contact } from '@/components/portfolio/contact'
import { Footer } from '@/components/portfolio/footer'
import { CinematicIntro } from '@/components/portfolio/cinematic-intro'
import { ScrollProgress } from '@/components/portfolio/scroll-progress'
import { ScrollEffects } from '@/components/portfolio/scroll-effects'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">

      <CinematicIntro />

      <ScrollProgress />

      <ScrollEffects />

      <Navbar />

      <main className="flex-1">

        <Hero />

        <WorkspaceSection />

        <About />

        <Skills />

        <TechStack />

        <Projects />

        <Education />

        <Certifications />

        <Achievements />

        <Languages />

        <Contact />

      </main>

      <Footer />

    </div>
  )
}
