'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/app/hooks/useReducedMotion'
import { ComponentsArt, InterfaceArt, LogicArt } from './LayerArt'
import styles from './LayerStack.module.css'

const labels = ['Designsystem', 'Komponenten', 'Logik', 'Interface'] as const

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))

/** How far the layers move together at the end of the hero (0 = not at all, 1 = flat). */
const COLLAPSE = 0.72

/**
 * The hero's 3D element: an exploded view of an interface, from design system to finished screen.
 * Its rotation stays fixed. The layers spread out on load and move closer together while the hero scrolls away.
 */
export default function LayerStack() {
  const stageRef = useRef<HTMLDivElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const stage = stageRef.current
    const stack = stackRef.current
    if (!stage || !stack) return
    const section = stage.closest('section')
    const anchors = [...stack.querySelectorAll<HTMLElement>('[data-anchor]')]
    const planes = [...stack.children] as HTMLElement[]
    const tags = [...stage.querySelectorAll<HTMLElement>('[data-tag]')]
    const lines = [...stage.querySelectorAll<SVGLineElement>('[data-leader]')]
    const desktop = () => window.matchMedia('(min-width: 1024px)').matches

    const fullGap = () => (desktop() ? Math.min(118, window.innerWidth * 0.075) : 44)

    const start = performance.now()
    let frame = 0
    let visible = true
    let last = ''
    let tagX = 0

    /** 0 while the hero fills the screen, 1 once most of it has scrolled away with the page. */
    const progress = () => {
      if (!section || reduced) return 0
      const r = section.getBoundingClientRect()
      return clamp(-r.top / Math.max(1, r.height * 0.7))
    }

    /**
     * Fixes the label column for the fully spread stack, right of every layer.
     * If that column would leave the screen, the stack moves left once so it fits.
     * Runs on load and resize only, so nothing moves sideways while scrolling.
     */
    const fit = () => {
      if (!desktop()) return
      const gap = stack.style.getPropertyValue('--gap')
      stack.style.setProperty('--gap', `${fullGap()}px`)
      stack.style.setProperty('--shift', '0px')
      const s = stage.getBoundingClientRect()
      const right = () => Math.max(...planes.map(p => p.getBoundingClientRect().right)) - s.left
      const widest = Math.max(...tags.map(t => t.offsetWidth))
      const gutter = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gutter')) || 24
      const limit = window.innerWidth - gutter - s.left
      const shift = Math.max(0, right() + 48 + widest - limit)
      stack.style.setProperty('--shift', `${shift}px`)
      tagX = right() + 48
      stack.style.setProperty('--gap', gap)
      last = ''
    }

    /** Labels follow their layer up and down, always in the same column. */
    const placeTags = () => {
      const s = stage.getBoundingClientRect()
      anchors.forEach((a, i) => {
        const r = a.getBoundingClientRect()
        const y = r.top + r.height / 2 - s.top
        const x = r.left - s.left
        tags[i].style.transform = `translate(${tagX}px, ${y - tags[i].offsetHeight / 2}px)`
        lines[i].setAttribute('x1', String(x + 6))
        lines[i].setAttribute('x2', String(tagX - 4))
        lines[i].setAttribute('y1', String(y))
        lines[i].setAttribute('y2', String(y))
      })
    }

    const render = (now: number) => {
      frame = 0
      const intro = reduced ? 1 : easeOutCubic(clamp((now - start) / 1100))
      const p = progress()
      const gap = fullGap() * intro * (1 - p * COLLAPSE)
      stack.style.setProperty('--gap', `${gap.toFixed(2)}px`)
      stage.dataset.labels = String(intro > 0.85 && p < 0.45)

      const key = `${gap.toFixed(1)}|${window.innerWidth}|${window.innerHeight}`
      if (key !== last && desktop()) {
        placeTags()
        last = key
      }
      if (visible && intro < 1) frame = requestAnimationFrame(render)
    }

    const kick = () => {
      if (!frame && visible) frame = requestAnimationFrame(render)
    }

    const onResize = () => {
      fit()
      kick()
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      // Also pauses the gradient animation of the hero shape while the hero is off screen.
      if (section) section.dataset.visible = String(visible)
      kick()
    })
    if (section) io.observe(section)

    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(onResize)
    fit()
    kick()

    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', onResize)
    }
  }, [reduced])

  return (
    <div ref={stageRef} className={styles.stage} aria-hidden="true">
      <div ref={stackRef} className={styles.stack}>
        <div className={`${styles.plane} ${styles.system}`} style={{ '--i': 0 } as React.CSSProperties}>
          <span data-anchor className={styles.anchor} />
        </div>

        <div className={`${styles.plane} ${styles.components}`} style={{ '--i': 1 } as React.CSSProperties}>
          <div className={styles.inner}>
            <ComponentsArt className={styles.art} />
          </div>
          <span data-anchor className={styles.anchor} />
        </div>

        <div className={`${styles.plane} ${styles.logic}`} style={{ '--i': 2 } as React.CSSProperties}>
          <LogicArt className={styles.art} />
          <span data-anchor className={styles.anchor} />
        </div>

        <div className={`${styles.plane} ${styles.screen}`} style={{ '--i': 3 } as React.CSSProperties}>
          <InterfaceArt className={styles.art} />
          <span data-anchor className={styles.anchor} />
        </div>
      </div>

      <svg className={styles.leaders}>
        {labels.map(l => (
          <line key={l} data-leader />
        ))}
      </svg>
      {labels.map(l => (
        <span key={l} data-tag className={styles.tag}>
          {l}
        </span>
      ))}
    </div>
  )
}
