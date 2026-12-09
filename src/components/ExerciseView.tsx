import { useEffect, useMemo, useRef, useState } from 'react'
import { Delete, Turtle, Volume2 } from 'lucide-react'
import type {
  ChoiceExercise,
  Exercise,
  FillExercise,
  ListenExercise,
  MatchExercise,
  TypeExercise,
  WordbankExercise,
} from '../lib/exercises'
import { answersMatch, normalizeText } from '../lib/text'
import { sfx } from '../lib/audio'
import { speakNorwegian } from '../lib/speech'

export type Phase = 'answering' | 'correct' | 'wrong'

type BaseProps = {
  phase: Phase
  sound: boolean
  onResult: (correct: boolean, mistakeKey?: string) => void
}

export function SpeakerButton({
  text,
  slow = false,
  large = false,
  label,
}: {
  text: string
  slow?: boolean
  large?: boolean
  label?: string
}) {
  const [speaking, setSpeaking] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const play = () => {
    setSpeaking(true)
    speakNorwegian(text, {
      slow,
      onEnd: () => setSpeaking(false),
    })
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setSpeaking(false), 2600)
  }

  return (
    <button
      type="button"
      className={`speaker-btn ${large ? 'is-large' : ''} ${speaking ? 'is-speaking' : ''} ${
        slow ? 'is-slow' : ''
      }`}
      onClick={play}
      aria-label={label ?? (slow ? 'Escuchar más despacio' : 'Escuchar pronunciación')}
    >
      {slow ? <Turtle size={large ? 30 : 22} strokeWidth={2.4} /> : <Volume2 size={large ? 34 : 22} strokeWidth={2.4} />}
      {large && <span className="speaker-hint">{slow ? 'Más despacio' : 'Escuchar'}</span>}
    </button>
  )
}

function ExerciseActions({
  canCheck,
  onCheck,
  label = 'Comprobar',
}: {
  canCheck: boolean
  onCheck: () => void
  label?: string
}) {
  return (
    <div className="exercise-actions">
      <button className="btn btn-primary btn-wide" disabled={!canCheck} onClick={onCheck}>
        {label}
      </button>
    </div>
  )
}

function OptionList({
  options,
  selected,
  answer,
  phase,
  onSelect,
  compact,
}: {
  options: string[]
  selected: string | null
  answer: string
  phase: Phase
  onSelect: (value: string) => void
  compact: boolean
}) {
  const locked = phase !== 'answering'
  return (
    <div className={`options-grid ${compact ? 'is-compact' : ''}`}>
      {options.map((option) => {
        let stateClass = ''
        if (locked) {
          if (option === answer) stateClass = 'is-correct'
          else if (option === selected) stateClass = 'is-wrong'
        } else if (option === selected) {
          stateClass = 'is-selected'
        }
        return (
          <button
            key={option}
            className={`option-btn ${stateClass}`}
            onClick={() => onSelect(option)}
            disabled={locked}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}

function ChoiceView({ exercise, phase, onResult, sound }: { exercise: ChoiceExercise } & BaseProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const compact =
    !exercise.isSentence && exercise.options.every((option) => option.length <= 22)
  const check = () => {
    if (!selected) return
    const correct = selected === exercise.answer
    if (sound) correct ? sfx.correct() : sfx.wrong()
    onResult(correct, exercise.mistakeKey)
  }

  return (
    <div className="exercise">
      <div className="exercise-prompt">{exercise.prompt}</div>
      <div className={`question-card ${exercise.isSentence ? 'is-sentence' : ''}`}>
        {exercise.emoji && <span className="question-emoji">{exercise.emoji}</span>}
        <div className="question-text">{exercise.question}</div>
        {exercise.speak && <SpeakerButton text={exercise.speak} />}
      </div>
      <OptionList
        options={exercise.options}
        selected={selected}
        answer={exercise.answer}
        phase={phase}
        onSelect={(value) => {
          if (phase === 'answering') {
            if (sound) sfx.tap()
            setSelected(value)
          }
        }}
        compact={compact}
      />
      {phase === 'answering' && (
        <ExerciseActions canCheck={Boolean(selected)} onCheck={check} />
      )}
    </div>
  )
}

function ListenView({ exercise, phase, onResult, sound }: { exercise: ListenExercise } & BaseProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [plays, setPlays] = useState(0)

  useEffect(() => {
    if (!sound) return
    const timer = window.setTimeout(() => {
      speakNorwegian(exercise.audio)
      setPlays((n) => n + 1)
    }, 420)
    return () => window.clearTimeout(timer)
  }, [exercise.id, exercise.audio, sound])

  const check = () => {
    if (!selected) return
    const correct = selected === exercise.answer
    if (sound) correct ? sfx.correct() : sfx.wrong()
    onResult(correct, exercise.mistakeKey)
  }

  return (
    <div className="exercise">
      <div className="exercise-prompt">{exercise.prompt}</div>
      <div className="listen-card">
        <div className="listen-waves" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="listen-controls">
          <SpeakerButton text={exercise.audio} large />
          <SpeakerButton text={exercise.audio} slow />
        </div>
        <p className="listen-hint">
          {plays > 0 ? 'Tocá para volver a escuchar' : 'Escuchá con atención'}
        </p>
      </div>
      <OptionList
        options={exercise.options}
        selected={selected}
        answer={exercise.answer}
        phase={phase}
        onSelect={(value) => {
          if (phase === 'answering') {
            if (sound) sfx.tap()
            setSelected(value)
          }
        }}
        compact={exercise.options.every((option) => option.length <= 24)}
      />
      {phase === 'answering' && (
        <ExerciseActions canCheck={Boolean(selected)} onCheck={check} />
      )}
    </div>
  )
}

type Token = { id: number; word: string }

function WordbankView({
  exercise,
  phase,
  onResult,
  sound,
}: { exercise: WordbankExercise } & BaseProps) {
  const initialBank = useMemo(
    () => exercise.tokens.map((word, index) => ({ id: index, word })),
    [exercise.id, exercise.tokens],
  )
  const [bank, setBank] = useState<Token[]>(initialBank)
  const [picked, setPicked] = useState<Token[]>([])

  const pick = (token: Token) => {
    if (phase !== 'answering') return
    if (sound) sfx.tap()
    setBank((current) => current.filter((item) => item.id !== token.id))
    setPicked((current) => [...current, token])
  }

  const unpick = (token: Token) => {
    if (phase !== 'answering') return
    if (sound) sfx.tap()
    setPicked((current) => current.filter((item) => item.id !== token.id))
    setBank((current) => [...current, token].sort((a, b) => a.id - b.id))
  }

  const check = () => {
    const built = picked.map((token) => token.word).join(' ')
    const correct = normalizeText(built) === normalizeText(exercise.answer)
    if (sound) correct ? sfx.correct() : sfx.wrong()
    onResult(correct, exercise.mistakeKey)
  }

  return (
    <div className="exercise">
      <div className="exercise-prompt">{exercise.prompt}</div>
      <div className="wordbank-source">
        <span className="source-label">{exercise.sourceLang === 'es' ? 'En español' : 'En noruego'}</span>
        <div className="source-text">{exercise.source}</div>
        {exercise.sourceLang === 'no' && exercise.speak && <SpeakerButton text={exercise.speak} />}
      </div>

      <div className={`wordbank-target ${picked.length === 0 ? 'is-empty' : ''}`}>
        {picked.length === 0 ? (
          <span className="wordbank-placeholder">Tocá las palabras de abajo</span>
        ) : (
          picked.map((token) => (
            <button
              key={token.id}
              className="word-chip is-picked"
              onClick={() => unpick(token)}
              disabled={phase !== 'answering'}
            >
              {token.word}
            </button>
          ))
        )}
        <span className="wordbank-line" aria-hidden="true" />
        <span className="wordbank-line short" aria-hidden="true" />
      </div>

      <div className="wordbank-bank">
        {bank.map((token) => (
          <button
            key={token.id}
            className="word-chip"
            onClick={() => pick(token)}
            disabled={phase !== 'answering'}
          >
            {token.word}
          </button>
        ))}
      </div>

      {phase === 'answering' && (
        <ExerciseActions canCheck={picked.length > 0} onCheck={check} />
      )}
    </div>
  )
}

function FillView({ exercise, phase, onResult, sound }: { exercise: FillExercise } & BaseProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const check = () => {
    if (!selected) return
    const correct = normalizeText(selected) === normalizeText(exercise.answer)
    if (sound) correct ? sfx.correct() : sfx.wrong()
    onResult(correct, exercise.mistakeKey)
  }

  return (
    <div className="exercise">
      <div className="exercise-prompt">{exercise.prompt}</div>
      <div className="fill-card">
        <span className="source-label">Traducción</span>
        <p className="fill-translation">{exercise.translation}</p>
        <div className="fill-sentence">
          {exercise.before && <span>{exercise.before} </span>}
          <span className={`fill-blank ${selected ? 'has-word' : ''}`}>
            {selected ?? '______'}
          </span>
          {exercise.after && <span> {exercise.after}</span>}
        </div>
      </div>
      <OptionList
        options={exercise.options}
        selected={selected}
        answer={exercise.answer}
        phase={phase}
        onSelect={(value) => {
          if (phase === 'answering') {
            if (sound) sfx.tap()
            setSelected(value)
          }
        }}
        compact
      />
      {phase === 'answering' && (
        <ExerciseActions canCheck={Boolean(selected)} onCheck={check} />
      )}
    </div>
  )
}

function TypeView({ exercise, phase, onResult, sound }: { exercise: TypeExercise } & BaseProps) {
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const check = () => {
    if (!value.trim()) return
    const correct = answersMatch(value, exercise.answer, exercise.accepted)
    if (sound) correct ? sfx.correct() : sfx.wrong()
    onResult(correct, exercise.mistakeKey)
  }

  const insert = (char: string) => {
    const input = inputRef.current
    if (!input || phase !== 'answering') return
    const start = input.selectionStart ?? value.length
    const end = input.selectionEnd ?? value.length
    const next = value.slice(0, start) + char + value.slice(end)
    setValue(next)
    window.requestAnimationFrame(() => {
      input.focus()
      input.setSelectionRange(start + 1, start + 1)
    })
  }

  const clear = () => {
    setValue('')
    inputRef.current?.focus()
  }

  return (
    <div className="exercise">
      <div className="exercise-prompt">{exercise.prompt}</div>
      <div className="type-source">
        {exercise.emoji && <span className="question-emoji">{exercise.emoji}</span>}
        <div>
          <span className="source-label">En español</span>
          <div className="type-source-text">{exercise.source}</div>
        </div>
      </div>
      <div className={`type-input-wrap ${phase !== 'answering' ? 'is-locked' : ''}`}>
        <input
          ref={inputRef}
          className="type-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              check()
            }
          }}
          placeholder="Escribí tu respuesta..."
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="done"
          disabled={phase !== 'answering'}
          aria-label="Respuesta en noruego"
        />
        {value && phase === 'answering' && (
          <button className="type-clear" onClick={clear} aria-label="Borrar respuesta">
            <Delete size={20} />
          </button>
        )}
      </div>
      <div className="special-chars" aria-label="Caracteres noruegos">
        {['æ', 'ø', 'å', 'Æ', 'Ø', 'Å'].map((char) => (
          <button
            key={char}
            className="special-char"
            onClick={() => insert(char)}
            disabled={phase !== 'answering'}
          >
            {char}
          </button>
        ))}
      </div>
      <p className="type-tip">¿No tenés los caracteres? Usá los botones de arriba.</p>
      {phase === 'answering' && (
        <ExerciseActions canCheck={Boolean(value.trim())} onCheck={check} />
      )}
    </div>
  )
}

function shuffleStrings(items: string[]): string[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function MatchView({ exercise, phase, onResult, sound }: { exercise: MatchExercise } & BaseProps) {
  const left = useMemo(() => shuffleStrings(exercise.pairs.map((pair) => pair.no)), [exercise.id])
  const right = useMemo(() => shuffleStrings(exercise.pairs.map((pair) => pair.es)), [exercise.id])
  const [selectedNo, setSelectedNo] = useState<string | null>(null)
  const [selectedEs, setSelectedEs] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [wrong, setWrong] = useState<{ no: string; es: string } | null>(null)
  const [attempts, setAttempts] = useState(0)
  const finished = useRef(false)
  const onResultRef = useRef(onResult)

  useEffect(() => {
    onResultRef.current = onResult
  }, [onResult])

  useEffect(() => {
    if (matched.length !== exercise.pairs.length || finished.current) return
    finished.current = true
    const timer = window.setTimeout(() => onResultRef.current(true), 420)
    return () => window.clearTimeout(timer)
  }, [matched, exercise.pairs.length])

  useEffect(() => {
    if (!selectedNo || !selectedEs) return
    const pair = exercise.pairs.find((item) => item.no === selectedNo && item.es === selectedEs)
    if (pair) {
      if (sound) sfx.correct()
      const nextMatched = [...matched, pair.no]
      setMatched(nextMatched)
      setSelectedNo(null)
      setSelectedEs(null)
    } else {
      if (sound) sfx.wrong()
      setAttempts((n) => n + 1)
      setWrong({ no: selectedNo, es: selectedEs })
      const timer = window.setTimeout(() => {
        setWrong(null)
        setSelectedNo(null)
        setSelectedEs(null)
      }, 520)
      return () => window.clearTimeout(timer)
    }
  }, [selectedNo, selectedEs, exercise, matched, sound])

  const locked = phase !== 'answering'

  return (
    <div className="exercise">
      <div className="exercise-prompt">
        {exercise.prompt}
        <span className="match-count">
          {matched.length}/{exercise.pairs.length} pares
        </span>
      </div>
      <div className="match-board">
        <div className="match-column">
          {left.map((word) => {
            const isMatched = matched.includes(word)
            const isSelected = selectedNo === word
            const isWrong = wrong?.no === word
            return (
              <button
                key={word}
                className={`match-tile ${isMatched ? 'is-matched' : ''} ${
                  isSelected ? 'is-selected' : ''
                } ${isWrong ? 'is-wrong' : ''}`}
                onClick={() => {
                  if (locked || isMatched) return
                  if (sound) sfx.tap()
                  setSelectedNo(word)
                }}
                disabled={locked || isMatched}
              >
                {word}
              </button>
            )
          })}
        </div>
        <div className="match-column">
          {right.map((word) => {
            const isMatched = matched.some(
              (no) => exercise.pairs.find((pair) => pair.no === no)?.es === word,
            )
            const isSelected = selectedEs === word
            const isWrong = wrong?.es === word
            return (
              <button
                key={word}
                className={`match-tile is-es ${isMatched ? 'is-matched' : ''} ${
                  isSelected ? 'is-selected' : ''
                } ${isWrong ? 'is-wrong' : ''}`}
                onClick={() => {
                  if (locked || isMatched) return
                  if (sound) sfx.tap()
                  setSelectedEs(word)
                }}
                disabled={locked || isMatched}
              >
                {word}
              </button>
            )
          })}
        </div>
      </div>
      <p className="match-hint">
        {attempts === 0
          ? 'Elegí una palabra en noruego y su traducción.'
          : 'Casi. Probá con otro par.'}
      </p>
    </div>
  )
}

export function ExerciseView({
  exercise,
  phase,
  onResult,
  sound,
}: { exercise: Exercise } & BaseProps) {
  switch (exercise.kind) {
    case 'choice':
      return <ChoiceView exercise={exercise} phase={phase} onResult={onResult} sound={sound} />
    case 'listen':
      return <ListenView exercise={exercise} phase={phase} onResult={onResult} sound={sound} />
    case 'wordbank':
      return <WordbankView exercise={exercise} phase={phase} onResult={onResult} sound={sound} />
    case 'fill':
      return <FillView exercise={exercise} phase={phase} onResult={onResult} sound={sound} />
    case 'type':
      return <TypeView exercise={exercise} phase={phase} onResult={onResult} sound={sound} />
    case 'match':
      return <MatchView exercise={exercise} phase={phase} onResult={onResult} sound={sound} />
  }
}
