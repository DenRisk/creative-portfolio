import type { Metadata } from 'next'
import LegalPage from '@/app/components/layout/LegalPage/LegalPage'

export const metadata: Metadata = {
  title: 'Datenschutz – Denis Risken',
}

export default function DataProtection() {
  return <LegalPage title="Datenschutz" />
}
