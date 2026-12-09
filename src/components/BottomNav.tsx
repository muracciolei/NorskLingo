import { CircleUserRound, Dumbbell, Home, Trophy } from 'lucide-react'
import { useStore } from '../store'

export type Tab = 'learn' | 'practice' | 'league' | 'profile'

const tabs: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'learn', label: 'Aprender', icon: Home },
  { id: 'practice', label: 'Práctica', icon: Dumbbell },
  { id: 'league', label: 'Ranking', icon: Trophy },
  { id: 'profile', label: 'Perfil', icon: CircleUserRound },
]

export function BottomNav({
  active,
  onChange,
}: {
  active: Tab
  onChange: (tab: Tab) => void
}) {
  const { state } = useStore()
  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = active === tab.id
        return (
          <button
            key={tab.id}
            className={`nav-item ${isActive ? 'is-active' : ''}`}
            onClick={() => onChange(tab.id)}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="nav-icon-wrap">
              <Icon size={25} strokeWidth={isActive ? 2.8 : 2.3} />
              {tab.id === 'practice' && state.mistakes.length > 0 && (
                <span className="nav-dot" aria-label="Tenés errores para repasar" />
              )}
            </span>
            <span className="nav-label">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
