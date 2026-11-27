import Link from 'next/link'
import { legalInformationNav, profile } from '@/app/data/data'
import { Icon } from '@/app/components/ui/Icon'
import { Logo } from '@/app/components/ui/Logo'
import styles from './SiteFooter.module.css'
import { withBasePath } from '@/app/lib/basePath'

/** A slim dark violet band: logo and copyright on the left, legal links and "back to top" on the right. */
export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      {/* Pink sweep at the right edge, fading into the violet in a soft curve. */}
      <svg
        className={styles.curve}
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="footer-sweep" x1="1" y1="0.3" x2="0" y2="0.7">
            <stop offset="0" stopColor="#f0509c" />
            <stop offset="0.45" stopColor="#c43c8e" stopOpacity="0.75" />
            <stop offset="1" stopColor="#6a2a6e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M400 0V100H0C120 96 250 70 330 0Z" fill="url(#footer-sweep)" />
        <path d="M400 0V100H150C250 88 330 52 372 0Z" fill="#f45aa3" fillOpacity="0.45" />
      </svg>
      <div className={`page-wrap ${styles.inner}`}>
        <div className={styles.left}>
          <a
            href={withBasePath('/#start')}
            className={styles.brand}
            aria-label={`${profile.name}, zum Seitenanfang`}
          >
            <Logo className={styles.logo} />
          </a>
          <span className={styles.divider} aria-hidden="true" />
          <p className={styles.copy}>
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>

        <nav aria-label="Rechtliches und Navigation">
          <ul className={styles.links}>
            {legalInformationNav.items.map(item => (
              <li key={item.url}>
                <Link href={item.url} className={styles.link}>
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              {/* "#top" scrolls to the start of any page, also on the legal pages. */}
              <a href="#top" className={styles.link}>
                Nach oben
                <span className={styles.up} aria-hidden="true">
                  <Icon name="arrow-down" size={16} />
                </span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
