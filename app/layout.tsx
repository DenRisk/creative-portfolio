import type { Metadata, Viewport } from 'next'
import { Montserrat, Schibsted_Grotesk } from 'next/font/google'
import './globals.css'
import SiteHeader from './components/layout/SiteHeader/SiteHeader'
import SiteFooter from './components/layout/SiteFooter/SiteFooter'

const montserrat = Montserrat({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-montserrat',
  display: 'swap',
})

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Denis Risken – Frontend-Entwickler',
  description:
    'Portfolio von Denis Risken: Frontend-Entwickler mit einem Studium der Computervisualistik und Design. Projekte, Werdegang und Kontakt.',
  openGraph: {
    title: 'Denis Risken – Frontend-Entwickler',
    description: 'Frontend-Entwicklung mit einem Blick für Design, Visualisierung und interaktive Erlebnisse.',
    type: 'website',
    locale: 'de_DE',
  },
}

export const viewport: Viewport = {
  themeColor: '#fbf3f1',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${montserrat.variable} ${schibsted.variable}`}>
      <body>
        <noscript>
          <style>{'.reveal-type{clip-path:none!important;transform:none!important}'}</style>
        </noscript>
        <a className="skip-link" href="#inhalt">
          Zum Inhalt springen
        </a>
        <SiteHeader />
        <main id="inhalt" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
