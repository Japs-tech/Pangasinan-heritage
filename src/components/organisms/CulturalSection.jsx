import Heading from '../atoms/Heading'
import Icon from '../atoms/Icon'
import { useReveal } from '../../hooks/useReveal'
import './CulturalSection.css'

const CULTURE = [
  {
    icon: 'sparkle',
    title: 'Language',
    text: 'Pangasinan (Salitang Pangasinan) is one of the major languages of the Philippines, spoken alongside Ilocano and Bolinao in coastal communities \u2014 each carrying its own oral history.',
  },
  {
    icon: 'leaf',
    title: 'Craft',
    text: 'Inland towns like Malasiqui are known for pottery traditions passed down through generations, shaping clay the way coastal towns shape nets and boats.',
  },
  {
    icon: 'sun',
    title: 'Festival',
    text: 'Harvest and fishing seasons are marked with town fiestas that double as homecomings \u2014 the clearest window into Pangasinense hospitality for a first-time visitor.',
  },
  {
    icon: 'wave',
    title: 'Cuisine',
    text: 'A coastline this long means seafood is central to the table, from Bolinao\u2019s catch to Dagupan\u2019s milkfish \u2014 often served the same day it\u2019s caught.',
  },
]

/**
 * CulturalSection (organism)
 *
 * Composed of: Heading + Icon (atoms), following the same card pattern
 * as TouristCard but written inline rather than reused, because its
 * content purpose is distinct: cultural preservation and awareness,
 * not trip logistics (see TouristCard's usage note).
 *
 * Usage context: once per page, between the Heritage Grid and the CTA.
 * Gives equal billing to the province's intangible heritage \u2014 language,
 * craft, festival, cuisine \u2014 so the site doesn't read as landmarks-only.
 *
 * Responsive logic: single column on mobile, 2 columns from 640px, 4
 * columns from 1024px \u2014 matching the "Plan Your Visit" grid below it so
 * the two informational sections feel like a matched set.
 */
function CultureCard({ item }) {
  const [ref, visible] = useReveal()
  return (
    <div className={`culture__card reveal ${visible ? 'is-visible' : ''}`} ref={ref}>
      <span className="culture__icon">
        <Icon name={item.icon} size={20} />
      </span>
      <Heading level={3} look="h4">
        {item.title}
      </Heading>
      <p>{item.text}</p>
    </div>
  )
}

export default function CulturalSection() {
  return (
    <section id="culture" className="section culture">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">Cultural Awareness</p>
          <Heading level={2}>What makes Pangasinan, Pangasinan</Heading>
          <p className="culture__intro">
            Heritage here isn\u2019t only stone and coastline \u2014 it\u2019s language,
            craft, and table, still practiced rather than displayed.
          </p>
        </div>

        <div className="culture__grid">
          {CULTURE.map((item) => (
            <CultureCard item={item} key={item.title} />
          ))}
        </div>
      </div>
    </section>
  )
}
