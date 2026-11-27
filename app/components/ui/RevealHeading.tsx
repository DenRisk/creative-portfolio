'use client'

import { ReactNode, useRef } from 'react'
import { useInViewOnce } from '@/app/hooks/useInViewOnce'

type RevealHeadingProps = {
  as?: 'h2' | 'h3' | 'p'
  id?: string
  className?: string
  children: ReactNode
}

/** A display heading that opens its width axis once, the first time it scrolls into view. */
export function RevealHeading({ as: Tag = 'h2', id, className = '', children }: RevealHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInViewOnce(ref, '0px 0px -10% 0px')
  return (
    <Tag ref={ref} id={id} className={`display reveal-type ${inView ? 'is-in' : ''} ${className}`}>
      {children}
    </Tag>
  )
}
