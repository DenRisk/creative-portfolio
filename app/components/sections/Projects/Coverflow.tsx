'use client'

import Image from 'next/image'
import { CSSProperties, KeyboardEvent, PointerEvent, useRef, useState } from 'react'
import { Project } from '@/app/models/project'
import { ringOffset } from '@/app/lib/projects'
import { useMediaQuery } from '@/app/hooks/useMediaQuery'
import styles from './Coverflow.module.css'
import { withBasePath } from '@/app/lib/basePath'

type CoverflowProps = {
  projects: Project[]
  active: number
  /** The section has scrolled into view: exhibits move into their places. */
  play: boolean
  /** First reveal: exhibits arrive one after another. */
  entering: boolean
  onStep: (dir: number) => void
  onSelect: (index: number) => void
}

/** Placement by distance from the active exhibit: x in % of the exhibit width, z in px, rotation in deg. */
type Slot = { x: number; z: number; ry: number; o: number; shade: number }

const slots: Record<'wide' | 'narrow', Slot[]> = {
  // Three exhibits: one neighbour per side, set back and turned towards the centre, fully inside the column.
  wide: [
    { x: 0, z: 0, ry: 0, o: 1, shade: 0 },
    { x: 54, z: -220, ry: 30, o: 1, shade: 0.22 },
    { x: 80, z: -380, ry: 36, o: 0, shade: 0.4 },
    { x: 92, z: -480, ry: 38, o: 0, shade: 0.5 },
  ],
  // Smaller screens: one neighbour per side, only hinted.
  narrow: [
    { x: 0, z: 0, ry: 0, o: 1, shade: 0 },
    { x: 60, z: -200, ry: 24, o: 0.9, shade: 0.28 },
    { x: 84, z: -320, ry: 28, o: 0, shade: 0.4 },
    { x: 96, z: -400, ry: 30, o: 0, shade: 0.5 },
  ],
}

/**
 * The coverflow: the active project in front and straight, its neighbours set back, turned and slightly shaded.
 * It holds no state of its own; drag, swipe, keys and clicks only report a step or a selection.
 */
export default function Coverflow({
  projects,
  active,
  play,
  entering,
  onStep,
  onSelect,
}: CoverflowProps) {
  const wide = useMediaQuery('(min-width: 1024px)', true)
  const stageRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; t: number; moved: boolean; id: number } | null>(null)
  const [dragging, setDragging] = useState(false)
  const n = projects.length
  const layout = wide ? slots.wide : slots.narrow

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') onStep(1)
    else if (e.key === 'ArrowLeft') onStep(-1)
    else return
    e.preventDefault()
  }

  // The drag offset is written straight to the stage, so moving the pointer never re-renders React.
  const setDragOffset = (px: number) => stageRef.current?.style.setProperty('--drag', `${px}px`)

  const onPointerDown = (e: PointerEvent) => {
    if (n < 2 || drag.current || (e.pointerType === 'mouse' && e.button !== 0)) return
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      t: performance.now(),
      moved: false,
      id: e.pointerId,
    }
  }

  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    if (!d.moved) {
      // A mostly vertical gesture belongs to the page scroll.
      if (Math.abs(e.clientY - d.y) > Math.abs(dx) && Math.abs(e.clientY - d.y) > 8) {
        drag.current = null
        return
      }
      if (Math.abs(dx) < 6) return
      d.moved = true
      setDragging(true)
      try {
        stageRef.current?.setPointerCapture(e.pointerId)
      } catch {
        // The pointer is already gone; the drag simply ends with the next pointerup.
      }
    }
    setDragOffset(dx * 0.45)
  }

  const endDrag = (e: PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    const dx = e.clientX - d.x
    const velocity = Math.abs(dx) / Math.max(1, performance.now() - d.t)
    setDragOffset(0)
    setDragging(false)
    if (!d.moved) return
    if (Math.abs(dx) > 60 || velocity > 0.4) onStep(dx < 0 ? 1 : -1)
    // A drag must not also count as a click on the exhibit underneath.
    const block = (ev: MouseEvent) => ev.stopPropagation()
    window.addEventListener('click', block, { capture: true, once: true })
    window.setTimeout(() => window.removeEventListener('click', block, { capture: true }), 0)
  }

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      tabIndex={0}
      aria-label={`Vorschau: ${projects[active]?.title}. Mit den Pfeiltasten wechseln.`}
      data-dragging={dragging}
      data-play={play}
      data-entering={entering}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* Static shapes behind the previews, as in the design: a light lobe, the main shape, a soft glow below. */}
      <svg
        className={styles.blobs}
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {/* Translucent like the design: light and see-through at the lower left, denser violet at the upper right. */}
          <linearGradient id="projects-blob-main" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#f4b6d3" stopOpacity="0.35" />
            <stop offset="0.45" stopColor="#ec8cbb" stopOpacity="0.55" />
            <stop offset="0.8" stopColor="#d27fcb" stopOpacity="0.6" />
            <stop offset="1" stopColor="#b273d6" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="projects-blob-lobe" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbe3ee" stopOpacity="0.85" />
            <stop offset="1" stopColor="#f1a9cb" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="projects-blob-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ea76ae" stopOpacity="0.22" />
            <stop offset="1" stopColor="#ea76ae" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M300 120C360 40 520 8 665 28C805 48 935 120 962 242C990 362 930 470 820 500C700 530 560 470 440 480C330 490 250 430 250 330C250 240 252 180 300 120Z"
          fill="url(#projects-blob-main)"
        />
        <path
          d="M226 118C232 52 300 14 380 22C452 30 480 88 438 136C394 184 296 194 254 170C232 158 223 140 226 118Z"
          fill="url(#projects-blob-lobe)"
        />
        <ellipse cx="560" cy="565" rx="460" ry="48" fill="url(#projects-blob-glow)" />
      </svg>

      <div className={styles.space}>
        {projects.map((project, i) => {
          const d = ringOffset(i, active, n)
          const ad = Math.abs(d)
          // Only exhibits that can be seen, or are about to be, are rendered.
          if (ad > 3) return null
          const slot = layout[ad]
          const sign = Math.sign(d)
          const style = {
            '--x': `${sign * slot.x}%`,
            '--z': `${slot.z}px`,
            '--ry': `${-sign * slot.ry}deg`,
            '--o': slot.o,
            '--shade': slot.shade,
            '--ad': ad,
            zIndex: 10 - ad,
          } as CSSProperties
          return (
            <button
              key={project.title}
              type="button"
              className={styles.exhibit}
              data-active={d === 0}
              data-hidden={slot.o === 0}
              style={style}
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => d !== 0 && onSelect(i)}
            >
              <span className={styles.frame}>
                <span className={styles.display}>
                  <Image
                    src={withBasePath(project.image.src)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    loading={ad <= 1 ? 'eager' : 'lazy'}
                    className={styles.shot}
                    draggable={false}
                  />
                </span>
                <span className={styles.shade} />
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
