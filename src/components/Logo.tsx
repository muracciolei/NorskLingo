import { Puffin } from './Puffin'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`logo ${compact ? 'logo-compact' : ''}`}>
      <span className="logo-mark">
        <Puffin size={compact ? 28 : 40} />
      </span>
      <span className="logo-text">
        norsk<span>lingo</span>
      </span>
    </div>
  )
}

export function NorwegianFlag({ size = 26 }: { size?: number }) {
  return (
    <svg
      className="flag"
      width={size}
      height={size}
      viewBox="0 0 26 26"
      role="img"
      aria-label="Bandera de Noruega"
    >
      <defs>
        <clipPath id="flag-circle">
          <circle cx="13" cy="13" r="13" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-circle)">
        <rect width="26" height="26" fill="#ba0c2f" />
        <rect x="7" width="5" height="26" fill="#ffffff" />
        <rect y="10.5" width="26" height="5" fill="#ffffff" />
        <rect x="8.2" width="2.6" height="26" fill="#00205b" />
        <rect y="11.7" width="26" height="2.6" fill="#00205b" />
      </g>
    </svg>
  )
}
