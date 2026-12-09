export function dateKey(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1)
}

function utcDay(key: string): number {
  const [y, m, d] = key.split('-').map(Number)
  return Date.UTC(y, (m ?? 1) - 1, d ?? 1) / 86_400_000
}

export function daysBetween(from: string, to: string): number {
  return Math.round(utcDay(to) - utcDay(from))
}

export function addDays(key: string, amount: number): string {
  const d = parseDateKey(key)
  d.setDate(d.getDate() + amount)
  return dateKey(d)
}

export function todayKey(): string {
  return dateKey()
}

export function yesterdayKey(): string {
  return addDays(todayKey(), -1)
}

/** Lunes como inicio de semana. */
export function weekStartKey(d: Date = new Date()): string {
  const copy = new Date(d)
  const day = (copy.getDay() + 6) % 7
  copy.setDate(copy.getDate() - day)
  return dateKey(copy)
}

export function weekDayIndex(d: Date = new Date()): number {
  return (d.getDay() + 6) % 7
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = Math.max(0, Math.round(seconds % 60))
  if (m <= 0) return `${s} s`
  return `${m}:${String(s).padStart(2, '0')} min`
}

export function timeUntil(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function humanDate(key: string): string {
  const d = parseDateKey(key)
  return d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })
}
