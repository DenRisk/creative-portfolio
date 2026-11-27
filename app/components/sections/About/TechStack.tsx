'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { skills } from '@/app/data/data'
import { SkillLayer } from '@/app/models/skill'
import { skillLayerLabel } from '@/app/lib/skills'
import styles from './About.module.css'

const layers: SkillLayer[] = ['code', 'design', 'workflow', 'practice']

/**
 * Technologies by category. A pink pill slides under the tabs to the chosen category.
 * All categories share one grid cell, so the block always has the height of the longest one and never jumps.
 */
export default function TechStack() {
  const [layer, setLayer] = useState<SkillLayer>('code')
  const tabsRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)

  // Places the pill under the active tab; again whenever the tab row changes size (fonts, viewport).
  useLayoutEffect(() => {
    const tabs = tabsRef.current
    const pill = pillRef.current
    if (!tabs || !pill) return
    const place = () => {
      const active = tabs.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')
      if (!active) return
      pill.style.width = `${active.offsetWidth}px`
      pill.style.transform = `translateX(${active.offsetLeft}px)`
      pill.dataset.ready = 'true'
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(tabs)
    return () => observer.disconnect()
  }, [layer])

  return (
    <div className={styles.block}>
      <h3 className={styles.blockTitle}>Technologien</h3>

      <div ref={tabsRef} className={styles.tabs} role="group" aria-label="Kategorie wählen">
        <span ref={pillRef} className={styles.tabPill} aria-hidden="true" />
        {layers.map(l => (
          <button key={l} type="button" aria-pressed={l === layer} onClick={() => setLayer(l)}>
            {skillLayerLabel[l]}
          </button>
        ))}
      </div>

      <div className={`${styles.stack} ${styles.chipsArea}`}>
        {layers.map(l => (
          <ul key={l} className={styles.chips} data-active={l === layer} aria-hidden={l !== layer}>
            {skills
              .filter(s => s.layer === l)
              .map(s => (
                <li key={s.id}>{s.label}</li>
              ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
