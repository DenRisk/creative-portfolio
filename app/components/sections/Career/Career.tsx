'use client'

import { CSSProperties, KeyboardEvent, PointerEvent, useCallback, useEffect, useRef, useState } from 'react'
import { skills, stations } from '@/app/data/data'
import { formatMonths, formatRange, formatYears, stationKindLabel, stationMonths } from '@/app/lib/career'
import { useMediaQuery } from '@/app/hooks/useMediaQuery'
import { Icon } from '@/app/components/ui/Icon'
import CareerStack from './CareerStack'
import styles from './Career.module.css'

/** Where the section pins: wide enough for the composition, tall enough that it fits, and only with motion allowed. Must match the CSS. */
const PIN_QUERY = '(min-width: 768px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)'

const count = stations.length
const pad = (n: number) => String(n).padStart(2, '0')
const skillLabel = (id: string) => skills.find(s => s.id === id)?.label ?? id

/**
 * The career as a guided story. On large screens the section pins and every scroll step shows the next station;
 * the browser's own scroll snapping lets it settle on a station. Elsewhere the timeline and swipes switch stations directly.
 * The scroll position is the only source of the active station while pinned, so scroll, clicks and keys never disagree.
 */
export default function Career() {
  const [active, setActive] = useState(0)
  const [now, setNow] = useState<Date | null>(null)
  const pinned = useMediaQuery(PIN_QUERY)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const trackRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const swipe = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => setNow(new Date()), [])

  /** Geometry of the scroll track: where it starts on the page and how far one station step is. */
  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return null
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72
    const sticky = track.firstElementChild as HTMLElement
    const step = (track.offsetHeight - sticky.offsetHeight) / (count - 1)
    const start = track.getBoundingClientRect().top + window.scrollY - header
    return { step, start }
  }, [])

  // While pinned, the active station follows the scroll position. React skips the render when the index stays the same.
  useEffect(() => {
    if (!pinned) return
    let frame = 0
    const update = () => {
      frame = 0
      const m = measure()
      if (!m || m.step <= 0) return
      const index = Math.round((window.scrollY - m.start) / m.step)
      setActive(Math.min(count - 1, Math.max(0, index)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    // Settle on the exact station once scrolling (and snapping) has ended, even if a frame was skipped.
    window.addEventListener('scrollend', update)
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', update)
      window.removeEventListener('resize', onScroll)
    }
  }, [pinned, measure])

  const go = useCallback(
    (index: number) => {
      const target = Math.min(count - 1, Math.max(0, index))
      const m = pinned ? measure() : null
      if (m) window.scrollTo({ top: m.start + target * m.step, behavior: reduced ? 'auto' : 'smooth' })
      else setActive(target)
    },
    [pinned, measure, reduced],
  )

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const target = Math.min(count - 1, Math.max(0, next))
    tabRefs.current[target]?.focus({ preventScroll: true })
    go(target)
  }

  // A horizontal swipe on the content switches stations where the section does not pin.
  const onPointerDown = (e: PointerEvent) => {
    if (!pinned && e.pointerType !== 'mouse') swipe.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: PointerEvent) => {
    const start = swipe.current
    swipe.current = null
    if (!start) return
    const dx = e.clientX - start.x
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - start.y) * 1.5) go(active + (dx < 0 ? 1 : -1))
  }

  const months = stations.map(s => stationMonths(s, now))
  const longest = Math.max(...months.map(m => m ?? 0))

  return (
    <section id="werdegang" className={styles.section} aria-labelledby="werdegang-title">
      <div ref={trackRef} className={styles.track} data-pinned={pinned} style={{ '--steps': count - 1 } as CSSProperties}>
        <div className={styles.sticky}>
          <div className={`page-wrap ${styles.inner}`}>
            <header className={styles.head}>
              <div>
                <p className={styles.eyebrow}>Werdegang</p>
                <h2 id="werdegang-title" className={styles.title}>
                  Mein Weg<span>.</span>
                </h2>
              </div>
              <p className={styles.counter}>
                <span className="sr-only">Station </span>
                <span key={active} className={styles.counterCurrent}>
                  {pad(active + 1)}
                </span>
                <span aria-hidden="true"> / </span>
                <span className="sr-only"> von </span>
                {pad(count)}
              </p>
            </header>

            <div className={styles.timeline}>
              <div className={styles.rail} aria-hidden="true">
                <span className={styles.railFill} style={{ '--p': active / (count - 1) } as CSSProperties} />
              </div>
              <div className={styles.steps} role="tablist" aria-label="Stationen des Werdegangs">
                {stations.map((s, i) => (
                  <button
                    key={s.id}
                    ref={el => {
                      tabRefs.current[i] = el
                    }}
                    type="button"
                    role="tab"
                    id={`career-tab-${s.id}`}
                    aria-selected={i === active}
                    aria-controls={`career-panel-${s.id}`}
                    tabIndex={i === active ? 0 : -1}
                    data-state={i < active ? 'done' : i === active ? 'active' : 'todo'}
                    className={styles.step}
                    onClick={() => go(i)}
                    onKeyDown={e => onTabKey(e, i)}
                  >
                    <span className={styles.dot} aria-hidden="true">
                      <svg viewBox="0 0 16 16" className={styles.check}>
                        <path d="M3.5 8.5l3 3 6-7" />
                      </svg>
                    </span>
                    <span className={styles.stepLabel}>{s.short}</span>
                    <span className={styles.stepYears}>{formatYears(s)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.body} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipe.current = null)}>
              <CareerStack count={count} active={active} />
              <span className={styles.divider} aria-hidden="true" />

              <div className={styles.panels}>
                {stations.map((s, i) => {
                  const m = months[i]
                  const range = formatRange(s)
                  return (
                    <article
                      key={s.id}
                      id={`career-panel-${s.id}`}
                      role="tabpanel"
                      aria-labelledby={`career-tab-${s.id}`}
                      aria-hidden={i !== active}
                      inert={i !== active}
                      className={styles.panel}
                      data-state={i < active ? 'before' : i === active ? 'active' : 'after'}
                    >
                      <p className={styles.when} style={{ '--i': 0 } as CSSProperties}>
                        {range ?? stationKindLabel[s.kind]}
                      </p>
                      <div className={styles.duration} style={{ '--i': 1, '--w': m && longest ? m / longest : 0 } as CSSProperties}>
                        <span className={styles.durationLine} aria-hidden="true" />
                        <span className={styles.durationLabel}>{m ? formatMonths(m) : ''}</span>
                      </div>
                      <h3 className={styles.stationTitle} style={{ '--i': 2 } as CSSProperties}>
                        {s.title}
                      </h3>
                      <p className={styles.org} style={{ '--i': 3 } as CSSProperties}>
                        {s.org}
                        {s.place && <span>, {s.place}</span>}
                      </p>
                      {s.grade && (
                        <p className={styles.grade} style={{ '--i': 3 } as CSSProperties}>
                          Abschlussnote {s.grade}
                        </p>
                      )}
                      {s.highlights.length > 0 && (
                        <ul className={styles.highlights} style={{ '--i': 4 } as CSSProperties}>
                          {s.highlights.map(h => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      )}
                      {s.skills.length > 0 && (
                        <ul className={styles.skills} aria-label="Technologien" style={{ '--i': 5 } as CSSProperties}>
                          {s.skills.map(id => (
                            <li key={id}>{skillLabel(id)}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  )
                })}
              </div>
            </div>

            {/* Where the section does not pin, scrolling passes it by: these buttons show that there is more. */}
            <div className={styles.pager}>
              <p className={styles.pagerHint} aria-hidden="true">
                {active < count - 1 ? (
                  <>
                    Als Nächstes: <strong>{stations[active + 1].short}</strong>
                  </>
                ) : (
                  'Aktuelle Station'
                )}
              </p>
              <div className={styles.pagerButtons}>
                <button
                  type="button"
                  className={`${styles.pagerButton} ${styles.pagerPrev}`}
                  onClick={() => go(active - 1)}
                  disabled={active === 0}
                  aria-label="Vorherige Station"
                >
                  <Icon name="arrow-left" size={20} />
                </button>
                <button
                  type="button"
                  className={`${styles.pagerButton} ${styles.pagerNext}`}
                  onClick={() => go(active + 1)}
                  disabled={active === count - 1}
                  aria-label={active < count - 1 ? `Nächste Station: ${stations[active + 1].short}` : 'Nächste Station'}
                >
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* One snap point per station: the browser settles the scroll on a station, nothing is forced. */}
        {stations.map((s, i) => (
          <span key={s.id} className={styles.snap} style={{ '--i': i } as CSSProperties} aria-hidden="true" />
        ))}
      </div>
    </section>
  )
}
