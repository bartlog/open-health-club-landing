import React from 'react'
import { createRoot } from 'react-dom/client'
import PartnerApp from './PartnerApp'
import { LanguageProvider } from './context/LanguageContext'
import './styles/index.css'

const root = createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <LanguageProvider>
      <PartnerApp />
    </LanguageProvider>
  </React.StrictMode>
)
