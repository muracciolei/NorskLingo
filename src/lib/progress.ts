import { achievements, evaluateAchievements, type Achievement } from '../data/achievements'
import { lessonById } from '../data/curriculum'
import { daysBetween, todayKey, weekStartKey } from './dates'
import type { AppState } from './state'

export type SessionMode = 'lesson' | 'checkpoint' | 'practice' | 'review'

export type FinishPayload = {
  mode: SessionMode
  lessonId?: string
  total: number
  correct: number
  mistakesMade: number
  durationSec: number
  wrongKeys: string[]
  correctKeys: string[]
}

export type CompletionSummary = {
  mode: SessionMode
  lessonId?: string
  xpEarned: number
  gemsEarned: number
  accuracy: number
  correct: number
  total: number
  durationSec: number
  perfect: boolean
  stars: number
  firstTime: boolean
  goalReached: boolean
  goalJustReached: boolean
  streak: number
  streakIncreased: boolean
  dailyXp: number
  goal: number
  heartRestored: boolean
  newAchievements: Achievement[]
}

export function finishSession(
  input: AppState,
  payload: FinishPayload,
  now: number = Date.now(),
): { state: AppState; summary: CompletionSummary } {
  const state = { ...input }
  const firstTime = payload.lessonId ? !state.completed[payload.lessonId] : false
  const perfect = payload.mistakesMade === 0
  const accuracy =
    payload.total > 0 ? Math.round((payload.correct / payload.total) * 100) : 100
  const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1

  let base = 0
  let perfectBonus = 0
  let gems = 0

  switch (payload.mode) {
    case 'checkpoint':
      base = firstTime ? 20 : 10
      perfectBonus = firstTime ? 10 : 5
      gems = firstTime ? 15 : 5
      break
    case 'lesson':
      base = firstTime ? 10 : 5
      perfectBonus = firstTime ? 5 : 2
      gems = firstTime ? 5 : 2
      break
    case 'review':
      base = 5
      perfectBonus = 2
      gems = 2
      break
    case 'practice':
      base = 5
      perfectBonus = 3
      gems = 3
      break
  }

  const xpEarned = base + (perfect ? perfectBonus : 0)
  const today = todayKey()
  const weeklyKey = weekStartKey()

  const completed = { ...state.completed }
  if (payload.lessonId && payload.mode !== 'practice') {
    const previous = completed[payload.lessonId]
    completed[payload.lessonId] = {
      stars: Math.max(previous?.stars ?? 0, stars),
      bestAccuracy: Math.max(previous?.bestAccuracy ?? 0, accuracy),
      times: (previous?.times ?? 0) + 1,
      lastAt: now,
    }
  }

  const dailyXp = (state.daily.date === today ? state.daily.xp : 0) + xpEarned
  const weeklyXp =
    (state.weekly.weekStart === weeklyKey ? state.weekly.xp : 0) + xpEarned
  const history = { ...state.history }
  history[today] = (history[today] ?? 0) + xpEarned

  let hearts = state.hearts
  let heartsAt = state.heartsAt
  let heartRestored = false
  if (payload.mode === 'practice' && hearts < 5) {
    hearts += 1
    heartRestored = true
    if (hearts >= 5) heartsAt = now
  }

  const goalReached = dailyXp >= state.goal
  let streak = state.streak
  let lastGoalDate = state.lastGoalDate
  let freezes = state.freezes
  let streakIncreased = false
  let goalJustReached = false

  if (goalReached && lastGoalDate !== today) {
    goalJustReached = true
    if (!lastGoalDate) {
      streak = 1
    } else {
      const gap = daysBetween(lastGoalDate, today)
      if (gap === 1) {
        streak += 1
      } else if (gap === 2 && freezes > 0) {
        freezes -= 1
        streak += 1
      } else {
        streak = 1
      }
    }
    lastGoalDate = today
    streakIncreased = streak > state.streak
  }

  let mistakes = state.mistakes.filter((key) => !payload.correctKeys.includes(key))
  for (const key of payload.wrongKeys) {
    if (!mistakes.includes(key)) mistakes.push(key)
  }
  mistakes = mistakes.slice(-80)

  const historyKeys = Object.keys(history).sort()
  if (historyKeys.length > 120) {
    for (const key of historyKeys.slice(0, historyKeys.length - 120)) {
      delete history[key]
    }
  }

  let next: AppState = {
    ...state,
    xp: state.xp + xpEarned,
    gems: state.gems + gems,
    hearts,
    heartsAt,
    streak,
    lastGoalDate,
    freezes,
    daily: { date: today, xp: dailyXp },
    weekly: { weekStart: weeklyKey, xp: weeklyXp },
    history,
    completed,
    mistakes,
  }

  const unlocked = evaluateAchievements(next)
  const newIds = unlocked.filter((id) => !state.achievements.includes(id))
  if (newIds.length > 0) {
    next = { ...next, achievements: [...state.achievements, ...newIds] }
  }

  const summary: CompletionSummary = {
    mode: payload.mode,
    lessonId: payload.lessonId,
    xpEarned,
    gemsEarned: gems,
    accuracy,
    correct: payload.correct,
    total: payload.total,
    durationSec: Math.max(1, Math.round(payload.durationSec)),
    perfect,
    stars,
    firstTime,
    goalReached,
    goalJustReached,
    streak,
    streakIncreased,
    dailyXp,
    goal: state.goal,
    heartRestored,
    newAchievements: newIds
      .map((id) => achievements.find((a) => a.id === id))
      .filter((a): a is Achievement => Boolean(a)),
  }

  return { state: next, summary }
}

export function sessionTitle(mode: SessionMode, lessonId?: string): string {
  if (mode === 'practice') return 'Práctica'
  if (!lessonId) return 'Lección'
  const item = lessonById.get(lessonId)
  if (!item) return 'Lección'
  if (mode === 'checkpoint') return item.lesson.title
  return item.lesson.title
}
