/**
 * Icon (atom)
 *
 * Usage: small inline glyphs next to labels, inside buttons, or as list
 * markers (search, map pin, wave, sun, leaf, compass, arrow, menu, close,
 * phone, clock). Kept as hand-drawn inline SVG rather than an icon font
 * or a third-party package, so the bundle stays lightweight and every
 * icon inherits `currentColor` for free. `decorative` (the default) hides
 * the icon from screen readers, since it always sits beside a text label.
 */
const PATHS = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <line x1="20" y1="20" x2="15.8" y2="15.8" />
    </>
  ),
  'map-pin': (
    <>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.4" />
    </>
  ),
  wave: (
    <path d="M2 15c2 0 2-3 4-3s2 3 4 3 2-3 4-3 2 3 4 3 2-3 4-3" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.4M12 19.1v2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7" />
    </>
  ),
  leaf: (
    <path d="M20 4C10 4 4 10 4 18c0 .6.06 1.2.16 1.8C13 19.6 20 12.8 20 4Z" />
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.2 8.8l-2 4.4-4.4 2 2-4.4 4.4-2Z" />
    </>
  ),
  'arrow-right': <path d="M4 12h16M14 6l6 6-6 6" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="M5 5l14 14M19 5L5 19" />,
  phone: (
    <path d="M6.6 3.5 9.2 8l-2 2.2a13.6 13.6 0 0 0 6.6 6.6l2.2-2 4.5 2.6-.5 3.4a2 2 0 0 1-2.2 1.7C10.6 21.5 2.5 13.4 1.9 6.2A2 2 0 0 1 3.6 4l3-.5Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  boat: (
    <path d="M3 17h18l-2.2 3.4a2 2 0 0 1-1.7.9H6.9a2 2 0 0 1-1.7-.9L3 17ZM12 3v9M8 6h8l-1.5 6h-5L8 6Z" />
  ),
  sparkle: (
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" />
  ),
}

export default function Icon({ name, size = 20, className = '', decorative = true }) {
  const path = PATHS[name]
  if (!path) return null

  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={decorative ? 'true' : undefined}
      role={decorative ? undefined : 'img'}
    >
      {path}
    </svg>
  )
}
