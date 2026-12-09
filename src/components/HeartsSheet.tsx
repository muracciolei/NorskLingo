import { useEffect, useState } from 'react'
import { Clock, Dumbbell, Gem, Heart } from 'lucide-react'
import { useStore } from '../store'
import { HEART_REFILL_COST, HEART_REGEN_MS, MAX_HEARTS } from '../lib/state'
import { timeUntil } from '../lib/dates'
import { Modal } from './Modal'
import { sfx } from '../lib/audio'

export function HeartsSheet({
  open,
  onClose,
  onPractice,
  onRefilled,
  onExit,
}: {
  open: boolean
  onClose: () => void
  onPractice: () => void
  onRefilled?: () => void
  onExit?: () => void
}) {
  const { state, buyHearts } = useStore()
  const [now, setNow] = useState(Date.now())
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!open) return
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [open])

  useEffect(() => {
    if (open) setMessage('')
  }, [open])

  const remaining =
    state.hearts >= MAX_HEARTS ? 0 : Math.max(0, state.heartsAt + HEART_REGEN_MS - now)

  const refill = () => {
    const result = buyHearts()
    setMessage(result.message)
    if (result.ok) {
      if (state.sound) sfx.streak()
      onRefilled?.()
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Corazones"
      footer={
        <button className="btn btn-primary btn-wide" onClick={onClose}>
          {state.hearts > 0 ? 'Seguir aprendiendo' : 'Cerrar'}
        </button>
      }
    >
      <div className="hearts-hero">
        <div className="hearts-row">
          {Array.from({ length: MAX_HEARTS }, (_, index) => (
            <Heart
              key={index}
              size={30}
              className={index < state.hearts ? 'heart-full' : 'heart-empty'}
              fill={index < state.hearts ? 'currentColor' : 'none'}
              strokeWidth={2.4}
            />
          ))}
        </div>
        <p className="hearts-count">
          {state.hearts} de {MAX_HEARTS} corazones
        </p>
        {state.hearts < MAX_HEARTS ? (
          <div className="timer-pill">
            <Clock size={16} />
            Próximo corazón en {timeUntil(remaining)}
          </div>
        ) : (
          <p className="muted">Estás al máximo. ¡A aprender!</p>
        )}
      </div>

      <div className="sheet-note">
        <Heart size={18} />
        <p>
          Perdés un corazón por cada respuesta incorrecta en las lecciones. En la práctica no se
          gastan.
        </p>
      </div>

      {message && <div className="inline-message">{message}</div>}

      <div className="stack">
        <button
          className="shop-item"
          onClick={refill}
          disabled={state.hearts >= MAX_HEARTS || state.gems < HEART_REFILL_COST}
        >
          <span className="shop-item-icon is-red">
            <Heart size={24} fill="currentColor" />
          </span>
          <span className="shop-item-copy">
            <strong>Recargar corazones</strong>
            <small>Volvé a tener {MAX_HEARTS} corazones</small>
          </span>
          <span className="price">
            <Gem size={16} /> {HEART_REFILL_COST}
          </span>
        </button>
        <button
          className="shop-item"
          onClick={() => {
            onClose()
            onPractice()
          }}
        >
          <span className="shop-item-icon is-green">
            <Dumbbell size={24} />
          </span>
          <span className="shop-item-copy">
            <strong>Practicar y ganar 1</strong>
            <small>Completá una práctica para recuperar un corazón</small>
          </span>
        </button>
        {onExit && (
          <button
            className="btn btn-ghost btn-wide"
            onClick={() => {
              onClose()
              onExit()
            }}
          >
            Salir de la lección
          </button>
        )}
      </div>
    </Modal>
  )
}
