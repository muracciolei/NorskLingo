import { useState } from 'react'
import { BookOpen, Volume2 } from 'lucide-react'
import type { Unit } from '../data/curriculum'
import { Modal } from './Modal'
import { SpeakerButton } from './ExerciseView'

export function Guidebook({
  unit,
  open,
  onClose,
}: {
  unit: Unit | null
  open: boolean
  onClose: () => void
}) {
  const [tab, setTab] = useState<'vocab' | 'grammar'>('vocab')

  if (!unit) return null

  const lessons = unit.lessons.filter((lesson) => lesson.vocab.length > 0)
  const wordCount = lessons.reduce((total, lesson) => total + lesson.vocab.length, 0)

  return (
    <Modal open={open} onClose={onClose} title={`Guía · Unidad ${unit.number}`} tall>
      <div
        className="guide-hero"
        style={{ background: unit.colorLight, borderColor: `${unit.color}55` }}
      >
        <span className="guide-hero-icon" style={{ background: unit.color }}>
          {unit.icon}
        </span>
        <div>
          <h3>{unit.title}</h3>
          <p>{unit.subtitle}</p>
          <span className="guide-count">
            <BookOpen size={14} /> {wordCount} palabras nuevas
          </span>
        </div>
      </div>

      <div className="segmented" role="tablist" aria-label="Secciones de la guía">
        <button
          className={tab === 'vocab' ? 'is-active' : ''}
          onClick={() => setTab('vocab')}
          role="tab"
          aria-selected={tab === 'vocab'}
        >
          Palabras
        </button>
        <button
          className={tab === 'grammar' ? 'is-active' : ''}
          onClick={() => setTab('grammar')}
          role="tab"
          aria-selected={tab === 'grammar'}
        >
          Gramática
        </button>
      </div>

      {tab === 'grammar' ? (
        <div className="grammar-card">
          <h3>{unit.grammar.title}</h3>
          {unit.grammar.body.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <div className="grammar-tip">
            <Volume2 size={17} />
            <span>Tocá el altavoz de cada palabra para escuchar la pronunciación.</span>
          </div>
        </div>
      ) : (
        <div className="guide-vocab">
          {lessons.map((lesson) => (
            <section className="guide-lesson" key={lesson.id}>
              <h4>{lesson.title}</h4>
              <div className="guide-word-list">
                {lesson.vocab.map((vocab) => (
                  <div className="guide-word" key={vocab.no}>
                    <span className="guide-emoji">{vocab.emoji ?? '•'}</span>
                    <div className="guide-word-copy">
                      <strong>
                        {vocab.article ? `${vocab.article} ` : ''}
                        {vocab.no}
                      </strong>
                      <span>{vocab.es}</span>
                      {vocab.hint && <small>{vocab.hint}</small>}
                    </div>
                    <SpeakerButton text={vocab.no} />
                  </div>
                ))}
              </div>
            </section>
          ))}
          <p className="guide-footer-note">
            Estas son las palabras de la unidad. Podés volver a la guía cuando quieras.
          </p>
        </div>
      )}
    </Modal>
  )
}
