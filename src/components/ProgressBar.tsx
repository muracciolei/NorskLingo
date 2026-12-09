export function ProgressBar({
  value,
  color = 'var(--green)',
  height = 16,
  className = '',
  showStripes = false,
}: {
  value: number
  color?: string
  height?: number
  className?: string
  showStripes?: boolean
}) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div
      className={`progress-track ${className}`}
      style={{ height }}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="progress-fill" style={{ width: `${clamped}%`, background: color }}>
        {showStripes && clamped > 8 && <span className="progress-shine" />}
      </div>
    </div>
  )
}
