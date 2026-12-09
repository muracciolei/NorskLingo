import { useEffect, useRef, type CSSProperties } from 'react'
import {
  BookOpen,
  Check,
  ChevronRight,
  Dumbbell,
  Lock,
  Star,
  Target,
  Trophy,
  Zap,
} from 'lucide-react'
import { curriculum, getNextLessonId, isLessonUnlocked, lessonById, type Unit } from '../data/curriculum'
import { useStore } from '../store'
import { sfx } from '../lib/audio'
import type { SessionMode } from '../lib/progress'
import { Puffin } from './Puffin'
import { ProgressBar } from './ProgressBar'

const OFFSETS = [0, 44, 64, 44, 0]

export function PathScreen({
  onStartLesson,
  onOpenGuide,
  onOpenHearts,
  onPractice,
  notify,
}: {
  onStartLesson: (lessonId: string, mode: SessionMode) => void
  onOpenGuide: (unit: Unit) => void
  onOpenHearts: () => void
  onPractice: () => void
  notify: (message: string) => void
}) {
  const { state } = useStore()
  const nextLessonId = getNextLessonId(state.completed)
  const currentRef = useRef<HTMLDivElement>(null)
  const scrolledRef = useRef(false)

  useEffect(() => {
    if (scrolledRef.current) return
    const current = lessonById.get(nextLessonId)
    if (!current || current.globalIndex < 3) return
    const timer = window.setTimeout(() => {
      currentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      scrolledRef.current = true
    }, 650)
    return () => window.clearTimeout(timer)
  }, [nextLessonId])

  const dailyPercent = Math.min(100, (state.daily.xp / Math.max(1, state.goal)) * 100)
  const goalReached = state.daily.xp >= state.goal
  const hour = new Date().getHours()
  const greeting = hour < 6 ? 'Buena noche' : hour < 13 ? 'Buen día' : hour < 20 ? 'Buenas tardes' : 'Buena noche'
  const name = state.name || 'Aprendiz'

  const handleNode = (lessonId: string) => {
    const item = lessonById.get(lessonId)
    if (!item) return
    const completed = Boolean(state.completed[lessonId])
    const unlocked = isLessonUnlocked(lessonId, state.completed)
    if (!unlocked) {
      if (state.sound) sfx.tap()
      notify('Completá la lección anterior para desbloquear esta.')
      return
    }
    if (state.hearts <= 0 && !completed) {
      onOpenHearts()
      return
    }
    if (state.sound) sfx.tap()
    if (completed) {
      onStartLesson(lessonId, 'review')
      return
    }
    onStartLesson(lessonId, item.lesson.kind === 'checkpoint' ? 'checkpoint' : 'lesson')
  }

  return (
    <div className="path-screen">
      <section className="daily-card">
        <div className="daily-copy">
          <span className="eyebrow">Meta diaria</span>
          <h1>
            {greeting}, {name}
          </h1>
          <p className="daily-sub">
            {goalReached
              ? '¡Meta cumplida! Ya podés descansar o seguir sumando.'
              : `Te faltan ${Math.max(0, state.goal - state.daily.xp)} XP para cumplirla.`}
          </p>
          <div className="daily-progress-row">
            <ProgressBar
              value={dailyPercent}
              color={goalReached ? 'var(--gold)' : 'var(--green)'}
              height={14}
              showStripes
            />
            <span className="daily-xp">
              {state.daily.xp}/{state.goal}
            </span>
          </div>
          <button className="daily-practice" onClick={onPractice}>
            <Dumbbell size={17} strokeWidth={2.7} />
            Practicar
          </button>
        </div>
        <div className="daily-mascot">
          <Puffin mood={goalReached ? 'cheer' : 'happy'} size={92} />
          {goalReached ? (
            <span className="daily-badge">
              <Check size={14} strokeWidth={3} /> Meta
            </span>
          ) : (
            <span className="daily-badge">
              <Target size={14} strokeWidth={2.8} /> {state.streak} 🔥
            </span>
          )}
        </div>
      </section>

      <div className="course-path">
        {curriculum.map((unit, unitIndex) => {
          const done = unit.lessons.filter((lesson) => state.completed[lesson.id]).length
          const unitPercent = (done / unit.lessons.length) * 100
          const unitComplete = done === unit.lessons.length
          const direction = unitIndex % 2 === 0 ? 1 : -1
          return (
            <section
              className="unit-section"
              key={unit.id}
              aria-labelledby={`${unit.id}-title`}
              style={
                {
                  '--unit-color': unit.color,
                  '--unit-color-dark': unit.colorDark,
                  '--unit-color-light': unit.colorLight,
                } as CSSProperties
              }
            >
              <div
                className={`unit-banner text-${unit.textOn}`}
                style={{
                  background: unit.color,
                  boxShadow: `0 5px 0 ${unit.colorDark}`,
                }}
              >
                <div className="unit-banner-top">
                  <div className="unit-banner-copy">
                    <span className="unit-kicker">
                      Unidad {unit.number} {unitComplete && '· completada'}
                    </span>
                    <h2 id={`${unit.id}-title`}>{unit.title}</h2>
                    <p>{unit.subtitle}</p>
                  </div>
                  <button
                    className="guide-btn"
                    onClick={() => {
                      if (state.sound) sfx.tap()
                      onOpenGuide(unit)
                    }}
                    aria-label={`Guía de la unidad ${unit.number}`}
                  >
                    <BookOpen size={19} strokeWidth={2.6} />
                    <span>Guía</span>
                  </button>
                </div>
                <div className="unit-progress">
                  <div className="unit-progress-track">
                    <span style={{ width: `${unitPercent}%` }} />
                  </div>
                  <span className="unit-progress-label">
                    {done}/{unit.lessons.length}
                  </span>
                </div>
                <span className="unit-big-icon" aria-hidden="true">
                  {unit.icon}
                </span>
              </div>

              <div className="unit-nodes">
                {unit.lessons.map((lesson, lessonIndex) => {
                  const completed = Boolean(state.completed[lesson.id])
                  const unlocked = isLessonUnlocked(lesson.id, state.completed)
                  const isCurrent = lesson.id === nextLessonId
                  const isCheckpoint = lesson.kind === 'checkpoint'
                  const progress = state.completed[lesson.id]
                  const offset = OFFSETS[lessonIndex] * direction
                  return (
                    <div
                      key={lesson.id}
                      className={`path-node-wrap ${isCurrent ? 'is-current' : ''}`}
                      style={{ transform: `translateX(${offset}px)` }}
                      ref={isCurrent ? currentRef : undefined}
                    >
                      {isCurrent && (
                        <div className="start-bubble">
                          EMPEZAR
                          <span className="start-bubble-tail" />
                        </div>
                      )}
                      <button
                        className={`path-node ${completed ? 'is-done' : ''} ${
                          isCurrent ? 'is-current' : ''
                        } ${!unlocked ? 'is-locked' : ''} ${isCheckpoint ? 'is-checkpoint' : ''}`}
                        onClick={() => handleNode(lesson.id)}
                        aria-label={`${lesson.title}${completed ? ', completada' : ''}${
                          !unlocked ? ', bloqueada' : ''
                        }`}
                      >
                        {completed ? (
                          isCheckpoint ? (
                            <Trophy size={34} strokeWidth={2.5} />
                          ) : (
                            <Check size={34} strokeWidth={3.2} />
                          )
                        ) : !unlocked ? (
                          <Lock size={27} strokeWidth={2.6} />
                        ) : isCheckpoint ? (
                          <Trophy size={34} strokeWidth={2.4} />
                        ) : (
                          <Star size={32} strokeWidth={2.4} fill="currentColor" />
                        )}
                        {completed && !isCheckpoint && (
                          <span className="node-stars" aria-label={`${progress?.stars ?? 1} estrellas`}>
                            {Array.from({ length: progress?.stars ?? 1 }, (_, i) => (
                              <span key={i}>★</span>
                            ))}
                          </span>
                        )}
                      </button>
                      <span className={`node-caption ${isCurrent ? 'is-current' : ''}`}>
                        {lesson.title.replace('Checkpoint: ', 'Checkpoint · ')}
                      </span>
                    </div>
                  )
                })}
              </div>

              {unitComplete && (
                <div className="unit-done-card">
                  <span className="unit-done-icon">
                    <Trophy size={22} />
                  </span>
                  <div>
                    <strong>Unidad {unit.number} completada</strong>
                    <p>Seguí con la próxima o repasá cuando quieras.</p>
                  </div>
                </div>
              )}

              <div className="unit-divider" aria-hidden="true">
                <span />
                <ChevronRight size={16} />
                <span />
              </div>
            </section>
          )
        })}
      </div>

      <section className="path-footer">
        <Puffin mood="happy" size={70} />
        <div>
          <strong>Duolingo no, NorskLingo.</strong>
          <p>
            {state.xp >= 500
              ? 'Ya estás hablando noruego de verdad. Seguí así.'
              : 'Un ratito por día y en unos meses vas a sorprenderte.'}
          </p>
        </div>
        <Zap size={22} className="footer-bolt" />
      </section>
      <p className="path-credit">Hecho con cariño para aprender bokmål 🇳🇴</p>
    </div>
  )
}
