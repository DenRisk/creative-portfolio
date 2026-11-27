'use client'

import { useEffect, useState } from 'react'
import { Icon } from '@/app/components/ui/Icon'
import styles from './Contact.module.css'

type State = 'idle' | 'copied' | 'failed'

/** The address as quiet text. A click copies it; only a successful copy shows "Kopiert". */
export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const t = window.setTimeout(() => setState('idle'), 2000)
    return () => window.clearTimeout(t)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <>
      <button type="button" className={styles.copyButton} data-state={state} onClick={copy} aria-label={`E-Mail-Adresse ${email} kopieren`}>
        <span className={styles.copyAddress}>{email}</span>
        <span className={styles.copyIcon} aria-hidden="true">
          <Icon name="copy" size={16} />
          <Icon name="check" size={16} />
        </span>
      </button>
      <span className={styles.copied} data-show={state === 'copied'} aria-hidden="true">
        Kopiert
      </span>
      <span className="sr-only" role="status">
        {state === 'copied' ? 'E-Mail-Adresse kopiert' : state === 'failed' ? 'Kopieren nicht möglich. Bitte die Adresse markieren.' : ''}
      </span>
    </>
  )
}
