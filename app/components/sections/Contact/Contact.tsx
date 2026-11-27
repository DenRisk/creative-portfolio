'use client'

import { CSSProperties, useRef, useState } from 'react'
import { contact } from '@/app/data/data'
import { useInViewOnce } from '@/app/hooks/useInViewOnce'
import { Icon } from '@/app/components/ui/Icon'
import ConnectionVisual from './ConnectionVisual'
import CopyEmail from './CopyEmail'
import styles from './Contact.module.css'

/** The closing section: an invitation, three ways to get in touch and two layers that connect. */
export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInViewOnce(ref, '0px 0px -20% 0px')
  // Hovering or focusing the mail button pulls the two layers a little closer together.
  const [linked, setLinked] = useState(false)

  return (
    <section ref={ref} id="kontakt" className={styles.section} data-in={inView} aria-labelledby="kontakt-title">
      <div className={`page-wrap ${styles.grid}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow} style={{ '--i': 0 } as CSSProperties}>
            Kontakt
          </p>
          <h2 id="kontakt-title" className={styles.title} style={{ '--i': 1 } as CSSProperties}>
            Lass uns sprechen<span>.</span>
          </h2>
          <p className={styles.text} style={{ '--i': 2 } as CSSProperties}>
            Du hast ein Projekt, eine Idee oder möchtest dich einfach austauschen? Schreib mir gerne!
          </p>

          <ul className={styles.actions}>
            <li style={{ '--i': 3 } as CSSProperties}>
              <a
                href={`mailto:${contact.email}`}
                className={`${styles.button} ${styles.primary}`}
                onPointerEnter={() => setLinked(true)}
                onPointerLeave={() => setLinked(false)}
                onFocus={() => setLinked(true)}
                onBlur={() => setLinked(false)}
              >
                <Icon name="mail" size={18} />
                E-Mail schreiben
              </a>
            </li>
            {contact.social.map((s, i) => (
              <li key={s.id} style={{ '--i': 4 + i } as CSSProperties}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={`${styles.button} ${styles.outline}`}>
                  <Icon name={s.id === 'github' ? 'github' : 'linkedin'} size={18} />
                  {s.label}
                  <span className={styles.external} aria-hidden="true">
                    <Icon name="arrow-up-right" size={15} />
                  </span>
                  <span className="sr-only">(öffnet in neuem Tab)</span>
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.copy} style={{ '--i': 6 } as CSSProperties}>
            <CopyEmail email={contact.email} />
          </div>
        </div>

        <ConnectionVisual play={inView} linked={linked} />
      </div>
    </section>
  )
}
