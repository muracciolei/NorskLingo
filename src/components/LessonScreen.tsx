import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Dumbbell, Heart, X } from 'lucide-react'
import { useStore } from '../store'
import type { LessonSession } from '../lib/session'
import type { CompletionSummary } from '../lib/progress'
import { sfx } from '../lib/audio'
import { ExerciseView, SpeakerButton, type Phase } from './ExerciseView'
import { ProgressBar } from './ProgressBar'
import { Modal } from './Modal'
import { HeartsSheet } from './HeartsSheet'
import { LessonComplete } from './LessonComplete'

const PRAISE = ['¡Muy bien!', '¡Excelente!', '¡Dale que va!', '¡Perfecto!', '¡Genial!', '¡Eso!']
const OOPS = ['Casi...', 'Uy, no era esa.', 'Tranqui, va de nuevo.', 'No pasa nada.', 'Casi casi.']

export function LessonScreen({
  session,
  onExit,
  onFinished,
  onGoPractice,
}: {
  session: LessonSession
  onExit: () => void
  onFinished: (summary: CompletionSummary) => void
  onGoPractice: () => void
}) {
  const { state, finish, loseHeart } = useStore()
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>('answering')
  const [correctCount, setCorrectCount] = useState(0)
  const [wrongCount, setWrongCount] = useState(0)
  const [correctKeys, setCorrectKeys] = useState<string[]>([])
  const [wrongKeys, setWrongKeys] = useState<string[]>([])
  const [summary, setSummary] = useState<CompletionSummary | null>(null)
  const [exitOpen, setExitOpen] = useState(false)
  const [heartsOpen, setHeartsOpen] = useState(false)
  const startedAt = useRef(Date.now())
  const completedRef = useRef(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const exercise = session.exercises[index]
  const total = session.exercises.length
  const isHeartsMode = session.mode === 'lesson' || session.mode === 'checkpoint'
  const progress = ((index + (phase === 'answering' ? 0 : 1)) / total) * 100

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [index])

  const praise = useMemo(
    () => PRAISE[Math.floor(Math.random() * PRAISE.length)],
    [exercise?.id, phase],
  )
  const oops = useMemo(
    () => OOPS[Math.floor(Math.random() * OOPS.length)],
    [exercise?.id, phase],
  )

  if (!exercise) return null

  const complete = () => {
    if (completedRef.current) return
    completedRef.current = true
    const result = finish({
      mode: session.mode,
      lessonId: session.lessonId,
      total,
      correct: correctCount,
      mistakesMade: wrongCount,
      durationSec: (Date.now() - startedAt.current) / 1000,
      wrongKeys,
      correctKeys,
    })
    setSummary(result)
    if (state.sound) sfx.complete()
  }

  const advanceExercise = () => {
    if (index + 1 >= total) {
      complete()
      return
    }
    setIndex((current) => current + 1)
    setPhase('answering')
  }

  const continueNext = () => {
    if (isHeartsMode && phase === 'wrong' && state.hearts <= 0) {
      setHeartsOpen(true)
      return
    }
    advanceExercise()
  }

  const handleResult = (correct: boolean, mistakeKey?: string) => {
    if (phase !== 'answering') return
    setPhase(correct ? 'correct' : 'wrong')
    if (correct) {
      setCorrectCount((count) => count + 1)
      if (mistakeKey) {
        setCorrectKeys((keys) => (keys.includes(mistakeKey) ? keys : [...keys, mistakeKey]))
      }
    } else {
      setWrongCount((count) => count + 1)
      if (mistakeKey) {
        setWrongKeys((keys) => (keys.includes(mistakeKey) ? keys : [...keys, mistakeKey]))
      }
      if (isHeartsMode) loseHeart()
    }
  }

  const requestExit = () => {
    if (index === 0 && phase === 'answering' && correctCount === 0) {
      onExit()
    } else {
      setExitOpen(true)
    }
  }

  if (summary) {
    return (
      <LessonComplete
        summary={summary}
        session={session}
        onContinue={() => onFinished(summary)}
      />
    )
  }

  const heartsExhausted = isHeartsMode && phase === 'wrong' && state.hearts <= 0
  const last = index + 1 >= total

  return (
    <div className="lesson-screen">
      <header className="lesson-header">
        <button className="icon-btn lesson-close" onClick={requestExit} aria-label="Salir de la lección">
          <X size={24} strokeWidth={3} />
        </button>
        <div className="lesson-progress">
          <ProgressBar value={progress} color="var(--green)" height={16} showStripes />
          <span className="lesson-progress-label">
            {index + (phase === 'answering' ? 0 : 1)}/{total}
          </span>
        </div>
        {isHeartsMode ? (
          <div className={`lesson-hearts ${state.hearts <= 1 ? 'is-low' : ''}`}>
            <Heart size={20} fill="currentColor" strokeWidth={2.4} />
            <span>{state.hearts}</span>
          </div>
        ) : (
          <div className="lesson-free">
            <Dumbbell size={18} />
            <span>Libre</span>
          </div>
        )}
      </header>

      <div className="lesson-scroll" ref={scrollRef}>
        <div className="lesson-exercise" key={exercise.id}>
          <ExerciseView
            exercise={exercise}
            phase={phase}
            onResult={handleResult}
            sound={state.sound}
          />
        </div>
      </div>

      {phase !== 'answering' && (
        <div className={`feedback-bar is-${phase}`}>
          <div className="feedback-copy-row">
            <span className={`feedback-icon ${phase === 'correct' ? 'is-correct' : 'is-wrong'}`}>
              {phase === 'correct' ? <Check size={24} strokeWidth={3.4} /> : <X size={24} strokeWidth={3.4} />}
            </span>
            <div className="feedback-copy">
              <strong>{phase === 'correct' ? praise : oops}</strong>
              {phase === 'wrong' && (
                <div className="feedback-answer">
                  <span className="feedback-label">Respuesta correcta:</span>
                  <span className="feedback-solution">{exercise.solution}</span>
                  {exercise.solutionSub && (
                    <span className="feedback-sub">{exercise.solutionSub}</span>
                  )}
                </div>
              )}
              {phase === 'correct' && (
                <div className="feedback-answer">
                  <span className="feedback-solution">{exercise.solution}</span>
                  {exercise.solutionSub && (
                    <span className="feedback-sub">{exercise.solutionSub}</span>
                  )}
                </div>
              )}
            </div>
            {exercise.speak && (
              <div className="feedback-speaker">
                <SpeakerButton text={exercise.speak} />
              </div>
            )}
          </div>
          <button
            className={`btn btn-wide ${phase === 'correct' ? 'btn-primary' : 'btn-danger'}`}
            onClick={continueNext}
          >
            {heartsExhausted ? 'Ver opciones' : last ? 'Terminar' : 'Continuar'}
          </button>
        </div>
      )}

      <Modal
        open={exitOpen}
        onClose={() => setExitOpen(false)}
        title="¿Salir de la lección?"
        footer={
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setExitOpen(false)}>
              Quedarme
            </button>
            <button className="btn btn-danger" onClick={onExit}>
              Salir
            </button>
          </div>
        }
      >
        <p>
          Vas a perder el progreso de esta sesión. Los corazones que perdiste no se devuelven solos
          (tardan en recargarse).
        </p>
      </Modal>

      <HeartsSheet
        open={heartsOpen}
        onClose={() => setHeartsOpen(false)}
        onPractice={onGoPractice}
        onRefilled={() => {
          setHeartsOpen(false)
          advanceExercise()
        }}
        onExit={onExit}
      />
    </div>
  )
}
