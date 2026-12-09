import { useEffect, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { learnedVocab } from '../data/achievements'
import type { Vocab } from '../data/curriculum'
import { useStore } from '../store'
import { sfx } from '../lib/audio'
import { Modal } from './Modal'
import { Puffin } from './Puffin'
import { ProgressBar } from './ProgressBar'
import { SpeakerButton } from './ExerciseView'

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function Flashcards({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, markWordKnown, markWordHard } = useStore()
  const [cards, setCards] = useState<Vocab[]>([])
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!open) return
    setCards(shuffle(learnedVocab(state)))
    setIndex(0)
    setFlipped(false)
    setKnown(0)
    setDone(false)
    // Solo al abrir: no queremos mezclar de nuevo al marcar una palabra.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const card = cards[index]
  const advance = (wasKnown: boolean) => {
    if (!card) return
    if (wasKnown) {
      setKnown((value) => value + 1)
      markWordKnown(card.no)
    } else {
      markWordHard(card.no)
    }
    if (state.sound) sfx.tap()
    if (index + 1 >= cards.length) {
      setDone(true)
    } else {
      setIndex((value) => value + 1)
      setFlipped(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Tarjetas" tall>
      {done ? (
        <div className="flashcards-done">
          <Puffin mood="cheer" size={120} />
          <h3>¡Repaso terminado!</h3>
          <p>
            Sabías {known} de {cards.length} palabras. Las que marcaste "otra vez" quedan en tus
            errores para practicarlas.
          </p>
          <button className="btn btn-primary btn-wide" onClick={onClose}>
            Listo
          </button>
        </div>
      ) : !card ? (
        <div className="flashcards-done">
          <Puffin mood="sleepy" size={110} />
          <h3>Todavía no hay tarjetas</h3>
          <p>Completá una lección para empezar a coleccionar palabras.</p>
          <button className="btn btn-primary btn-wide" onClick={onClose}>
            Entendido
          </button>
        </div>
      ) : (
        <div className="flashcards">
          <div className="flashcards-top">
            <span className="eyebrow">Repaso de palabras</span>
            <span className="muted small">
              {index + 1} / {cards.length}
            </span>
          </div>
          <ProgressBar value={((index + 1) / cards.length) * 100} color="var(--purple)" height={10} />

          <div
            className={`flashcard ${flipped ? 'is-flipped' : ''}`}
            onClick={() => {
              if (state.sound) sfx.tap()
              setFlipped((value) => !value)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                if (state.sound) sfx.tap()
                setFlipped((value) => !value)
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={flipped ? 'Ver palabra en noruego' : 'Ver traducción'}
          >
            <div className="flashcard-inner">
              <div className="flashcard-face flashcard-front">
                <span className="flashcard-emoji">{card.emoji ?? '🇳🇴'}</span>
                {card.article && <span className="flashcard-article">{card.article}</span>}
                <strong>{card.no}</strong>
                <div
                  className="flashcard-audio"
                  onClick={(event) => event.stopPropagation()}
                  role="presentation"
                >
                  <SpeakerButton text={card.no} />
                </div>
                <span className="flashcard-hint">Tocá para ver la traducción</span>
              </div>
              <div className="flashcard-face flashcard-back">
                <span className="flashcard-back-label">En español</span>
                <strong>{card.es}</strong>
                {card.hint && <span className="flashcard-note">{card.hint}</span>}
                <span className="flashcard-hint">Tocá para volver</span>
              </div>
            </div>
          </div>

          <div className="flashcards-actions">
            <button className="btn btn-secondary" onClick={() => advance(false)}>
              <RotateCcw size={18} /> Otra vez
            </button>
            <button className="btn btn-primary" onClick={() => advance(true)}>
              <Check size={18} /> La sabía
            </button>
          </div>
          <p className="muted small center">
            Marcá "otra vez" si querés que Puffi te la pregunte de nuevo.
          </p>
        </div>
      )}
    </Modal>
  )
}
