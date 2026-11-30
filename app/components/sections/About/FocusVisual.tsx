'use client'

import { PointerEvent, useEffect, useRef } from 'react'
import { FocusArea } from '@/app/models/profile'
import { useReducedMotion } from '@/app/hooks/useReducedMotion'
import { useInViewOnce } from '@/app/hooks/useInViewOnce'
import { Icon } from '@/app/components/ui/Icon'
import CodeScene from './scenes/CodeScene'
import DesignScene from './scenes/DesignScene'
import styles from './FocusVisual.module.css'

type Props = {
  id: string
  focus: FocusArea
}

/** Dot colours of the side panel, from the portfolio palette. */
const dots = ['var(--color-violet)', 'var(--color-magenta)', 'var(--color-magenta-light)', 'var(--color-apricot)', 'var(--color-pink)']

/**
 * The spatial visualisation of the About section: one window that turns into a code editor
 * or a design canvas, with a smaller panel floating in front of it.
 */
export default function FocusVisual({ id, focus }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const depthRef = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const reduced = useReducedMotion()
  const inView = useInViewOnce(rootRef, '0px 0px -20% 0px')

  // Switching focus: the window dips into the depth and comes back with its new content.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (reduced) return
    const animation = depthRef.current?.animate(
      [{ transform: 'translateZ(0)' }, { transform: 'translateZ(-90px)', offset: 0.42 }, { transform: 'translateZ(0)' }],
      { duration: 560, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    )
    return () => animation?.cancel()
  }, [focus.id, reduced])

  // Each layer follows the pointer a little differently, which creates the depth.
  const onPointerMove = (e: PointerEvent) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const el = rootRef.current
    el?.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    el?.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }

  const onPointerLeave = () => {
    rootRef.current?.style.setProperty('--mx', '0')
    rootRef.current?.style.setProperty('--my', '0')
  }

  return (
    <div
      id={id}
      ref={rootRef}
      className={styles.visual}
      data-focus={focus.id}
      data-in={inView}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <svg className={styles.blobs} viewBox="0 0 600 480" aria-hidden="true">
        <defs>
          <linearGradient id="about-blob-warm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--color-apricot)" />
            <stop offset="1" stopColor="var(--color-pink)" />
          </linearGradient>
          <linearGradient id="about-blob-cool" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--color-pink)" />
            <stop offset="1" stopColor="var(--color-violet)" />
          </linearGradient>
        </defs>
        <path
          className={styles.blobWarm}
          d="M70 160C90 70 190 30 280 52C360 72 380 150 340 230C300 310 230 420 140 410C60 400 50 260 70 160Z"
          fill="url(#about-blob-warm)"
        />
        <path
          className={styles.blobCool}
          d="M330 40C420 10 540 30 580 110C610 180 560 260 520 320C470 390 400 360 380 290C360 220 260 70 330 40Z"
          fill="url(#about-blob-cool)"
        />
      </svg>

      <div className={styles.stage}>
        <div className={styles.main}>
          <div ref={depthRef} className={styles.depth}>
            <div className={styles.window}>
              <div className={styles.bar} aria-hidden="true">
                <span className={styles.dots}>
                  <i />
                  <i />
                  <i />
                </span>
                <span key={focus.id} className={styles.tab}>
                  <Icon name={focus.icon} size={14} />
                  {focus.file}
                </span>
              </div>
              <div className={styles.body}>
                <CodeScene active={focus.id === 'development'} />
                <DesignScene active={focus.id === 'design'} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Outside the stage on purpose: older Safari sorts everything under a perspective by depth
          and ignores z-index, which pushed this panel behind the tilted window. */}
      <aside className={styles.side} aria-live="polite">
        <div key={focus.id} className={styles.sideInner}>
          <p className={styles.sideTitle}>{focus.panelTitle}</p>
          <ul className={styles.points}>
            {focus.points.map((point, i) => (
              <li key={point}>
                <i style={{ background: dots[i % dots.length] }} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}
