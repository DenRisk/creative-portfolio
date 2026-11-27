import type { Metadata } from 'next'
import LegalPage from '@/app/components/layout/LegalPage/LegalPage'

export const metadata: Metadata = {
  title: 'Impressum – Denis Risken',
}

export default function Impressum() {
  return <LegalPage title="Impressum" />
}
