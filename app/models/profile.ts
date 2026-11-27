import { UiIconName } from '@/app/models/icons'

export type Language = {
  label: string
  level: string
}

export type InterestId = 'gaming' | '3d' | 'cooking' | 'music' | 'sport' | 'film'

export type Interest = {
  id: InterestId
  label: string
  icon: UiIconName
}

export type FocusId = 'development' | 'design'

/** One professional focus of the About section. It drives the visualisation and its side panel. */
export type FocusArea = {
  id: FocusId
  label: string
  icon: UiIconName
  /** File name shown in the window tab of the visualisation. */
  file: string
  /** Title of the small side panel. */
  panelTitle: string
  points: string[]
}

export type Profile = {
  name: string
  role: string
  intro: string
  about: string
  languages: Language[]
  interests: Interest[]
}
