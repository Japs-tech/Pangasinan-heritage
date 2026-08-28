import Icon from '../atoms/Icon'
import NavLink from '../atoms/NavLink'
import './Footer.css'

const SITEMAP = [
  { href: '#about', label: 'About' },
  { href: '#heritage', label: 'Heritage' },
  { href: '#culture', label: 'Culture' },
  { href: '#visit', label: 'Plan a Visit' },
]

/**
 * Footer (organism)
 *
 * Composed of: Icon + NavLink (atoms).
 *
 * Usage context: once per page, closing the layout. Repeats the primary
 * navigation for anyone who scrolled straight to the bottom, and credits
 * the source photography, since none of the three heritage photos were
 * created for this project.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__brand-mark" aria-hidden="true">
            <Icon name="compass" size={20} />
          </span>
          <p>
            Pangasinan Heritage <br />
            <span>Culture, history &amp; tourism, in one place.</span>
          </p>
        </div>

        <nav className="footer__links" aria-label="Footer">
          {SITEMAP.map((link) => (
            <NavLink key={link.href} href={link.href} tone="light">
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {year} Pangasinan Heritage. Student showcase project \u2014 not an official tourism office site.</p>
        <p className="footer__credit">
          Photography: Hundred Islands &amp; Bolinao Lighthouse and Balungao Hot Spring images used for
          educational purposes; all rights remain with their respective photographers.
        </p>
      </div>
    </footer>
  )
}
