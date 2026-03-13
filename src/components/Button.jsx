import { useState } from 'react'
import './Button.css'

export default function Button({ label, onClick, variant = 'num', wide = false }) {
  const [pressed, setPressed] = useState(false)

  const handleClick = () => {
    setPressed(true)
    setTimeout(() => setPressed(false), 220)
    onClick()
  }

  return (
    <button
      className={[
        'btn',
        `btn--${variant}`,
        wide    ? 'btn--wide'    : '',
        pressed ? 'btn--pressed' : '',
      ].filter(Boolean).join(' ')}
      onClick={handleClick}
      aria-label={label}
    >
      <span className="btn__label">{label}</span>
      <span className="btn__shine" aria-hidden="true" />
    </button>
  )
}