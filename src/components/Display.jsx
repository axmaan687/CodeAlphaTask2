import './Display.css'

export default function Display({ value, expression }) {
  const len = value.length
  const sizeClass =
    len > 12 ? 'display__value--xs'
    : len > 9  ? 'display__value--sm'
    : len > 6  ? 'display__value--md'
    : ''

  return (
    <div className="display" role="region" aria-label="Calculator display">
      {/* CRT scanline sweep */}
      <div className="display__scan" aria-hidden="true" />

      {/* Expression row */}
      <div className="display__expression" aria-live="polite">
        {expression || '\u00A0'}
      </div>

      {/* Main value */}
      <div
        className={`display__value ${sizeClass}`}
        aria-live="assertive"
        aria-atomic="true"
      >
        {value}
        <span className="display__cursor" aria-hidden="true" />
      </div>
    </div>
  )
}