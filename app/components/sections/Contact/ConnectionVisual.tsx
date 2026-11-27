'use client'

import { PointerEvent, useEffect, useRef } from 'react'
import { useMediaQuery } from '@/app/hooks/useMediaQuery'
import styles from './ConnectionVisual.module.css'

type ConnectionVisualProps = {
  /** Plays the entry once: the layers approach, the bridge grows, the orbit draws. */
  play: boolean
  /** The mail button is hovered or focused: the layers move a little closer. */
  linked: boolean
}

const SLICES = [1, 2, 3, 4, 5, 6]

/**
 * Two rounded layers that connect, built from real CSS 3D planes.
 * Plate positions follow two animatable numbers (--join, --link); the bridge is computed from them,
 * so it always spans exactly between the plates, whatever state they are in.
 */
export default function ConnectionVisual({ play, linked }: ConnectionVisualProps) {
  const rigRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const frame = useRef(0)
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')

  // Eases the tilt towards the pointer and stops as soon as it has settled.
  const tick = () => {
    const rig = rigRef.current
    const c = current.current
    const t = target.current
    c.x += (t.x - c.x) * 0.08
    c.y += (t.y - c.y) * 0.08
    if (rig) {
      rig.style.setProperty('--mx', c.x.toFixed(4))
      rig.style.setProperty('--my', c.y.toFixed(4))
    }
    frame.current = Math.abs(t.x - c.x) + Math.abs(t.y - c.y) > 0.001 ? requestAnimationFrame(tick) : 0
  }

  const aim = (x: number, y: number) => {
    target.current = { x, y }
    if (!frame.current) frame.current = requestAnimationFrame(tick)
  }

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!finePointer) return
    const r = e.currentTarget.getBoundingClientRect()
    aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1)
  }

  return (
    <div className={styles.scene} data-play={play} data-linked={linked} onPointerMove={onMove} onPointerLeave={() => aim(0, 0)} aria-hidden="true">
      <div className={styles.fit}>
        <div ref={rigRef} className={styles.rig}>
          <span className={`${styles.shadow} ${styles.shadowA}`} />
          <span className={`${styles.shadow} ${styles.shadowB}`} />

          <div className={`${styles.plate} ${styles.plateA}`}>
            {SLICES.map(i => (
              <span key={i} className={styles.slice} style={{ '--s': i } as React.CSSProperties} />
            ))}
            <span className={styles.face} />
          </div>

          <span className={styles.bridge} />

          <svg className={styles.orbit} viewBox="0 0 440 440">
            <circle className={styles.orbitLine} cx="220" cy="220" r="205" pathLength={1} />
            <g className={styles.dots}>
              <circle cx="15" cy="220" r="7" />
              <circle cx="425" cy="220" r="7" />
            </g>
          </svg>

          <div className={`${styles.plate} ${styles.plateB}`}>
            {SLICES.map(i => (
              <span key={i} className={styles.slice} style={{ '--s': i } as React.CSSProperties} />
            ))}
            <span className={styles.face} />
          </div>
        </div>
      </div>
    </div>
  )
}
