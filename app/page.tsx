'use client'

import { SmoothScrollProvider } from '@/components/smooth-scroll-provider'
import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { ProblemSection } from '@/components/problem-section'
import { SolutionSection } from '@/components/solution-section'
import { HowItWorksSection } from '@/components/how-it-works-section'
import { ImpactSection } from '@/components/impact-section'
import { PersonasSection } from '@/components/personas-section'
import { PrefeituraSection } from '@/components/prefeitura-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <main className="relative">
        <Navbar />
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <ImpactSection />
        <PersonasSection />
        <PrefeituraSection />
        <TestimonialsSection />
        <CTASection />
        <Footer />
      </main>
    </SmoothScrollProvider>
  )
}
