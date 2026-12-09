import { addDays, daysBetween, todayKey, weekStartKey } from './dates'

export const MAX_HEARTS = 5
export const HEART_REGEN_MS = 10 * 60 * 1000
export const MAX_FREEZES = 3
export const HEART_REFILL_COST = 100
export const FREEZE_COST = 50

export type LessonProgress = {
  stars: number
  bestAccuracy: number
  times: number
  lastAt: number
}

export type AppState = {
  version: 1
  onboarded: boolean
  name: string
  reason: string
  goal: number
  xp: number
  gems: number
  hearts: number
  heartsAt: number
  streak: number
  lastGoalDate: string | null
  freezes: number
  daily: { date: string; xp: number }
  weekly: { weekStart: string; xp: number }
  history: Record<string, number>
  completed: Record<string, LessonProgress>
  mistakes: string[]
  achievements: string[]
  sound: boolean
  createdAt: number
}

const STORAGE_KEY = 'norsklingo.state.v1'

export function defaultState(): AppState {
  const now = Date.now()
  return {
    version: 1,
    onboarded: false,
    name: '',
    reason: '',
    goal: 30,
    xp: 0,
    gems: 20,
    hearts: MAX_HEARTS,
    heartsAt: now,
    streak: 0,
    lastGoalDate: null,
    freezes: 0,
    daily: { date: todayKey(), xp: 0 },
    weekly: { weekStart: weekStartKey(), xp: 0 },
    history: {},
    completed: {},
    mistakes: [],
    achievements: [],
    sound: true,
    createdAt: now,
  }
}

export function regenerateHearts(state: AppState, now: number): AppState {
  if (state.hearts >= MAX_HEARTS) {
    return state.heartsAt === now ? state : { ...state, heartsAt: now }
  }
  if (!Number.isFinite(state.heartsAt) || state.heartsAt > now) {
    return { ...state, heartsAt: now }
  }
  const elapsed = now - state.heartsAt
  const gained = Math.floor(elapsed / HEART_REGEN_MS)
  if (gained <= 0) return state
  const hearts = Math.min(MAX_HEARTS, state.hearts + gained)
  const heartsAt = hearts >= MAX_HEARTS ? now : state.heartsAt + gained * HEART_REGEN_MS
  return { ...state, hearts, heartsAt }
}

export function normalizeState(input: AppState, now: number = Date.now()): AppState {
  let state = { ...input }
  let changed = false

  const today = todayKey()
  if (state.daily?.date !== today) {
    state = { ...state, daily: { date: today, xp: 0 } }
    changed = true
  }

  const week = weekStartKey()
  if (state.weekly?.weekStart !== week) {
    state = { ...state, weekly: { weekStart: week, xp: 0 } }
    changed = true
  }

  const regen = regenerateHearts(state, now)
  if (regen !== state) {
    state = regen
    changed = true
  }

  // Si se salteó un solo día, una protección de racha se consume sola.
  if (state.lastGoalDate) {
    const gap = daysBetween(state.lastGoalDate, today)
    if (gap >= 2) {
      if (gap === 2 && state.freezes > 0) {
        state = {
          ...state,
          freezes: state.freezes - 1,
          lastGoalDate: addDays(today, -1),
        }
      } else {
        state = { ...state, streak: 0, lastGoalDate: null }
      }
      changed = true
    }
  }

  if (state.hearts > MAX_HEARTS) {
    state = { ...state, hearts: MAX_HEARTS }
    changed = true
  }

  return changed ? state : input
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    const parsed = JSON.parse(raw) as Partial<AppState>
    const merged: AppState = {
      ...defaultState(),
      ...parsed,
      version: 1,
      daily: parsed.daily ?? { date: todayKey(), xp: 0 },
      weekly: parsed.weekly ?? { weekStart: weekStartKey(), xp: 0 },
      history: parsed.history ?? {},
      completed: parsed.completed ?? {},
      mistakes: parsed.mistakes ?? [],
      achievements: parsed.achievements ?? [],
    }
    return normalizeState(merged)
  } catch {
    return defaultState()
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Si el almacenamiento está lleno o bloqueado, la app sigue funcionando.
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // nada
  }
}

export function goalMinutes(goal: number): number {
  if (goal <= 10) return 5
  if (goal <= 20) return 10
  if (goal <= 30) return 15
  return 20
}
