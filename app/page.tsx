import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PainSolutionSection } from "@/components/pain-solution-section"
import { BeforeAfterSection } from "@/components/before-after-section"
import { ServicesSection } from "@/components/services-section"
import { ForWhoSection } from "@/components/for-who-section"
import { AuthoritySection } from "@/components/authority-section"
import { GrowthResultsSection } from "@/components/growth-results-section"
import { ProcessSection } from "@/components/process-section"
import { FinalResultSection } from "@/components/final-result-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <HeroSection />
      <PainSolutionSection />
      <BeforeAfterSection />
      <ServicesSection />
      <ForWhoSection />
      <AuthoritySection />
      <GrowthResultsSection />
      <ProcessSection />
      <FinalResultSection />
      <CtaSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
