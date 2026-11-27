import { SkillId } from '@/app/models/skill'

type Month = '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12'

/** A month in the form `2021-09`. */
export type YearMonth = `${number}-${Month}`

export type StationKind = 'education' | 'internship' | 'work'

export type Station = {
  id: string
  kind: StationKind
  /** Short name for the timeline, e.g. "Bachelor". */
  short: string
  title: string
  org: string
  place?: string
  start?: YearMonth
  end?: YearMonth | 'present'
  /** Length in months when there are no exact dates. */
  months?: number
  grade?: string
  highlights: string[]
  /** Skills used at this station, the basis for the skill connections. */
  skills: SkillId[]
}
