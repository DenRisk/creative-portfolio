import { ProjectEffort } from '@/app/models/project'
import { projectEffort } from '@/app/lib/projects'
import styles from './EffortTag.module.css'

type Props = {
  effort: ProjectEffort
  className?: string
}

/** Three bars plus a word, so the scale reads without colour. */
export default function EffortTag({ effort, className }: Props) {
  const { level, label, hint } = projectEffort[effort]
  return (
    <span className={`${styles.tag} ${className ?? ''}`} title={hint}>
      <span className={styles.bars} aria-hidden="true">
        {[1, 2, 3].map(step => (
          <span key={step} className={styles.bar} data-on={step <= level} />
        ))}
      </span>
      <span>
        Aufwand: <strong className={styles.value}>{label}</strong>
      </span>
    </span>
  )
}
