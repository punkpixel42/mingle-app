import { useState } from 'react'

export default function Avatar({ src, name, size = 40, className = '' }) {
  const [failed, setFailed] = useState(false)
  const initial = name?.[0]?.toUpperCase() || '?'
  const px = typeof size === 'number' ? `${size}px` : size

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name || 'avatar'}
        onError={() => setFailed(true)}
        className={`rounded-full object-cover bg-surface-container-high flex-shrink-0 ${className}`}
        style={{ width: px, height: px }}
      />
    )
  }

  return (
    <div
      className={`rounded-full bg-gradient-to-tr from-primary to-tertiary flex items-center justify-center text-white font-bold flex-shrink-0 ${className}`}
      style={{ width: px, height: px, fontSize: `calc(${px} * 0.4)` }}
    >
      {initial}
    </div>
  )
}
