'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { Project } from '@/app/models/project'
import { projectEffort, projectKindLabel, projectTech } from '@/app/lib/projects'
import EffortTag from './EffortTag'
import { Button, ButtonLink } from '@/app/components/ui/Button'
import { Icon } from '@/app/components/ui/Icon'
import styles from './ProjectDialog.module.css'
import { withBasePath } from '@/app/lib/basePath'

type Props = {
  project: Project | null
  onClose: () => void
}

/** Full project description in a native modal dialog: focus trap, Escape and focus return come from the platform. */
export default function ProjectDialog({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={e => {
        if (e.target === ref.current) onClose()
      }}
    >
      {project && (
        <div className={styles.inner}>
          <div className={styles.top}>
            <p className={styles.kind}>{projectKindLabel[project.kind]}</p>
            <button
              type="button"
              className={styles.close}
              onClick={onClose}
              aria-label="Details schließen"
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <h3 id="project-dialog-title" className={`display ${styles.title}`}>
            {project.title}
          </h3>
          <div className={styles.image}>
            <Image
              src={withBasePath(project.image.src)}
              alt={project.image.alt}
              fill
              sizes="(min-width: 768px) 720px, 92vw"
              className="object-cover object-top"
            />
          </div>
          <div className={styles.text}>
            {project.description.map(p => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className={styles.tech}>
            <span>Technologien:</span> {projectTech(project).join(', ')}
          </p>
          <div className={styles.effort}>
            <EffortTag effort={project.effort} />
            <p>{projectEffort[project.effort].hint}</p>
          </div>
          <div className={styles.actions}>
            <ButtonLink href={project.siteUrl} external icon="arrow-up-right">
              Live ansehen
            </ButtonLink>
            {project.codeUrl && (
              <ButtonLink href={project.codeUrl} external variant="outline" icon="github">
                Code
              </ButtonLink>
            )}
            <Button variant="quiet" onClick={onClose}>
              Schließen
            </Button>
          </div>
        </div>
      )}
    </dialog>
  )
}
