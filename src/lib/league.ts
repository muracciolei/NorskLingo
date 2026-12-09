const FAKE_NAMES = [
  'Sofi',
  'Mateo',
  'Ingrid',
  'Lars',
  'Cami',
  'Nico',
  'Astrid',
  'Tomi',
  'Maja',
  'Erik',
  'Vale',
  'Jonas',
]

const COLORS = [
  '#58cc02',
  '#1cb0f6',
  '#ce82ff',
  '#ff9600',
  '#ff4b4b',
  '#00cd9c',
  '#ff86d0',
  '#2b70c9',
  '#ffc800',
  '#7c5cff',
  '#f5544d',
  '#38bdf8',
]

function hash(text: string): number {
  let value = 0
  for (let i = 0; i < text.length; i++) {
    value = (value * 31 + text.charCodeAt(i)) >>> 0
  }
  return value
}

export type LeagueUser = {
  id: string
  name: string
  xp: number
  isUser: boolean
  color: string
}

export function buildLeague(
  userXp: number,
  userName: string,
  weekStart: string,
  dayIndex: number,
): LeagueUser[] {
  const users: LeagueUser[] = FAKE_NAMES.map((name, index) => {
    const seed = hash(`${weekStart}:${name}`)
    const base = 14 + (seed % 235)
    const growth = (seed % 13) * dayIndex
    return {
      id: `bot-${index}`,
      name,
      xp: base + growth,
      isUser: false,
      color: COLORS[index % COLORS.length],
    }
  })

  users.push({
    id: 'user',
    name: userName || 'Vos',
    xp: userXp,
    isUser: true,
    color: '#58cc02',
  })

  return users.sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name))
}

export function leagueName(totalXp: number): string {
  if (totalXp >= 1500) return 'Liga Diamante'
  if (totalXp >= 800) return 'Liga Oro'
  if (totalXp >= 400) return 'Liga Plata'
  if (totalXp >= 150) return 'Liga Bronce'
  return 'Liga Madera'
}

export function leagueIcon(totalXp: number): string {
  if (totalXp >= 1500) return '💎'
  if (totalXp >= 800) return '🥇'
  if (totalXp >= 400) return '🥈'
  if (totalXp >= 150) return '🥉'
  return '🪵'
}
