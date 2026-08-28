import Icon from '../atoms/Icon'
import './SearchBar.css'

/**
 * SearchBar (molecule)
 *
 * Composed of: Icon + a native <input> (atoms/native element).
 *
 * Usage context: used exclusively at the top of the Heritage Grid in
 * HeritageSection, to filter heritage sites by name or town on the
 * client \u2014 there is no backend, so filtering happens instantly against
 * the small, already-loaded data/heritageSites.js list.
 *
 * Responsive logic: full-width at every breakpoint so it stays easy to
 * tap on mobile; its max-width is capped by the parent section, not by
 * the component itself, so it never needs its own media queries.
 */
export default function SearchBar({ value, onChange, placeholder = 'Search heritage sites\u2026' }) {
  return (
    <div className="search-bar">
      <Icon name="search" size={18} className="search-bar__icon" />
      <input
        type="search"
        className="search-bar__input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search heritage sites by name or town"
      />
    </div>
  )
}
