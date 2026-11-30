import { ReactNode } from 'react'
import styles from './LegalPage.module.css'

type LegalPageProps = {
  title: string
  children?: ReactNode
}

export default function LegalPage({ title, children }: LegalPageProps) {
  return (
    <article className="page-wrap pb-24 pt-[calc(var(--header-h)+72px)]">
      <h1 className="display text-[clamp(48px,8vw,120px)]">{title}</h1>
      <div className={styles.body}>
        {children ?? <p className={styles.note}>Die Angaben werden in Kürze ergänzt.</p>}
      </div>
    </article>
  )
}

/** The postal address required in Impressum and Datenschutz, kept in one place. */
export function PostalAddress({ name }: { name: string }) {
  return (
    <address>
      {name}
      <br />
      Brüder-Grimm-Str. 16a
      <br />
      59302 Oelde
      <br />
      Deutschland
    </address>
  )
}
