import { profile } from '@/app/data/data'
import { ButtonLink } from '@/app/components/ui/Button'
import LayerStack from './LayerStack'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="start" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.frame}>
        <svg className={styles.backdrop} viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="hero-warm" cx="0.18" cy="0.1" r="0.7">
              <stop offset="0" stopColor="#fff6f1" />
              <stop offset="1" stopColor="#fbf3f1" stopOpacity="0" />
            </radialGradient>
            {/*
             * One continuous gradient: plum at the top right, through violet and rose, to apricot at the lower tip.
             * Each stop drifts slowly between neighbouring tones of the palette, out of phase, so the colours flow.
             */}
            <linearGradient id="hero-shape" x1="0.95" y1="0" x2="0.05" y2="1">
              <stop offset="0" stopColor="#2e1640" className={`${styles.stop} ${styles.stop1}`} />
              <stop offset="0.38" stopColor="#47215f" className={`${styles.stop} ${styles.stop2}`} />
              <stop offset="0.6" stopColor="#7e3c97" className={`${styles.stop} ${styles.stop3}`} />
              <stop offset="0.8" stopColor="#d4508a" className={`${styles.stop} ${styles.stop4}`} />
              <stop offset="1" stopColor="#ff9e78" className={`${styles.stop} ${styles.stop5}`} />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#hero-warm)" />

          {/* One shape: enters at the top right and sweeps down to the lower left with a soft curve. */}
          <path d="M1110 0H1440V900H430C700 790 900 600 990 400C1040 280 1080 140 1110 0Z" fill="url(#hero-shape)" />
        </svg>

        <div className={`page-wrap ${styles.grid}`}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              <span>Frontend</span> × <span>UX/UI Design</span>
            </p>
            <h1 id="hero-title" className={styles.title}>
              <span className={styles.line} translate="no">
                Denis
              </span>
              <span className={styles.line} translate="no">
                Risken
              </span>
              <span className="sr-only">, {profile.role}</span>
            </h1>
            <p className={styles.intro}>{profile.intro}</p>
            <div className={styles.actions}>
              <ButtonLink href="#projekte" icon="arrow-up-right">
                Projekte entdecken
              </ButtonLink>
              <ButtonLink href="#ueber-mich" variant="outline">
                Über mich
              </ButtonLink>
            </div>
          </div>
          <LayerStack />
        </div>
      </div>
    </section>
  )
}
