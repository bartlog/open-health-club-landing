module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#18221E',
        bone: '#F3EFE6',
        paper: '#FCFAF5',
        mutedInk: '#5E6661',
        border: '#DAD8D0',
        signalClay: '#C66F4E',
        researchBlue: '#91AEB7',
      },
      fontFamily: {
        // Instrument Serif (Display) + Geist (Body/UI) laut SSOT, self-hosted.
        // @font-face-Deklarationen: src/styles/index.css, Dateien: public/fonts/.
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        body: ['"Geist"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '90rem',   // 1440px (+12.5% ggü. vorherigen 1280px, siehe SSOT Change Log 2026-08-31)
        reading: '42.5rem', // 680px — bewusst unverändert, hält optimale Zeilenlänge unabhängig von der Content-Breite
      },
      spacing: {
        // Section-Abstände, dreistufig (konsolidierte Tokens statt Einzelwerte):
        // -tight für kompakte Info-Sections, Standard für die meisten Sections,
        // -loose für Hero/zentrale Conversion-Bereiche, die mehr Raum verdienen.
        'section-tight': '3.5rem',      // 56px mobile
        'section-tight-lg': '5.5rem',   // 88px desktop
        section: '4rem',                // 64px mobile
        'section-lg': '6.5rem',         // 104px desktop
        'section-loose': '4.5rem',      // 72px mobile
        'section-loose-lg': '7.5rem',   // 120px desktop
      },
      borderRadius: {
        btn: '0.5rem',    // 8px
        card: '0.875rem', // 14px
        media: '1.125rem', // 18px
      },
    }
  },
  plugins: []
}
