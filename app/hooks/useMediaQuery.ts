'use client'

import { useSyncExternalStore } from 'react'

/** Live result of a media query. Returns `serverValue` during server rendering. */
export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    onChange => {
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  )
}
