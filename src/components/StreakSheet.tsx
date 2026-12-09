import { Flame, Gem, Snowflake } from 'lucide-react'
import { useStore } from '../store'
import { addDays, todayKey } from '../lib/dates'
import { Modal } from './Modal'
import { ProgressBar } from './ProgressBar'

const DAY_LETTERS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

export function StreakSheet({
  open,
  onClose,
  onShop,
}: {
  open: boolean
  onClose: () => void
  onShop: () => void
}) {
  const { state } = useStore()
  const today = todayKey()
  const days = Array.from({ length: 7 }, (_, index) => {
    const key = addDays(today, index - 6)
    return {
      key,
      label: DAY_LETTERS[(new Date(`${key}T12:00:00`).getDay() + 6) % 7],
      xp: state.history[key] ?? 0,
      isToday: key === today,
    }
  })
  const percent = Math.min(100, (state.daily.xp / Math.max(1, state.goal)) * 100)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Tu racha"
      footer={
        <button className="btn btn-secondary btn-wide" onClick={onShop}>
          <Snowflake size={18} /> Conseguir protección
        </button>
      }
    >
      <div className="streak-hero">
        <div className={`flame-big ${state.streak > 0 ? 'is-lit' : ''}`}>
          <Flame size={58} strokeWidth={2.2} fill={state.streak > 0 ? 'currentColor' : 'none'} />
        </div>
        <div className="streak-number">{state.streak}</div>
        <p className="streak-label">
          {state.streak === 0
            ? 'Empezá tu racha hoy'
            : state.streak === 1
              ? 'día en llamas'
              : 'días en llamas'}
        </p>
        <p className="muted">
          {state.streak > 0
            ? 'Cumplí tu meta diaria para mantenerla viva.'
            : 'Completá tu meta diaria de XP y arrancá la racha.'}
        </p>
      </div>

      <div className="streak-week">
        {days.map((day) => (
          <div className={`streak-day ${day.isToday ? 'is-today' : ''}`} key={day.key}>
            <span className="streak-day-label">{day.label}</span>
            <span className={`streak-day-dot ${day.xp >= state.goal ? 'is-done' : day.xp > 0 ? 'is-partial' : ''}`}>
              {day.xp >= state.goal ? <Flame size={16} fill="currentColor" /> : day.xp > 0 ? '·' : ''}
            </span>
          </div>
        ))}
      </div>

      <div className="streak-goal">
        <div className="row-between">
          <span className="eyebrow">Meta de hoy</span>
          <span className="muted small">
            {state.daily.xp}/{state.goal} XP
          </span>
        </div>
        <ProgressBar value={percent} color="var(--orange)" height={14} showStripes />
      </div>

      <div className="sheet-note is-blue">
        <Snowflake size={18} />
        <p>
          Tenés {state.freezes} protección{state.freezes === 1 ? '' : 'es'} de racha. Si un día no
          cumplís la meta, se usa una y no perdés la llama.
        </p>
      </div>
      <button className="streak-shop-link" onClick={onShop}>
        <Gem size={16} /> Ir a la tienda
      </button>
    </Modal>
  )
}
