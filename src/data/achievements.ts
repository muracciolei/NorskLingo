import { curriculum, flatLessons, vocabByNo } from '../data/curriculum'
import type { AppState } from '../lib/state'

export type Achievement = {
  id: string
  title: string
  description: string
  emoji: string
  color: string
  check: (state: AppState, stats: AchievementStats) => boolean
}

export type AchievementStats = {
  lessonsDone: number
  wordsLearned: number
  completedUnits: number
  courseComplete: boolean
  hasPerfect: boolean
}

export function getStats(state: AppState): AchievementStats {
  const completedIds = Object.keys(state.completed)
  const lessonsDone = flatLessons.filter(
    (item) => item.lesson.kind !== 'checkpoint' && completedIds.includes(item.lesson.id),
  ).length

  const words = new Set<string>()
  for (const item of flatLessons) {
    if (!state.completed[item.lesson.id]) continue
    for (const v of item.lesson.vocab) words.add(v.no)
  }

  const completedUnits = curriculum.filter((unit) =>
    unit.lessons.every((lesson) => Boolean(state.completed[lesson.id])),
  ).length

  return {
    lessonsDone,
    wordsLearned: words.size,
    completedUnits,
    courseComplete: completedUnits === curriculum.length,
    hasPerfect: Object.values(state.completed).some((p) => p.bestAccuracy >= 100),
  }
}

export function learnedVocabNos(state: AppState): string[] {
  const result: string[] = []
  for (const item of flatLessons) {
    if (!state.completed[item.lesson.id]) continue
    for (const v of item.lesson.vocab) {
      if (!result.includes(v.no)) result.push(v.no)
    }
  }
  return result
}

export function learnedVocab(state: AppState) {
  return learnedVocabNos(state)
    .map((no) => vocabByNo.get(no))
    .filter((v): v is NonNullable<typeof v> => Boolean(v))
}

export const achievements: Achievement[] = [
  {
    id: 'first-lesson',
    title: 'Primer paso',
    description: 'Completá tu primera lección.',
    emoji: '🥾',
    color: '#58cc02',
    check: (_s, stats) => stats.lessonsDone >= 1,
  },
  {
    id: 'perfect-lesson',
    title: 'Impecable',
    description: 'Terminá una lección sin errores.',
    emoji: '💎',
    color: '#1cb0f6',
    check: (_s, stats) => stats.hasPerfect,
  },
  {
    id: 'first-checkpoint',
    title: 'Primer checkpoint',
    description: 'Superá el checkpoint de la Unidad 1.',
    emoji: '🏁',
    color: '#ff9600',
    check: (s) => Boolean(s.completed['u1c']),
  },
  {
    id: 'streak-3',
    title: 'En racha',
    description: 'Mantené una racha de 3 días.',
    emoji: '🔥',
    color: '#ff9600',
    check: (s) => s.streak >= 3,
  },
  {
    id: 'streak-7',
    title: 'Una semana entera',
    description: 'Mantené una racha de 7 días.',
    emoji: '🌟',
    color: '#ffc800',
    check: (s) => s.streak >= 7,
  },
  {
    id: 'streak-30',
    title: 'Imparable',
    description: 'Mantené una racha de 30 días.',
    emoji: '🏆',
    color: '#ff4b4b',
    check: (s) => s.streak >= 30,
  },
  {
    id: 'xp-100',
    title: 'Arrancando',
    description: 'Sumá 100 XP.',
    emoji: '⚡',
    color: '#ffc800',
    check: (s) => s.xp >= 100,
  },
  {
    id: 'xp-500',
    title: 'Constancia',
    description: 'Sumá 500 XP.',
    emoji: '🚀',
    color: '#ce82ff',
    check: (s) => s.xp >= 500,
  },
  {
    id: 'xp-1000',
    title: 'Mil y contando',
    description: 'Sumá 1000 XP.',
    emoji: '👑',
    color: '#ff9600',
    check: (s) => s.xp >= 1000,
  },
  {
    id: 'words-50',
    title: 'Palabras nuevas',
    description: 'Aprendé 50 palabras.',
    emoji: '📚',
    color: '#1cb0f6',
    check: (_s, stats) => stats.wordsLearned >= 50,
  },
  {
    id: 'words-150',
    title: 'Diccionario personal',
    description: 'Aprendé 150 palabras.',
    emoji: '🧠',
    color: '#00cd9c',
    check: (_s, stats) => stats.wordsLearned >= 150,
  },
  {
    id: 'unit-1',
    title: 'Primera unidad',
    description: 'Completá la Unidad 1.',
    emoji: '🧭',
    color: '#58cc02',
    check: (_s, stats) => stats.completedUnits >= 1,
  },
  {
    id: 'unit-5',
    title: 'Media aventura',
    description: 'Completá 5 unidades.',
    emoji: '⛰️',
    color: '#00cd9c',
    check: (_s, stats) => stats.completedUnits >= 5,
  },
  {
    id: 'course-complete',
    title: '¡Hablas noruego!',
    description: 'Completá todo el curso.',
    emoji: '🇳🇴',
    color: '#ff4b4b',
    check: (_s, stats) => stats.courseComplete,
  },
]

export function evaluateAchievements(state: AppState): string[] {
  const stats = getStats(state)
  return achievements
    .filter((achievement) => achievement.check(state, stats))
    .map((achievement) => achievement.id)
}

export function achievementById(id: string): Achievement | undefined {
  return achievements.find((a) => a.id === id)
}
