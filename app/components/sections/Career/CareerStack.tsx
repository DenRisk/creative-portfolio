import { CSSProperties } from 'react'
import styles from './CareerStack.module.css'

type CareerStackProps = {
  count: number
  active: number
}

/**
 * One sheet per station. Reached sheets lie on the stack, the active one carries the gradient,
 * the ones still ahead float above as a faint preview. The space for all sheets is reserved from the start.
 */
export default function CareerStack({ count, active }: CareerStackProps) {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.rig}>
        <span className={styles.floor} />
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className={styles.sheet}
            data-state={i < active ? 'placed' : i === active ? 'active' : 'preview'}
            style={{ '--i': i } as CSSProperties}
          />
        ))}
      </div>
    </div>
  )
}
