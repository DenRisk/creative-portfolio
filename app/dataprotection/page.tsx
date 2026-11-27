import type { Metadata } from 'next'
import LegalPage, { PostalAddress } from '@/app/components/layout/LegalPage/LegalPage'
import { contact, profile } from '@/app/data/data'

export const metadata: Metadata = {
  title: 'Datenschutz – Denis Risken',
}

export default function DataProtection() {
  return (
    <LegalPage title="Datenschutz">
      <h2>Verantwortlicher</h2>
      <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
      <PostalAddress name={profile.name} />
      <p>
        E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>

      <h2>Kurz zusammengefasst</h2>
      <p>
        Diese Website setzt keine Cookies, nutzt keine Analyse- oder Tracking-Werkzeuge und lädt
        keine Inhalte von Drittanbietern nach. Auch die Schriftarten werden direkt von dieser
        Website ausgeliefert, es besteht also keine Verbindung zu Google. Personenbezogene Daten
        fallen nur beim Hosting und bei einer Kontaktaufnahme per E-Mail an.
      </p>

      <h2>Hosting über GitHub Pages</h2>
      <p>
        Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub, Inc., 88
        Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf einer Seite
        verarbeitet GitHub technisch notwendige Daten, insbesondere:
      </p>
      <ul>
        <li>IP-Adresse des anfragenden Geräts</li>
        <li>Datum und Uhrzeit des Abrufs</li>
        <li>aufgerufene Seite bzw. Datei</li>
        <li>Browser, Betriebssystem und ggf. die zuvor besuchte Seite (Referrer)</li>
      </ul>
      <p>
        GitHub speichert die IP-Adressen der Besucher nach eigenen Angaben zu Sicherheitszwecken.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse liegt in einer
        sicheren und zuverlässigen Bereitstellung dieser Website.
      </p>
      <p>
        Dabei können Daten in die USA übermittelt werden. GitHub ist unter dem EU-US Data Privacy
        Framework zertifiziert. Die Übermittlung stützt sich auf den Angemessenheitsbeschluss der
        EU-Kommission (Art. 45 DSGVO). Weitere Informationen enthält die{' '}
        <a
          href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement"
          target="_blank"
          rel="noopener noreferrer"
        >
          Datenschutzerklärung von GitHub
        </a>
        .
      </p>

      <h2>Kontakt per E-Mail</h2>
      <p>
        Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre E-Mail-Adresse, Ihren Namen
        (sofern angegeben) und den Inhalt der Nachricht, um Ihre Anfrage zu beantworten.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, bei Anfragen zu einer möglichen
        Zusammenarbeit Art. 6 Abs. 1 lit. b DSGVO. Ich lösche die Nachricht, sobald die Anfrage
        erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>Links zu anderen Websites</h2>
      <p>
        Diese Website verlinkt auf externe Angebote wie GitHub, LinkedIn und die Live-Versionen
        meiner Projekte. Erst wenn Sie einem Link folgen, werden Daten an den jeweiligen Anbieter
        übertragen. Dort gelten dessen Datenschutzbestimmungen.
      </p>

      <h2>Ihre Rechte</h2>
      <p>Sie haben gegenüber mir folgende Rechte bezüglich Ihrer personenbezogenen Daten:</p>
      <ul>
        <li>Auskunft (Art. 15 DSGVO)</li>
        <li>Berichtigung (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>
          Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21
          DSGVO)
        </li>
      </ul>
      <p>
        Für eine Anfrage genügt eine formlose E-Mail. Außerdem können Sie sich bei einer
        Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), zum Beispiel bei der Behörde
        Ihres Wohnorts.
      </p>

      <p className="text-plum-soft">Stand: November 2026</p>
    </LegalPage>
  )
}
