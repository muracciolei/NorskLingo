import { useState } from 'react'
import {
  BookOpen,
  Check,
  Flame,
  Github,
  Lock,
  Pencil,
  RotateCcw,
  Target,
  Volume2,
  Zap,
} from 'lucide-react'
import { useStore } from '../store'
import { achievements, getStats, learnedVocab } from '../data/achievements'
import { flatLessons, totalLessons } from '../data/curriculum'
import { goalMinutes } from '../lib/state'
import { leagueIcon, leagueName } from '../lib/league'
import { speakNorwegian } from '../lib/speech'
import { Modal } from './Modal'
import { Puffin } from './Puffin'
import { ProgressBar } from './ProgressBar'

const GOALS = [
  { xp: 10, label: '5 min' },
  { xp: 20, label: '10 min' },
  { xp: 30, label: '15 min' },
  { xp: 50, label: '20 min' },
]

export function ProfileScreen() {
  const { state, rename, setGoal, setSound, resetAll } = useStore()
  const [editOpen, setEditOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [nameDraft, setNameDraft] = useState(state.name)
  const stats = getStats(state)
  const words = learnedVocab(state)
  const completedCount = Object.keys(state.completed).length
  const lessonsDone = flatLessons.filter(
    (item) => item.lesson.kind !== 'checkpoint' && state.completed[item.lesson.id],
  ).length
  const coursePercent = (completedCount / totalLessons) * 100
  const memberSince = new Date(state.createdAt).toLocaleDateString('es-AR', {
    month: 'long',
    year: 'numeric',
  })

  const saveName = () => {
    rename(nameDraft)
    setEditOpen(false)
  }

  return (
    <div className="profile-screen">
      <section className="profile-hero">
        <div className="profile-avatar">
          <Puffin mood="happy" size={92} />
        </div>
        <div className="profile-copy">
          <span className="eyebrow">Tu perfil</span>
          <h1>{state.name || 'Aprendiz'}</h1>
          <p>Aprendiendo noruego · bokmål</p>
          <span className="profile-league">
            {leagueIcon(state.xp)} {leagueName(state.xp)}
          </span>
        </div>
        <button
          className="icon-btn profile-edit"
          onClick={() => {
            setNameDraft(state.name)
            setEditOpen(true)
          }}
          aria-label="Editar nombre"
        >
          <Pencil size={19} />
        </button>
      </section>

      <div className="profile-stats">
        <div>
          <span className="profile-stat-icon is-orange">
            <Flame size={20} fill="currentColor" />
          </span>
          <strong>{state.streak}</strong>
          <span>Racha</span>
        </div>
        <div>
          <span className="profile-stat-icon is-gold">
            <Zap size={20} fill="currentColor" />
          </span>
          <strong>{state.xp}</strong>
          <span>XP total</span>
        </div>
        <div>
          <span className="profile-stat-icon is-green">
            <BookOpen size={20} />
          </span>
          <strong>{lessonsDone}</strong>
          <span>Lecciones</span>
        </div>
        <div>
          <span className="profile-stat-icon is-blue">
            <Target size={20} />
          </span>
          <strong>{words.length}</strong>
          <span>Palabras</span>
        </div>
      </div>

      <section className="profile-card">
        <div className="row-between">
          <strong>Progreso del curso</strong>
          <span className="muted small">
            {completedCount}/{totalLessons}
          </span>
        </div>
        <ProgressBar value={coursePercent} color="var(--green)" height={14} showStripes />
        <p className="muted small">
          {stats.completedUnits} de 10 unidades completadas · miembro desde {memberSince}
        </p>
      </section>

      <section className="profile-card">
        <div className="profile-section-head">
          <h2>Logros</h2>
          <span className="pill pill-green">
            {state.achievements.length}/{achievements.length}
          </span>
        </div>
        <div className="achievements-grid">
          {achievements.map((achievement) => {
            const earned = state.achievements.includes(achievement.id)
            return (
              <div
                key={achievement.id}
                className={`achievement-card ${earned ? 'is-earned' : ''}`}
                style={{ ['--accent' as string]: achievement.color }}
              >
                <span className="achievement-card-emoji">{achievement.emoji}</span>
                <strong>{achievement.title}</strong>
                <p>{achievement.description}</p>
                {earned ? (
                  <span className="achievement-earned">
                    <Check size={13} /> Conseguido
                  </span>
                ) : (
                  <span className="achievement-locked">
                    <Lock size={13} /> Bloqueado
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="profile-card">
        <div className="profile-section-head">
          <h2>Ajustes</h2>
        </div>

        <div className="setting-row">
          <div>
            <strong>Efectos de sonido</strong>
            <p className="muted small">Sonidos de acierto, error y celebración.</p>
          </div>
          <button
            className={`switch ${state.sound ? 'is-on' : ''}`}
            role="switch"
            aria-checked={state.sound}
            aria-label="Activar o desactivar sonidos"
            onClick={() => setSound(!state.sound)}
          >
            <span />
          </button>
        </div>

        <div className="setting-block">
          <div>
            <strong>Meta diaria</strong>
            <p className="muted small">
              Ahora: {state.goal} XP por día (≈ {goalMinutes(state.goal)} min).
            </p>
          </div>
          <div className="goal-chips">
            {GOALS.map((goal) => (
              <button
                key={goal.xp}
                className={`goal-chip ${state.goal === goal.xp ? 'is-active' : ''}`}
                onClick={() => setGoal(goal.xp)}
              >
                <strong>{goal.xp}</strong>
                <span>{goal.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="setting-row">
          <div>
            <strong>Voz noruega</strong>
            <p className="muted small">Depende de las voces instaladas en tu dispositivo.</p>
          </div>
          <button
            className="btn btn-secondary btn-small"
            onClick={() => speakNorwegian('Hei! Jeg heter Puffi. Velkommen til NorskLingo!')}
          >
            <Volume2 size={17} /> Probar
          </button>
        </div>

        <div className="setting-row">
          <div>
            <strong>Nombre</strong>
            <p className="muted small">{state.name || 'Aprendiz'}</p>
          </div>
          <button
            className="btn btn-ghost btn-small"
            onClick={() => {
              setNameDraft(state.name)
              setEditOpen(true)
            }}
          >
            <Pencil size={16} /> Cambiar
          </button>
        </div>

        <button className="danger-link" onClick={() => setResetOpen(true)}>
          <RotateCcw size={16} /> Reiniciar todo mi progreso
        </button>
      </section>

      <section className="about-card">
        <div>
          <strong>NorskLingo 1.0</strong>
          <p>Un clon de Duolingo para aprender noruego desde el español argentino.</p>
          <p className="muted small">Hecho con cariño, sin publicidad y sin vueltas.</p>
        </div>
        <a
          className="about-github"
          href="https://github.com/muracciolei/NorskLingo"
          target="_blank"
          rel="noreferrer"
          aria-label="Ver el proyecto en GitHub"
        >
          <Github size={22} />
        </a>
      </section>

      <p className="profile-footer">Puffi aprueba este perfil. 🇳🇴</p>

      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="¿Cómo te llamás?"
        footer={
          <button className="btn btn-primary btn-wide" onClick={saveName}>
            Guardar
          </button>
        }
      >
        <input
          className="text-input"
          value={nameDraft}
          maxLength={24}
          placeholder="Tu nombre"
          onChange={(event) => setNameDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') saveName()
          }}
        />
        <p className="muted small">Así te saluda Puffi y aparecés en el ranking.</p>
      </Modal>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="¿Reiniciar el progreso?"
        footer={
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setResetOpen(false)}>
              Cancelar
            </button>
            <button
              className="btn btn-danger"
              onClick={() => {
                resetAll()
                setResetOpen(false)
              }}
            >
              Sí, borrar todo
            </button>
          </div>
        }
      >
        <p>
          Se van a borrar tus {state.xp} XP, la racha de {state.streak} días, las palabras
          aprendidas y todos los logros. No se puede deshacer.
        </p>
      </Modal>
    </div>
  )
}
