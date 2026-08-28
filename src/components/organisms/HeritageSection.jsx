import { useMemo, useState } from 'react'
import Heading from '../atoms/Heading'
import SearchBar from '../molecules/SearchBar'
import HeritageCard from '../molecules/HeritageCard'
import { heritageSites } from '../../data/heritageSites'
import { useReveal } from '../../hooks/useReveal'
import './HeritageSection.css'

/**
 * HeritageSection (organism)
 *
 * Composed of: Heading (atom) + SearchBar + HeritageCard (molecules).
 *
 * Usage context: once per page. Owns the only piece of interactive state
 * in the content layer \u2014 the search query \u2014 and passes filtered data
 * down to the Heritage Grid of HeritageCard molecules. Keeping the state
 * here (not in SearchBar or HeritageCard) is what lets both stay
 * reusable, presentation-only components.
 *
 * Responsive logic: the grid is 1 column up to 640px, 2 columns from
 * 640px, and 3 columns from 1024px \u2014 defined once here with CSS Grid
 * `auto-fit`/`minmax`, so it adapts to any card count without extra
 * breakpoints per card.
 */
function RevealItem({ children, delay = 0 }) {
  const [ref, visible] = useReveal()
  return (
    <div
      role="listitem"
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function HeritageSection() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return heritageSites
    return heritageSites.filter(
      (site) =>
        site.name.toLowerCase().includes(q) ||
        site.town.toLowerCase().includes(q) ||
        site.category.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <section id="heritage" className="section heritage">
      <div className="container">
        <div className="heritage__head">
          <div className="section-head">
            <p className="eyebrow">Iconic Heritage</p>
            <Heading level={2}>Three landmarks, one coastline</Heading>
          </div>
          <SearchBar value={query} onChange={setQuery} />
        </div>

        {filtered.length > 0 ? (
          <div className="heritage__grid" role="list">
            {filtered.map((site, index) => (
              <RevealItem key={site.id} delay={index * 60}>
                <HeritageCard site={site} />
              </RevealItem>
            ))}
          </div>
        ) : (
          <p className="heritage__empty" role="status">
            No heritage sites match &ldquo;{query}&rdquo;. Try &ldquo;Alaminos&rdquo;, &ldquo;Bolinao&rdquo;, or &ldquo;Balungao&rdquo;.
          </p>
        )}
      </div>
    </section>
  )
}
