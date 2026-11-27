import { useEffect, useState } from 'react'

/** Re-renders every 20 s so the two live clocks stay current */
export function useNow(intervalMs = 20_000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}

const fmt = (zone: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit', hour12: true })

const NY = fmt('America/New_York')
const PK = fmt('Asia/Karachi')

export function timeIn(zone: 'ny' | 'pk', d: Date) {
  return (zone === 'ny' ? NY : PK).format(d)
}

/** True on weekdays between 9:00 and 18:00 New York time */
export function nyBusinessHours(d: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(d)
  const wd = parts.find((p) => p.type === 'weekday')?.value ?? ''
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24
  return !['Sat', 'Sun'].includes(wd) && h >= 9 && h < 18
}
