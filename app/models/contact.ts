import { IconIds } from '@/app/models/icons'

export type Contact = {
  email: string
  social: {
    id: IconIds
    label: string
    url: string
  }[]
  /** Path to the CV as a PDF. The download button only shows once it is set. */
  cvUrl: string | null
}
