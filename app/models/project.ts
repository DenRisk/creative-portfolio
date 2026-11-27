import { IconIds } from '@/app/models/icons'

export type ProjectKind = 'app' | 'landing' | 'scene'

/** Rough scope of the work, shown to visitors as a three-step scale. */
export type ProjectEffort = 'small' | 'medium' | 'large'

export type Project = {
  siteUrl: string
  codeUrl?: string
  title: string
  /** One sentence shown wherever the project appears. */
  summary: string
  /** Full description, shown in the detail view. */
  description: string[]
  image: { src: string; alt: string }
  techIcons: (IconIds | 'separator')[]
  techFilter: ProjectFilterCodes[]
  /** Applications with state and logic get more room than landing pages. */
  kind: ProjectKind
  effort: ProjectEffort
  featured?: boolean
}

export type ProjectFilterCodes =
  'all' | 'javascript' | 'typescript' | 'react' | 'angular' | 'tailwind' | 'scss'

export type ProjectFilter = {
  code: ProjectFilterCodes
  label: string
}
