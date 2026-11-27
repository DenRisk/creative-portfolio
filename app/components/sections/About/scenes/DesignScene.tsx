import styles from './Scenes.module.css'

const swatches = ['var(--color-plum)', 'var(--color-magenta)', 'var(--color-pink)', 'var(--color-apricot)', 'var(--color-violet)']

/** A stylised design canvas: an artboard with layout grid, wireframe, a selected component and an inspector. */
export default function DesignScene({ active }: { active: boolean }) {
  return (
    <div className={`${styles.scene} ${styles.design}`} data-active={active} aria-hidden="true" inert={!active}>
      <div className={styles.artboard}>
        <span className={styles.artboardLabel}>Startseite</span>
        <div className={styles.grid}>
          {Array.from({ length: 6 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <span className={`${styles.wf} ${styles.wfNav}`} />
        <span className={`${styles.wf} ${styles.wfTitle}`} />
        <span className={`${styles.wf} ${styles.wfTitleShort}`} />
        <span className={`${styles.wf} ${styles.wfText}`} />
        <span className={`${styles.wf} ${styles.wfText2}`} />
        <span className={styles.wfButton}>
          <span className={styles.selection}>
            <b>Button 44px</b>
            <i />
            <i />
            <i />
            <i />
          </span>
        </span>
        <span className={`${styles.wf} ${styles.wfCard}`} />
        <span className={`${styles.wf} ${styles.wfCard2}`} />
      </div>

      <div className={styles.inspector}>
        <p>Farben</p>
        <div className={styles.swatches}>
          {swatches.map(c => (
            <i key={c} style={{ background: c }} />
          ))}
        </div>
        <p>Typografie</p>
        <div className={styles.typo}>
          <span>Aa</span>
          <small>Montserrat 800</small>
        </div>
        <p>Tokens</p>
        <div className={styles.tokens}>
          <span>--radius-lg</span>
          <span>--space-6</span>
        </div>
      </div>
    </div>
  )
}
