import {
  allSentences,
  allVocab,
  unitSentences,
  unitVocab,
  type Lesson,
  type Sentence,
  type Unit,
  type Vocab,
} from '../data/curriculum'

export type ExerciseBase = {
  id: string
  prompt: string
  solution: string
  solutionSub?: string
  mistakeKey?: string
  speak?: string
}

export type ChoiceExercise = ExerciseBase & {
  kind: 'choice'
  question: string
  questionLang: 'no' | 'es'
  options: string[]
  answer: string
  emoji?: string
  isSentence?: boolean
}

export type ListenExercise = ExerciseBase & {
  kind: 'listen'
  audio: string
  options: string[]
  answer: string
  isSentence?: boolean
}

export type WordbankExercise = ExerciseBase & {
  kind: 'wordbank'
  source: string
  sourceLang: 'es' | 'no'
  tokens: string[]
  answer: string
}

export type FillExercise = ExerciseBase & {
  kind: 'fill'
  before: string
  after: string
  translation: string
  options: string[]
  answer: string
  fullSentence: string
}

export type TypeExercise = ExerciseBase & {
  kind: 'type'
  source: string
  answer: string
  accepted: string[]
  emoji?: string
}

export type MatchExercise = ExerciseBase & {
  kind: 'match'
  pairs: { no: string; es: string }[]
}

export type Exercise =
  | ChoiceExercise
  | ListenExercise
  | WordbankExercise
  | FillExercise
  | TypeExercise
  | MatchExercise

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function sample<T>(items: T[], count: number): T[] {
  return shuffle(items).slice(0, count)
}

function uniq<T>(items: T[]): T[] {
  return Array.from(new Set(items))
}

function vocabDistractors(target: Vocab, unit: Unit, field: 'no' | 'es', count: number): string[] {
  const local = unitVocab(unit)
    .filter((v) => v.no !== target.no)
    .map((v) => v[field])
  const global = allVocab.filter((v) => v.no !== target.no).map((v) => v[field])
  return uniq([...shuffle(local), ...shuffle(global)])
    .filter((value) => value !== target[field])
    .slice(0, count)
}

function sentenceDistractors(target: Sentence, unit: Unit, count: number): string[] {
  const local = unitSentences(unit).filter((s) => s.no !== target.no).map((s) => s.es)
  const global = allSentences.filter((s) => s.no !== target.no).map((s) => s.es)
  return uniq([...shuffle(local), ...shuffle(global)])
    .filter((value) => value !== target.es)
    .slice(0, count)
}

function optionSet(answer: string, distractors: string[], count = 4): string[] {
  const unique = uniq([answer, ...distractors.filter((d) => d !== answer)])
  return shuffle(unique.slice(0, count))
}

function makeChoiceVocab(
  id: string,
  vocab: Vocab,
  unit: Unit,
  direction: 'no-es' | 'es-no',
): ChoiceExercise {
  const answer = direction === 'no-es' ? vocab.es : vocab.no
  const options = optionSet(answer, vocabDistractors(vocab, unit, direction === 'no-es' ? 'es' : 'no', 3))
  return {
    kind: 'choice',
    id,
    prompt: direction === 'no-es' ? '¿Qué significa?' : 'Elegí la traducción en noruego',
    question: direction === 'no-es' ? vocab.no : vocab.es,
    questionLang: direction === 'no-es' ? 'no' : 'es',
    options,
    answer,
    emoji: vocab.emoji,
    speak: direction === 'no-es' ? vocab.no : undefined,
    solution: direction === 'no-es' ? vocab.es : vocab.no,
    solutionSub: direction === 'no-es' ? vocab.no : vocab.es,
    mistakeKey: `v:${vocab.no}`,
  }
}

function makeChoiceSentence(id: string, sentence: Sentence, unit: Unit): ChoiceExercise {
  const options = optionSet(sentence.es, sentenceDistractors(sentence, unit, 3))
  return {
    kind: 'choice',
    id,
    prompt: '¿Qué significa esta oración?',
    question: sentence.no,
    questionLang: 'no',
    options,
    answer: sentence.es,
    speak: sentence.no,
    solution: sentence.es,
    solutionSub: sentence.no,
    mistakeKey: `s:${sentence.no}`,
    isSentence: true,
  }
}

function makeListen(
  id: string,
  item: Vocab | Sentence,
  unit: Unit,
  isSentence: boolean,
): ListenExercise {
  if (isSentence) {
    const sentence = item as Sentence
    return {
      kind: 'listen',
      id,
      prompt: 'Escuchá y elegí la traducción',
      audio: sentence.no,
      options: optionSet(sentence.es, sentenceDistractors(sentence, unit, 3)),
      answer: sentence.es,
      isSentence: true,
      solution: sentence.es,
      solutionSub: sentence.no,
      mistakeKey: `s:${sentence.no}`,
    }
  }
  const vocab = item as Vocab
  return {
    kind: 'listen',
    id,
    prompt: 'Escuchá y elegí la traducción',
    audio: vocab.no,
    options: optionSet(vocab.es, vocabDistractors(vocab, unit, 'es', 3)),
    answer: vocab.es,
    solution: vocab.es,
    solutionSub: vocab.no,
    mistakeKey: `v:${vocab.no}`,
  }
}

function tokenWords(sentence: string): string[] {
  return sentence.split(' ').filter(Boolean)
}

function makeWordbank(
  id: string,
  sentence: Sentence,
  unit: Unit,
  direction: 'es-no' | 'no-es',
): WordbankExercise {
  const answer = direction === 'es-no' ? sentence.no : sentence.es
  const source = direction === 'es-no' ? sentence.es : sentence.no
  const answerTokens = tokenWords(answer)
  const used = new Set(answerTokens.map((t) => t.toLowerCase()))
  const pool = uniq([
    ...unitSentences(unit).flatMap((s) =>
      tokenWords(direction === 'es-no' ? s.no : s.es),
    ),
    ...unitVocab(unit).map((v) => (direction === 'es-no' ? v.no : v.es)),
    ...allSentences.flatMap((s) => tokenWords(direction === 'es-no' ? s.no : s.es)),
  ]).filter((token) => !used.has(token.toLowerCase()) && token.length > 1)
  const distractors = sample(pool, 3)
  const tokens = shuffle([...answerTokens, ...distractors])
  return {
    kind: 'wordbank',
    id,
    prompt: direction === 'es-no' ? 'Armá la oración en noruego' : 'Armá la oración en español',
    source,
    sourceLang: direction === 'es-no' ? 'es' : 'no',
    tokens,
    answer,
    speak: direction === 'es-no' ? undefined : sentence.no,
    solution: answer,
    solutionSub: source,
    mistakeKey: `s:${sentence.no}`,
  }
}

function makeFill(id: string, sentence: Sentence, unit: Unit): FillExercise {
  const tokens = tokenWords(sentence.no)
  const candidates = tokens
    .map((word, index) => ({ word, index }))
    .filter(({ word, index }) => index > 0 && /^[A-Za-zÆØÅæøå]+$/.test(word) && word.length >= 3)
  const fallback = tokens
    .map((word, index) => ({ word, index }))
    .filter(({ word }) => /^[A-Za-zÆØÅæøå]+$/.test(word) && word.length >= 2)
  const picked = (candidates.length > 0 ? sample(candidates, 1) : sample(fallback, 1))[0] ?? {
    word: tokens[0],
    index: 0,
  }
  const before = tokens.slice(0, picked.index).join(' ')
  const after = tokens.slice(picked.index + 1).join(' ')
  const singleWords = uniq([
    ...unitVocab(unit).map((v) => v.no).filter((w) => !w.includes(' ')),
    ...allVocab.map((v) => v.no).filter((w) => !w.includes(' ')),
  ]).filter((w) => w.toLowerCase() !== picked.word.toLowerCase())
  return {
    kind: 'fill',
    id,
    prompt: 'Completá la oración',
    before,
    after,
    translation: sentence.es,
    options: optionSet(picked.word, sample(singleWords, 3)),
    answer: picked.word,
    fullSentence: sentence.no,
    speak: sentence.no,
    solution: sentence.no,
    solutionSub: sentence.es,
    mistakeKey: `s:${sentence.no}`,
  }
}

function makeType(id: string, vocab: Vocab): TypeExercise {
  const accepted = [vocab.no]
  if (vocab.article) accepted.push(`${vocab.article} ${vocab.no}`)
  accepted.push(`å ${vocab.no}`)
  accepted.push(vocab.no.replace(/å/g, 'aa').replace(/ø/g, 'o').replace(/æ/g, 'ae'))
  return {
    kind: 'type',
    id,
    prompt: 'Escribí en noruego',
    source: vocab.es,
    answer: vocab.no,
    accepted: uniq(accepted),
    emoji: vocab.emoji,
    speak: vocab.no,
    solution: vocab.no,
    solutionSub: vocab.es,
    mistakeKey: `v:${vocab.no}`,
  }
}

function makeMatch(id: string, vocab: Vocab[]): MatchExercise {
  const pairs = sample(vocab, Math.min(5, vocab.length)).map((v) => ({ no: v.no, es: v.es }))
  return {
    kind: 'match',
    id,
    prompt: 'Uní los pares',
    pairs,
    solution: '¡Todos los pares unidos!',
  }
}

function suitableForTyping(vocab: Vocab[]): Vocab[] {
  return vocab.filter((v) => v.no.split(' ').length <= 2 && v.no.length <= 18)
}

function interleave(exercises: Exercise[], match: Exercise): Exercise[] {
  const rest = shuffle(exercises)
  const position = Math.min(3, rest.length)
  rest.splice(position, 0, match)
  return rest
}

export function generateLessonExercises(lesson: Lesson, unit: Unit): Exercise[] {
  const vocab = shuffle(lesson.vocab)
  const sentences = shuffle(lesson.sentences)
  const typingPool = suitableForTyping(vocab)
  const typeVocab = (typingPool[0] ?? vocab[0]) as Vocab
  const sentenceA = sentences[0] as Sentence
  const sentenceB = sentences[1] ?? sentences[0]
  const sentenceC = sentences[2] ?? sentences[0]

  const exercises: Exercise[] = [
    makeChoiceVocab(`${lesson.id}-c1`, vocab[0], unit, 'no-es'),
    makeListen(`${lesson.id}-l1`, vocab[1], unit, false),
    makeWordbank(`${lesson.id}-w1`, sentenceA, unit, 'es-no'),
    makeChoiceVocab(`${lesson.id}-c2`, vocab[2], unit, 'es-no'),
    makeFill(`${lesson.id}-f1`, sentenceB, unit),
    makeType(`${lesson.id}-t1`, typeVocab),
    makeChoiceSentence(`${lesson.id}-c3`, sentenceC, unit),
  ]
  return interleave(exercises, makeMatch(`${lesson.id}-m1`, vocab))
}

export function generateCheckpointExercises(unit: Unit): Exercise[] {
  const vocab = shuffle(unitVocab(unit))
  const sentences = shuffle(unitSentences(unit))
  const typingPool = suitableForTyping(vocab)
  const exercises: Exercise[] = [
    makeChoiceVocab(`${unit.id}-ck1`, vocab[0], unit, 'no-es'),
    makeChoiceVocab(`${unit.id}-ck2`, vocab[1], unit, 'es-no'),
    makeListen(`${unit.id}-ck3`, vocab[2], unit, false),
    makeListen(`${unit.id}-ck4`, sentences[0], unit, true),
    makeWordbank(`${unit.id}-ck5`, sentences[1], unit, 'es-no'),
    makeWordbank(`${unit.id}-ck6`, sentences[2], unit, 'no-es'),
    makeFill(`${unit.id}-ck7`, sentences[3], unit),
    makeFill(`${unit.id}-ck8`, sentences[4] ?? sentences[3], unit),
    makeChoiceSentence(`${unit.id}-ck9`, sentences[5] ?? sentences[2], unit),
    makeType(`${unit.id}-ck10`, (typingPool[0] ?? vocab[3]) as Vocab),
    makeChoiceVocab(`${unit.id}-ck11`, vocab[4], unit, 'no-es'),
  ]
  return interleave(exercises, makeMatch(`${unit.id}-ck12`, vocab))
}

export function generatePracticeExercises(
  vocabPool: Vocab[],
  sentencePool: Sentence[],
  prefix: string,
): Exercise[] {
  const vocab = shuffle(vocabPool)
  const sentences = shuffle(sentencePool)
  const unit: Unit = {
    id: 'practice',
    number: 0,
    title: 'Práctica',
    subtitle: '',
    color: '#58cc02',
    colorDark: '#46a302',
    colorLight: '#e9f9d8',
    textOn: 'light',
    icon: '💪',
    grammar: { title: '', body: '' },
    lessons: [
      {
        id: 'practice-source',
        title: 'Práctica',
        vocab,
        sentences,
      },
    ],
  }
  const exercises: Exercise[] = []
  let i = 0
  const next = () => `${prefix}-${++i}`

  const choiceCount = Math.min(2, vocab.length)
  for (let n = 0; n < choiceCount; n++) {
    exercises.push(makeChoiceVocab(next(), vocab[n], unit, n % 2 === 0 ? 'no-es' : 'es-no'))
  }
  for (let n = 0; n < Math.min(2, Math.max(0, vocab.length - 2)); n++) {
    exercises.push(makeListen(next(), vocab[choiceCount + n], unit, false))
  }
  if (sentences[0]) exercises.push(makeWordbank(next(), sentences[0], unit, 'es-no'))
  if (sentences[1]) exercises.push(makeFill(next(), sentences[1], unit))
  if (sentences[2]) exercises.push(makeChoiceSentence(next(), sentences[2], unit))
  const typingPool = suitableForTyping(vocab)
  if (typingPool[0]) exercises.push(makeType(next(), typingPool[0]))
  if (vocab.length >= 4) exercises.push(makeMatch(next(), vocab))

  // Completar con más preguntas si el pool es chico.
  let guard = 0
  while (exercises.length < 8 && guard < 20) {
    guard++
    const v = vocab[guard % Math.max(1, vocab.length)]
    if (!v) break
    exercises.push(
      makeChoiceVocab(next(), v, unit, guard % 2 === 0 ? 'es-no' : 'no-es'),
    )
  }
  return shuffle(exercises).slice(0, 10)
}
