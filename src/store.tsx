import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  clearState,
  defaultState,
  loadState,
  MAX_FREEZES,
  MAX_HEARTS,
  normalizeState,
  saveState,
  FREEZE_COST,
  HEART_REFILL_COST,
  type AppState,
} from './lib/state'
import { finishSession, type CompletionSummary, type FinishPayload } from './lib/progress'

type StoreValue = {
  state: AppState
  finish: (payload: FinishPayload) => CompletionSummary
  loseHeart: () => void
  buyHearts: () => { ok: boolean; message: string }
  buyFreeze: () => { ok: boolean; message: string }
  setGoal: (goal: number) => void
  setSound: (on: boolean) => void
  rename: (name: string) => void
  completeOnboarding: (name: string, goal: number, reason: string) => void
  resetAll: () => void
  clearMistakes: () => void
  markWordKnown: (no: string) => void
  markWordHard: (no: string) => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState())
  const stateRef = useRef(state)
  stateRef.current = state

  const apply = useCallback((next: AppState) => {
    stateRef.current = next
    setState(next)
  }, [])

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    const timer = window.setInterval(() => {
      const normalized = normalizeState(stateRef.current)
      if (normalized !== stateRef.current) apply(normalized)
    }, 15_000)
    return () => window.clearInterval(timer)
  }, [apply])

  const finish = useCallback(
    (payload: FinishPayload): CompletionSummary => {
      const normalized = normalizeState(stateRef.current)
      const { state: next, summary } = finishSession(normalized, payload)
      apply(next)
      return summary
    },
    [apply],
  )

  const loseHeart = useCallback(() => {
    const current = stateRef.current
    if (current.hearts <= 0) return
    const now = Date.now()
    apply({
      ...current,
      hearts: current.hearts - 1,
      heartsAt: current.hearts >= MAX_HEARTS ? now : current.heartsAt,
    })
  }, [apply])

  const buyHearts = useCallback(() => {
    const current = stateRef.current
    if (current.hearts >= MAX_HEARTS) return { ok: false, message: 'Ya tenés todos los corazones.' }
    if (current.gems < HEART_REFILL_COST) {
      return { ok: false, message: 'Te faltan gemas. Completá lecciones para ganar más.' }
    }
    apply({
      ...current,
      gems: current.gems - HEART_REFILL_COST,
      hearts: MAX_HEARTS,
      heartsAt: Date.now(),
    })
    return { ok: true, message: '¡Corazones recargados!' }
  }, [apply])

  const buyFreeze = useCallback(() => {
    const current = stateRef.current
    if (current.freezes >= MAX_FREEZES) {
      return { ok: false, message: 'Ya tenés el máximo de protecciones.' }
    }
    if (current.gems < FREEZE_COST) {
      return { ok: false, message: 'Te faltan gemas para la protección de racha.' }
    }
    apply({ ...current, gems: current.gems - FREEZE_COST, freezes: current.freezes + 1 })
    return { ok: true, message: '¡Racha protegida por un día!' }
  }, [apply])

  const setGoal = useCallback(
    (goal: number) => {
      apply({ ...stateRef.current, goal })
    },
    [apply],
  )

  const setSound = useCallback(
    (on: boolean) => {
      apply({ ...stateRef.current, sound: on })
    },
    [apply],
  )

  const rename = useCallback(
    (name: string) => {
      apply({ ...stateRef.current, name: name.trim().slice(0, 24) })
    },
    [apply],
  )

  const completeOnboarding = useCallback(
    (name: string, goal: number, reason: string) => {
      apply({
        ...stateRef.current,
        onboarded: true,
        name: name.trim().slice(0, 24) || 'Aprendiz',
        goal,
        reason,
      })
    },
    [apply],
  )

  const resetAll = useCallback(() => {
    clearState()
    const fresh = { ...defaultState(), sound: stateRef.current.sound }
    apply(fresh)
  }, [apply])

  const clearMistakes = useCallback(() => {
    apply({ ...stateRef.current, mistakes: [] })
  }, [apply])

  const markWordKnown = useCallback(
    (no: string) => {
      const key = `v:${no}`
      apply({
        ...stateRef.current,
        mistakes: stateRef.current.mistakes.filter((item) => item !== key),
      })
    },
    [apply],
  )

  const markWordHard = useCallback(
    (no: string) => {
      const key = `v:${no}`
      const current = stateRef.current
      if (current.mistakes.includes(key)) return
      apply({ ...current, mistakes: [...current.mistakes, key].slice(-80) })
    },
    [apply],
  )

  return (
    <StoreContext.Provider
      value={{
        state,
        finish,
        loseHeart,
        buyHearts,
        buyFreeze,
        setGoal,
        setSound,
        rename,
        completeOnboarding,
        resetAll,
        clearMistakes,
        markWordKnown,
        markWordHard,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext)
  if (!value) throw new Error('useStore debe usarse dentro de StoreProvider')
  return value
}
