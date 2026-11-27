'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { contact, mainNav, profile } from '@/app/data/data'
import { useActiveSection } from '@/app/hooks/useActiveSection'
import { Icon } from '@/app/components/ui/Icon'
import { ButtonLink } from '@/app/components/ui/Button'
import { Logo } from '@/app/components/ui/Logo'
import styles from './SiteHeader.module.css'
import { withBasePath } from '@/app/lib/basePath'

const sectionIds = mainNav.map(n => n.id)

export default function SiteHeader() {
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    panel?.querySelector<HTMLElement>('a, button')?.focus()
    document.documentElement.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key !== 'Tab' || !panel) return
      const focusable = [...panel.querySelectorAll<HTMLElement>('a, button')]
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open, close])

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <div className="page-wrap flex h-full items-center justify-between gap-6">
        <a
          href={withBasePath('/#start')}
          className={styles.brand}
          aria-label={`${profile.name}, zum Seitenanfang`}
        >
          <Logo className={styles.logo} />
        </a>

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map(item => (
              <li key={item.id}>
                <a
                  href={withBasePath(`/#${item.id}`)}
                  className={styles.link}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {contact.cvUrl && (
            <span className="hidden lg:block">
              <ButtonLink
                href={contact.cvUrl}
                download
                variant="outline"
                icon="download"
                className="!min-h-11"
              >
                Lebenslauf
              </ButtonLink>
            </span>
          )}
          <button
            ref={toggleRef}
            type="button"
            className={`${styles.toggle} ${styles.menuButton}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" size={20} />
            <span>Menü</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`${styles.panel} on-dark`}
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Menü"
        hidden={!open}
      >
        <div
          className="page-wrap flex items-center justify-between"
          style={{ height: 'var(--header-h)' }}
        >
          <Logo className={styles.logo} />
          <button type="button" className={styles.toggle} onClick={() => close()}>
            <Icon name="close" size={20} />
            <span>Schließen</span>
          </button>
        </div>
        <nav aria-label="Hauptnavigation mobil" className="page-wrap">
          <ul className="flex flex-col">
            {mainNav.map((item, i) => (
              <li
                key={item.id}
                style={{ '--i': i } as React.CSSProperties}
                className={styles.panelItem}
              >
                <a
                  href={withBasePath(`/#${item.id}`)}
                  className={styles.panelLink}
                  onClick={() => close(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="page-wrap mt-auto flex flex-col gap-3 pb-10">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex min-h-11 items-center text-on-dark-soft underline underline-offset-4"
          >
            {contact.email}
          </a>
          {contact.cvUrl && (
            <ButtonLink href={contact.cvUrl} download tone="dark" variant="outline" icon="download">
              Lebenslauf
            </ButtonLink>
          )}
        </div>
      </div>
    </header>
  )
}
