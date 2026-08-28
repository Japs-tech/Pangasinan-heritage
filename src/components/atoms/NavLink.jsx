import './NavLink.css'

/**
 * NavLink (atom)
 *
 * Usage: exclusively inside the Navbar and the Footer's site-map column —
 * anywhere a link points to an in-page section. A plain anchor with the
 * site's link styling and an underline that draws in on hover/focus,
 * never on load, so it reads as interactive rather than decorative.
 */
export default function NavLink({ href, children, onClick, tone = 'light', className = '' }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`nav-link nav-link--${tone} ${className}`.trim()}
    >
      {children}
    </a>
  )
}
