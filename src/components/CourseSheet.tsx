import { BookOpen, Heart, Languages, Sparkles, Target } from 'lucide-react'
import { curriculum, totalLessons } from '../data/curriculum'
import { Modal } from './Modal'
import { NorwegianFlag } from './Logo'
import { Puffin } from './Puffin'

export function CourseSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const words = curriculum.reduce(
    (total, unit) => total + unit.lessons.reduce((sum, lesson) => sum + lesson.vocab.length, 0),
    0,
  )

  return (
    <Modal open={open} onClose={onClose} title="Tu curso">
      <div className="course-hero">
        <NorwegianFlag size={54} />
        <div>
          <span className="eyebrow">Curso activo</span>
          <h3>Noruego · Bokmål</h3>
          <p>Para hispanohablantes argentinos</p>
        </div>
        <Puffin size={70} mood="happy" />
      </div>

      <div className="course-stats">
        <div>
          <strong>{curriculum.length}</strong>
          <span>unidades</span>
        </div>
        <div>
          <strong>{totalLessons}</strong>
          <span>lecciones</span>
        </div>
        <div>
          <strong>{words}</strong>
          <span>palabras</span>
        </div>
      </div>

      <div className="course-points">
        <div>
          <Languages size={19} />
          <p>
            <strong>Español rioplatense → noruego.</strong> Las consignas usan "vos", "tenés" y
            "podés". Las traducciones son naturales, no literales.
          </p>
        </div>
        <div>
          <Target size={19} />
          <p>
            <strong>Meta diaria de XP.</strong> Sumá XP con lecciones, checkpoints y práctica para
            mantener la racha.
          </p>
        </div>
        <div>
          <Heart size={19} />
          <p>
            <strong>Corazones.</strong> En las lecciones nuevas perdés uno por error. En el repaso y
            la práctica no se gastan.
          </p>
        </div>
        <div>
          <Sparkles size={19} />
          <p>
            <strong>Puffi te acompaña.</strong> Es un frailecillo atlántico, primo lejano de los
            fiordos.
          </p>
        </div>
      </div>

      <div className="course-note">
        <BookOpen size={17} />
        <p>
          El curso está pensado para el nivel inicial (A1–A2). Al terminarlo vas a poder presentarte,
          pedir comida, moverte por la ciudad y charlar de tu día.
        </p>
      </div>

      <button className="btn btn-primary btn-wide" onClick={onClose}>
        Seguir aprendiendo
      </button>
    </Modal>
  )
}
