export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFC')
    .replace(/[.,!?;:¡¿"'«»()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function answersMatch(input: string, answer: string, accepted: string[] = []): boolean {
  const normalized = normalizeText(input)
  if (!normalized) return false
  return [answer, ...accepted].some((candidate) => normalizeText(candidate) === normalized)
}

export function pluralize(count: number, singular: string, plural: string): string {
  return count === 1 ? singular : plural
}
