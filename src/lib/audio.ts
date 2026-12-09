let ctx: AudioContext | null = null

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    if (!ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return null
      ctx = new Ctor()
    }
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tone(
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
) {
  const audio = getContext()
  if (!audio) return
  const oscillator = audio.createOscillator()
  const gain = audio.createGain()
  const start = audio.currentTime + startOffset
  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  oscillator.connect(gain)
  gain.connect(audio.destination)
  oscillator.start(start)
  oscillator.stop(start + duration + 0.02)
}

export const sfx = {
  tap() {
    tone(620, 0, 0.045, 'sine', 0.035)
  },
  correct() {
    tone(659.25, 0, 0.12, 'sine', 0.08)
    tone(987.77, 0.09, 0.22, 'sine', 0.075)
  },
  wrong() {
    tone(196, 0, 0.16, 'triangle', 0.07)
    tone(146.83, 0.12, 0.26, 'triangle', 0.065)
  },
  complete() {
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((note, index) => tone(note, index * 0.11, 0.32, 'sine', 0.075))
    tone(1318.5, 0.5, 0.5, 'sine', 0.05)
  },
  streak() {
    const notes = [880, 1174.66, 1567.98]
    notes.forEach((note, index) => tone(note, index * 0.08, 0.25, 'sine', 0.055))
  },
  heart() {
    tone(330, 0, 0.1, 'sine', 0.05)
    tone(220, 0.08, 0.18, 'sine', 0.05)
  },
}
