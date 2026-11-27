'use client'

import { useRef, useState } from 'react'
import { focusAreas, profile } from '@/app/data/data'
import { FocusId } from '@/app/models/profile'
import { useInViewOnce } from '@/app/hooks/useInViewOnce'
import { Icon } from '@/app/components/ui/Icon'
import { RevealHeading } from '@/app/components/ui/RevealHeading'
import FocusVisual from './FocusVisual'
import TechStack from './TechStack'
import Interests from './Interests'
import styles from './About.module.css'

export default function About() {
  const [focusId, setFocusId] = useState<FocusId>('development')
  const focus = focusAreas.find(f => f.id === focusId) ?? focusAreas[0]
  const dividerRef = useRef<HTMLDivElement>(null)
  const dividerIn = useInViewOnce(dividerRef)

  return (
    <section id="ueber-mich" className={styles.section} aria-labelledby="ueber-mich-title">

      <div className="page-wrap">
        <div className={styles.top}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Über mich</p>
            <RevealHeading id="ueber-mich-title" className={styles.title}>
              Design meets <em>Code.</em>
            </RevealHeading>
            <p className={styles.text}>{profile.about}</p>

            <div className={styles.focus} role="group" aria-label="Schwerpunkt wählen">
              {focusAreas.map(f => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={f.id === focusId}
                  aria-controls="about-visual"
                  onClick={() => setFocusId(f.id)}
                >
                  <Icon name={f.icon} size={18} />
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <FocusVisual id="about-visual" focus={focus} />
        </div>

        <div ref={dividerRef} className={styles.divider} data-in={dividerIn} aria-hidden="true">
          <span />
          <Icon name="code" size={20} />
          <span />
        </div>

        <div className={styles.bottom}>
          <TechStack />
          <Interests />
        </div>
      </div>
    </section>
  )
}
