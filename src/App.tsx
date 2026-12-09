import { useCallback, useEffect, useRef, useState } from 'react'
import { StoreProvider, useStore } from './store'
import {
  allSentences,
  flatLessons,
  lessonById,
  vocabByNo,
  type Sentence,
  type Unit,
  type Vocab,
} from './data/curriculum'
import { learnedVocab } from './data/achievements'
import { generateCheckpointExercises, generateLessonExercises, generatePracticeExercises } from './lib/exercises'
import type { LessonSession } from './lib/session'
import type { SessionMode } from './lib/progress'
import { AppHeader } from './components/AppHeader'
import { BottomNav, type Tab } from './components/BottomNav'
import { PathScreen } from './components/PathScreen'
import { PracticeScreen, type PracticeKind } from './components/PracticeScreen'
import { LeaderboardScreen } from './components/LeaderboardScreen'
import { ProfileScreen } from './components/ProfileScreen'
import { Onboarding } from './components/Onboarding'
import { LessonScreen } from './components/LessonScreen'
import { Guidebook } from './components/Guidebook'
import { CourseSheet } from './components/CourseSheet'
import { ShopSheet } from './components/ShopSheet'
import { HeartsSheet } from './components/HeartsSheet'
import { StreakSheet } from './components/StreakSheet'
import { Flashcards } from './components/Flashcards'
import { Toast } from './components/Toast'

function uniqueSentences(sentences: Sentence[]): Sentence[] {
  const seen = new Set<string>()
  return sentences.filter((sentence) => {
    if (seen.has(sentence.no)) return false
    seen.add(sentence.no)
    return true
  })
}

function AppInner() {
  const { state, completeOnboarding } = useStore()
  const [tab, setTab] = useState<Tab>('learn')
  const [session, setSession] = useState<LessonSession | null>(null)
  const [guideUnit, setGuideUnit] = useState<Unit | null>(null)
  const [shopOpen, setShopOpen] = useState(false)
  const [heartsOpen, setHeartsOpen] = useState(false)
  const [streakOpen, setStreakOpen] = useState(false)
  const [courseOpen, setCourseOpen] = useState(false)
  const [flashcardsOpen, setFlashcardsOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)
  const screenRef = useRef<HTMLElement>(null)

  const notify = useCallback((message: string) => {
    setToast(message)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }, [])

  useEffect(() => {
    screenRef.current?.scrollTo({ top: 0 })
  }, [tab])

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  useEffect(() => {
    if (!state.onboarded) setTab('learn')
  }, [state.onboarded])

  const startLesson = (lessonId: string, mode: SessionMode) => {
    const item = lessonById.get(lessonId)
    if (!item) return
    if ((mode === 'lesson' || mode === 'checkpoint') && state.hearts <= 0) {
      setHeartsOpen(true)
      return
    }
    const exercises =
      item.lesson.kind === 'checkpoint'
        ? generateCheckpointExercises(item.unit)
        : generateLessonExercises(item.lesson, item.unit)
    setSession({
      mode,
      lessonId,
      title: item.lesson.title,
      unit: item.unit,
      exercises,
    })
  }

  const startPractice = (kind: PracticeKind) => {
    let vocabPool: Vocab[] = []
    let sentencePool: Sentence[] = []

    if (kind === 'mistakes') {
      for (const key of state.mistakes) {
        if (key.startsWith('v:')) {
          const vocab = vocabByNo.get(key.slice(2))
          if (vocab) vocabPool.push(vocab)
        } else if (key.startsWith('s:')) {
          const sentence = allSentences.find((item) => item.no === key.slice(2))
          if (sentence) sentencePool.push(sentence)
        }
      }
      vocabPool = vocabPool.filter(
        (vocab, index, list) => list.findIndex((item) => item.no === vocab.no) === index,
      )
      sentencePool = uniqueSentences(sentencePool)
      if (vocabPool.length === 0 && sentencePool.length === 0) {
        notify('No tenés errores guardados. ¡Bien ahí!')
        return
      }
    } else {
      vocabPool = learnedVocab(state)
      sentencePool = uniqueSentences(
        flatLessons
          .filter((item) => state.completed[item.lesson.id])
          .flatMap((item) => item.lesson.sentences),
      )
      if (vocabPool.length < 4) {
        notify('Completá una lección primero para desbloquear la práctica.')
        return
      }
    }

    const exercises = generatePracticeExercises(
      vocabPool,
      sentencePool,
      `practice-${Date.now()}`,
    )
    setSession({
      mode: 'practice',
      title: kind === 'mistakes' ? 'Repaso de errores' : 'Práctica general',
      exercises,
    })
  }

  const finishSession = (mode: SessionMode) => {
    setSession(null)
    setTab(mode === 'practice' ? 'practice' : 'learn')
  }

  const exitSession = (mode: SessionMode) => {
    setSession(null)
    setTab(mode === 'practice' ? 'practice' : 'learn')
  }

  if (!state.onboarded) {
    return (
      <div className="app-viewport">
        <div className="app-shell is-onboarding">
          <Onboarding
            onFinish={(name, goal, reason) => {
              completeOnboarding(name, goal, reason)
              setTab('learn')
            }}
          />
        </div>
        <Toast message={toast} />
      </div>
    )
  }

  return (
    <div className="app-viewport">
      <div className={`app-shell ${session ? 'is-session' : ''}`}>
        {session ? (
          <LessonScreen
            session={session}
            onExit={() => exitSession(session.mode)}
            onFinished={() => finishSession(session.mode)}
            onGoPractice={() => {
              setSession(null)
              setTab('practice')
            }}
          />
        ) : (
          <>
            <AppHeader
              onStreak={() => setStreakOpen(true)}
              onGems={() => setShopOpen(true)}
              onHearts={() => setHeartsOpen(true)}
              onCourse={() => setCourseOpen(true)}
            />
            <main className="screen-scroll" ref={screenRef}>
              {tab === 'learn' && (
                <PathScreen
                  onStartLesson={startLesson}
                  onOpenGuide={(unit) => setGuideUnit(unit)}
                  onOpenHearts={() => setHeartsOpen(true)}
                  onPractice={() => setTab('practice')}
                  notify={notify}
                />
              )}
              {tab === 'practice' && (
                <PracticeScreen
                  onStart={startPractice}
                  onFlashcards={() => setFlashcardsOpen(true)}
                />
              )}
              {tab === 'league' && <LeaderboardScreen />}
              {tab === 'profile' && <ProfileScreen />}
            </main>
            <BottomNav active={tab} onChange={setTab} />
          </>
        )}
      </div>

      <Toast message={toast} />

      <Guidebook unit={guideUnit} open={Boolean(guideUnit)} onClose={() => setGuideUnit(null)} />
      <CourseSheet open={courseOpen} onClose={() => setCourseOpen(false)} />
      <ShopSheet open={shopOpen} onClose={() => setShopOpen(false)} />
      <HeartsSheet
        open={heartsOpen}
        onClose={() => setHeartsOpen(false)}
        onPractice={() => {
          setHeartsOpen(false)
          setTab('practice')
        }}
      />
      <StreakSheet
        open={streakOpen}
        onClose={() => setStreakOpen(false)}
        onShop={() => {
          setStreakOpen(false)
          setShopOpen(true)
        }}
      />
      <Flashcards open={flashcardsOpen} onClose={() => setFlashcardsOpen(false)} />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <AppInner />
    </StoreProvider>
  )
}
