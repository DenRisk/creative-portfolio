import styles from './Scenes.module.css'

type Token = [className: keyof typeof styles | '', text: string]

/** A short, real Angular component: a signal holds the focus, a computed value derives the skills from it. */
const lines: Token[][] = [
  [['kw', 'import'], ['', ' { Component, computed, signal } '], ['kw', 'from'], ['str', " '@angular/core'"], ['', ';']],
  [],
  [['dec', '@Component'], ['', '({']],
  [['prop', '  selector'], ['', ': '], ['str', "'app-about'"], ['', ',']],
  [['prop', '  template'], ['', ': '], ['str', '`<app-focus [area]="focus()" />`'], ['', ',']],
  [['', '})']],
  [['kw', 'export class '], ['type', 'AboutComponent'], ['', ' {']],
  [['kw', '  readonly '], ['prop', 'focus'], ['', ' = '], ['fn', 'signal'], ['', '<'], ['type', 'Focus'], ['', '>('], ['str', "'development'"], ['', ');']],
  [['kw', '  readonly '], ['prop', 'skills'], ['', ' = '], ['fn', 'computed'], ['', '(() => '], ['type', 'SKILLS'], ['', '['], ['kw', 'this'], ['', '.'], ['fn', 'focus'], ['', '()]);']],
  [['', '}']],
]

export default function CodeScene({ active }: { active: boolean }) {
  return (
    <div className={`${styles.scene} ${styles.code}`} data-active={active} aria-hidden="true" inert={!active}>
      <ol className={styles.lines}>
        {lines.map((tokens, i) => (
          <li key={i}>
            {tokens.map(([cls, text], j) => (
              <span key={j} className={cls ? styles[cls] : undefined}>
                {text}
              </span>
            ))}
            {i === 7 && <span className={styles.caret} />}
          </li>
        ))}
      </ol>
    </div>
  )
}
