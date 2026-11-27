'use client'

import { useRef } from 'react'
import { profile } from '@/app/data/data'
import { useInViewOnce } from '@/app/hooks/useInViewOnce'
import { Icon } from '@/app/components/ui/Icon'
import styles from './About.module.css'

/** Personal interests with small icons. Each icon moves in its own way on hover and once when it appears. */
export default function Interests() {
  const ref = useRef<HTMLUListElement>(null)
  const inView = useInViewOnce(ref)

  return (
    <div className={styles.block}>
      <h3 className={styles.blockTitle}>Interessen</h3>
      <ul ref={ref} className={styles.interests} data-in={inView}>
        {profile.interests.map((interest, i) => (
          <li key={interest.id} data-interest={interest.id} style={{ '--i': i } as React.CSSProperties}>
            <span className={styles.interestIcon}>
              <Icon name={interest.icon} size={28} />
            </span>
            {interest.label}
          </li>
        ))}
      </ul>
      <p className={styles.languages}>
        Sprachen: {profile.languages.map(l => `${l.label} (${l.level})`).join(', ')}
      </p>
    </div>
  )
}
