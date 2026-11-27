import { Station, YearMonth } from '@/app/models/career'

const toIndex = (ym: YearMonth) => {
  const [y, m] = ym.split('-').map(Number)
  return y * 12 + (m - 1)
}

const nowIndex = (now: Date) => now.getFullYear() * 12 + now.getMonth()

/**
 * Months a station lasted, counting both the first and the last month.
 * A running station needs `now`; without it the result is null until the client knows the date.
 */
export function stationMonths(station: Station, now: Date | null): number | null {
  if (!station.start || !station.end) return station.months ?? null
  if (station.end === 'present') return now ? Math.max(1, nowIndex(now) - toIndex(station.start) + 1) : null
  return toIndex(station.end) - toIndex(station.start) + 1
}

export function formatMonths(months: number): string {
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts: string[] = []
  if (years) parts.push(`${years} ${years === 1 ? 'Jahr' : 'Jahre'}`)
  if (rest) parts.push(`${rest} ${rest === 1 ? 'Monat' : 'Monate'}`)
  return parts.join(' und ')
}

const monthFormat = new Intl.DateTimeFormat('de-DE', { month: '2-digit', year: 'numeric', timeZone: 'UTC' })

const formatYearMonth = (ym: YearMonth) => {
  const [y, m] = ym.split('-').map(Number)
  return monthFormat.format(new Date(Date.UTC(y, m - 1, 1)))
}

/** Exact range, e.g. "09/2017 – 08/2021". */
export function formatRange(station: Station): string | null {
  if (!station.start) return null
  if (station.end === 'present') return `seit ${formatYearMonth(station.start)}`
  return station.end ? `${formatYearMonth(station.start)} – ${formatYearMonth(station.end)}` : formatYearMonth(station.start)
}

/** Short range for the timeline, e.g. "2017 – 2021". */
export function formatYears(station: Station): string {
  if (!station.start) return 'im Studium'
  if (station.end === 'present') return `seit ${formatYearMonth(station.start)}`
  const from = station.start.slice(0, 4)
  const to = station.end?.slice(0, 4)
  return to && to !== from ? `${from} – ${to}` : from
}

export const stationKindLabel: Record<Station['kind'], string> = {
  education: 'Ausbildung',
  internship: 'Praktikum',
  work: 'Beruf',
}
