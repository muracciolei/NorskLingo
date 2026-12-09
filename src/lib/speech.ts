let voices: SpeechSynthesisVoice[] = []
let loaded = false

function supported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function refreshVoices() {
  if (!supported()) return
  const next = window.speechSynthesis.getVoices()
  if (next.length > 0) {
    voices = next
    loaded = true
  }
}

if (supported()) {
  refreshVoices()
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices)
  // Algunos navegadores cargan las voces de forma asincrónica.
  window.setTimeout(refreshVoices, 400)
  window.setTimeout(refreshVoices, 1500)
}

function pickNorwegianVoice(): SpeechSynthesisVoice | undefined {
  if (!loaded) refreshVoices()
  const normalized = voices.map((voice) => ({
    voice,
    lang: voice.lang.toLowerCase().replace('_', '-'),
  }))
  const priorities = ['nb-no', 'nb', 'nn-no', 'nn', 'no-no', 'no']
  for (const lang of priorities) {
    const match = normalized.find((item) => item.lang === lang)
    if (match) return match.voice
  }
  return normalized.find((item) => item.lang.startsWith('no') || item.lang.startsWith('nb'))?.voice
}

export function speechAvailable(): boolean {
  return supported()
}

export function hasNorwegianVoice(): boolean {
  return Boolean(pickNorwegianVoice())
}

export function stopSpeaking() {
  if (!supported()) return
  try {
    window.speechSynthesis.cancel()
  } catch {
    // nada
  }
}

export function speakNorwegian(text: string, options?: { slow?: boolean; onEnd?: () => void }) {
  if (!supported() || !text) {
    options?.onEnd?.()
    return
  }
  try {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    const voice = pickNorwegianVoice()
    if (voice) utterance.voice = voice
    utterance.lang = 'nb-NO'
    utterance.rate = options?.slow ? 0.55 : 0.88
    utterance.pitch = 1
    utterance.volume = 1
    if (options?.onEnd) utterance.onend = () => options.onEnd?.()
    utterance.onerror = () => options?.onEnd?.()
    window.speechSynthesis.speak(utterance)
  } catch {
    options?.onEnd?.()
  }
}
