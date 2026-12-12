export default function Logo({ big }) {
  return (
    <span className={`logo ${big ? 'big' : ''}`}>
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8.4" fill="#00b8c8" />
        <path d="M6.5 9.5c1.8 1 3.2-.6 5.2.2 1.9.8 1 2.6 2.9 3 1.6.3 2.6-1.2 4.6-.7" stroke="#fdf9f1" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M4.2 14.5c2-.4 3 1.4 5.4 1.1 2.3-.3 2.6-2 4.9-1.9" stroke="#fdf9f1" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity=".8" />
        <ellipse cx="12" cy="12" rx="11" ry="4.6" stroke="#ff5a3c" strokeWidth="1.7" transform="rotate(-14 12 12)" />
      </svg>
      <span>360<em>Travel</em></span>
    </span>
  )
}
