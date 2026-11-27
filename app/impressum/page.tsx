import type { Metadata } from 'next'
import LegalPage, { PostalAddress } from '@/app/components/layout/LegalPage/LegalPage'
import { contact, profile } from '@/app/data/data'

export const metadata: Metadata = {
  title: 'Impressum – Denis Risken',
}

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <PostalAddress name={profile.name} />

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Diese Website enthält Links zu externen Websites, etwa zu GitHub, LinkedIn und den
        Live-Versionen meiner Projekte. Für deren Inhalte sind ausschließlich die jeweiligen
        Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine rechtswidrigen Inhalte
        erkennbar. Werden mir Rechtsverletzungen bekannt, entferne ich den betreffenden Link
        umgehend.
      </p>
    </LegalPage>
  )
}
