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
    <div className="min-h-screen text-slate-900 bg-white">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="text-xl font-semibold">Open Health Club</div>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#features" className="hover:underline">Features</a>
          <a href="#early" className="hover:underline">Early Access</a>
          <a href="#faq" className="hover:underline">FAQ</a>
        </nav>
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
