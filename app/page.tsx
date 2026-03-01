import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { BenefitsSection } from "@/components/benefits-section"
import { PlansSection } from "@/components/plans-section"
import { CoverageSection } from "@/components/coverage-section"
import { AboutSection } from "@/components/about-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BenefitsSection />
        <PlansSection />
        <CoverageSection />
        <AboutSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
