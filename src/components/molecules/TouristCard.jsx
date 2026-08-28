import Icon from '../atoms/Icon'
import Heading from '../atoms/Heading'
import './TouristCard.css'

/**
 * TouristCard (molecule)
 *
 * Composed of: Icon + Heading (atoms).
 *
 * Usage context: used exclusively inside the "Plan Your Visit" grid in
 * TouristSection, for practical trip-logistics content (getting there,
 * best season, transport, packing). This is deliberately a lighter,
 * icon-led card \u2014 unlike HeritageCard it carries no photo, because its
 * job is quick-scan reference information rather than persuading someone
 * a place is worth visiting.
 *
 * Responsive logic: 1 column on mobile, 2 columns from 640px, 4 columns
 * from 1024px \u2014 set by the parent grid. The card's own content (icon,
 * short title, one short paragraph) never needs internal breakpoints.
 */
export default function TouristCard({ icon, title, detail }) {
  return (
    <div className="tourist-card">
      <span className="tourist-card__icon" aria-hidden="true">
        <Icon name={icon} size={22} />
      </span>
      <Heading level={4} className="tourist-card__title">
        {title}
      </Heading>
      <p className="tourist-card__detail">{detail}</p>
    </div>
  )
}
