import { Flame, Gem, Heart } from 'lucide-react'
import { useStore } from '../store'
import { NorwegianFlag } from './Logo'

export function AppHeader({
  onStreak,
  onGems,
  onHearts,
  onCourse,
}: {
  onStreak: () => void
  onGems: () => void
  onHearts: () => void
  onCourse: () => void
}) {
  const { state } = useStore()
  return (
    <header className="app-header">
      <button className="course-pill" onClick={onCourse} aria-label="Curso de noruego">
        <NorwegianFlag size={28} />
        <span className="course-name">Noruego</span>
      </button>
      <div className="header-stats">
        <button className="stat stat-streak" onClick={onStreak} aria-label={`Racha de ${state.streak} días`}>
          <Flame size={21} strokeWidth={2.6} />
          <span>{state.streak}</span>
        </button>
        <button className="stat stat-gems" onClick={onGems} aria-label={`${state.gems} gemas`}>
          <Gem size={20} strokeWidth={2.6} />
          <span>{state.gems}</span>
        </button>
        <button
          className={`stat stat-hearts ${state.hearts <= 1 ? 'is-low' : ''}`}
          onClick={onHearts}
          aria-label={`${state.hearts} corazones`}
        >
          <Heart size={21} strokeWidth={2.6} fill={state.hearts > 0 ? 'currentColor' : 'none'} />
          <span>{state.hearts}</span>
        </button>
      </div>
    </header>
  )
}
