import { useState } from 'react'
import { Gem, Heart, Snowflake, Sparkles } from 'lucide-react'
import { useStore } from '../store'
import {
  FREEZE_COST,
  HEART_REFILL_COST,
  MAX_FREEZES,
  MAX_HEARTS,
} from '../lib/state'
import { Modal } from './Modal'
import { sfx } from '../lib/audio'

export function ShopSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, buyHearts, buyFreeze } = useStore()
  const [message, setMessage] = useState('')

  const buyHeartPack = () => {
    const result = buyHearts()
    setMessage(result.message)
    if (result.ok && state.sound) sfx.streak()
  }

  const buyFreezePack = () => {
    const result = buyFreeze()
    setMessage(result.message)
    if (result.ok && state.sound) sfx.streak()
  }

  return (
    <Modal open={open} onClose={onClose} title="Tienda">
      <div className="shop-balance">
        <span className="shop-balance-icon">
          <Gem size={26} />
        </span>
        <div>
          <span className="eyebrow">Tus gemas</span>
          <strong>{state.gems}</strong>
        </div>
        <Sparkles size={20} className="shop-sparkle" />
      </div>
      <p className="muted shop-intro">
        Ganás gemas al completar lecciones y checkpoints. Usalas para no cortar la racha.
      </p>

      {message && <div className="inline-message">{message}</div>}

      <div className="stack">
        <div className="shop-item is-static">
          <span className="shop-item-icon is-red">
            <Heart size={24} fill="currentColor" />
          </span>
          <span className="shop-item-copy">
            <strong>Recarga de corazones</strong>
            <small>
              {state.hearts}/{MAX_HEARTS} · volvé al máximo
            </small>
          </span>
          <button
            className="btn btn-small btn-primary"
            onClick={buyHeartPack}
            disabled={state.hearts >= MAX_HEARTS || state.gems < HEART_REFILL_COST}
          >
            <Gem size={14} /> {HEART_REFILL_COST}
          </button>
        </div>

        <div className="shop-item is-static">
          <span className="shop-item-icon is-blue">
            <Snowflake size={24} />
          </span>
          <span className="shop-item-copy">
            <strong>Protección de racha</strong>
            <small>
              {state.freezes}/{MAX_FREEZES} · cubre un día sin entrar
            </small>
          </span>
          <button
            className="btn btn-small btn-primary"
            onClick={buyFreezePack}
            disabled={state.freezes >= MAX_FREEZES || state.gems < FREEZE_COST}
          >
            <Gem size={14} /> {FREEZE_COST}
          </button>
        </div>
      </div>

      <div className="sheet-note is-gold">
        <Sparkles size={18} />
        <p>
          Tip: si te quedás sin corazones, una práctica también te devuelve uno. Y no se gastan
          corazones en el repaso.
        </p>
      </div>
    </Modal>
  )
}
