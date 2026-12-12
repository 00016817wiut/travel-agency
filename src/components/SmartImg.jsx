import { useState } from 'react'

export default function SmartImg({ src, alt = '', className = '' }) {
  const [err, setErr] = useState(false)
  if (err) return <div className={`img-fallback ${className}`} aria-label={alt} />
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setErr(true)}
    />
  )
}
