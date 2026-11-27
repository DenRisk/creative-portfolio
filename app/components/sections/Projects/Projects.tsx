'use client'

import { CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { projects } from '@/app/data/data'
import { Project } from '@/app/models/project'
import { orderProjects, projectKindLabel, projectTech, ringOffset } from '@/app/lib/projects'
import { useInViewOnce } from '@/app/hooks/useInViewOnce'
import { Button, ButtonLink } from '@/app/components/ui/Button'
import { Icon } from '@/app/components/ui/Icon'
import Coverflow from './Coverflow'
import ProjectDialog from './ProjectDialog'
import EffortTag from './EffortTag'
import styles from './Projects.module.css'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The project exhibition. One state drives everything: the coverflow, the counter, the progress line and the info.
 * The left column stays put; only the right column changes when the project changes.
 */
export default function Projects() {
  const list = useMemo(() => orderProjects(projects), [])
  const n = list.length
  const [active, setActive] = useState(0)
  // Direction of the last change, for the counter and the info: 1 = forward, -1 = back.
  const [dir, setDir] = useState(1)
  const [detail, setDetail] = useState<Project | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInViewOnce(sectionRef, '0px 0px -25% 0px')
  const [entering, setEntering] = useState(true)

  // The entry choreography (staggered exhibits) only applies to the first reveal.
  useEffect(() => {
    if (!inView) return
    const t = window.setTimeout(() => setEntering(false), 1100)
    return () => window.clearTimeout(t)
  }, [inView])

  const step = useCallback(
    (d: number) => {
      setDir(d)
      setActive(a => (((a + d) % n) + n) % n)
    },
    [n]
  )

  const select = useCallback(
    (i: number) => {
      setDir(ringOffset(i, active, n) < 0 ? -1 : 1)
      setActive(i)
    },
    [active, n]
  )

  const current = list[active]
  if (!current) return null

  return (
    <section
      ref={sectionRef}
      id="projekte"
      className={styles.section}
      data-in={inView}
      aria-labelledby="projekte-title"
    >
      <div className={`page-wrap ${styles.grid}`}>
        <div className={styles.side}>
          <p className={styles.eyebrow}>Projekte</p>
          <h2 id="projekte-title" className={styles.title}>
            Ausgewählte Projekte<span>.</span>
          </h2>
          <p className={styles.intro}>
            Eine Auswahl meiner Arbeiten – von modernen Interfaces bis hin zu interaktiven
            Web-Anwendungen.
          </p>

          {n > 1 && (
            <div className={styles.controller}>
              <div className={styles.position}>
                <p className={styles.counter}>
                  <span className={styles.counterWindow}>
                    <span key={active} className={styles.counterCurrent} data-dir={dir}>
                      {pad(active + 1)}
                    </span>
                  </span>
                  <span className={styles.counterTotal} aria-hidden="true">
                    {' / '}
                    {pad(n)}
                  </span>
                  <span className="sr-only"> von {n}</span>
                </p>
                <span className={styles.progress} aria-hidden="true">
                  <span style={{ '--p': (active + 1) / n } as CSSProperties} />
                </span>
              </div>
              <div className={styles.arrows}>
                <button
                  type="button"
                  className={`${styles.arrow} ${styles.prev}`}
                  onClick={() => step(-1)}
                  aria-label="Vorheriges Projekt"
                >
                  <Icon name="arrow-left" size={20} />
                </button>
                <button
                  type="button"
                  className={`${styles.arrow} ${styles.next}`}
                  onClick={() => step(1)}
                  aria-label="Nächstes Projekt"
                >
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
          )}
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <div
          className={styles.main}
          role="region"
          aria-roledescription="Karussell"
          aria-label="Ausgewählte Projekte"
        >
          <p className="sr-only" role="status">
            Projekt {active + 1} von {n}: {current.title}
          </p>

          <Coverflow
            projects={list}
            active={active}
            entering={entering}
            play={inView}
            onStep={step}
            onSelect={select}
          />

          <div className={styles.infos}>
            {list.map((p, i) => {
              const d = ringOffset(i, active, n)
              // Only the active project and its direct neighbours are rendered; the rest has nothing to show.
              if (Math.abs(d) > 2) return null
              const isActive = d === 0
              return (
                <div
                  key={p.title}
                  className={styles.info}
                  data-state={isActive ? 'active' : d < 0 ? 'before' : 'after'}
                  aria-hidden={!isActive}
                  inert={!isActive}
                >
                  <div className={styles.meta}>
                    <p className={styles.kind}>{projectKindLabel[p.kind]}</p>
                    <EffortTag effort={p.effort} />
                  </div>
                  <h3 className={styles.name}>{p.title}</h3>
                  <p className={styles.summary}>{p.summary}</p>
                  <ul className={styles.chips} aria-label="Technologien">
                    {projectTech(p).map(t => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className={styles.actions}>
                    {p.siteUrl && (
                      <ButtonLink href={p.siteUrl} external icon="arrow-up-right">
                        Live ansehen
                      </ButtonLink>
                    )}
                    {p.codeUrl && (
                      <ButtonLink href={p.codeUrl} external variant="outline" icon="github">
                        Code
                      </ButtonLink>
                    )}
                    <Button variant="outline" onClick={() => setDetail(p)}>
                      Details
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <ProjectDialog project={detail} onClose={() => setDetail(null)} />
    </section>
  )
}
