import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Heart,
  Sparkles,
  Target,
  Volume2,
} from 'lucide-react'
import { Logo, NorwegianFlag } from './Logo'
import { Puffin } from './Puffin'
import { sfx } from '../lib/audio'

const GOALS = [
  { xp: 10, title: 'Relajado', detail: '5 min por día', emoji: '🌱' },
  { xp: 20, title: 'Constante', detail: '10 min por día', emoji: '☕' },
  { xp: 30, title: 'Serio', detail: '15 min por día', emoji: '🔥' },
  { xp: 50, title: 'Intenso', detail: '20 min por día', emoji: '🚀' },
]

const REASONS = [
  { id: 'viaje', label: 'Viajar a Noruega', emoji: '🏔️' },
  { id: 'trabajo', label: 'Trabajo o estudio', emoji: '💼' },
  { id: 'cultura', label: 'Series, música y cultura', emoji: '🎬' },
  { id: 'familia', label: 'Familia o pareja', emoji: '❤️' },
  { id: 'diversion', label: 'Por diversión', emoji: '🎮' },
]

export function Onboarding({
  onFinish,
}: {
  onFinish: (name: string, goal: number, reason: string) => void
}) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [goal, setGoal] = useState(30)
  const [reason, setReason] = useState('')

  const tap = () => {
    sfx.tap()
  }

  const next = () => {
    tap()
    if (step === 3) {
      onFinish(name, goal, reason)
      return
    }
    setStep((value) => value + 1)
  }

  const back = () => {
    tap()
    setStep((value) => Math.max(0, value - 1))
  }

  return (
    <div className="onboarding">
      <div className="onboarding-shell">
        <header className="onboarding-header">
          {step === 0 ? (
            <Logo />
          ) : (
            <button className="icon-btn" onClick={back} aria-label="Volver">
              <ArrowLeft size={22} />
            </button>
          )}
          <div className="onboarding-dots" aria-label={`Paso ${step + 1} de 4`}>
            {[0, 1, 2, 3].map((dot) => (
              <span key={dot} className={dot <= step ? 'is-active' : ''} />
            ))}
          </div>
          <span className="onboarding-lang">
            <NorwegianFlag size={20} /> NO
          </span>
        </header>

        <div className="onboarding-content" key={step}>
          {step === 0 && (
            <section className="onboarding-welcome">
              <div className="onboarding-puffin">
                <span className="onboarding-blob is-green" />
                <span className="onboarding-blob is-blue" />
                <Puffin mood="cheer" size={172} />
              </div>
              <span className="pill pill-green">
                <Sparkles size={14} /> Gratis y sin publicidad
              </span>
              <h1>
                Aprendé noruego.
                <br />
                <span>En serio.</span>
              </h1>
              <p className="onboarding-lead">
                Lecciones cortas, ejercicios que enganchan y una racha que da gustito. Desde el
                español argentino, con Puffi de compañero.
              </p>
              <div className="onboarding-features">
                <div>
                  <span className="feature-icon is-green">
                    <BookOpen size={20} />
                  </span>
                  <div>
                    <strong>10 unidades · 50 lecciones</strong>
                    <span>De "hola" a hablar de tu día.</span>
                  </div>
                </div>
                <div>
                  <span className="feature-icon is-blue">
                    <Volume2 size={20} />
                  </span>
                  <div>
                    <strong>Escuchá y hablá</strong>
                    <span>Pronunciación con voz noruega.</span>
                  </div>
                </div>
                <div>
                  <span className="feature-icon is-purple">
                    <Target size={20} />
                  </span>
                  <div>
                    <strong>Práctica inteligente</strong>
                    <span>Tus errores vuelven hasta que los dominás.</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {step === 1 && (
            <section className="onboarding-step">
              <Puffin mood="happy" size={132} />
              <span className="pill pill-blue">Paso 1 de 3</span>
              <h1>¿Cómo te llamás?</h1>
              <p className="onboarding-lead">
                Puffi quiere saber a quién acompañar. Podés cambiarlo después desde tu perfil.
              </p>
              <input
                className="onboarding-input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Tu nombre o apodo"
                maxLength={24}
                autoFocus
                onKeyDown={(event) => {
                  if (event.key === 'Enter') next()
                }}
              />
              <p className="onboarding-note">
                <Heart size={14} /> Si lo dejás vacío, te vamos a llamar Aprendiz.
              </p>
            </section>
          )}

          {step === 2 && (
            <section className="onboarding-step">
              <Puffin mood="think" size={118} />
              <span className="pill pill-gold">Paso 2 de 3</span>
              <h1>¿Cuánto por día?</h1>
              <p className="onboarding-lead">
                Elegí una meta realista. Es mejor poquito todos los días que tres horas un domingo.
              </p>
              <div className="goal-options">
                {GOALS.map((option) => (
                  <button
                    key={option.xp}
                    className={`goal-option ${goal === option.xp ? 'is-selected' : ''}`}
                    onClick={() => {
                      tap()
                      setGoal(option.xp)
                    }}
                  >
                    <span className="goal-option-emoji">{option.emoji}</span>
                    <span className="goal-option-copy">
                      <strong>{option.title}</strong>
                      <small>{option.detail}</small>
                    </span>
                    <span className="goal-option-check">
                      {goal === option.xp ? <Check size={17} strokeWidth={3} /> : `${option.xp} XP`}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="onboarding-step">
              <Puffin mood="cheer" size={118} />
              <span className="pill pill-purple">Paso 3 de 3</span>
              <h1>¿Por qué noruego?</h1>
              <p className="onboarding-lead">
                Nos ayuda a elegir ejemplos que te sirvan. Igual, aprender un idioma nunca es mala
                idea.
              </p>
              <div className="reason-grid">
                {REASONS.map((option) => (
                  <button
                    key={option.id}
                    className={`reason-option ${reason === option.id ? 'is-selected' : ''}`}
                    onClick={() => {
                      tap()
                      setReason(option.id)
                    }}
                  >
                    <span>{option.emoji}</span>
                    <strong>{option.label}</strong>
                    {reason === option.id && <Check size={16} className="reason-check" />}
                  </button>
                ))}
              </div>
              <p className="onboarding-note">
                <Sparkles size={14} /> Vas a poder empezar con la Unidad 1 al toque.
              </p>
            </section>
          )}
        </div>

        <footer className="onboarding-footer">
          <button className="btn btn-primary btn-wide btn-large" onClick={next}>
            {step === 0 ? 'Empezar gratis' : step === 3 ? '¡Dale, a aprender!' : 'Continuar'}
            <ArrowRight size={20} />
          </button>
          {step === 0 && (
            <p className="onboarding-footnote">
              Español (Argentina) → Norsk (bokmål). Sin registro, sin vueltas.
            </p>
          )}
          {step === 2 && (
            <p className="onboarding-footnote">
              Meta actual: <strong>{goal} XP por día</strong>. La podés cambiar cuando quieras.
            </p>
          )}
          {step === 3 && (
            <p className="onboarding-footnote">
              Al terminar vas a poder elegir tu primera lección.
            </p>
          )}
        </footer>
      </div>
    </div>
  )
}
