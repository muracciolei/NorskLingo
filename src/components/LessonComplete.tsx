import { Check, Clock, Flame, Gem, Star, Target, Zap } from 'lucide-react'
import { useStore } from '../store'
import { curriculum } from '../data/curriculum'
import type { CompletionSummary } from '../lib/progress'
import type { LessonSession } from '../lib/session'
import { formatDuration } from '../lib/dates'
import { Confetti } from './Confetti'
import { Puffin } from './Puffin'
import { ProgressBar } from './ProgressBar'

export function LessonComplete({
  summary,
  session,
  onContinue,
}: {
  summary: CompletionSummary
  session: LessonSession
  onContinue: () => void
}) {
  const { state } = useStore()
  const goalPercent = Math.min(100, (summary.dailyXp / Math.max(1, summary.goal)) * 100)
  const remaining = Math.max(0, summary.goal - summary.dailyXp)
  const unitDone =
    (summary.mode === 'lesson' || summary.mode === 'checkpoint') &&
    Boolean(
      session.unit &&
        session.unit.lessons.every((lesson) => Boolean(state.completed[lesson.id])),
    )
  const isLastUnit = Boolean(
    session.unit && curriculum[curriculum.length - 1]?.id === session.unit.id,
  )

  const title =
    summary.mode === 'practice'
      ? '¡Práctica completada!'
      : summary.mode === 'review'
        ? '¡Repaso completado!'
        : summary.mode === 'checkpoint'
          ? '¡Checkpoint superado!'
          : '¡Lección completada!'

  const subtitle =
    summary.perfect
      ? '¡Sin errores! Te ganaste el bonus perfecto.'
      : summary.accuracy >= 80
        ? 'Muy bien. Ya lo tenés casi dominado.'
        : 'Todo suma. Repetir es la mejor forma de aprender.'

  return (
    <div className="complete-screen">
      {summary.accuracy >= 70 && <Confetti />}
      <div className="complete-scroll">
        <div className="complete-hero">
          <span className="complete-kicker">
            {summary.mode === 'checkpoint'
              ? `Unidad ${session.unit?.number ?? ''}`
              : summary.mode === 'practice'
                ? 'Práctica'
                : summary.mode === 'review'
                  ? 'Repaso'
                  : 'Lección'}
          </span>
          <Puffin mood="cheer" size={142} className="complete-puffin" />
          <h1>{title}</h1>
          <p className="complete-subtitle">{subtitle}</p>
          <div className="stars-row" aria-label={`${summary.stars} de 3 estrellas`}>
            {[1, 2, 3].map((star) => (
              <Star
                key={star}
                size={30}
                className={star <= summary.stars ? 'star-filled' : 'star-empty'}
                fill={star <= summary.stars ? 'currentColor' : 'none'}
                strokeWidth={2}
              />
            ))}
          </div>
        </div>

        <div className="result-stats">
          <div className="result-stat">
            <span className="result-icon is-gold">
              <Zap size={21} fill="currentColor" />
            </span>
            <strong>{summary.xpEarned}</strong>
            <span>XP</span>
          </div>
          <div className="result-stat">
            <span className="result-icon is-blue">
              <Target size={21} />
            </span>
            <strong>{summary.accuracy}%</strong>
            <span>Precisión</span>
          </div>
          <div className="result-stat">
            <span className="result-icon is-purple">
              <Clock size={21} />
            </span>
            <strong>{formatDuration(summary.durationSec)}</strong>
            <span>Tiempo</span>
          </div>
        </div>

        <div className="reward-row">
          <span>
            <Gem size={19} /> +{summary.gemsEarned} gemas
          </span>
          {summary.heartRestored && (
            <span className="reward-heart">
              <Flame size={18} /> +1 corazón
            </span>
          )}
          {summary.firstTime && <span className="reward-new">Primera vez</span>}
        </div>

        {summary.streakIncreased && (
          <div className="goal-banner is-streak">
            <span className="goal-banner-icon">
              <Flame size={26} fill="currentColor" />
            </span>
            <div>
              <strong>¡Racha de {summary.streak} días!</strong>
              <p>La llama sigue viva. Nos vemos mañana.</p>
            </div>
          </div>
        )}

        <div className={`goal-banner ${summary.goalReached ? 'is-done' : ''}`}>
          <span className="goal-banner-icon">
            {summary.goalReached ? <Check size={24} strokeWidth={3} /> : <Target size={24} />}
          </span>
          <div className="goal-banner-copy">
            <div className="row-between">
              <strong>{summary.goalReached ? '¡Meta diaria cumplida!' : 'Meta diaria'}</strong>
              <span className="muted small">
                {summary.dailyXp}/{summary.goal} XP
              </span>
            </div>
            <ProgressBar
              value={goalPercent}
              color={summary.goalReached ? 'var(--gold)' : 'var(--green)'}
              height={12}
              showStripes
            />
            {!summary.goalReached && (
              <p className="muted small">Te faltan {remaining} XP para mantener la racha.</p>
            )}
          </div>
        </div>

        {unitDone && (
          <div className="unit-complete-banner">
            <span>{isLastUnit ? '🎓' : '🏆'}</span>
            <div>
              <strong>
                {isLastUnit ? '¡Completaste el curso!' : `Unidad ${session.unit?.number} completada`}
              </strong>
              <p>
                {isLastUnit
                  ? 'Diez unidades y un montón de noruego. Puffi te hace una reverencia.'
                  : 'Se desbloqueó la próxima unidad en tu camino.'}
              </p>
            </div>
          </div>
        )}

        {summary.newAchievements.length > 0 && (
          <div className="achievements-unlocked">
            <span className="eyebrow">Logros desbloqueados</span>
            {summary.newAchievements.map((achievement) => (
              <div className="achievement-toast" key={achievement.id}>
                <span
                  className="achievement-emoji"
                  style={{ background: `${achievement.color}22` }}
                >
                  {achievement.emoji}
                </span>
                <div>
                  <strong>{achievement.title}</strong>
                  <p>{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="complete-tip">
          <Puffin mood="happy" size={52} />
          <p>
            {summary.perfect
              ? 'Puffi está orgulloso: ni un solo error. ¡Seguí así!'
              : 'Equivocarse también enseña. Las palabras que fallaste quedan guardadas para practicar.'}
          </p>
        </div>
      </div>

      <div className="complete-actions">
        <button className="btn btn-primary btn-wide" onClick={onContinue}>
          Continuar
        </button>
      </div>
    </div>
  )
}
