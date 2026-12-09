import type { Unit } from '../data/curriculum'
import type { Exercise } from './exercises'
import type { SessionMode } from './progress'

export type LessonSession = {
  mode: SessionMode
  lessonId?: string
  title: string
  unit?: Unit
  exercises: Exercise[]
}
