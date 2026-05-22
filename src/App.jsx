import React from 'react'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Features from './components/Features'
import Differentiation from './components/Differentiation'
import ForWho from './components/ForWho'
import EarlyAccess from './components/EarlyAccess'
import FormSection from './components/FormSection'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen font-dm text-slate-900 bg-cream">
      <header className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <img src="/OHC Logo.png" alt="Open Health Club" className="h-10 w-auto" />
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-peach transition-colors">Features</a>
          <a href="#early" className="hover:text-peach transition-colors">Early Access</a>
          <a href="#faq" className="hover:text-peach transition-colors">FAQ</a>
        </nav>
        <a href="#form" className="hidden md:inline-flex items-center px-5 py-2.5 bg-peach text-white text-sm font-medium rounded-full hover:bg-peach-dark transition-colors">
          Vormerken lassen
        </a>
      </header>

      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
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
