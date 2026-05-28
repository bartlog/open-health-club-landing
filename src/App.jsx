import React from 'react'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Features from './components/Features'
import DiagnosticFeatureGrid from './components/DiagnosticFeatureGrid'
import Differentiation from './components/Differentiation'
import ForWho from './components/ForWho'
import EarlyAccess from './components/EarlyAccess'
import FormSection from './components/FormSection'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function Header() {
  const { lang, setLang, t } = useLanguage()
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <img src="/tec-logo.svg" alt="The Ever Club" className="h-10 w-auto" />
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-peach transition-colors">{t('nav.features')}</a>
          <a href="#early" className="hover:text-peach transition-colors">{t('nav.earlyAccess')}</a>
          <a href="#faq" className="hover:text-peach transition-colors">{t('nav.faq')}</a>
        </nav>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-sm font-medium">
            <button
              onClick={() => setLang('de')}
              className={`px-2 py-1 rounded transition-colors ${lang === 'de' ? 'text-peach underline underline-offset-2' : 'text-slate-400 hover:text-slate-600'}`}
            >
              DE
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded transition-colors ${lang === 'en' ? 'text-peach underline underline-offset-2' : 'text-slate-400 hover:text-slate-600'}`}
            >
              EN
            </button>
          </div>
          <a href="#form" className="hidden md:inline-flex items-center px-5 py-2.5 bg-peach text-white text-sm font-medium rounded-full hover:bg-peach-dark transition-colors">
            {t('nav.cta')}
          </a>
        </div>
      </div>
    </header>
  )
}

function AppInner() {
  return (
    <div className="min-h-screen font-dm text-slate-900 bg-cream">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <DiagnosticFeatureGrid />
        <Differentiation />
        <ForWho />
        <EarlyAccess />
        <FormSection />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  )
}
