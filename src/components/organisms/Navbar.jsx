import { useEffect, useState } from 'react'
import NavLink from '../atoms/NavLink'
import Icon from '../atoms/Icon'
import Button from '../atoms/Button'
import './Navbar.css'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#heritage', label: 'Heritage' },
  { href: '#culture', label: 'Culture' },
  { href: '#visit', label: 'Plan a Visit' },
]

/**
 * Navbar (organism)
 *
 * Composed of: NavLink + Icon + Button (atoms).
 *
 * Usage context: once per page, fixed to the top. Holds the site identity
 * and the in-page wayfinding links used throughout the single-page layout.
 *
 * Responsive logic: below 860px the inline link list is replaced by a
 * hamburger button that opens a full-height overlay menu (mobile-first
 * navigation, per the brief). At 860px and up the overlay is disabled and
 * the links render inline instead \u2014 controlled by a CSS breakpoint, with
 * the open/close *state* handled here so the toggle also works if a
 * visitor resizes mid-session.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand">
          <span className="navbar__brand-mark" aria-hidden="true">
            <Icon name="compass" size={20} />
          </span>
          <span>
            Pangasinan <em>Heritage</em>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} tone="light">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__cta">
          <Button href="#visit" variant="secondary" size="sm">
            Plan a Visit
          </Button>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      <div id="mobile-menu" className={`navbar__mobile ${open ? 'is-open' : ''}`}>
        <nav aria-label="Mobile" className="navbar__mobile-links">
          {LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} tone="light" onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <Button href="#visit" variant="primary" onClick={() => setOpen(false)}>
            Plan a Visit
          </Button>
        </nav>
      </div>
    </header>
  )
}
