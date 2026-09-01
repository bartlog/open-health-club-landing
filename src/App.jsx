import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import RealitySection from './components/RealitySection'
import HowOnoWorksSection from './components/HowOnoWorksSection'
import PrinciplesSection from './components/PrinciplesSection'
import FoundingCohortSection from './components/FoundingCohortSection'
import FitSection from './components/FitSection'
import TeamSection from './components/TeamSection'
import ApplicationSection from './components/ApplicationSection'
import FaqSection from './components/FaqSection'
import FinalCtaSection from './components/FinalCtaSection'
import Footer from './components/Footer'
import LegalModal, { useLegalModal } from './components/LegalModal'
import { useLanguage } from './context/LanguageContext'

export default function App() {
  const legal = useLegalModal()
  const { tr } = useLanguage()

  return (
    <div className="min-h-screen bg-bone font-body text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-btn focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {tr.nav.skipLink}
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <RealitySection />
        <HowOnoWorksSection />
        <PrinciplesSection />
        <FoundingCohortSection />
        <FitSection />
        <TeamSection />
        <ApplicationSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer onOpenLegal={legal.openTab} />
      <LegalModal open={legal.open} activeTab={legal.activeTab} onTabChange={legal.openTab} onClose={legal.close} />
    </div>
  )
}
