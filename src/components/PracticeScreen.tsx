import { ChevronRight, Dumbbell, Layers, RotateCcw, Sparkles } from 'lucide-react'
import { allSentences, vocabByNo } from '../data/curriculum'
import { learnedVocab } from '../data/achievements'
import { useStore } from '../store'
import { Puffin } from './Puffin'

export type PracticeKind = 'general' | 'mistakes'

export function PracticeScreen({
  onStart,
  onFlashcards,
}: {
  onStart: (kind: PracticeKind) => void
  onFlashcards: () => void
}) {
  const { state } = useStore()
  const learned = learnedVocab(state)
  const mistakeItems = state.mistakes
    .map((key) => {
      if (key.startsWith('v:')) {
        const vocab = vocabByNo.get(key.slice(2))
        return vocab ? { no: vocab.no, es: vocab.es, emoji: vocab.emoji } : null
      }
      if (key.startsWith('s:')) {
        const sentence = allSentences.find((item) => item.no === key.slice(2))
        return sentence ? { no: sentence.no, es: sentence.es, emoji: '💬' } : null
      }
      return null
    })
    .filter((item): item is { no: string; es: string; emoji: string | undefined } => Boolean(item))

  return (
    <div className="practice-screen">
      <div className="screen-heading">
        <span className="eyebrow">Entrenamiento</span>
        <h1>Práctica</h1>
        <p>Repetir sin presión es la forma más rápida de que las palabras se queden.</p>
      </div>

      <section className="practice-hero">
        <div>
          <span className="pill pill-blue">Sin corazones en juego</span>
          <h2>Un ratito de repaso</h2>
          <p>
            Mezclamos todo lo que ya viste. Si te equivocás, no pasa nada: para eso está la
            práctica.
          </p>
          <div className="practice-chips">
            <span>
              <strong>{learned.length}</strong> palabras
            </span>
            <span>
              <strong>{mistakeItems.length}</strong> para repasar
            </span>
          </div>
        </div>
        <Puffin mood="think" size={104} />
      </section>

      <section className="practice-card is-green">
        <span className="practice-icon">
          <Dumbbell size={26} />
        </span>
        <div className="practice-card-copy">
          <strong>Repaso general</strong>
          <p>10 ejercicios mezclados con vocabulario y oraciones que ya aprendiste.</p>
          <button
            className="btn btn-primary btn-small"
            onClick={() => onStart('general')}
            disabled={learned.length < 4}
          >
            {learned.length < 4 ? 'Completá una lección' : 'Empezar'}
            <ChevronRight size={17} />
          </button>
        </div>
      </section>

      <section className={`practice-card is-red ${mistakeItems.length === 0 ? 'is-muted' : ''}`}>
        <span className="practice-icon">
          <RotateCcw size={25} />
        </span>
        <div className="practice-card-copy">
          <strong>Errores</strong>
          <p>
            {mistakeItems.length > 0
              ? 'Las palabras y oraciones que fallaste, para que no se te escapen.'
              : 'Todavía no tenés errores guardados. ¡Bien ahí!'}
          </p>
          {mistakeItems.length > 0 && (
            <div className="mistake-chips">
              {mistakeItems.slice(0, 4).map((item) => (
                <span key={item.no}>
                  {item.emoji} {item.no}
                </span>
              ))}
              {mistakeItems.length > 4 && <span>+{mistakeItems.length - 4}</span>}
            </div>
          )}
          <button
            className="btn btn-danger btn-small"
            onClick={() => onStart('mistakes')}
            disabled={mistakeItems.length === 0}
          >
            {mistakeItems.length > 0 ? `Repasar ${mistakeItems.length}` : 'Sin errores'}
            <ChevronRight size={17} />
          </button>
        </div>
      </section>

      <section className="practice-card is-purple">
        <span className="practice-icon">
          <Layers size={26} />
        </span>
        <div className="practice-card-copy">
          <strong>Tarjetas</strong>
          <p>Repasá el vocabulario a tu ritmo: mirá la palabra, escuchala y comprobá.</p>
          <button
            className="btn btn-secondary btn-small"
            onClick={onFlashcards}
            disabled={learned.length === 0}
          >
            {learned.length === 0 ? 'Aprendé palabras' : 'Abrir tarjetas'}
            <ChevronRight size={17} />
          </button>
        </div>
      </section>

      <div className="practice-tip">
        <Sparkles size={19} />
        <p>
          <strong>Tip de Puffi:</strong> no busques la perfección. Diez minutos por día le ganan a
          tres horas un domingo.
        </p>
      </div>
    </div>
  )
}
